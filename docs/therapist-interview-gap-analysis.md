# she persisted: catalogue performance and content gaps for the next therapist interview

Prepared 2026-11-10 from the repository as it stands today (259 episodes, 1–266). Evidence is labelled throughout:

- **Measured**: a number computed from the repo's analytics files.
- **Qualitative**: what transcripts, show notes or listener feedback say.
- **Hypothesis**: my reading. It is not proven by the data.

Every performance figure is a **correlation**. None of it shows that a topic caused an episode to do well.

---

## Bottom line

1. **Pick: a therapist on perfectionism that shows up as procrastination** ("why you put off the things you care about most"). It has the best mix of demonstrated interest, a real expertise gap, fit for both college students and the 23–27 core, and almost no overlap with ep 266. Release it in early December, when finals give it a natural hook.
2. **Runner-up: social anxiety's "post-mortem" loop** ("why you replay every conversation"). The demand evidence is stronger, but it sits in the same social scenes as 266. Hold it for January.
3. **Don't make the next guest episode about college as a topic.** College is the stated target, but guest episodes framed around college have under-performed their neighbours. Use college *examples* inside a psychological topic instead.

---

## 1. What the repository contains (Step 1)

| Area | What's there | Files |
|---|---|---|
| Episode metadata | Title, date, tags, guests, summary, "we talk about" bullets, chapters with timestamps, duration, pull quotes for all 259 episodes | [`episodes/ep-NNN.md`](../episodes/), [`index/catalogue.md`](../index/catalogue.md), [`index/catalogue-brief.md`](../index/catalogue-brief.md), [`index/summaries.md`](../index/summaries.md) |
| Transcripts | A transcript inside every episode file; none is under 500 words. Some are flagged partial or low quality | [`index/backfill.md`](../index/backfill.md), [`index/transcript-sync-audit.md`](../index/transcript-sync-audit.md) |
| Topic labels | 17 Squarespace tags (self-improvement 76, depression 64, anxiety 63 …), plus tag and topic review files | [`index/tags-review.md`](../index/tags-review.md), [`index/topics-review.md`](../index/topics-review.md) |
| **Apple Podcasts** | Per-episode **monthly** plays, listeners, engaged listeners and time, split by follower / non-follower (through 2026-10-08); lifetime per-episode table; 71 written reviews | [`analytics/apple/episode-monthly.json`](../analytics/apple/episode-monthly.json), [`analytics/apple/2026-10-08-all-time.json`](../analytics/apple/2026-10-08-all-time.json), [`analytics/apple/reviews.json`](../analytics/apple/reviews.json) |
| **Spotify** | Per-episode lifetime plays and audience, **first-7-day completion %**, **first-30-day discovery impressions** (both equal windows), comments count (eps 42–263, as of 2026-10-09); audience age, gender and geography; impressions by source for Jul–Oct 2026 | [`analytics/spotify/episodes.json`](../analytics/spotify/episodes.json), [`analytics/spotify/audience.json`](../analytics/spotify/audience.json) |
| **YouTube** | Nightly per-video views, likes and comments since 2026-10-25 (lifetime-to-date); Shorts counts per episode | [`analytics/youtube/`](../analytics/youtube/), [`index/analytics.json`](../index/analytics.json) |
| Flightcast | One lifetime "total plays" list (rounded to 3 digits; mixed provenance) | [`analytics/flightcast/2026-10-09.json`](../analytics/flightcast/2026-10-09.json) |
| Show level | Monthly downloads since 2019; dated context events (hosting move, an Apple feature in Aug–Sep 2026) | [`analytics/show-monthly.json`](../analytics/show-monthly.json), [`analytics/events.json`](../analytics/events.json) |
| Existing audience analysis | Coded review of 91 listener reviews and comments plus 125 TikTok comments | [`docs/listener-feedback-analysis.md`](listener-feedback-analysis.md) |

**What's missing or weak**

- **No per-episode download curve.** Apple is monthly, Spotify plays are lifetime, and Flightcast is a single rounded snapshot. "First 7 or 30 days" plays can't be computed for any platform. The closest equal windows are Apple's publish month plus the following month, and Spotify's 7-day completion and 30-day impressions.
- **YouTube episode views are effectively missing from the index.** [`index/analytics.json`](../index/analytics.json) reports `in_playlist: false` and 0 views for *every* episode. The stored playlist only holds about 24 older video ids, so per-episode views never get counted. I joined the raw snapshots to each episode's `youtube_id` as a workaround, but those are lifetime-to-date numbers from a 17-day series. **This is a pipeline bug worth fixing.**
- **No promotion log.** `analytics/imports/social/` is empty: no Instagram, TikTok or newsletter data per episode. Guest audience size and guest reshares aren't recorded. Shorts counts per episode are the only promotion proxy available.
- **No listener demand data** beyond reviews: no survey, no comment text (Spotify gives counts only), no search-query data except one Spotify impressions-by-source export.
- The newest episodes (264–266) have no Apple or Spotify data yet. 266 has 128 YouTube views in three days, which is too early to read.

---

## 2. How performance was measured

**Measured, with these definitions:**

