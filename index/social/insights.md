# social insights

Generated 2026-12-02 from index/social/posts.json. lift = views / median views of settled posts (14+ days old) of the same platform and kind. Values are medians of lift across posts with that feature; n is the number of posts. Read patterns only where n is 8 or more.

## playbook (Claude's read of the numbers)

**what travels**

- **"this is" hooks (shorts):** n=13, lift 1.25, 85% beat baseline. the best hook type by far, but a small sample. no clean example in the top list, so treat it as a lean, not a rule.
- **short hooks (shorts):** ≤6 words, n=63, lift 0.93 vs 0.43 for medium (n=405) and 0.14 for long (n=107). every extra word seems to cost views.
- **exactly one CAPS word (shorts):** n=201, lift 0.80, vs 0.29 with none (n=190). two or more drops to 0.25 or below. example: "how our CHILDHOOD affects our current emotions" (2.52).
- **no number in the hook (shorts):** n=203, lift 1.00, vs 0.17 with a number (n=372). 1–2 hashtags also beat none, 0.98 vs 0.17, but the two overlap heavily, so don't read them as separate effects.
- **topics (shorts):** social media (n=34, 1.06), sadie recommends (n=27, 1.03), troubled teen industry (n=28, 0.96), depression (n=122, 0.80), relationships (n=133, 0.79).
- **episodes:** troubled teen industry (n=11, lift 1.32) and trauma (n=17, 1.22) lead. "198. Chrysalis School Montana: My Troubled Teen Industry Experience" hit 24.26. guest episodes (n=138, 0.82) beat solo (n=65, 0.58).
- **minis:** a number in the title (n=7, lift 4.37), e.g. "MINI: 5 Ways to Form a SECURE ATTACHMENT in 5 Mins!" (16.34). thin, but consistent.

**what sinks**

- **long hooks (shorts):** 12+ words, n=107, lift 0.14, only 8% above baseline.
- **numbers and no hashtags (shorts):** lift 0.17 for both.
- **"watch this if", "stop / never", "how to" (shorts):** lifts 0.07, 0.20 and 0.27, but only "how to" (n=33) clears n≥8. the others are too thin to call.
- **topics (shorts):** trauma (n=29, 0.08), body image (n=34, 0.19), anxiety (n=47, 0.21), self-improvement (n=110, 0.23).
- **episodes:** long titles stuffed with a list of subtopics did badly, e.g. "126. YOUR MENTAL HEALTH TOOLKIT for the Holiday Season (…)" (0.21).

**phrasings to reuse**

- this is ___
- why ___ is so hard
- ___ (but make it short)
- what the ___ TRUTH is
- the ___ we don't talk about
- how our ___ affects our emotions
- what a therapist wants you to know about ___
- ___ red flags in a relationship
- my ___ experience
- why your ___ can be so lonely (mini)

**how sadie edits**

- **she drops the quote-style, feeling-led drafts** for plain descriptive topic lines, like "signs a teenager is STRUGGLING with their mental health" in place of "nobody gets what a BATTLE it is…". this happened in all 39 logged edits, so it is solid.
- **she often turns a hook into a question or "are you…?!" form**, like "Are You Consistently in BAD Relationships?!". this is common but not universal.
- **she drops the hashtags**, and adds the episode number and guest name on longer posts.
- **she keeps one or two CAPS words** and adds "?!" or "!!" often. this runs against the data, which favors one CAPS word and shorter hooks. her posted hooks are mostly 7+ words.

