# social insights

Generated 2026-12-26 from index/social/posts.json. lift = views / median views of settled posts (14+ days old) of the same platform and kind. Values are medians of lift across posts with that feature; n is the number of posts. Read patterns only where n is 8 or more.

## playbook (Claude's read of the numbers)

## what travels
data is youtube only (no tiktok or instagram yet). shorts baseline is 991 median views.
- **"this is" openers:** n=14, lift 1.29, 79% beat baseline. no posted winner to quote, only the draft "this is what self-invalidation sounds like". small n, so treat it as a lean.
- **exactly one CAPS word:** n=210, lift 0.79, vs 0.29 with none (n=195). "how our CHILDHOOD affects our current emotions" hit 2.62.
- **short hooks (≤6 words):** n=68, lift 0.95, vs 0.15 at 12+ words. "ANXIETY 101 | Ep. 120 SOLO EP" hit 2.47.
- **1–2 hashtags:** n=225, lift 1.0, vs 0.17 with none (n=367). no posted winner shows them, so the data can't separate this from other factors.
- **topics:** social media (n=34, 1.10), troubled teen industry (n=31, 1.05), depression (n=125, 0.85). "what my depression looked like when i was hospitalized..." hit 2.45.
- **no number in the hook:** n=220, lift 1.0 vs 0.18 (n=372). this may be catching episode numbers in titles, so check before leaning on it.
- **full episodes:** guest (n=139, 0.72) beats solo (n=65, 0.51), and hooks that don't say "you" (n=132, 0.73) beat ones that do (n=74, 0.53).

## what sinks
- **long hooks (12+ words):** n=107, lift 0.15, only 8% above baseline.
- **heavy CAPS (3+ words):** n=94, lift ~0.26. "EMOTIONS don't have to be ISOLATING" scored 0.01.
- **numbers and "how to":** "10 Coping Skills You NEED to Know" scored 0.01. how-to hooks (n=33) sit at 0.28.
- **trauma, body image, anxiety shorts:** lifts of 0.08, 0.19 and 0.22 (n=29, 34, 47).

thin data: minis (n=28 total) and "i wish i knew" hooks (n=2 on shorts, n=4 on episodes) are too small to read.

## phrasings to reuse
- this is what ___ sounds like
- this is why ___ (one CAPS word)
- how our ___ affects our ___
- what my ___ looked like when i was ___
- ___ 101
- advice on ___ for teens
- why we ___ on things we CARE about
- are you ___?
- the truth about ___
- red flags that you ___

## how sadie edits
- **every draft was rewritten (44 of 44, similarity 0.45–0.72).** she always drops the hashtags, even though 1–2 hashtags lined up with higher lift.
- **she drops the "this is" opener** (about 15 drafts), the one hook type that beat baseline. she swaps it for a plain label, a question ("Are You Consistently in BAD Relationships?!") or a topic title.
- **she keeps or adds CAPS on one to three words**, e.g. "on feeling FOMO in college?!!". some edits land at 2+ CAPS, which sinks.
- **longer posts get the "| She Persisted Ep. ___ guest" suffix**, which pushes them toward the long-hook zone. minis get a "MINI:" prefix.

worth a look: her edits move away from several of the patterns above, but we haven't measured the edited posts against the drafts.

## youtube:short (592 posts with a lift; baseline 991.5 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| this is | 14 | 1.29 | 79% |
| my story | 5 | 0.99 | 40% |
| the truth / secret | 13 | 0.82 | 46% |
| why | 50 | 0.65 | 32% |
| statement | 312 | 0.38 | 28% |
| question | 59 | 0.36 | 32% |
| you / your | 89 | 0.34 | 25% |
| how to | 33 | 0.28 | 27% |
| stop / never | 6 | 0.2 | 33% |
| watch this if | 7 | 0.08 | 0% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| true | 71 | 0.44 | 32% |
| false | 521 | 0.39 | 29% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 420 | 0.42 | 30% |
| true | 172 | 0.35 | 28% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 195 | 0.29 | 25% |
| 1 | 210 | 0.79 | 42% |
| 2 | 93 | 0.19 | 27% |
| 3 | 58 | 0.26 | 12% |
| 4+ | 36 | 0.25 | 14% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| short (≤6 words) | 68 | 0.95 | 49% |
| medium (7–11) | 417 | 0.44 | 32% |
| long (12+) | 107 | 0.15 | 8% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| no | 220 | 1 | 51% |
| yes | 372 | 0.18 | 17% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 367 | 0.17 | 17% |
| 1–2 | 225 | 1 | 51% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| ≤20s | 125 | 0.42 | 35% |
| 21–40s | 292 | 0.41 | 28% |
| 41–60s | 172 | 0.36 | 29% |
| >60s | 3 | 0.12 | 0% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 374 | 0.4 | 29% |
| solo | 218 | 0.39 | 30% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| parents | 8 | 1.21 | 63% |
| social media | 34 | 1.1 | 50% |
| sadie recommends | 30 | 1.08 | 73% |
| troubled teen industry | 31 | 1.05 | 58% |
| depression | 125 | 0.85 | 46% |
| dbt | 130 | 0.83 | 45% |
| relationships | 133 | 0.81 | 42% |
| career | 21 | 0.66 | 33% |
| 20s | 58 | 0.65 | 34% |
| teen mental health | 161 | 0.64 | 38% |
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
| sun | 78 | 0.42 | 31% |
| sat | 93 | 0.42 | 31% |
| mon | 78 | 0.41 | 29% |
| tue | 75 | 0.4 | 27% |
| thu | 87 | 0.37 | 25% |
| wed | 96 | 0.32 | 29% |