- **Apple early plays:** plays in the publish month plus the next month (roughly the first 30–60 days; this varies with the publish day).
- **Neighbour lift:** an episode's metric ÷ the median of the 5 episodes on each side. This adjusts for audience size at the time, hosting changes and platform-wide shifts (for example, Spotify discovery impressions fell by roughly three-quarters across all of 2025). It also roughly matches episode age, so older episodes don't win on lifetime totals alone.
- **Reach** = geometric mean of Apple early-plays lift and Spotify plays lift. For eps 257+, Apple only, because their Spotify lifetime plays are only weeks old.
- Also tracked: **Spotify 7-day completion %**, **Spotify 30-day discovery-impressions lift** (how often Spotify put the episode in front of people) and **YouTube views lift**.
- **Theme comparisons use eps 174–263 (Jan 2024 – Sep 2026)**, the closest match to today's audience. Older episodes are cited where they're the only evidence.

**Confounds I can't remove (label everything below with these in mind):**

- **Guest popularity:** 228 (Angela Duckworth) and 189 (Johann Hari) are guest-driven outliers. The ADHD guests have their own followings.
- **The Apple feature, Aug–Sep 2026.** Non-follower share was 54–71% on eps 257–263, against roughly 30–40% normally ([`analytics/events.json`](../analytics/events.json)). That inflates every episode from that window, and all but two of them are guest episodes.
- **Promotion:** eps 230–256 with ≥10 Shorts (n=5) have a median reach of 1.24 vs 1.05 for those with ≤6 (n=21). That could be promotion lifting episodes, or Sadie clipping the ones she already liked.
- **Small samples:** most themes have 3–13 episodes. Differences under about ±0.2 are noise.

---

## A. Catalogue findings

### What has historically worked (measured, 2024–26 theme medians vs neighbours)

| Theme (primary focus) | n | Reach | Apple early | Spotify plays | Spotify discovery | 7-day completion | YouTube |
|---|---|---|---|---|---|---|---|
| Therapy, treatment, DBT, help-seeking | 11 | **1.36** | 1.41 | 1.27 | 0.94 | **43%** | 1.71 |
| ADHD | 2 (+2 older, both strong) | **1.49** | 1.73 | 1.34 | 1.35 | **68%** | 2.15 |
| Troubled teen industry | 4 | 1.24 | 1.13 | 1.31 | 1.02 | 57% | **12.9** |
| Achievement, perfectionism, burnout, grit | 5 | 1.16* | 0.93 | 1.30 | 0.83 | 29% | 1.34 |
| Anxiety, overthinking, emotion regulation | 8 | 1.09 | 1.27 | 0.97 | 0.82 | 31% | 0.73 |
| Friendship, loneliness, belonging | 5 | 1.07 | 1.01 | 1.03 | **1.23** | **20%** | 0.80 |
| Depression and coping | 13 | 1.02 | 1.02 | 1.01 | 0.81 | 35% | 0.94 |
| Habits, happiness, self-improvement | 5 | 1.00 | 0.91 | 1.09 | 1.08 | 29% | 0.92 |
| Self-worth, self-criticism, validation | 8 | 0.99 | 0.95 | 1.02 | 0.99 | 31% | 0.69 |
| Family, boundaries, generational | 7 | 0.95 | 0.96 | 0.86 | 1.10 | 27% | 0.70 |
| Social media, tech, "Gen Z" discourse | 3 | 0.94 | 1.11 | 0.79 | 0.69 | 38% | 0.56 |
| Dating, attachment | 3 | 0.92 | 0.82 | 1.04 | 1.13 | 28% | 1.10 |
| **College (as the frame)** | 7 | **0.80** | 0.85 | **0.70** | 1.03 | 22% | 1.21 |
| **Career, 20s transition** | 5 | **0.59** | 0.71 | 0.93 | 1.22 | 25% | 0.53 |

\*Driven by 228 (Duckworth, 2.21). Without it, the median is about 1.0.

**Individual over-performers (measured reach, 2024–26):**
- Guest outlier: 228 Duckworth (2.21).
- Solos: [256 "10 years of therapy in 20 minutes"](../episodes/ep-256.md) (1.72), [205 "What I Wish I Knew About Anxiety"](../episodes/ep-205.md) (1.63), [252 "stop overthinking"](../episodes/ep-252.md) (1.42; Spotify discovery 2.12×), [247 "do i need therapy, or is this just life?"](../episodes/ep-247.md) (1.38; discovery 2.10×), [253 "why therapy didn't work… until this"](../episodes/ep-253.md) (1.36).
- Guests: 262 and 261 with Dr. Aguirre (1.54, 1.52; Apple-feature window), [180 ADHD, Olivardia](../episodes/ep-180.md) (1.51; 83% 7-day completion, the highest of the period), 194 ADHD (1.47), [182 Anxiety 101, Rosmarin](../episodes/ep-182.md) (1.43), 218 social media (1.42).

**Pre-2024 over-performers worth knowing:** [113 Franco on friendship and social anxiety](../episodes/ep-113.md) (Apple 2.70×, Spotify 2.53×), [77 ADHD in women](../episodes/ep-077.md) (2.37× / 4.0×; 4th in Spotify all-time consumption hours), [155 perfectionism](../episodes/ep-155.md) (Apple 1.88×), 146 "stop rejecting reality" (2.07×), [54 attachment styles](../episodes/ep-054.md) (1.42× / 2.54×).

**Consistent under-performers (measured):**
- Career and the 20s transition: 193 (0.38), 223 (0.52), 213 (0.61), 259 "lost after graduation" (0.59).
- College-framed guest episodes: [251 Kaufman](../episodes/ep-251.md) (0.51), 149 (0.59), [229 Gold](../episodes/ep-229.md) (0.74), [219 Walton](../episodes/ep-219.md) (0.89). The exception is 147, a college psychiatrist with concrete do's and don'ts (1.31× / 1.14×).
- Macro "Gen Z" framings: 192 (0.58), 237 (0.59), 235 (0.53).
- How-to solos on narrow tasks: 249 panic attack (0.64), 244 habits (0.68), 195 family vacation (0.60).

