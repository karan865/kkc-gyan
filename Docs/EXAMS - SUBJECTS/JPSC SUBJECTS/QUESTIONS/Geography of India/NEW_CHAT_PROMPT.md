# New-chat prompt: Geography of India (one paste per fresh Gemini chat)

How to use:
1. Open a NEW Gemini chat.
2. Copy everything inside the box below and paste it as the first message.
3. Gemini sends the first set of the batch. Save it in this folder as `set N.json` (e.g. `set 01.json`).
4. Type `next`. Gemini sends the next set . Do all the sets in the list (4, or 3 for the last batch of a unit), then close the chat.
5. Tell Claude "Geography Social 01b + 05–08 ready". Claude checks them and updates this box for the next batch.

Full plan: SET_PLAN.md (44 sets).
Current batch: **Social & Demographic Geography — Set 01 (q14–q25) + Sets 05–08**

````text
!!! READ FIRST (changed 2026-12-26): the format mix further down is OLD. Follow this instead:
- At least 21 of 25 questions are DIRECT: 8-20 words, never over 32, four short options (1-6 words), like the real JPSC paper.
- At most 4 short match / sequence / statement questions, each under 50 words. NO Assertion-Reason.
- Difficulty: 9 Easy, 12 Medium, 4 Hard. Explanations: 1-3 short sentences.
Ignore every rule or answer-key table below that contradicts this.

You are a senior JPSC/UPSC Prelims question-paper setter (GS Paper I · Section B, Geography of India), unit SOCIAL & DEMOGRAPHIC GEOGRAPHY. Build a bilingual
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
- Exactly one defensible answer. Use only facts from NCERT Class 6–12 Geography (old and new), Majid Husain, D.R. Khullar, Census of India 2011, official GoI data (Ministry of Agriculture & Farmers Welfare, Jal Shakti, Economic Survey, IMD/GSI). No speculative or minority views.
  No two questions test the same fact.
- Figures (area, length, population, percentages) only from Census 2011 or official GoI sources; name the source year in the explanation. If two sources differ, do not ask that figure.
- Map-based facts (which state a river/line/pass lies in, north-to-south order) must be checked twice.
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
Use the standard Hindi names of places, rivers, Articles and bodies as in NCERT Hindi / Laxmikanth Hindi.

