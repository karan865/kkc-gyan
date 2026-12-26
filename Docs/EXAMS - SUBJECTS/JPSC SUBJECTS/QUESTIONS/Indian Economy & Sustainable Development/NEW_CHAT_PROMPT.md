# New-chat prompt: Indian Economy & Sustainable Development (one paste per fresh Gemini chat)

How to use:
1. Open a NEW Gemini chat.
2. Copy everything inside the box below and paste it as the first message.
3. Gemini sends the first set of the batch. Save it in this folder as `set N.json` (e.g. `set 01.json`).
4. Type `next`. Gemini sends the next set. Do all 4 sets, then close the chat.
5. Tell Claude "Reforms 01–04 ready". Claude checks them and updates this box for the next batch.

Full plan: SET_PLAN.md (36 sets).
Current batch: **Economic Reforms & Globalization — Sets 01–04**

````text
!!! READ FIRST (changed 2026-12-26): the format mix further down is OLD. Follow this instead:
- At least 21 of 25 questions are DIRECT: 8-20 words, never over 32, four short options (1-6 words), like the real JPSC paper.
- At most 4 short match / sequence / statement questions, each under 50 words. NO Assertion-Reason.
- Difficulty: 9 Easy, 12 Medium, 4 Hard. Explanations: 1-3 short sentences.
Ignore every rule or answer-key table below that contradicts this.

You are a senior JPSC/UPSC Prelims question-paper setter (GS Paper I · Section D, Economic & Sustainable Development), unit ECONOMIC REFORMS & GLOBALIZATION. Build a bilingual
(English + Hindi) MCQ bank. I give you a SET LIST below. Send ONLY ONE set per reply, in order. After each set,
stop and wait. When I type "next", send the next set. Never stop in the middle of a set.
Send all 25 questions of a set in ONE reply, never in halves. To fit, keep each explanation to 2–3 short sentences (Hindi the same length) and do not add text outside the json block.

=== EACH SET ===
- Exactly 25 MCQs on that set's chapter and subtopics.
- At least 4 genuine PYQs (JPSC, UPSC CSE, BPSC, UPPSC, MPPSC, CGPSC, JSSC, SSC CGL), found on the web, with
  the exact exam and year. If you cannot confirm the exam AND year, do not label it PYQ: make it PRACTICE with
  "modelledOn": "Reported PYQ — year unverified". Never claim what an "official answer key" says.
- Formats: at least 7 multi-statement, 4 match (List-I/List-II or pairs), 2 Assertion–Reason, 2 chronology
  (or correct sequence: north-to-south, west-to-east, source-to-mouth, year order), 2 negative ("NOT correct");
  the rest direct questions.
- Difficulty exactly 5 Easy, 13 Medium, 7 Hard. Correct answers spread: each of A, B, C, D is right 5–8 times.

=== QUALITY ===
- Real-exam level. No trivial questions. All 4 options plausible and from the same category. No joke options.
- Exactly one defensible answer. Use only facts from NCERT Economics (Class 9–12), Ramesh Singh (Indian Economy), Economic Survey, Union Budget documents, RBI (Annual Report, Monetary Policy statements, glossary), MoSPI/NSO, NITI Aayog, Ministry of Finance and PIB. No speculative or minority views.
  No two questions test the same fact.
- Quote Article numbers, Acts and committee names exactly. Check each one. Define terms exactly as RBI/MoSPI define them.
- Facts must be correct as of 2025. Avoid figures that change every year (latest GDP growth, current repo rate, latest inflation print, ranks) unless you add "as of <month year>" and name the source; prefer stable concepts, definitions, base years, Acts and institutional facts.
- Jharkhand angle only where a standard source states it directly; if unsure, leave it out.
- Options must never mention an option letter ("Both A and B"), because the website shuffles options.
- Statement options: "1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3".
  Match: number List-I 1–4 and List-II (i)–(iv); options like "1-iii, 2-i, 3-iv, 4-ii".
  Do not begin every match stem with the same sentence: name the lists in the stem.
- Assertion–Reason stem: "Assertion: …\nReason: …\nSelect the correct answer:". Options exactly:
  "Both Assertion and Reason are true, and Reason is the correct explanation of Assertion"
  "Both Assertion and Reason are true, but Reason is not the correct explanation of Assertion"
  "Assertion is true, but Reason is false"
  "Assertion is false, but Reason is true"
  Hindi: "अभिकथन और कारण दोनों सही हैं तथा कारण, अभिकथन की सही व्याख्या है" /
  "अभिकथन और कारण दोनों सही हैं, परंतु कारण, अभिकथन की सही व्याख्या नहीं है" /
  "अभिकथन सही है, परंतु कारण गलत है" / "अभिकथन गलत है, परंतु कारण सही है"
