# social insights

Generated 2026-12-28 from index/social/posts.json. lift = views / median views of settled posts (14+ days old) of the same platform and kind. Values are medians of lift across posts with that feature; n is the number of posts. Read patterns only where n is 8 or more.

## playbook (Claude's read of the numbers)

**what travels** (youtube shorts unless noted; lift = median views vs. the median settled short)
- **one CAPS word, not more.** n=212, lift 0.80, vs 0.29 with none (n=195) and 0.18 with two (n=93). example: "how our CHILDHOOD affects our current emotions."
- **short hooks.** ≤6 words: n=69, lift 0.96. 12+ words: n=107, lift 0.14.
- **no number in the hook.** n=222, lift 1.0, vs 0.18 with a number (n=372).
- **1–2 hashtags.** n=227, lift 0.99, vs 0.17 with none (n=367). none of the top hooks shown include hashtags, so check this before leaning on it.
- **"this is ___" openers.** n=14, lift 1.28, 79% above baseline. none of the top or bottom posts use it, so i can't quote one.
- **topics.** social media (n=34, 1.09), troubled teen industry (n=31, 1.05), sadie recommends (n=30, 1.08), depression (n=125, 0.85). example: "what my depression looked like when i was hospitalized..."
- **episodes (n=206).** the top titles are practical and a little vulnerable: "254. how to help someone who doesn't want help (without making it worse)" (21.5x). troubled teen industry episodes: n=11, lift 1.21.

thin data (n<8): minis, "i wish i knew," "my story," and numbered-list titles on episodes. don't read anything into those yet.

**what sinks**
- **long hooks (12+ words):** n=107, lift 0.14, and only 8% beat baseline.
- **2+ CAPS words:** n=93 at 0.18, n=58 at 0.26 for three, n=36 at 0.25 for four or more. example: "THIS 1 THING PREDICTS YOUR THERAPY SUCCESS?!"
- **topics:** trauma (n=29, 0.08), body image (n=34, 0.19), anxiety (n=47, 0.22), self-improvement (n=110, 0.24) and college (n=70, 0.29) all lag as shorts.
- **"you/your" and "how to" hooks:** n=89 at 0.34 and n=33 at 0.28. on episodes, "you/your" titles run 0.54 (n=66), e.g. "129. New Years Resolutions For Your Mental Health..."

**phrasings to reuse**
- what my ___ looked like when i was ___
- how our ___ affects our current emotions
- just keep going
- what if part of you doesn't want ___?
- how to help someone who doesn't want ___ (without making it worse)
- ___ 101
- red flags that you don't have enough ___
- a therapist's advice on ___
- this is what ___ looks like
- the truth about ___

**how sadie edits** (40 logged edits, all rewritten, similarity about 0.45–0.7)
- **she moves away from "this is ___" drafts** toward question titles like "Are You Consistently in BAD Relationships?!" or "What Does Self-Invalidation Sound Like?!". the "this is" type did well in the data, so this is worth a second look.
- **she drops the hashtags** and often adds the episode number and guest name, or a "MINI:" prefix.
- **she puts CAPS on one or two topic words**, like "why we procrastinate on things we CARE about". a few posted hooks have two or more, which is where lift drops.
- **posted hooks often run long.** several are well over 12 words once the guest name is added, and that's the length that sinks.

