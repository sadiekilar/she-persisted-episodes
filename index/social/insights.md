# social insights

Generated 2026-12-18 from index/social/posts.json. lift = views / median views of settled posts (14+ days old) of the same platform and kind. Values are medians of lift across posts with that feature; n is the number of posts. Read patterns only where n is 8 or more.

## playbook (Claude's read of the numbers)

**what travels**
- one CAPS word beats zero or many (shorts, n=210, 0.80 lift vs 0.29 for none; 2+ caps sits at 0.19–0.26). "how our CHILDHOOD affects our current emotions" hit 2.62.
- short hooks of 6 words or fewer (shorts, n=67, 0.94 lift vs 0.14 for 12+ words). "ANXIETY 101" hit 2.47.
- no number in the hook (shorts, n=217, 1.00 lift vs 0.18 with a number). hashtags show a similar split (1–2 tags 1.00 at n=222, none 0.17 at n=367), but they overlap with other features, so treat that as a hint.
- "this is" hooks (shorts, n=14, 1.29 lift, 79% above baseline). the n is small but the share is strong.
- topics: social media (n=34, 1.10), sadie recommends (n=27, 1.07), troubled teen industry (n=28, 1.00), depression (n=122, 0.83), relationships (n=133, 0.82), dbt (n=127, 0.79).
- episodes with a guest do better than solo (n=139 vs 65, 0.75 vs 0.54). a clear promise wins too: "254. how to help someone who doesn't want help (without making it worse)" got 19.65.
- minis are thin (28 posts, no feature with n≥8 beyond you/your at 1.07 and statement at 0.91), so no firm mini rules yet.

**what sinks**
- numbers in short hooks (n=372, 0.18). "10 Coping Skills You NEED to Know" got 0.01.
- long hooks of 12+ words (n=107, 0.14, only 8% above baseline).
- stacked caps: 3 or more caps words (n=94, about 0.25) and "how to" openers (n=33, 0.28).
- topics: trauma (n=29, 0.08), body image (n=34, 0.19), anxiety (n=47, 0.22), college (n=68, 0.27) and self-improvement (n=110, 0.24).

**phrasings to reuse**
- this is ___
- ___ 101
- how our ___ affects our emotions
- a therapist's advice on ___
- what if part of you doesn't want ___?
- how to help someone who ___ (without making it worse)
- red flags that you ___
- the truth about ___
- ___ is more common than you think
- my ___ experience

keep each to six words or fewer where you can, with one CAPS word and no digits. the last three are looser fits from the winners, and the "red flags" and "truth" ones come from small samples, so test them.

**how sadie edits**
- she drops the hashtags and the quoted or abstract phrasing, and swaps in a plain description of the topic. n=37 edits, all of them changed, and the median similarity is about 0.53.
- she often rewrites the hook into a question or an invitation: "are you experiencing SELF-INVALIDATION?" and "are you feeling ALONE with your mental health??". she uses one CAPS word on the key topic.
- she adds the episode number, guest name or "MINI:" label, which makes the hooks longer. that cuts against the short-hook finding, so it's worth watching.
- she turns drafts like "this is..." into topic-first titles. that moves away from "this is", our best hook type, though that's only n=14.

## youtube:short (589 posts with a lift; baseline 991 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| this is | 14 | 1.29 | 79% |
| my story | 4 | 0.91 | 25% |
| the truth / secret | 13 | 0.82 | 46% |
| why | 50 | 0.65 | 32% |
| statement | 311 | 0.38 | 28% |
| question | 58 | 0.35 | 31% |
| you / your | 89 | 0.34 | 25% |
| how to | 33 | 0.28 | 27% |
| stop / never | 6 | 0.2 | 33% |
| watch this if | 7 | 0.08 | 0% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| true | 70 | 0.44 | 31% |
| false | 519 | 0.38 | 29% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 417 | 0.41 | 30% |
| true | 172 | 0.35 | 28% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 193 | 0.29 | 24% |
| 1 | 210 | 0.8 | 42% |
| 2 | 92 | 0.19 | 26% |
| 3 | 58 | 0.26 | 12% |
| 4+ | 36 | 0.25 | 14% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| short (≤6 words) | 67 | 0.94 | 48% |
| medium (7–11) | 415 | 0.44 | 32% |
| long (12+) | 107 | 0.14 | 8% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| no | 217 | 1 | 51% |
| yes | 372 | 0.18 | 17% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 367 | 0.17 | 17% |
| 1–2 | 222 | 1 | 50% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| ≤20s | 125 | 0.42 | 35% |
| 21–40s | 291 | 0.41 | 27% |
| 41–60s | 170 | 0.35 | 28% |
| >60s | 3 | 0.12 | 0% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 374 | 0.4 | 29% |
| solo | 215 | 0.38 | 29% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| parents | 8 | 1.21 | 63% |
| social media | 34 | 1.1 | 50% |
| sadie recommends | 27 | 1.07 | 70% |
| troubled teen industry | 28 | 1 | 54% |
| depression | 122 | 0.83 | 44% |
| relationships | 133 | 0.82 | 42% |
| dbt | 127 | 0.79 | 44% |
| 20s | 58 | 0.65 | 34% |
| career | 21 | 0.65 | 33% |
| adhd | 17 | 0.62 | 29% |
| teen mental health | 158 | 0.62 | 37% |
| high school | 9 | 0.49 | 22% |
| therapy | 9 | 0.49 | 22% |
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
| fri | 84 | 0.47 | 33% |
| mon | 78 | 0.41 | 29% |
| tue | 75 | 0.4 | 27% |
| sun | 77 | 0.4 | 30% |
| sat | 92 | 0.4 | 30% |
| thu | 87 | 0.37 | 25% |
| wed | 96 | 0.32 | 29% |

