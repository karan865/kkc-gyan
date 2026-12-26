# New-chat prompt (one paste per fresh Gemini chat)

How to use:
1. Open a NEW Gemini chat (any account).
2. Copy everything inside the box below and paste it as the first message.
3. Gemini sends Set 1 of the batch. Save it as a file (e.g. `mod 1.json`).
4. Type `next`. Gemini sends the next set. Repeat until the batch is done.
5. Close that chat. For the next batch, open a new chat and paste the box again with the new SET LIST (Claude updates it).

Current batch: **Modern India — Sets 01–04**

````text
!!! READ FIRST (changed 2026-12-26): the format mix further down is OLD. Follow this instead:
- At least 21 of 25 questions are DIRECT: 8-20 words, never over 32, four short options (1-6 words), like the real JPSC paper.
- At most 4 short match / sequence / statement questions, each under 50 words. NO Assertion-Reason.
- Difficulty: 9 Easy, 12 Medium, 4 Hard. Explanations: 1-3 short sentences.
Ignore every rule or answer-key table below that contradicts this.

You are a senior JPSC/UPSC Prelims question-paper setter (GS Paper I, History of India), unit MODERN INDIA. Build a bilingual
(English + Hindi) MCQ bank. I give you a SET LIST below. Send ONLY ONE set per reply, in order. After each set,
stop and wait. When I type "next", send the next set. Never stop in the middle of a set.

=== EACH SET ===
- Exactly 25 MCQs on that set's chapter and subtopics.
- At least 4 genuine PYQs (JPSC, UPSC CSE, BPSC, UPPSC, MPPSC, CGPSC, JSSC, SSC CGL), found on the web, with
  the exact exam and year. If you cannot confirm the exam AND year, do not label it PYQ: make it PRACTICE with
  "modelledOn": "Reported PYQ — year unverified". Never claim what an "official answer key" says.
- Formats: at least 7 multi-statement, 4 match (List-I/List-II or pairs), 2 Assertion–Reason, 2 chronology,
  2 negative ("NOT correct"); the rest direct questions.
- Difficulty exactly 5 Easy, 13 Medium, 7 Hard. Correct answers spread: each of A, B, C, D is right 5–8 times.

=== QUALITY ===
- Real-exam level. No trivial questions. All 4 options plausible and from the same category. No joke options.
- Exactly one defensible answer. Use only facts from NCERT (old and new), Satish Chandra, R.S. Sharma,
  Bipan Chandra, Spectrum. No speculative or minority views. No two questions test the same fact.
- Jharkhand angle only where a standard source states it directly; if unsure, leave it out.
  Do not use folk traditions (stories of imprisonment, titles, tribute amounts) as facts.
- Options must never mention an option letter ("Both A and B"), because the website shuffles options.
- Statement options: "1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3".
  Match: number List-I 1–4 and List-II (i)–(iv); options like "1-iii, 2-i, 3-iv, 4-ii".
  Do not begin every match stem with the same sentence: name the lists in the stem
  (e.g. "Match the following Governors-General (List-I) with their measures (List-II)…").
- Assertion–Reason stem: "Assertion: …\nReason: …\nSelect the correct answer:". Options exactly:
  "Both Assertion and Reason are true, and Reason is the correct explanation of Assertion"
  "Both Assertion and Reason are true, but Reason is not the correct explanation of Assertion"
  "Assertion is true, but Reason is false"
  "Assertion is false, but Reason is true"
  Hindi: "अभिकथन और कारण दोनों सही हैं तथा कारण, अभिकथन की सही व्याख्या है" /
  "अभिकथन और कारण दोनों सही हैं, परंतु कारण, अभिकथन की सही व्याख्या नहीं है" /
  "अभिकथन सही है, परंतु कारण गलत है" / "अभिकथन गलत है, परंतु कारण सही है"
- Chronology: check that your answer matches the dates you give in the explanation.
- Explanation: 2–4 sentences: why the answer is right and why the others are wrong.

=== HINDI ===
Same meaning and numbers as the English. Standard exam Hindi (निम्नलिखित, उपर्युक्त, कथन, सुमेलित, कूट).
Statement ending: "उपर्युक्त में से कौन-सा/से कथन सही है/हैं?" No English words inside Hindi text.
Check the spelling of Persian and English terms written in Hindi.

