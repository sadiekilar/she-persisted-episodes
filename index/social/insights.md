# social insights

Generated 2026-12-14 from index/social/posts.json. lift = views / median views of settled posts (14+ days old) of the same platform and kind. Values are medians of lift across posts with that feature; n is the number of posts. Read patterns only where n is 8 or more.

## playbook (Claude's read of the numbers)

**what travels** (youtube shorts, baseline median 990 views; episodes 158; minis 38)

- one CAPS word beats none or many. shorts with exactly 1 caps word: n=209, 0.79x lift vs 0.29x for none (n=193). two or more drops to 0.19–0.26x. e.g. "how our CHILDHOOD affects our current emotions" (2.62x).
- short hooks win. ≤6 words: n=67, 0.94x vs 0.14x for 12+ words (n=107).
- no digits in the hook. no number: n=216, 1.0x; with a number: n=372, 0.18x.
- 1–2 hashtags: n=221, 1.0x vs 0.17x with none (n=367).
- "this is ___" hooks: n=14, 1.29x, and 79% beat baseline. the sample is small, but the lift is consistent.
- topics: social media (n=34, 1.1x), troubled teen industry (n=28, 1.0x), depression (n=122, 0.83x), relationships (n=133, 0.82x), dbt (n=127, 0.79x). example: "A Therapist's Advice on BOUNDARIES".
- episodes: guest episodes beat solo, 0.76x (n=139) vs 0.54x (n=65). "what if part of you doesn't want to get better?" hit 35x.

**what sinks**

- 12+ word hooks (n=107, 0.14x, only 8% above baseline).
- trauma (n=29, 0.08x), anxiety (n=47, 0.22x), body image (n=34, 0.19x), college (n=67, 0.25x) as short topics.
- 3+ caps words (n=94, about 0.25x). "THIS 1 THING PREDICTS YOUR THERAPY SUCCESS?!" got 10 views.
- "you / your" shorts (n=88, 0.33x) and "how to" (n=33, 0.28x).

data is thin on "my story," "i wish i knew," "stop / never," and mini and episode hook types (n<8 each), so i'm not reading those. the number finding conflicts with the best mini ("5 DBT Skills in 5 Mins"), but minis are only n=7 with numbers.

**phrasings to reuse**

- this is ___
- ___ 101
- advice on ___
- how our ___ affects our emotions
- the truth about ___
- why ___ is more common than you think
- what a therapist wants you to know about ___
- red flags in ___

**how sadie edits**

- she drops the quote-style, long, tagline-like drafts for plainer, topic-first titles ("signs a teenager is STRUGGLING with their mental health").
- she adds the guest name, episode number and "| She Persisted" to longer-form posts, e.g. "Why Teens Are So EMOTIONAL | Ep. 153".
- she keeps one or two caps words, usually on the topic noun (PROCRASTINATE, SELF-INVALIDATION), and often turns statements into questions ("Are You Consistently in BAD Relationships?!").
- she removes hashtags from the posted hook (all 38 edits, similarity 0.45–0.72). worth noting: hashtags correlate with lift, so check whether they live in the description instead.

