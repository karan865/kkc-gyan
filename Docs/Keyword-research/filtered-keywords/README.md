# Filtered keywords — start here

**What this is:** the Semrush exports in `../all Exported keywords/` (3,100 rows → 2,206 unique keywords), filtered for **our site as it is today**: a brand-new domain (authority ≈ 1), free practice + mock-test platform, SSC CGL + JPSC now, more exams later.

**Result:** 1099 keywords kept, 1082 removed (each with a reason), 25 flagged "check Google first". Every kept keyword is mapped to **a page and a proposed URL**, so each CSV doubles as a build list.

## Folder map

```
filtered-keywords/
├── README.md                      ← this file
├── SSC/
│   ├── SSC_PAGE_PLAN.md           ← page-by-page plan for SSC CGL + SSC-wide pages + future SSC exams
│   ├── 00_ssc_ALL-kept.csv
│   ├── 01_ssc-cgl_practice-mock-pyq.csv
│   ├── 02_ssc-cgl_exam-info.csv
│   ├── 03_ssc-cgl_exam-updates.csv
│   ├── 04_ssc_tools_typing-and-photo.csv
│   ├── 05_ssc-wide_pages.csv
│   ├── 06_ssc_future-exams_gd-chsl-mts-cpo-je-steno.csv
│   ├── 07_ssc_mixed-intent_check-serp-first.csv
│   └── 08_ssc_rejected.csv
├── JPSC/
│   ├── JPSC_PAGE_PLAN.md          ← page-by-page plan for JPSC + other JPSC exams + Jharkhand
│   ├── 00_jpsc_ALL-kept.csv
│   ├── 01_jpsc_practice-pyq.csv
│   ├── 02_jpsc_exam-info.csv
│   ├── 03_jpsc_exam-updates.csv
│   ├── 04_jpsc_other-exams_cdpo-jet-apo-etc_future.csv
│   ├── 05_jharkhand-jobs-and-jssc_future.csv
│   └── 06_jpsc_rejected.csv
└── COMMON/
    ├── COMMON_PAGE_PLAN.md        ← exam-neutral pages (/mock-test/, CBT demo, subject tests)
    └── 01_common_all-exam-pages.csv
```

The overall architecture, the "test platform vs information pages" decision and the feature list are in **`../WEBSITE_ARCHITECTURE_AND_TRAFFIC_PLAN.md`**.

## How the filter worked

1. **Merged + de-duplicated** all CSVs per folder (same keyword in several files → one row).
2. **Removed off-topic and unwinnable keywords:** 10th-board "SSC" (Maharashtra/AP/Telangana/Bangladesh), cricket and other "SSC" meanings, competitor or YouTuber brand names, official-site navigation (`ssc.gov.in`, `jssc.nic.in`…), leak gossip, other states' commissions.
3. **Removed expired years:** e.g. "ssc cgl admit card 2023". Old years were **kept** where they still matter: cut-off history, previous-year papers, and mock tests (someone searching "ssc cgl mock test 2022" still wants a mock today).
4. **Sorted the rest by exam → section → page → URL**, and gave each keyword a priority from Semrush KD:
   - **P1** KD 0–20 → build first
   - **P2** KD 21–29 → next
   - **P3** KD 30+ → build the page, expect rankings later
   - **\*-news** → time-bound updates, Phase 3
5. **Added notes:** content gaps, "wants PDF", "Hindi query", etc.

## Re-running after a new export

The filter is a set of scripts in `_scripts/`. Drop the new Semrush CSVs into `../all Exported keywords/<folder>/`, then:

```
cd _scripts
node merge.mjs "../../all Exported keywords"
node classify.mjs
node plans.mjs ..
```

This regenerates every CSV and page plan. To change a rule (e.g. a new exam or a new "reject" pattern), edit `classify.mjs`. The page descriptions live in `generate.mjs`.

## Headline numbers (both folders)

| Group | Keywords · searches/mo |
|---|---|
| P1 quick wins (not news) | 338 keywords · 11,81,740 searches/mo |
| P2 (not news) | 303 keywords · 14,68,850 searches/mo |
| P3 long-term (not news) | 155 keywords · 37,26,770 searches/mo |
| News / updates | 303 keywords · 40,80,980 searches/mo |
| Practice & mock pages, P1+P2 | 304 keywords · 5,05,490 searches/mo |
| Information pages, P1+P2 | 317 keywords · 20,85,440 searches/mo |
| Tools (typing test + photo resizer) | 20 keywords · 59,660 searches/mo |
| Hindi queries kept | 48 keywords · 2,21,860 searches/mo |

**Caveat on KD:** Semrush KD is low for almost every Indian exam keyword, even "ssc mts" (450,000/mo) shows KD 18. The real top 10 is usually the official site plus Testbook, Adda247, Jagran Josh and PW. Use KD to **rank our options against each other**, and before writing any P1 page, look at the live Google India results. If small or new sites appear in the top 10, go ahead.

## Research next (not in these exports — verify volumes in Semrush before building)

The exports were seeded with SSC/JPSC terms, so some obvious opportunities are missing. Check these seeds next:

- **Jharkhand:** jharkhand gk, jharkhand gk in hindi, jharkhand gk questions, jharkhand gk quiz, jssc cgl syllabus, jssc cgl previous year paper, jssc cgl mock test, jharkhand police syllabus, jpsc mock test, jpsc prelims mock test, jpsc test series, jpsc cdpo previous year paper
- **Topic practice (shared bank):** percentage questions, profit and loss questions, time and work questions, simple interest questions, number series reasoning, coding decoding questions, blood relation questions, idioms and phrases for ssc, one word substitution, synonyms antonyms for ssc, polity mcq, history gk questions in hindi
- **Tools:** hindi typing test, ssc cgl age calculator, ssc cgl marks calculator / rank predictor, ssc gd marks calculator, photo resize 20kb to 50kb, jpsc photo signature size
- **Future exams:** ssc gd mock test in hindi, ssc gd gk questions in hindi, ssc chsl previous year paper pdf, ssc mts mock test, rrb ntpc / group d mock test (if railway exams are planned)
- **Export tip:** add negative keywords `board, maharashtra, 10th, hall ticket, bangla, result` to SSC seeds, and `jac, nic, gov` to Jharkhand seeds.
