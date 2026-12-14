# squarespace publishing steps

What has to happen by hand after the repo changes from 2026-10-06, 2026-10-19, 2026-11-10 and 2026-11-16 are pushed. The index, the episode pages and the note on 249 go live on their own through GitHub Pages once `main` is pushed.

## 1. push the repo, then re-paste the Code Block

`site/embed.html` changed (topic pages now show a one-line intro and a starting episode under the heading). Pages → **episodes** → Edit → the section above the blog list → the Code Block → replace its whole content with the current `site/embed.html`. Save, then check `/episodes?tag=dbt` in a private window.

## 2. episode 244: fix the excerpt

The post's title, body and transcript are about habits; only the **excerpt** field holds episode 243's text (loneliness after college), and Squarespace uses the excerpt for the post's meta description and social preview.

Blog → post **244** → Settings → **Options** → Excerpt. Replace with:

```
new year, same resolutions? in this solo episode, sadie explains why willpower is the least effective way to change and how to design your situations instead: science-backed habits for sleep, friendships and work in 2026.
```

## 3. episode 249: remove the absolute promise

The description and excerpt say the skill ends "100% of your panic attacks" and the first topic bullet says it "stops all panic attacks". The transcript keeps what was said in the audio; the episode page now shows a note under the description instead (`note_html` in `episodes/ep-249.md`).

Blog → post **249** → Edit.

- Description, first two paragraphs → replace with:

  ```
  struggling with panic attacks and nothing seems to help? in this solo episode, i share a psychology-backed dbt skill, the ice dive, that reliably interrupts a panic attack by triggering your body’s dive reflex.

  by the end of this episode, you’ll have a crisis skill in your toolbox for getting through a panic attack, wherever you are and however much anxiety you’re facing.
  ```

- Under **i talk about:**, first bullet → `a dbt skill for stopping a panic attack`
- Settings → **Options** → Excerpt → replace with:

  ```
  struggling with panic attacks and nothing seems to help? in this solo episode, i share a psychology-backed dbt skill, the ice dive, that reliably interrupts a panic attack by triggering your body’s dive reflex. by the end of this episode, you’ll have a crisis skill in your toolbox for getting through a panic attack, wherever you are and however much anxiety you’re facing.
  ```

## 4. typos that are in the posts themselves (2026-10-19)

Most of the spacing typos on episode pages (`dr.blaise`, `solo episode,i`, `usingpsychology`, the blank line in 246 and 261, the doubled space in 260) came from the importer swallowing spaces between bold/italic runs. That's fixed in `scripts/sections.js` and `scripts/lib.js`, and every post was re-imported, so they need nothing in Squarespace. The red opening question now runs through `??` and `??!` too (`site/episode.js`).

These few are in the Squarespace text itself. The episode pages already show the corrected text (`description_override_html` / `excerpt_override` in each episode file); fix the posts so the overrides can go:

- **261**, description: `dr.blaise aguirre` → `dr. blaise aguirre`
- **243**, description: `dr.jeffrey hall` → `dr. jeffrey hall`
- **188**, description: `twentysomethings.A recent` → `twentysomethings. A recent`
- **88**, description and excerpt: `an M.S in` → `an M.S. in`, and `(bit and little t)` → `(big and little t)`
- **199**, excerpt only (Settings → Options → Excerpt): `work,The Breakthrough Years` → `work, The Breakthrough Years`

## 4b. copy fixes from the 2026-11-10 review

Also already corrected on the episode pages (`description_override_html`, `excerpt_override`, `mentioned_override_html`); make the same change in each post:

