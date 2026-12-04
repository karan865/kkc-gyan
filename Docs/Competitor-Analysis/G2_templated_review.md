# G2 Review List — Templated GA & Reasoning Questions

Generated from `public/data/questions/general-awareness.json` and `public/data/questions/reasoning.json` on `2026-12-04`.
**Status:** Pending owner approval — **no templated questions were deleted in Phase 2**.

## Summary

| Frame | Bank file | Total | Suggest KEEP | Suggest REMOVE | Target range |
|---|---|---:|---:|---:|---|
| GA Polity Articles (`Under the Constitution of India, ...`) | `general-awareness.json` | 45 | **15** | 30 | 10–15 |
| Reasoning Ranking (`In a row of students, ...`) | `reasoning.json` | 45 | **10** | 35 | 10–15 |
| Reasoning Series (`Find the missing term in ...`) | `reasoning.json` | 50 | **15** | 35 | 10–15 |
| Reasoning Analogy (`Select the related word/number from ...`) | `reasoning.json` | 43 | **14** | 29 | 10–15 |
| **Total across 4 templated frames** | — | **183** | **54** | **129** | — |

## Other G2 Quality Notes

- **Already fixed in Phase 2 (`data-src/ssc/tier1/quant/`):** Fixed `q_328aaa365a9b` (correct answer was wrongly set to `sqrt(89)/2` with a self-contradictory explanation; corrected to `5√5/2`) and missing fraction parentheses in `geometry.json` / `mensuration.json`. Row logged as `pending` in `Docs/seo-safety/REVIEW_LOG.md`.
- **Still needs manual key verification (owner review):** The 30 `direction_sense` records in `data-src/ssc/tier1/reasoning/direction_sense.json` (`public/data/questions/reasoning.json`) had 4 `sqrt(...)` notations converted to `√...` in Phase 2, but all 30 answer keys have not been manually audited yet (per G2 guidance).
- **Defective / duplicate templated items flagged below:** Look especially at `q_feed33f2ebc6` (wrong key `HJN` vs `HJL`), `q_97d400c07d20` (`Oardiologist` typo), `q_4c68b53bbe52` (`I-1=H?` note), `q_1b6a5c29f28d` (`(wait...)` note), `q_2d97a6c0cf82` (calls 9 prime), and 5 cross-frame analogy duplicates — all marked **REMOVE** below.

---

## Frame 1 — GA Polity Articles (`Under the Constitution of India, ...`)

- **Source file(s):** `data-src/ssc/tier1/general_awareness/polity.json`
- **Selection rationale (15 KEEP / 30 REMOVE):** Keep 15 high-frequency articles spanning Fundamental Rights (Art. 16, 19, 21), DPSP (Art. 40, 51), Executive/President (Art. 61, 72, 123), Parliament/Money Bill (Art. 110), Judiciary (Art. 143), CAG/Services/UPSC (Art. 148, 312, 315), Emergency (Art. 356), and Amendments (Art. 368). Remove 30 overlapping article templates.