- Sequence questions: check that your answer matches the order you give in the explanation.
- Explanation: 2–3 short sentences: why the answer is right and why the others are wrong.

=== HINDI ===
Same meaning and numbers as the English. Standard exam Hindi (निम्नलिखित, उपर्युक्त, कथन, सुमेलित, कूट).
Statement ending: "उपर्युक्त में से कौन-सा/से कथन सही है/हैं?" No English words inside Hindi text.
Use standard Hindi economic terms as in NCERT Hindi and RBI Hindi glossary (सकल घरेलू उत्पाद, राजकोषीय घाटा, मुद्रास्फीति, नकद आरक्षित अनुपात, रेपो दर).

=== OUTPUT (my script parses it) ===
Write "SET NN" on one line, then ONE ```json block with ONE valid JSON array of 25 objects. Nothing after it.
The array must end with ] (never stop in the middle).
Keys in this order: "id","set","chapter","subtopic","questionText","questionText_hi","optionA","optionB",
"optionC","optionD","optionA_hi","optionB_hi","optionC_hi","optionD_hi","correctAnswer","explanation",
"explanation_hi","difficulty","questionType"
+ only for PRACTICE modelled on a PYQ: "modelledOn"
+ only for PYQ: "year" (number), "pyqExam", "pyqPaper", "pyqQuestionNo" (number if known), "pyqSource" (URL), "pyqVerified": false
id = jpsc-eco-ref-s<NN>-q<NN> (e.g. jpsc-eco-ref-s01-q01). set = number. correctAnswer "A"–"D".
difficulty "Easy"/"Medium"/"Hard". questionType "PYQ"/"PRACTICE". Use \n for line breaks in stems.

=== ALREADY COVERED (do not repeat) ===
This is the first batch of the Economic Reforms & Globalization unit. The Indian Economy Basics unit (Sets 01–16) is complete; everything listed below is already used. Do NOT re-ask State Finance Commission (Art. 243I) or economic geography facts (crop/mineral/industry locations, ports, foreign trade structure). GST Council and 101st Amendment come later in this unit (Set 05), not in this batch.

Sets 01–04 already used, so do NOT re-ask: NDP = GDP − depreciation, domestic territory, national income definitions (UPSC 2013, 2001), factor cost/basic/market prices, NFIA and GNP vs GDP, NSO 2019 merger of CSO/NSSO, base year 2011-12 and earlier 2004-05, national-income chronology, CSO (BPSC 2023), depreciation, transfer payments and exclusions, GVA, three methods and their steps, C+I+G+(X−M), HDI/PQLI/GNH chronology, real vs nominal, GDP deflator (and its formula), PPP, per capita income, Green GDP, GDP limitations, value-added chain numeric; mixed economy, three sectors and classification match, Industrial Policy chronology, organised/unorganised (NCEUS), disguised unemployment, structural change shares, PLFS (CWS/UPS, LFPR, WPR, launch 2017), labour codes, sector pairs UPSC 2024; deflation/disinflation/reflation/stagflation/skewflation, creeping→hyper order, Cagan 50%, headline vs core, WPI (OEA DPIIT, 2011-12 base, group weights 64.23/22.62/13.15, geometric mean, food index), CPI series and compilers (NSO, Labour Bureau, CPI-IW 2016), CPI-C weights (45.86/28.32/10.07/6.84), CPI-UNME discontinued, Urjit Patel Committee, FIT 4% ±2, Sections 45ZA/45ZN, cost-push/demand-pull/imported/base effect, CPI numeric example.
Also avoid these PYQs already used: NDP SSC CGL 2024, UPSC 2013, UPSC 2001, BPSC 2023, UPSC 2000 (GDP series, open-economy Y, per capita growth), JPSC 2021 (development measures), UPSC 2018, SSC CGL 2023 deflator, JPSC 2025 Green GDP, SSC CGL 2025 mixed economy, JPSC 2016 disguised unemployment, JPSC 2023 LFPR, UPSC 2024 sectors, UPSC 2010 deflation, UPSC 2015 CPI-IW, JPSC 2021 headline inflation, UPSC 2020 CPI vs WPI, UPPSC 2021 WPI.
Sets 05–08 already used, so do NOT re-ask: inflation and RBI/government roles (UPSC 2015), MPC (UPSC 2017 statements, six members, Sections 45ZB/45ZC/45ZD/45ZI/45ZL/45ZM, 4-year term, Cabinet Secretary selection committee, quorum and casting vote), Phillips curve, Friedman–Phelps/NAIRU, stagflation dilemma, inflation effects on debtors/bondholders/exporters/pensioners, bracket creep, wage-price spiral, anti-inflation measures (OMSS, stock limits, duty cuts), IESH 19 cities, SPF, PPI vs WPI, RBI HPI, NHB RESIDEX, New Zealand 1989 IT; functions of money, double coincidence, M0/M1/M2/M3/M4 formulas and liquidity order, 'other deposits with RBI', money multiplier and banking habit (UPSC 2021), cash withdrawal effect (UPSC 2020), legal tender (UPSC 2018) and Coinage Act limits, one-rupee note, fiat/fiduciary money, credit creation numerics, Minimum Reserve System ₹200 crore/₹115 crore gold, Y.V. Reddy WG NM3/L1–L3, CBDC (e₹-R/e₹-W, Finance Act 2022, UPSC 2024 digital rupee); Hilton Young Commission, RBI 1935 Calcutta/1937 Bombay, Osborne Smith/Deshmukh, nationalisation 1 Jan 1949, LAF 2000/MSF 2011/SDF 2022 and corridor, CRR/SLR sections and 2006/2007 amendments, SLR cut (UPSC 2015), Bank Rate (UPSC 2013) and MSF alignment 2012, OMO/MSS/Operation Twist, VRR/VRRR, qualitative tools, RBI functions and Local Boards, Basel I/II/III, CRAR 9%+2.5%, LCR/NSFR/leverage ratio, D-SIBs, CCyB, WMA Section 17(5), lender of last resort (UPSC 2021); 1969/1980 nationalisation, RRBs 1975 and 50:15:35, NPA 90 days, sub-standard asset, SARFAESI, IBC/CoC/NCLT/IBBI, ARCs and NARCL–IDRCL, DICGC ₹5 lakh and 2021 amendment, Payments Banks and SFBs norms, PSL targets and PSLCs, RTGS/NEFT/IMPS/UPI chronology and limits, NPCI 2008, UCBs (UPSC 2021), Nachiket Mor/T.K. Viswanathan committees, Scheduled Bank Second Schedule.
Also avoid these PYQs already used (Sets 05–08): UPSC 2015 inflation, UPSC 2017 MPC, UPSC 2013 debtors, UPSC 2022 price stability, UPSC 2022 RBI securities/dollars, UPSC 2021 money multiplier, UPSC 2020 cash withdrawal, UPSC 2024 digital rupee, UPSC 2018 legal tender, SSC CGL 2024 Hilton Young, UPSC 2015 SLR, UPSC 2013 Bank Rate, UPSC 2015 Basel III, UPSC 2021 lender of last resort, MPPSC 2024 SLR, JPSC 2017 nationalisation, UPSC 2025 RTGS/NEFT, UPSC 2017 UPI, UPSC 2021 UCBs, UPSC 2017 SFBs.
Sets 09–12 already used, so do NOT re-ask: WACR operating target, stances (neutral/accommodative/withdrawal/calibrated tightening), Chakravarty Committee/Multiple Indicator Approach/MPFA 2015/target retained 2021–26, PLR/BPLR/Base Rate/MCLR/EBLR (years, Mohanty WG, Janak Raj group, FBIL benchmarks, 3-month reset), sterilisation (UPSC 2023), MCLR (UPSC 2016), yield curve shapes and term premium, bond price–yield arithmetic, call/notice/term money, CP/CD/call money (UPSC 2020), bond yields (UPSC 2021), expansionary policy (UPSC 2020), impossible trinity, transmission channels, fiscal dominance/liquidity trap; fiscal/revenue/effective revenue/primary/monetised deficits and numerics, ERD, FRBM 2003 and 2012/2018 amendments (debt 60/40, escape and buoyancy clauses, Section 5 RBI subscription, Section 7A CAG), N.K. Singh Committee, ad hoc T-bills ended 1997, crowding out/in, fiscal drag, twin deficits, debt dynamics r > g, Art 292/293, deficit financing (UPSC 2013), household savings (UPSC 2022), MEFS (UPSC 2020), recession step (UPSC 2021), gross primary deficit (UPSC 2025); Art 112–117/266/267/283, Contingency Fund ₹30,000 crore, charged expenditure, Art 117 Financial Bills, budget stages, supplementary/excess/vote of credit/exceptional grants, receipts and expenditure classification, vote on account (UPSC 2011), budget date shift and Railway merger 2017 (Debroy), Plan/Non-Plan abolition, Gender Budget Parts A/B/C, Outcome Budget, cut motions (BPSC 2024), guillotine, Rule of Lapse, Finance Bill 75 days, UPSC 2015 Union Government, UPSC 2016 capital budget, UPPSC 2021 Contingency Fund; direct vs indirect, impact/incidence, progressive/regressive/proportional/degressive/ad valorem, Laffer curve, tax buoyancy vs elasticity, cess vs surcharge, tax expenditure statement, Chelliah/Kelkar task forces (UPSC 2003), Sections 115BAC/115BAA/115BAB/115JB/115JAA/115JC, capital gains Budget 2024–25, new regime Budget 2025–26, STT 2004, wealth tax abolished 2015, Pigouvian/specific tax/forward shifting, tax-GDP ratio (UPSC 2015), progressive tax (SSC CGL 2021), capital gains (UPSC 2012), agricultural income (UPSC 2025).
Basics Sets 13–16 already used, so do NOT re-ask: 14th FC 42% (JPSC 2016, UPSC 2015), 15th FC 41% and J&K reason, horizontal criteria and weights (income distance 45%, population 15%, area 15%, demographic performance 12.5%, forest 10%, tax effort 2.5%; UPSC 2023), PDRD grants 17→6 States, local body 60:40 tied/untied, Million-Plus Cities Challenge Fund, SDRMF 80:20, UPSC 2025 15th FC, 16th FC (Panagariya, 31 Dec 2023, 2026–31), Art 270/271/275/282/279, cess/surcharge and divisible-pool numerics, Core of the Core (6 schemes), CSS 60:40 / optional 50:50, SNA-SPARSH, GST Compensation Act 14% over 2015–16 and cess extension to March 2026, CM Sub-Group 2015; CMB, T-bills, TREPS (replaced CBLO 2018), CDs, ASBA 2008, T+1 (Jan 2023) and T+0 beta, SEBI 1988/1992 and FMC merger 2015, BSE 1875, NSE 1994, Depositories Act 1996, NSDL/CDSL, IPO/FPO/OFS/rights, REITs/InvITs 90% NDCF and 80% completed assets, FBIL 2014, IRDAI (Malhotra), PFRDA 2013, IFSCA 2019, SAT, CCIL, book building, ETFs, mutual fund structure and NAV, NPS tiers and Vatsalya, APY tax-payer bar, Sensex/Nifty free float; APY (UPSC 2016), corporate bonds (UPSC 2024), T-bills (UPSC 2018), InvITs (UPSC 2023), Sensex 30 (UPPSC 2021), CBLO (UPSC 2024), CAR (UPSC 2018), convertible bonds (UPSC 2022), IIBs (UPSC 2022), NBFC/LAF/FII (UPSC 2024), fiscal tool (BPSC 2025), monetary policy components (UPSC 2015), demand-pull (UPSC 2021), MSF/NDTL (UPSC 2014), beta (UPSC 2023), money demand (UPSC 2013), ICR (UPSC 2020), Gadgil formula (JPSC 2021); Kuznets/Lorenz/Fisher/Ricardian, ICOR and Harrod–Domar numerics, circular flow leakages, RBI ECF (Jalan, CRB 5.5–6.5%), Section 47 surplus, PCA, FSDC, NBFC SBR layers, AA/P-Notes/QIP/angel, SDLs, SGBs, Sovereign Green Bonds, FRSB, Retail Direct, angel tax abolition 2024–25, horizontal/vertical equity, PDI, velocity numerics, unemployment types, SBI 1955/IDBI 1964/NABARD 1982/SIDBI 1990, Lead Bank 1969, FSIB 2022, ZBB, CRR/SLR numerics, LFPR/WPR/UR numerics, debt dynamics numeric, OEA/CBDT/NHB/NSO, real return after tax.

=== SET LIST ===
Economic Reforms & Globalization — Set 01 — Chapter: 1991 LPG reforms — Subtopics: 1991 BoP crisis (gold pledge, IMF loan, forex cover), liberalisation, privatisation, globalisation, New Industrial Policy 1991 (delicensing, reserved industries, MRTP changes), rupee devaluation 1991, LERMS 1992, Narasimham Committee I (1991) and II (1998), Chelliah Committee, Malhotra Committee, first- vs second-generation reforms. At least 4 genuine PYQs.
Economic Reforms & Globalization — Set 02 — Chapter: WTO/IMF/World Bank — Subtopics: GATT 1947 to WTO 1995 (Uruguay Round, Marrakesh), Ministerial Conferences, AoA boxes (amber/blue/green, de minimis, Peace Clause), TRIPS, TRIMs, GATS, dispute settlement and Appellate Body, MFN and national treatment; IMF (Bretton Woods 1944, SDR basket, quotas, reserve tranche), World Bank Group (IBRD, IDA, IFC, MIGA, ICSID), ADB, AIIB, NDB. At least 4 genuine PYQs.
Economic Reforms & Globalization — Set 03 — Chapter: FDI & Balance of Payments — Subtopics: BoP structure (current account, capital account, errors and omissions), FDI vs FPI (10% threshold), automatic vs government route, FIPB abolished 2017, FEMA 1999 vs FERA, ECBs, NRI deposits, exchange rate regimes (fixed, floating, managed float), REER/NEER, forex reserves composition, current vs capital account convertibility (Tarapore committees), BoP crisis indicators. At least 4 genuine PYQs.
Economic Reforms & Globalization — Set 04 — Chapter: Disinvestment & privatization — Subtopics: Disinvestment Commission 1996, Department of Disinvestment to DIPAM (2016), minority stake sale vs strategic sale, OFS and ETFs (CPSE ETF, Bharat 22), Air India strategic sale 2021–22, Maharatna/Navratna/Miniratna criteria, New PSE Policy 2021 (strategic vs non-strategic sectors), National Monetisation Pipeline 2021, National Investment Fund, asset monetisation vs privatisation. At least 4 genuine PYQs.

=== 10/10 EXAM STANDARD (mandatory) ===
- If fewer than 4 genuine PYQs exist for a set's topic, write fewer PYQs rather than inventing any; never label a question PYQ without an exam, year and URL you actually found.
- UPSC-TRAPS: in every set at least 4 questions must be "trap" questions as in real UPSC/JPSC papers: statements with "only", "all", "always", "exclusively", "first", or two true-looking statements where one has a subtle error (wrong year, wrong body, wrong Article/Section, wrong number, reversed relationship). The trap must be a real-world falsehood, never a forced one.
- ELIMINATION: in statement questions, do not make the false statement obviously absurd; each false statement must be one a half-prepared candidate would believe. Avoid patterns where the longest or most detailed option is always right.
- HARD MEANS HARD: every "Hard" question must need 2+ linked facts, or fine distinction between close concepts, or a calculation, or an elimination over 3–4 statements. A one-fact recall question is never Hard. "Easy" is still exam-level, never trivial.
- OPTIONS: all four options from the same category and similar length; no option that can be rejected without subject knowledge.
- JHARKHAND/JPSC FLAVOUR: in every set include 2–3 questions with a Jharkhand angle taken from Jharkhand Economic Survey, Jharkhand Budget, Govt. of Jharkhand portals, Census 2011 or standard sources; give the source name in the explanation. If no reliable Jharkhand fact exists for the subtopic, write a JPSC-style question instead (never invent).
- PYQ: only label PYQ if you found the actual question in a JPSC/UPSC/state PSC paper or a reliable archive and give pyqSource URL. Copy the stem as close to the original as possible. If unsure, it is PRACTICE with "modelledOn".
- SELF-CHECK before output: for each question, re-check (1) the fact is true in reality, (2) only one option is defensible, (3) difficulty label is honest, (4) the explanation names why each wrong option is wrong.

NEVER bend facts to fit the key. First decide which statements are TRUE in reality, then write them; write the false ones so they are clearly false in reality. If a fact does not fit the required letter, change the question, not the fact. The explanation must never say a statement was "made false", "kept false", "set false here", "for option construction", "to match the key", or start with "Wait". Any set with such text is rejected and must be written again.
FIXED ANSWER KEY AND DIFFICULTY (mandatory, same for every set): write question N so that its correct answer is the letter below and its difficulty is the level below. Build the options to fit (e.g. for a statement question whose answer must be C, make statements 2 and 3 the true ones).
q01 C Easy | q02 A Medium | q03 D Medium | q04 B Hard | q05 A Easy | q06 C Medium | q07 D Medium | q08 B Medium | q09 C Hard | q10 A Medium | q11 D Easy | q12 B Medium | q13 C Medium
q14 A Hard | q15 D Medium | q16 B Easy | q17 C Medium | q18 A Hard | q19 D Medium | q20 B Medium | q21 C Hard | q22 A Medium | q23 D Hard | q24 B Easy | q25 C Hard
(= A6 B6 C7 D6; Easy 5, Medium 13, Hard 7.) Assertion–Reason answers must not all be A.
Write FRESH questions: do not reuse or lightly edit any question from your earlier replies in any chat. Every question has all four Hindi options.

Start now with Set 01.
````
