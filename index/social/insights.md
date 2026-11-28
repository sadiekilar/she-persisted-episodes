# social insights

Generated 2026-11-28 from index/social/posts.json. lift = views / median views of settled posts (14+ days old) of the same platform and kind. Values are medians of lift across posts with that feature; n is the number of posts. Read patterns only where n is 8 or more.

## playbook (Claude's read of the numbers)

**what travels**

- **"this is..." openers on shorts.** n=13, 1.24x median lift, 85% of them beat baseline. it's the best hook type with real volume. the data doesn't give me a clean quote from this group, so use the pattern, not a specific line.
- **short hooks (6 words or fewer).** n=62, 0.94x vs 0.43x for medium and 0.14x for long (12+, n=107). shorter is clearly better on shorts.
- **exactly one CAPS word.** n=198, 0.82x, versus 0.17–0.28x for zero, two, three or more. one emphasized word works, a pile of them doesn't. example: "how our CHILDHOOD affects our current emotions" (2.52x).
- **1–2 hashtags.** n=205, 1.0x vs 0.17x with none. this is the biggest gap in the table. it may be tangled up with other things like era or format, so treat it as a strong lead rather than proof.
- **topics: social media, sadie recommends, troubled teen industry, 20s** on shorts (n=27–41, roughly 0.9–1.06x). depression, relationships and dbt also hold up at about 0.76–0.79x (n=122–133).
- **on episodes, a number-led or "how to" title with a guest name.** "228. dr. angela duckworth on how to be gritty + set yourself up for SUCCESS!" hit 61x. troubled teen industry (n=11, 1.35x) and trauma (n=17, 1.26x) also lead. the top 6 episode titles are all one-offs, so don't over-read them.
- **minis:** "MINI: 5 Ways to Form a SECURE ATTACHMENT in 5 Mins!" hit 16x. numbers help minis (n=7, 4.37x), but that's thin, and some numbered minis sank.

**what sinks**

- **numbers in short hooks.** n=372, 0.17x vs 1.0x without. that's the opposite of what works on minis.
- **long hooks (12+ words).** n=107, 0.14x, and only 8% beat baseline.
- **"you / your" and "how to" shorts.** n=86 at 0.33x and n=33 at 0.27x. "statement" (n=306, 0.37x) is also below baseline.
- **topics: trauma, body image, sleep, anxiety, self-improvement.** n=15–110, all about 0.08–0.23x on shorts. trauma does fine as an episode topic, though.
- "watch this if" (n=7) and "stop / never" (n=6) look bad but are too thin to call.

**phrasings to reuse**

- this is what ___ actually looks like
- this is why ___
- the truth about ___
- why ___ is harder than it looks
- how our ___ affects our emotions
- what to know about ___ (one CAPS word)
- a therapist's advice on ___
- red flags that ___
- what if part of you ___
- ___ 101

**how sadie edits**

all 36 logged drafts were edited (similarity 0.45–0.72), so the pattern is solid.

- **drafts become titles.** she drops quotes and tags and rewrites them as framed titles like "how to tell if a teen is STRUGGLING..." or "why we procrastinate on things we CARE about".
- **one CAPS word moves to the keyword.** it usually lands on the topic or the feeling.
- **episode context gets added.** many end with "| She Persisted Ep. ..." plus the guest name.
- **questions and "!!" energy get added.** examples: "?!!" and "Are You Experiencing SELF-INVALIDATION?"

one tension to flag: her edits often make hooks longer, which the data says sinks shorts.

