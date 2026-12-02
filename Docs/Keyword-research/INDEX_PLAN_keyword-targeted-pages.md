# Index plan: keyword-targeted pages only

_Generated 2026-12-02 from `Docs/Keyword-research/filtered-keywords/` (SSC `00_ssc_ALL-kept.csv`, JPSC `00_jpsc_ALL-kept.csv`, COMMON `01_common_all-exam-pages.csv`) matched against the built site (`dist/`). Volume = Semrush India monthly searches. KD = Semrush keyword difficulty._

## The rule

A page is indexed **only if** it targets at least one filtered keyword **and** it already passes the existing quality gates (launch phase, verified facts, question counts). Every other page is `noindex, follow`: it stays live, linked and usable, but Google is not asked to index it yet. This keeps Search Console clean for a new domain.

Implemented in `src/site/seo/keywordGate.ts` (allow-list) → applied in `src/layouts/SiteLayout.astro`. Held pages carry `<meta name="kkc-index-hold" content="no-target-keyword">` so `seo-guard` (G9) allows indexable pages to keep linking to them.

## Summary

| | Pages |
|---|---:|
| Indexed before this change | 58 |
| **Indexed now (in sitemap)** | **22** |
| Removed from index (no target keyword) | 36 |
| Keyword-targeted, still held by a quality gate | 36 |
| Keyword URLs with no page built yet | 135 |

The 22 indexed pages target **206 keywords · 16,06,550 searches/mo** (P1 quick wins: 102 keywords · 1,20,480/mo).

---

## 1. Indexed now: 22 pages

| Page | Keywords | Total volume/mo | KD range | KD (vol-weighted) | P1 keywords |
|---|---:|---:|---|---:|---:|
| `/` | — | — | — | — | — |
| `/about/` | — | — | — | — | — |
| `/contact/` | — | — | — | — | — |
| `/daily-quiz/` | 1 | 880 | 12–12 | 12 | 1 (880) |
| `/editorial-policy/` | — | — | — | — | — |
| `/exams/` | 1 | 170 | 15–15 | 15 | 1 (170) |
| `/jpsc/` | 19 | 3,48,460 | 10–40 | 39 | 1 (110) |
| `/jpsc/practice/` | 1 | 880 | 23–23 | 23 | 0 (0) |
| `/mock-test/` | 40 | 92,360 | 18–48 | 33 | 3 (550) |
| `/questions/` | 2 | 1,040 | 16–21 | 19 | 1 (320) |
| `/ssc-cgl/` | 22 | 9,95,480 | 23–50 | 43 | 0 (0) |
| `/ssc-cgl/daily-quiz/` | 4 | 31,510 | 13–25 | 14 | 3 (30,210) |
| `/ssc-cgl/mock-test/` | 69 | 83,640 | 5–35 | 20 | 58 (53,960) |
| `/ssc-cgl/mock-test/english/` | 9 | 6,000 | 6–21 | 15 | 8 (5,280) |
| `/ssc-cgl/mock-test/general-awareness/` | 1 | 480 | 5–5 | 5 | 1 (480) |
| `/ssc-cgl/mock-test/maths/` | 1 | 260 | 13–13 | 13 | 1 (260) |
| `/ssc-cgl/mock-test/reasoning/` | 4 | 1,580 | 6–12 | 10 | 4 (1,580) |
| `/ssc-cgl/practice/` | 12 | 10,650 | 10–32 | 18 | 9 (9,880) |
| `/ssc-cgl/practice/general-awareness/` | 9 | 9,520 | 17–26 | 20 | 5 (5,860) |
| `/ssc-cgl/practice/maths/` | 7 | 12,460 | 15–28 | 27 | 3 (640) |
| `/ssc-cgl/practice/reasoning/` | 3 | 1,280 | 15–21 | 20 | 2 (400) |
| `/tools/typing-test/` | 1 | 9,900 | 10–10 | 10 | 1 (9,900) |

`/`, `/about/`, `/contact/`, `/editorial-policy/` have no mapped keywords. They stay indexed for brand searches and trust (E-E-A-T).

### `/daily-quiz/`

Daily Quiz (2026-12-02): SSC CGL & JPSC · **1 keyword · 880/mo · KD 12–12**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc quiz | 880 | 12 | P1 |  |

### `/exams/`

All Exams — Free Mock Tests & Syllabus · **1 keyword · 170/mo · KD 15–15**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | online government exam | 170 | 15 | P1 |  |

### `/jpsc/`

JPSC 2026: Free Mock Tests & Practice Questions · **19 keywords · 3,48,460/mo · KD 10–40**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jpsc | 3,01,000 | 40 | P3 |  |
| 2 | jpsc full form | 18,100 | 32 | P3 | spiky |
| 3 | jharkhand psc | 8,100 | 36 | P3 |  |
| 4 | jpsc jharkhand | 8,100 | 36 | P3 |  |
| 5 | jpsc exam | 2,900 | 31 | P3 | spiky |
| 6 | jpsc ka full form | 2,400 | 30 | P3 | Hindi query → needs Hindi version of the page; spiky |
| 7 | jharkhand public service commission | 2,400 | 36 | P3 |  |
| 8 | jpsc civil service | 880 | 30 | P3 | spiky |
| 9 | jpsc job | 720 | 30 | P3 |  |
| 10 | jharkhand pcs | 720 | 36 | P3 |  |
| 11 | jpsc kya hai | 590 | 28 | P2 | Hindi query → needs Hindi version of the page; spiky |
| 12 | jpsc full form in hindi | 590 | 40 | P3 | Hindi query → needs Hindi version of the page; spiky |
| 13 | jpsc comes under which ministry | 390 | 28 | P2 | spiky |
| 14 | full form of jpsc | 390 | 30 | P3 | spiky |
| 15 | jpsc civil services 2026 | 320 | 28 | P2 | spiky |
| 16 | jpsc ka full form kya hai | 320 | 29 | P2 | Hindi query → needs Hindi version of the page; spiky |
| 17 | jpsc prelims | 260 | 26 | P2 | spiky |
| 18 | jpsc ka matlab kya hota hai | 170 | 26 | P2 | Hindi query → needs Hindi version of the page; spiky |
| 19 | jpsc means | 110 | 10 | P1 | spiky |

### `/jpsc/practice/`

JPSC Practice Questions · **1 keyword · 880/mo · KD 23–23**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jpsc question | 880 | 23 | P2 |  |

### `/mock-test/`

Free Online Mock Tests for SSC CGL & JPSC · **40 keywords · 92,360/mo · KD 18–48**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | mock test | 60,500 | 29 | P2 |  |
| 2 | online mock test free | 6,600 | 45 | P3 |  |
| 3 | mock test online | 4,400 | 47 | P3 |  |
| 4 | free online mock test | 1,900 | 35 | P3 |  |
| 5 | online mock test | 1,900 | 37 | P3 |  |
| 6 | mock test free | 1,600 | 22 | P2 |  |
| 7 | practice mock test series | 1,600 | 43 | P3 |  |
| 8 | model test | 1,300 | 43 | P3 |  |
| 9 | mock exam | 1,000 | 42 | P3 |  |
| 10 | online practice test | 1,000 | 42 | P3 |  |
| 11 | practice mock test | 880 | 47 | P3 |  |
| 12 | mock test question | 720 | 24 | P2 |  |
| 13 | free online test series | 720 | 30 | P3 |  |
| 14 | online exam practice | 720 | 36 | P3 |  |
| 15 | online test paper | 720 | 37 | P3 |  |
| 16 | exam test | 720 | 42 | P3 |  |
| 17 | sectional mock test | 480 | 23 | P2 |  |
| 18 | free online mock test for government jobs | 480 | 30 | P3 |  |
| 19 | free online exam | 480 | 47 | P3 |  |
| 20 | exam mock test | 390 | 29 | P2 |  |
| 21 | practice exam | 390 | 47 | P3 |  |
| 22 | practice mock test free | 320 | 48 | P3 |  |
| 23 | online mcq exam | 260 | 23 | P2 |  |
| 24 | online test for competitive exams | 260 | 32 | P3 |  |
| 25 | practice mock free test | 260 | 47 | P3 |  |
| 26 | live mock | 210 | 18 | P1 | spiky |
| 27 | online set practice | 210 | 23 | P2 |  |
| 28 | online mcq test free | 210 | 35 | P3 |  |
| 29 | online mock test practice | 210 | 35 | P3 |  |
| 30 | mcq mock test | 210 | 36 | P3 |  |
| 31 | practise mock test | 210 | 48 | P3 |  |
| 32 | free online test for competitive exams | 170 | 19 | P1 |  |
| 33 | new mock test | 170 | 20 | P1 |  |
| 34 | mock test pdf | 170 | 21 | P2 | wants PDF → offer a printable / downloadable version |
| 35 | mcq exam online | 170 | 28 | P2 |  |
| 36 | live test series | 170 | 30 | P3 |  |
| 37 | government exam mock test | 170 | 32 | P3 | spiky |
| 38 | online practice mock test | 170 | 38 | P3 |  |
| 39 | online exam preparation | 170 | 40 | P3 |  |
| 40 | free sectional mock test | 140 | 27 | P2 | spiky |

### `/questions/`

SSC Practice Sets and Topic Questions · **2 keywords · 1,040/mo · KD 16–21**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc practice set | 720 | 21 | P2 |  |
| 2 | ssc practice | 320 | 16 | P1 |  |

### `/ssc-cgl/`

