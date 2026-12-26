# New-chat prompt: Indian Polity & Governance (one paste per fresh Gemini chat)

How to use:
1. Open a NEW Gemini chat.
2. Copy everything inside the box below and paste it as the first message.
3. Gemini sends the first set of the batch. Save it in this folder as `set N.json` (e.g. `set 04.json`).
4. This batch is only one set. If Gemini sends it in two halves, type `next` for the second half and save both halves together in one `set 04.json`.
5. Tell Claude "Polity Decentralization 04 ready". Claude checks them and updates this box for the next batch.

Full plan: SET_PLAN.md (44 sets).
Current batch: **Decentralization: Panchayats & Municipalities — Set 04 only (resend of the cut-off set)**

````text
!!! READ FIRST (changed 2026-12-26): the format mix further down is OLD. Follow this instead:
- At least 21 of 25 questions are DIRECT: 8-20 words, never over 32, four short options (1-6 words), like the real JPSC paper.
- At most 4 short match / sequence / statement questions, each under 50 words. NO Assertion-Reason.
- Difficulty: 9 Easy, 12 Medium, 4 Hard. Explanations: 1-3 short sentences.
Ignore every rule or answer-key table below that contradicts this.

You are a senior JPSC/UPSC Prelims question-paper setter (GS Paper I · Section C, Indian Polity & Governance), unit DECENTRALIZATION: PANCHAYATS & MUNICIPALITIES. Build a bilingual
(English + Hindi) MCQ bank. I give you a SET LIST below. This batch has ONLY ONE set. Send it in one reply. If the reply would be too long,
send q01–q13 first, stop, and when I type "next" send q14–q25 in a second ```json block. Never stop in the middle of a set.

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
- Exactly one defensible answer. Use only facts from M. Laxmikanth, D.D. Basu, NCERT Political Science (Class 9–12), the Constitution of India (bare text), Ministry of Panchayati Raj and MoHUA official documents, 2nd ARC 6th Report, the Jharkhand Panchayat Raj Act 2001 and Jharkhand PESA Rules. No speculative or minority views.
  No two questions test the same fact.
- Quote Article numbers, Schedules and amendment numbers exactly as in the bare Constitution. Check each one.
- Facts must be correct as of 2025. Avoid anything that changes often (current office-holders, latest counts) unless you add 'as of <year>'.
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
- Explanation: 2–4 sentences: why the answer is right and why the others are wrong.

=== HINDI ===
Same meaning and numbers as the English. Standard exam Hindi (निम्नलिखित, उपर्युक्त, कथन, सुमेलित, कूट).
Statement ending: "उपर्युक्त में से कौन-सा/से कथन सही है/हैं?" No English words inside Hindi text.
Use the standard Hindi names of places, rivers, Articles and bodies as in NCERT Hindi / Laxmikanth Hindi.

=== OUTPUT (my script parses it) ===
Write "SET NN" on one line, then ONE ```json block with ONE valid JSON array of 25 objects. Nothing after it.
The array must end with ] (never stop in the middle).
Keys in this order: "id","set","chapter","subtopic","questionText","questionText_hi","optionA","optionB",
"optionC","optionD","optionA_hi","optionB_hi","optionC_hi","optionD_hi","correctAnswer","explanation",
"explanation_hi","difficulty","questionType"
+ only for PRACTICE modelled on a PYQ: "modelledOn"
+ only for PYQ: "year" (number), "pyqExam", "pyqPaper", "pyqQuestionNo" (number if known), "pyqSource" (URL), "pyqVerified": false
id = jpsc-pol-dec-s<NN>-q<NN> (e.g. jpsc-pol-dec-s01-q01). set = number. correctAnswer "A"–"D".
difficulty "Easy"/"Medium"/"Hard". questionType "PYQ"/"PRACTICE". Use \n for line breaks in stems.