## youtube:short (572 posts with a lift; baseline 1030.5 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| this is | 13 | 1.24 | 85% |
| my story | 4 | 0.87 | 25% |
| the truth / secret | 13 | 0.79 | 46% |
| why | 46 | 0.65 | 35% |
| question | 55 | 0.39 | 31% |
| statement | 306 | 0.37 | 26% |
| you / your | 86 | 0.33 | 23% |
| how to | 33 | 0.27 | 27% |
| stop / never | 6 | 0.2 | 33% |
| watch this if | 7 | 0.07 | 0% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| true | 67 | 0.56 | 31% |
| false | 505 | 0.38 | 28% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 406 | 0.4 | 29% |
| true | 166 | 0.34 | 27% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 190 | 0.28 | 25% |
| 1 | 198 | 0.82 | 42% |
| 2 | 90 | 0.17 | 24% |
| 3 | 58 | 0.25 | 10% |
| 4+ | 36 | 0.24 | 14% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| short (≤6 words) | 62 | 0.94 | 47% |
| medium (7–11) | 403 | 0.43 | 31% |
| long (12+) | 107 | 0.14 | 8% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| no | 200 | 1 | 51% |
| yes | 372 | 0.17 | 17% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 367 | 0.17 | 17% |
| 1–2 | 205 | 1 | 50% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| ≤20s | 125 | 0.4 | 34% |
| 21–40s | 287 | 0.39 | 27% |
| 41–60s | 159 | 0.35 | 28% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| solo | 207 | 0.39 | 29% |
| guest | 365 | 0.39 | 29% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| parents | 8 | 1.17 | 63% |
| social media | 34 | 1.06 | 50% |
| sadie recommends | 27 | 1.03 | 59% |
| troubled teen industry | 28 | 0.96 | 46% |
| 20s | 41 | 0.91 | 41% |
| career | 12 | 0.83 | 42% |
| depression | 122 | 0.79 | 41% |
| relationships | 133 | 0.78 | 41% |
| dbt | 127 | 0.76 | 43% |
| adhd | 8 | 0.69 | 38% |
| teen mental health | 158 | 0.59 | 34% |
| emotions | 90 | 0.41 | 30% |
| college | 51 | 0.33 | 14% |
| self-improvement | 110 | 0.23 | 21% |
| anxiety | 47 | 0.21 | 13% |
| sleep | 15 | 0.2 | 20% |
| body image | 34 | 0.19 | 18% |
| trauma | 29 | 0.08 | 17% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| fri | 82 | 0.51 | 32% |
| mon | 75 | 0.43 | 28% |
| sun | 75 | 0.39 | 29% |
| tue | 72 | 0.39 | 26% |
| sat | 90 | 0.38 | 31% |
| thu | 85 | 0.35 | 25% |
| wed | 93 | 0.3 | 29% |

**top posts**

- 2.83× · 2916 views · ep 121 · just keep going | Ep. 121. feat. Mary's Cup of Tea
- 2.76× · 2849 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.71× · 2796 views · ep 172 · The Problem of People in Therapy | She Persisted Ep. 172 Terri Cole
- 2.61× · 2691 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.54× · 2617 views · ep 104 · TEEN SLEEP NEEDS | Ep. 104 Heather Turgeon + Julie Wright
- 2.52× · 2593 views · ep 258 · how our CHILDHOOD affects our current emotions
- 2.48× · 2551 views · ep 154 · RE-FEEDING in ED Treatment | Ep. 154 Erin Treloar
- 2.45× · 2529 views · ep 172 · Red Flags That You Don't Have Enough BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.44× · 2514 views · ep 172 · A Therapist's Advice on BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.38× · 2450 views · ep 120 · ANXIETY 101 | Ep. 120 SOLO EP
- 2.34× · 2410 views · ep 130 · Making Goals & Getting Motivated | Ep. 130 feat. Kate Stone
- 2.33× · 2398 views · ep 134 · Ellie Zeiler’s Advice for Teens | Ep. 134

**bottom posts**

- 0× · 5 views · ep 100 · EMOTIONS don't have to be ISOLATING | Ep. 100
- 0× · 3 views · ep 111 · GRATITUDE JARS | Ep. 111 Ashley Blaine Featherson-Jenkins
- 0.01× · 13 views · ep 85 · 10 Coping Skills You NEED to Know | SOLO Ep. 132
- 0.01× · 8 views · ep 87 · WHY you should’ve advocating at SCHOOL | Ep. 87 feat. Sarah Hernholm
- 0.01× · 12 views · ep 87 · AGE is not a determinant of WORK ETHIC | Ep. 87 feat. Sarah Hernholm
- 0.01× · 11 views · ep 100 · PREVENTATIVE MENTAL HEALTH CARE | Ep. 100
- 0.01× · 10 views · ep 103 · THIS 1 THING PREDICTS YOUR THERAPY SUCCESS?! | Ep. 103 Emmalee Bierly + Jennifer Chaiken
- 0.01× · 13 views · ep 104 · EXTERNAL FACTORS IMPACTING SLEEP? | Ep. 104 Heather Turgeon + Julie Wright