SSC CGL 2026: Free Mock Tests & Practice Questions · **22 keywords · 9,95,480/mo · KD 23–50**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl | 4,50,000 | 49 | P3 |  |
| 2 | ssc cgl 2026 | 90,500 | 44 | P3 | spiky |
| 3 | cgl full form | 74,000 | 31 | P3 |  |
| 4 | cgl exam | 60,500 | 36 | P3 |  |
| 5 | cgl | 49,500 | 41 | P3 |  |
| 6 | ssccgl | 49,500 | 47 | P3 |  |
| 7 | ssc cgl exam | 40,500 | 37 | P3 |  |
| 8 | ssc cgl jobs | 40,500 | 42 | P3 |  |
| 9 | ssc cgl examination | 33,100 | 50 | P3 |  |
| 10 | ssc cgl full form | 27,100 | 30 | P3 |  |
| 11 | ssg cgl exam | 22,200 | 46 | P3 |  |
| 12 | what is ssc cgl | 14,800 | 30 | P3 |  |
| 13 | ssc cgl kya hota hai | 12,100 | 30 | P3 | Hindi query → needs Hindi version of the page |
| 14 | ssc cgl kya hai | 8,100 | 29 | P2 | Hindi query → needs Hindi version of the page |
| 15 | cgl 2026 | 6,600 | 29 | P2 | spiky |
| 16 | ssc cgl ka full form | 4,400 | 25 | P2 | Hindi query → needs Hindi version of the page |
| 17 | ssc cgl means | 4,400 | 28 | P2 |  |
| 18 | ssc cgl exam 2026 | 2,900 | 30 | P3 |  |
| 19 | when is ssc cgl exam 2026 | 1,900 | 23 | P2 |  |
| 20 | what is cgl | 1,900 | 29 | P2 |  |
| 21 | what is ssc cgl job | 590 | 23 | P2 | spiky |
| 22 | how many times ssc cgl exam held in a year | 390 | 24 | P2 |  |

### `/ssc-cgl/daily-quiz/`

SSC CGL Daily Quiz (2 December 2026): 10 Questions · **4 keywords · 31,510/mo · KD 13–25**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl practice quiz | 27,100 | 13 | P1 |  |
| 2 | combined graduate level examination daily quiz | 2,900 | 15 | P1 |  |
| 3 | ssc cgl quiz | 1,300 | 25 | P2 |  |
| 4 | ssc cgl daily quiz | 210 | 17 | P1 |  |

### `/ssc-cgl/mock-test/`

SSC CGL Mock Test 2026 Free Online (CBT) · **69 keywords · 83,640/mo · KD 5–35**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl model question paper | 18,100 | 35 | P3 |  |
| 2 | ssc cgl mock test | 12,100 | 15 | P1 |  |
| 3 | ssc cgl mock test free | 6,600 | 12 | P1 |  |
| 4 | cgl mock test | 6,600 | 30 | P3 |  |
| 5 | cgl test paper | 3,600 | 19 | P1 |  |
| 6 | ssc cgl free mock test | 2,400 | 12 | P1 |  |
| 7 | ssc cgl online mock test | 1,900 | 8 | P1 |  |
| 8 | cgl mock test online | 1,900 | 15 | P1 |  |
| 9 | mock test for ssc cgl | 1,900 | 19 | P1 |  |
| 10 | ssc cgl practice paper | 1,900 | 32 | P3 |  |
| 11 | cgl free mock test | 1,600 | 12 | P1 | spiky |
| 12 | cgl online test | 1,000 | 10 | P1 |  |
| 13 | ssc cgl online test | 1,000 | 12 | P1 |  |
| 14 | ssc cgl online exam | 1,000 | 17 | P1 |  |
| 15 | ssc cgl mock test 2024 | 1,000 | 19 | P1 | spiky |
| 16 | ssc cgl test series | 1,000 | 23 | P2 |  |
| 17 | ssc cgl mock test free pdf | 880 | 7 | P1 | wants PDF → offer a printable / downloadable version |
| 18 | cgl mock | 880 | 9 | P1 |  |
| 19 | ssc cgl mock test 2022 free | 880 | 9 | P1 | spiky |
| 20 | cgl test | 880 | 14 | P1 |  |
| 21 | ssc cgl mock test online free without registration | 880 | 16 | P1 |  |
| 22 | ssc cgl mock test online free | 720 | 9 | P1 | spiky |
| 23 | ssc cgl mock test 2022: free | 720 | 14 | P1 | spiky |
| 24 | ssc cgl tier 1 mock test | 720 | 15 | P1 |  |
| 25 | ssc cgl mock test 2022 | 590 | 13 | P1 | spiky |
| 26 | ssc cgl mock test 2021 | 590 | 16 | P1 | spiky |
| 27 | ssc cgl sectional mock test free | 480 | 7 | P1 |  |
| 28 | ssc cgl free mock test 2021 | 480 | 8 | P1 | spiky |
| 29 | ssc cgl tier 1 free mock test | 480 | 11 | P1 |  |
| 30 | ssc cgl mock test in hindi | 480 | 12 | P1 | Hindi query → needs Hindi version of the page; SSC bank has no Hindi yet |
| 31 | ssc cgl test | 480 | 15 | P1 |  |
| 32 | cgl mock test in hindi | 480 | 17 | P1 | Hindi query → needs Hindi version of the page; SSC bank has no Hindi yet |
| 33 | ssc cgl practice test | 480 | 23 | P2 |  |
| 34 | cgl practice test | 480 | 25 | P2 |  |
| 35 | ssc cgl free mock test 2022 | 390 | 5 | P1 | spiky |
| 36 | ssc cgl mock test 2026 | 390 | 5 | P1 |  |
| 37 | ssc cgl 2022 mock test | 390 | 7 | P1 | spiky |
| 38 | ssc cgl mock test for free | 390 | 8 | P1 |  |
| 39 | ssc cgl mock test series | 390 | 15 | P1 |  |
| 40 | ssc cgl 2024 mock test | 390 | 16 | P1 | spiky |
| 41 | ssc cgl new pattern mock test | 390 | 18 | P1 | spiky |
| 42 | ssc cgl test series free | 320 | 8 | P1 |  |
| 43 | best mock test for ssc cgl | 320 | 9 | P1 |  |
| 44 | ssc cgl mock test 2023 | 320 | 10 | P1 | spiky |
| 45 | ssc cgl free mock test 2024 | 320 | 18 | P1 | spiky |
| 46 | ssc cgl mock test 2022 pdf | 320 | 21 | P2 | wants PDF → offer a printable / downloadable version; spiky |
| 47 | best test series for ssc cgl | 320 | 35 | P3 |  |
| 48 | ssc cgl mock test tier 1 free | 260 | 5 | P1 | spiky |
| 49 | ssc cgl sectional mock test | 260 | 5 | P1 |  |
| 50 | sectional mock test for ssc cgl | 260 | 11 | P1 |  |
| 51 | ssc cgl mock test 2021 free | 260 | 14 | P1 | spiky |
| 52 | ssc cgl 2024 mock test free | 210 | 15 | P1 | spiky |
| 53 | ssc cgl free mock test 2026 | 170 | 5 | P1 | spiky |
| 54 | ssc cgl free test | 170 | 11 | P1 |  |
| 55 | ssc cgl free mock test 2023 | 170 | 13 | P1 | spiky |
| 56 | ssc cgl free mock | 170 | 14 | P1 |  |
| 57 | ssc cgl mock paper | 170 | 14 | P1 |  |
| 58 | ssc cgl test paper | 170 | 17 | P1 |  |
| 59 | cgl test series | 170 | 22 | P2 |  |
| 60 | ssc cgl model questions | 170 | 24 | P2 |  |
| 61 | ssc cgl mock test pdf | 140 | 7 | P1 | wants PDF → offer a printable / downloadable version |
| 62 | cgl online test free | 140 | 8 | P1 |  |
| 63 | ssc cgl live mock test | 140 | 8 | P1 |  |
| 64 | ssc cgl free online test | 140 | 10 | P1 |  |
| 65 | ssc cgl mock test 2023 free | 140 | 10 | P1 | spiky |
| 66 | mocks for ssc cgl | 140 | 12 | P1 |  |
| 67 | ssc cgl 2023 mock test | 140 | 22 | P2 | spiky |
| 68 | cgl mock test online free | 110 | 9 | P1 |  |
| 69 | cgl live mock test | 110 | 14 | P1 |  |

### `/ssc-cgl/mock-test/english/`

SSC CGL english Mock Test · **9 keywords · 6,000/mo · KD 6–21**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | english quiz for ssc cgl | 2,900 | 17 | P1 | spiky |
| 2 | ssc cgl english mock test | 880 | 6 | P1 |  |
| 3 | cloze test for ssc cgl | 720 | 21 | P2 | content gap: bank has 0 cloze-test questions |
| 4 | ssc cgl english mock test free | 480 | 18 | P1 |  |
| 5 | english test for ssc cgl | 320 | 10 | P1 |  |
| 6 | cgl english mock test | 210 | 9 | P1 |  |
| 7 | english ssc cgl mock test | 210 | 9 | P1 |  |
| 8 | ssc cgl english mock | 140 | 7 | P1 | spiky |
| 9 | english sectional test for ssc cgl | 140 | 10 | P1 | spiky |

### `/ssc-cgl/mock-test/general-awareness/`

SSC CGL general awareness Mock Test · **1 keyword · 480/mo · KD 5–5**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl gk quiz | 480 | 5 | P1 | spiky |

### `/ssc-cgl/mock-test/maths/`

SSC CGL maths Mock Test · **1 keyword · 260/mo · KD 13–13**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl maths mock test | 260 | 13 | P1 |  |

### `/ssc-cgl/mock-test/reasoning/`

SSC CGL reasoning Mock Test · **4 keywords · 1,580/mo · KD 6–12**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl reasoning mock test | 880 | 10 | P1 |  |
| 2 | ssc cgl reasoning mock test free | 390 | 12 | P1 |  |
| 3 | reasoning mock test for ssc cgl | 170 | 8 | P1 |  |
| 4 | cgl reasoning mock test | 140 | 6 | P1 |  |

### `/ssc-cgl/practice/`

SSC CGL Practice Questions · **12 keywords · 10,650/mo · KD 10–32**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl questions | 6,600 | 18 | P1 |  |
| 2 | cgl practice set | 720 | 11 | P1 |  |
| 3 | ssc cgl practice set | 590 | 15 | P1 |  |
| 4 | ssc cgl practice questions | 590 | 20 | P1 |  |
| 5 | ssc cgl questions and answers | 480 | 16 | P1 |  |
| 6 | ssc cgl practice | 390 | 12 | P1 |  |
| 7 | cgl question | 390 | 32 | P3 |  |
| 8 | ssc cgl important questions | 210 | 22 | P2 |  |
| 9 | ssc cgl practice set pdf | 170 | 10 | P1 | wants PDF → offer a printable / downloadable version |
| 10 | ssc cgl practice set in hindi | 170 | 12 | P1 | Hindi query → needs Hindi version of the page; SSC bank has no Hindi yet |
| 11 | ssc cgl mcq | 170 | 15 | P1 |  |
| 12 | cgl questions and answers | 170 | 25 | P2 | spiky |

