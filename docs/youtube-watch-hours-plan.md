# youtube watch-hours plan: journey playlists + the first compilation

Built 2026-10-26 from YouTube Studio's suggestions plus the repo's own data:
- `analytics/youtube/2026-10-26.json`: lifetime views per video, compared with the 10-25 snapshot for daily growth.
- `index/episodes.json`: titles, tags, guests, durations.
- `index/episodes/ep-NNN.json`: chapter timestamps.

The repo has **views only, not watch time**. Watch hours and average view duration (AVD) below are quoted from Studio.

> **Corrected 2026-10-26.** The first version treated eps 54 and 47 as the channel's biggest traffic engines. They
> aren't on the channel at all: the importer saved a YouTube link from their show notes as the episode's video (54 →
> an SNL boundaries sketch, 47 → another outside link; 53 and 29 have the same problem), so the "views" were someone
> else's videos. Every 54/47 claim is gone. Other episode ids follow the normal pattern (stored only as the episode's
> own video) but haven't been checked against Studio, so anything not quoted from Studio below is marked unverified.

> **Updated 2026-10-29** with Flightcast's 90-day overview and its unique-audience export
> (`flightcast-unique-audience-podcast-2026-08-01-2026-10-29-utc.xlsx`). Three changes: the watch-hours math to the
> Feb 1 deadline (section 1a); 220 and 228, not the newest episodes, are the channel's biggest current draws, so they're
> wired first and playlist E moves up to first priority; and 261's numbers need a same-window check before anything
> else is built on them. No paid promotion has run, so all watch time should count as public.

---

## 1. what the data adds to the studio summary

1. **Studio's own numbers are the reliable base.** The strongest confirmed videos are 198 (316 watch hours), 197
   (168), 96 (71 this year), 261 (49.4) and 239 (22+). Playlists A and B and the compilation are built only on those.
   The repo's lead on 220 (psych majors, about 33 views a day) is now confirmed by Flightcast, and 228 (Duckworth)
   turned out to be the second-biggest draw. See section 1a.
2. **Studio's renamed titles are your recent episodes.** "depression recovery: what i wish i knew at my lowest" is
   **263**. "why you know the coping skills but still feel stuck" is **264** (Shireen Rizvi).
3. **The troubled-teen playlist is in performance order, not story order.** The fix is in playlist B below.
4. **One export would sharpen everything.** In Studio, go to Analytics > Advanced mode > Content, set the range to
   lifetime, and export with Views, Watch time (hours), Average view duration and Average percentage viewed. Drop it in
   `analytics/imports/youtube/`. Then every playlist below can be re-ranked by watch hours instead of views.

---

## 1a. the watch-hours math to feb 1

**Why Feb 1 matters.** Third-party coverage (not yet YouTube's own page) says new Partner Program applicants will need
8,000 public watch hours in 365 days from Feb 1, 2027, up from 4,000; channels already in the program are reported to be
unaffected. Getting in before then avoids a bar about twice as high. The ad revenue itself is small at current views
(roughly $150–600 a year), so this is a time-boxed push, not a reason for new production.

**Estimate for the 365 days ending Feb 1, 2027.** Replace it with Studio's own "public watch hours (last 365 days)"
from the monetization page as soon as you have it.

| Period | Watch hours | Source |
|---|---|---|
| Feb–Apr 2026 | about 555 | lifetime tracker: January was 184.5 h; assumes the same pace |
| May–Jul 2026 | about 575 | implied by Flightcast's +58.6% for Aug–Oct |
| Aug–Oct 2026 | 912 | Flightcast 90-day overview, 2026-08-01 to 10-29 |
| **so far** | **about 2,040** | |
| **still needed** | **about 1,960 in about 95 days** | about 21 h a day, against about 10 h a day now |

**Where the watch time comes from.** Flightcast's export (YouTube daily unique viewers, summed per episode, Aug 1–Oct
29) ranks catalogue videos first: **220** (758), **228** (642), **254** (245), **96** (228), **264** (168), **197** (121),
**263** (108), **261** (104). Two caveats: daily sums count returning viewers more than once, and the export has no
YouTube data for Aug 31–Sep 20, when 261 peaked, so 261 is undercounted there.

