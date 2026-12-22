#!/usr/bin/env node
// Squarespace → episodes/ep-NNN.md.
//   node scripts/import.js --all          every post (first run, or a full re-sync)
//   node scripts/import.js --since-last   only posts newer than the newest one already imported
// Existing files keep their generated fields (guests, summary, key_quotes) and any
// Descript transcript; metadata (title, tags, image, excerpt) is refreshed for every
// post on the pages that get fetched.
const fs = require('fs');
const path = require('path');
const { SITE, COLLECTION, INDEX_DIR, sleep, fetchJson, htmlToText, htmlToMarkdown, wordCount, decodeEntities, episodeFile, readEpisodes, parseEpisode, writeEpisode, transcriptOf } = require('./lib');
const { extract, splitBlocks } = require('./sections');
const { withTranscript } = require('./flightcast');

const DELAY_MS = 600;
const BOILERPLATE = /^(#+\s*)?(listen to this episode|about she persisted|recent episodes|more episodes)\b/i;

// A post tagged with a variant gets the catalogue's own tag, so it isn't filed under a tag of one.
const TAG_ALIASES = { therapy: 'therapy & treatment' };
const cleanTags = (tags) => [...new Set((tags || []).map((t) => String(t).toLowerCase().trim()).map((t) => TAG_ALIASES[t] || t))];

// The one place Squarespace's (undocumented) item shape is read.
function normalize(item) {
  const title = decodeEntities(String(item.title || '')).replace(/\s+/g, ' ').trim();
  // "219: …" (colon typo) still counts as an episode number.
  const m = /^(\d+)[.:]/.exec(title);
  return {
    number: m ? parseInt(m[1], 10) : null,
    title,
    slug: String(item.urlId || ''),
    url: SITE + (item.fullUrl || `${COLLECTION}/${item.urlId}`),
    image: item.assetUrl || '',
    tags: cleanTags(item.tags),
    excerpt: htmlToText(item.excerpt),
    publishOn: item.publishOn || item.addedOn || 0,
    bodyHtml: item.body || '',
  };
}

function audioUrl(bodyHtml) {
  const decoded = decodeEntities(bodyHtml);
  const urls = [...decoded.matchAll(/<(?:iframe|audio|source)\b[^>]*?\bsrc="([^"]+)"/gi)].map((m) => m[1]);
  const mp3 = decoded.match(/https?:\/\/[^\s"'<>]+\.mp3[^\s"'<>]*/i);
  const player = urls.find((u) => !/youtube\.com|youtu\.be|vimeo\.com/i.test(u));
  let url = player || (mp3 && mp3[0]) || '';
  // Squarespace wraps players in an embedly iframe; keep the real player URL.
  const wrapped = /[?&]src=([^&]+)/.exec(/embedly\.com/.test(url) ? url : '');
  if (wrapped) url = decodeURIComponent(wrapped[1]);
  if (url.startsWith('//')) url = 'https:' + url;
  return url;
}

// Older posts keep the show blurb and platform links inside the notes block.
function stripFooter(md) {
  return md
    .replace(/^#+ About She Persisted[^\n]*\n+[^\n#]*$/gim, '')
    .replace(/^\*\*Tune in and subscribe[^\n]*$/gim, '')
    .replace(/\n{3,}/g, '\n\n').trim();
}

// Post body → markdown. Text blocks only; players, images, share buttons and the
// site-wide footer blocks are dropped. The transcript goes under "## transcript".
function bodyToMarkdown(bodyHtml) {
  const blocks = splitBlocks(bodyHtml)
    .filter((b) => /\b(html-block|sqs-block-html|markdown-block|sqs-block-markdown)\b/.test(b.cls))
    .map((b) => stripFooter(htmlToMarkdown(b.html)))
    .filter((md) => md && !BOILERPLATE.test(md));
  if (!blocks.length) {
    const md = htmlToMarkdown(bodyHtml);
    return wordCount(md) > 1500 ? `## transcript\n\n${md}` : md;
  }
  let ti = blocks.findIndex((md) => /automated transcription|^(#+\s*)?(episode )?transcript\b/i.test(md.slice(0, 300)));
  if (ti < 0) {
    const counts = blocks.map(wordCount);
    const max = Math.max(...counts);
    if (max > 1500) ti = counts.indexOf(max);
  }
  if (ti < 0) return blocks.join('\n\n');
  const notes = blocks.filter((_, i) => i !== ti);
  const transcript = blocks[ti].replace(/^(#+\s*)?(episode )?transcript:?\s*\n+/i, '');
  return [...notes, '## transcript', transcript].join('\n\n');
}

async function main() {
  const all = process.argv.includes('--all');
  const sinceLast = process.argv.includes('--since-last');
  if (all === sinceLast) {
    console.error('usage: node scripts/import.js --all | --since-last');
    process.exit(1);
  }
  const existing = new Map(readEpisodes().map((e) => [e.meta.number, e]));
  const lastPublish = Math.max(0, ...[...existing.values()].map((e) => Number(e.meta.publish_on) || 0));
  const counts = { added: 0, updated: 0, unchanged: 0 };
  const skipped = [];
  const variants = [];
  let collection = null;
  let url = `${SITE}${COLLECTION}?format=json`;

  for (let page = 1; url; page++) {
    const data = await fetchJson(url);
    collection = collection || data.collection || {};
    const items = data.items || [];
    let sawNew = false;
    for (const item of items) {
      const ep = normalize(item);
      if (ep.number == null) { skipped.push(`${ep.title} (${ep.url})`); continue; }
      const prev = existing.get(ep.number);
      const isNew = !prev;
      if (isNew || ep.publishOn > lastPublish) sawNew = true;
      const sections = extract(ep.bodyHtml);
      if (sections.missing.length) variants.push({ number: ep.number, url: ep.url, missing: sections.missing, headings: sections.headings });
      // Fields other scripts own (summary, guests, apple/youtube data, chapters, quote approval ...) carry over.
      const meta = Object.assign({}, prev ? prev.meta : {}, {
        title: ep.title,
        number: ep.number,
        date: new Date(ep.publishOn).toISOString().slice(0, 10),
        publish_on: ep.publishOn,
        slug: ep.slug,
        original_url: ep.url,
        image_url: ep.image,
        tags: ep.tags,
        guests: prev ? prev.meta.guests ?? [] : [],
        summary: prev ? prev.meta.summary ?? '' : '',
        key_quotes: prev ? prev.meta.key_quotes ?? [] : [],
        excerpt: ep.excerpt,
        // rss-sync sets the feed's mp3; the post's player embed only seeds a brand-new episode
        audio_url: prev ? (prev.meta.audio_url || audioUrl(ep.bodyHtml) || '') : (audioUrl(ep.bodyHtml) || ''),
        transcript_source: prev ? prev.meta.transcript_source || 'blog' : 'blog',
        transcript_status: prev ? prev.meta.transcript_status || '' : '',
        // a description kept in the repo stays until the post has a real one (a one-line lead-in does not count)
        description_html: (htmlToText(sections.description_html || '').trim().length >= 80 || !(prev && prev.meta.description_html)) ? (sections.description_html || (prev && prev.meta.description_html) || '') : prev.meta.description_html,
        talk_about: sections.talk_about.length ? sections.talk_about : (prev && prev.meta.talk_about) || [], // keeps topics.js's list when the post has none
        mentioned_html: sections.mentioned_html,
        // the post's embed is only trusted for a new episode: youtube-sync corrects ids against the channel's uploads,
        // and a post sometimes embeds a clip from the notes (a John Oliver segment) rather than the episode
        youtube_id: prev ? (prev.meta.youtube_id || '') : (sections.youtube_id || ''),
        spotify_episode_id: sections.spotify_episode_id || (prev ? prev.meta.spotify_episode_id : '') || '',
        creators_embed_url: sections.creators_embed_url || (prev ? prev.meta.creators_embed_url : '') || '',
      });
      // A "pull quote:" written in the post is the approved quote; it wins over the review list.
      if (sections.quote && sections.quote !== prev?.meta.quote) {
        meta.quote = sections.quote; meta.quotes_approved = true; meta.quote_source = 'post'; meta.quote_display = '';
      }
      // A Descript backfill is hand-placed; never overwrite it with the blog body.
      // Flightcast / Descript transcripts are the source of truth; re-import only refreshes the notes above them.
      const fresh = bodyToMarkdown(ep.bodyHtml);
      const keepTranscript = prev && /^(flightcast|descript)$/.test(prev.meta.transcript_source || '');
      const body = keepTranscript ? withTranscript(fresh, transcriptOf(prev.body)) : fresh;
      const file = episodeFile(ep.number);
      const before = prev ? fs.readFileSync(file, 'utf8') : null;
      writeEpisode(file, meta, body);
      const after = fs.readFileSync(file, 'utf8');
      counts[isNew ? 'added' : before === after ? 'unchanged' : 'updated']++;
      existing.set(ep.number, { file, ...parseEpisode(after) });
    }
    console.log(`page ${page}: ${items.length} posts`);
    const next = data.pagination && data.pagination.nextPageOffset;
    if (!next || (sinceLast && !sawNew)) break;
    url = `${SITE}${COLLECTION}?format=json&offset=${next}`;
    await sleep(DELAY_MS);
  }

  if (collection) {
    fs.mkdirSync(INDEX_DIR, { recursive: true });
    fs.writeFileSync(path.join(INDEX_DIR, 'collection.json'), JSON.stringify({
      tags: cleanTags(collection.tags),
      itemCount: collection.itemCount ?? null,
    }, null, 1) + '\n');
  }
  // Posts whose show-notes markers weren't found, with the headings they do have, for review.
  if (all) {
    fs.writeFileSync(path.join(INDEX_DIR, 'section-variants.md'), `# section markers not found\n\n${variants.length} of ${existing.size} posts are missing at least one of the "listen to this episode", "we/i talk about" or "mentioned" markers. Their headings are listed so the patterns in scripts/sections.js can be extended.\n\n` +
      variants.map((v) => `- [${v.number}](${v.url}) missing: ${v.missing.join(', ')}; headings: ${v.headings.map((h) => `"${h}"`).join(', ') || 'none'}`).join('\n') + '\n');
  }
  console.log(`added ${counts.added}, updated ${counts.updated}, unchanged ${counts.unchanged}; ${existing.size} episodes on disk`);
  if (skipped.length) {
    console.log(`skipped ${skipped.length} posts without a leading episode number:`);
    for (const s of skipped) console.log(`  - ${s}`);
  }
}

main().catch((err) => { console.error(err); process.exit(1); });