### `/ssc-cgl/practice/general-awareness/`

SSC CGL general awareness Questions · **9 keywords · 9,520/mo · KD 17–26**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl general awareness questions | 2,900 | 18 | P1 |  |
| 2 | general knowledge questions for ssc cgl | 1,300 | 19 | P1 |  |
| 3 | general knowledge for ssc cgl | 1,300 | 26 | P2 |  |
| 4 | gk for ssc cgl | 1,000 | 22 | P2 |  |
| 5 | gk gs for ssc cgl | 880 | 23 | P2 | spiky |
| 6 | ssc cgl gk questions and answers | 590 | 19 | P1 |  |
| 7 | cgl gk questions | 590 | 20 | P1 |  |
| 8 | ssc cgl gk questions | 480 | 17 | P1 |  |
| 9 | ga questions for ssc cgl | 480 | 21 | P2 |  |

### `/ssc-cgl/practice/maths/`

SSC CGL maths Questions · **7 keywords · 12,460/mo · KD 15–28**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl maths | 9,900 | 28 | P2 |  |
| 2 | cgl maths questions | 880 | 24 | P2 |  |
| 3 | ssc cgl maths questions | 720 | 23 | P2 |  |
| 4 | ssc cgl mathematics practice set | 320 | 25 | P2 |  |
| 5 | ssc cgl math practice set | 260 | 20 | P1 |  |
| 6 | ssc cgl maths practice questions | 210 | 15 | P1 |  |
| 7 | cgl math practice set | 170 | 20 | P1 |  |

### `/ssc-cgl/practice/reasoning/`

SSC CGL reasoning Questions · **3 keywords · 1,280/mo · KD 15–21**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl reasoning practice set | 880 | 21 | P2 |  |
| 2 | cgl reasoning questions | 260 | 19 | P1 |  |
| 3 | cgl reasoning practice set | 140 | 15 | P1 |  |

### `/tools/typing-test/`

SSC Typing Test Online Free: CGL DEST & CHSL Practice · **1 keyword · 9,900/mo · KD 10–10**

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc typing test | 9,900 | 10 | P1 |  |

---

## 2. Keyword-targeted but held by a quality gate: 36 pages

These pages target real keywords and are already on the allow-list. They index **automatically** once their gate passes (facts verified, phase raised, etc.). Sorted by total volume.

| Page | Keywords | Total volume/mo | KD range | P1 keywords | Why held | What to do |
|---|---:|---:|---|---:|---|---|
| `/ssc-cgl/notification/` | 20 | 6,37,370 | 19–50 | 1 (12,100) | News/update page: Phase 2 + exam-cycle facts not verified | Phase 2 + verify exam cycle |
| `/ssc/` | 16 | 4,47,700 | 10–47 | 1 (5,400) | Launch Phase 2 (only one live SSC exam) | Raise launch phase when ready |
| `/ssc-cgl/admit-card/` | 12 | 3,14,730 | 11–27 | 3 (58,320) | News/update page: Phase 2 + exam-cycle facts not verified | Phase 2 + verify exam cycle |
| `/ssc/exam-calendar/` | 11 | 2,39,000 | 15–50 | 1 (6,600) | Calendar facts not verified | Raise launch phase when ready |
| `/ssc-cgl/syllabus/` | 9 | 1,87,980 | 8–42 | 4 (39,380) | Facts not verified against the official notice | Verify facts vs official notice, set `verified: true` in exam config |
| `/ssc-cgl/exam-pattern/` | 17 | 1,16,980 | 14–33 | 4 (2,700) | Facts not verified against the official notice | Verify facts vs official notice, set `verified: true` in exam config |
| `/ssc-cgl/eligibility/` | 13 | 96,560 | 12–26 | 6 (36,450) | Facts not verified against the official notice | Verify facts vs official notice, set `verified: true` in exam config |
| `/ssc-cgl/answer-key/` | 3 | 81,390 | 25–36 | 0 (0) | News/update page: Phase 2 + exam-cycle facts not verified | Phase 2 + verify exam cycle |
| `/ssc-cgl/result/` | 6 | 65,700 | 25–43 | 0 (0) | News/update page: Phase 2 + exam-cycle facts not verified | Phase 2 + verify exam cycle |
| `/ssc-cgl/cut-off/` | 10 | 62,080 | 13–30 | 4 (28,700) | Facts not verified against the official notice | Verify facts vs official notice, set `verified: true` in exam config |
| `/ssc-cgl/previous-year-papers/` | 6 | 60,390 | 17–34 | 1 (5,400) | PYQs withdrawn: no verified source papers yet | Add verified source papers |
| `/ssc-cgl/salary/` | 8 | 56,690 | 22–32 | 0 (0) | Facts not verified against the official notice | Verify facts vs official notice, set `verified: true` in exam config |
| `/jpsc/notification/` | 30 | 50,660 | 4–48 | 3 (1,730) | News/update page: Phase 2 + exam-cycle facts not verified | Phase 2 + verify exam cycle |
| `/ssc/mock-test/` | 30 | 37,200 | 7–32 | 20 (29,580) | Launch Phase 3 page type | Raise launch phase when ready |
| `/ssc-cgl/books/` | 6 | 28,670 | 26–29 | 0 (0) | Launch Phase 2 page type | Raise launch phase when ready |
| `/jpsc/previous-year-papers/` | 19 | 22,770 | 19–31 | 3 (1,670) | PYQs withdrawn: no verified source papers yet | Add verified source papers |
| `/tools/photo-signature-resizer/ssc/` | 4 | 22,700 | 4–5 | 4 (22,700) | Photo/signature size preset not verified against the SSC notice | Verify preset vs SSC notice, set `verified: true` in `src/data/tools/` |
| `/tools/typing-test/ssc-cgl/` | 14 | 22,660 | 6–21 | 13 (22,070) | Typing rules (duration, KDPH, error limits) not verified against the SSC notice | Verify preset vs SSC notice, set `verified: true` in `src/data/tools/` |
| `/jpsc/syllabus/` | 22 | 22,460 | 14–30 | 5 (2,570) | Facts not verified against the official notice | Verify facts vs official notice, set `verified: true` in exam config |
| `/jpsc/admit-card/` | 11 | 22,280 | 21–34 | 0 (0) | News/update page: Phase 2 + exam-cycle facts not verified | Phase 2 + verify exam cycle |
| `/jpsc/result/` | 8 | 9,960 | 19–31 | 1 (590) | News/update page: Phase 2 + exam-cycle facts not verified | Phase 2 + verify exam cycle |
| `/mock-test/cbt-exam-demo/` | 17 | 9,680 | 12–34 | 7 (4,040) | Launch Phase 3 page type | Raise launch phase when ready |
| `/ssc-cgl/how-to-apply/` | 4 | 7,070 | 19–30 | 1 (2,900) | Facts not verified against the official notice | Verify facts vs official notice, set `verified: true` in exam config |
| `/questions/average/` | 1 | 6,600 | 23–23 | 0 (0) | Content gap: 0 average questions in the bank | Add average questions |
| `/jpsc/answer-key/` | 5 | 5,700 | 17–28 | 2 (320) | News/update page: Phase 2 + exam-cycle facts not verified | Phase 2 + verify exam cycle |
| `/questions/maths/` | 2 | 5,660 | 20–25 | 1 (260) | Below question/explanation thresholds (subject hub = Phase 2) | Raise launch phase when ready |
| `/jpsc/eligibility/` | 8 | 5,410 | 14–30 | 2 (2,010) | Facts not verified against the official notice | Verify facts vs official notice, set `verified: true` in exam config |
| `/questions/general-awareness/` | 9 | 4,490 | 10–24 | 5 (2,150) | Below question/explanation thresholds (subject hub = Phase 2) | Raise launch phase when ready |
| `/tools/typing-test/ssc-chsl/` | 1 | 4,400 | 7–7 | 1 (4,400) | Typing rules (duration, KDPH, error limits) not verified against the SSC notice | Verify preset vs SSC notice, set `verified: true` in `src/data/tools/` |
| `/jpsc/cut-off/` | 13 | 3,970 | 13–30 | 6 (1,450) | Facts not verified against the official notice | Verify facts vs official notice, set `verified: true` in exam config |
| `/current-affairs/` | 1 | 2,900 | 22–22 | 0 (0) | Launch Phase 3 page type | Raise launch phase when ready |
| `/jpsc/salary/` | 5 | 2,050 | 17–29 | 2 (350) | Facts not verified against the official notice | Verify facts vs official notice, set `verified: true` in exam config |
| `/mobile-app/` | 4 | 1,190 | 25–37 | 0 (0) | Launch Phase 2 page type | Raise launch phase when ready |
| `/jpsc/exam-pattern/` | 1 | 1,000 | 17–17 | 1 (1,000) | Facts not verified against the official notice | Verify facts vs official notice, set `verified: true` in exam config |
| `/jpsc/books/` | 3 | 870 | 23–24 | 0 (0) | Launch Phase 2 page type | Raise launch phase when ready |
| `/jpsc/how-to-apply/` | 1 | 110 | 25–25 | 0 (0) | Facts not verified against the official notice | Verify facts vs official notice, set `verified: true` in exam config |

**Fastest wins in this group:** the tool presets have very low KD and high volume. `/tools/photo-signature-resizer/ssc/` (KD 4–5, 22,700/mo) and `/tools/typing-test/ssc-cgl/` (KD 6–21, 22,660/mo) only need their presets checked against the official SSC notice.