## youtube:episode (205 posts with a lift; baseline 141 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| i wish i knew | 4 | 1.94 | 75% |
| numbered list | 4 | 1.7 | 50% |
| statement | 113 | 0.84 | 44% |
| question | 15 | 0.65 | 33% |
| you / your | 65 | 0.62 | 29% |
| the truth / secret | 3 | 0.6 | 33% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 190 | 0.76 | 39% |
| true | 15 | 0.65 | 33% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 132 | 0.85 | 45% |
| true | 73 | 0.61 | 29% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 142 | 0.71 | 39% |
| 1 | 39 | 0.84 | 41% |
| 2 | 12 | 0.93 | 50% |
| 3 | 7 | 0.64 | 14% |
| 4+ | 5 | 0.42 | 20% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| long (12+) | 160 | 0.78 | 41% |
| medium (7–11) | 42 | 0.68 | 33% |
| short (≤6 words) | 3 | 0.38 | 0% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| yes | 205 | 0.75 | 39% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 205 | 0.75 | 39% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| >60s | 205 | 0.75 | 39% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 138 | 0.84 | 45% |
| solo | 65 | 0.6 | 28% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| sadie recommends | 3 | 39.23 | 100% |
| adhd | 4 | 2.62 | 75% |
| troubled teen industry | 11 | 1.35 | 64% |
| trauma | 17 | 1.26 | 53% |
| body image | 12 | 0.97 | 50% |
| depression | 42 | 0.91 | 48% |
| teen mental health | 50 | 0.81 | 42% |
| career | 11 | 0.77 | 45% |
| dbt | 32 | 0.74 | 38% |
| relationships | 36 | 0.71 | 36% |
| social media | 12 | 0.71 | 33% |
| anxiety | 29 | 0.65 | 31% |
| emotions | 24 | 0.63 | 33% |
| self-improvement | 37 | 0.61 | 30% |
| 20s | 14 | 0.6 | 29% |
| college | 29 | 0.55 | 34% |
| sleep | 4 | 0.43 | 25% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| sat | 38 | 0.85 | 42% |
| mon | 22 | 0.84 | 36% |
| wed | 12 | 0.84 | 50% |
| fri | 37 | 0.77 | 43% |
| thu | 41 | 0.77 | 37% |
| sun | 25 | 0.64 | 32% |
| tue | 30 | 0.59 | 37% |

**top posts**

