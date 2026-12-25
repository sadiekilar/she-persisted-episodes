# social insights

Generated 2026-12-25 from index/social/posts.json. lift = views / median views of settled posts (14+ days old) of the same platform and kind. Values are medians of lift across posts with that feature; n is the number of posts. Read patterns only where n is 8 or more.

## playbook (Claude's read of the numbers)

**what travels**

- **one CAPS word.** on shorts, hooks with exactly 1 caps word hit a median lift of 0.80 (n=210, 42% above baseline) vs 0.29 with none (n=195). real hook: "how our CHILDHOOD affects our current emotions" (2.62).
- **short hooks.** 6 words or fewer on shorts: 0.95 lift (n=68), vs 0.44 for medium (n=416). real hook: "just keep going" (2.94).
- **no numbers in shorts.** hooks without a number: 1.00 lift (n=219) vs 0.18 with one (n=372). real hook: "what my depression looked like when i was hospitalized..." (2.45).
- **1–2 hashtags on shorts.** 1.00 lift (n=224) vs 0.17 with none (n=367).
- **"this is" hooks.** 1.29 lift (n=14, 79% above baseline). thin, but a clear lead.
- **topics.** on shorts: social media 1.10 (n=34), sadie recommends 1.07 (n=29), troubled teen industry 1.02 (n=30), depression 0.84 (n=124), relationships 0.82 (n=133). real hook: "A Therapist's Advice on BOUNDARIES" (2.54).
- **episodes: topic and title carry it.** troubled teen industry 1.23 (n=11). real title: "198. Chrysalis School Montana: My Troubled Teen Industry Experience" (22.51).

**what sinks**

- **long hooks on shorts.** 12+ words: 0.15 lift (n=107), only 8% above baseline.
- **2+ caps words.** 0.19–0.26 lift (n=92, 58, 36). one is the sweet spot. "EMOTIONS don't have to be ISOLATING" got 5 views.
- **hooks starting with how to or you/your.** how to: 0.28 (n=33). you/your: 0.34 (n=89). "10 Coping Skills You NEED to Know" got 13 views.
- **heavy topics on shorts.** trauma 0.08 (n=29), anxiety 0.22 (n=47), body image 0.19 (n=34), college 0.27 (n=68).

**phrasings to reuse**

- this is ___
- just keep going: ___
- how our ___ affects our emotions
- what my ___ looked like when i was ___
- a therapist's advice on ___
- red flags that you don't have enough ___
- what if part of you doesn't want ___?
- how to help someone who doesn't want ___
- ___ 101
- the truth about ___

(the last two are from small samples: "101" appears once, "the truth / secret" is 0.82 on n=13. treat them as tests.)

**how sadie edits**

- she drops the draft's "this is…" opener and the hashtags in about every edited title, and swaps in a question or a "why / what" framing. it's worth noting this runs against the "this is" lead above, though that sample is small.
- she adds the episode number, guest name or "MINI:" tag. this is the show's standard title format.
- she moves toward 1–3 CAPS words, often on the topic noun ("PROCRASTINATE", "SELF-INVALIDATION"). some edits land on 2+ caps, which the data says underperforms.
- the edits are heavy, with most similarity scores around 0.45–0.65. there's no post-edit lift comparison yet, so we can't say if the edits help.