### Patterns among high performers (hypotheses, with the evidence behind each)

1. **Sadie's treatment story plus a clinician explaining it.** The help-seeking and treatment theme is the strongest in the catalogue on reach *and* completion, and the listener-feedback review found Sadie's own story is the most-praised feature (33 of 91 items). *Qualitative and measured agree here, which is rare.*
2. **A second-person internal experience beats a generational diagnosis.** Titles naming something the listener feels ("why you can be loved and still feel unlovable", "do i need therapy, or is this just life?") had a median reach of **1.11** (n=15). Titles about Gen Z or institutions ("why college feels different for gen z", "can gen z actually make change?") had **0.66** (n=7). *I sorted the titles into those groups myself, so treat this as a strong hypothesis, not a result.*
3. **"Why does my brain do this?" beats "here are tips".** Self-sabotage (106, 1.36× / 1.28×), getting stuck (139, 1.31× / 1.42×) and perfectionism (155) out-performed tips-style habit solos (209 0.64× Apple; 244 0.68 reach).
4. **Condition-specific clinical explainers hold attention.** ADHD (68% median 7-day completion), troubled teen industry (57%) and resilience (212, 79%) have the highest completion. Friendship episodes get *discovered* (1.23× impressions) but have the *lowest* completion (20%). People click, then don't finish. *(Hypothesis: the topic is relatable but the content didn't add enough beyond the title.)*

### Topics covered repeatedly (qualitative, hand-checked primary episodes)

- **Depression:** ~24 primary episodes.
- **Therapy, DBT and treatment:** 40+, including 15 troubled-teen-industry episodes.
- **Anxiety and emotion regulation:** ~20.
- **Family and boundaries:** ~16, plus many episodes aimed at parents.
- **College adjustment:** 14, plus 7 on applications and majors.
- **Self-worth:** 11.
- **Friendship and loneliness:** 9, **five of them since Sep 2025** (232, 243, 245, 257, 266).
- **Help-seeking specifically:** 147, 229, 247, 255, 260, 265.

### Solo vs guest (measured, eps 174–263)

| | n | Reach | Apple early | Spotify plays | Spotify discovery | 7-day completion |
|---|---|---|---|---|---|---|
| Guest | 56 | 1.05 | **1.08** | 0.97 | **1.10** | **38%** |
| Solo | 34 | 1.09 | 0.94 | **1.12** | 0.85 | 30% |

- **Overall reach is a tie.** Guests get more early Apple plays, more Spotify discovery, and higher 7-day completion even though they run longer. Solos keep accumulating Spotify plays over time.
- **The lead flips by period:** guests led in 2024 (1.07 vs 0.91), solos in 2025 (1.11 vs 0.94), guests again since Nov 2025 (1.18 vs 1.07). The latest guest lead is confounded by the Apple feature.
- **Qualitative:** listeners praise guests for quality but never name one as their reason to listen ([listener-feedback-analysis §1.6](listener-feedback-analysis.md)).
- **Implication (hypothesis):** a therapist episode wins when the clinician supplies a *mechanism and a protocol* that Sadie can't, which is how 180, 182 and 262 worked. A guest giving generational commentary loses (251, 237, 192).

### Platform differences (measured)

- **YouTube long-form is small and spiky.** Most episodes get about 50–300 lifetime views. Spikes come from guest names or search-intent titles: 228 Duckworth 8,426; 261 Aguirre 5,491; 220 "psych major" 3,544; 254 1,317; 211 "grit" 1,222. The troubled-teen-industry and ADHD episodes over-index on YouTube.
- **Spotify discovery in 2026 favours second-person "why/stop/do I" solo titles:** 252 2.12×, 247 2.10×, 253 1.97×.
- **Apple** is the most feature-sensitive platform (Aug–Sep 2026).

### Who the audience actually is (measured, Spotify 2026)

- 86% female.
- Ages: **0–17 5%, 18–22 11%, 23–27 42%**, 28–34 11%, 35–44 11%, 45–59 18%.
- Only about 16% of current Spotify listeners are in the 15–22 college band, and 18% are parent-aged.
- **Hypothesis:** this probably explains part of why college-framed episodes under-perform. A topic that works for an 19-year-old *and* a 25-year-old (perfectionism, social anxiety, dating) has a much bigger current audience than one that only applies to freshmen.

---

## B. Content-gap matrix

Depth scale: **primary focus** (episode is about it) › **substantial** (a chapter or segment) › **secondary** (recurs) › **brief** (passing mentions). Mention counts come from a keyword pass over all 259 transcripts. Gaps were then verified by reading the relevant passages.