**top posts**

- 2.94× · 2916 views · ep 121 · just keep going | Ep. 121. feat. Mary's Cup of Tea
- 2.87× · 2849 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.82× · 2797 views · ep 172 · The Problem of People in Therapy | She Persisted Ep. 172 Terri Cole
- 2.72× · 2692 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.64× · 2618 views · ep 104 · TEEN SLEEP NEEDS | Ep. 104 Heather Turgeon + Julie Wright
- 2.62× · 2593 views · ep 258 · how our CHILDHOOD affects our current emotions
- 2.59× · 2569 views · ep 154 · RE-FEEDING in ED Treatment | Ep. 154 Erin Treloar
- 2.55× · 2529 views · ep 172 · Red Flags That You Don't Have Enough BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.54× · 2514 views · ep 172 · A Therapist's Advice on BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.47× · 2451 views · ep 120 · ANXIETY 101 | Ep. 120 SOLO EP
- 2.43× · 2405 views · ep 134 · Ellie Zeiler’s Advice for Teens | Ep. 134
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

## youtube:episode (206 posts with a lift; baseline 160 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| i wish i knew | 4 | 1.87 | 75% |
| numbered list | 4 | 1.5 | 50% |
| statement | 113 | 0.74 | 43% |
| question | 15 | 0.57 | 33% |
| you / your | 66 | 0.56 | 26% |
| the truth / secret | 3 | 0.56 | 33% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 191 | 0.68 | 38% |
| true | 15 | 0.57 | 33% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 132 | 0.76 | 44% |
| true | 74 | 0.55 | 26% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 143 | 0.64 | 39% |
| 1 | 39 | 0.75 | 36% |
| 2 | 12 | 0.83 | 42% |
| 3 | 7 | 0.56 | 14% |
| 4+ | 5 | 0.37 | 20% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| long (12+) | 160 | 0.69 | 39% |
| medium (7–11) | 43 | 0.61 | 33% |
| short (≤6 words) | 3 | 0.33 | 0% |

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
| guest | 139 | 0.75 | 44% |
| solo | 65 | 0.54 | 25% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| sadie recommends | 3 | 34.89 | 100% |
| adhd | 5 | 2.77 | 80% |
| troubled teen industry | 11 | 1.27 | 64% |
| trauma | 17 | 1.12 | 53% |
| career | 12 | 1.03 | 50% |
| body image | 12 | 0.87 | 42% |
| depression | 42 | 0.8 | 48% |
| teen mental health | 50 | 0.72 | 40% |
| social media | 12 | 0.66 | 33% |
| dbt | 32 | 0.65 | 34% |
| relationships | 36 | 0.64 | 36% |
| anxiety | 29 | 0.58 | 31% |
| emotions | 25 | 0.56 | 36% |
| 20s | 15 | 0.54 | 33% |
| self-improvement | 37 | 0.54 | 27% |
| college | 30 | 0.51 | 37% |
| sleep | 4 | 0.38 | 25% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| wed | 12 | 0.8 | 50% |
| sat | 39 | 0.76 | 44% |
| mon | 22 | 0.76 | 36% |
| fri | 37 | 0.68 | 38% |
| thu | 41 | 0.68 | 34% |
| sun | 25 | 0.56 | 32% |
| tue | 30 | 0.54 | 33% |

**top posts**