## youtube:short (588 posts with a lift; baseline 990.5 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| this is | 14 | 1.29 | 79% |
| my story | 4 | 0.91 | 25% |
| the truth / secret | 13 | 0.82 | 46% |
| why | 50 | 0.65 | 32% |
| statement | 311 | 0.38 | 28% |
| question | 58 | 0.35 | 31% |
| you / your | 88 | 0.33 | 24% |
| how to | 33 | 0.28 | 27% |
| stop / never | 6 | 0.2 | 33% |
| watch this if | 7 | 0.08 | 0% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| true | 70 | 0.44 | 31% |
| false | 518 | 0.38 | 29% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 417 | 0.41 | 30% |
| true | 171 | 0.34 | 27% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 193 | 0.29 | 24% |
| 1 | 209 | 0.79 | 43% |
| 2 | 92 | 0.19 | 26% |
| 3 | 58 | 0.26 | 12% |
| 4+ | 36 | 0.25 | 14% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| short (≤6 words) | 67 | 0.94 | 48% |
| medium (7–11) | 414 | 0.44 | 32% |
| long (12+) | 107 | 0.14 | 8% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| no | 216 | 1 | 51% |
| yes | 372 | 0.18 | 17% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 367 | 0.17 | 17% |
| 1–2 | 221 | 1 | 50% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| ≤20s | 125 | 0.42 | 35% |
| 21–40s | 291 | 0.41 | 28% |
| 41–60s | 169 | 0.34 | 28% |
| >60s | 3 | 0.12 | 0% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 373 | 0.4 | 29% |
| solo | 215 | 0.38 | 29% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| parents | 8 | 1.21 | 63% |
| social media | 34 | 1.1 | 50% |
| sadie recommends | 27 | 1.07 | 70% |
| troubled teen industry | 28 | 1 | 54% |
| depression | 122 | 0.83 | 44% |
| relationships | 133 | 0.82 | 43% |
| dbt | 127 | 0.79 | 44% |
| career | 20 | 0.65 | 30% |
| 20s | 57 | 0.64 | 33% |
| teen mental health | 158 | 0.61 | 37% |
| adhd | 16 | 0.55 | 25% |
| emotions | 98 | 0.43 | 31% |
| high school | 8 | 0.4 | 13% |
| therapy | 8 | 0.4 | 13% |
| college | 67 | 0.25 | 12% |
| self-improvement | 110 | 0.24 | 23% |
| anxiety | 47 | 0.22 | 13% |
| sleep | 15 | 0.21 | 20% |
| body image | 34 | 0.19 | 18% |
| trauma | 29 | 0.08 | 17% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| fri | 84 | 0.47 | 33% |
| mon | 78 | 0.41 | 29% |
| tue | 75 | 0.4 | 28% |
| sun | 77 | 0.4 | 30% |
| sat | 92 | 0.4 | 30% |
| thu | 87 | 0.37 | 25% |
| wed | 95 | 0.31 | 28% |

**top posts**

- 2.94× · 2916 views · ep 121 · just keep going | Ep. 121. feat. Mary's Cup of Tea
- 2.88× · 2849 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.82× · 2797 views · ep 172 · The Problem of People in Therapy | She Persisted Ep. 172 Terri Cole
- 2.72× · 2692 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.64× · 2618 views · ep 104 · TEEN SLEEP NEEDS | Ep. 104 Heather Turgeon + Julie Wright
- 2.62× · 2593 views · ep 258 · how our CHILDHOOD affects our current emotions
- 2.59× · 2565 views · ep 154 · RE-FEEDING in ED Treatment | Ep. 154 Erin Treloar
- 2.55× · 2529 views · ep 172 · Red Flags That You Don't Have Enough BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.54× · 2514 views · ep 172 · A Therapist's Advice on BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.47× · 2451 views · ep 120 · ANXIETY 101 | Ep. 120 SOLO EP
- 2.43× · 2404 views · ep 134 · Ellie Zeiler’s Advice for Teens | Ep. 134
- 2.43× · 2410 views · ep 130 · Making Goals & Getting Motivated | Ep. 130 feat. Kate Stone

**bottom posts**

- 0× · 3 views · ep 111 · GRATITUDE JARS | Ep. 111 Ashley Blaine Featherson-Jenkins
- 0.01× · 13 views · ep 85 · 10 Coping Skills You NEED to Know | SOLO Ep. 132
- 0.01× · 9 views · ep 87 · WHY you should’ve advocating at SCHOOL | Ep. 87 feat. Sarah Hernholm
- 0.01× · 13 views · ep 87 · AGE is not a determinant of WORK ETHIC | Ep. 87 feat. Sarah Hernholm
- 0.01× · 11 views · ep 100 · PREVENTATIVE MENTAL HEALTH CARE | Ep. 100
- 0.01× · 5 views · ep 100 · EMOTIONS don't have to be ISOLATING | Ep. 100
- 0.01× · 10 views · ep 103 · THIS 1 THING PREDICTS YOUR THERAPY SUCCESS?! | Ep. 103 Emmalee Bierly + Jennifer Chaiken
- 0.01× · 13 views · ep 104 · EXTERNAL FACTORS IMPACTING SLEEP? | Ep. 104 Heather Turgeon + Julie Wright