## youtube:short (575 posts with a lift; baseline 1027 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| this is | 13 | 1.25 | 85% |
| my story | 4 | 0.88 | 25% |
| the truth / secret | 13 | 0.79 | 46% |
| why | 47 | 0.61 | 34% |
| question | 55 | 0.39 | 31% |
| statement | 308 | 0.36 | 26% |
| you / your | 86 | 0.33 | 23% |
| how to | 33 | 0.27 | 27% |
| stop / never | 6 | 0.2 | 33% |
| watch this if | 7 | 0.07 | 0% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| true | 67 | 0.56 | 31% |
| false | 508 | 0.38 | 28% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 409 | 0.4 | 29% |
| true | 166 | 0.35 | 27% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 190 | 0.29 | 25% |
| 1 | 201 | 0.8 | 42% |
| 2 | 90 | 0.17 | 24% |
| 3 | 58 | 0.25 | 10% |
| 4+ | 36 | 0.24 | 14% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| short (≤6 words) | 63 | 0.93 | 46% |
| medium (7–11) | 405 | 0.43 | 31% |
| long (12+) | 107 | 0.14 | 8% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| no | 203 | 1 | 50% |
| yes | 372 | 0.17 | 17% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 367 | 0.17 | 17% |
| 1–2 | 208 | 0.98 | 50% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| ≤20s | 125 | 0.41 | 34% |
| 21–40s | 288 | 0.39 | 27% |
| 41–60s | 161 | 0.34 | 27% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 365 | 0.39 | 29% |
| solo | 210 | 0.38 | 28% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| parents | 8 | 1.17 | 63% |
| social media | 34 | 1.06 | 50% |
| sadie recommends | 27 | 1.03 | 59% |
| troubled teen industry | 28 | 0.96 | 46% |
| career | 12 | 0.84 | 42% |
| depression | 122 | 0.8 | 41% |
| relationships | 133 | 0.79 | 41% |
| 20s | 44 | 0.76 | 39% |
| dbt | 127 | 0.76 | 43% |
| adhd | 8 | 0.69 | 38% |
| teen mental health | 158 | 0.59 | 34% |
| emotions | 90 | 0.41 | 30% |
| college | 54 | 0.28 | 13% |
| self-improvement | 110 | 0.23 | 21% |
| anxiety | 47 | 0.21 | 13% |
| sleep | 15 | 0.2 | 20% |
| body image | 34 | 0.19 | 18% |
| trauma | 29 | 0.08 | 17% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| fri | 82 | 0.51 | 32% |
| mon | 76 | 0.42 | 28% |
| sun | 75 | 0.39 | 29% |
| tue | 73 | 0.38 | 26% |
| sat | 90 | 0.38 | 31% |
| thu | 85 | 0.35 | 25% |
| wed | 94 | 0.3 | 29% |

**top posts**

- 2.84× · 2916 views · ep 121 · just keep going | Ep. 121. feat. Mary's Cup of Tea
- 2.77× · 2849 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.72× · 2797 views · ep 172 · The Problem of People in Therapy | She Persisted Ep. 172 Terri Cole
- 2.62× · 2691 views · ep 125 · Ep. 125: Tips for Teens feat. Talk With Zach
- 2.55× · 2618 views · ep 104 · TEEN SLEEP NEEDS | Ep. 104 Heather Turgeon + Julie Wright
- 2.52× · 2593 views · ep 258 · how our CHILDHOOD affects our current emotions
- 2.49× · 2553 views · ep 154 · RE-FEEDING in ED Treatment | Ep. 154 Erin Treloar
- 2.46× · 2529 views · ep 172 · Red Flags That You Don't Have Enough BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.45× · 2514 views · ep 172 · A Therapist's Advice on BOUNDARIES | She Persisted Ep. 172 Terri Cole
- 2.39× · 2450 views · ep 120 · ANXIETY 101 | Ep. 120 SOLO EP
- 2.35× · 2410 views · ep 130 · Making Goals & Getting Motivated | Ep. 130 feat. Kate Stone
- 2.34× · 2399 views · ep 134 · Ellie Zeiler’s Advice for Teens | Ep. 134

**bottom posts**

- 0× · 5 views · ep 100 · EMOTIONS don't have to be ISOLATING | Ep. 100
- 0× · 3 views · ep 111 · GRATITUDE JARS | Ep. 111 Ashley Blaine Featherson-Jenkins
- 0.01× · 13 views · ep 85 · 10 Coping Skills You NEED to Know | SOLO Ep. 132
- 0.01× · 8 views · ep 87 · WHY you should’ve advocating at SCHOOL | Ep. 87 feat. Sarah Hernholm
- 0.01× · 12 views · ep 87 · AGE is not a determinant of WORK ETHIC | Ep. 87 feat. Sarah Hernholm
- 0.01× · 11 views · ep 100 · PREVENTATIVE MENTAL HEALTH CARE | Ep. 100
- 0.01× · 10 views · ep 103 · THIS 1 THING PREDICTS YOUR THERAPY SUCCESS?! | Ep. 103 Emmalee Bierly + Jennifer Chaiken
- 0.01× · 13 views · ep 104 · EXTERNAL FACTORS IMPACTING SLEEP? | Ep. 104 Heather Turgeon + Julie Wright

## youtube:episode (205 posts with a lift; baseline 146 views)

**hook_type**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| i wish i knew | 4 | 1.92 | 75% |
| numbered list | 4 | 1.65 | 50% |
| statement | 113 | 0.82 | 43% |
| question | 15 | 0.63 | 33% |
| you / your | 65 | 0.6 | 28% |
| the truth / secret | 3 | 0.58 | 33% |

**is_question**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 190 | 0.74 | 38% |
| true | 15 | 0.63 | 33% |

**addresses_you**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| false | 132 | 0.82 | 44% |
| true | 73 | 0.59 | 27% |