| Action | ID | Topic | Diff | First 80 chars | Notes |
|---|---|---|---|---|---|
| **KEEP** | `q_0fe3e0be6203` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Definition of Money |  |
| **KEEP** | `q_16c5e4f93be5` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Power of Parliament |  |
| **KEEP** | `q_176000455a2d` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Equality of opportu |  |
| **KEEP** | `q_37be119ac42d` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Power of President  |  |
| **KEEP** | `q_39817e1db3bb` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Public Service Comm |  |
| **KEEP** | `q_404666b3967e` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Promotion of intern |  |
| **KEEP** | `q_4bee5d0651b8` | `polity` | Easy | Under the Constitution of India, which Article provides for 'All-India Services  |  |
| **KEEP** | `q_84af9eddf8a0` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Protection of life  |  |
| **KEEP** | `q_938ad18ea7a8` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Protection of six f |  |
| **KEEP** | `q_94717db7a2ee` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Power of President  |  |
| **KEEP** | `q_c9e23726c1d2` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Power of President  |  |
| **KEEP** | `q_dae6a1921691` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Provisions in case  |  |
| **KEEP** | `q_ed0d8e14248b` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Organization of Vil |  |
| **KEEP** | `q_fc36fc3d7a99` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Comptroller and Aud |  |
| **KEEP** | `q_fcd2319a2641` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Procedure for impea |  |
| REMOVE | `q_0c1e091e45d6` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Organization of agr |  |
| REMOVE | `q_229065fffc4f` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Advocate-General fo |  |
| REMOVE | `q_2436d328ea28` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Temporary provision |  |
| REMOVE | `q_26d73cd3c22d` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Consolidated Fund o |  |
| REMOVE | `q_27d0d9a491bd` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Right of minorities |  |
| REMOVE | `q_2ee6c0e90d56` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Elections to the Ho |  |
| REMOVE | `q_3a79dc16c7b1` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Council of Minister |  |
| REMOVE | `q_45815d5cf1d4` | `polity` | Easy | Under the Constitution of India, which Article provides for 'The President of In |  |
| REMOVE | `q_4a6d4db9155f` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Official language o |  |
| REMOVE | `q_4bd672dcbf73` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Certain principles  |  |
| REMOVE | `q_4d43f7f62ac0` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Prohibition of disc |  |
| REMOVE | `q_51e09061f9f1` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Contingency Fund of |  |
| REMOVE | `q_5e6cf5aab05f` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Suits and proceedin |  |
| REMOVE | `q_65cae51dd873` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Prohibition of empl |  |
| REMOVE | `q_68acc4b391bd` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Establishment and c |  |
| REMOVE | `q_6e45669c2add` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Prohibition of traf |  |
| REMOVE | `q_77b89d0d1e08` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Freedom of conscien |  |
| REMOVE | `q_7e8018c456f6` | `polity` | Easy | Under the Constitution of India, which Article provides for 'High Courts for Sta |  |
| REMOVE | `q_89fb7708eed2` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Protection of inter |  |
| REMOVE | `q_8af3b03b8771` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Election of Preside |  |
| REMOVE | `q_92503c5c5d2a` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Election of Vice-Pr |  |
| REMOVE | `q_9fda2596be90` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Prime Minister appo |  |
| REMOVE | `q_a017ed13a320` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Council of Minister |  |
| REMOVE | `q_aa00c9ab87e6` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Special provisions  |  |
| REMOVE | `q_b4e14bbd053d` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Assent to Bills pas |  |
| REMOVE | `q_c3a3a52b867d` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Governors of States |  |
| REMOVE | `q_c4e633e228c2` | `polity` | Easy | Under the Constitution of India, which Article provides for 'The Vice-President  |  |
| REMOVE | `q_cb851ee0e193` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Power of Governor t |  |
| REMOVE | `q_d416fc9554d3` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Panchayats and Muni |  |
| REMOVE | `q_f4b5461a522d` | `polity` | Easy | Under the Constitution of India, which Article provides for 'Powers, privileges, |  |

---

## Frame 2 — Reasoning Ranking (`In a row of students, ...`)

- **Source file(s):** `data-src/ssc/tier1/reasoning/ranking.json`
- **Selection rationale (10 KEEP / 35 REMOVE):** Keep 10 with distinct ordinals (`st`, `nd`, `rd`, `th`) and non-duplicate row totals (26, 29, 31, 33, 34, 35, 36, 41, 43, 46). All 45 items use identical phrasing (`Ravi`, `L + R - 1`), so keeping 10 preserves ranking coverage while removing 35 pure number swaps.