## youtube:short (594 posts with a lift; baseline 996 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| this is | 14 | 1.28 | 79% |
| my story | 5 | 0.99 | 40% |
| the truth / secret | 13 | 0.81 | 46% |
| why | 52 | 0.69 | 35% |
| statement | 312 | 0.38 | 28% |
| question | 59 | 0.36 | 31% |
| you / your | 89 | 0.34 | 24% |
| how to | 33 | 0.28 | 27% |
| stop / never | 6 | 0.2 | 33% |
| watch this if | 7 | 0.08 | 0% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| true | 71 | 0.44 | 31% |
| false | 523 | 0.39 | 29% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 422 | 0.42 | 30% |
| true | 172 | 0.35 | 27% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 195 | 0.29 | 25% |
| 1 | 212 | 0.8 | 42% |
| 2 | 93 | 0.18 | 27% |
| 3 | 58 | 0.26 | 12% |
| 4+ | 36 | 0.25 | 14% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| short (≤6 words) | 69 | 0.96 | 48% |
| medium (7–11) | 418 | 0.44 | 32% |
| long (12+) | 107 | 0.14 | 8% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| no | 222 | 1 | 50% |
| yes | 372 | 0.18 | 17% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 367 | 0.17 | 17% |
| 1–2 | 227 | 0.99 | 50% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| ≤20s | 125 | 0.42 | 35% |
| 21–40s | 292 | 0.41 | 27% |
| 41–60s | 174 | 0.36 | 29% |
| >60s | 3 | 0.12 | 0% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 376 | 0.41 | 30% |
| solo | 218 | 0.39 | 29% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| parents | 8 | 1.21 | 63% |
| social media | 34 | 1.09 | 50% |
| sadie recommends | 30 | 1.08 | 67% |
| troubled teen industry | 31 | 1.05 | 52% |
| depression | 125 | 0.85 | 44% |
| dbt | 130 | 0.82 | 44% |
| relationships | 133 | 0.81 | 41% |
| career | 23 | 0.72 | 39% |
| 20s | 60 | 0.68 | 35% |
| high school | 11 | 0.66 | 36% |
| adhd | 19 | 0.66 | 37% |
| therapy & treatment | 11 | 0.66 | 36% |
| teen mental health | 161 | 0.64 | 37% |
| emotions | 101 | 0.48 | 32% |
| college | 70 | 0.29 | 16% |
| self-improvement | 110 | 0.24 | 22% |
| anxiety | 47 | 0.22 | 13% |
| sleep | 15 | 0.21 | 20% |
| body image | 34 | 0.19 | 18% |
| trauma | 29 | 0.08 | 17% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| fri | 85 | 0.51 | 33% |
| mon | 79 | 0.43 | 28% |
| sun | 78 | 0.42 | 31% |
| sat | 93 | 0.42 | 31% |
| tue | 76 | 0.4 | 28% |
| thu | 87 | 0.36 | 25% |
| wed | 96 | 0.31 | 29% |

**top posts**

- 2.93× · 2916 views · ep 121 · just keep going | Ep. 121. feat. Mary's Cup of Tea
- 2.86× · 2849 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.81× · 2797 views · ep 172 · The Problem of People in Therapy | She Persisted Ep. 172 Terri Cole
- 2.7× · 2692 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.63× · 2618 views · ep 104 · TEEN SLEEP NEEDS | Ep. 104 Heather Turgeon + Julie Wright
- 2.6× · 2593 views · ep 258 · how our CHILDHOOD affects our current emotions
- 2.6× · 2591 views · ep 154 · RE-FEEDING in ED Treatment | Ep. 154 Erin Treloar
- 2.54× · 2529 views · ep 172 · Red Flags That You Don't Have Enough BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.52× · 2514 views · ep 172 · A Therapist's Advice on BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.46× · 2451 views · ep 120 · ANXIETY 101 | Ep. 120 SOLO EP
- 2.45× · 2436 views · ep 242 · what my depression looked like when i was hospitalized...
- 2.42× · 2406 views · ep 134 · Ellie Zeiler’s Advice for Teens | Ep. 134

**bottom posts**

- 0× · 3 views · ep 111 · GRATITUDE JARS | Ep. 111 Ashley Blaine Featherson-Jenkins
- 0.01× · 13 views · ep 85 · 10 Coping Skills You NEED to Know | SOLO Ep. 132
- 0.01× · 10 views · ep 87 · WHY you should’ve advocating at SCHOOL | Ep. 87 feat. Sarah Hernholm
- 0.01× · 13 views · ep 87 · AGE is not a determinant of WORK ETHIC | Ep. 87 feat. Sarah Hernholm
- 0.01× · 11 views · ep 100 · PREVENTATIVE MENTAL HEALTH CARE | Ep. 100
- 0.01× · 5 views · ep 100 · EMOTIONS don't have to be ISOLATING | Ep. 100
- 0.01× · 10 views · ep 103 · THIS 1 THING PREDICTS YOUR THERAPY SUCCESS?! | Ep. 103 Emmalee Bierly + Jennifer Chaiken
- 0.01× · 13 views · ep 104 · EXTERNAL FACTORS IMPACTING SLEEP? | Ep. 104 Heather Turgeon + Julie Wright