| Theme | Primary-focus episodes | Depth and format | Performance evidence (measured) | Remaining opportunity |
|---|---|---|---|---|
| Anxiety, overthinking, emotion regulation | 5, 47, 56, 69, 85, 90, 91, 95, 131, 132, 138, 143, 153, 174, 182, 205, 206, 238, 249, 252 | Deep. Mostly Sadie's DBT/CBT explainers. Clinicians: 91, 182, 206 | 1.09; 205, 252, 182 strong; 249 weak | **Social anxiety is never treated clinically.** 214's title says "social anxiety" but the phrase never appears in its transcript; 182 mentions the "post-mortem" in one answer at [9:01](../episodes/ep-182.md). Rumination techniques are absent: 252 is a control mantra, not a clinical model |
| Depression and coping | ~24 (1, 48, 80, 107, 109, 112, 114, 181, 191, 203, 207, 210, 227, 230, 242, 248, 263 …) | Very deep. Story, expert and skills | 1.02 | Saturated. Only narrow differentials remain (burnout vs depression) |
| Perfectionism, academic pressure, burnout | 112, 150, 155, 183, 211, 228, 237, 250 | **Thin on the clinical side.** Perfectionism is substantial only in 155 (a life coach; 62 mentions) and 112 (as "perfectly hidden depression"). Procrastination is substantial only in 155 ([19:29](../episodes/ep-155.md)) | 155 Apple 1.88×; 250 Spotify 1.93×; 106 and 139 strong; 237 weak | **Expertise and practical gap:** no clinician has ever addressed procrastination; no CBT-for-perfectionism protocol |
| Friendship, loneliness, belonging | 15, 113, 157, 187, 219, 232, 243, 245, 266 | Deep. Expert (Franco, Hall, Walton, Fenkel) plus solos | 1.07; high discovery, lowest completion | **Saturated.** Five episodes in 14 months |
| Dating, attachment, romance | 24, 54, 76, 116, 184, 202, 240 | Thin and dated. Attachment explained by a coach (202) and a writer (54). "Situationship", dating apps and "talking stage" appear in 5 transcripts, never more than twice | 0.92 (n=3); 240 Spotify 1.70× but 11% completion; 54 strong | **Uncovered:** ambiguity and anxious attachment in modern dating, from a clinician |
| Self-esteem, confidence, identity | 44, 82, 86, 175, 177, 213, 224, 235, 246, 257, 258 | Deep, and recent (Franco ×2, July 2026) | 0.99 | Avoid for now |
| Family and boundaries | 2, 3, 8, 14, 23, 81, 84, 124, 172, 179, 195, 199, 204, 216, 241, 254 | Deep, mostly parent-facing | 0.95; 195, 216 weak | Low priority |
| College adjustment and independence | 71, 94, 105, 123, 126, 147, 149, 150, 159, 200, 214, 219, 229, 251, 266 | Deep. Help-seeking on campus covered by 147 and 229 | **0.80; guest college episodes weak** | Use college as the setting, not the topic. Medical leave is the one untouched corner (max 3 mentions in any transcript) |
| Career uncertainty, adulthood | 188, 193, 213, 222, 223, 245, 259 | Moderate | **0.59** | Weak demand signal. Avoid |
| Body image, food, self-criticism | 31, 72, 73, 74, 121, 133, 152, 154, 163, 173, 189 (self-criticism: 175, 224) | Deep on eating-disorder treatment (clinicians in 133, 163, 173), **none since May 2024**. Subclinical body image only via coaches | Around neighbours (0.73–1.11), except 189 (celebrity). 2 review requests for eating-disorder content | Recency gap. Everyday body-checking angle |
| Therapy, treatment, psychological skills | 16–21, 26, 47, 95, 103, 117, 119, 132, 168, 176, 215, 239, 247, 253, 255, 256, 260–265 + troubled teen industry | Deepest theme | **1.36, the best** | The format works. The content is saturated, so carry the format into new topics |
| ADHD | 77, 142, 180, 194 | Moderate. Basics done: presentation in women, diagnosis, medication, non-stimulant skills, self-diagnosis ([194 at 7:55](../episodes/ep-194.md)). **"Rejection sensitivity" appears in 0 transcripts** | **All 4 above neighbours on every platform** | Follow-up: emotional and relational side, late diagnosis |
| OCD and intrusive thoughts | 56, 143 (Sadie solo, 2021 and 2023) | **No clinician.** "Reassurance" never appears more than 3 times in any transcript | Around neighbours (56: 0.91× / 1.25×) | Expertise gap |
| Sleep, substances, grief | 39, 104, 145 / 75, 97, 166 / 127, 193 | Dated | Weak (127 0.54×, 193 0.38, 166 0.74×) | Low priority |

---

## C. Interview concepts, ranked

**Scoring (1–5 each):**
- **Demonstrated interest** (30%): measured performance of on-topic or close-adjacent episodes vs neighbours.
- **Differentiation** (30%): versus the catalogue *and* ep 266.
- **Gen Z relevance** (20%): for both 18–22 students and the 23–27 core.
- **Therapist value-add** (20%): clinical mechanisms and protocols Sadie couldn't deliver solo.

Interest scale: 5 = several on-topic episodes all above neighbours; 3 = mixed; 2 = at neighbours or indirect only.

| Rank | Concept | Interest | Differentiation | Relevance | Therapist | **Score** | Risk of repeating 266 |
|---|---|---|---|---|---|---|---|
| 1 | Perfectionism that looks like procrastination | 4 | 4.5 | 5 | 5 | **4.55** | Low |
| 2 | Why you replay every conversation (social anxiety) | 4 | 3.5 | 5 | 5 | **4.25** | Medium |
| 3 | Situationships and anxious attachment | 3 | 5 | 5 | 4 | **4.20** | Low |
| 4 | Intrusive thoughts and OCD beyond the stereotype | 2.5 | 5 | 4 | 5 | **4.05** | Low |
| 5 | ADHD the second time around: late diagnosis, emotions, shame | 5 | 2.5 | 4 | 4 | **3.85** | Medium |
| 6 | Body checking and everyday body image | 2.5 | 3.5 | 5 | 5 | 3.80 | Low |
| 7 | Reassurance seeking (and asking ChatGPT) | 2 | 5 | 4 | 3.5 | 3.60 | Low |
| 8 | Burnout or depression? | 3.5 | 2 | 4.5 | 4 | 3.35 | Medium–high |
| 9 | When college isn't working: leave, levels of care, going back | 3 | 3 | 3 | 4 | 3.20 | Medium |