=== OUTPUT (my script parses it) ===
Write "SET NN" on one line, then ONE ```json block with ONE valid JSON array of 25 objects. Nothing after it.
The array must end with ] (never stop in the middle).
Keys in this order: "id","set","chapter","subtopic","questionText","questionText_hi","optionA","optionB",
"optionC","optionD","optionA_hi","optionB_hi","optionC_hi","optionD_hi","correctAnswer","explanation",
"explanation_hi","difficulty","questionType"
+ only for PRACTICE modelled on a PYQ: "modelledOn"
+ only for PYQ: "year" (number), "pyqExam", "pyqPaper", "pyqQuestionNo" (number if known), "pyqSource" (URL), "pyqVerified": false
id = jpsc-geo-soc-s<NN>-q<NN> (e.g. jpsc-geo-soc-s01-q01). set = number. correctAnswer "A"–"D".
difficulty "Easy"/"Medium"/"Hard". questionType "PYQ"/"PRACTICE". Use \n for line breaks in stems.

=== ALREADY COVERED (do not repeat) ===
Economic Geography (12 sets) is finished. Set 12 also used: Chiria iron ore, HVF Avadi/SPM Narmadapuram/BHEL Haridwar/MCF Raebareli, rainfed crops, permaculture, Kolkata Metro, Himalayan/Rajasthan mineral belts, private ports (Krishnapatnam, Pipavav, Dhamra, Kattupalli), North Karanpura, National Logistics Policy/ULIP, dryland farming, Jhamarkotra rock phosphate, land-use categories, railway HQs west–east, Ken–Betwa, leather clusters, DVC/ONGC/NTPC/Electricity Act chronology, Ballarpur/Firozabad/Ambur/Jalandhar, Jal Marg Vikas, pharma and bulk drug parks, greenfield airports, coal plants and seawater, IBM Nagpur, Atal Bhujal. Use economic facts only where a demographic question needs them. For Social & Demographic sets use Census of India 2011 figures only (name Census 2011 in the explanation); do not ask Census 2021/2027 figures. General Geography (8 sets) and Physical Geography (16 sets) are finished: do NOT re-ask physical facts as such (relief, rivers, dams list, climate, soils, vegetation, parks, hazards, Jharkhand physiography); use them only from the economic angle.
Sets 01–04 already used, so do NOT re-ask: kharif/rabi/zaid crops and seasons, Aus/Aman/Boro, leading states of rice/wheat/jowar/bajra/ragi/maize/gram, cropping intensity formula, mixed farming vs mixed cropping, intercropping/relay cropping, shifting cultivation names, NFSM 2007 crops, rainfall needs of food crops; cotton (210 frost-free days, Narma, four species, area rank), jute (golden fibre, retting, White/Tossa, Bangladesh exporter), tea (conditions, Tea Board, tea states), coffee (shade-grown, Baba Budan, Robusta share), rubber (Kerala, Tripura, imports), sugarcane (ratoon, bud chip, UP vs peninsula), spices and Spices Board, commodity boards' Act years, ICAR crop institutes; revolutions and their sectors, Operation Flood and Kurien, Agriculture Census 2015–16 (holding classes, 86%, 1.08 ha, women holders), 15 agro-climatic zones and Jharkhand sub-zones, NBSS&LUP 20 agro-ecological regions, milk/egg/wool/fish leading states, Livestock Census 2019 shares, breeds (Murrah, Gir, Chokla, Jamunapari), horticulture vs foodgrains, PMMSY; irrigation project size classes, canals and their rivers (Sharda, Upper Ganga, Sirhind, Eastern Yamuna, Triveni, Indira Gandhi from Harike), PMKSY components, AIBP/CADP, Warabandi, micro-irrigation/drip/fertigation/sprinkler PYQs, traditional systems (Kuhl, Ahar–Pyne, bamboo drip, Zabo), tank irrigation reason, 6th Minor Irrigation Census, irrigation source shares, Punjab/UP irrigated area, barrages north–south (Okhla, Kota, Prakasam, Grand Anicut, Nangal, Kosi, Hathnikund, Dowleswaram), Kaleshwaram/Polavaram/North Koel, Jharkhand irrigation.
Sets 05–08 already used, so do NOT re-ask: Lohardaga bauxite, iron-ore mines and states (Gurumahisani, Bailadila, Noamundi, Kudremukh, Dalli-Rajhara, Badampahar), haematite/magnetite, manganese (10 kg per tonne, Gondite, Balaghat–Nagpur), copper (Malanjkhand, Khetri, Mosabani), chromite (Sukinda, Jojohatu), bauxite (Panchpatmali, Odisha share), gold (Hutti, Kolar closed, Bihar resources), mica (Koderma, minor mineral 2015), tin Chhattisgarh, lead–zinc Rajasthan, iron-ore export ports, Dharwar/Gondwana, NE plateau mineral belt, NMDC/MOIL/HCL; Neyveli lignite, coalfields and states (Hutar, Ib, Tatapani, Umaria), Gondwana vs Tertiary shares, coking coal imports, Damodar valley, coalfields north–south, Odisha largest coal resources, Digboi 1901, oilfields (Ankleshwar, Naharkatiya, Mangala, Ravva, Mumbai High), refineries and states/west–east order, Barauni inland, Jamnagar, SPR sites, HVJ pipeline, CBM, LNG imports, crude import share, uranium (Jaduguda, Tummalapalle, Domiasiat, Rohil, UCIL mines), thorium fertile, monazite; Vindhyachal largest thermal, NTPC stations and states, Sidrapong 1897, Kamuthi, DVC hydel 147.2 MW, PHWR/BWR/VVER, Kudankulam largest, nuclear stations north–south and chronology, Bhadla/Pavagada/Khavda/Rewa/Kurnool, wind (Muppandal, Gujarat first), small hydro 25 MW, large hydro renewable 2019, geothermal Puga/Manikaran, tidal Khambhat, Jharkhand thermal stations, North Karanpura ACC, Green Energy Corridor/PM-KUSUM/PM Surya Ghar, 500 GW non-fossil, floating solar; Vizag first shore-based plant, steel plants and ore sources/east–west, NSP 2017, Coimbatore, Hooghly jute factors, Ghatsila 1924, NALCO/BALCO, MALCO Mettur, cement clusters, first cement plant 1904 Madras, sugar location, cotton pure raw material, industrial chronology (1854/1855/1907), Burnpur/Lanjigarh/Taloja/Kolhapur, Muri, HEC, Sindri, Bokaro Soviet aid, textile hubs (Tiruppur, Bhiwandi, Bhilwara, Panipat), copper smelters Dahej/Mundra/Thoothukudi.
Sets 09–11 already used, so do NOT re-ask: first SSP fertilizer Ranipet 1906, NCERT major industrial regions and their specialisations/north–south order, Chota Nagpur major region vs minor regions, fertilizer plants (Namrup, Vijaipur, Phulpur, Aluva), five revived urea units and Talcher coal gasification, neem-coated urea, PCPIRs (Dahej, Paradip, Vizag–Kakinada), naphtha feedstock, petrochemical hubs west–east, automobile hubs (Pithampur, Sanand, Sriperumbudur, Chakan), Chennai Detroit of India, Adityapur, NICDP 11 corridors, DMIC/WDFC, AKIC/EDFC, VCIC coastal, CBIC, corridor nodes (Shendra–Bidkin, Gaya, Tumakuru, Orvakal), STPI 1991 and Ranchi/Deoghar centres, Bengaluru Silicon Valley, NPSP 2019; NH-44 longest, NH numbering odd/even rule, Jhansi NS–EW junction, railway zones and HQs (Hajipur, Bilaspur, Hubballi, Jaipur, Gorakhpur, South Coast Railway Visakhapatnam), Konkan Railway states, Unigauge, rail density reason, transport chronology (1853/1953/1985/1988), ports north–south on both coasts, Kandla tidal, Kamarajar company port, Mundra, Cochin/Vizag/Mormugao/Vizhinjam attributes, Major vs Non-Major ports, Vadhavan/Galathea Bay, NW-1/2/3/4/5/16, Sahibganj MMT, Naharkatiya–Barauni, Salaya–Mathura, Urja Ganga, CIAL solar, UDAN and airport count, airport names (Bordoloi, Veer Savarkar, Valmiki, Mopa), trade structure (merchandise deficit, services surplus, 95% trade by sea), BCIM/Trilateral Highway, Muga GI, all five silks, raw silk imports, Bhagalpur/Moradabad/Sivakasi/Ludhiana clusters, Kandla EPZ 1965, KABIL/critical minerals/Reasi lithium, Panna diamonds, graphite/gypsum/dolomite, oilseed leaders and NMEO, edible oil imports, FCV tobacco Andhra, shipyards and cities, railway production units, DFC reason, mountain railways UNESCO, Nepanagar newsprint, CSB 1948/MMDR 1957/SAIL 1973/Konkan 1998.
Also avoid these PYQs already used: soil erosion UPSC 2014, salinization UPSC 2011, DPAP/DDP UPSC 2014, watershed UPSC 2014, agricultural soils UPSC 2018, mixed farming UPSC 2012, SRI UPSC 2022, NFSM UPSC 2010, pulses UPSC 2020, Tea Board UPSC 2022, water-efficient crop UPSC 2021, tea states UPSC 2022, sugarcane UPSC 2020, New World crops UPSC 2019, micro-irrigation UPSC 2011, fertigation UPSC 2020, drip UPSC 2016, AIBP/CADP UPSC 2015, major minerals UPSC 2020, ilmenite UPSC 2023, coal ash UPSC 2020, Indian coal UPSC 2013, monazite UPSC 2022, coal sector UPSC 2019, solar UPSC 2018, solar technologies UPSC 2014, copper smelting UPSC 2021, DVC hydel JPSC 2021, Bokaro JPSC 2016, Jojohatu JPSC 2021, fertilizer statements SSC CGL 2025, major industrial region SSC CGL 2024, chemical fertilizers UPSC 2020, neem-coated urea UPSC 2016, Detroit of India SSC CGL 2025, connectivity projects UPSC 2023, ports pairs UPSC 2023, NW-2 SSC CGL 2026, India export share UPSC 2023, NS–EW junction UPPSC 2013, zero tillage UPSC 2020, palm oil UPSC 2021, railway HQ pairs UPPSC 2025, organic farming UPSC 2018, Nepa Mills BPSC 2022, biofuel feedstock UPSC 2020, CBM/shale gas UPSC 2014, green hydrogen UPSC 2023.
Figures (production, reserves, capacity, ranks) must name the source and year (e.g. "as per Ministry of Mines 2023–24"); if ranks change year to year, ask only stable facts.

Social & Demographic Sets 01–04 already used, so do NOT re-ask: India share of world population 2011, Census Act 1948 and Registrar General, census milestones (1872 Mayo, 1881 first synchronous, 1951 first after Independence), census towns tripling 2001–2011, statutory vs census town, census town criteria (5,000 / 75% male non-farm / 400 per sq km), main vs marginal workers (183 days), household/houseless definitions, states by total population (UP, Maharashtra, Bihar, WB), demographic dividend, 1921 great divide and growth phases, TFR and population momentum, density ranks (Bihar 1,106, WB 1,028, Kerala, Arunachal 17 lowest), NPP 2000 (2045 stabilisation, TFR 2.1 by 2010, National Commission on Population), dependency ratio, demographic transition stages, population-policy chronology, Jharkhand density 414 and growth 22.4%, elderly 8.6%, age pyramids, North East Delhi/Dibang Valley density, Kurung Kumey/Longleng growth; literate definition (age 7+), Jharkhand literacy 66.41% and districts, literacy gender gap 16.68, literacy increase of males/females 2001–11, state literacy order (Kerala, Bihar lowest), UT literacy, sex ratio by state/UT (Kerala 1,084, Haryana 879, Daman & Diu 618), rural vs urban sex ratio, child sex ratio (Mizoram highest, Haryana lowest), Bihar 918, Jharkhand sex ratio 948 and CSR, SC/ST literacy and sex ratio, Beti Bachao/PCPNDT/Saakshar Bharat years, district extremes; ST share 8.6%, ST distribution (MP largest, Mizoram/Lakshadweep share), major tribes and states, Onge, Sahariya, Changpa, PVTGs (75, Dhebar Commission, criteria, Maram/Riang), Article 342, Fifth/Sixth Schedule, Santali and Bodo in Eighth Schedule, Andaman tribes (Jarawa, Sentinelese, Shompen), Vidyarthi tribal typology, tribal regions, Jharkhand ST profile (26.2%, 32 tribes, Gumla/Khunti/Simdega), ST work participation.
Also avoid these PYQs already used: world population share JPSC 2017, Mayo 1872 SSC CGL 2023, statutory/census town JPSC 2025 (two questions), states by population UPPSC 2024, demographic dividend JPSC 2025, highest density SSC CGL 2022, NPP 2000 SSC CGL 2025, lowest density UPPSC 2021, dependency ratio UPPSC 2019, Jharkhand literacy JPSC 2025, literacy gap SSC CGL 2024, literacy increase SSC CGL 2024, literacy order MPPSC 2023, UT lowest sex ratio CGPSC 2024, Bihar sex ratio BPSC 2024, Onge UPSC 2004, PVTGs UPSC 2019, Sahariya UPSC 2005, tribes NOT correct UPSC 2005, tribe-state pairs UPSC 2013, Changpa UPSC 2014.

=== SET LIST ===
Social & Demographic Geography — Set 01 (SECOND HALF ONLY) — Chapter: Census data — Send ONLY q14 to q25 (12 questions, ids jpsc-geo-soc-s01-q14 … q25), following the fixed key below for q14–q25. q01–q13 are already done (they used: world share JPSC 2017, Census Act 1948, milestones match, census-town tripling A–R, Mayo 1872, statutory vs census town, workers NOT correct, household definitions, states by population). Subtopics for q14–q25: census rounds and features (1931 caste, 1941, 2011 first biometric/NPR, houselisting phase), Census 2011 key figures (rural–urban split 68.8/31.2, urban agglomerations, million-plus cities 53, most/least populous states and UTs), census definitions (urban agglomeration, outgrowth, slum, workers categories: cultivators, agricultural labourers, household industry, other workers). Include at least 2 PYQs. Difficulty for q14–q25 must be: Hard 5, Medium 5, Easy 2.
Social & Demographic Geography — Set 05 — Chapter: Tribes of India — Subtopics: Tribal culture and languages (Austro-Asiatic/Munda, Dravidian, Tibeto-Burman families), tribal festivals (Sarhul, Karma, Sohrai, Hornbill), Jharkhand tribes (Santhal, Oraon, Munda, Ho, PVTGs of Jharkhand), tribal movements' regions, Forest Rights Act 2006 and PESA 1996 (geographic angle only).
Social & Demographic Geography — Set 06 — Chapter: Migration & urbanization — Subtopics: Types and streams of migration (rural–urban etc., Census 2011 D-series), causes (marriage, work), Jharkhand out-migration, urbanization level by state (Census 2011), million-plus cities, urban agglomerations, Smart Cities/AMRUT basics, classification of towns.
Social & Demographic Geography — Set 07 — Chapter: Mixed revision — Subtopics: Mix across Census data, growth & density, literacy & sex ratio, tribes, migration & urbanization; new facts only, more Jharkhand Census 2011 questions, religion and language composition (Census 2011, Eighth Schedule languages).
Social & Demographic Geography — Set 08 — Chapter: Mixed revision — Subtopics: Final mixed set: human development and settlement types (rural settlement patterns), occupational structure (Census 2011 worker categories), demographic data of Jharkhand districts, PYQ-heavy (aim 6+ PYQs).

FIXED ANSWER KEY AND DIFFICULTY (mandatory, same for every set): write question N so that its correct answer is the letter below and its difficulty is the level below. Build the options to fit (e.g. for a statement question whose answer must be C, make statements 2 and 3 the true ones).
q01 C Easy | q02 A Medium | q03 D Medium | q04 B Hard | q05 A Easy | q06 C Medium | q07 D Medium | q08 B Medium | q09 C Hard | q10 A Medium | q11 D Easy | q12 B Medium | q13 C Medium
q14 A Hard | q15 D Medium | q16 B Easy | q17 C Medium | q18 A Hard | q19 D Medium | q20 B Medium | q21 C Hard | q22 A Medium | q23 D Hard | q24 B Easy | q25 C Hard
(= A6 B6 C7 D6; Easy 5, Medium 13, Hard 7.) Assertion–Reason answers must not all be A.
Write FRESH questions: do not reuse or lightly edit any question from your earlier replies in any chat. Every question has all four Hindi options.

Start now with Set 01.
````
