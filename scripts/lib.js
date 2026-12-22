// Shared helpers for the import / audit / summarize / build-index scripts.
// No dependencies; needs Node 20+ (global fetch).
const fs = require('fs');
const path = require('path');

const SITE = 'https://shepersistedpodcast.com';
const COLLECTION = '/episodes';
const ROOT = path.join(__dirname, '..');
const EPISODES_DIR = path.join(ROOT, 'episodes');
const INDEX_DIR = path.join(ROOT, 'index');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchJson(url, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { headers: { accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      if (i >= tries) throw new Error(`${url}: ${err.message}`);
      await sleep(2000 * i);
    }
  }
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”' };
function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') {
      const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

// Squarespace editor leftovers that show on the page as typos: empty inline tags (their space is
// kept: `episode,<strong> </strong>i`), line breaks at the start or end of a paragraph (they show
// as a blank line), empty paragraphs, and doubled spaces made of `&nbsp;`.
const INLINE_TAGS = 'a|b|strong|em|i|u|s|span|sup|sub|mark|small';
const EMPTY_INLINE = new RegExp(`<(${INLINE_TAGS})\\b[^>]*>(\\s*)</\\1>`, 'gi');
function tidyHtml(html) {
  let s = String(html || '');
  for (let prev; prev !== s;) { prev = s; s = s.replace(EMPTY_INLINE, '$2'); }
  s = s.replace(/(<p\b[^>]*>)(?:\s|&nbsp;|<br\s*\/?>)+/gi, '$1').replace(/(?:\s|&nbsp;|<br\s*\/?>)+<\/p>/gi, '</p>');
  s = s.replace(/<p\b[^>]*><\/p>/gi, '');
  return s.replace(/(?: |&nbsp;| ){2,}/g, ' ');
}

// Inline tags vanish (they sit inside words and next to punctuation); everything else is a break.
function htmlToText(html) {
  const s = tidyHtml(String(html || '').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ''));
  return decodeEntities(s.replace(new RegExp(`</?(?:${INLINE_TAGS})\\b[^>]*>`, 'gi'), '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function htmlToMarkdown(html) {
  let s = String(html || '');
  s = s.replace(/<(script|style|figure|iframe|noscript|svg|button|form)\b[\s\S]*?<\/\1>/gi, '');
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/\r/g, '').replace(/\s*\n\s*/g, ' ');
  s = s.replace(/<br\s*\/?>/gi, '\n');
  const inline = (mark) => (m, tag, inner) => {
    const t = inner.trim();
    if (!t) return ' ';
    return (/^\s/.test(inner) ? ' ' : '') + mark + t + mark + (/\s$/.test(inner) ? ' ' : '');
  };
  s = s.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, inline('**'));
  s = s.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, inline('*'));
  s = s.replace(/<a\b[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (m, href, inner) => {
    const t = inner.replace(/<[^>]+>/g, '').trim();
    if (!t) return '';
    return /^(https?:|mailto:|\/)/.test(href) ? `[${t}](${href.startsWith('/') ? SITE + href : href})` : t;
  });
  s = s.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (m, n, inner) => {
    const t = inner.replace(/<[^>]+>/g, '').replace(/\*\*/g, '').trim();
    return t ? `\n\n${'#'.repeat(Math.max(3, +n))} ${t}\n\n` : '\n\n';
  });
  s = s.replace(/<ol\b[^>]*>([\s\S]*?)<\/ol>/gi, (m, inner) => {
    let n = 0;
    return '\n\n' + inner.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (m2, li) => `\n${++n}. ${li.replace(/<\/?p\b[^>]*>/gi, ' ').trim()}`) + '\n\n';
  });
  s = s.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (m, li) => `\n- ${li.replace(/<\/?p\b[^>]*>/gi, ' ').trim()}`);
  s = s.replace(/<\/(p|div|ul|blockquote|section|article)>/gi, '\n\n');
  s = s.replace(/<[^>]+>/g, '');
  s = decodeEntities(s);
  return s.split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim()).join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

const wordCount = (s) => (String(s).match(/\S+/g) || []).length;