### 1. Perfectionism that looks like procrastination

- **Core topic:** Procrastination as an *emotion-regulation* problem. You avoid the feeling the task brings up (fear of evaluation, "it has to be perfect"), not the task itself. Perfectionism is one of the main drivers.
- **Listener problem:** "This paper matters more to me than anything, so why have I opened the doc 14 times and written nothing? I'm either all in or I don't start. I 'work best under pressure'… right?" For the 23–27 core, the same thing happens with job applications and work projects.
- **Catalogue evidence (measured):**
  - [155 perfectionism](../episodes/ep-155.md): Apple early 1.88×, discovery 1.53×.
  - [250 high achievers](../episodes/ep-250.md): Spotify plays 1.93×.
  - [106 self-sabotage](../episodes/ep-106.md): 1.36× / 1.28×, YouTube 9×.
  - [139 why we get stuck](../episodes/ep-139.md): 1.31× / 1.42×.
  - Counter-signal: tips-style habit solos 209 and 244 under-performed. Frame it as "why your brain does this", not as productivity advice.
- **Existing coverage:** Procrastination is a brief mention almost everywhere. It's substantial only in 155, where a life coach treats it as one of three "types" ([19:29](../episodes/ep-155.md)); 106 touches it at [14:33](../episodes/ep-106.md). No clinician has discussed perfectionism since 2022 (112, framed as hidden depression). 250 is about routines; [258](../episodes/ep-258.md) is about worth tied to achievement ([9:35]).
- **Content gap:** The *mechanism* (procrastination as short-term mood repair) and an evidence-based protocol. This is both an expertise gap and a practical gap.
- **Therapist contribution:**
  - Sirois and Pychyl's emotion-regulation model of procrastination.
  - Clinical perfectionism (Shafran, Cooper and Fairburn) and CBT for perfectionism (Egan, Wade and Shafran): self-worth tied to achievement, behavioural experiments ("submit the B+ draft and see what happens").
  - The self-forgiveness study (Wohl et al. 2010): forgiving yourself for procrastinating reduced later procrastination.
  - Implementation intentions; ACT-style willingness.
  - How a clinician tells perfectionistic avoidance apart from ADHD executive dysfunction and from depression's low motivation.
- **Interview questions:**
  1. "When I avoid an assignment, what feeling am I actually avoiding, and why does a deadline make that feeling disappear?"
  2. "Lots of listeners call themselves perfectionists almost as a compliment. Where's the clinical line between high standards and perfectionism that needs treatment, and what does that line look like at 2am before a deadline?"
  3. "A client has procrastinated all semester and finals are in ten days. What's the homework from your first session, and why does 'just get more disciplined' backfire?"
- **Titles:** "why you procrastinate on the things you care about most (feat. …)" / "you're not lazy, you're a perfectionist (a therapist explains)"
- **Redundancy risk: Low.** 266 talks about decision fatigue and setting defaults ([00:25:54](../episodes/ep-266.md)), and 250 covers routines. Keep this episode on avoidance and its emotional mechanism, not on schedules, and stay off the self-worth ground Franco covered in 258.

### 2. Why you replay every conversation: social anxiety's before, during and after

- **Core topic:** The cognitive model of social anxiety: anticipatory worry, self-focused attention and "safety behaviours" during an interaction, and post-event rumination (the "post-mortem") afterwards.
- **Listener problem:** "I left the party and spent two hours replaying everything I said. I rehearse my coffee order. I'm fine one-on-one but freeze in groups."
- **Catalogue evidence (measured):**
  - [252 overthinking](../episodes/ep-252.md): 1.30× / 1.55×, discovery 2.12× (the highest of any 2026 solo).
  - [205 anxiety](../episodes/ep-205.md): 1.82× / 1.46×.
  - [182 Anxiety 101](../episodes/ep-182.md): 1.58× / 1.29×.
  - [113 Franco on friendship and social anxiety](../episodes/ep-113.md): 2.70× / 2.53×.
  - Counter-signal: 249 panic-attack how-to was weak.
- **Existing coverage:** Social anxiety is substantial only in 113, where it's framed around friendship. Elsewhere it's brief: solos 56, 143 and 205, and the "post-mortem" aside in 182 at [9:01]. [214](../episodes/ep-214.md) promises social anxiety in its title and has zero mentions in its transcript.
- **Content gap:** No clinician-led social anxiety episode, and no rumination technique beyond a mantra.
- **Therapist contribution:**
  - Clark and Wells' model of social anxiety; identifying and dropping safety behaviours; shifting attention outward.
  - Post-event processing.
  - The spotlight effect (Gilovich et al. 2000) and the "liking gap" (Boothby et al. 2018).
  - Metacognitive therapy (Wells) and rumination-focused CBT (Watkins).
  - Shyness vs social anxiety disorder.
- **Interview questions:**
  1. "What are the safety behaviours people use without noticing (rehearsing, holding a drink, staying on your phone), and why do they keep the anxiety alive?"
  2. "After a night out, how do I tell useful reflection from a post-mortem that's making things worse? Can you stop one halfway through?"
  3. "The liking-gap research says people like us more than we think after a conversation. Why doesn't knowing that help, and what does?"