## youtube:short (591 posts with a lift; baseline 991 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| this is | 14 | 1.29 | 79% |
| my story | 5 | 0.99 | 40% |
| the truth / secret | 13 | 0.82 | 46% |
| why | 50 | 0.65 | 32% |
| statement | 312 | 0.38 | 28% |
| question | 58 | 0.36 | 31% |
| you / your | 89 | 0.34 | 25% |
| how to | 33 | 0.28 | 27% |
| stop / never | 6 | 0.2 | 33% |
| watch this if | 7 | 0.08 | 0% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| true | 70 | 0.44 | 31% |
| false | 521 | 0.39 | 29% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 419 | 0.42 | 30% |
| true | 172 | 0.35 | 28% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 195 | 0.29 | 25% |
| 1 | 210 | 0.8 | 42% |
| 2 | 92 | 0.19 | 26% |
| 3 | 58 | 0.26 | 12% |
| 4+ | 36 | 0.25 | 14% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| short (≤6 words) | 68 | 0.95 | 49% |
| medium (7–11) | 416 | 0.44 | 32% |
| long (12+) | 107 | 0.15 | 8% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| no | 219 | 1 | 51% |
| yes | 372 | 0.18 | 17% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 367 | 0.17 | 17% |
| 1–2 | 224 | 1 | 50% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| ≤20s | 125 | 0.42 | 35% |
| 21–40s | 292 | 0.41 | 28% |
| 41–60s | 171 | 0.35 | 29% |
| >60s | 3 | 0.12 | 0% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 374 | 0.4 | 29% |
| solo | 217 | 0.39 | 29% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| parents | 8 | 1.21 | 63% |
| social media | 34 | 1.1 | 50% |
| sadie recommends | 29 | 1.07 | 72% |
| troubled teen industry | 30 | 1.02 | 57% |
| depression | 124 | 0.84 | 45% |
| relationships | 133 | 0.82 | 42% |
| dbt | 129 | 0.79 | 45% |
| 20s | 58 | 0.65 | 34% |
| career | 21 | 0.65 | 33% |
| teen mental health | 160 | 0.63 | 38% |
| adhd | 17 | 0.62 | 29% |
| high school | 9 | 0.49 | 22% |
| therapy & treatment | 9 | 0.49 | 22% |
| emotions | 99 | 0.44 | 30% |
| college | 68 | 0.27 | 13% |
| self-improvement | 110 | 0.24 | 22% |
| anxiety | 47 | 0.22 | 13% |
| sleep | 15 | 0.21 | 20% |
| body image | 34 | 0.19 | 18% |
| trauma | 29 | 0.08 | 17% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| fri | 85 | 0.52 | 34% |
| sat | 93 | 0.42 | 31% |
| mon | 78 | 0.41 | 29% |
| tue | 75 | 0.4 | 27% |
| sun | 77 | 0.4 | 30% |
| thu | 87 | 0.37 | 25% |
| wed | 96 | 0.32 | 29% |

**top posts**

- 2.94× · 2916 views · ep 121 · just keep going | Ep. 121. feat. Mary's Cup of Tea
- 2.87× · 2849 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.82× · 2797 views · ep 172 · The Problem of People in Therapy | She Persisted Ep. 172 Terri Cole
- 2.72× · 2692 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.64× · 2618 views · ep 104 · TEEN SLEEP NEEDS | Ep. 104 Heather Turgeon + Julie Wright
- 2.62× · 2593 views · ep 258 · how our CHILDHOOD affects our current emotions
- 2.6× · 2578 views · ep 154 · RE-FEEDING in ED Treatment | Ep. 154 Erin Treloar
- 2.55× · 2529 views · ep 172 · Red Flags That You Don't Have Enough BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.54× · 2514 views · ep 172 · A Therapist's Advice on BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.47× · 2451 views · ep 120 · ANXIETY 101 | Ep. 120 SOLO EP
- 2.45× · 2429 views · ep 242 · what my depression looked like when i was hospitalized...
- 2.43× · 2406 views · ep 134 · Ellie Zeiler’s Advice for Teens | Ep. 134

**bottom posts**

- 0× · 3 views · ep 111 · GRATITUDE JARS | Ep. 111 Ashley Blaine Featherson-Jenkins
- 0.01× · 13 views · ep 85 · 10 Coping Skills You NEED to Know | SOLO Ep. 132
- 0.01× · 9 views · ep 87 · WHY you should’ve advocating at SCHOOL | Ep. 87 feat. Sarah Hernholm
- 0.01× · 13 views · ep 87 · AGE is not a determinant of WORK ETHIC | Ep. 87 feat. Sarah Hernholm
- 0.01× · 11 views · ep 100 · PREVENTATIVE MENTAL HEALTH CARE | Ep. 100
- 0.01× · 5 views · ep 100 · EMOTIONS don't have to be ISOLATING | Ep. 100
- 0.01× · 10 views · ep 103 · THIS 1 THING PREDICTS YOUR THERAPY SUCCESS?! | Ep. 103 Emmalee Bierly + Jennifer Chaiken
- 0.01× · 13 views · ep 104 · EXTERNAL FACTORS IMPACTING SLEEP? | Ep. 104 Heather Turgeon + Julie Wright