**Check 261 before building on it.** Its 5,476 views come from the repo's lifetime snapshot, and its 49.4 watch hours
from Studio with no window recorded. Together they imply about 32 seconds a view. That is either a window mismatch or
broad Home-feed testing that didn't hold viewers. In Studio, set 261 to lifetime and read views, watch time and traffic
sources side by side.

**What closes the gap.** The compilation at about 12 minutes a view needs about 9,800 views to cover 1,960 hours
alone. The cheapest lever is wiring 220, 228 and 254 into the core playlists (section 5), because they already get the
most viewers. New production polish doesn't change this math.

---

## 2. rules for every journey playlist

Keep Studio's three-stage arc (validation → insight → skills) with three additions:

- **The entry video comes first.** A playlist end-screen element plays from video 1, so position 1 should be the video
  people actually click: the feeder, or the most relatable hook.
- **3–5 videos, 1.5–3 hours in total.** Long enough to bank real watch hours, short enough to finish.
- **Title the outcome, not the format.** Use the phrase someone would search for, e.g. "when you feel stuck in
  depression recovery," not "podcast episodes about depression." Keep the lowercase house style.
- **Turn on "Set as official series for this playlist"** in each playlist's settings in Studio, if your channel has the
  option. It tells YouTube the order is intended.
- **Wire it in three places** (section 5): the end screen of every video in it, a pinned comment on its feeder video,
  and a card at the moment the next video's topic comes up.

---

## 3. the playlists

### A. "start here: when you feel stuck in depression recovery"

Studio's four videos, plus the second Aguirre conversation, so the two-parter plays back to back.

| # | Episode | Stage | Why it's here |
|---|---|---|---|
| 1 | **263** what i wish i knew when i didn't want to be alive | validation | Studio: 27.7% of each view watched, 7:04 average watch time. Your story, told to someone at their lowest. |
| 2 | **261** what if part of you doesn't want to get better? (dr. blaise aguirre) | insight | 5,476 views, 49.4 watch hours, which may come from different windows (section 1a). Check before treating it as your strongest recent topic. |
| 3 | **262** your life isn't going to feel like this forever (dr. blaise aguirre) | insight | Part two of the same conversation. 450 views, so it's underexposed. |
| 4 | **264** why you know the coping skills but still feel stuck (dr. shireen rizvi) | bridge | Knowing vs doing: the step between understanding and acting. |
| 5 | **256** 10 years of therapy in 20 minutes | skills | Studio: 26.3% watched. Ends on concrete tools. |

About 2 h 12 m in total.

**Description:**
> if you're in the thick of depression recovery and the usual advice isn't landing, watch these in order. first, what it actually feels like when you can't imagine getting better. then why part of you might resist it, and why knowing the skills isn't the same as using them. last, the things ten years of therapy taught me that i wish i'd known sooner.

### B. "the troubled teen industry: what happened, why it happens, life after"

Reordered from Studio's version into a story.

| # | Episode | Stage | Why |
|---|---|---|---|
| 1 | **198** chrysalis school montana: my troubled teen industry experience | validation / hook | Studio: 316 watch hours, 10:53 average. Your story is the draw. |
| 2 | **196** exposing the troubled teen industry (maia szalavitz) | insight | Studio: 11:26 average, the highest of the three. Explains how it happens. |
| 3 | **197** life after the program (katherine kubler) | recovery | Studio: 168 watch hours. Where people go from here. |
| 4 | **265** why does it take a crisis to be taken seriously? (dr. jill rathus) | what good care looks like | New. Family-based DBT as the contrast. Gives the playlist a hopeful ending. |

About 3 h 15 m. Optionally add **242** (your mental health story, which includes your program) as #1 for viewers who
don't know you yet.

### C. "dbt, explained by the people who do it"

Built from Studio-confirmed DBT videos, with no outside feeder.