## youtube:episode (206 posts with a lift; baseline 168 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| i wish i knew | 4 | 1.83 | 75% |
| numbered list | 4 | 1.43 | 50% |
| statement | 113 | 0.71 | 40% |
| question | 15 | 0.55 | 33% |
| you / your | 66 | 0.54 | 26% |
| the truth / secret | 3 | 0.54 | 33% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 191 | 0.65 | 36% |
| true | 15 | 0.55 | 33% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 132 | 0.73 | 41% |
| true | 74 | 0.53 | 26% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 143 | 0.62 | 36% |
| 1 | 39 | 0.72 | 36% |
| 2 | 12 | 0.79 | 42% |
| 3 | 7 | 0.54 | 14% |
| 4+ | 5 | 0.35 | 20% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| long (12+) | 160 | 0.66 | 38% |
| medium (7–11) | 43 | 0.58 | 28% |
| short (≤6 words) | 3 | 0.32 | 0% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| yes | 206 | 0.65 | 35% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 206 | 0.65 | 35% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| >60s | 206 | 0.65 | 35% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 139 | 0.72 | 42% |
| solo | 65 | 0.51 | 22% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| sadie recommends | 3 | 33.42 | 100% |
| adhd | 5 | 2.64 | 80% |
| troubled teen industry | 11 | 1.21 | 64% |
| trauma | 17 | 1.07 | 53% |
| career | 12 | 1.01 | 50% |
| body image | 12 | 0.83 | 42% |
| depression | 42 | 0.76 | 45% |
| teen mental health | 50 | 0.69 | 34% |
| dbt | 32 | 0.63 | 31% |
| social media | 12 | 0.63 | 33% |
| relationships | 36 | 0.61 | 33% |
| anxiety | 29 | 0.55 | 31% |
| emotions | 25 | 0.54 | 36% |
| 20s | 15 | 0.52 | 33% |
| self-improvement | 37 | 0.52 | 27% |
| college | 30 | 0.48 | 33% |
| sleep | 4 | 0.37 | 25% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| wed | 12 | 0.78 | 42% |
| sat | 39 | 0.73 | 44% |
| mon | 22 | 0.72 | 36% |
| fri | 37 | 0.66 | 35% |
| thu | 41 | 0.65 | 32% |
| sun | 25 | 0.54 | 32% |
| tue | 30 | 0.51 | 30% |

**top posts**

