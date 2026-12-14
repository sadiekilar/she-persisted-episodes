# 265 · jill rathus · overlay plan (v5)

Revised 2026-10-22 from the "YouTube overlay outline" for this episode. Every cue was checked against the transcript.
v3 applies your decisions: no host lower third, chapter 01 split in two (8 chapters), a content note at the top,
the book dated December 1, 2026, and every optional item kept except 38.
v4 trims it to 27 overlays (section 4). Since then, 18 has been removed (Sadie), leaving 26. Cut: 05, 07, 08, 13, 14, 19, 20, 23, 28, 33, 35, 36. Merged: 30 and 31.
Title: **why does it take a crisis to be taken seriously?**

Times below are **raw conversation time** from the transcript (0:00 = "Jill Rathus, welcome to She Persisted").
They are the times before the intro is added and before any cuts, so they will move. That is why every overlay is
pinned to an **anchor phrase**: after export, whisper word timings find each phrase in the cut. The build then uses
the new time, the same way the Rizvi episode was built (`build/ep/locate.mjs`).

Copy is lowercase to match the kit and the Rizvi episode. **bold** = the ink-highlighted word. Quotes use the
transcript's wording; everything else is proposed copy.

---

## 1. Shot changes: the rules

The Rizvi export had 9 overlays land on the wrong shot. These rules decide each case up front. After export, camera
detection (`build/ep/cameras.py`) checks every overlay window. Only the cases the rules can't settle come back to you
as a list, like last time.

| Rule | Applies to | Preferred shot | If the shot is wrong |
|---|---|---|---|
| **A** | Questions asked by you | host single (host preset) · wide (wide preset) | Guest single → guest preset (right column). A cut mid-bubble: end at the cut if ≥ 4 s was shown. Otherwise move it to where you restate the question. |
| **B** | Jill's words: quotes, points, cards | guest single · wide (**centred** preset, so it never covers your head) | On the host single: move to the nearest guest or wide span within ~8 s of the anchor. A host cut of ≤ 3 s inside a card: the card hides and comes back, like #09 last time. Nothing within 8 s → **flag for you**. |
| **C** | Chapter markers | any shot (wide is best) | none needed. Hold 4–6 s and clear before the next speaker's point develops. |
| **D** | Lower thirds | that person's single, or wide | Move to that person's next single or wide span. Jill's fallback is her first real answer at 1:11. |

Across all rules: one overlay at a time, faces and the caption area stay clear, and every overlay stays above the
CapCut bottom gradient (y ≈ 900) if it's in this cut too.

---

## 2. What changed from the outline

1. **Takeaways in Jill's own words where she has a better line than the summary.** "not hypervigilant, but aware" and
   "the five-alarm fire" (19:52) replace *take distress seriously before it escalates*. "it's a class on emotions" (32:53) replaces *skills group = learning and practicing together*.
2. **Labels on teens' words.** "you really seem to get it" and "i'm trying hard every minute of every day" are things
   **teens** say to Jill. Without a small *what teens tell her* label, viewers will read them as Jill's own words.
3. **No question bubbles for your questions.** The chapter markers carry them (v4 trim). If one comes back, it lands on
   the sentence where you finish asking, holds ~7 s, and clears before Jill answers.
4. **Added:**
   - a fourth step in the validation stepper ("name what they might feel", which Jill says at 5:44)
   - the skills-manual poster (15:06)
   - the parents' replies in message bubbles (23:00)
   - the parenting styles as comparison cards, so **authoritative** sits beside **authoritarian** and can't be misread
5. **Moved:** the chapter 04 marker lands on your question "why does it sometimes take a crisis…" (18:02), not 17:52.
   It's the episode title, so it gets said and shown at the same moment.
6. **Shortened:** the "whole picture" panel. Jill sums up duration and functioning herself at 16:59. The card lands
   there, so it's ~10 s, within the outline's 8–12 s spec, not 32 s.

---

## 3. Placements

Component names are files in `hyperframes/compositions/components/`. Rule = section 1.

### Opening · 0:00–0:51

| # | Anchor phrase | Raw | Overlay → component | Copy | Rule |
|---|---|---|---|---|---|
| 00 | "Jill Rathus, welcome to She Persisted" | 0:00 → 0:07 | content note → `cream-reminder` | content note: brief mentions of **self-harm** and **suicide**. / if you’re struggling, call or text **988**. | C |
| 01 | "You are a psychologist, a professor" | 0:08 → 0:14 | lower third → `name-tag` | **dr. jill rathus** / co-developer of dbt for adolescents | D |