=== ALREADY COVERED (do not repeat) ===
Decentralization Sets 01–03 and 05–08 are done; only Set 04 is left. The Constitution of India unit (24 sets) already covers, so do NOT re-ask as plain constitutional facts: 73rd/74th Amendment years and dates in force, Art. 40, Fifth and Sixth Schedule basics (Art. 244, Tribes Advisory Council, Sixth Schedule states), Art. 243ZD/243ZE numbers. Public Administration unit already used: Panchayati Raj committees chronology (Balwant Rai Mehta 1957, Ashok Mehta 1977, G.V.K. Rao 1985, L.M. Singhvi 1986), DPC under Art. 243ZD (JPSC 2016) and its role, PESA year 1996 and Bhuria Committee, PESA objectives UPSC 2013, PESA Gram Sabha powers UPSC 2012, PESA not in Sixth Schedule areas, Jharkhand 13 full + 3 partial Scheduled districts, Parha-Panchayat, Panchayat Samiti block level (JPSC 2023), local finance committees by period (JPSC 2016), 2nd ARC 6th report (3Fs, local ombudsman), Jharkhand Panchayat Raj Act 2001 year, Jharkhand divisions and DC/BDO.
Sets 01–03 already used, so do NOT re-ask: Ripon 1882 (father, Magna Carta, provisions), Mayo 1870, Royal Commission 1907–09 (Hobhouse), GoI Acts 1919/1935 and local government, Madras 1687–88 / Bombay–Calcutta 1726 / Charter Act 1793, BRM/Ashok Mehta/GVK Rao/Singhvi/Thungon/Gadgil recommendations and comparisons, Dantwala 1978, Hanumantha Rao 1984, grass without roots, DDC, mandal panchayat; CDP 1952 (55 projects), NES 1953, Etawah/Nilokheri/Krishnamachari, Nagaur 1959, AP second, NDC 1958, 64th and 65th Bills (passed LS, defeated RS 1989), SFC Art. 243I/243Y (terms of reference, advisory, 280(3)(bb)(c), 15th FC conditions), SEC Art. 243K/243ZA (removal like HC judge, Kishansing Tomar, Fouziya Imtiaz Shaikh, 243O/243ZG bar on courts); Art. 243 definitions, 243B 20-lakh exemption, 243C chairperson election and voting, 243D reservation (SC/ST, women one-third floor, chairpersons, rotation, backward classes voluntary), 243E (six months, remainder term), 243F (21 years, 243F(2)), 243G/243H/243J/243L/243N, 243M exemptions (Darjeeling, Manipur hills, 83rd Amendment Arunachal), compulsory vs voluntary provisions, Eleventh Schedule count and non-items, PYQs UPSC 2009, 2011, 2015, 2016, 2017, UPPSC 2013/2016/2021, CGPSC 2011/2012, MPPSC 2019, GPSC 2019, JPSC 2023/2025.
Sets 05–08 already used, so do NOT re-ask: 74th Amendment articles 243P–243ZG and their numbering (243Q three types, 243R, 243S ward committees 3 lakh, 243T, 243U dissolution and hearing, 243V age 21, 243W, 243X, 243Y, 243Z, 243ZB, 243ZC, 243ZF, 243ZG), 18 articles in Part IX-A, Twelfth Schedule 18 items, MPC 10 lakh and two-thirds, DPC four-fifths, cantonment categories and Ministry of Defence, notified area/town area/township/SPV/port trust, Major Port Authorities Act 2021, Jharkhand Municipal Act 2011 slabs, Ranchi Municipal Corporation 1979, nine Jharkhand corporations, MESA Bill 2001, municipal bonds (Ahmedabad 1998, Indore green bond), 15th FC ULB grants, AMRUT/Swachh Survekshan/City Finance Portal/PM SVANidhi, Mayor-in-Council vs Commissioner, municipal personnel systems, Area Sabha; PESA Section 4 clauses (a, b, d, e, f, g, h, i, j, k, l, m, n, o) and Section 5, ten Fifth Schedule states, Fifth Schedule paragraphs 2/3/5/6, Samatha 1997, BALCO 2001, Rakesh Kumar 2010, Niyamgiri 2013 and Dongria Kondh, State PESA Rules years, Jharkhand draft PESA Rules 2023; Bihar 50% women 2006, MP first elections 1994, Sixth Schedule councils and paragraphs, Gram Nyayalayas Act 2008, OBC triple test (Gawali 2021, Suresh Mahajan 2022), K. Krishna Murthy 2010, Javed 2003, Rajbala 2015, 97th Amendment and Rajendra Shah 2021, Panchayati Raj Day 24 April, Sushil Kumar proxy committee 2025, Article 243U reconstitution, Article 40 and Santhanam amendment, Ambedkar on villages, study teams (Rajagopal, Diwakar, Santhanam, Sadiq Ali), activity mapping, Articles 243L/243ZB, Forest Rights Act Gram Sabha, Jharkhand traditional systems (Munda-Manki, Manjhi-Pargana, Parha, Doklo-Sohor, Manjhi Sthan, Mod Manjhi, Wilkinson's Rule 1837, Manki/Parganait/Kartaha/Mahto).
Here go deeper on the Gram Sabha itself: its meeting rules, quorum, powers under State Acts, gram panchayat finances and own revenue, devolution (3Fs), Jharkhand Panchayat Raj Act 2001 provisions, Gram Panchayat Development Plan, e-Gram Swaraj, Gram Sabha in Forest Rights Act and LARR Act.

=== SET LIST ===
Decentralization: Panchayats & Municipalities — Set 04 — Chapter: Gram Sabha — Subtopics: Gram Sabha (Art. 243, 243A) powers and meetings, Panchayat finances (Art. 243H, 243I, State Finance Commission grants, own-source revenue), devolution of funds, functions and functionaries, Jharkhand Panchayat Raj Act 2001 (tiers, Gram Sabha, women and ST reservation, first elections 2010), Gram Panchayat Development Plan, e-Gram Swaraj and SVAMITVA.

FIXED ANSWER KEY AND DIFFICULTY (mandatory, same for every set): write question N so that its correct answer is the letter below and its difficulty is the level below. Build the options to fit (e.g. for a statement question whose answer must be C, make statements 2 and 3 the true ones).
q01 C Easy | q02 A Medium | q03 D Medium | q04 B Hard | q05 A Easy | q06 C Medium | q07 D Medium | q08 B Medium | q09 C Hard | q10 A Medium | q11 D Easy | q12 B Medium | q13 C Medium
q14 A Hard | q15 D Medium | q16 B Easy | q17 C Medium | q18 A Hard | q19 D Medium | q20 B Medium | q21 C Hard | q22 A Medium | q23 D Hard | q24 B Easy | q25 C Hard
(= A6 B6 C7 D6; Easy 5, Medium 13, Hard 7.) Assertion–Reason answers must not all be A.
Write FRESH questions: do not reuse or lightly edit any question from your earlier replies in any chat. Every question has all four Hindi options.

Start now with Set 04.
````