| Action | ID | Topic | Diff | First 80 chars | Notes |
|---|---|---|---|---|---|
| **KEEP** | `q_0d92eadd0ee5` | `ranking` | Easy | In a row of students, Ravi is 13th from the left end and 21st from the right end |  |
| **KEEP** | `q_1559dcf82b98` | `ranking` | Easy | In a row of students, Ravi is 11th from the left end and 19th from the right end |  |
| **KEEP** | `q_35f7717d3e5e` | `ranking` | Easy | In a row of students, Ravi is 12th from the left end and 20th from the right end |  |
| **KEEP** | `q_9b2756c2c4a0` | `ranking` | Easy | In a row of students, Ravi is 23rd from the left end and 19th from the right end |  |
| **KEEP** | `q_aa5fac09917a` | `ranking` | Easy | In a row of students, Ravi is 15th from the left end and 20th from the right end |  |
| **KEEP** | `q_ba81e5385568` | `ranking` | Easy | In a row of students, Ravi is 19th from the left end and 18th from the right end |  |
| **KEEP** | `q_c1f5a313b354` | `ranking` | Easy | In a row of students, Ravi is 24th from the left end and 20th from the right end |  |
| **KEEP** | `q_d77253f0ac5b` | `ranking` | Easy | In a row of students, Ravi is 11th from the left end and 16th from the right end |  |
| **KEEP** | `q_e3496306a812` | `ranking` | Easy | In a row of students, Ravi is 21st from the left end and 26th from the right end |  |
| **KEEP** | `q_e7c57b5d4c3a` | `ranking` | Easy | In a row of students, Ravi is 14th from the left end and 22nd from the right end |  |
| REMOVE | `q_05d3972148ff` | `ranking` | Easy | In a row of students, Ravi is 14th from the left end and 25th from the right end |  |
| REMOVE | `q_065bca706965` | `ranking` | Easy | In a row of students, Ravi is 18th from the left end and 17th from the right end |  |
| REMOVE | `q_0d2c74af4031` | `ranking` | Easy | In a row of students, Ravi is 12th from the left end and 23rd from the right end |  |
| REMOVE | `q_0f59eb95b8c7` | `ranking` | Easy | In a row of students, Ravi is 20th from the left end and 25th from the right end |  |
| REMOVE | `q_12ff9f88c829` | `ranking` | Easy | In a row of students, Ravi is 20th from the left end and 16th from the right end |  |
| REMOVE | `q_2f93af05eeaa` | `ranking` | Easy | In a row of students, Ravi is 17th from the left end and 16th from the right end |  |
| REMOVE | `q_49078ba8ab09` | `ranking` | Easy | In a row of students, Ravi is 16th from the left end and 15th from the right end |  |
| REMOVE | `q_4ac82a4a2d23` | `ranking` | Easy | In a row of students, Ravi is 16th from the left end and 24th from the right end |  |
| REMOVE | `q_4b5168dedfae` | `ranking` | Easy | In a row of students, Ravi is 15th from the left end and 23rd from the right end |  |
| REMOVE | `q_4e8c72762723` | `ranking` | Easy | In a row of students, Ravi is 19th from the left end and 24th from the right end |  |
| REMOVE | `q_4f65373dfb35` | `ranking` | Easy | In a row of students, Ravi is 18th from the left end and 26th from the right end |  |
| REMOVE | `q_4f9b25d0832e` | `ranking` | Easy | In a row of students, Ravi is 24th from the left end and 17th from the right end |  |
| REMOVE | `q_566fbb2b1a7c` | `ranking` | Easy | In a row of students, Ravi is 13th from the left end and 24th from the right end |  |
| REMOVE | `q_594c9631a124` | `ranking` | Easy | In a row of students, Ravi is 21st from the left end and 20th from the right end |  |
| REMOVE | `q_67abec39b56f` | `ranking` | Easy | In a row of students, Ravi is 19th from the left end and 15th from the right end |  |
| REMOVE | `q_855950728f7e` | `ranking` | Easy | In a row of students, Ravi is 10th from the left end and 24th from the right end |  |
| REMOVE | `q_8ba8a81dc088` | `ranking` | Easy | In a row of students, Ravi is 24th from the left end and 23rd from the right end |  |
| REMOVE | `q_92aa2cf53e85` | `ranking` | Easy | In a row of students, Ravi is 10th from the left end and 21st from the right end |  |
| REMOVE | `q_9aa623edc915` | `ranking` | Easy | In a row of students, Ravi is 22nd from the left end and 15th from the right end |  |
| REMOVE | `q_a40ca8a0de57` | `ranking` | Easy | In a row of students, Ravi is 23rd from the left end and 16th from the right end |  |
| REMOVE | `q_a7d93038785f` | `ranking` | Easy | In a row of students, Ravi is 15th from the left end and 26th from the right end |  |
| REMOVE | `q_aa51ca273229` | `ranking` | Easy | In a row of students, Ravi is 16th from the left end and 21st from the right end |  |
| REMOVE | `q_ade9ecc16d44` | `ranking` | Easy | In a row of students, Ravi is 22nd from the left end and 18th from the right end |  |
| REMOVE | `q_b5e2b5571022` | `ranking` | Easy | In a row of students, Ravi is 14th from the left end and 19th from the right end |  |
| REMOVE | `q_be12a7c30497` | `ranking` | Easy | In a row of students, Ravi is 17th from the left end and 22nd from the right end |  |
| REMOVE | `q_d1db2ea98e98` | `ranking` | Easy | In a row of students, Ravi is 20th from the left end and 19th from the right end |  |
| REMOVE | `q_d55cfbcda68e` | `ranking` | Easy | In a row of students, Ravi is 10th from the left end and 18th from the right end |  |
| REMOVE | `q_e3e834a648d4` | `ranking` | Easy | In a row of students, Ravi is 12th from the left end and 17th from the right end |  |
| REMOVE | `q_e871ce726f47` | `ranking` | Easy | In a row of students, Ravi is 21st from the left end and 17th from the right end |  |
| REMOVE | `q_e8ad1f65b0dc` | `ranking` | Easy | In a row of students, Ravi is 23rd from the left end and 22nd from the right end |  |
| REMOVE | `q_eaf5880044d8` | `ranking` | Easy | In a row of students, Ravi is 18th from the left end and 23rd from the right end |  |
| REMOVE | `q_eb55c012f10e` | `ranking` | Easy | In a row of students, Ravi is 13th from the left end and 18th from the right end |  |
| REMOVE | `q_eb9589db0a8b` | `ranking` | Easy | In a row of students, Ravi is 17th from the left end and 25th from the right end |  |
| REMOVE | `q_ebe0bd129b70` | `ranking` | Easy | In a row of students, Ravi is 22nd from the left end and 21st from the right end |  |
| REMOVE | `q_fd805c676e88` | `ranking` | Easy | In a row of students, Ravi is 11th from the left end and 22nd from the right end |  |