<details><summary><code>/ssc-cgl/notification/</code>: 20 keywords · 6,37,370/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl notification 2026 | 1,35,000 | 28 | P2-news | spiky |
| 2 | ssc cgl exam date 2026 | 1,35,000 | 34 | P3-news | spiky |
| 3 | ssc cgl 2026 exam date | 1,10,000 | 39 | P3-news | spiky |
| 4 | ssc cgl 2026 notification | 60,500 | 40 | P3-news | spiky |
| 5 | ssc cgl exam date | 40,500 | 46 | P3-news | spiky |
| 6 | ssc cgl last date to apply 2026 | 27,100 | 37 | P3-news | spiky |
| 7 | ssc cgl form date 2026 | 22,200 | 31 | P3-news | spiky |
| 8 | ssc cgl application form 2026 | 18,100 | 27 | P2-news | spiky |
| 9 | ssc cgl 2026 last date to apply | 14,800 | 30 | P3-news | spiky |
| 10 | ssc cgl 2026 application form date | 14,800 | 42 | P3-news | spiky |
| 11 | ssc cgl last date | 14,800 | 50 | P3-news | spiky |
| 12 | cgl exam date | 12,100 | 19 | P1-news | spiky |
| 13 | ssc cgl apply online | 12,100 | 45 | P3-news | spiky |
| 14 | ssc cgl postponed | 5,400 | 24 | P2-news |  |
| 15 | ssc cgl 2026 form date | 5,400 | 30 | P3-news |  |
| 16 | ssc cgl 2026 calendar | 2,900 | 28 | P2-news | spiky |
| 17 | ssc cgl date | 2,900 | 30 | P3-news | spiky |
| 18 | ssc cgl exam form date 2026 | 2,900 | 30 | P3-news |  |
| 19 | when will ssc cgl 2026 be conducted | 480 | 26 | P2-news |  |
| 20 | is ssc cgl exam postponed | 390 | 21 | P2-news | spiky |

</details>

<details><summary><code>/ssc/</code>: 16 keywords · 4,47,700/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc full form | 1,65,000 | 35 | P3 |  |
| 2 | ssc government | 1,35,000 | 43 | P3 |  |
| 3 | ssc ka full form | 27,100 | 37 | P3 | Hindi query → needs Hindi version of the page |
| 4 | ssc means | 22,200 | 42 | P3 |  |
| 5 | ssc group c | 18,100 | 30 | P3 | spiky |
| 6 | ssc kya hota hai | 14,800 | 30 | P3 | Hindi query → needs Hindi version of the page |
| 7 | staff selection commission jobs | 12,100 | 30 | P3 |  |
| 8 | what is ssc exam | 12,100 | 38 | P3 |  |
| 9 | ssc jobs | 12,100 | 47 | P3 |  |
| 10 | ssc kya hai | 9,900 | 30 | P3 | Hindi query → needs Hindi version of the page |
| 11 | ssc full form in hindi | 5,400 | 10 | P1 | Hindi query → needs Hindi version of the page |
| 12 | ssc exam full form | 5,400 | 30 | P3 |  |
| 13 | ssc ka matlab | 4,400 | 30 | P3 | Hindi query → needs Hindi version of the page |
| 14 | ssc exam kya hota hai | 2,900 | 29 | P2 | Hindi query → needs Hindi version of the page |
| 15 | who conduct ssc exam | 720 | 23 | P2 |  |
| 16 | which company conduct ssc exam | 480 | 23 | P2 |  |

</details>

<details><summary><code>/ssc-cgl/admit-card/</code>: 12 keywords · 3,14,730/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ss cgl admit card | 1,65,000 | 23 | P2-news | spiky |
| 2 | ssc admit card cgl | 49,500 | 17 | P1-news | spiky |
| 3 | ssc cgl admit card | 49,500 | 23 | P2-news | spiky |
| 4 | cgl exam admit card | 14,800 | 23 | P2-news | spiky |
| 5 | ssc cgl exam date admit card | 14,800 | 26 | P2-news | spiky |
| 6 | ssc cgl city intimation 2026 | 8,100 | 11 | P1-news | spiky |
| 7 | ssc cgl admit card download | 5,400 | 22 | P2-news | spiky |
| 8 | ssc cgl exam city | 4,400 | 23 | P2-news | spiky |
| 9 | is ssc cgl admit card out | 1,300 | 26 | P2-news | spiky |
| 10 | how to download ssc cgl admit card | 1,000 | 21 | P2-news | spiky |
| 11 | how to download cgl admit card | 720 | 20 | P1-news | spiky |
| 12 | ssc cgl typing test admit card | 210 | 27 | P2-news | spiky |

</details>

<details><summary><code>/ssc/exam-calendar/</code>: 11 keywords · 2,39,000/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc calendar 2026 | 90,500 | 38 | P3-news | spiky |
| 2 | ssc exam date 2026 | 49,500 | 34 | P3-news |  |
| 3 | ssc 2026 calendar | 22,200 | 25 | P2-news | spiky |
| 4 | ssc notification 2026 | 14,800 | 30 | P3-news | spiky |
| 5 | ssc recruitment 2026 | 14,800 | 35 | P3-news | spiky |
| 6 | ssc calendar | 12,100 | 43 | P3-news |  |
| 7 | ssc recruitment | 12,100 | 50 | P3-news | spiky |
| 8 | ssc exam calendar 2026 | 8,100 | 30 | P3-news | spiky |
| 9 | ssc notification | 6,600 | 15 | P1-news |  |
| 10 | ssc exam calendar 2026-27 | 5,400 | 30 | P3-news | spiky |
| 11 | ssc form date 2026 | 2,900 | 22 | P2-news | spiky |

</details>

<details><summary><code>/ssc-cgl/syllabus/</code>: 9 keywords · 1,87,980/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl syllabus | 1,10,000 | 42 | P3 |  |
| 2 | ssc cgl syllabus 2026 | 33,100 | 8 | P1 |  |
| 3 | ssc cgl syllabus 2025 | 22,200 | 37 | P3 |  |
| 4 | ssc cgl syllabus 2025 pdf free download | 8,100 | 29 | P2 | wants PDF → offer a printable / downloadable version; spiky |
| 5 | ssc cgl syllabus in hindi | 5,400 | 24 | P2 | Hindi query → needs Hindi version of the page |
| 6 | ssc cgl syllabus 2026 pdf | 2,900 | 14 | P1 | wants PDF → offer a printable / downloadable version; spiky |
| 7 | ssc cgl english comprehension basic comprehension and writing ability | 2,900 | 18 | P1 |  |
| 8 | ssc cgl tier 1 syllabus | 2,900 | 30 | P3 |  |
| 9 | what is the syllabus of ssc cgl | 480 | 17 | P1 |  |

</details>

<details><summary><code>/ssc-cgl/exam-pattern/</code>: 17 keywords · 1,16,980/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl tier1 | 27,100 | 25 | P2 | spiky |
| 2 | ssc cgl tier 1 | 27,100 | 33 | P3 | spiky |
| 3 | ssc cgl exam pattern | 22,200 | 24 | P2 |  |
| 4 | ssc cgl descriptive paper | 9,900 | 27 | P2 |  |
| 5 | ssc cgl exam guidelines | 6,600 | 29 | P2 | spiky |
| 6 | ssc cgl tier 2 pattern | 4,400 | 26 | P2 |  |
| 7 | ssc cgl selection process | 4,400 | 30 | P3 |  |
| 8 | ssc cgl paper pattern | 2,900 | 21 | P2 |  |
| 9 | ssc cgl tier 2 total marks | 2,900 | 23 | P2 |  |
| 10 | ssc cgl tier 2 | 2,900 | 24 | P2 | spiky |
| 11 | ssc cgl total marks | 2,900 | 24 | P2 |  |
| 12 | does ssc cgl have interview | 1,000 | 16 | P1 |  |
| 13 | is there interview in ssc cgl | 720 | 15 | P1 |  |
| 14 | is there any interview in ssc cgl | 590 | 14 | P1 |  |
| 15 | is there negative marks in ssc cgl | 590 | 23 | P2 | spiky |
| 16 | how many tier in ssc cgl | 390 | 20 | P1 |  |
| 17 | is calculator allowed in ssc cgl | 390 | 25 | P2 |  |

</details>

<details><summary><code>/ssc-cgl/eligibility/</code>: 13 keywords · 96,560/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl age limit | 40,500 | 23 | P2 |  |
| 2 | ssc cgl qualification | 27,100 | 20 | P1 |  |
| 3 | ssc cgl eligibility | 8,100 | 26 | P2 |  |
| 4 | ssc cgl eligibility criteria | 6,600 | 26 | P2 |  |
| 5 | ssc cgl age limit obc | 4,400 | 17 | P1 |  |
| 6 | age limit for ssc cgl | 3,600 | 17 | P1 |  |
| 7 | ssc cgl age limit for general | 2,900 | 22 | P2 |  |
| 8 | how many attempts for ssc cgl | 1,300 | 22 | P2 |  |
| 9 | ssc cgl physical test | 480 | 12 | P1 |  |
| 10 | ssc cgl medical test details | 480 | 16 | P1 |  |
| 11 | can final year students apply for ssc cgl | 390 | 20 | P1 |  |
| 12 | can 12 pass apply for ssc cgl | 390 | 21 | P2 | spiky |
| 13 | ssc cgl medical test | 320 | 21 | P2 |  |

</details>

<details><summary><code>/ssc-cgl/answer-key/</code>: 3 keywords · 81,390/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl answer sheet | 40,500 | 25 | P2-news | spiky |
| 2 | ssc cgl answer key | 40,500 | 36 | P3-news | spiky |
| 3 | is ssc cgl answer key out | 390 | 26 | P2-news | spiky |

</details>

<details><summary><code>/ssc-cgl/result/</code>: 6 keywords · 65,700/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl result | 27,100 | 43 | P3-news | spiky |
| 2 | tier 1 ssc cgl result | 14,800 | 37 | P3-news | spiky |
| 3 | combined graduate level examination results | 9,900 | 42 | P3-news | spiky |
| 4 | ssc cgl tier 1 result | 6,600 | 25 | P2-news | spiky |
| 5 | ssc cgl result 2026 | 4,400 | 29 | P2-news | spiky |
| 6 | ssc cgl tier 2 result | 2,900 | 28 | P2-news | spiky |

</details>

<details><summary><code>/ssc-cgl/cut-off/</code>: 10 keywords · 62,080/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl cut off 2024 | 14,800 | 19 | P1 | spiky |
| 2 | ssc cgl cut off 2025 | 12,100 | 21 | P2 |  |
| 3 | ssc cgl cut off 2023 | 12,100 | 23 | P2 |  |
| 4 | ssc cgl tier 1 cut off | 6,600 | 17 | P1 |  |
| 5 | ssc cgl 2023 cut off | 4,400 | 17 | P1 |  |
| 6 | ssc cgl tier 2 expected cut off 2023 | 2,900 | 13 | P1 | spiky |
| 7 | ssc cgl cut off tier 1 | 2,900 | 22 | P2 |  |
| 8 | ssc cgl result 2024 tier 1 cut off | 2,900 | 30 | P3 | spiky |
| 9 | ssc cgl tier 1 cut off 2025 | 2,900 | 30 | P3 |  |
| 10 | is there sectional cut off in ssc cgl | 480 | 23 | P2 |  |