| # | Episode | Stage |
|---|---|---|
| 1 | **239** why dbt hits different (dr. maddy ellberger) | insight. Studio: 22+ watch hours, 7:39 average |
| 2 | **264** why you know the coping skills but still feel stuck (dr. shireen rizvi) | insight: why skills don't stick |
| 3 | **96** eileen kelly on dbt at mclean | lived experience. Studio: 71 watch hours this year |
| 4 | **265** dbt for teens and families (dr. jill rathus) | the family side |

About 2 h 38 m. 239 goes first because it has the best confirmed watch time of the four.

### D. "attachment styles and relationships" (unverified, lower priority)

**257** why you can be loved and still feel unlovable (dr. marisa franco) → **202** 5 ways to form a secure
attachment style (thais gibson) → **113** how to make new friends + overcome loneliness → **254** how to help someone
who doesn't want help. About 2 h 2 m. A sensible topic grouping, but nothing in Studio's summary says how these
perform. Order them by watch hours once the export is in.

### E. "struggling in college (even when you're doing everything right)" (first priority)

Rebuilt 2026-10-29. 220 is the channel's biggest current draw, but its viewers come for career advice, so this playlist's
job is to carry them from academics into your core topics.

| # | Episode | Stage | Why it's here |
|---|---|---|---|
| 1 | **220** how to succeed as a psych major | feeder | #1 YouTube draw in Aug–Oct (758 daily viewers summed). |
| 2 | **229** why you're struggling in college (dr. jessi gold) | validation | Same audience, but the subject moves from grades to mental health. |
| 3 | **250** why high achievers still struggle with mental health | insight | 18 minutes. Names the pattern. |
| 4 | **256** 10 years of therapy in 20 minutes | skills | Ends on concrete tools. Studio: 26.3% watched. |

About 2 h 13 m. **221** and **214** are dropped from the earlier version: 221 keeps viewers in career talk and 214
runs 57 minutes. **228** (Duckworth) is the second entry point; it's wired into this playlist in section 5.

### F. "adhd, explained" (unverified, optional)

**77** adhd in women (dr. kojo sarfo) → **142** adhd explained → **180** all about adhd →
**194** treating adhd without medication. About 2 h 51 m.

---

## 4. the first compilation: "when recovery feels impossible"

Studio's topic choice is right: the resistance to getting better, plus your highest-retention solo episodes. The
blueprint below fills it in with real chapter times from `index/episodes/ep-NNN.json`.

**Working title options** (lowercase house style; run them through `/yt-package` before choosing):
- what to do when you feel too stuck to get better (90 minutes of what actually helps)
- for anyone who thinks recovery isn't working (a psychologist, a dbt expert, and my own story)

| Program time | Segment | Source (episode time) | Length |
|---|---|---|---|
| 0:00 | **cold open:** a new 60-second intro to camera, saying who this is for and what's coming | new recording | 1:00 |
| 1:00 | **01 · the part of you that doesn't want to get better** | 261 3:27–12:52 (accepting help, agency) + 17:13–end (self-hatred, what motivates change) | about 20:30 |
| 21:30 | bridge | new 20-second line to camera | 0:20 |
| 21:50 | **02 · why the skills aren't working (yet)** | 264 12:19–22:45 (life worth living goals, getting motivated) + 239 9:28–21:01 (distress tolerance, radical acceptance) | about 22:00 |
| 43:50 | bridge + **content note** (suicide is discussed next; 988) | new recording | 0:30 |
| 44:20 | **03 · what changed when i was at my lowest** | 263 3:00–15:56 (hopelessness, shutting down suicidal thoughts, the mindset shift) + 242 18:02–23:01 (the turning point, the belief that changed recovery) | about 18:00 |
| 62:20 | **04 · ten years of therapy in twenty minutes** | 256, the whole episode | about 20:40 |
| 83:00 | **close:** one line to camera, then the end screen into playlist A | new recording + the YouTube outro | 0:30 + 23.5 s |