- 61.38× · 8654 views · ep 228 · 228. dr. angela duckworth on how to be gritty + set yourself up for SUCCESS!
- 39.23× · 5531 views · ep 261 · 261. what if part of you doesn’t want to get better? (feat. dr. blaise aguirre)
- 29.52× · 4162 views · ep 220 · 220. how to succeed as a psychology major (& what we wish we knew sooner)
- 25.87× · 3648 views · ep 96 · 96. Eileen Kelly on DBT at McLean, Her Treatment Takeaways, + the Day-to-Day of Living in a Mental Hosptial
- 24.96× · 3519 views · ep 198 · 198. Chrysalis School Montana: My Troubled Teen Industry Experience
- 22.75× · 3208 views · ep 197 · 197. Life After The Program feat. Netflix Director & TTI Survivor Katherine Kubler
- 15.11× · 2130 views · ep 254 · 254. how to help someone who doesn’t want help (without making it worse)
- 8.94× · 1261 views · ep 77 · 77. Dr. Kojo Sarfo on ADHD in Women: Presentations, Diagnosis, and Treatment
- 8.75× · 1234 views · ep 211 · 211. grit (I took angela duckworth's class at upenn)
- 7.88× · 1111 views · ep 86 · 86. The Teenage Girl's Guide to Increasing Confidence, Self-Esteem, and Self-Love feat. The Teen Life Coach, Sami Halvorsen
- 6.59× · 929 views · ep 60 · 60. Vulnerability, Relatability, and Empowerment feat. Zachery Dereniowski
- 6.21× · 875 views · ep 106 · 106. Dr. Judy Ho on Why We Self-Sabotage + How to Stop

**bottom posts**

- 0.09× · 12 views · ep 71 · 71. 1st Month of College DEBRIEF: Tips for Move-In, Socializing, Productivity, Studying, and more!
- 0.11× · 15 views · ep 67 · 67. High School RECAP
- 0.12× · 17 views · ep 123 · 123. Q+A: Staying Healthy in College, Eating Habits, Starting Therapy, & More!
- 0.13× · 18 views · ep 83 · 83. Freeing Yourself from Stress + Struggle by Understanding the Human Experience feat. Beth Segaloff
- 0.16× · 23 views · ep 140 · 140. Q+A: Trusting Yourself, Willfulness, Advocating for Your Needs, & Building Healthy Relationships
- 0.18× · 25 views · ep 130 · 130. Making Goals and Getting Motivated: Easy Ways to Increase Productivity & Achieve Your Ambitions feat. Kate Stone
- 0.19× · 27 views · ep 129 · 129. New Years Resolutions For Your Mental Health: SMART Goals, My 2023 Intentions, + More
- 0.21× · 30 views · ep 126 · 126. YOUR MENTAL HEALTH TOOLKIT for the Holiday Season (Navigating Finals Stress, Family Relationships, Seasonal Depression, + Body Image)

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
| yes | 7 | 4.37 | 86% |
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
| dbt | 6 | 2.5 | 67% |
| depression | 5 | 2.37 | 80% |
| self-improvement | 4 | 1.71 | 100% |
| anxiety | 6 | 1.29 | 67% |
| college | 3 | 0.89 | 33% |
| teen mental health | 5 | 0.82 | 40% |
| social media | 3 | 0.76 | 33% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| wed | 3 | 4.45 | 67% |
| mon | 15 | 1.21 | 73% |
| tue | 10 | 0.86 | 40% |

**top posts**

- 41.34× · 1571 views · ep 132 · MINI: Learn 5 DBT Skills in 5 Mins!
- 16.34× · 621 views · ep 202 · MINI: 5 Ways to Form a SECURE ATTACHMENT in 5 Mins!
- 12.29× · 467 views · ep 172 · MINI: How do I set boundaries?
- 4.45× · 169 views · ep 187 · MINI: why your 20s can be so lonely
- 4.37× · 166 views · ep 146 · MINI: a dbt crash course– everything you need to know about this therapy in 5 mins!
- 2.63× · 100 views · ep 96 · MINI: a day in the life in mental health residential treatment?!!
- 2.39× · 91 views · ep 86 · MINI: Fix Your Self-Confidence in Five Minutes!
- 2.39× · 91 views · ep 113 · MINI: Friendship Guide for SOCIAL ANXIETY!
- 2.37× · 90 views · ep 80 · MINI: depression hacks you need to know!
- 2.21× · 84 views · ep 228 · MINI: reverse engineer your life for SUCCESS in just 5 mins!
- 1.45× · 55 views · ep 91 · MINI: 5 Ways to Fix Your ANXIETY
- 1.45× · 55 views · ep 109 · MINI: Is STRESS Causing Your Depression?!

**bottom posts**

- 0.39× · 15 views · ep 167 · MINI: how to find a therapist + start therapy
- 0.45× · 17 views · ep 138 · MINI: Two Quick Tricks to Prevent a Panic Attack!
- 0.53× · 20 views · ep 112 · MINI: 5 Steps for Healing Your Hidden Depression in 5 Mins!
- 0.55× · 21 views · ep 142 · MINI: What you need to know about ADHD...
- 0.71× · 27 views · ep 66 · MINI: How to Heal from Addiction
- 0.76× · 29 views · ep 149 · MINI: Thrive in Your College Social Life Through DBT!
- 0.76× · 29 views · ep 218 · MINI: stop comparing yourself on social media
- 0.82× · 31 views · ep 136 · MINI: How to Find a Teen Treatment Program & What to Expect