</details>

<details><summary><code>/ssc-cgl/previous-year-papers/</code>: 6 keywords · 60,390/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl previous year question paper | 27,100 | 34 | P3 |  |
| 2 | ssc cgl pyq | 14,800 | 22 | P2 |  |
| 3 | ssc cgl previous year paper | 8,100 | 28 | P2 |  |
| 4 | ssc cgl question paper | 5,400 | 17 | P1 |  |
| 5 | ssc cgl previous year question | 4,400 | 30 | P3 |  |
| 6 | ssc cgl paper solve | 590 | 27 | P2 |  |

</details>

<details><summary><code>/ssc-cgl/salary/</code>: 8 keywords · 56,690/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl salary | 18,100 | 30 | P3 |  |
| 2 | ssc cgl posts | 14,800 | 32 | P3 |  |
| 3 | ssc cgl salary per month | 6,600 | 22 | P2 |  |
| 4 | ssc cgl posts list and salary | 5,400 | 22 | P2 |  |
| 5 | ssc cgl uniform | 5,400 | 27 | P2 |  |
| 6 | ssc cgl income tax inspector salary | 2,900 | 23 | P2 |  |
| 7 | ssc cgl income tax inspector | 2,900 | 26 | P2 |  |
| 8 | what are the posts in ssc cgl | 590 | 28 | P2 |  |

</details>

<details><summary><code>/jpsc/notification/</code>: 30 keywords · 50,660/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jpsc exam date 2026 | 9,900 | 28 | P2-news | spiky |
| 2 | jpsc notification 2026 | 5,400 | 28 | P2-news | spiky |
| 3 | jpsc application form 2026 | 5,400 | 29 | P2-news | spiky |
| 4 | jpsc notification | 4,400 | 35 | P3-news | spiky |
| 5 | jpsc exam date | 3,600 | 37 | P3-news | spiky |
| 6 | jpsc prelims exam date 2026 | 2,400 | 30 | P3-news | spiky |
| 7 | jpsc news | 2,400 | 39 | P3-news | spiky |
| 8 | jpsc form fill up date 2026 | 1,600 | 29 | P2-news | spiky |
| 9 | jpsc calendar 2026 | 1,600 | 35 | P3-news | spiky |
| 10 | jpsc form date 2026 | 1,300 | 4 | P1-news | spiky |
| 11 | 14th jpsc notification | 1,300 | 32 | P3-news | spiky |
| 12 | jpsc last date | 1,300 | 34 | P3-news | spiky |
| 13 | jpsc apply online | 1,000 | 42 | P3-news | spiky |
| 14 | jpsc form | 1,000 | 48 | P3-news | spiky |
| 15 | jpsc last date to apply 2026 | 880 | 32 | P3-news | spiky |
| 16 | jpsc 2026 exam date | 880 | 36 | P3-news | spiky |
| 17 | jpsc mains exam date 2026 | 880 | 39 | P3-news | spiky |
| 18 | jpsc civil services notification | 720 | 38 | P3-news | spiky |
| 19 | jpsc online form 2026 | 720 | 43 | P3-news | spiky |
| 20 | 7th jpsc notification | 590 | 34 | P3-news |  |
| 21 | 7 jpsc notification | 590 | 40 | P3-news |  |
| 22 | jharkhand jpsc notification | 480 | 30 | P3-news | spiky |
| 23 | jpsc backlog exam date 2026 | 480 | 37 | P3-news | spiky |
| 24 | jharkhand public service commission released its 2026 exam calendar | 390 | 23 | P2-news | spiky |
| 25 | jpsc 2026 notification | 320 | 17 | P1-news | spiky |
| 26 | jpsc pt exam date 2026 | 320 | 23 | P2-news | spiky |
| 27 | jpsc calendar | 320 | 28 | P2-news | spiky |
| 28 | jpsc exam time | 210 | 28 | P2-news | spiky |
| 29 | jpsc exam centre | 170 | 26 | P2-news | spiky |
| 30 | jpsc advertisement | 110 | 12 | P1-news | spiky |

</details>

<details><summary><code>/ssc/mock-test/</code>: 30 keywords · 37,200/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc free mock test | 9,900 | 17 | P1 |  |
| 2 | ssc mock test | 8,100 | 15 | P1 |  |
| 3 | ssc mock test free | 3,600 | 17 | P1 |  |
| 4 | online mock test for ssc | 1,900 | 22 | P2 |  |
| 5 | ssc practice paper | 1,900 | 32 | P3 |  |
| 6 | ssc online test | 1,600 | 18 | P1 |  |
| 7 | ssc mock test online free | 1,000 | 12 | P1 |  |
| 8 | ssc exam online test | 1,000 | 17 | P1 |  |
| 9 | ssc online exam | 1,000 | 24 | P2 |  |
| 10 | ssc mock | 880 | 10 | P1 |  |
| 11 | ssc test | 720 | 17 | P1 |  |
| 12 | ssc mock test in hindi | 720 | 25 | P2 | Hindi query → needs Hindi version of the page; SSC bank has no Hindi yet |
| 13 | ssc test series | 480 | 17 | P1 |  |
| 14 | ssc mock test series | 480 | 24 | P2 |  |
| 15 | ssc practice test | 480 | 25 | P2 |  |
| 16 | ssc test series free | 390 | 20 | P1 |  |
| 17 | ssc mock test new pattern | 390 | 22 | P2 | spiky |
| 18 | best test series for ssc | 320 | 30 | P3 |  |
| 19 | ssc tier 2 free mock test | 260 | 11 | P1 |  |
| 20 | ssc mock test 2021 | 260 | 17 | P1 | spiky |
| 21 | ssc test paper | 260 | 21 | P2 |  |
| 22 | ssc exam mock test | 210 | 10 | P1 |  |
| 23 | ssc official mock test | 210 | 13 | P1 | spiky |
| 24 | ssc free test | 210 | 15 | P1 |  |
| 25 | ssc mock paper | 170 | 7 | P1 |  |
| 26 | ssc mains mock test | 170 | 9 | P1 |  |
| 27 | ssc model question | 170 | 27 | P2 |  |
| 28 | ssc online practice test | 140 | 16 | P1 |  |
| 29 | ssc tier 2 mock test | 140 | 18 | P1 | spiky |
| 30 | ssc mock test 2023 | 140 | 20 | P1 |  |

</details>

<details><summary><code>/ssc-cgl/books/</code>: 6 keywords · 28,670/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl books | 9,900 | 26 | P2 | spiky |
| 2 | english book for ssc cgl | 5,400 | 28 | P2 |  |
| 3 | best book for ssc cgl | 4,400 | 27 | P2 |  |
| 4 | maths book for ssc cgl | 4,400 | 29 | P2 |  |
| 5 | reasoning book for ssc cgl | 4,400 | 29 | P2 |  |
| 6 | ssc cgl mock test book | 170 | 27 | P2 |  |

</details>

<details><summary><code>/jpsc/previous-year-papers/</code>: 19 keywords · 22,770/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jpsc mains previous year question | 14,800 | 31 | P3 | spiky; Mains is descriptive — offer question papers + model answers, not MCQ |
| 2 | jpsc previous year question paper | 1,900 | 27 | P2 |  |
| 3 | jpsc mains question paper | 1,300 | 19 | P1 | Mains is descriptive — offer question papers + model answers, not MCQ |
| 4 | jpsc question paper with answer | 590 | 23 | P2 | spiky |
| 5 | jpsc question paper | 590 | 24 | P2 |  |
| 6 | jpsc previous year question | 480 | 23 | P2 |  |
| 7 | jpsc previous year question papers with answers pdf | 480 | 23 | P2 | wants PDF → offer a printable / downloadable version |
| 8 | jpsc pyq prelims | 480 | 24 | P2 | spiky |
| 9 | jpsc pyq | 390 | 24 | P2 | spiky |
| 10 | jpsc prelims question paper | 320 | 26 | P2 |  |
| 11 | 6th jpsc pt question paper 2 pdf download | 260 | 19 | P1 | wants PDF → offer a printable / downloadable version; spiky |
| 12 | jpsc previous year question paper with answer in hindi | 260 | 26 | P2 | Hindi query → needs Hindi version of the page; spiky |
| 13 | jpsc prelims question paper pdf | 170 | 23 | P2 | wants PDF → offer a printable / downloadable version; spiky |
| 14 | jpsc question bank | 170 | 23 | P2 |  |
| 15 | jpsc pt question paper | 140 | 25 | P2 |  |
| 16 | jpsc mains paper | 110 | 20 | P1 | Mains is descriptive — offer question papers + model answers, not MCQ |
| 17 | jpsc mains question paper pdf download | 110 | 22 | P2 | wants PDF → offer a printable / downloadable version; spiky; Mains is descriptive — offer question papers + model answers, not MCQ |
| 18 | jpsc mains previous year question paper | 110 | 23 | P2 | Mains is descriptive — offer question papers + model answers, not MCQ |
| 19 | jpsc previous year question paper in hindi pdf | 110 | 29 | P2 | wants PDF → offer a printable / downloadable version; Hindi query → needs Hindi version of the page; spiky |

</details>

<details><summary><code>/tools/photo-signature-resizer/ssc/</code>: 4 keywords · 22,700/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc sign resize | 8,100 | 5 | P1 | spiky |
| 2 | ssc signature resize | 6,600 | 5 | P1 | spiky |
| 3 | ssc signature size | 4,400 | 4 | P1 |  |
| 4 | ssc photo resize | 3,600 | 4 | P1 |  |

</details>