## youtube:episode (206 posts with a lift; baseline 158 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| i wish i knew | 4 | 1.86 | 75% |
| numbered list | 4 | 1.52 | 50% |
| statement | 113 | 0.75 | 43% |
| question | 15 | 0.58 | 33% |
| you / your | 66 | 0.56 | 26% |
| the truth / secret | 3 | 0.56 | 33% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 191 | 0.69 | 38% |
| true | 15 | 0.58 | 33% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 132 | 0.77 | 44% |
| true | 74 | 0.56 | 26% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 143 | 0.65 | 39% |
| 1 | 39 | 0.76 | 36% |
| 2 | 12 | 0.84 | 42% |
| 3 | 7 | 0.57 | 14% |
| 4+ | 5 | 0.37 | 20% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| long (12+) | 160 | 0.7 | 39% |
| medium (7–11) | 43 | 0.62 | 33% |
| short (≤6 words) | 3 | 0.34 | 0% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| yes | 206 | 0.68 | 37% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 206 | 0.68 | 37% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| >60s | 206 | 0.68 | 37% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 139 | 0.76 | 44% |
| solo | 65 | 0.54 | 25% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| sadie recommends | 3 | 35.28 | 100% |
| adhd | 5 | 2.8 | 80% |
| troubled teen industry | 11 | 1.27 | 64% |
| trauma | 17 | 1.13 | 53% |
| career | 12 | 1.05 | 50% |
| body image | 12 | 0.88 | 42% |
| depression | 42 | 0.81 | 48% |
| teen mental health | 50 | 0.72 | 40% |
| dbt | 32 | 0.66 | 34% |
| social media | 12 | 0.66 | 33% |
| relationships | 36 | 0.64 | 36% |
| anxiety | 29 | 0.59 | 31% |
| emotions | 25 | 0.57 | 36% |
| 20s | 15 | 0.55 | 33% |
| self-improvement | 37 | 0.55 | 27% |
| college | 30 | 0.51 | 37% |
| sleep | 4 | 0.39 | 25% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| wed | 12 | 0.8 | 50% |
| sat | 39 | 0.77 | 44% |
| mon | 22 | 0.77 | 36% |
| fri | 37 | 0.69 | 38% |
| thu | 41 | 0.69 | 34% |
| sun | 25 | 0.57 | 32% |
| tue | 30 | 0.54 | 33% |

**top posts**