---

## Frame 3 — Reasoning Series (`Find the missing term in ...`)

- **Source file(s):** `data-src/ssc/tier1/reasoning/series.json`
- **Selection rationale (15 KEEP / 35 REMOVE):** Keep 15 spanning Easy/Medium/Hard and distinct pattern families (`*2+n`, `*n+n`, `n³-n`, `n³+n²`, prime squares, Fibonacci, `/2 +2` alternating, interleaved, alphanumeric, triad shifts, letter-group skip, word trimming). Excludes defective explanations in `q_1b6a5c29f28d` (`"(wait, 2³-2²=4)"`) and `q_2d97a6c0cf82` (mislabels 9 as "prime/odd").

| Action | ID | Topic | Diff | First 80 chars | Notes |
|---|---|---|---|---|---|
| **KEEP** | `q_02338dd66ed8` | `series` | Medium | Find the missing term in the series: 13, 27, 56, 115, ? |  |
| **KEEP** | `q_17d9e47dc144` | `series` | Medium | Find the missing term in the series: 2B, 4C, 8E, 14H, ? |  |
| **KEEP** | `q_1ff9377290bf` | `series` | Easy | Find the missing term in the series: FAG, GAF, HAI, IAH, ? |  |
| **KEEP** | `q_21f4700c5caf` | `series` | Easy | Find the missing term in the series: 7, 9, 13, 21, 37, ? |  |
| **KEEP** | `q_339661c7d62c` | `series` | Medium | Find the missing term in the series: WFB, TGD, QHG, ? |  |
| **KEEP** | `q_43ec1d68058c` | `series` | Medium | Find the missing term in the series: 3, 4, 10, 33, 136, ? |  |
| **KEEP** | `q_46b46ddfe6e4` | `series` | Hard | Find the missing term in the series: PERPENDICULAR, ERPENDICULA, RPENDICUL, ? |  |
| **KEEP** | `q_599adbc7c3ab` | `series` | Medium | Find the missing term in the series: 0, 6, 24, 60, 120, 210, ? |  |
| **KEEP** | `q_618cc18325bf` | `series` | Medium | Find the missing term in the series: AB, DEF, HIJK, ?, STUVWX |  |
| **KEEP** | `q_746f2bc40d34` | `series` | Medium | Find the missing term in the series: 4, 9, 25, 49, 121, 169, ? |  |
| **KEEP** | `q_7c6003da2ef4` | `series` | Medium | Find the missing term in the series: PMT, OOS, NQR, MSQ, ? |  |
| **KEEP** | `q_8e8d0a1e8e32` | `series` | Easy | Find the missing term in the series: 1, 1, 2, 3, 5, 8, 13, ? |  |
| **KEEP** | `q_903813498c69` | `series` | Hard | Find the missing term in the series: 2, 12, 36, 80, 150, ? |  |
| **KEEP** | `q_b869de4a371a` | `series` | Medium | Find the missing term in the series: 100, 50, 52, 26, 28, ? |  |
| **KEEP** | `q_d90c3683cc69` | `series` | Easy | Find the missing term in the series: 7, 10, 8, 11, 9, 12, ? |  |
| REMOVE | `q_073ceaec3687` | `series` | Medium | Find the missing term in the series: 12, 21, 23, 32, 34, ? |  |
| REMOVE | `q_0e9a4497a4b5` | `series` | Easy | Find the missing term in the series: C-3, E-5, G-7, I-9, ? |  |
| REMOVE | `q_1b6a5c29f28d` | `series` | Hard | Find the missing term in the series: 4, 18, 48, 100, 180, ? | Defective explanation contains `"(wait, 2³-2²=4)"` |
| REMOVE | `q_1ff9489c208c` | `series` | Medium | Find the missing term in the series: 5, 16, 51, 158, ? |  |
| REMOVE | `q_20d9c9aecb37` | `series` | Medium | Find the missing term in the series: 5, 11, 24, 51, 106, ? |  |
| REMOVE | `q_2b8b266c2ab9` | `series` | Easy | Find the missing term in the series: 2, 5, 10, 17, 26, ? |  |
| REMOVE | `q_2d97a6c0cf82` | `series` | Easy | Find the missing term in the series: 4, 7, 12, 19, 28, ? | Explanation mislabels odd differences (`+3..+11`) as `"prime/odd"` |
| REMOVE | `q_2fea888de8ed` | `series` | Easy | Find the missing term in the series: 1, 8, 27, 64, 125, ? |  |
| REMOVE | `q_31d1c14bae9f` | `series` | Easy | Find the missing term in the series: 2, 6, 12, 20, 30, 42, ? |  |
| REMOVE | `q_3ac415297b55` | `series` | Easy | Find the missing term in the series: AZ, BY, CX, DW, ? |  |
| REMOVE | `q_4f6014a4f401` | `series` | Easy | Find the missing term in the series: 6, 11, 21, 36, 56, ? |  |
| REMOVE | `q_5916cf458812` | `series` | Medium | Find the missing term in the series: B2CD, ____, BCD4, B5CD, BC6D |  |
| REMOVE | `q_5f123b391122` | `series` | Medium | Find the missing term in the series: 2, 3, 7, 16, 32, ? |  |
| REMOVE | `q_663b8c64435f` | `series` | Medium | Find the missing term in the series: ELFA, GLHA, ILJA, _____, MLNA |  |
| REMOVE | `q_67a2260208d3` | `series` | Easy | Find the missing term in the series: 1, 2, 6, 24, 120, ? |  |
| REMOVE | `q_762f8a88c24d` | `series` | Medium | Find the missing term in the series: 8, 15, 28, 53, ? |  |
| REMOVE | `q_8523b60628a4` | `series` | Easy | Find the missing term in the series: 17, 19, 23, 29, 31, ? |  |
| REMOVE | `q_8acab085082d` | `series` | Medium | Find the missing term in the series: B, E, I, N, T, ? |  |
| REMOVE | `q_944a94da8c10` | `series` | Medium | Find the missing term in the series: DF, GJ, KM, NQ, RT, ? |  |
| REMOVE | `q_97afa87a4e81` | `series` | Medium | Find the missing term in the series: 2, 10, 30, 68, 130, ? |  |
| REMOVE | `q_a25949892126` | `series` | Easy | Find the missing term in the series: 3, 8, 15, 24, 35, ? |  |
| REMOVE | `q_a46174337126` | `series` | Medium | Find the missing term in the series: 3F, 6G, 11I, 18L, ? |  |
| REMOVE | `q_a8558af1add7` | `series` | Easy | Find the missing term in the series: 11, 13, 17, 19, 23, 25, ? |  |
| REMOVE | `q_ac938be114b0` | `series` | Easy | Find the missing term in the series: JAK, KBL, LCM, MDN, ? |  |
| REMOVE | `q_b6a53995661e` | `series` | Easy | Find the missing term in the series: Z, X, V, T, R, ? |  |
| REMOVE | `q_bd1562b59f95` | `series` | Easy | Find the missing term in the series: KPA, LQB, MRC, NSD, ? |  |
| REMOVE | `q_bdc418aa3255` | `series` | Easy | Find the missing term in the series: 2, 3, 5, 7, 11, 13, ? |  |
| REMOVE | `q_c2a0d6457c56` | `series` | Easy | Find the missing term in the series: 3, 7, 15, 31, 63, ? |  |
| REMOVE | `q_cac2f5ec498f` | `series` | Medium | Find the missing term in the series: 120, 99, 80, 63, 48, ? |  |
| REMOVE | `q_cd6527391908` | `series` | Easy | Find the missing term in the series: A, C, F, J, O, ? |  |
| REMOVE | `q_d5c5245e9eb0` | `series` | Easy | Find the missing term in the series: 10, 18, 28, 40, 54, 70, ? |  |
| REMOVE | `q_da7e216385b6` | `series` | Easy | Find the missing term in the series: cx, fu, ir, ? |  |
| REMOVE | `q_dd8dc63529c3` | `series` | Easy | Find the missing term in the series: 2, 4, 12, 48, 240, ? |  |
| REMOVE | `q_de9d58a8ed84` | `series` | Easy | Find the missing term in the series: QPO, NML, KJI, _____, EDC |  |
| REMOVE | `q_f855f20e1651` | `series` | Medium | Find the missing term in the series: 6, 13, 28, 59, ? |  |