**caps_words**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 142 | 0.68 | 39% |
| 1 | 39 | 0.81 | 41% |
| 2 | 12 | 0.89 | 42% |
| 3 | 7 | 0.62 | 14% |
| 4+ | 5 | 0.4 | 20% |

**length**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| long (12+) | 160 | 0.75 | 40% |
| medium (7–11) | 42 | 0.66 | 33% |
| short (≤6 words) | 3 | 0.36 | 0% |

**has_number**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| yes | 205 | 0.73 | 38% |

**hashtags**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| 0 | 205 | 0.73 | 38% |

**duration**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| >60s | 205 | 0.73 | 38% |

**format**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| guest | 138 | 0.82 | 43% |
| solo | 65 | 0.58 | 28% |

**topic**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| sadie recommends | 3 | 37.95 | 100% |
| adhd | 4 | 2.53 | 75% |
| troubled teen industry | 11 | 1.32 | 64% |
| trauma | 17 | 1.22 | 53% |
| body image | 12 | 0.94 | 42% |
| depression | 42 | 0.87 | 48% |
| teen mental health | 50 | 0.78 | 40% |
| career | 11 | 0.74 | 45% |
| dbt | 32 | 0.71 | 38% |
| social media | 12 | 0.71 | 33% |
| relationships | 36 | 0.68 | 36% |
| anxiety | 29 | 0.63 | 31% |
| emotions | 24 | 0.61 | 33% |
| self-improvement | 37 | 0.59 | 30% |
| 20s | 14 | 0.58 | 29% |
| college | 29 | 0.53 | 34% |
| sleep | 4 | 0.42 | 25% |

**weekday**

| value | n | median lift | above baseline |
| --- | ---: | ---: | ---: |
| sat | 38 | 0.82 | 42% |
| wed | 12 | 0.82 | 50% |
| mon | 22 | 0.81 | 36% |
| fri | 37 | 0.74 | 41% |
| thu | 41 | 0.74 | 34% |
| sun | 25 | 0.62 | 32% |
| tue | 30 | 0.56 | 37% |

**top posts**

- 59.51× · 8689 views · ep 228 · 228. dr. angela duckworth on how to be gritty + set yourself up for SUCCESS!
- 37.95× · 5541 views · ep 261 · 261. what if part of you doesn’t want to get better? (feat. dr. blaise aguirre)
- 29.28× · 4275 views · ep 220 · 220. how to succeed as a psychology major (& what we wish we knew sooner)
- 25.12× · 3667 views · ep 96 · 96. Eileen Kelly on DBT at McLean, Her Treatment Takeaways, + the Day-to-Day of Living in a Mental Hosptial
- 24.26× · 3542 views · ep 198 · 198. Chrysalis School Montana: My Troubled Teen Industry Experience
- 22.16× · 3235 views · ep 197 · 197. Life After The Program feat. Netflix Director & TTI Survivor Katherine Kubler
- 15.83× · 2311 views · ep 254 · 254. how to help someone who doesn’t want help (without making it worse)
- 8.66× · 1264 views · ep 77 · 77. Dr. Kojo Sarfo on ADHD in Women: Presentations, Diagnosis, and Treatment
- 8.45× · 1234 views · ep 211 · 211. grit (I took angela duckworth's class at upenn)
- 7.62× · 1112 views · ep 86 · 86. The Teenage Girl's Guide to Increasing Confidence, Self-Esteem, and Self-Love feat. The Teen Life Coach, Sami Halvorsen
- 6.41× · 936 views · ep 60 · 60. Vulnerability, Relatability, and Empowerment feat. Zachery Dereniowski
- 5.99× · 875 views · ep 106 · 106. Dr. Judy Ho on Why We Self-Sabotage + How to Stop

**bottom posts**

- 0.08× · 12 views · ep 71 · 71. 1st Month of College DEBRIEF: Tips for Move-In, Socializing, Productivity, Studying, and more!
- 0.1× · 15 views · ep 67 · 67. High School RECAP
- 0.12× · 18 views · ep 83 · 83. Freeing Yourself from Stress + Struggle by Understanding the Human Experience feat. Beth Segaloff
- 0.12× · 17 views · ep 123 · 123. Q+A: Staying Healthy in College, Eating Habits, Starting Therapy, & More!
- 0.16× · 23 views · ep 140 · 140. Q+A: Trusting Yourself, Willfulness, Advocating for Your Needs, & Building Healthy Relationships
- 0.17× · 25 views · ep 130 · 130. Making Goals and Getting Motivated: Easy Ways to Increase Productivity & Achieve Your Ambitions feat. Kate Stone
- 0.18× · 27 views · ep 129 · 129. New Years Resolutions For Your Mental Health: SMART Goals, My 2023 Intentions, + More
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

