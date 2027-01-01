# social insights

Generated 2027-01-01 from index/social/posts.json. lift = views / median views of settled posts (14+ days old) of the same platform and kind. Values are medians of lift across posts with that feature; n is the number of posts. Read patterns only where n is 8 or more.

## playbook (Claude's read of the numbers)

**what travels**

- **shorts with 1–2 hashtags** beat the baseline: n=227, lift 0.99 vs 0.17 for zero hashtags (n=367). biggest single gap in the data. hook: "what my depression looked like when i was hospitalized..."
- **shorts with no number in the hook**: n=222, lift 1.00 vs 0.18 with a number (n=372). hook: "how our CHILDHOOD affects our current emotions"
- **shorts with exactly one CAPS word**: n=212, lift 0.80. zero caps is 0.29 (n=195), two or more is 0.18–0.26. one is the sweet spot.
- **short shorts (≤6 words)**: n=69, lift 0.96, vs 0.14 for 12+ words (n=107). hook: "just keep going"
- **"this is" hooks on shorts**: n=14, lift 1.28, 79% above baseline. a small sample, so treat it as a lean, not a rule.
- **topics on shorts**: social media (n=34, 1.09), troubled teen industry (n=31, 1.05), depression (n=125, 0.85), dbt (n=130, 0.82), relationships (n=133, 0.81).
- **episodes**: troubled teen industry (n=11, 1.18) and trauma (n=17, 1.03) clear baseline. guest episodes (n=139, 0.70) beat solo (n=66, 0.50). hook: "198. Chrysalis School Montana: My Troubled Teen Industry Experience"

**what sinks**

- **long shorts (12+ words)**: n=107, lift 0.14, only 8% above baseline.
- **shorts stacked with caps** (3+): n=94, lift about 0.25. "THIS 1 THING PREDICTS YOUR THERAPY SUCCESS?!" got 10 views.
- **college, self-improvement, anxiety, body image and trauma on shorts**: n=29–110, lifts 0.08–0.29. trauma is strong as an episode topic but weak as a short (n=29, 0.08).
- **"you / your" episode titles**: n=66, lift 0.52. "how to" shorts also lag (n=33, 0.28).