<details><summary><code>/tools/typing-test/ssc-cgl/</code>: 14 keywords · 22,660/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl typing test | 12,100 | 7 | P1 |  |
| 2 | typing test for ssc cgl | 2,900 | 14 | P1 |  |
| 3 | ssc cgl typing test online | 2,400 | 7 | P1 | spiky |
| 4 | typing test ssc cgl | 1,300 | 10 | P1 |  |
| 5 | ssc cgl typing test practice | 1,000 | 11 | P1 |  |
| 6 | ssc cgl typing test rules | 590 | 21 | P2 | spiky |
| 7 | ssc cgl free typing test | 480 | 7 | P1 | spiky |
| 8 | free typing test for ssc cgl | 390 | 12 | P1 |  |
| 9 | ssc cgl tier 2 typing test | 390 | 15 | P1 | spiky |
| 10 | ssc cgl typing test online free | 260 | 6 | P1 | spiky |
| 11 | ssc cgl typing test speed | 260 | 7 | P1 |  |
| 12 | online typing test for ssc cgl | 210 | 8 | P1 | spiky |
| 13 | data entry speed test ssc cgl | 210 | 10 | P1 |  |
| 14 | ssc cgl data entry speed test | 170 | 9 | P1 |  |

</details>

<details><summary><code>/jpsc/syllabus/</code>: 22 keywords · 22,460/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jpsc syllabus | 9,900 | 30 | P3 |  |
| 2 | jpsc syllabus pdf | 2,400 | 25 | P2 | wants PDF → offer a printable / downloadable version; spiky |
| 3 | jpsc syllabus 2026 | 1,900 | 26 | P2 | spiky |
| 4 | jpsc mains syllabus | 1,600 | 22 | P2 |  |
| 5 | jpsc syllabus in hindi | 1,300 | 16 | P1 | Hindi query → needs Hindi version of the page |
| 6 | jpsc syllabus pdf in hindi download | 590 | 18 | P1 | wants PDF → offer a printable / downloadable version; Hindi query → needs Hindi version of the page; spiky |
| 7 | jpsc prelims syllabus | 590 | 30 | P3 | spiky |
| 8 | jpsc syllabus in hindi pdf | 480 | 21 | P2 | wants PDF → offer a printable / downloadable version; Hindi query → needs Hindi version of the page |
| 9 | jpsc pt syllabus | 480 | 24 | P2 | spiky |
| 10 | jpsc ka syllabus | 480 | 28 | P2 | Hindi query → needs Hindi version of the page |
| 11 | jharkhand pcs syllabus | 320 | 22 | P2 |  |
| 12 | jharkhand public service commission syllabus | 320 | 25 | P2 |  |
| 13 | jpsc mains syllabus in hindi pdf | 260 | 16 | P1 | wants PDF → offer a printable / downloadable version; Hindi query → needs Hindi version of the page |
| 14 | jpsc pre syllabus | 260 | 23 | P2 | spiky |
| 15 | jpsc civil services syllabus | 260 | 28 | P2 | spiky |
| 16 | jpsc syllabus pdf in hindi | 210 | 14 | P1 | wants PDF → offer a printable / downloadable version; Hindi query → needs Hindi version of the page |
| 17 | jpsc mains syllabus pdf | 210 | 20 | P1 | wants PDF → offer a printable / downloadable version |
| 18 | jpsc syllabus for prelims | 210 | 26 | P2 | spiky |
| 19 | jpsc exam syllabus | 210 | 29 | P2 |  |
| 20 | jpsc syllabus book | 170 | 23 | P2 |  |
| 21 | jpsc paper 1 syllabus | 170 | 30 | P3 | spiky |
| 22 | jpsc syllabus pdf download | 140 | 30 | P3 | wants PDF → offer a printable / downloadable version |

</details>

<details><summary><code>/jpsc/admit-card/</code>: 11 keywords · 22,280/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jpsc admit card 2026 | 9,900 | 34 | P3-news | spiky |
| 2 | jpsc admit card | 8,100 | 29 | P2-news | spiky |
| 3 | jpsc exam city | 1,900 | 25 | P2-news | spiky |
| 4 | jpsc admit card download | 720 | 29 | P2-news | spiky |
| 5 | jpsc exam city 2026 | 590 | 23 | P2-news | spiky |
| 6 | jpsc prelims admit card 2026 | 260 | 24 | P2-news | spiky |
| 7 | jpsc backlog admit card 2026 | 210 | 24 | P2-news | spiky |
| 8 | jpsc admit card 2026 download | 210 | 30 | P3-news | spiky |
| 9 | jpsc exam date 2026 admit card | 140 | 21 | P2-news | spiky |
| 10 | jpsc city intimation | 140 | 23 | P2-news | spiky |
| 11 | jpsc city intimation slip 2026 | 110 | 24 | P2-news | spiky |

</details>

<details><summary><code>/jpsc/result/</code>: 8 keywords · 9,960/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jpsc result 2026 | 2,900 | 24 | P2-news | spiky |
| 2 | jpsc result | 2,400 | 31 | P3-news | spiky |
| 3 | jpsc prelims result 2026 | 1,900 | 24 | P2-news | spiky |
| 4 | jpsc pt result 2026 | 1,300 | 27 | P2-news | spiky |
| 5 | jpsc prelims result date 2026 | 590 | 19 | P1-news | spiky |
| 6 | jpsc pre result 2026 | 590 | 25 | P2-news | spiky |
| 7 | jpsc ka result | 170 | 30 | P3-news | Hindi query → needs Hindi version of the page; spiky |
| 8 | jpsc final result | 110 | 23 | P2-news |  |

</details>

<details><summary><code>/mock-test/cbt-exam-demo/</code>: 17 keywords · 9,680/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | cbt test questions and answers | 1,600 | 21 | P2 |  |
| 2 | cbt mock test | 1,600 | 23 | P2 | spiky |
| 3 | online exam demo test | 1,000 | 17 | P1 |  |
| 4 | online exam demo | 1,000 | 20 | P1 |  |
| 5 | online test demo | 1,000 | 34 | P3 |  |
| 6 | cbt test online | 590 | 20 | P1 |  |
| 7 | cbt exam practice | 480 | 12 | P1 |  |
| 8 | cbt practice test | 390 | 17 | P1 |  |
| 9 | ssc cbt | 320 | 20 | P1 | spiky |
| 10 | online cbt exam | 320 | 22 | P2 |  |
| 11 | computer based exam demo | 260 | 17 | P1 |  |
| 12 | ssc cbt exam | 260 | 25 | P2 | spiky |
| 13 | demo test | 210 | 24 | P2 |  |
| 14 | mock demo | 170 | 23 | P2 |  |
| 15 | cbt demo exam | 170 | 23 | P2 |  |
| 16 | online exam demo practice | 170 | 30 | P3 |  |
| 17 | demo exam | 140 | 22 | P2 |  |

</details>

<details><summary><code>/ssc-cgl/how-to-apply/</code>: 4 keywords · 7,070/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl registration | 2,900 | 19 | P1 | spiky |
| 2 | ssc cgl form fees | 2,900 | 28 | P2 |  |
| 3 | how to apply for ssc cgl | 880 | 30 | P3 | spiky |
| 4 | how to fill ssc cgl form | 390 | 29 | P2 | spiky |

</details>

<details><summary><code>/questions/average/</code>: 1 keywords · 6,600/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | average questions for ssc | 6,600 | 23 | P2 | content gap: bank has 0 "average" questions |

</details>

<details><summary><code>/jpsc/answer-key/</code>: 5 keywords · 5,700/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jharkhand jpsc answer key | 2,900 | 25 | P2-news | spiky |
| 2 | jpsc answer key 2026 | 1,600 | 22 | P2-news | spiky |
| 3 | jpsc answer key | 880 | 28 | P2-news | spiky |
| 4 | jpsc answer key 2026 prelims | 210 | 20 | P1-news | spiky |
| 5 | jpsc 2026 answer key | 110 | 17 | P1-news | spiky |

</details>

<details><summary><code>/questions/maths/</code>: 2 keywords · 5,660/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc math question in hindi | 5,400 | 25 | P2 | Hindi query → needs Hindi version of the page; SSC bank has no Hindi yet |
| 2 | ssc math practice set | 260 | 20 | P1 |  |

</details>

<details><summary><code>/jpsc/eligibility/</code>: 8 keywords · 5,410/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | age limit for jpsc | 1,900 | 17 | P1 |  |
| 2 | jpsc age limit | 1,900 | 28 | P2 |  |
| 3 | jpsc age limit for general | 480 | 27 | P2 |  |
| 4 | jpsc eligibility | 390 | 27 | P2 |  |
| 5 | jpsc eligibility criteria | 210 | 22 | P2 |  |
| 6 | jpsc age limit for obc | 210 | 25 | P2 |  |
| 7 | jpsc qualification | 210 | 30 | P3 |  |
| 8 | jpsc age limit for st | 110 | 14 | P1 | spiky |

</details>

<details><summary><code>/questions/general-awareness/</code>: 9 keywords · 4,490/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc gk gs | 880 | 23 | P2 | spiky |
| 2 | general knowledge questions for ssc exam | 590 | 10 | P1 |  |
| 3 | ssc gk questions | 590 | 17 | P1 |  |
| 4 | ssc gk questions and answers | 590 | 19 | P1 |  |
| 5 | ssc gk question with answer | 590 | 21 | P2 |  |
| 6 | ssc general knowledge questions | 480 | 23 | P2 |  |
| 7 | ssc gk | 390 | 24 | P2 |  |
| 8 | ssc gk question in english | 210 | 18 | P1 |  |
| 9 | ssc level gk | 170 | 13 | P1 | spiky |

</details>

<details><summary><code>/tools/typing-test/ssc-chsl/</code>: 1 keywords · 4,400/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc chsl typing test | 4,400 | 7 | P1 |  |

</details>

<details><summary><code>/jpsc/cut-off/</code>: 13 keywords · 3,970/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jpsc cut off prelims 2021 | 720 | 27 | P2 | spiky |
| 2 | jpsc pre cut off | 480 | 17 | P1 | spiky |
| 3 | jpsc cut off | 480 | 29 | P2 | spiky |
| 4 | jpsc cut off prelims 2016 | 390 | 23 | P2 | spiky |
| 5 | jpsc prelims cut off 2020 | 320 | 13 | P1 | spiky |
| 6 | jpsc cut off marks 2021 prelims | 320 | 28 | P2 | spiky |
| 7 | jpsc expected cutoff | 260 | 15 | P1 | spiky |
| 8 | jpsc cut off marks 2021 | 260 | 23 | P2 | spiky |
| 9 | jpsc cut off 2021 | 210 | 30 | P3 | spiky |
| 10 | jpsc previous year cut off prelims | 170 | 19 | P1 | spiky |
| 11 | jpsc 2016 prelims cut off | 140 | 27 | P2 | spiky |
| 12 | jpsc mains cut off | 110 | 19 | P1 | spiky |
| 13 | 6th jpsc prelims cut off marks | 110 | 20 | P1 | spiky |