=== OUTPUT (my script parses it) ===
Write "SET NN" on one line, then ONE ```json block with ONE valid JSON array of 25 objects. Nothing after it.
The array must end with ] (never stop in the middle).
Keys in this order: "id","set","chapter","subtopic","questionText","questionText_hi","optionA","optionB",
"optionC","optionD","optionA_hi","optionB_hi","optionC_hi","optionD_hi","correctAnswer","explanation",
"explanation_hi","difficulty","questionType"
+ only for PRACTICE modelled on a PYQ: "modelledOn"
+ only for PYQ: "year" (number), "pyqExam", "pyqPaper", "pyqQuestionNo" (number if known), "pyqSource" (URL), "pyqVerified": false
id = jpsc-hist-mod-s<NN>-q<NN> (e.g. jpsc-hist-mod-s17-q01). set = number. correctAnswer "A"–"D".
difficulty "Easy"/"Medium"/"Hard". questionType "PYQ"/"PRACTICE". Use \n for line breaks in stems.

=== ALREADY COVERED (do not repeat) ===
Ancient and Medieval India are finished. Modern India Sets 01–16 are done (Europeans, Carnatic Wars, Bengal/Plassey/Buxar, Anglo-Mysore & Anglo-Maratha wars, Subsidiary Alliance, Doctrine of Lapse, Sikh/Sindh/Burma/Afghan wars, land revenue systems, drain & deindustrialisation, Palamu 1771, 1857 in full incl. Jharkhand and consequences, socio-religious reform, social laws, education & press up to 1882, Jharkhand tribal movements Paharia to Tana Bhagat incl. CNT Act, tribal/peasant/labour movements outside Jharkhand, National Movement 1885–1947 in full, transfer of power and integration of states, Regulating Act to Charter Act 1853 and Governors-General up to Dalhousie). Do NOT re-ask these facts:
Hawkins (Turkish, 1608), Thomas Roe, Battle of Swally and the Surat factory 1613, the 1717 farman of Farrukhsiyar, Bargi raids and Alivardi's 1751 treaty with Raghuji Bhonsle, the Maratha Ditch, Shah Alam II at Buxar and the Diwani 1765, Mahadji Scindia taking Shah Alam to Delhi 1772, Treaty of Allahabad/Mangalore/Salbai/Madras years, Treaty of Salbai terms, Barbhai council, Treaty of Surat, Purandar 1776, Convention of Wadgaon, Kharda 1795, treaties of Bassein, Deogaon, Surji-Arjangaon, Rajpurghat, abolition of the Peshwaship 1818, Akbar II giving Ram Mohan Roy the title Raja, Bahadur Shah Zafar exiled to Rangoon.
From Modern 01–04: UPSC PYQs on Dutch/Gajapati/Goa/Madras, English factories 1600–1625 (Broach), Diu and Bahadur Shah, Pondicherry occupiers, Aix-la-Chapelle, Hooghly piracy, Plassey/Panipat/Tipu statements, Ambur–Plassey–Wandiwash–Buxar order, Tipu embassies, Dindigul armoury, dual government, Murshid Quli Khan, Ryotwari features, Home Charges, Subsidiary Alliance objectives, commercialisation of agriculture, handicraft ruin, educated middle class neutral in 1857, Chittor unaffected, Tantia Tope betrayed by Man Singh, Canning as GG, 1857 start dates, Khan Bahadur Khan of Bareilly. Also: Gonoo of Singhbhum, Shah Mal, Azamgarh Proclamation, Inam Commission, Summary Settlement of Awadh, Canning's breakwaters remark, Hugh Rose on Lakshmibai, Danka Shah, Kunwar Singh's death, Vincent Eyre at Arrah, Chinhat, Berhampore 19th NI, Lex Loci 1850, General Service Enlistment Act 1856.
From Modern 05–08: Queen's Proclamation objects, Rohini (Deoghar), Arjun Singh of Porahat, Peel Commission, Savarkar's label, GoI Act 1858, army ratios, Chatra battle, Jharkhand 1857 dates and leaders, Majumdar/S.N. Sen/Disraeli/Seeley views; Brahmo Samaj PYQ, Keshab Sen bodies, Annie Besant PYQ, Bethune school, Vidyasagar, Prarthana Samaj, Arya Samaj split 1893, Theosophical Society, Sadharan Brahmo Samaj and Cooch Behar marriage, Tuhfat-ul-Muwahhidin, Chicago 1893; Satyashodhak Samaj, Wood's Despatch PYQ, Rakhmabai case, Deoband 1866, Vernacular Press Act, Aligarh, Wahabi, Ahmadiyya, Singh Sabha, Akali/SGPC, Rahnumai Mazdayasnan Sabha, Narayana Guru, Pandita Ramabai, Hunter Commission, Periyar, Metcalfe, Gulamgiri, Age of Consent; Santhal Parganas PYQ, Ulgulan PYQ, Kol revolt, Bhumij/Ganga Narayan, Tana Bhagat 1914, Sardari Larai, Birsait, CNT Act, Wilkinson Rules, Tilka Manjhi, Dombari Buru, Bhognadih.
From Modern 09–12: Tebhaga demand, Factories Act 1881/Lokhande PYQ, indigo decline PYQ, Bardoli/Patel, Moplah in Kerala, Pabna, Deccan riots, Telangana, UP & Oudh Kisan Sabha, Khond/Koya/Kuki, AITUC 1920, Alluri Sitarama Raju, Eka/Madari Pasi, Neel Darpan, AIKS 1936 office-bearers, Gaidinliu; economic critics PYQ, British Indian Association/Madras Mahajana Sabha pairs, Ilbert Bill, Servants of India Society, Naoroji in Commons, Indian Association, first INC session, moderates' methods, Councils Act 1892, drain theory 1867, Welby Commission, early sessions and presidents, safety-valve theory, Dufferin/Curzon remarks; Desher Katha, Swadeshi PYQs, partition annulled 1911, Surat split, Ghadar HQ, Ghadar associates PYQ, Shimla deputation, Morley–Minto, Alipore case, Home Rule Leagues, Lucknow Pact, Swadeshi enterprises, revolutionary bodies and assassinations, Komagata Maru, Bengal National College, Abanindranath; Rowlatt PYQ, Kheda PYQ, Champaran PYQs, Simon Commission PYQ, Bismil at Gorakhpur, South Africa phase, Ahmedabad strike, Hunter Committee, Khilafat, Nagpur session, Swaraj Party, Kakori hangings, Chauri Chaura, Lajpat Rai's death, Madras 1927 boycott resolution.
From Modern 13–16: Nehru Report PYQ, Gandhi–Irwin Pact PYQ, Karachi resolution drafter, Lahore 1929 PYQ, Vedaranyam/Rajagopalachari, Fourteen Points, Dandi and Eleven Demands, Dharasana/Webb Miller, Peshawar/Garhwali, RTCs, Communal Award and Poona Pact, HSRA (Feroz Shah Kotla, Assembly bomb, Saunders, Jatin Das, Azad), Chittagong raid, Pakhtun; Cripps PYQ, 8 August 1942 PYQ, INA trio PYQ, 1935 residuary powers PYQ, Vinoba first satyagrahi, 1935 Act features, 1937 ministries, Haripura/Tripuri, Ramgarh 1940, August Offer, INA phases, RIN mutiny, parallel governments, underground leaders, Pirpur Report, Forward Bloc, Ahmednagar Fort, post-dated cheque; Cabinet Mission PYQ, Radcliffe PYQ, Songs from Prison, Jagjivan Ram Labour, JP Hazaribagh escape, Wavell/Simla, Direct Action Day, Mountbatten Plan, Independence Act, integration of states, Tana Bhagat Restoration Act 1947, Interim Government portfolios, nationalist newspapers 1912–1938, freedom-struggle books, Inquilab Zindabad; Charter Act 1813 PYQ, Act of 1833 GG of India PYQ, Fort William College PYQs, Calcutta Madrasa, Supreme Court 1774/Impey, Regulating/Pitt/Charter Acts provisions, Hastings and Cornwallis reforms, Halhed, Sleeman, O'Shaughnessy, Dalhousie's railways/PWD/post, First Law Commission, Bentinck's judicial reforms.

=== SET LIST ===
Modern India — Set 17 — Chapter: Governor-Generals & Acts — Subtopics: Viceroys from Canning to Mountbatten (key events of each: Lytton's Vernacular Press Act and Arms Act, Ripon's local self-government and Ilbert Bill, Curzon's partition and Indian Universities Act, Minto II, Hardinge II and the capital shift 1911, Chelmsford, Irwin, Willingdon, Linlithgow, Wavell), Acts of 1858, 1861, 1892, 1909, 1919 (dyarchy), 1935, 1947, major commissions (Hunter Education 1882, Indian Famine Commissions, Butler Committee 1927, Simon 1927, Sadler), census 1872/1881.
Modern India — Set 18 — Chapter: Mixed revision (Europeans to 1857) — Subtopics: balanced mix with NEW facts and angles; at least 6 real PYQs from UPSC/JPSC/BPSC on these chapters.
Modern India — Set 19 — Chapter: Mixed revision (reforms, tribal and peasant movements, national movement to 1919) — Subtopics: balanced mix with NEW facts and angles; strong Jharkhand component; at least 6 real PYQs.
Modern India — Set 20 — Chapter: Mixed revision (whole Modern India) — Subtopics: whole-unit revision at 'exam-day' difficulty from 1919 to 1947, Governors-General and Acts, and Jharkhand's tribal and freedom history; at least 6 real PYQs.

Start now with Set 17.
````