// Front matter: one `key: value` per line. Values are written as JSON (valid
// YAML) except bare numbers, dates and URLs, so parsing stays trivial.
const FIELD_ORDER = ['title', 'title_override', 'number', 'date', 'publish_on', 'slug', 'original_url', 'image_url', 'tags', 'guests', 'summary', 'key_quotes', 'quote', 'quote_display', 'quote_source', 'quotes_approved', 'quotes_checked', 'excerpt', 'excerpt_override', 'tags_override', 'tags_source', 'tags_extra', 'tags_extra_checked', 'youtube_id', 'spotify_episode_id', 'creators_embed_url', 'apple_episode_url', 'audio_url', 'duration_sec', 'talk_about', 'chapters', 'shorts', 'description_html', 'description_override_html', 'note_html', 'mentioned_html', 'transcript_source', 'transcript_url', 'chapters_source', 'transcript_status', 'transcript_words', 'audit_flags', 'completeness', 'missing'];
const BARE = new Set(['number', 'date', 'publish_on', 'original_url', 'image_url', 'apple_episode_url', 'audio_url', 'duration_sec', 'youtube_id', 'spotify_episode_id', 'creators_embed_url', 'transcript_source', 'transcript_url', 'chapters_source', 'tags_source', 'transcript_status', 'transcript_words', 'completeness']);

function parseEpisode(text) {
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text);
  if (!m) throw new Error('missing front matter');
  const meta = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i < 1) continue;
    const key = line.slice(0, i).trim();
    const raw = line.slice(i + 1).trim();
    if (raw === '') { meta[key] = ''; continue; }
    try { meta[key] = JSON.parse(raw); } catch { meta[key] = raw; }
  }
  return { meta, body: m[2].replace(/^\n+/, '') };
}

function serializeEpisode(meta, body) {
  const keys = [...FIELD_ORDER.filter((k) => k in meta), ...Object.keys(meta).filter((k) => !FIELD_ORDER.includes(k))];
  const lines = keys.map((k) => {
    const v = meta[k];
    if (v === '' || v == null) return `${k}:`;
    return `${k}: ${BARE.has(k) ? v : JSON.stringify(v)}`;
  });
  return `---\n${lines.join('\n')}\n---\n\n${body.trim()}\n`;
}

const episodeFile = (n) => path.join(EPISODES_DIR, `ep-${String(n).padStart(3, '0')}.md`);

function readEpisodes() {
  if (!fs.existsSync(EPISODES_DIR)) return [];
  return fs.readdirSync(EPISODES_DIR).filter((f) => /^ep-\d+\.md$/.test(f)).map((f) => {
    const file = path.join(EPISODES_DIR, f);
    return { file, ...parseEpisode(fs.readFileSync(file, 'utf8')) };
  }).sort((a, b) => b.meta.number - a.meta.number);
}

function writeEpisode(file, meta, body) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, serializeEpisode(meta, body));
}

// Everything under the "## transcript" heading that import.js inserts.
// Claude API, shared by summarize / tags / topics / chapters / social. Claude Sonnet 5.5 thinks before it
// answers and the thinking counts toward max_tokens, so the cap leaves room for it; low effort keeps it short.
// A request the model declines is re-run on a fallback model ("default" picks one by the reason it declined).
const CLAUDE_URL = 'https://api.anthropic.com/v1/messages';
const CLAUDE_MODEL = process.env.SUMMARY_MODEL || 'claude-sonnet-5-5';
const claudeRequest = (key, system, user) => ({
  method: 'POST',
  headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-beta': 'server-side-fallback-2026-07-01' },
  body: JSON.stringify({ model: CLAUDE_MODEL, max_tokens: 16000, output_config: { effort: 'low' }, fallbacks: 'default', system, messages: [{ role: 'user', content: user }] }),
});
// The reply's text; thinking and fallback blocks are skipped. A request declined all the way down is an error.
function claudeText(data) {
  if (data.stop_reason === 'refusal') throw new Error(`Claude declined (${(data.stop_details && data.stop_details.category) || 'no category'})`);
  return (data.content || []).filter((c) => c.type === 'text').map((c) => c.text).join('');
}

function transcriptOf(body) {
  const i = body.search(/^## transcript\s*$/m);
  return i < 0 ? '' : body.slice(i).replace(/^## transcript\s*/, '').trim();
}

module.exports = { CLAUDE_URL, claudeRequest, claudeText, SITE, COLLECTION, ROOT, EPISODES_DIR, INDEX_DIR, sleep, fetchJson, decodeEntities, tidyHtml, htmlToText, htmlToMarkdown, wordCount, parseEpisode, serializeEpisode, episodeFile, readEpisodes, writeEpisode, transcriptOf };