- **Titles:** "why you replay every conversation (a therapist explains)" / "you're not awkward, you're anxious: how to stop the social post-mortem"
- **Redundancy risk: Medium.** It plays out in the same social scenes as 266 (parties, invitations) and the recent friendship run (232, 243, 245). It's genuinely new **only** if it stays on the anxiety loop and treatment. If it drifts into "how to make friends", it repeats 266.

### 3. Situationships, ambiguity and anxious attachment

- **Core topic:** How ambiguous early dating sets off the attachment system: reassurance seeking, checking, and intolerance of uncertainty.
- **Listener problem:** "He viewed my story but hasn't answered my text in nine hours. I've reread our chat thirty times. We're not exclusive, so I'm not allowed to be upset… right?"
- **Catalogue evidence (measured):**
  - [240 Burrets](../episodes/ep-240.md): Spotify 1.70×, discovery 1.83×, but Apple 0.91× and only **11% 7-day completion**.
  - [54 attachment](../episodes/ep-054.md): 1.42× / 2.54×.
  - [202 attachment](../episodes/ep-202.md): 0.82× / 1.04× but YouTube 5.3×.
  - Reading: strong pull at the title, weak holding power so far.
- **Existing coverage:** Seven dating episodes, only one since Sep 2024. The words "situationship", "dating app" and "talking stage" appear in 5 transcripts, never more than twice. Attachment was explained by a coach (202) and a writer (54). 240's only texting moment is at [37:45].
- **Content gap:** The topic itself is uncovered, and it has never been explained by a clinician.
- **Therapist contribution:**
  - Attachment activation and "protest behaviours".
  - Intolerance of uncertainty.
  - Checking and rereading as compulsion-like behaviour.
  - DBT "check the facts", and DEAR MAN for the "what are we?" conversation (DEAR MAN was last taught in ep 20, back in 2020).
  - Where pop attachment labels mislead. Franco touched on this in 257, but only briefly.
- **Interview questions:**
  1. "Why does 'we're just talking' hit an anxiously attached person harder than a clear rejection?"
  2. "Rereading the chat, checking if they've watched your story, asking friends to decode a text: are those compulsions? What happens to the anxiety when you stop?"
  3. "How would you coach a client to ask 'what are we?' without it becoming a test or an ultimatum?"
- **Titles:** "why situationships make you so anxious (feat. …)" / "why one unanswered text ruins your whole day"
- **Redundancy risk: Low.** 266 has no dating content. It becomes medium if the conversation slides into partner choice and family patterns, which is 240's territory. The low completion on 240 is a warning: the content has to deliver on the title.

### 4. Intrusive thoughts and OCD beyond the stereotype

- **Core topic:** Unwanted intrusive thoughts (harm, relationship, moral, health) and the reassurance and checking that keep them going.
- **Listener problem:** "I had a horrible thought about hurting someone and now I can't stop wondering what it says about me." / "What if I don't actually love my partner?" / "I google symptoms until 3am."
- **Catalogue evidence (measured):**
  - [56 OCD](../episodes/ep-056.md): 0.91× / 1.25×.
  - [143 exposure therapy](../episodes/ep-143.md): 0.96× / 1.33×.
  - Both are around neighbours: **no proven demand**.
  - *Qualitative:* Dr. Puder disclosed his own OCD and flagged OCD misinformation in [167 at 9:08–10:35](../episodes/ep-167.md).
- **Existing coverage:** Two Sadie solos (2021, 2023). Never a clinician.
- **Content gap:** The clearest expertise gap in the catalogue. Exposure and response prevention (ERP) is a specialist treatment.
- **Therapist contribution:**
  - Intrusive thoughts are near-universal (Radomsky et al. 2014, a 13-country study).
  - Thought–action fusion; reassurance as a compulsion; mental compulsions (why "Pure O" is a misnomer); relationship OCD.
  - What ERP actually looks like.
  - How to find an ERP-trained therapist (the IOCDF directory).
- **Interview questions:**
  1. "Almost everyone has disturbing intrusive thoughts. What's actually different in OCD: the thought, or what happens next?"
  2. "If reassurance is a compulsion, what should a friend say the tenth time someone asks 'do you think I'm a bad person?'"
  3. "What does a first exposure look like for 'what if I don't really love my partner?', and why does it sound cruel but work?"
- **Titles:** "your intrusive thoughts don't mean what you think" / "why reassurance makes anxiety worse (a therapist on ocd)"
- **Redundancy risk: Low.** The risk is demand, not repetition: the past OCD episodes did not out-perform.

### 5. ADHD the second time around: late diagnosis, emotions and shame

- **Core topic:** ADHD in women that surfaces in college or a first job once outside structure disappears, and its emotional side: dysregulation, rejection sensitivity, and the shame of years of "lazy".
- **Listener problem:** "I was fine in high school because my parents and my schedule held me together. In college I'm drowning, and everyone says it's just adjustment. Is it ADHD, anxiety, or me?"
- **Catalogue evidence (measured): the most consistent signal in the repo.** Four different guests across three years, all above their neighbours on every platform:
  - [77](../episodes/ep-077.md): 2.37× / 4.0×, YouTube 9×.
  - [142](../episodes/ep-142.md): 1.48× / 1.48×.
  - [180](../episodes/ep-180.md): 2.15× / 1.06×, 83% completion.
  - [194](../episodes/ep-194.md): 1.32× / 1.63×.
  - Caveat: the guests have their own followings.