- **245** and **244**, mentioned: link the whole phrase `grit lab recap ep` (only `grit lab recap` is linked)
- **240**, description: `marriage and family Therapy` → `marriage and family therapy`
- **235**, description: `kara loewentheil—a nyt` → `kara loewentheil— a nyt`
- **234**, description: `anxiety, SI, depression` → `anxiety, si, depression`
- **233**, description: make `options` bold with the rest of `why adolescents deserve better mental health care options`
- **265**, description and excerpt: `brief mentions of SH` → `brief mentions of sh`
- **224**, mentioned: `DBT handout on shame` and `DBT skills for shame` → `dbt …`
- **222**, description and excerpt: `anhalt—clinical` → `anhalt— clinical`, `fit—and` → `fit— and`
- **260**, description: `conference—the` → `conference— the`; excerpt: the same, plus `hardcastle—a` → `hardcastle— a`
- **261** and **262**, description and excerpt: `aguirre—an` → `aguirre— an`
- **263**, excerpt: `better”—mostly` → `better”— mostly`, `recovery—and` → `recovery— and`
- **53**, description: the instagram link covers `@camilavol`; extend it to `@camilavola`

The quote periods (230, 232, 233, 237, 240) needed no post change: `site/episode.js` now keeps punctuation after a CAPS word upright, so it no longer hides under the last capital.

## 4c. copy fixes from the 2026-11-16 review

Handled in code, nothing to change in Squarespace:

- **216–221** are shown all lowercase (description, mentioned, excerpt) like the rest of the lowercase era, with the space after the dash (`uchima— a`). This is a rule in `scripts/build-index.js` (`SENTENCE_CASE_POSTS`), not an override, so the posts can stay as they are.
- **227** title: a lone `I` in a lowercase-era title (213 on) is shown as `i`.
- **224** transcript: chapter headings from 216 on are all lowercase, so `DBT skills…` no longer shows as `dBT skills…`; the same goes for `fomo`, `gen z`, `ai`, `dei`, `cv`, `ed`.
- **224** quote: periods and commas in pull quotes are a little larger with a little room before them (`.sp-pn` in `site/episode.js`), for every quote.

Corrected on the episode pages with an override; make the same change in each post:

- **229**, description: `oday’s guest` → `today’s guest`
- **46**, title: `Bootstrapping a Buisiness` → `Bootstrapping a Business` (the "we talk about" bullet has it too)
- **96**, title: `Living in a Mental Hosptial` → `Living in a Mental Hospital`
- **81**, description and excerpt: `Devision of Behavioral Health` → `Division of Behavioral Health`
- **103**, description and excerpt: `Emalee + Jennifer` → `Emmalee + Jennifer`
- **116**, description, excerpt and bullet: `journies` → `journeys`
- **154**, description and excerpt: `Erin Treolar` → `Erin Treloar`
- **65**, excerpt: `Lindsay Flemming` → `Lindsay Fleming`
- **48**, excerpt: `reating relationships` → `creating relationships`
- **49**, excerpt: `coping mechanims` → `coping mechanisms`
- **57**, excerpt: `personal statment` → `personal statement`
- **42**, mentioned: `Jefferee M. Schwartz` → `Jeffrey M. Schwartz`
- **67**, mentioned: `Foolpororf Guide` → `Foolproof Guide`
- **76**, mentioned: `Dr. Soloon’s books` → `Dr. Solomon’s books`
- **78**, mentioned: `Nuerocycle App` → `Neurocycle App`
- **226**, mentioned: `depressed on vacation tikok` → `depressed on vacation tiktok`
- **256**, mentioned: `dr. blaise aguirre episode` is four links, alternating between *atomic habits* and episode 28; make it one link to episode 28
- **250**, "i talk about": two bullets ran together (`…audit of your lifefiguring out if you’re about to…`); split them after `life`. The chapters are already split.
- **72**, bullet: `gentle lense` → `gentle lens`

## 5. afterwards: re-sync and drop the repo-side overrides

The nightly job only looks at the newest page of posts, so after editing the posts run:

```bash
npm run import:all && npm run build
```

Then remove `excerpt_override` from `episodes/ep-244.md` and `excerpt_override` + `description_override_html` from `episodes/ep-249.md` (keep `note_html`), and the overrides from step 4 (`description_override_html` in 261, 243, 188 and 88; `excerpt_override` in 88 and 199) once those posts are fixed, and the 4b and 4c overrides the same way (4c adds `title_override` in 46 and 96). Run `npm run build` again and push.