- 53.73× · 9026 views · ep 228 · 228. dr. angela duckworth on how to be gritty + set yourself up for SUCCESS!
- 33.42× · 5614 views · ep 261 · 261. what if part of you doesn’t want to get better? (feat. dr. blaise aguirre)
- 31.3× · 5259 views · ep 220 · 220. how to succeed as a psychology major (& what we wish we knew sooner)
- 22.74× · 3820 views · ep 96 · 96. Eileen Kelly on DBT at McLean, Her Treatment Takeaways, + the Day-to-Day of Living in a Mental Hospital
- 22.21× · 3731 views · ep 198 · 198. Chrysalis School Montana: My Troubled Teen Industry Experience
- 21.52× · 3615 views · ep 254 · 254. how to help someone who doesn’t want help (without making it worse)
- 20.44× · 3434 views · ep 197 · 197. Life After The Program feat. Netflix Director & TTI Survivor Katherine Kubler
- 7.54× · 1267 views · ep 77 · 77. Dr. Kojo Sarfo on ADHD in Women: Presentations, Diagnosis, and Treatment
- 7.36× · 1236 views · ep 211 · 211. grit (I took angela duckworth's class at upenn)
- 6.66× · 1119 views · ep 86 · 86. The Teenage Girl's Guide to Increasing Confidence, Self-Esteem, and Self-Love feat. The Teen Life Coach, Sami Halvorsen
- 5.75× · 966 views · ep 60 · 60. Vulnerability, Relatability, and Empowerment feat. Zachery Dereniowski
- 5.25× · 882 views · ep 221 · 221. two psych majors tell ALL: GPAs, grad school, & so much more!

**bottom posts**

- 0.07× · 12 views · ep 71 · 71. 1st Month of College DEBRIEF: Tips for Move-In, Socializing, Productivity, Studying, and more!
- 0.09× · 15 views · ep 67 · 67. High School RECAP
- 0.1× · 17 views · ep 123 · 123. Q+A: Staying Healthy in College, Eating Habits, Starting Therapy, & More!
- 0.11× · 18 views · ep 83 · 83. Freeing Yourself from Stress + Struggle by Understanding the Human Experience feat. Beth Segaloff
- 0.14× · 23 views · ep 140 · 140. Q+A: Trusting Yourself, Willfulness, Advocating for Your Needs, & Building Healthy Relationships
- 0.15× · 25 views · ep 130 · 130. Making Goals and Getting Motivated: Easy Ways to Increase Productivity & Achieve Your Ambitions feat. Kate Stone
- 0.16× · 27 views · ep 129 · 129. New Years Resolutions For Your Mental Health: SMART Goals, My 2023 Intentions, + More
- 0.18× · 30 views · ep 126 · 126. YOUR MENTAL HEALTH TOOLKIT for the Holiday Season (Navigating Finals Stress, Family Relationships, Seasonal Depression, + Body Image)

## youtube:mini (28 posts with a lift; baseline 39 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| question | 3 | 2.64 | 100% |
| numbered list | 3 | 1.41 | 67% |
| you / your | 12 | 1.04 | 58% |
| statement | 10 | 0.88 | 40% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| true | 3 | 2.64 | 100% |
| false | 25 | 1.03 | 52% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 13 | 1.1 | 54% |
| true | 15 | 1.05 | 60% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 1 | 15 | 0.9 | 47% |
| 2 | 8 | 1.23 | 63% |
| 3 | 5 | 1.21 | 80% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| short (≤6 words) | 5 | 1.41 | 60% |
| medium (7–11) | 21 | 1.05 | 57% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| yes | 7 | 4.33 | 86% |
| no | 21 | 0.97 | 48% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 28 | 1.08 | 57% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| >60s | 28 | 1.08 | 57% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 20 | 1.16 | 55% |
| solo | 8 | 1.04 | 63% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| relationships | 5 | 4.33 | 80% |
| dbt | 6 | 2.49 | 67% |
| depression | 5 | 2.33 | 80% |
| self-improvement | 4 | 1.71 | 100% |
| anxiety | 6 | 1.25 | 67% |
| college | 3 | 0.9 | 33% |
| social media | 3 | 0.79 | 33% |
| teen mental health | 5 | 0.79 | 40% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| wed | 3 | 4.33 | 67% |
| mon | 15 | 1.21 | 67% |
| tue | 10 | 0.85 | 40% |

**top posts**

- 40.33× · 1573 views · ep 132 · MINI: Learn 5 DBT Skills in 5 Mins!
- 15.95× · 622 views · ep 202 · MINI: 5 Ways to Form a SECURE ATTACHMENT in 5 Mins!
- 12× · 468 views · ep 172 · MINI: How do I set boundaries?
- 4.46× · 174 views · ep 146 · MINI: a dbt crash course– everything you need to know about this therapy in 5 mins!
- 4.33× · 169 views · ep 187 · MINI: why your 20s can be so lonely
- 2.64× · 103 views · ep 96 · MINI: a day in the life in mental health residential treatment?!!
- 2.44× · 95 views · ep 86 · MINI: Fix Your Self-Confidence in Five Minutes!
- 2.36× · 92 views · ep 113 · MINI: Friendship Guide for SOCIAL ANXIETY!
- 2.33× · 91 views · ep 80 · MINI: depression hacks you need to know!
- 2.21× · 86 views · ep 228 · MINI: reverse engineer your life for SUCCESS in just 5 mins!
- 1.41× · 55 views · ep 91 · MINI: 5 Ways to Fix Your ANXIETY
- 1.41× · 55 views · ep 109 · MINI: Is STRESS Causing Your Depression?!

**bottom posts**

- 0.41× · 16 views · ep 167 · MINI: how to find a therapist + start therapy
- 0.44× · 17 views · ep 138 · MINI: Two Quick Tricks to Prevent a Panic Attack!
- 0.51× · 20 views · ep 112 · MINI: 5 Steps for Healing Your Hidden Depression in 5 Mins!
- 0.54× · 21 views · ep 142 · MINI: What you need to know about ADHD...
- 0.69× · 27 views · ep 66 · MINI: How to Heal from Addiction
- 0.77× · 30 views · ep 149 · MINI: Thrive in Your College Social Life Through DBT!
- 0.79× · 31 views · ep 136 · MINI: How to Find a Teen Treatment Program & What to Expect
- 0.79× · 31 views · ep 218 · MINI: stop comparing yourself on social media