## youtube:episode (206 posts with a lift; baseline 165.5 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| i wish i knew | 4 | 1.83 | 75% |
| numbered list | 4 | 1.45 | 50% |
| statement | 113 | 0.73 | 40% |
| question | 15 | 0.56 | 33% |
| you / your | 66 | 0.54 | 26% |
| the truth / secret | 3 | 0.54 | 33% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 191 | 0.66 | 36% |
| true | 15 | 0.56 | 33% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 132 | 0.73 | 41% |
| true | 74 | 0.54 | 26% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 143 | 0.62 | 36% |
| 1 | 39 | 0.73 | 36% |
| 2 | 12 | 0.8 | 42% |
| 3 | 7 | 0.54 | 14% |
| 4+ | 5 | 0.36 | 20% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| long (12+) | 160 | 0.67 | 38% |
| medium (7–11) | 43 | 0.59 | 28% |
| short (≤6 words) | 3 | 0.32 | 0% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| yes | 206 | 0.66 | 35% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 206 | 0.66 | 35% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| >60s | 206 | 0.66 | 35% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 139 | 0.73 | 42% |
| solo | 65 | 0.52 | 22% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| sadie recommends | 3 | 33.88 | 100% |
| adhd | 5 | 2.68 | 80% |
| troubled teen industry | 11 | 1.23 | 64% |
| trauma | 17 | 1.09 | 53% |
| career | 12 | 1.02 | 50% |
| body image | 12 | 0.84 | 42% |
| depression | 42 | 0.77 | 45% |
| teen mental health | 50 | 0.7 | 34% |
| social media | 12 | 0.64 | 33% |
| dbt | 32 | 0.63 | 31% |
| relationships | 36 | 0.62 | 33% |
| anxiety | 29 | 0.56 | 31% |
| emotions | 25 | 0.55 | 36% |
| 20s | 15 | 0.53 | 33% |
| self-improvement | 37 | 0.53 | 27% |
| college | 30 | 0.49 | 33% |
| sleep | 4 | 0.37 | 25% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| wed | 12 | 0.78 | 42% |
| sat | 39 | 0.73 | 44% |
| mon | 22 | 0.73 | 36% |
| fri | 37 | 0.67 | 35% |
| thu | 41 | 0.66 | 32% |
| sun | 25 | 0.54 | 32% |
| tue | 30 | 0.52 | 30% |

**top posts**

- 54.34× · 8993 views · ep 228 · 228. dr. angela duckworth on how to be gritty + set yourself up for SUCCESS!
- 33.88× · 5607 views · ep 261 · 261. what if part of you doesn’t want to get better? (feat. dr. blaise aguirre)
- 31.24× · 5170 views · ep 220 · 220. how to succeed as a psychology major (& what we wish we knew sooner)
- 22.92× · 3793 views · ep 96 · 96. Eileen Kelly on DBT at McLean, Her Treatment Takeaways, + the Day-to-Day of Living in a Mental Hospital
- 22.51× · 3726 views · ep 198 · 198. Chrysalis School Montana: My Troubled Teen Industry Experience
- 20.86× · 3453 views · ep 254 · 254. how to help someone who doesn’t want help (without making it worse)
- 20.59× · 3408 views · ep 197 · 197. Life After The Program feat. Netflix Director & TTI Survivor Katherine Kubler
- 7.65× · 1266 views · ep 77 · 77. Dr. Kojo Sarfo on ADHD in Women: Presentations, Diagnosis, and Treatment
- 7.47× · 1236 views · ep 211 · 211. grit (I took angela duckworth's class at upenn)
- 6.75× · 1117 views · ep 86 · 86. The Teenage Girl's Guide to Increasing Confidence, Self-Esteem, and Self-Love feat. The Teen Life Coach, Sami Halvorsen
- 5.81× · 962 views · ep 60 · 60. Vulnerability, Relatability, and Empowerment feat. Zachery Dereniowski
- 5.32× · 881 views · ep 106 · 106. Dr. Judy Ho on Why We Self-Sabotage + How to Stop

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
| question | 3 | 2.62 | 100% |
| numbered list | 3 | 1.41 | 67% |
| you / your | 12 | 1.04 | 58% |
| statement | 10 | 0.88 | 40% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| true | 3 | 2.62 | 100% |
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
| dbt | 6 | 2.48 | 67% |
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
- 2.62× · 102 views · ep 96 · MINI: a day in the life in mental health residential treatment?!!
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