**top posts**

- 2.94× · 2916 views · ep 121 · just keep going | Ep. 121. feat. Mary's Cup of Tea
- 2.87× · 2849 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.82× · 2797 views · ep 172 · The Problem of People in Therapy | She Persisted Ep. 172 Terri Cole
- 2.72× · 2692 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.64× · 2618 views · ep 104 · TEEN SLEEP NEEDS | Ep. 104 Heather Turgeon + Julie Wright
- 2.62× · 2593 views · ep 258 · how our CHILDHOOD affects our current emotions
- 2.6× · 2582 views · ep 154 · RE-FEEDING in ED Treatment | Ep. 154 Erin Treloar
- 2.55× · 2529 views · ep 172 · Red Flags That You Don't Have Enough BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.54× · 2514 views · ep 172 · A Therapist's Advice on BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.47× · 2451 views · ep 120 · ANXIETY 101 | Ep. 120 SOLO EP
- 2.45× · 2431 views · ep 242 · what my depression looked like when i was hospitalized...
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

## youtube:episode (206 posts with a lift; baseline 168 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| i wish i knew | 4 | 1.81 | 75% |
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
| 0 | 143 | 0.61 | 36% |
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
| sadie recommends | 3 | 33.39 | 100% |
| adhd | 5 | 2.64 | 80% |
| troubled teen industry | 11 | 1.21 | 64% |
| trauma | 17 | 1.07 | 53% |
| career | 12 | 1 | 50% |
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
| wed | 12 | 0.77 | 42% |
| sat | 39 | 0.73 | 44% |
| mon | 22 | 0.72 | 36% |
| fri | 37 | 0.66 | 35% |
| thu | 41 | 0.65 | 32% |
| sun | 25 | 0.54 | 32% |
| tue | 30 | 0.51 | 30% |

**top posts**

- 53.57× · 8999 views · ep 228 · 228. dr. angela duckworth on how to be gritty + set yourself up for SUCCESS!
- 33.39× · 5609 views · ep 261 · 261. what if part of you doesn’t want to get better? (feat. dr. blaise aguirre)
- 30.9× · 5191 views · ep 220 · 220. how to succeed as a psychology major (& what we wish we knew sooner)
- 22.66× · 3807 views · ep 96 · 96. Eileen Kelly on DBT at McLean, Her Treatment Takeaways, + the Day-to-Day of Living in a Mental Hospital
- 22.18× · 3727 views · ep 198 · 198. Chrysalis School Montana: My Troubled Teen Industry Experience
- 20.78× · 3491 views · ep 254 · 254. how to help someone who doesn’t want help (without making it worse)
- 20.34× · 3417 views · ep 197 · 197. Life After The Program feat. Netflix Director & TTI Survivor Katherine Kubler
- 7.54× · 1266 views · ep 77 · 77. Dr. Kojo Sarfo on ADHD in Women: Presentations, Diagnosis, and Treatment
- 7.36× · 1236 views · ep 211 · 211. grit (I took angela duckworth's class at upenn)
- 6.65× · 1117 views · ep 86 · 86. The Teenage Girl's Guide to Increasing Confidence, Self-Esteem, and Self-Love feat. The Teen Life Coach, Sami Halvorsen
- 5.73× · 962 views · ep 60 · 60. Vulnerability, Relatability, and Empowerment feat. Zachery Dereniowski
- 5.24× · 881 views · ep 106 · 106. Dr. Judy Ho on Why We Self-Sabotage + How to Stop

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