### Chapter 01 · 0:52–8:14

| # | Anchor phrase | Raw | Overlay → component | Copy | Rule |
|---|---|---|---|---|---|
| 03 | "I wanted to start by setting the scene" | 0:52 → 0:57 | chapter → `section-header` | 01 · what the first session feels like | C |
| 04 | "You really seem to get it" | 3:58 → 4:09 | quote → `key-phrase` | *what teens tell her* / “you really seem to **get it**.” / “i thought you were just gonna tell me what’s wrong with me.” | B |
| 06 | "listen to what they have to say" | 5:39 → 6:02 | steps → `stepper` (each step on its word) | listen 5:39 · reflect back 5:42 · name what they might feel 5:46 · let them **correct you** 5:57 | B |

### Chapter 02 · 8:15–12:19

| # | Anchor phrase | Raw | Overlay → component | Copy | Rule |
|---|---|---|---|---|---|
| 07a | "And having worked with so many families" | 8:15 → 8:20 | chapter → `section-header` | 02 · when parents and teens see different problems | C |
| 09 | "I'm trying hard every minute of every day" | 9:58 → 10:06 | quote → `key-phrase` | *what teens tell her* / “it’s not about trying harder. i’m trying hard **every minute of every day**.” | B |
| 10 | "The biosocial theory in DBT" | 11:21 → 11:33 | term → `ep-saved-card` | **biosocial theory** / some kids are wired with more **powerful emotions**. / “just try harder” feels invalidating, and shuts them down more. | B |

### Chapter 03 · 12:20–17:51

| # | Anchor phrase | Raw | Overlay → component | Copy | Rule |
|---|---|---|---|---|---|
| 11 | "One thing you're kind of alluding to" | 12:20 → 12:25 | chapter → `section-header` | 03 · “just being a teenager,” or something more? | C |
| 12 | "normalizing pathological behavior" | 12:29 → 12:37 | term → `key-phrase` (split) | normalizing the **pathological** ↔ pathologizing the **normal** | A |
| 15 | "a new edition of the skills manual" | 15:06 → 15:15 | book → `ep-poster` + pill | cover: *DBT Skills for Adolescents*, 2nd ed. (`assets/ep265/dbt-skills-for-adolescents-2e-cover.webp`) · pill: **out december 1** | B |
| 16 | "indicators that they're lasting" | 16:59 → 17:09 | takeaway → `ep-saved-card` | look at the **whole picture**: / **how long** has it lasted? weeks and months, or one tough weekend? / is it affecting **daily life**? eating, friends, school. | B |

Item 12: "Normalizing pathological behavior vs. pathologizing normative
behavior" is one of DBT-A's three adolescent-family dilemmas, and according to `docs/rathus-miller-prior-coverage.md`
the show has never named one. Here you name it yourself, so it gets rule A.

Item 15: the pill says "out december 1" because that stays true whether the episode airs before or after
publication. The cover is 600×789, taller than the poster's 420×525 frame. With the frame's `object-fit: cover`, it
would trim the "SECOND EDITION" band and the forewords line, so this item needs a 420×552 frame. At 4K the cover is
upscaled 1.4×; a larger cover file from the publisher would be sharper.

### Chapter 04 · 17:52–25:16

| # | Anchor phrase | Raw | Overlay → component | Copy | Rule |
|---|---|---|---|---|---|
| 17 | "Why does it sometimes take a crisis" | 18:02 → 18:08 | chapter → `section-header` | 04 · why does it take a crisis? | C |
| — | 18:10 → 19:43 | — | **clear** | Jill describes a suicide attempt, finding razors, and cuts. No overlays. | — |
| 21 | "Can I talk to you?" | 22:11 → 22:25 | teen bubbles → `message-bubbles` | “can i talk to you?” · “i had a really hard day at school.” · “i feel like my friends don’t wanna be my friends anymore.” | B |
| 22 | "Okay, later" | 23:00 → 23:07 | parent replies → `message-bubbles` (reply side) | “okay, later.” · “okay, soon.” · “you’ll be fine.” · “this is a phase.” | B |
| 24 | "To be clear about their primary emotions" | 24:46 → 24:55 | list → `key-phrase` (list) | say the **primary emotion**: / “i’m sad.” 24:47 · “i’m hurt.” 24:48 · “i’m really worried about this.” 24:50 | B |

Items 21 and 22 work as a pair: the bid, then what busy parents say back. Item 24 echoes your primary/secondary emotions segment in ep 256. Clear it before the "what's wrong
with you? you always do this" line at 24:55.

### Chapter 05 · 25:17–28:06