- **Existing coverage:** The basics are done: presentation in women and late diagnosis (77, 180), overlap with anxiety and overcompensation ([180 at 27:35](../episodes/ep-180.md)), emotional regulation as the root skill ([142 at 24:35](../episodes/ep-142.md)), self-diagnosis ([194 at 7:55](../episodes/ep-194.md)). "Rejection sensitivity" appears in **0** transcripts. The last ADHD episode was June 2024.
- **Content gap:** A follow-up that's more advanced, not another ADHD 101.
- **Therapist contribution:**
  - CBT for adult ADHD (Safren).
  - Emotional dysregulation as a core feature.
  - "Rejection-sensitive dysphoria": what's real about it and what the evidence doesn't support (it's a popular term, not a diagnosis).
  - Masking and compensation in women.
  - ADHD vs anxiety vs depression; college accommodations.
- **Interview questions:**
  1. "Why does ADHD so often 'appear' in a woman's first year of college, and what was holding it together before?"
  2. "'Rejection-sensitive dysphoria' is all over TikTok but isn't a diagnosis. What's real about it, and what's the risk of the label?"
  3. "After a late diagnosis, many women grieve the years they spent thinking they were lazy. How do you work with that shame?"
- **Titles:** "why adhd shows up in college (and looks like anxiety)" / "it's not laziness: adhd, shame and the late diagnosis"
- **Redundancy risk: Medium.** Four episodes already cover the basics, and 266's freedom and decision-fatigue section touches the loss of structure. Needs an ADHD-specialised therapist, not a generalist.

### 6–9 (summaries)

**6. Body checking and everyday body image.**
- **Listener problem:** "I don't have an eating disorder, but I check my stomach in every mirror and skip photos."
- **Evidence:** Eating-disorder and body episodes perform *around* neighbours (173 1.11×, 163 0.73×, 133 0.76×). 189's 2.41× is Johann Hari's draw. *Qualitative:* two listener requests for eating-disorder content.
- **Coverage:** Deep on eating-disorder treatment through 2023, nothing since May 2024. Subclinical body image only via coaches (121, 74).
- **Therapist:** Body checking and avoidance (CBT-E), mirror exposure, appearance comparison online, GLP-1 culture, warning signs.
- **Questions:**
  - "Why does checking your body to feel reassured make you feel worse?"
  - "How should a 20-year-old think about GLP-1s when friends post about them?"
  - "What would make you tell a client to get an eating-disorder assessment?"
- **Titles:** "why you keep checking your body in the mirror" / "you don't have an eating disorder… so why does food take up so much space?"
- **Redundancy:** Low vs 266, medium vs the older catalogue.
- **Risk:** Unproven demand, and it needs an eating-disorder-informed clinician.

**7. Reassurance seeking (and asking ChatGPT).**
- **Listener problem:** "I paste our group chat into ChatGPT to ask if my friend is mad at me."
- **Evidence:** Weak and indirect. Tech and discourse episodes under-perform (192, 251), though 218 did well.
- **Coverage:** No episode on it. AI came up briefly in [229 at 38:53](../episodes/ep-229.md), 251 and 262.
- **Differentiation:** Highest of any concept, and Sadie's AI and social media research role at Penn (259) adds credibility.
- **Therapist:** The reassurance cycle, intolerance of uncertainty, what a chatbot never does (challenge you, notice avoidance), and the early AI-therapy trial evidence.
- **Questions:**
  - "Why does reassurance feel great for five minutes and worse by evening?"
  - "Is asking ChatGPT different from asking a friend?"
  - "What rules would you give someone already using AI for emotional support?"
- **Titles:** "should you ask chatgpt if your friend is mad at you?" / "why reassurance makes anxiety worse"
- **Redundancy:** Low. Better as a segment of concept 4 than as its own episode.

**8. Burnout or depression?**
- **Listener problem:** "I sleep 11 hours and don't care about classes I used to love. Is it burnout, depression, or just finals?"
- **Evidence:** The "is this normal?" format works: [247](../episodes/ep-247.md) had 1.24× / 1.53× and 2.10× discovery. Burnout-specific episodes are mixed (150, 214) or weak (237).
- **Coverage:** Depression is the most-covered condition. 247 already teaches the distress-and-impairment test, and 266 ends on "time or action?" ([00:29:59](../episodes/ep-266.md)).
- **Therapist:** Burnout is defined in ICD-11 as an occupational phenomenon, not a diagnosis; its overlap with depression; behavioural activation.
- **Questions:**
  - "Burnout isn't a diagnosis. What is it?"
  - "If a week off didn't help, what does that tell you?"
  - "What does behavioural activation look like for someone too exhausted to do anything?"
- **Titles:** "is it burnout or depression?" / "why rest isn't fixing your exhaustion"
- **Redundancy: Medium–high** with 247 and 266.

**9. When college isn't working: medical leave, levels of care, going back.**
- **Listener problem:** "I'm failing two classes because I can't get out of bed. Is taking a semester off giving up?"
- **Evidence:** Treatment is the best-performing theme, but college-framed guest episodes are weak. 147 is the exception.
- **Coverage:** Help-seeking in college is covered (147, 229). Levels of care were covered for teens (262, 136). Medical leave appears at most 3 times in any transcript (148).
- **Therapist:** Outpatient → intensive outpatient → partial hospitalization → residential; leave and accommodation processes; planning a return; telling parents.
- **Questions:**
  - "How do you decide between pushing through, dropping a class and taking leave?"
  - "What makes a return go well?"
  - "How do you tell parents who are paying for this?"
- **Titles:** "should you take a semester off for your mental health?" / "it's not giving up: what a medical leave actually is"
- **Redundancy: Medium.** It also serves a narrow slice of the current audience (about 11% are 18–22).

---

## D. Topics to avoid right now

| Avoid | Why |
|---|---|
| Making friends, finding your people, loneliness | 266 ([00:06:18–00:11:58](../episodes/ep-266.md)) plus 232, 243, 245 in the last 14 months, and 113, 157, 187 before that. Friendship episodes get clicked and then have the lowest completion (20%) |
| Belonging, "everyone's adjusting faster than me" | 266's central idea ("looking adjusted and feeling adjusted are not the same thing", [00:04:04]) and Walton (219) |
| FOMO, social jealousy, comparison | 266, [00:18:47–00:24:08] ("I want the experience vs I want the meaning attached to it") |
| Freshman adjustment, expectations vs reality | 266 is the definitive version. 214, 200, 159, 105, 71 and 149 came before it. College-framed guest episodes under-perform (0.80) |
| Independence, routines, decision fatigue, habits | 266's three defaults ([00:25:54]); 250, 244, 209, 230 |
| "Do I need help? When should I act?" | 266's time-vs-action test ([00:29:59]); 247, 255, 260, 229, 265 |
| Self-worth, "never good enough" | Franco ×2 (257, 258), released July 2026 |
| "Why Gen Z…" framings | Median reach 0.66 (251, 237, 192, 235, 201) |
| Going home for break, homesickness | 266 opens on it ([00:00:00]); the family-vacation solo 195 was 0.60 |
| Panic-attack how-to | Already covered in 47, 90, 138 and 205; 249 under-performed (0.64) |

**The test for "genuinely new" vs "repeated":** an episode is new if a listener who heard 266 would learn a *mechanism or technique* they didn't have before (post-event processing, safety behaviours, procrastination as emotion regulation). It's a repeat if it re-describes the *experience* 266 already named (feeling behind, left out, not settled yet) with an expert's voice on top.

---

## E. Final editorial recommendation

**Choose concept 1: a therapist on perfectionism that shows up as procrastination**, released in early December.

**Why:**
1. **Demonstrated interest without a single-guest confound.** Four different episodes in the "why does my brain sabotage me" family out-performed their neighbours: 155, 250, 106, 139. The tips-format versions did not, so this tells you how to frame it as well as what topic to pick.
2. **A real gap.** No clinician has ever addressed procrastination on the show. Perfectionism has only been covered by a life coach (155) or as a feature of depression (112). A CBT-for-perfectionism clinician brings a mechanism and a protocol Sadie couldn't credibly give solo.
3. **It reaches the whole audience.** The same problem hits a freshman before finals and a 25-year-old before a job application. That matters when 42% of Spotify listeners are 23–27 and only about 16% are under 23.
4. **It doesn't repeat 266.** 266 is about social belonging and structure. This is about avoidance and the feelings behind it. The one touchpoint, routines, is easy to steer around.
5. **Timing.** Finals season gives a December release a concrete hook for the college segment without making "college" the title. College framing has under-performed; the topic carries the episode and college supplies the examples.

**What would change my mind:**
- If Sadie wants the strongest *measured* demand regardless of overlap, pick concept 5 (ADHD). It has the most consistent record, but most of the basics have already been covered.
- If she can find a CBT-for-social-anxiety clinician, concept 2 is the stronger episode on paper, but schedule it in January, away from 266.
- Concept 3 (situationships) is the boldest differentiation bet. 240's 11% completion is a warning that dating titles get clicked but don't hold attention unless the content is substantive.

**Booking note:** the guest should be a clinician who *treats* perfectionism and procrastination, with CBT or ACT training. A coach or author isn't enough, because the clinical protocol is the whole point and it's exactly what 155 lacked.

---

## Appendix: data needed for a reliable performance analysis

1. **Per-episode downloads by day for the first 7 and 30 days** (Flightcast per-episode analytics, or the host's daily export). This is the single biggest gap; today only a rounded lifetime list exists.
2. **Apple Podcasts Connect per-episode daily data** (the episode detail page) instead of the monthly Episode Trends export.
3. **Spotify for Creators per-episode:** plays at day 7 and day 30, the retention curve (where people drop off), and followers gained per episode.
4. **YouTube Analytics API** (not the Data API): views at 7 and 28 days, impressions click-through rate, average view duration and traffic source per video. Also **fix the playlist mapping** so `index/analytics.json` counts episode views at all.
5. **A promotion log per episode:** Shorts, Instagram and TikTok posts with dates (the `analytics/imports/social/` exports are empty), the newsletter, whether the guest reshared, and the guest's follower count at release.
6. **Title history:** the title at release vs today's title. The repo only stores current titles, so any later retitling would distort the title-framing comparison in section A.
7. **Comment text** from Spotify and YouTube for 2025–26, plus the short listener survey proposed in [listener-feedback-analysis §6](listener-feedback-analysis.md), with age bands, so topic demand is measured among the people the show is trying to reach.

**Method notes**
- Theme membership is hand-assigned from titles, summaries and chapters. Depth claims for the gap topics were checked by keyword counts across all 259 transcripts and by reading the matched passages.
- Lifts use the ±5 neighbouring episodes.
- Because 264–266 have no platform data yet, nothing here measures 266's own performance.