**About 84 minutes.** Notes for making it:
- **Chapters:** use the five segment titles. They become the YouTube chapters and give viewers places to jump back in.
- **New recordings:** the cold open, three bridges and the close, about 3 minutes in total. They turn reused episodes
  into a new piece, which matters for YouTube's reused-content policy.
- **Overlays:** reuse what already exists. Episodes 263 and 264 already have graphics, and the 4K overlay pipeline
  (`hyperframes/build/ep265/4k/`) can be pointed at a compilation cut.
- **Description:** link every full episode, so viewers who connect with one go and watch the whole thing.
- **Guests:** let Dr. Aguirre, Dr. Rizvi and Dr. Ellberger know their conversations are in it. It's a courtesy, and an
  easy share for them.
- **Wiring:** point 220, 228 and 254 at it as well as 261 (end screen or pinned comment). They bring the most viewers,
  and the 1,960-hour gap (section 1a) depends on the compilation getting views.
- **Second compilation**, once this one has 28 days of data: a DBT one built from 239, 264, 96 and 265 (playlist C).

---

## 5. wiring the best performers (do this first; it costs no new content)

220 and 228 come first: they're the biggest current draws (section 1a), so each link from them reaches the most
viewers.

| Video | End screen | Pinned comment | Card |
|---|---|---|---|
| **220** psych major | playlist E + 229 | "doing everything right and still struggling? this playlist is for that → [playlist E]" | at "how to avoid burnout as a psych major" (10:16) → 229 |
| **228** duckworth | 250 + playlist E | "grit without burning out is its own skill. if you're the high-achiever type and still struggling, start here → [playlist E]" | at "trying to succeed while avoiding perfectionism + burnout" (31:00) → 250 |
| **254** helping someone | playlist A + 263 | "if you want to understand what it feels like from the inside, this playlist is for that → [playlist A]" | — |
| **198** chrysalis | playlist B + 196 | playlist B link | at the program aftermath → 197 |
| **261** aguirre | playlist A + 262 | playlist A link | at "self-hatred" (17:13) → 263 |
| **239** ellberger | playlist C + 264 | "knowing the skills isn't the same as using them. this playlist is for that → [playlist C]" | — |
| **96** eileen kelly | playlist C + 265 | playlist C link | — |

Your YouTube outro (`hyperframes/renders/4k/outro-youtube-4k60.mp4`) already has the "the latest" and "watch next"
slots and the subscribe circle. On every new upload, set "watch next" to the relevant journey playlist, not a single
video.

---

## 6. how to tell it's working (28 days after setup)

**Baseline:** take a Studio export now, before changing anything.

- **Public watch hours (last 365 days):** Studio's monetization page. Check it weekly against the about 21 hours a day
  needed by Feb 1 (section 1a). This is the deadline number.
- **Watch time from playlists:** Studio > Analytics > Content > Playlists > Watch time. This is the headline number for
  the playlists themselves.
- **Views per playlist start:** above 2 means people are watching on past the first video.
- **End-screen click rate** on 220, 228, 198, 261 and 239: Studio > Analytics > Engagement > End screen element click
  rate.
- **Traffic sources** for the playlist videos: watch for growth in "Playlists" and "Suggested videos."
- **Compilation:** average view duration above about 12 minutes on an 84-minute video beats your best single episode
  in watch hours per view.

## 7. order of work

1. Note the public watch hours (last 365 days) from Studio's monetization page, check 261 in a single lifetime window
   (section 1a), and take a lifetime Content export (section 1, point 4). Together these are the baseline.
2. Create playlist E and wire 220 and 228 (section 5). They're the biggest current draws, so this is the cheapest watch
   time available.
3. Create playlists A and B, wire 254, 198 and 261, and set them as official series where available.
4. Create playlist C and wire 239 and 96.
5. Cut the compilation from section 4: record the 3 minutes of new to-camera pieces, assemble in CapCut, then add
   overlays and render. Wire it from 220, 228, 254 and 261.
6. Use the export to decide on D and F; build only the ones whose lead videos actually get views.
7. Day 28: review against the baseline, then pick the second compilation.