| # | Anchor phrase | Raw | Overlay → component | Copy | Rule |
|---|---|---|---|---|---|
| 25 | "once you get past this point" | 25:20 → 25:26 | chapter → `section-header` | 05 · how much control is too much? | C |
| 26 | "kind of right in the middle" | 27:29 → 27:54 | 3 styles → `comparison-cards` (staged) | **authoritarian**: strict, punishment, criticism (dimmed) · **permissive**: lenient, low standards (dimmed) · **authoritative**: rules + structure (27:33) · warmth + back-and-forth (27:48) (highlighted) · footer at 27:55: *baumrind’s research on parenting styles* | B |

Item 26 runs ~25 s, longer than the outline's 8–12 s panel spec, but the content arrives in three stages. The
shorter fallback is the outline's single panel: **authoritative parenting** / clear expectations + warmth / structure +
open communication, at 27:29 → 27:41.

### Chapter 06 · 28:07–35:07

| # | Anchor phrase | Raw | Overlay → component | Copy | Rule |
|---|---|---|---|---|---|
| 27 | "The family piece is so important" | 28:07 → 28:12 | chapter → `section-header` | 06 · why the whole family needs support | C |
| 29 | "Individual therapy is private" | 30:00 → 30:19 | card, 2 sentences → `ep-saved-card` | individual therapy is **private**. → (30:12) family involvement helps skills carry into **home life**. | B |
| 30 | "What do you wish your parents understood better about you" | 31:07 → 31:38 | checklist → `checklist`. The title is Jill's question; items appear as she lists them (31:21–31:28); checks land on "check, check, check" (31:35) | **what do you wish your parents understood better about you?** / understanding you better · their own focus · their own emotion regulation · how they talk to you | B |
| 32 | "not a group where you share all your deepest, darkest secrets" | 32:42 → 32:58 | belief → reframe → `redline` | ~~a group where you share your deepest, darkest secrets~~ → it’s a **class on emotions**. | B |

### Chapter 07 · 35:08–38:55

| # | Anchor phrase | Raw | Overlay → component | Copy | Rule |
|---|---|---|---|---|---|
| 34 | "I mentioned that I did a long period" | 35:08 → 35:13 | chapter → `section-header` | 07 · giving a teenager their life back | C |
| 37 | "applying them out there in their lives" | 37:13 → 37:22 | point → `key-phrase` | practice skills **where life happens**. | B |

### Chapter 08 · 38:56–41:06

| # | Anchor phrase | Raw | Overlay → component | Copy | Rule |
|---|---|---|---|---|---|
| 39 | "You've worked with so many families" | 38:56 → 39:02 | chapter → `section-header` | 08 · what getting better looks like | C |
| 40 | "Not only saved my kid" | 39:53 → 40:01 | hero quote → `red-card` | “not only saved my kid, but **saved our family**.” | B |

Item 40 is the only overlay inside Jill's hope answer. It's the episode's emotional peak, and the same line would
also make a strong Short.

End card: after the outro audio, as in the Rizvi build (`ep-endcard-youtube` / `ep-endcard-podcast`).

**Count:** 27 overlays: 8 chapter markers, 1 lower third, 1 content note and 17 others. That's about one every
90 seconds, with a card, quote or question about every 2½ minutes. The Rizvi episode had 12 in 31 minutes.

---

## 4. Decided (2026-10-22)