</details>

<details><summary><code>/current-affairs/</code>: 1 keywords · 2,900/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc current affairs | 2,900 | 22 | P2 |  |

</details>

<details><summary><code>/jpsc/salary/</code>: 5 keywords · 2,050/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jpsc posts list | 720 | 26 | P2 |  |
| 2 | jpsc posts | 590 | 29 | P2 |  |
| 3 | jpsc salary | 390 | 25 | P2 |  |
| 4 | deputy collector salary in jharkhand | 210 | 19 | P1 |  |
| 5 | jas full form in jharkhand | 140 | 17 | P1 |  |

</details>

<details><summary><code>/mobile-app/</code>: 4 keywords · 1,190/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | ssc cgl preparation app | 590 | 27 | P2 | spiky |
| 2 | best app for ssc cgl preparation | 260 | 26 | P2 |  |
| 3 | ssc cgl mock test app | 170 | 25 | P2 | spiky |
| 4 | ssc mock test app | 170 | 37 | P3 | spiky |

</details>

<details><summary><code>/jpsc/exam-pattern/</code>: 1 keywords · 1,000/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jpsc exam pattern | 1,000 | 17 | P1 |  |

</details>

<details><summary><code>/jpsc/books/</code>: 3 keywords · 870/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jpsc books | 590 | 24 | P2 |  |
| 2 | jpsc book list | 170 | 23 | P2 |  |
| 3 | jpsc mains book | 110 | 24 | P2 |  |

</details>

<details><summary><code>/jpsc/how-to-apply/</code>: 1 keywords · 110/mo</summary>

| # | Keyword | Volume/mo | KD | Priority | Note |
|---|---|---:|---:|---|---|
| 1 | jpsc form fee | 110 | 25 | P2 | spiky |

</details>

---

## 3. Removed from index (no target keyword): 36 pages

These were indexable before this change. None of them matches a keyword in the filtered lists, so they are now `noindex, follow`. They stay live and linked.