---

## Frame 4 — Reasoning Analogy (`Select the related word/number from ...`)

- **Source file(s):** `data-src/ssc/tier1/reasoning/analogy.json`
- **Selection rationale (14 KEEP / 29 REMOVE):** Keep 14 varied analogy types (letter shift, opposite pairs, `n³:(n+1)⁴`, `n³+n`, `n(n+1)`, `(n/2)+2`, currency, instrument, unit, element symbol, `-ology`, animal/young, sensory, geography). Removes 3 defective items and 5 duplicates of the non-templated sibling analogy questions listed in the appendix.

| Action | ID | Topic | Diff | First 80 chars | Notes |
|---|---|---|---|---|---|
| **KEEP** | `q_069d76ac9c7e` | `analogy` | Easy | Select the related word/number from the given alternatives: AFKP : BGLQ :: CHMR  |  |
| **KEEP** | `q_15c57046f415` | `analogy` | Hard | Select the related word/number from the given alternatives: 8 : 81 :: 64 : ? |  |
| **KEEP** | `q_1b4ea9f6e141` | `analogy` | Easy | Select the related word/number from the given alternatives: Rupee : India :: Yen |  |
| **KEEP** | `q_2bf5543ee676` | `analogy` | Medium | Select the related word/number from the given alternatives: Barometer : Atmosphe |  |
| **KEEP** | `q_43ad3e67e4b9` | `analogy` | Medium | Select the related word/number from the given alternatives: 3 : 30 :: 4 : ? |  |
| **KEEP** | `q_53c97deb3112` | `analogy` | Easy | Select the related word/number from the given alternatives: Lion : Cub :: Cat :  |  |
| **KEEP** | `q_54009ce5a604` | `analogy` | Easy | Select the related word/number from the given alternatives: 7 : 56 :: 9 : ? |  |
| **KEEP** | `q_76298ef7eaec` | `analogy` | Easy | Select the related word/number from the given alternatives: AZ : BY :: CX : ? |  |
| **KEEP** | `q_8a5083fafbfc` | `analogy` | Easy | Select the related word/number from the given alternatives: Sound : Decibel :: E |  |
| **KEEP** | `q_a5d9f0aabb73` | `analogy` | Easy | Select the related word/number from the given alternatives: Barium : Ba :: Potas |  |
| **KEEP** | `q_dc0811e624f1` | `analogy` | Medium | Select the related word/number from the given alternatives: Palaeontology : Foss |  |
| **KEEP** | `q_e2049d5109a9` | `analogy` | Medium | Select the related word/number from the given alternatives: 14 : 9 :: 26 : ? |  |
| **KEEP** | `q_e36e5839ba3c` | `analogy` | Easy | Select the related word/number from the given alternatives: HEARING : DEAF :: SI |  |
| **KEEP** | `q_f71c30e737bb` | `analogy` | Easy | Select the related word/number from the given alternatives: OASIS : DESERT :: IS |  |
| REMOVE | `q_0dcb30c67e2e` | `analogy` | Medium | Select the related word/number from the given alternatives: 25 : 37 :: 49 : ? | Duplicate of sibling `q_23727d0c4420` (`25 : 37 :: 49 : ?`) |
| REMOVE | `q_10d9dae8ade6` | `analogy` | Easy | Select the related word/number from the given alternatives: Telescope : Distant  |  |
| REMOVE | `q_1b45d291edc7` | `analogy` | Medium | Select the related word/number from the given alternatives: 8 : 28 :: 27 : ? | Duplicate of sibling `q_9941bc9bcade` (`8 : 28 :: 27 : ?`) |
| REMOVE | `q_28135bd8d58b` | `analogy` | Easy | Select the related word/number from the given alternatives: Doctor : Hospital :: |  |
| REMOVE | `q_33ad9e80f704` | `analogy` | Easy | Select the related word/number from the given alternatives: 12 : 144 :: 15 : ? | Duplicate of sibling `q_286ce2667968` (`12 : 144 :: 15 : ?`) |
| REMOVE | `q_3f5742609b67` | `analogy` | Easy | Select the related word/number from the given alternatives: Horse : Stable :: Be |  |
| REMOVE | `q_4c68b53bbe52` | `analogy` | Medium | Select the related word/number from the given alternatives: NUMERICAL : LMBDQHBZ | Defective AI-trace explanation (`I-1=H? Standard...`) |
| REMOVE | `q_56698ad5b309` | `analogy` | Easy | Select the related word/number from the given alternatives: Clock : Time :: Ther |  |
| REMOVE | `q_57994edded8b` | `analogy` | Easy | Select the related word/number from the given alternatives: DRIVE : ESIWF :: SMI |  |
| REMOVE | `q_5d3caae8640a` | `analogy` | Easy | Select the related word/number from the given alternatives: Pen : Write :: Knife | Duplicate of sibling `q_5b93bad483d7` (`Pen : Write :: Knife : ?`) |
| REMOVE | `q_741ac1ed6ead` | `analogy` | Easy | Select the related word/number from the given alternatives: Fish : Scales :: Bea |  |
| REMOVE | `q_7486120e07c7` | `analogy` | Easy | Select the related word/number from the given alternatives: Cricket : Pitch :: B |  |
| REMOVE | `q_97d400c07d20` | `analogy` | Easy | Select the related word/number from the given alternatives: Oardiologist : Heart | Typo in stem: `Oardiologist` instead of `Cardiologist` |
| REMOVE | `q_a44887198bbe` | `analogy` | Easy | Select the related word/number from the given alternatives: MAN : NAM :: STAR :  |  |
| REMOVE | `q_a5c325af8708` | `analogy` | Easy | Select the related word/number from the given alternatives: 2 : 8 :: 3 : ? |  |
| REMOVE | `q_a74b658c97ba` | `analogy` | Easy | Select the related word/number from the given alternatives: 4 : 64 :: 6 : ? |  |
| REMOVE | `q_aa75bcefe731` | `analogy` | Easy | Select the related word/number from the given alternatives: India : New Delhi :: |  |
| REMOVE | `q_bb2b7e35385f` | `analogy` | Easy | Select the related word/number from the given alternatives: 6 : 35 :: 9 : ? |  |
| REMOVE | `q_bd2aaa12e51e` | `analogy` | Easy | Select the related word/number from the given alternatives: RIVER : FLOW :: STAG |  |
| REMOVE | `q_bdef66b2995e` | `analogy` | Medium | Select the related word/number from the given alternatives: CAT : DDY :: BIG : ? |  |
| REMOVE | `q_d783f6086c9a` | `analogy` | Easy | Select the related word/number from the given alternatives: GLOVE : HAND :: SHOE |  |
| REMOVE | `q_deb768a386f3` | `analogy` | Easy | Select the related word/number from the given alternatives: Dog : Rabies :: Mosq |  |
| REMOVE | `q_df0cb2cb0813` | `analogy` | Easy | Select the related word/number from the given alternatives: Moon : Satellite ::  |  |
| REMOVE | `q_ec6365ee7ddb` | `analogy` | Easy | Select the related word/number from the given alternatives: Book : Author :: Sta | Duplicate of sibling `q_bd6e22082e7e` (`Book : Author :: Statue : ?`) |
| REMOVE | `q_f682dc858894` | `analogy` | Easy | Select the related word/number from the given alternatives: 5 : 25 :: 7 : ? |  |
| REMOVE | `q_fa185ff00727` | `analogy` | Medium | Select the related word/number from the given alternatives: Ornithology : Birds  |  |
| REMOVE | `q_fc3c648d7f92` | `analogy` | Easy | Select the related word/number from the given alternatives: Cobbler : Leather :: |  |
| REMOVE | `q_fe6968b5b7d5` | `analogy` | Easy | Select the related word/number from the given alternatives: 11 : 121 :: 13 : ? |  |
| REMOVE | `q_feed33f2ebc6` | `analogy` | Easy | Select the related word/number from the given alternatives: ACE : GIK :: BDF : ? | BUG: `correctAnswer` gives `HJN`, explanation derives `HJL` |