- Jill's lower third reads **dr. jill rathus**. You don't have one.
- **Chapter 01 is split** at 8:15, making 8 chapters. 0:52–12:19 was 11½ minutes, nearly twice the next-longest
  chapter, and it held two topics. Your show notes already list them as separate bullets ("what an initial dbt
  appointment can look like" and "common concerns that teens + parents have").
- The content note is on (item 00). It names suicide as well as self-harm, because Jill mentions a suicide attempt
  and suicidal thinking (14:23, 18:50, 21:10).
- The book publishes December 1, 2026 (item 15).
- Every optional item is kept except 38.
- **Trimmed to 27.** The cuts follow three rules:
  - Drop a question that repeats the chapter marker: 08, 13, 35.
  - Drop a question that is answered by the very next overlay: 05, 20, 23.
  - Thin out the crowded stretches: 14, 19, 36, plus 07, 28 and 33.
  - 30 and 31 merge into one checklist.
  - None of your questions appear as bubbles now. The chapter markers carry them.
  - Easiest to bring back if wanted: 19 ("they're not doing it on purpose") and 28.

**Show notes, for you to fix:** the content warning names only SH. The book link reads "dbt skills manual for
adolescents: second edition". The second edition's actual title is *DBT Skills for Adolescents: Training Manual for
Clinicians*.

## 5. After the export

1. Whisper word timings on the export (`build/transcribe-words.py`).
2. Locate every anchor phrase above in the cut.
3. Camera detection on the export (`build/ep/cameras.py`), then apply the rules in section 1.
4. A short conflict list comes back to you: only the cases the rules couldn't settle, with the shot timeline for
   each.
5. Build, then a review sizzle (`make-sizzle.sh`) before the full render.
6. YouTube chapters from the final-cut times. The list needs a 0:00 entry for the intro and ≥ 10 s per chapter.
   `/yt-chapters` checks both.

## 6. Shots in the export (2026-10-22)

Source: `hyperframes/assets/source/265-jill-rathus-main.mp4`. That's the main conversation only, 41:06, 3840×2160,
60 fps. The intro and outro come later. Its timing matches the transcript to within ~1 s, so the raw times above are
also cut times until the intro is added.

- **Cameras:** three, with no CapCut zooms. Jill's single is on screen 25.3 min, the wide 9.7 min, your single 6.1 min.
  There are 219 shots; the median shot is 12.5 s, and 34 are under 2 s (quick cutaways).
- **Different framing from Rizvi.** Jill's single frames her near the centre with the mic on the right, and the wide
  is tighter. The Rizvi presets don't carry over:
  - the old centred-wide position sits on Jill's face on her single
  - the old right column clips the top of your head on your single and on the wide
- **One zone is clear on all three shots: upper left, x 60–580, y 70–330.** It's above Jill's head on her single and
  on the wide, and over blurred shelves on your single. An overlay there never has to move or hide when the shot
  cuts. It's narrow (520 × 260), so bigger panels need a shot-specific spot:
  - Jill's single: the right column x 1000–1860, over the mic and shelves.
  - The wide: the centre gap between the two of you, x 700–1060, from the top down to the console (y ≈ 650).
- **No conflicts with the shot rules.** None of Jill's overlays land on your single, except two 1 s cutaways inside
  card 29. Those don't matter in the upper-left zone, which is clear on your single too.
- **Cuts inside windows are the real issue.** 14 of Jill's 18 overlays have a guest↔wide cut inside them, usually a
  3 s wide insert. That's why the upper-left zone should be the default. Items that need a storyboard decision:
  - **15, the book poster:** entirely on the wide. Put it in the centre gap at 0.8× (336 × 442), as Rizvi did.
  - **26, the parenting-styles cards:** 25 s with four cuts. Three cards don't fit the upper-left zone.
  - **30, the checklist:** 3.7 s on Jill's single, then 27 s on the wide. Start it at the cut to the wide (31:10.5)
    and use the centre gap.
  - **40, the hero quote:** `red-card` is the big quote card, so it needs a size check.

Every overlay, with the shots under its window (from `build/ep265/report.mjs`):

| # | Rule | Overlay | Window (cut time) | Shots under it | Verdict |
|---|---|---|---|---|---|
| 00 | C | content note | 0:00.0 → 0:06.9 | wide 0:00.0–0:06.9 | ok |
| 01 | D | lower third · dr. jill rathus | 0:07.7 → 0:13.7 | wide 0:07.7–0:13.7 | ok |
| 03 | C | ch 01 · what the first session feels like | 0:51.4 → 0:56.4 | host 0:51.4–0:56.4 | ok |
| 04 | B | quote · you really seem to get it | 3:57.5 → 4:08.5 | wide 3:57.5–4:08.5 | ok |
| 06 | B | stepper · validation | 5:39.0 → 6:02.0 | guest 5:39.0–5:54.5 · wide 5:54.5–5:57.5 · guest 5:57.5–6:02.0 | ok · cut at 5:54.5, 5:57.5 |
| 07a | C | ch 02 · when parents and teens see different problems | 8:14.8 → 8:19.8 | wide 8:14.8–8:19.8 | ok |
| 09 | B | quote · every minute of every day | 9:58.6 → 10:06.6 | guest 9:58.6–9:59.5 · wide 9:59.5–10:01.5 · guest 10:01.5–10:06.6 | ok · cut at 9:59.5, 10:01.5 |
| 10 | B | term · biosocial theory | 11:21.4 → 11:33.4 | guest 11:21.4–11:33.4 | ok |
| 11 | C | ch 03 · just being a teenager | 12:20.7 → 12:25.7 | wide 12:20.7–12:23.0 · host 12:23.0–12:25.7 | ok · cut at 12:23.0 |
| 12 | A | term · the dilemma | 12:28.5 → 12:36.5 | host 12:28.5–12:36.5 · wide 12:36.5–12:36.5 | ok · cut at 12:36.5 |
| 15 | B | book poster | 15:07.2 → 15:16.2 | guest 15:07.2–15:07.5 · wide 15:07.5–15:16.2 | ok · cut at 15:07.5 |
| 16 | B | card · whole picture | 16:59.5 → 17:09.5 | guest 16:59.5–17:00.0 · wide 17:00.0–17:03.0 · guest 17:03.0–17:09.5 | ok · cut at 17:00.0, 17:03.0 |
| 17 | C | ch 04 · why does it take a crisis? | 18:01.9 → 18:07.9 | host 18:01.9–18:07.9 | ok |
| 21 | B | teen bubbles | 22:11.2 → 22:25.2 | guest 22:11.2–22:24.5 · wide 22:24.5–22:25.2 | ok · cut at 22:24.5 |
| 22 | B | parent replies | 23:00.0 → 23:07.0 | guest 23:00.0–23:07.0 | ok |
| 24 | B | list · primary emotions | 24:46.7 → 24:55.7 | guest 24:46.7–24:55.7 | ok |
| 25 | C | ch 05 · how much control | 25:19.2 → 25:25.2 | host 25:19.2–25:25.2 | ok |
| 26 | B | comparison · parenting styles | 27:29.3 → 27:54.3 | guest 27:29.3–27:33.0 · wide 27:33.0–27:36.0 · guest 27:36.0–27:50.0 · wide 27:50.0–27:53.0 · guest 27:53.0–27:54.3 | ok · cut at 27:33.0, 27:36.0, 27:50.0, 27:53.0 |
| 27 | C | ch 06 · whole family | 28:06.3 → 28:11.3 | host 28:06.3–28:11.3 | ok |
| 29 | B | card · individual therapy is private | 29:59.5 → 30:18.5 | guest 29:59.5–30:02.5 · host 30:02.5–30:03.5 · guest 30:03.5–30:18.0 · host 30:18.0–30:18.5 | hide during host 30:02.5–30:03.5, 30:18.0–30:18.5 |
| 30 | B | checklist | 31:06.8 → 31:37.8 | guest 31:06.8–31:10.5 · wide 31:10.5–31:37.8 | ok · cut at 31:10.5 |
| 32 | B | redline · class on emotions | 32:42.1 → 32:58.1 | guest 32:42.1–32:46.5 · wide 32:46.5–32:51.0 · guest 32:51.0–32:58.1 | ok · cut at 32:46.5, 32:51.0 |
| 34 | C | ch 07 · life back | 35:08.2 → 35:13.2 | wide 35:08.2–35:13.2 | ok |
| 37 | B | point · where life happens | 37:12.8 → 37:21.8 | guest 37:12.8–37:19.5 · wide 37:19.5–37:21.8 | ok · cut at 37:19.5 |
| 39 | C | ch 08 · getting better | 38:55.3 → 39:01.3 | wide 38:55.3–39:01.3 | ok |
| 40 | B | hero quote · saved our family | 39:53.7 → 40:01.7 | guest 39:53.7–39:56.5 · wide 39:56.5–39:59.5 · guest 39:59.5–40:01.7 | ok · cut at 39:56.5, 39:59.5 |

## 7. Storyboard v1 (2026-10-22)

Storyboard (private page): https://claude.ai/artifact/EmrtAWZAQttW9EbCbFWATs. Every overlay is rendered with the real kit
components over the export, plus the six decisions to make before the build.

- Spec: `hyperframes/build/ep265/spec.mjs`. Build: `node build/ep265/build.mjs`, which writes `hyperframes/ep265/index.html`,
  a separate render folder, so the Rizvi `index.html` is untouched.
- Frames: `hyperframes snapshot ep265 --at …` into `build/ep265/board/`. Page: `node build/ep265/storyboard.mjs <dir>`.
- Approving the storyboard approves this spec; the build renders from the same file.

## 8. 4K render (2026-10-22)

Final file: `hyperframes/renders/4k/265-jill-rathus-main-4k60.mp4`. Main conversation only, 41:06, 3840×2160 at
60 fps, H.264 at 35 Mbps, with the export's audio copied unchanged. 6.75 GB. The intro and outro are still to come.
Built by `build/ep265/4k/assemble.sh`: the 25 overlay windows are rendered as 4K60 alpha and composited onto the
untouched export. Spot checks against the export at six points match within 0.05 s. About 83 isolated single frames
were dropped while the Mac slept mid-render. Sadie reviewed the file and kept it.