- 56.16× · 8873 views · ep 228 · 228. dr. angela duckworth on how to be gritty + set yourself up for SUCCESS!
- 35.28× · 5574 views · ep 261 · 261. what if part of you doesn’t want to get better? (feat. dr. blaise aguirre)
- 30.45× · 4811 views · ep 220 · 220. how to succeed as a psychology major (& what we wish we knew sooner)
- 23.65× · 3736 views · ep 96 · 96. Eileen Kelly on DBT at McLean, Her Treatment Takeaways, + the Day-to-Day of Living in a Mental Hosptial
- 22.97× · 3629 views · ep 198 · 198. Chrysalis School Montana: My Troubled Teen Industry Experience
- 20.97× · 3314 views · ep 197 · 197. Life After The Program feat. Netflix Director & TTI Survivor Katherine Kubler
- 18.72× · 2958 views · ep 254 · 254. how to help someone who doesn’t want help (without making it worse)
- 8.01× · 1265 views · ep 77 · 77. Dr. Kojo Sarfo on ADHD in Women: Presentations, Diagnosis, and Treatment
- 7.82× · 1235 views · ep 211 · 211. grit (I took angela duckworth's class at upenn)
- 7.06× · 1116 views · ep 86 · 86. The Teenage Girl's Guide to Increasing Confidence, Self-Esteem, and Self-Love feat. The Teen Life Coach, Sami Halvorsen
- 6.06× · 957 views · ep 60 · 60. Vulnerability, Relatability, and Empowerment feat. Zachery Dereniowski
- 5.56× · 879 views · ep 106 · 106. Dr. Judy Ho on Why We Self-Sabotage + How to Stop

**bottom posts**

- 0.08× · 12 views · ep 71 · 71. 1st Month of College DEBRIEF: Tips for Move-In, Socializing, Productivity, Studying, and more!
- 0.09× · 15 views · ep 67 · 67. High School RECAP
- 0.11× · 18 views · ep 83 · 83. Freeing Yourself from Stress + Struggle by Understanding the Human Experience feat. Beth Segaloff
- 0.11× · 17 views · ep 123 · 123. Q+A: Staying Healthy in College, Eating Habits, Starting Therapy, & More!
- 0.15× · 23 views · ep 140 · 140. Q+A: Trusting Yourself, Willfulness, Advocating for Your Needs, & Building Healthy Relationships
- 0.16× · 25 views · ep 130 · 130. Making Goals and Getting Motivated: Easy Ways to Increase Productivity & Achieve Your Ambitions feat. Kate Stone
- 0.17× · 27 views · ep 129 · 129. New Years Resolutions For Your Mental Health: SMART Goals, My 2023 Intentions, + More
- 0.19× · 30 views · ep 126 · 126. YOUR MENTAL HEALTH TOOLKIT for the Holiday Season (Navigating Finals Stress, Family Relationships, Seasonal Depression, + Body Image)

## youtube:mini (28 posts with a lift; baseline 38 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| question | 3 | 2.63 | 100% |
| numbered list | 3 | 1.45 | 67% |
| you / your | 12 | 1.07 | 58% |
| statement | 10 | 0.91 | 50% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| true | 3 | 2.63 | 100% |
| false | 25 | 1.05 | 56% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 13 | 1.13 | 62% |
| true | 15 | 1.08 | 60% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 1 | 15 | 0.89 | 47% |
| 2 | 8 | 1.27 | 75% |
| 3 | 5 | 1.21 | 80% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| short (≤6 words) | 5 | 1.45 | 80% |
| medium (7–11) | 21 | 1.08 | 57% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| yes | 7 | 4.45 | 86% |
| no | 21 | 1 | 52% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 28 | 1.11 | 61% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| >60s | 28 | 1.11 | 61% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 20 | 1.17 | 60% |
| solo | 8 | 1.07 | 63% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| relationships | 5 | 4.45 | 80% |
| dbt | 6 | 2.51 | 67% |
| depression | 5 | 2.39 | 80% |
| self-improvement | 4 | 1.74 | 100% |
| anxiety | 6 | 1.29 | 67% |
| college | 3 | 0.89 | 33% |
| social media | 3 | 0.82 | 33% |
| teen mental health | 5 | 0.82 | 40% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| wed | 3 | 4.45 | 67% |
| mon | 15 | 1.21 | 73% |
| tue | 10 | 0.86 | 40% |

**top posts**

- 41.39× · 1573 views · ep 132 · MINI: Learn 5 DBT Skills in 5 Mins!
- 16.37× · 622 views · ep 202 · MINI: 5 Ways to Form a SECURE ATTACHMENT in 5 Mins!
- 12.32× · 468 views · ep 172 · MINI: How do I set boundaries?
- 4.53× · 172 views · ep 146 · MINI: a dbt crash course– everything you need to know about this therapy in 5 mins!
- 4.45× · 169 views · ep 187 · MINI: why your 20s can be so lonely
- 2.63× · 100 views · ep 96 · MINI: a day in the life in mental health residential treatment?!!
- 2.5× · 95 views · ep 86 · MINI: Fix Your Self-Confidence in Five Minutes!
- 2.39× · 91 views · ep 80 · MINI: depression hacks you need to know!
- 2.39× · 91 views · ep 113 · MINI: Friendship Guide for SOCIAL ANXIETY!
- 2.26× · 86 views · ep 228 · MINI: reverse engineer your life for SUCCESS in just 5 mins!
- 1.45× · 55 views · ep 91 · MINI: 5 Ways to Fix Your ANXIETY
- 1.45× · 55 views · ep 109 · MINI: Is STRESS Causing Your Depression?!

**bottom posts**

- 0.42× · 16 views · ep 167 · MINI: how to find a therapist + start therapy
- 0.45× · 17 views · ep 138 · MINI: Two Quick Tricks to Prevent a Panic Attack!
- 0.53× · 20 views · ep 112 · MINI: 5 Steps for Healing Your Hidden Depression in 5 Mins!
- 0.55× · 21 views · ep 142 · MINI: What you need to know about ADHD...
- 0.71× · 27 views · ep 66 · MINI: How to Heal from Addiction
- 0.79× · 30 views · ep 149 · MINI: Thrive in Your College Social Life Through DBT!
- 0.82× · 31 views · ep 136 · MINI: How to Find a Teen Treatment Program & What to Expect
- 0.82× · 31 views · ep 218 · MINI: stop comparing yourself on social media