data is thin for minis (n=28 total; number-in-title looks good at n=7, but that's under 8) and for episode hook types like "i wish i knew" (n=4), so no claims there.

**phrasings to reuse**

- this is ___
- what my ___ looked like
- how our ___ affects how we feel
- just keep going
- why ___ feels so heavy
- a therapist's advice on ___
- what i wish i knew about ___
- how to help someone who ___
- what if part of you ___
- the truth about ___

**how sadie edits**

- she usually rewrites the draft heavily (similarity mostly 0.45–0.65), so the drafts are rarely used as written.
- she drops the "this is..." openers and the hashtags in the hook, and instead uses the episode-title style: "... | Ep. 151 Kate Stone", often with a guest name.
- she turns statements into questions and adds a CAPS word or two: "Are You Consistently in BAD Relationships?!", "REJECTION during COLLEGE APPS?!"
- she often relabels clips as "MINI: ..." with a "5 mins" or "5 steps" promise.

note: her edits lean on numbers, question marks and heavy caps, which the short-form data says underperform. worth testing her style against the one-caps, no-number, short version.

## youtube:episode (207 posts with a lift; baseline 174 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| i wish i knew | 4 | 1.79 | 75% |
| numbered list | 4 | 1.38 | 50% |
| statement | 114 | 0.71 | 40% |
| question | 15 | 0.53 | 27% |
| you / your | 66 | 0.52 | 24% |
| the truth / secret | 3 | 0.52 | 33% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 192 | 0.64 | 35% |
| true | 15 | 0.53 | 27% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 133 | 0.71 | 41% |
| true | 74 | 0.52 | 24% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 143 | 0.6 | 36% |
| 1 | 40 | 0.71 | 38% |
| 2 | 12 | 0.77 | 33% |
| 3 | 7 | 0.52 | 14% |
| 4+ | 5 | 0.34 | 20% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| long (12+) | 160 | 0.64 | 38% |
| medium (7–11) | 44 | 0.56 | 27% |
| short (≤6 words) | 3 | 0.3 | 0% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| yes | 207 | 0.63 | 35% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 207 | 0.63 | 35% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| >60s | 207 | 0.63 | 35% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 139 | 0.7 | 42% |
| solo | 66 | 0.5 | 20% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| sadie recommends | 3 | 32.39 | 100% |
| adhd | 5 | 2.55 | 80% |
| troubled teen industry | 11 | 1.18 | 64% |
| trauma | 17 | 1.03 | 53% |
| career | 12 | 0.98 | 50% |
| body image | 12 | 0.8 | 42% |
| depression | 43 | 0.76 | 47% |
| teen mental health | 50 | 0.67 | 36% |
| dbt | 33 | 0.64 | 33% |
| social media | 12 | 0.61 | 33% |
| relationships | 36 | 0.59 | 33% |
| 20s | 16 | 0.55 | 31% |
| emotions | 25 | 0.53 | 32% |
| anxiety | 29 | 0.53 | 28% |
| self-improvement | 38 | 0.52 | 26% |
| college | 30 | 0.47 | 30% |
| sleep | 4 | 0.35 | 25% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| wed | 12 | 0.76 | 42% |
| sat | 40 | 0.73 | 43% |
| mon | 22 | 0.7 | 32% |
| fri | 37 | 0.64 | 35% |
| thu | 41 | 0.64 | 34% |
| sun | 25 | 0.52 | 32% |
| tue | 30 | 0.5 | 27% |

**top posts**

- 52.1× · 9065 views · ep 228 · 228. dr. angela duckworth on how to be gritty + set yourself up for SUCCESS!
- 32.39× · 5636 views · ep 261 · 261. what if part of you doesn’t want to get better? (feat. dr. blaise aguirre)
- 31.1× · 5412 views · ep 220 · 220. how to succeed as a psychology major (& what we wish we knew sooner)
- 22.04× · 3835 views · ep 96 · 96. Eileen Kelly on DBT at McLean, Her Treatment Takeaways, + the Day-to-Day of Living in a Mental Hospital
- 21.99× · 3826 views · ep 254 · 254. how to help someone who doesn’t want help (without making it worse)
- 21.68× · 3773 views · ep 198 · 198. Chrysalis School Montana: My Troubled Teen Industry Experience
- 19.87× · 3458 views · ep 197 · 197. Life After The Program feat. Netflix Director & TTI Survivor Katherine Kubler
- 7.28× · 1267 views · ep 77 · 77. Dr. Kojo Sarfo on ADHD in Women: Presentations, Diagnosis, and Treatment
- 7.1× · 1236 views · ep 211 · 211. grit (I took angela duckworth's class at upenn)
- 6.44× · 1120 views · ep 86 · 86. The Teenage Girl's Guide to Increasing Confidence, Self-Esteem, and Self-Love feat. The Teen Life Coach, Sami Halvorsen
- 5.58× · 971 views · ep 60 · 60. Vulnerability, Relatability, and Empowerment feat. Zachery Dereniowski
- 5.16× · 898 views · ep 221 · 221. two psych majors tell ALL: GPAs, grad school, & so much more!

**bottom posts**

- 0.07× · 12 views · ep 71 · 71. 1st Month of College DEBRIEF: Tips for Move-In, Socializing, Productivity, Studying, and more!
- 0.09× · 15 views · ep 67 · 67. High School RECAP
- 0.1× · 18 views · ep 83 · 83. Freeing Yourself from Stress + Struggle by Understanding the Human Experience feat. Beth Segaloff
- 0.1× · 17 views · ep 123 · 123. Q+A: Staying Healthy in College, Eating Habits, Starting Therapy, & More!
- 0.13× · 23 views · ep 140 · 140. Q+A: Trusting Yourself, Willfulness, Advocating for Your Needs, & Building Healthy Relationships
- 0.14× · 25 views · ep 130 · 130. Making Goals and Getting Motivated: Easy Ways to Increase Productivity & Achieve Your Ambitions feat. Kate Stone
- 0.16× · 28 views · ep 129 · 129. New Years Resolutions For Your Mental Health: SMART Goals, My 2023 Intentions, + More
- 0.17× · 30 views · ep 126 · 126. YOUR MENTAL HEALTH TOOLKIT for the Holiday Season (Navigating Finals Stress, Family Relationships, Seasonal Depression, + Body Image)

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
- 2.61× · 2597 views · ep 154 · RE-FEEDING in ED Treatment | Ep. 154 Erin Treloar
- 2.6× · 2593 views · ep 258 · how our CHILDHOOD affects our current emotions
- 2.54× · 2529 views · ep 172 · Red Flags That You Don't Have Enough BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.52× · 2514 views · ep 172 · A Therapist's Advice on BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.46× · 2450 views · ep 242 · what my depression looked like when i was hospitalized...
- 2.46× · 2451 views · ep 120 · ANXIETY 101 | Ep. 120 SOLO EP
- 2.42× · 2409 views · ep 134 · Ellie Zeiler’s Advice for Teens | Ep. 134

**bottom posts**

- 0× · 3 views · ep 111 · GRATITUDE JARS | Ep. 111 Ashley Blaine Featherson-Jenkins
- 0.01× · 13 views · ep 85 · 10 Coping Skills You NEED to Know | SOLO Ep. 132
- 0.01× · 10 views · ep 87 · WHY you should’ve advocating at SCHOOL | Ep. 87 feat. Sarah Hernholm
- 0.01× · 13 views · ep 87 · AGE is not a determinant of WORK ETHIC | Ep. 87 feat. Sarah Hernholm
- 0.01× · 11 views · ep 100 · PREVENTATIVE MENTAL HEALTH CARE | Ep. 100
- 0.01× · 5 views · ep 100 · EMOTIONS don't have to be ISOLATING | Ep. 100
- 0.01× · 10 views · ep 103 · THIS 1 THING PREDICTS YOUR THERAPY SUCCESS?! | Ep. 103 Emmalee Bierly + Jennifer Chaiken
- 0.01× · 13 views · ep 104 · EXTERNAL FACTORS IMPACTING SLEEP? | Ep. 104 Heather Turgeon + Julie Wright

## youtube:mini (28 posts with a lift; baseline 39 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| question | 3 | 2.64 | 100% |
| numbered list | 3 | 1.41 | 67% |
| you / your | 12 | 1.04 | 58% |
| statement | 10 | 0.9 | 40% |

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
| self-improvement | 4 | 1.72 | 100% |
| anxiety | 6 | 1.25 | 67% |
| college | 3 | 0.9 | 33% |
| social media | 3 | 0.82 | 33% |
| teen mental health | 5 | 0.82 | 40% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| wed | 3 | 4.33 | 67% |
| mon | 15 | 1.21 | 67% |
| tue | 10 | 0.86 | 40% |

**top posts**

- 40.36× · 1574 views · ep 132 · MINI: Learn 5 DBT Skills in 5 Mins!
- 15.95× · 622 views · ep 202 · MINI: 5 Ways to Form a SECURE ATTACHMENT in 5 Mins!
- 12× · 468 views · ep 172 · MINI: How do I set boundaries?
- 4.49× · 175 views · ep 146 · MINI: a dbt crash course– everything you need to know about this therapy in 5 mins!
- 4.33× · 169 views · ep 187 · MINI: why your 20s can be so lonely
- 2.64× · 103 views · ep 96 · MINI: a day in the life in mental health residential treatment?!!
- 2.44× · 95 views · ep 86 · MINI: Fix Your Self-Confidence in Five Minutes!
- 2.36× · 92 views · ep 113 · MINI: Friendship Guide for SOCIAL ANXIETY!
- 2.33× · 91 views · ep 80 · MINI: depression hacks you need to know!
- 2.23× · 87 views · ep 228 · MINI: reverse engineer your life for SUCCESS in just 5 mins!
- 1.41× · 55 views · ep 91 · MINI: 5 Ways to Fix Your ANXIETY
- 1.41× · 55 views · ep 109 · MINI: Is STRESS Causing Your Depression?!

**bottom posts**

- 0.44× · 17 views · ep 138 · MINI: Two Quick Tricks to Prevent a Panic Attack!
- 0.46× · 18 views · ep 167 · MINI: how to find a therapist + start therapy
- 0.51× · 20 views · ep 112 · MINI: 5 Steps for Healing Your Hidden Depression in 5 Mins!
- 0.54× · 21 views · ep 142 · MINI: What you need to know about ADHD...
- 0.69× · 27 views · ep 66 · MINI: How to Heal from Addiction
- 0.77× · 30 views · ep 149 · MINI: Thrive in Your College Social Life Through DBT!
- 0.79× · 31 views · ep 136 · MINI: How to Find a Teen Treatment Program & What to Expect
- 0.82× · 32 views · ep 143 · MINI: Decrease Your Anxiety by Learning EXPOSURE THERAPY!