- 55.71× · 8914 views · ep 228 · 228. dr. angela duckworth on how to be gritty + set yourself up for SUCCESS!
- 34.89× · 5583 views · ep 261 · 261. what if part of you doesn’t want to get better? (feat. dr. blaise aguirre)
- 31× · 4960 views · ep 220 · 220. how to succeed as a psychology major (& what we wish we knew sooner)
- 23.56× · 3769 views · ep 96 · 96. Eileen Kelly on DBT at McLean, Her Treatment Takeaways, + the Day-to-Day of Living in a Mental Hosptial
- 22.93× · 3668 views · ep 198 · 198. Chrysalis School Montana: My Troubled Teen Industry Experience
- 20.86× · 3338 views · ep 197 · 197. Life After The Program feat. Netflix Director & TTI Survivor Katherine Kubler
- 19.65× · 3144 views · ep 254 · 254. how to help someone who doesn’t want help (without making it worse)
- 7.91× · 1266 views · ep 77 · 77. Dr. Kojo Sarfo on ADHD in Women: Presentations, Diagnosis, and Treatment
- 7.73× · 1236 views · ep 211 · 211. grit (I took angela duckworth's class at upenn)
- 6.98× · 1116 views · ep 86 · 86. The Teenage Girl's Guide to Increasing Confidence, Self-Esteem, and Self-Love feat. The Teen Life Coach, Sami Halvorsen
- 6× · 960 views · ep 60 · 60. Vulnerability, Relatability, and Empowerment feat. Zachery Dereniowski
- 5.5× · 880 views · ep 106 · 106. Dr. Judy Ho on Why We Self-Sabotage + How to Stop

**bottom posts**

- 0.08× · 12 views · ep 71 · 71. 1st Month of College DEBRIEF: Tips for Move-In, Socializing, Productivity, Studying, and more!
- 0.09× · 15 views · ep 67 · 67. High School RECAP
- 0.11× · 18 views · ep 83 · 83. Freeing Yourself from Stress + Struggle by Understanding the Human Experience feat. Beth Segaloff
- 0.11× · 17 views · ep 123 · 123. Q+A: Staying Healthy in College, Eating Habits, Starting Therapy, & More!
- 0.14× · 23 views · ep 140 · 140. Q+A: Trusting Yourself, Willfulness, Advocating for Your Needs, & Building Healthy Relationships
- 0.16× · 25 views · ep 130 · 130. Making Goals and Getting Motivated: Easy Ways to Increase Productivity & Achieve Your Ambitions feat. Kate Stone
- 0.17× · 27 views · ep 129 · 129. New Years Resolutions For Your Mental Health: SMART Goals, My 2023 Intentions, + More
- 0.19× · 30 views · ep 126 · 126. YOUR MENTAL HEALTH TOOLKIT for the Holiday Season (Navigating Finals Stress, Family Relationships, Seasonal Depression, + Body Image)

## youtube:mini (28 posts with a lift; baseline 38 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| question | 3 | 2.66 | 100% |
| numbered list | 3 | 1.45 | 67% |
| you / your | 12 | 1.07 | 58% |
| statement | 10 | 0.91 | 50% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| true | 3 | 2.66 | 100% |
| false | 25 | 1.05 | 56% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 13 | 1.13 | 62% |
| true | 15 | 1.08 | 60% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 1 | 15 | 0.92 | 47% |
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
| dbt | 6 | 2.53 | 67% |
| depression | 5 | 2.39 | 80% |
| self-improvement | 4 | 1.74 | 100% |
| anxiety | 6 | 1.29 | 67% |
| college | 3 | 0.92 | 33% |
| social media | 3 | 0.82 | 33% |
| teen mental health | 5 | 0.82 | 40% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| wed | 3 | 4.45 | 67% |
| mon | 15 | 1.21 | 73% |
| tue | 10 | 0.87 | 40% |

**top posts**

- 41.39× · 1573 views · ep 132 · MINI: Learn 5 DBT Skills in 5 Mins!
- 16.37× · 622 views · ep 202 · MINI: 5 Ways to Form a SECURE ATTACHMENT in 5 Mins!
- 12.32× · 468 views · ep 172 · MINI: How do I set boundaries?
- 4.55× · 173 views · ep 146 · MINI: a dbt crash course– everything you need to know about this therapy in 5 mins!
- 4.45× · 169 views · ep 187 · MINI: why your 20s can be so lonely
- 2.66× · 101 views · ep 96 · MINI: a day in the life in mental health residential treatment?!!
- 2.5× · 95 views · ep 86 · MINI: Fix Your Self-Confidence in Five Minutes!
- 2.42× · 92 views · ep 113 · MINI: Friendship Guide for SOCIAL ANXIETY!
- 2.39× · 91 views · ep 80 · MINI: depression hacks you need to know!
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