---

## Appendix — Sibling Non-Templated Analogy Questions (19)

These 19 analogy items in `reasoning.json` share similar stems (`"Select the related number/word/letter/pair..."`) and were checked against Frame 4 so Frame 4 does not retain duplicates:

| ID | Topic | Diff | First 80 chars |
|---|---|---|---|
| `q_1e817709a22b` | `analogy` | Easy | Select the related number: 7 : 49 :: 9 : ? |
| `q_23727d0c4420` | `analogy` | Medium | Select the related number: 25 : 37 :: 49 : ? |
| `q_2848b0da12d8` | `analogy` | Easy | Select the related word from the given alternatives: Ophthalmologist : Eye :: De |
| `q_286ce2667968` | `analogy` | Easy | Select the related number from the given alternatives: 12 : 144 :: 15 : ? |
| `q_43e9e9e15f35` | `analogy` | Hard | Select the related number from the alternatives: 68 : 130 :: 222 : ? |
| `q_4ef1176b82f5` | `analogy` | Medium | Select the related letters: ACEG : BDFH :: MOQS : ? |
| `q_5b93bad483d7` | `analogy` | Easy | Select the related pair: Pen : Write :: Knife : ? |
| `q_7707f9deb9dd` | `analogy` | Easy | Select the related word: Needle : Clock :: Wheel : ? |
| `q_850b912edaab` | `analogy` | Hard | Select the related number: 17 : 290 :: 11 : ? |
| `q_9941bc9bcade` | `analogy` | Medium | Select the related number from the alternatives: 8 : 28 :: 27 : ? |
| `q_a9c49f7208a9` | `analogy` | Easy | Select the related number: 5 : 125 :: 6 : ? |
| `q_aa75f169b81d` | `analogy` | Medium | Select the related number: 7 : 350 :: 8 : ? |
| `q_ad9b7c484dc9` | `analogy` | Easy | Select the related word from the given alternatives: Thermometer : Temperature : |
| `q_bd6e22082e7e` | `analogy` | Easy | Select the related word: Book : Author :: Statue : ? |
| `q_c21fb92b2e50` | `analogy` | Medium | Select the related letter cluster: MASTER : OCUVGT :: DOCTOR : ? |
| `q_c53f769d5f74` | `analogy` | Easy | Select the related letter cluster: CAT : DDW :: BIG : ? |
| `q_c67bbdd8e1a5` | `analogy` | Medium | Select the related word: Paleontology : Fossils :: Ornithology : ? |
| `q_dde23b238cdd` | `analogy` | Easy | Select the related pair: Pencil : Lead :: Pen : ? |
| `q_fc12cfbd6388` | `analogy` | Easy | Select the related number from the given alternatives: 12 : 144 :: 14 : ? |