| Page | Title | Note |
|---|---|---|
| `/disclaimer/` | Disclaimer | Legal page; no search demand. |
| `/jharkhand-gk/` | Jharkhand GK Questions with Answers | Jharkhand GK keywords **not in the export** ("Research next"). Export them, then re-add. |
| `/jharkhand-gk/folk-culture-festivals-and-dance/` | Folk Culture GK Questions | Jharkhand GK keywords **not in the export** ("Research next"). Export them, then re-add. |
| `/jharkhand-gk/forests-wildlife-and-environment/` | Forests GK Questions | Jharkhand GK keywords **not in the export** ("Research next"). Export them, then re-add. |
| `/jharkhand-gk/history-of-jharkhand/` | History of Jharkhand GK Questions | Jharkhand GK keywords **not in the export** ("Research next"). Export them, then re-add. |
| `/jharkhand-gk/jharkhand-movement-and-freedom-fighters/` | Jharkhand Movement GK Questions | Jharkhand GK keywords **not in the export** ("Research next"). Export them, then re-add. |
| `/jpsc/daily-quiz/` | JPSC Daily Quiz (2 December 2026): 10 Questions | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/mock-test/` | JPSC Mock Test 2026 Free Online (CBT) | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/mock-test/current-affairs/` | JPSC current affairs Mock Test | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/mock-test/economy/` | JPSC economy Mock Test | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/mock-test/general-awareness/` | JPSC general awareness Mock Test | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/mock-test/geography/` | JPSC geography Mock Test | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/mock-test/history/` | JPSC history Mock Test | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/mock-test/jharkhand-gk/` | JPSC jharkhand gk Mock Test | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/mock-test/polity/` | JPSC polity Mock Test | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/mock-test/sample-paper/` | JPSC Sample Paper (Paper 1) with Answer Key | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/mock-test/sample-paper/paper-2/` | JPSC Sample Paper (Paper 2) with Answer Key | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/mock-test/science/` | JPSC science Mock Test | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/practice/current-affairs/` | JPSC current affairs Questions | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/practice/economy/` | JPSC economy Questions | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/practice/general-awareness/` | JPSC general awareness Questions | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/practice/geography/` | JPSC geography Questions | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/practice/history/` | JPSC history Questions | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/practice/jharkhand-gk/` | JPSC jharkhand gk Questions | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/practice/polity/` | JPSC polity Questions | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/jpsc/practice/science/` | JPSC science Questions | JPSC mock/practice/quiz keywords were **not in the Semrush export** (listed under "Research next" in the filtered README). Export them, then re-add. |
| `/privacy-policy/` | Privacy Policy | Legal page; no search demand. |
| `/questions/geometry/` | Geometry Questions with Answers | Topic keywords (e.g. "profit and loss questions") not in the export ("Research next"). |
| `/questions/profit-and-loss/` | Profit and Loss Questions with Answers | Topic keywords (e.g. "profit and loss questions") not in the export ("Research next"). |
| `/questions/trigonometry/` | Trigonometry Questions with Answers | Topic keywords (e.g. "profit and loss questions") not in the export ("Research next"). |
| `/ssc-cgl/mock-test/sample-paper/` | SSC CGL Sample Paper (Tier 1) with Answer Key | Sample-paper intent maps to `/ssc-cgl/mock-test/`. |
| `/ssc-cgl/practice/english/` | SSC CGL english Questions | No matching keyword in the filtered lists. |
| `/ssc-cgl/practice/tier-2-maths/` | SSC CGL tier 2 maths Questions | No matching keyword in the filtered lists. |
| `/terms/` | Terms of Use | Legal page; no search demand. |
| `/tools/` | Free Exam Tools: Typing Test & Photo Resizer | Hub page; keywords map to the child tool pages. |
| `/tools/photo-signature-resizer/` | Photo and Signature Resizer for Exam Forms | Hub page; keywords map to the child tool pages. |

Pages that were already `noindex` before (redirect stubs, `/app/*`, `/q/*`, Hindi pages, daily-quiz archives, embeds, held topic pages) are unchanged and not listed.

---

## 4. Keyword URLs with no page built yet: 135

From the filtered CSVs. Build these later; add each path to `keywordGate.ts` when it ships. Sorted by total volume.

| Planned URL | Keywords | Total volume/mo | KD range | P1 keywords |
|---|---:|---:|---|---:|
| `/ssc-gd/` | 15 | 8,98,380 | 17–49 | 1 (4,400) |
| `/ssc-mts/` | 10 | 7,57,700 | 12–44 | 3 (4,53,500) |
| `/ssc-gd/notification/` | 14 | 6,55,100 | 24–43 | 0 (0) |
| `/ssc-gd/admit-card/` | 21 | 3,99,100 | 20–34 | 1 (2,900) |
| `/ssc-chsl/notification/` | 16 | 2,60,390 | 17–47 | 3 (28,170) |
| `/ssc-chsl/` | 9 | 2,25,970 | 22–46 | 0 (0) |
| `/ssc-mts/admit-card/` | 6 | 2,14,100 | 23–43 | 0 (0) |
| `/ssc-gd/answer-key/` | 7 | 1,99,100 | 24–37 | 0 (0) |
| `/ssc-mts/notification/` | 10 | 1,85,500 | 22–48 | 0 (0) |
| `/ssc-selection-post/` | 13 | 1,39,100 | 23–40 | 0 (0) |
| `/ssc-gd/cut-off/` | 12 | 1,21,700 | 21–33 | 0 (0) |
| `/ssc-gd/result/` | 7 | 1,21,700 | 25–42 | 0 (0) |
| `/ssc-gd/syllabus/` | 8 | 1,15,800 | 17–30 | 2 (12,000) |
| `/ssc-gd/eligibility/` | 11 | 1,04,100 | 11–32 | 3 (47,800) |
| `/ssc-je/` | 3 | 99,590 | 11–32 | 2 (50,090) |
| `/ssc-gd/vacancy/` | 4 | 95,200 | 23–35 | 0 (0) |
| `/ssc-delhi-police/admit-card/` | 2 | 75,300 | 28–47 | 0 (0) |
| `/ssc-mts/syllabus/` | 4 | 74,700 | 25–28 | 0 (0) |
| `/ssc/admit-card/` | 4 | 61,400 | 21–38 | 0 (0) |
| `/ssc-cpo/` | 4 | 56,800 | 24–29 | 0 (0) |
| `/ssc-chsl/syllabus/` | 3 | 54,800 | 23–27 | 0 (0) |
| `/ssc-gd/previous-year-papers/` | 4 | 52,700 | 19–26 | 2 (17,500) |
| `/ssc-chsl/salary/` | 4 | 48,600 | 24–29 | 0 (0) |
| `/ssc-selection-post/notification/` | 4 | 47,800 | 25–36 | 0 (0) |
| `/ssc-gd/salary/` | 5 | 46,400 | 11–23 | 4 (42,000) |
| `/ssc-chsl/admit-card/` | 3 | 46,080 | 29–33 | 0 (0) |
| `/ssc-steno/` | 4 | 45,100 | 18–37 | 1 (1,000) |
| `/ssc-mts/salary/` | 3 | 40,300 | 18–30 | 1 (3,600) |
| `/ssc-gd/mock-test/` | 27 | 39,140 | 5–17 | 27 (39,140) |
| `/ssc-cgl/preparation/` | 11 | 35,570 | 7–43 | 3 (8,690) |
| `/ssc-selection-post/result/` | 5 | 34,000 | 25–30 | 0 (0) |
| `/ssc-steno/notification/` | 4 | 33,800 | 19–27 | 2 (25,800) |
| `/ssc-mts/result/` | 2 | 33,700 | 23–34 | 0 (0) |
| `/ssc-steno/salary/` | 2 | 32,900 | 19–28 | 1 (18,100) |
| `/ssc-chsl/eligibility/` | 4 | 30,600 | 16–27 | 1 (9,900) |
| `/ssc-je/syllabus/` | 3 | 30,100 | 23–28 | 0 (0) |
| `/ssc-steno/previous-year-papers/` | 2 | 29,600 | 20–21 | 1 (14,800) |
| `/ssc-delhi-police/` | 1 | 27,100 | 36–36 | 0 (0) |
| `/ssc-cgl/vacancy/` | 2 | 26,900 | 33–44 | 0 (0) |
| `/ssc/preparation/` | 11 | 25,990 | 18–45 | 3 (6,510) |
| `/ssc-mts/cut-off/` | 5 | 25,100 | 17–30 | 1 (4,400) |
| `/ssc/books/` | 5 | 21,500 | 15–30 | 1 (2,900) |
| `/ssc-cpo/eligibility/` | 3 | 20,900 | 17–20 | 3 (20,900) |
| `/jharkhand-jet/notification/` | 10 | 20,630 | 22–34 | 0 (0) |
| `/ssc-chsl/previous-year-papers/` | 4 | 20,500 | 19–23 | 2 (11,000) |
| `/jharkhand-jobs/vacancy/` | 12 | 18,850 | 24–59 | 0 (0) |
| `/ssc-je/notification/` | 2 | 18,400 | 17–30 | 1 (14,800) |
| `/ssc-je/admit-card/` | 1 | 18,100 | 27–27 | 0 (0) |
| `/ssc/syllabus/` | 1 | 18,100 | 41–41 | 0 (0) |
| `/ssc-gd/exam-pattern/` | 3 | 17,100 | 20–30 | 1 (3,600) |
| `/ssc-cgl/previous-year-papers/2025/` | 3 | 14,900 | 27–30 | 0 (0) |
| `/ssc/eligibility/` | 3 | 14,900 | 18–25 | 1 (6,600) |
| `/ssc-je/salary/` | 2 | 13,200 | 19–23 | 1 (6,600) |
| `/jharkhand-jobs/` | 17 | 13,040 | 18–38 | 6 (2,300) |
| `/ssc-mts/answer-key/` | 3 | 12,400 | 25–29 | 0 (0) |
| `/jharkhand-jet/admit-card/` | 14 | 12,340 | 15–37 | 3 (1,120) |
| `/ssc-chsl/preparation/` | 1 | 12,100 | 24–24 | 0 (0) |
| `/ssc-cpo/syllabus/` | 1 | 12,100 | 22–22 | 0 (0) |
| `/ssc-gd/previous-year-papers/2016/` | 1 | 12,100 | 27–27 | 0 (0) |
| `/ssc-selection-post/vacancy/` | 1 | 12,100 | 37–37 | 0 (0) |
| `/ssc-steno/syllabus/` | 1 | 12,100 | 23–23 | 0 (0) |
| `/ssc/result/` | 1 | 12,100 | 48–48 | 0 (0) |
| `/mock-test/reasoning/` | 9 | 10,550 | 6–19 | 9 (10,550) |
| `/ssc-chsl/cut-off/` | 3 | 10,200 | 13–21 | 2 (7,300) |
| `/jpsc-cdpo/` | 4 | 9,910 | 16–24 | 3 (1,810) |
| `/ssc/exam-pattern/` | 1 | 9,900 | 30–30 | 0 (0) |
| `/ssc-chsl/mock-test/` | 10 | 9,300 | 2–21 | 9 (9,130) |
| `/ssc/salary/` | 3 | 8,590 | 23–29 | 0 (0) |
| `/ssc-chsl/exam-pattern/` | 1 | 8,100 | 18–18 | 1 (8,100) |
| `/ssc-delhi-police/answer-key/` | 1 | 8,100 | 20–20 | 1 (8,100) |
| `/ssc-gd/books/` | 1 | 8,100 | 26–26 | 0 (0) |
| `/ssc-cgl/previous-year-papers/2019/` | 2 | 7,300 | 25–29 | 0 (0) |
| `/jharkhand-jet/` | 7 | 6,630 | 17–36 | 3 (3,600) |
| `/ssc-chsl/vacancy/` | 1 | 6,600 | 29–29 | 0 (0) |
| `/ssc-cpo/exam-pattern/` | 1 | 6,600 | 20–20 | 1 (6,600) |
| `/ssc-selection-post/syllabus/` | 1 | 6,600 | 25–25 | 0 (0) |
| `/ssc-cpo/cut-off/` | 2 | 5,800 | 28–30 | 0 (0) |
| `/ssc-cpo/salary/` | 1 | 5,400 | 21–21 | 0 (0) |
| `/jpsc/vacancy/` | 5 | 5,100 | 24–32 | 0 (0) |
| `/ssc-chsl/books/` | 1 | 4,400 | 24–24 | 0 (0) |
| `/ssc-mts/books/` | 1 | 4,400 | 24–24 | 0 (0) |
| `/ssc-selection-post/answer-key/` | 1 | 4,400 | 24–24 | 0 (0) |
| `/ssc-steno/eligibility/` | 1 | 4,400 | 25–25 | 0 (0) |
| `/ssc-gd/practice/` | 1 | 3,600 | 23–23 | 0 (0) |
| `/ssc-je/eligibility/` | 1 | 3,600 | 26–26 | 0 (0) |
| `/ssc-je/exam-pattern/` | 1 | 3,600 | 24–24 | 0 (0) |
| `/ssc-mts/previous-year-papers/` | 1 | 3,600 | 25–25 | 0 (0) |
| `/ssc-steno/cut-off/` | 1 | 3,600 | 30–30 | 0 (0) |
| `/jpsc-assistant-professor/vacancy/` | 7 | 3,470 | 22–32 | 0 (0) |
| `/ssc/previous-year-papers/` | 3 | 3,420 | 9–32 | 2 (520) |
| `/ssc-cgl/previous-year-papers/2023/` | 1 | 2,900 | 30–30 | 0 (0) |
| `/ssc-cpo/admit-card/` | 1 | 2,900 | 30–30 | 0 (0) |
| `/jpsc-assistant-professor/` | 4 | 1,970 | 16–27 | 2 (500) |
| `/jssc/` | 3 | 1,950 | 27–33 | 0 (0) |
| `/mock-test/general-awareness/` | 7 | 1,690 | 6–17 | 7 (1,690) |
| `/ssc-selection-post/mock-test/` | 5 | 1,410 | 10–12 | 5 (1,410) |
| `/jpsc-apo/` | 2 | 1,360 | 19–30 | 1 (880) |
| `/ssc-mts/mock-test/` | 2 | 1,210 | 19–22 | 1 (210) |
| `/mock-test/english/` | 5 | 1,150 | 6–20 | 5 (1,150) |
| `/jpsc/preparation/` | 6 | 1,120 | 12–26 | 5 (1,010) |
| `/jpsc-cdpo/notification/` | 3 | 1,060 | 20–31 | 1 (260) |
| `/jharkhand-jet/result/` | 2 | 1,020 | 21–23 | 0 (0) |
| `/jpsc-apo/notification/` | 2 | 1,020 | 22–23 | 0 (0) |
| `/jharkhand-jobs/admit-card/` | 1 | 1,000 | 35–35 | 0 (0) |
| `/jpsc-apo/admit-card/` | 2 | 910 | 21–29 | 0 (0) |
| `/ssc-cgl/mock-test/tier-2/` | 2 | 850 | 14–19 | 2 (850) |
| `/ssc-chsl/daily-quiz/` | 2 | 850 | 10–11 | 2 (850) |
| `/jharkhand-jet/answer-key/` | 2 | 800 | 17–23 | 1 (320) |
| `/jpsc/previous-year-papers/2026/` | 1 | 720 | 25–25 | 0 (0) |
| `/jssc/notification/` | 2 | 650 | 24–27 | 0 (0) |
| `/mock-test/maths/` | 3 | 540 | 12–20 | 3 (540) |
| `/jharkhand-jobs/notification/` | 2 | 530 | 16–18 | 2 (530) |
| `/jpsc/notes/` | 3 | 530 | 10–17 | 3 (530) |
| `/jharkhand-judiciary/notification/` | 3 | 510 | 10–12 | 3 (510) |
| `/jpsc-ae/` | 2 | 490 | 24–26 | 0 (0) |
| `/jpsc-other-posts/` | 3 | 490 | 19–22 | 2 (280) |
| `/ssc-chsl/how-to-apply/` | 1 | 480 | 30–30 | 0 (0) |
| `/jpsc-other-posts/vacancy/` | 1 | 480 | 21–21 | 0 (0) |
| `/ssc/how-to-apply/` | 1 | 390 | 26–26 | 0 (0) |
| `/jpsc-cdpo/vacancy/` | 1 | 390 | 17–17 | 1 (390) |
| `/jpsc-forest/notification/` | 1 | 390 | 25–25 | 0 (0) |
| `/jpsc-ae/syllabus/` | 2 | 340 | 17–23 | 1 (170) |
| `/jpsc-ae/vacancy/` | 2 | 340 | 23–25 | 0 (0) |
| `/jpsc-forest/` | 1 | 320 | 20–20 | 1 (320) |
| `/jpsc-departmental/` | 2 | 280 | 20–23 | 1 (110) |
| `/ssc-chsl/mock-test/reasoning/` | 1 | 260 | 7–7 | 1 (260) |
| `/jharkhand-judiciary/` | 1 | 260 | 21–21 | 0 (0) |
| `/jpsc-ae/notification/` | 1 | 260 | 23–23 | 0 (0) |
| `/jpsc-forest/syllabus/` | 1 | 260 | 28–28 | 0 (0) |
| `/jpsc-cdpo/syllabus/` | 1 | 210 | 20–20 | 1 (210) |
| `/ssc-gd/practice/general-awareness/` | 1 | 170 | 18–18 | 1 (170) |
| `/jpsc/previous-year-papers/2024/` | 1 | 170 | 23–23 | 0 (0) |
| `/jssc/vacancy/` | 1 | 170 | 26–26 | 0 (0) |
| `/jpsc-ae/exam-pattern/` | 1 | 110 | 23–23 | 0 (0) |
| `/jpsc/toppers/` | 1 | 110 | 29–29 | 0 (0) |

_Not included: the 25 keywords in `SSC/07_ssc_mixed-intent_check-serp-first.csv` (no page mapped; check the Google SERP first)._

---

## How to change the list

1. Add the page's target keywords to the filtered CSVs (or re-run `_scripts/` after a new Semrush export).
2. Add the path to `KEYWORD_TARGETED_PATHS` in `src/site/seo/keywordGate.ts`.
3. `npm run build && npm run seo:guard`: the page appears in `sitemap-0.xml` if it also passes its quality gate.
