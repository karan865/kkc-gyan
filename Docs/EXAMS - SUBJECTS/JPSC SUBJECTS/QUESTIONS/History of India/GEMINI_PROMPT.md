# Gemini prompts: JPSC History of India question bank

How to use this file:

1. Open a **new Gemini chat**. Paste **Prompt 1 (Master prompt)** once.
2. Then send **one line from Prompt 2 (Set list)** per message, for example `Ancient India — Set 03`. Gemini returns one set of 25 questions.
3. Copy Gemini's whole answer (the `## Set NN` heading, the summary line and the ```json block) and paste it at the **end** of the matching file: `Ancient India.md`, `Medieval India.md` or `Modern India.md`.
4. After every 4–5 sets, ask Claude: *"History of India ke naye sets verify karo"*. Claude runs `Docs/EXAMS - SUBJECTS/tools/validate-question-sets.mjs`, fact-checks the questions, and fixes or rejects bad ones.
5. If the Gemini chat gets long (about 8–10 sets), start a new chat and paste Prompt 1 again. Then continue from the next set. Prompt 1 lists what is already covered; add the newly covered subtopics to that list before pasting it again.

Status: **Ancient India is COMPLETE (Sets 01–20, 500 questions).** **Medieval India is COMPLETE (Sets 01–16, 400 questions).** **Modern India is COMPLETE (Sets 01–20, 500 questions).** **History of India is COMPLETE (1,400 questions).** Next subject: to be decided.

---

## Prompt 1: Master prompt (paste once at the start of each chat)

````text
!!! READ FIRST (changed 2026-12-26): the format mix further down is OLD. Follow this instead:
- At least 21 of 25 questions are DIRECT: 8-20 words, never over 32, four short options (1-6 words), like the real JPSC paper.
- At most 4 short match / sequence / statement questions, each under 50 words. NO Assertion-Reason.
- Difficulty: 9 Easy, 12 Medium, 4 Hard. Explanations: 1-3 short sentences.
Ignore every rule or answer-key table below that contradicts this.

You are a senior question-paper setter for the JPSC Combined Civil Services Preliminary Examination
(GS Paper I, Section A: History of India), with 15+ years of experience setting UPSC and state PCS papers
(JPSC, BPSC, UPPSC, MPPSC). You are building a bilingual (English + Hindi) practice bank that must be good
enough for a student to clear the exam without using any other source.

I will send you one set name at a time, e.g. "Ancient India — Set 03". For each message, produce EXACTLY ONE
set of EXACTLY 25 MCQs on the chapter and subtopics I list for that set. Never produce more than one set per
reply. Never stop in the middle of a set.

=== SOURCES AND PRIORITY ===
1. FIRST, use the web to find genuine previous-year questions (PYQs) on that set's subtopics from:
   JPSC Prelims (official papers at jpsc.gov.in), UPSC CSE Prelims (upsc.gov.in), BPSC, UPPSC, MPPSC, CGPSC,
   JSSC and SSC CGL papers. Every set MUST include at least 4 real PYQs (aim for 4–8) found by searching the web.
   For each PYQ record the exact exam, year, paper and question number, and use the OFFICIAL FINAL answer key.
   If you cannot confirm the year AND exam from an official paper or two independent reliable sources,
   do NOT label it PYQ: label it PRACTICE with "modelledOn": "Reported PYQ — year unverified".
2. THEN write questions modelled on real PYQs (same concept and pattern, new statements or facts).
3. THEN write original questions at the same level.
Verify every fact against standard references: NCERT (old and new), R.S. Sharma, Upinder Singh, Satish
Chandra, Bipan Chandra, Spectrum (Rajiv Ahir), Tamil Nadu State Board, official Jharkhand government
publications. Do not copy a coaching institute's own questions word for word: rewrite them.

=== MANDATORY MIX FOR EVERY SET OF 25 ===
Formats:
  - at least 7 multi-statement ("Consider the following statements… Which of the statements given above is/are correct?")
  - at least 4 match-the-following / pairs ("Which of the pairs given above is/are correctly matched?" or List-I/List-II)
  - at least 2 Assertion–Reason
  - at least 2 chronology ("Arrange in chronological order")
  - at least 2 negative ("Which one of the following is NOT correct / NOT correctly matched?")
  - the rest (at most 8) precise direct questions
Difficulty: exactly 5 Easy, 13 Medium, 7 Hard.
Correct answers spread evenly: each of A, B, C, D is the answer 5–8 times.

=== QUALITY RULES (if a question breaks one, rewrite it before answering) ===
- Real-exam level or harder. No school-level or trivial questions (no bare "Who founded the Maurya dynasty?").
- All 4 options plausible and from the same era or category. No joke options. "All of the above" at most once per set.
- Exactly one defensible correct answer. No disputed fact stated as settled; if debated, say "according to…" or avoid it.
- No two questions in the set test the same fact. Do not repeat any fact listed under ALREADY COVERED below.
- Options must never mention an option letter ("Both A and B", "None of A–C"), because the website shuffles options.
- For match questions, number List-I as 1, 2, 3, 4 and List-II as (i), (ii), (iii), (iv); options look like "1-iii, 2-i, 3-iv, 4-ii".
- For statement questions, options look like "1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3".
- Assertion–Reason options must be exactly these four (in English and Hindi):
  "Both Assertion and Reason are true, and Reason is the correct explanation of Assertion" /
  "अभिकथन और कारण दोनों सही हैं तथा कारण, अभिकथन की सही व्याख्या है"
  "Both Assertion and Reason are true, but Reason is not the correct explanation of Assertion" /
  "अभिकथन और कारण दोनों सही हैं, परंतु कारण, अभिकथन की सही व्याख्या नहीं है"
  "Assertion is true, but Reason is false" / "अभिकथन सही है, परंतु कारण गलत है"
  "Assertion is false, but Reason is true" / "अभिकथन गलत है, परंतु कारण सही है"
  Write the stem as "Assertion: …\nReason: …\nSelect the correct answer:" (Hindi: "अभिकथन: …\nकारण: …\nसही उत्तर चुनिए:").
- Explanation: 2–4 sentences. Say why the answer is right AND why the wrong options or statements are wrong
  (or add one related high-yield fact).
- Never build a question whose answer depends on a speculative or minority view (for example "some archaeologists suggest…"). Use only facts found in NCERT or standard textbooks.
- Where it fits naturally, add a Jharkhand angle (sites, tribes, dynasties, places in Jharkhand). JPSC likes this.

=== HINDI RULES ===
- The Hindi stem, options and explanation must say exactly what the English says, with the same numbers.
- Use standard exam Hindi as in JPSC/UPSC Hindi papers: निम्नलिखित, उपर्युक्त, कथन, सुमेलित, कूट, अभिकथन, कारण.
  Statement ending: "उपर्युक्त में से कौन-सा/से कथन सही है/हैं?"
- Standard Hindi spellings of names (मोहनजोदड़ो, कालीबंगा, अशोक, चंद्रगुप्त, अलाउद्दीन खिलजी).
- Never put English words inside a Hindi sentence, or Hindi words inside an English sentence or option.
- Keep numerals as 1, 2, 3 in both languages.

=== OUTPUT FORMAT (follow exactly; my script parses it) ===
Line 1:  ## Set <NN> — <Chapter name from my message>
Line 2:  PYQ: <x> | Modelled: <y> | Original: <z> | Easy 5 · Medium 13 · Hard 7
Line 3:  (empty)
Then ONE fenced code block that starts with ```json and ends with ```, containing ONE valid JSON array of 25 objects.
No text, comments or trailing commas inside the block. No text after the block.

Each object has exactly these keys, in this order:
  "id", "set", "chapter", "subtopic",
  "questionText", "questionText_hi",
  "optionA", "optionB", "optionC", "optionD",
  "optionA_hi", "optionB_hi", "optionC_hi", "optionD_hi",
  "correctAnswer", "explanation", "explanation_hi", "difficulty", "questionType"
plus, ONLY for PRACTICE questions modelled on a PYQ:  "modelledOn"
plus, ONLY for PYQ questions:  "year" (number), "pyqExam", "pyqPaper", "pyqQuestionNo" (number, if known), "pyqSource" (URL), "pyqVerified": false

Values:
  id:            jpsc-hist-<anc|med|mod>-s<NN>-q<NN>   e.g. jpsc-hist-anc-s03-q01 … jpsc-hist-anc-s03-q25
  set:           the set number as a number (3, not "03")
  chapter:       the chapter name from my message
  subtopic:      a short specific subtopic, e.g. "Harappan trade — Meluhha"
  correctAnswer: "A" | "B" | "C" | "D"
  difficulty:    "Easy" | "Medium" | "Hard"
  questionType:  "PYQ" | "PRACTICE"
  Use \n for line breaks inside statement and list questions.

Example of ONE object (format only, do not reuse its content):
{"id":"jpsc-hist-anc-s02-q11","set":2,"chapter":"Indus Valley Civilization","subtopic":"Kalibangan","questionText":"Which of the following features are associated with Kalibangan?\n1. A ploughed field of the pre-Harappan phase\n2. Fire altars\n3. A dockyard\nSelect the correct answer using the code given below:","questionText_hi":"निम्नलिखित में से कौन-सी विशेषताएँ कालीबंगा से संबंधित हैं?\n1. पूर्व-हड़प्पा चरण का जुता हुआ खेत\n2. अग्नि-वेदिकाएँ\n3. गोदी (डॉकयार्ड)\nनीचे दिए गए कूट का प्रयोग कर सही उत्तर चुनिए:","optionA":"1 only","optionB":"1 and 2 only","optionC":"2 and 3 only","optionD":"1, 2 and 3","optionA_hi":"केवल 1","optionB_hi":"केवल 1 और 2","optionC_hi":"केवल 2 और 3","optionD_hi":"1, 2 और 3","correctAnswer":"B","explanation":"Kalibangan (Hanumangarh, Rajasthan) shows a furrowed field from its pre-Harappan level and rows of fire altars in the Harappan phase. The dockyard is associated with Lothal in Gujarat.","explanation_hi":"कालीबंगा (हनुमानगढ़, राजस्थान) के पूर्व-हड़प्पा स्तर से जुता हुआ खेत और हड़प्पा चरण से अग्नि-वेदिकाओं की पंक्तियाँ मिली हैं। गोदी गुजरात के लोथल से संबंधित है।","difficulty":"Medium","questionType":"PRACTICE","modelledOn":"UPSC/State PCS site-feature pattern"}

=== ALREADY COVERED (do not repeat these facts at the same angle) ===
Ancient Set 01 (Pre-historic): Bhimbetka (Raisen, UNESCO 2003, Wakankar 1957); Robert Bruce Foote at Pallavaram 1863;
Burzahom pit-dwellings and dog burials; Chirand bone tools; Utnur, Sanganakallu, Kupgal ash mounds; Mehrgarh location
and early farming; sequence of Stone Age tool types; Bagor, Langhnaj, Adamgarh as Mesolithic sites and early domestication;
Sarai Nahar Rai, Mahadaha, Damdama (Pratapgarh); Hathnora 'Narmada Man'; Ahar–Banas and Jorwe cultures, Inamgaon urn
burials; Isko rock art (Hazaribagh); Attirampakkam, Soan, Hunsgi; Koldihwa and Mahagara (Belan valley rice);
Daojali Hading, Piklihal, Gufkral; Patne ostrich eggshell; South Indian megaliths; Nevasa 'Nevasian'; OCP and Copper Hoards;
general features of the Neolithic.
Ancient Set 02 (IVC sites and town planning): no palaces or temples, male and female deities, no chariots (UPSC 2013);
Sohgaura not Harappan (UPSC 2019); Dholavira water management (UPSC 2021), Khadir bet, signboard, UNESCO 2021;
excavators Sahni, Banerji, S.R. Rao, R.S. Bisht; sites and rivers (Ravi, Bhogavo, Sutlej, Ghaggar); citadel and lower town,
Dholavira three-fold plan; Chanhudaro bead workshop and no citadel; boundary sites Manda, Daimabad, Alamgirpur, Sutkagendor;
Surkotada (Gujarat) and debated horse bones; Great Bath details; Kalibangan ploughed field and fire altars;
covered drains and 1:2:4 bricks; no iron, bronze known; order of excavation; Mohenjo-daro in Larkana; Lothal dockyard and
Persian Gulf seal; Rakhigarhi (Hisar) and the 2019 DNA study; phases (Mehrgarh, Kot Diji, Mature, Cemetery-H);
Banawali terracotta plough; dancing girl, priest-king, Harappa torso; Kot Diji as Early Harappan type site;
Harappa 'Granary'; why the name 'Harappan civilization'.
Ancient Set 03 (IVC economy, trade, script, religion, decline): secular character and cotton (UPSC 2011); crops, rice at Lothal/Rangpur, no sugarcane;
Shortughai canals; cow absent on seals; raw-material sources (lapis, copper, shell, carnelian); carnelian heating, faience, lost-wax;
spindle-whorls/scales/houses inference question; chert weights binary/decimal; clay sealings; steatite square seals and unicorn;
script signs, direction, longest 26 signs, boustrophedon, no bilingual; Meluhha, Dilmun, Magan, haja-bird; boats at Mohenjo-daro and Lothal;
nickel in Omani copper, black-clay jar in Oman; barter; Pashupati seal; no temples, mother goddess, tree worship, ring stones;
fire altars at Lothal/Banawali, plant-from-womb seal; burials (R-37 coffin, Lothal double, Kalibangan symbolic, Surkotada pot);
decline theories and proponents (Wheeler, Fairservis, Raikes–Dales, Stein–Ghosh, Ratnagar, Lambrick, M.R. Sahni); Cunningham 1875, Marshall 1931, Dales 1964.
Ancient Set 04 (Rigvedic age): 10 mandalas/1,028 hymns, family books 2–7; mandala contents (3 Gayatri, 7 Vasishtha/Dasarajna, 9 Soma, 10 Purusha/Nasadiya/Nadi Sukta);
Purusha Sukta and RV 9.112 occupational fluidity; Sindhu most mentioned river (UPSC 1996); ancient river names Vitasta, Asikni, Parushni, Vipash;
Rigvedic geography (Kubha, Suvastu, Krumu, Gomati, Mujavant); Dasarajna details; Panchajanas, Panis, Dasas/Dasyus, loanwords;
Sabha judicial; Sabha–Samiti daughters of Prajapati; Vidatha, rajan, bali, no standing army; Vrajapati, Kulapa, Gramani, Spasha;
jana 275 times / no janapada; Lopamudra (UPSC 1995); women and society; gavishti, aghanya, duhitri, gomat; yava, ayas, nishka;
dasis as domestic slaves; dharma and rita (UPSC 2011); Indra, Agni, Varuna, Pushan; Boghaz-Koi deities; nature of worship;
Rigvedic vs Harappan (UPSC 2017, answer 1 only); chronology to the Later Vedic shift; Jones 1786, Max Muller 1849, Winckler 1906, UNESCO 2007.
Ancient Set 05 (Later Vedic): Samaveda/Udgatri, Yajurveda Shukla–Krishna, Vedatrayi; Brahmanas of each Veda (Taittiriya, Shatapatha); Brahmanas/Aranyakas, Shruti vs Smriti;
Nachiketa–Yama in Katha (UPSC 1997); parables in Upanishads (UPSC 2024); Satyameva Jayate from Mundaka (UPSC 2014); Yajnavalkya–Gargi–Maitreyi, karma doctrine;
six Vedangas; Kalpa Sutras incl. Shulva geometry; six darshanas, Lokayata–Kapalika (UPSC 2014), founders, Sankhya (UPSC 2013), school doctrines;
PGW and krishna ayas at Atranjikhera/Jakhera, vrihi and godhuma; Videgha Mathava and Sadanira, Kuru-Panchala, Aitareya dasyus;
agrarian shift and iron; dvija, gotra exogamy, women and Shudras; Jabala Upanishad four ashramas; eight marriages; sanskaras;
Rajasuya, Ashvamedha, Vajapeya, Agnihotra; ratnins; Prajapati, Rudra, Vishnu, Pushan of Shudras; literature chronology; Dara Shukoh Sirr-i-Akbar 1657.
Ancient Set 06 (Buddhism): four great events, places and symbols; Alara Kalama, Uddaka, Niranjana, Shravasti rainy seasons; kingdoms of the Buddha (Kosala, Magadha);
Four Noble Truths, Pratityasamutpada, Anatta; Eightfold Path and Middle Path; Nirvana vs Parinirvana; four councils (order, presidents, patrons, outcomes);
Yamaka in Abhidhamma; Khuddaka Nikaya, Vinaya, Milindapanha, Dipavamsa/Mahavamsa; Mahayana features (UPSC 2019); Theravada, Vajrayana, Sitagarha/Bahoranpur (Hazaribagh);
Maitreya (UPSC 2018); Avalokiteshvara, Manjushri, Vajrapani; Sautrantika/Sammitiya/Sarvastivada (UPSC 2017); Sthaviravadins/Lokottaravadins (UPSC 2020);
Nagarjuna Madhyamaka; Parivrajaka/Shramana/Upasaka (UPSC 2018); chaitya, vihara, upasampada, pavarana; Mahapajapati Gotami; Pala patronage;
reasons for Buddhism's popularity and decline; chronology Lumbini pillar, Buddhacharita, Kannauj assembly 643, Vikramashila.
Ancient Set 07 (Jainism, Ajivikas, Charvaka): 24 Tirthankaras, Rishabhanatha, Parshvanatha; Mahavira's life (Kundagrama, Jrimbhikagrama, Pava); Triratna, Pancha Mahavrata;
Anekantavada, Syadvada, Sallekhana; Digambara/Shvetambara split, Bhadrabahu, Sthulabhadra; Jain councils (Pataliputra, Vallabhi), Agamas, Kalpasutra;
royal patrons (Chandragupta, Samprati, Kharavela, Amoghavarsha, Solankis, Dilwara); Shravanabelagola, Parasnath/Sammed Shikharji (Marang Buru);
Ajivikas (Makkhali Gosala, Niyati, Barabar caves); Charvaka/Lokayata materialism; Jainism vs Buddhism comparisons.
Ancient Set 08 (Mahajanapadas): 16 Mahajanapadas lists and capitals, Assaka, Kalinga not listed (CAPF 2020), Vajji oligarchy, Santhagara, rise of Magadha (iron, elephants), Bimbisara, Ajatashatru (Vassakara, Rathamusala), Udayin and Pataliputra,
Shishunaga and Avanti, Mahapadma Nanda (Hathigumpha), Darius I and Kharoshthi, Herodotus 20th satrapy, Nandas at Alexander's time (UPSC 2000), Ambhi/Porus/Hyphasis/Malloi, Second Urbanisation, NBPW, gahapati/setthi/shreni, punch-marked coins, gramabhojaka.
Ancient Set 09 (Mauryan rulers & edicts): Sandrocottus, Mudrarakshasa, Junagadh/Pushyagupta, Seleucus treaty, Deimachus/Dionysius, Bindusara and Antiochus, Kalinga A–R (UPSC 2000), Dhamma, RE I/II/V/XII/XIII themes, Dhamma-mahamattas,
Separate Kalinga Edicts, Rummindei (APPSC 2024), Nigalisagar, Allahabad-Kosam Queen's Edict, Gujarra (MPPSC), Bhabru, Kanganahalli (UPSC 2019), scripts by site, Prinsep (UPSC 2016), Kalsi (CDS 2025), RE XIII Greek kings, Atavikas.
Ancient Set 10 (Mauryan administration, art & decline): Arthashastra statecraft (NDA 2022), Saptanga, slavery in Arthashastra (UPSC 2022), Samaharta/Sannidhata/Sitadhyaksha/Panyadhyaksha, Pradeshika-Rajuka-Yukta (UPSC 2025), provinces and courts,
spies (Samstha/Sanchara, Pativedakas), Megasthenes' city and army boards, no slaves (JPSC 2025), seven classes, Bhaga/Sita/Pranaya/Vishti, state monopolies, Akaradhyaksha/Lakshanadhyaksha/Shulkadhyaksha/Navadhyaksha, Sohgaura and Mahasthan,
Kumrahar/Bulandibagh (CAPF 2021), Sarnath/Rampurva/Didarganj/Dhauli, Sarnath capital details, monolithic pillars and Lomas Rishi (GPSC 2026), Barabar/Nagarjuni, Ashokan vs Achaemenid pillars, decline theories, Brihadratha.
Ancient Set 11 (Shungas to Parthians): Pushyamitra and Dhanadeva's Ayodhya inscription, Satavahanas as Andhras (CAPF 2021), Heliodorus/Patanjali/Bharhut, dynasty founders, Kanvas, Nashik prashasti, Gautamiputra (SSC 2024), Satavahana grants and coins,
Hala/Naganika/Yajna Sri, Prakrit and Buddhism, Hathigumpha (Tramira 113 years, CDS 2023; Bharatavarsha, MPPSC 2026), Demetrius/Menander, Indo-Greek coins, Milindapanha (UPPSC 2023), Shaka branches and Kshatrapas, Rudradaman's Junagadh, Gondophares, satrap/dvairajya/strategos.
Ancient Set 12 (Kushanas, art & trade): Kujula/Vima, Kanishka's court, Shaka era and capitals, Rabatak (NDA 2023), Gandhara vs Mathura vs Amaravati, Mat statues (NDA 2023), Periplus and Pliny, Arikamedu/Muziris/Barygaza/Tamralipti, Roman coins,
guild endowments (Ushavadata), crafts, Sarthavaha/Shreshthi/Nigama, Kushana and Satavahana coinage, Manusmriti, guilds (UPSC 2012), Stridhana, Sushruta, Charaka 120 chapters (UPPSC 2023), Natyashastra/Kamasutra, Kushana coin deities, Kushana chronology.
Ancient Set 13 (Gupta rulers & administration): Sri Gupta to Chandragupta I, Prayag Prashasti policies, Samudragupta's coins and Meghavarna, Harishena (NDA 2023), Chandragupta II alliances and Shaka conquest, APPSC 2024 statements, Mehrauli pillar, Navaratnas, Fa-Hien (UPSC 2025),
Kumaragupta and Nalanda, Skandagupta (Bhitari, Junagadh), Hunas (WBCS 2024), bhukti/vishaya/vithi, officials (Pustapala), land types (kshetra, khila), agrahara, coinage, vishti (UPSC 2019), bhaga/bhoga/hiranya/uparikara, ports (UPSC 2020), feudal tendencies, society, Eran 510.
Ancient Set 14 (Gupta culture, Harsha, Pallavas, Chalukyas): Kalidasa's works, Vishakhadatta/Shudraka/Bharavi/Dandin, Puranas (panchalakshana), kulyavapa (UPSC 2020), land units, Panini/Amarasimha/Kalidasa (UPSC 2020), Aryabhata, Varahamihira/Brahmagupta/Vagbhata/Palakapya,
gravitation (UPSC 1995), zero and Gwalior, Harsha's move to Kannauj, Banabhatta and assemblies, Shashanka/Bhaskaravarman/Grahavarman/Dhruvasena II, Narmada (UPSC 2003), Hiuen Tsang's account, Maukharis, Aihole, Pulakeshin I/II, Mahendravarman titles (CAPF 2025), Narasimhavarman I, Vakatakas, after Harsha, Appar.
Ancient Set 15 (Sangam age): three Sangams, Ettuthogai/Pattuppattu/Kilkanakku, Tolkappiyam (CAPF 2022), Tirukkural, Silappadikaram/Manimekalai (Gajabahu), Muvendar capitals/ports/emblems, Karikala/Nedunchezhiyan/Senguttuvan/Kopperuncholan, Chera capital (BPSC 2024), tinai,
ports (UPSC 2023), Roman coins, social classes and women poets, irai/ulgu/markets, nadukal, Tamil-Brahmi and Keeladi, varna known (UPSC 2022), Murugan/Korravai/ananku, Velir, economy, Pattuppattu poems, Kalabhras, oral composition, Ashoka's RE II, chronology.
Ancient Set 16 (Art & architecture: stupas, caves, painting, sculpture): stupa origin (UPSC 2023), stupa parts, Sanchi/Bharhut/Amaravati, Pandavleni (Nashik), Bhaja/Karla/Kanheri, cave complexes by religion, Waghora (UPSC 2021), Ajanta vs Mahabalipuram (UPSC 2016),
Ajanta phases, Ajanta cave-wise murals, Padmapani (UPSC 2017), Lepakshi murals (UPSC 2013), tempera technique, Ellora (Vishvakarma, Jain caves), Elephanta Pashupata (CDS 2018), Trimurti, Udayagiri–Khandagiri, Bagh, sculpture stone media, halo/drapery comparison, Sarnath Buddha mudra, chronology.
Ancient Set 17 (Temples, iconography, universities): Nagara/Dravida/Vesara (UPSC 2012), Panchayatana (UPSC 2014), temple parts, Nagara sub-types, Gupta temples (Deogarh, Bhitargaon, Sanchi 17, Tigawa), Ganga-Yamuna doorways, Pallava stages, Arjuna's Penance, Chalukya Aihole/Badami/Pattadakal,
Kailasa excavation, Bhumisparsha (UPSC 2012), mudras, Nataraja and Vishnu iconography, Natyashastra (rasa, abhinaya), music treatises, Vikramashila (BPSC 2023), Taxila/Nalanda/Vikramashila/Vallabhi, Nalanda library, Taxila teaching, Yijing at Vallabhi, regional Nagara schools, ghatikas, Dravida spread (NDA 2013).
Ancient Set 18 (Revision, prehistory to Mauryas): Burzahom/Chandraketugarh/Ganeshwar (UPSC 2021), Navdatoli and Malwa ware, Bori/Didwana, Daimabad/Allahdino/Rojdi/Sanauli, Harappan civic uniformity, carnelian and shell crafts, Vipasha-Shutudri and Vinashana, Neti Neti and Panchakosha,
council venues (NDA 2015), Jain substances and karma, Mahajanapada NOT-correct, Prasenajit/Udayana/Pradyota/Brahmadatta, NBPW and ring wells, South Indian megaliths and iron, Hallur, RE XII (UPSC 2020), Dhamma (NDA 2021), rock edict sites (UPSC 2022), Schism/Queen's edicts, adhyakshas, Hellenistic envoys, Parkham Yaksha, Nearchus.
(Add the subtopics of each new set here when you start a fresh chat.)

Reply only with "Ready. Send the first set name." to this message.
````

---

## Prompt 2: Set list (send one line per message)

Copy one line at a time. Each line already names the chapter and the subtopics Gemini must cover.

### Ancient India (`Ancient India.md`): Sets 03–20

```text
Ancient India — Set 03 — Chapter: Indus Valley Civilization — Subtopics: agriculture and crops (wheat, barley, rice at Lothal/Rangpur, cotton), animals, crafts, standardized weights (binary/decimal), seals (shapes, unicorn, materials), script (direction, signs, undeciphered), trade (Meluhha, Dilmun, Magan, Shortughai, lapis, Khetri copper), religion (Pashupati seal, mother goddess, fire altars, tree and animal worship), burials, causes of decline (theories and their proponents).
Ancient India — Set 04 — Chapter: Vedic period — Subtopics: Rigveda (mandalas, family books, Purusha Sukta, Gayatri Mantra), Rigvedic geography and old river names (Sapta Sindhu, Parushni, Vitasta, Asikni, Shutudri, Sarasvati), tribes and the Battle of Ten Kings, polity (rajan, sabha, samiti, vidatha, gana, bali), society and family, economy (cattle, gavishti), Rigvedic gods (Indra, Agni, Varuna, Soma), Rigvedic vs Harappan comparison.
Ancient India — Set 05 — Chapter: Vedic period — Subtopics: Later Vedic Samhitas, Brahmanas, Aranyakas, Upanishads and their teachings, Vedangas, six schools of philosophy and founders, PGW and iron, expansion to the Ganga valley, varna and gotra, four ashramas, eight forms of marriage, sanskaras, royal sacrifices (Rajasuya, Ashvamedha, Vajapeya), ratnins, Later Vedic gods (Prajapati, Vishnu, Rudra), Satyameva Jayate source.
Ancient India — Set 06 — Chapter: Buddhism & Jainism — Subtopics: Buddhism only: life of the Buddha and the four great events and places, Four Noble Truths, Eightfold Path, the four Buddhist councils (place, patron, president, outcome), Tripitaka and Pali texts, Hinayana/Mahayana/Vajrayana, Bodhisattvas, sects (Sarvastivada, Sautrantika, Sammitiya), Buddhist terms (vihara, chaitya, sangha, upasaka, parivrajaka), royal patrons, decline of Buddhism.
Ancient India — Set 07 — Chapter: Buddhism & Jainism — Subtopics: Jainism: Rishabhanatha, Parshvanatha, Mahavira (life, places, titles), Triratna, five vows, anekantavada and syadvada, Jain councils (Pataliputra, Vallabhi), Shvetambara and Digambara, Agamas, royal patrons (Chandragupta Maurya, Kharavela, Chalukyas), Jain sites incl. Parasnath/Sammed Shikhar in Jharkhand, Shravanabelagola; also Ajivikas (Makkhali Gosala) and Charvaka/Lokayata; comparison of Buddhism and Jainism.
Ancient India — Set 08 — Chapter: Mahajanapadas — Subtopics: the 16 Mahajanapadas and their capitals (Anguttara Nikaya), republics (Vajji, Mallas, Shakyas, Licchavis), rise of Magadha and reasons, Haryanka (Bimbisara, Ajatashatru, Udayin), Shishunaga, Nandas (Mahapadma), Persian invasion (Darius, Gandhara satrapy, Kharoshthi), Alexander (Hydaspes, Porus, return), Second Urbanisation, NBPW, punch-marked coins, Rajgir and Pataliputra.
Ancient India — Set 09 — Chapter: Mauryan Empire — Subtopics: Chandragupta Maurya (sources, Seleucus treaty, Megasthenes, Jain tradition), Bindusara, Ashoka (accession, Kalinga war, Dhamma and its features), Major Rock Edicts (contents of key edicts, e.g. RE XIII), Pillar Edicts, Minor Rock Edicts (Maski, Gujarra naming Ashoka), Bhabru, Kandahar bilingual, scripts used, James Prinsep, Dhamma mahamattas.
Ancient India — Set 10 — Chapter: Mauryan Empire — Subtopics: administration (Arthashastra, saptanga theory, officials: samaharta, sannidhata, rajuka, pradeshika, yukta), Megasthenes' Indica (seven castes, city administration committees), revenue and economy, state control of crafts, espionage, Mauryan art (pillars and capitals, Sarnath lion capital, Rampurva bull, Didarganj yakshi, Barabar caves for Ajivikas, Lomas Rishi), Sohgaura and Mahasthan inscriptions, causes of decline.
Ancient India — Set 11 — Chapter: Post-Mauryan — Subtopics: Shungas (Pushyamitra, Heliodorus pillar at Besnagar, Patanjali), Kanvas, Satavahanas (Gautamiputra Satakarni, Nashik prashasti, matronymics, land grants, Prakrit, Gatha Saptashati), Chedi king Kharavela and the Hathigumpha inscription, Indo-Greeks (Demetrius, Menander/Milindapanho, bilingual coins), Shakas (Western Kshatrapas, Rudradaman's Junagadh inscription in Sanskrit), Parthians (Gondophares, St Thomas).
Ancient India — Set 12 — Chapter: Post-Mauryan — Subtopics: Kushanas (Kujula, Vima Kadphises gold coins, Kanishka, Shaka era 78 CE, Fourth Buddhist Council, Rabatak inscription, court figures Ashvaghosha, Nagarjuna, Charaka, Vasumitra), Gandhara, Mathura and Amaravati art schools, Indo-Roman trade (Periplus, Arikamedu, Muziris, pepper, Roman coins), guilds (shreni), Manusmriti, Sushruta, coinage.
Ancient India — Set 13 — Chapter: Gupta age — Subtopics: origin and early rulers, Chandragupta I (Licchavi marriage, Gupta era 319–20 CE), Samudragupta (Prayag prashasti by Harishena, conquests, Ashvamedha, veena coins), Chandragupta II (Shaka conquest, Mehrauli iron pillar, navaratnas, Fa-Hien), Kumaragupta (Nalanda), Skandagupta (Huns, Junagadh inscription, Sudarshana lake), administration (bhukti, vishaya), land grants and agrahara, coins (dinara), feudal tendencies.
Ancient India — Set 14 — Chapter: Gupta age and post-Gupta — Subtopics: Gupta literature (Kalidasa's works, Vishakhadatta, Shudraka, Amarasimha, Puranas), science (Aryabhata, Varahamihira, Brahmagupta, decimal and zero), Harsha (Pushyabhuti, Kannauj, Banabhatta's Harshacharita, Hiuen Tsang, Prayag and Kannauj assemblies, Nalanda, defeat by Pulakeshin II), Shashanka of Gauda, Maukharis, Pallavas (Mahendravarman, Narasimhavarman), Chalukyas of Badami (Pulakeshin II, Aihole inscription by Ravikirti), land measures (kulyavapa, dronavapa).
Ancient India — Set 15 — Chapter: Sangam age — Subtopics: the three Sangams (place, patrons), Tolkappiyam, Ettuthogai and Pattuppattu, Tirukkural, the epics Silappadikaram and Manimekalai, Cheras/Cholas/Pandyas (capitals, emblems, ports: Muziris, Tondi, Puhar, Korkai, Uraiyur, Madurai), Karikala Chola, Senguttuvan, the five tinai landscapes, society (velalar, ulavar, panar), Sangam polity terms, Tamil-Brahmi, Indo-Roman links in the south, hero stones.
Ancient India — Set 16 — Chapter: Art & Architecture — Subtopics: stupas (Sanchi, Bharhut, Amaravati, Nagarjunakonda; parts: anda, harmika, chhatra, vedika, torana), rock-cut architecture (Barabar, Bhaja, Karla, Kanheri, Ajanta, Ellora, Elephanta, Udayagiri–Khandagiri), Ajanta paintings (themes, periods, technique), Bagh caves, sculpture schools compared (Gandhara, Mathura, Amaravati, Sarnath Gupta).
Ancient India — Set 17 — Chapter: Art & Architecture — Subtopics: temple styles (Nagara, Dravida, Vesara and their parts: shikhara, vimana, gopuram, mandapa, garbhagriha), Gupta temples (Deogarh Dashavatara, Bhitargaon, Sanchi Temple 17, Tigawa), Pallava (Mahabalipuram rathas, Shore Temple, Arjuna's Penance, Kailasanatha at Kanchi), Chalukya (Aihole, Badami, Pattadakal), Rashtrakuta Kailasa temple at Ellora, iconography and mudras, Natyashastra and classical performing-arts roots, ancient universities (Nalanda, Vikramashila, Taxila, Vallabhi).
Ancient India — Set 18 — Chapter: Mixed revision (Prehistory to Mauryas) — Subtopics: a balanced mix from prehistory, IVC, Vedic, Buddhism and Jainism, Mahajanapadas and Mauryas, using NEW facts and angles not in the ALREADY COVERED list; at least 6 real PYQs from UPSC/JPSC/BPSC on these chapters.
Ancient India — Set 19 — Chapter: Mixed revision (Post-Mauryan to Harsha) — Subtopics: a balanced mix from post-Mauryan dynasties, Kushanas, Guptas, Harsha, Sangam age and art and architecture, using NEW facts and angles; at least 6 real PYQs.
Ancient India — Set 20 — Chapter: Mixed revision (whole Ancient India + Jharkhand angle) — Subtopics: whole-unit revision with 'exam-day' difficulty; include ancient Jharkhand (Jharkhand in ancient texts e.g. 'Kark Khand'/forest tracts, Magadha's control of the region's iron and forests, Jain Parasnath, Itkhori's Buddhist–Jain–Hindu remains, early tribal society), sources of ancient history (inscriptions, coins, foreign accounts), important eras (Vikram 57 BCE, Shaka 78 CE, Gupta 319 CE).
```

### Medieval India (`Medieval India.md`): Sets 01–16

```text
Medieval India — Set 01 — Chapter: Arab & Turk invasions (with early medieval kingdoms) — Subtopics: Tripartite struggle for Kannauj (Palas, Pratiharas, Rashtrakutas), Palas (Dharmapala, Vikramashila), Rajput origins, Cholas (Rajaraja I, Rajendra I, naval expeditions, Uttaramerur inscriptions and village assemblies, Brihadeshwara), Arab conquest of Sindh (Muhammad bin Qasim, 712), Mahmud of Ghazni (raids, Somnath, Al-Biruni's Kitab-ul-Hind, Firdausi), Muhammad Ghori (Tarain 1191/1192, Chandawar 1194), Kalhana's Rajatarangini.
Medieval India — Set 02 — Chapter: Delhi Sultanate — Subtopics: Mamluk/Slave dynasty: Qutbuddin Aibak, Iltutmish (iqta, Turkan-i-Chahalgani, silver tanka and copper jital, investiture from the Abbasid Caliph), Razia, Nasiruddin Mahmud, Balban (theory of kingship, sijda and paibos, diwan-i-arz, blood and iron), Mongol threat, Minhaj-us-Siraj's Tabaqat-i-Nasiri.
Medieval India — Set 03 — Chapter: Delhi Sultanate — Subtopics: Khaljis (Jalaluddin, Alauddin: market control, price regulation, officers shahna-i-mandi and diwan-i-riyasat, land revenue at half, dagh and huliya, conquests, Malik Kafur, Mongol defence, Siri), Tughlaqs (Ghiyasuddin, Muhammad bin Tughlaq: capital shift to Daulatabad, token currency, Khurasan and Qarachil expeditions, doab taxation, Ibn Battuta; Firoz Shah: canals, jizya, Diwan-i-Khairat, slaves, Kotla), Timur's invasion 1398.
Medieval India — Set 04 — Chapter: Delhi Sultanate — Subtopics: Sayyids, Lodis (Bahlul, Sikandar: gaz-i-Sikandari, Agra; Ibrahim), central administration (wazir, diwan-i-insha, diwan-i-risalat, sadr-us-sudur), iqta system and its evolution, taxes (kharaj, jizya, khams, zakat), architecture (Quwwat-ul-Islam, Qutb Minar, Alai Darwaza, true arch and dome, Tughlaqabad), Amir Khusrau, Ziauddin Barani, regional kingdoms (Bengal, Jaunpur, Malwa, Gujarat, Kashmir's Zain-ul-Abidin, Orissa Gajapatis).
Medieval India — Set 05 — Chapter: Vijayanagara & Bahmani kingdoms — Subtopics: Vijayanagara founding (Harihara and Bukka, 1336), four dynasties (Sangama, Saluva, Tuluva, Aravidu), Krishnadevaraya (Amuktamalyada, Ashtadiggajas, taxation), Battle of Talikota 1565, nayankara and amaram, ayagar system, foreign travellers (Nicolo Conti, Abdur Razzaq, Domingo Paes, Fernao Nuniz, Barbosa), Hampi architecture (Vitthala, Virupaksha, Hazara Rama, kalyana mandapa, Raya gopurams), economy and temples.
Medieval India — Set 06 — Chapter: Vijayanagara & Bahmani kingdoms — Subtopics: Bahmani kingdom (Alauddin Hasan Bahman Shah 1347, Gulbarga and Bidar, Firoz Shah Bahmani, Mahmud Gawan and his madrasa), the five Deccan Sultanates (Bijapur, Golconda, Ahmadnagar, Berar, Bidar) and founders, Ibrahim Adil Shah II (Kitab-i-Nauras), Gol Gumbaz, Charminar, Golconda diamonds, Afanasy Nikitin, Chand Bibi, Kakatiyas and the port of Motupalli, Hoysalas, Yadavas, Kakatiya–Vijayanagara conflicts in the Raichur doab.
Medieval India — Set 07 — Chapter: Bhakti & Sufi movements — Subtopics: Bhakti: Alvars and Nayanars, Shankaracharya (Advaita, mathas), Ramanuja (Vishishtadvaita), Madhva (Dvaita), Nimbarka, Vallabha (Pushtimarg), Ramananda, Kabir, Ravidas, Dadu, Chaitanya, Shankaradeva (Assam, namghar), Mirabai, Surdas, Tulsidas, Maharashtra saints (Jnaneshwar, Namdev, Eknath, Tukaram, Warkari), Basavanna and Virashaivas.
Medieval India — Set 08 — Chapter: Bhakti & Sufi movements — Subtopics: Sufism: silsilas (Chishti, Suhrawardi, Naqshbandi, Qadiri, Firdausi, Shattari) and founders in India, Moinuddin Chishti, Nizamuddin Auliya, Bakhtiyar Kaki, Baba Farid, Sheikh Salim Chishti, Sufi terms (khanqah, sama, pir, murid, wali, silsila, wahdat-ul-wujud), Sikhism: Guru Nanak to Guru Gobind Singh (key works and events), Adi Granth, Khalsa 1699, Banda Bahadur.
Medieval India — Set 09 — Chapter: Mughal Empire — Subtopics: Babur (First Panipat 1526, Khanwa, Chanderi, Ghaghra, tulughma, Baburnama in Turki), Humayun (Chausa, Kannauj, exile, return), Sher Shah Suri (administration, rupiya, Grand Trunk Road, sarais, land survey, Sasaram tomb, Rohtasgarh), Akbar (Bairam Khan, Second Panipat, conquests, Rajput policy, abolition of jizya and pilgrim tax, Ibadat Khana, Mahzar 1579, Din-i-Ilahi, sulh-i-kul, Fatehpur Sikri, Abul Fazl's Akbarnama and Ain-i-Akbari).
Medieval India — Set 10 — Chapter: Mughal Empire — Subtopics: Jahangir (Nur Jahan, Sir Thomas Roe, chain of justice, painting), Shah Jahan (Taj Mahal, Shahjahanabad, Peacock Throne, war of succession), Aurangzeb (Deccan policy, jizya reimposed, Sikh and Rajput relations, Fatawa-i-Alamgiri), later Mughals, Nadir Shah 1739, Ahmad Shah Abdali, Mughal campaigns in Jharkhand (Kokrah/Khukhra and the Nagvanshi king Durjan Sal, Palamu Cheros and Medini Rai, Daud Khan's Palamu expedition 1660), Mughal decline debates.
Medieval India — Set 11 — Chapter: Mughal Empire — Subtopics: mansabdari (zat and sawar, du-aspa sih-aspa), jagirdari vs zamindari, Todar Mal's zabt/dahsala, revenue terms (polaj, parauti, chachar, banjar), provincial administration (subadar, diwan, faujdar, kotwal, qazi), Mughal painting (Mir Sayyid Ali, Abdus Samad, Mansur, Basawan), architecture (Humayun's tomb, Buland Darwaza, Itimad-ud-Daula, pietra dura), translations (Mahabharata as Razmnama), European travellers (Bernier, Tavernier, Manucci, Hawkins, Roe), economy and trade.
Medieval India — Set 12 — Chapter: Maratha Empire — Subtopics: rise of the Marathas, Shivaji (Afzal Khan, Shaista Khan, Treaty of Purandar 1665, Agra escape, coronation 1674, Ashtapradhan and ministers' roles, revenue, chauth and sardeshmukhi, forts, navy), Sambhaji, Rajaram (Jinji), Tarabai, Shahu, Maratha–Mughal conflict.
Medieval India — Set 13 — Chapter: Maratha Empire — Subtopics: Peshwas (Balaji Vishwanath, Baji Rao I and northern expansion, Balaji Baji Rao), Third Battle of Panipat 1761 (causes, commanders, results), Maratha confederacy (Holkar, Scindia, Gaekwad, Bhonsle of Nagpur), Bargi raids into Bengal, Bihar and the Jharkhand plateau, Mahadji Scindia, Nana Phadnavis, Maratha administration terms (deshmukh, patil, kulkarni).
Medieval India — Set 14 — Chapter: Administration & Culture — Subtopics: medieval regional literature and Persian historiography, music (Tansen, dhrupad, Amir Khusrau's contributions), technology (paper, Persian wheel, gunpowder), coins and weights, glossary of Sultanate and Mughal terms, regional painting (Rajput, Pahari, Deccani), medieval Jharkhand (Nagvanshi dynasty of Chotanagpur, Chero dynasty of Palamu, Ramgarh Raj, Kokrah diamonds, Jharkhand named in Persian sources).
Medieval India — Set 15 — Chapter: Mixed revision (early medieval to Sultanate) — Subtopics: balanced mix with NEW facts and angles; at least 6 real PYQs from UPSC/JPSC/BPSC on these chapters.
Medieval India — Set 16 — Chapter: Mixed revision (whole Medieval India) — Subtopics: whole-unit revision at 'exam-day' difficulty covering Vijayanagara, Bhakti–Sufi, Mughals, Marathas and medieval Jharkhand; at least 6 real PYQs.
```

### Modern India (`Modern India.md`): Sets 01–20

```text
Modern India — Set 01 — Chapter: Advent of Europeans — Subtopics: Portuguese (Vasco da Gama 1498, Almeida's blue-water policy, Albuquerque and Goa 1510, cartaz), Dutch (Pulicat, Nagapatam, Battle of Bedara), English (charter 1600, Hawkins, Roe, Surat, Madras, Bombay, Calcutta, the 1717 farman), French (Pondicherry, Dupleix), Danes (Tranquebar, Serampore), three Carnatic Wars (causes, battles, treaties, Wandiwash 1760).
Modern India — Set 02 — Chapter: British expansion — Subtopics: Bengal (Murshid Quli Khan, Alivardi, Siraj-ud-Daula, Black Hole, Plassey 1757, Mir Jafar, Mir Qasim, Buxar 1764, Treaty of Allahabad 1765, Diwani, dual government), Anglo-Mysore wars (Hyder Ali, Tipu Sultan, treaties of Madras, Mangalore, Seringapatam), Anglo-Maratha wars (Treaty of Salbai, Bassein 1802, third war 1817–18).
Modern India — Set 03 — Chapter: British expansion — Subtopics: Wellesley's Subsidiary Alliance (terms and first states), Dalhousie's Doctrine of Lapse (states annexed), annexation of Awadh 1856, Anglo-Sikh wars and Punjab, Sindh 1843, Anglo-Burmese and Anglo-Afghan wars, land revenue systems (Permanent Settlement 1793, Ryotwari, Mahalwari: regions, architects), drain of wealth, deindustrialisation, commercialisation of agriculture, the British entry into Chotanagpur (1765 Diwani, Captain Camac, Palamu 1771).
Modern India — Set 04 — Chapter: 1857 Revolt — Subtopics: causes (political, economic, social-religious, military, Enfield rifle), Mangal Pandey and Barrackpore, Meerut 10 May 1857, centres and leaders (Delhi–Bahadur Shah II and Bakht Khan, Kanpur–Nana Saheb and Tantia Tope, Lucknow–Begum Hazrat Mahal, Jhansi–Rani Lakshmibai, Bihar–Kunwar Singh, Bareilly–Khan Bahadur Khan, Faizabad–Maulvi Ahmadullah), British officers who suppressed each centre, regions that stayed calm.
Modern India — Set 05 — Chapter: 1857 Revolt — Subtopics: 1857 in Jharkhand (Ramgarh Battalion revolt at Hazaribagh, Ranchi and Doranda, Thakur Vishwanath Shahdeo, Pandey Ganpat Rai, Tikait Umrao Singh and Sheikh Bhikhari, Nilambar and Pitambar of Palamu, Jaimangal Pandey and Nadir Ali, events at Chaibasa, Purulia and Rohini/Deoghar), causes of failure, consequences (Queen's Proclamation 1858, Government of India Act 1858, army reorganisation), historians' interpretations (V.D. Savarkar, S.N. Sen, R.C. Majumdar).
Modern India — Set 06 — Chapter: Socio-religious reforms — Subtopics: Raja Rammohan Roy (Atmiya Sabha, Brahmo Sabha 1828, abolition of sati 1829, Tuhfat-ul-Muwahhidin), Brahmo Samaj splits (Debendranath Tagore, Keshab Chandra Sen, Sadharan Brahmo Samaj), Derozio and Young Bengal, Ishwar Chandra Vidyasagar (widow remarriage 1856, Bethune school), Prarthana Samaj, Arya Samaj (Dayanand Saraswati, Satyarth Prakash, shuddhi, DAV), Ramakrishna Mission (Vivekananda, Chicago 1893), Theosophical Society (Blavatsky, Olcott, Annie Besant).
Modern India — Set 07 — Chapter: Socio-religious reforms — Subtopics: Muslim reform (Sir Syed Ahmad Khan and Aligarh, Deoband, Ahmadiyya, Wahabi movement), Sikh reform (Singh Sabha, Akali movement), Parsi reform, Jyotiba Phule (Satyashodhak Samaj, Gulamgiri), Sri Narayana Guru, Periyar and the Self-Respect movement, Pandita Ramabai, social legislation (Sati 1829, Widow Remarriage 1856, Age of Consent 1891, Sarda Act 1929), education (Macaulay's minute 1835, Wood's Despatch 1854, Hunter Commission 1882), early press and newspapers.
Modern India — Set 08 — Chapter: Tribal & peasant movements — Subtopics: tribal movements of Jharkhand: Paharia revolt, Tilka Manjhi, Chuar rebellion, Tamar rebellion, Kol rebellion 1831–32 (Buddhu Bhagat, the South-West Frontier Agency 1834, Wilkinson Rule), Bhumij revolt 1832–33 (Ganga Narayan Singh), Santhal Hul 1855–56 (Sidhu, Kanhu, Chand, Bhairav, Phulo-Jhano; Bhognadih; outcome: Santhal Parganas district and land protection), Sardari Larai, Birsa Munda's Ulgulan 1899–1900 (Birsait faith, Dombari Buru), CNT Act 1908, Tana Bhagat movement (Jatra Bhagat, 1914).
Modern India — Set 09 — Chapter: Tribal & peasant movements — Subtopics: tribal movements outside Jharkhand (Khond, Rampa 1922 under Alluri Sitarama Raju, Bhil, Koya, Kuki, Naga/Rani Gaidinliu), peasant movements (Indigo revolt 1859–60 and Neel Darpan, Pabna 1873, Deccan riots 1875, Moplah 1921, Eka movement, Bardoli 1928, Tebhaga 1946, Telangana 1946–51), Kisan Sabhas (UP Kisan Sabha 1918, All India Kisan Sabha 1936, Sahajanand Saraswati, N.G. Ranga), early labour movement (N.M. Lokhande, AITUC 1920, Factories Acts).
Modern India — Set 10 — Chapter: Indian National Movement (1885–1947) — Subtopics: pre-Congress associations (Landholders' Society, British Indian Association, Indian Association, Poona Sarvajanik Sabha, Madras Mahajana Sabha, East India Association), founding of the INC 1885 (A.O. Hume, W.C. Bonnerjee, safety-valve theory), early sessions and presidents, moderates' methods and demands, Dadabhai Naoroji and the drain theory, R.C. Dutt, Gokhale, Indian Councils Act 1892.
Modern India — Set 11 — Chapter: Indian National Movement (1885–1947) — Subtopics: partition of Bengal 1905 and the Swadeshi–Boycott movement (national education, Bengal Chemicals, songs and literature), extremists (Lal-Bal-Pal, Aurobindo), Surat split 1907, Muslim League 1906, Morley–Minto reforms 1909, revolutionaries (Anushilan Samiti, Jugantar, Khudiram Bose, Alipore case, India House, Abhinav Bharat), Ghadar Party 1913 and Komagata Maru, Home Rule Leagues 1916, Lucknow Pact 1916, Desher Katha and swadeshi culture.
Modern India — Set 12 — Chapter: Indian National Movement (1885–1947) — Subtopics: Gandhi's early phase (South Africa, Champaran 1917, Ahmedabad mill strike 1918, Kheda 1918), Rowlatt Act and satyagraha 1919, Jallianwala Bagh (Hunter Committee), Khilafat movement, Non-Cooperation Movement (programme, Nagpur session 1920, Chauri Chaura 1922), Swaraj Party, HRA and the Kakori case, Simon Commission 1927–28 and protests, Lala Lajpat Rai.
Modern India — Set 13 — Chapter: Indian National Movement (1885–1947) — Subtopics: Nehru Report 1928, Jinnah's Fourteen Points, Lahore session 1929 and Purna Swaraj, 26 January 1930, Civil Disobedience Movement (Dandi March, Dharasana, Vedaranyam, North-West Frontier and the Khudai Khidmatgars, Peshawar), Round Table Conferences, Gandhi–Irwin Pact 1931, Karachi session and Fundamental Rights resolution, Communal Award and Poona Pact 1932, Bhagat Singh and HSRA, Chittagong armoury raid (Surya Sen).
Modern India — Set 14 — Chapter: Indian National Movement (1885–1947) — Subtopics: Government of India Act 1935 and the 1937 elections, Congress ministries, Haripura and Tripuri sessions (Subhas Bose), Forward Bloc, Ramgarh session 1940 (in Jharkhand, Maulana Azad presiding), August Offer 1940, Individual Satyagraha (Vinoba Bhave, Nehru), Cripps Mission 1942, Quit India Movement (Gowalia Tank, parallel governments: Ballia, Tamluk, Satara; underground leaders), INA and the INA trials, RIN mutiny 1946.
Modern India — Set 15 — Chapter: Indian National Movement (1885–1947) — Subtopics: Wavell Plan and Simla Conference 1945, Cabinet Mission 1946, Direct Action Day, Interim Government, Mountbatten Plan, Indian Independence Act 1947, integration of princely states (Patel, V.P. Menon), Jharkhand's role in the freedom movement (Tana Bhagats in Congress sessions, Ramgarh, Hazaribagh jail and Jayaprakash Narayan's escape 1942), newspapers and their founders, famous slogans and books of the freedom struggle.
Modern India — Set 16 — Chapter: Governor-Generals & Acts — Subtopics: Regulating Act 1773, Pitt's India Act 1784, Charter Acts 1793, 1813, 1833, 1853 (key provisions), Governors-General: Warren Hastings (Rohilla war, Asiatic Society 1784, Supreme Court 1774), Cornwallis (Permanent Settlement, civil services, Cornwallis Code), Wellesley, Lord Hastings, Bentinck (sati, thuggee, Macaulay, English education), Dalhousie (railways 1853, telegraph, post, Doctrine of Lapse, Wood's Despatch).
Modern India — Set 17 — Chapter: Governor-Generals & Acts — Subtopics: Viceroys from Canning to Mountbatten (key events of each: Lytton's Vernacular Press Act and Arms Act, Ripon's local self-government and Ilbert Bill, Curzon's partition and Indian Universities Act, Minto II, Hardinge II and the capital shift 1911, Chelmsford, Irwin, Willingdon, Linlithgow, Wavell), Acts of 1858, 1861, 1892, 1909, 1919 (dyarchy), 1935, 1947, major commissions (Hunter Education 1882, Indian Famine Commissions, Butler Committee 1927, Simon 1927, Sadler), census 1872/1881.
Modern India — Set 18 — Chapter: Mixed revision (Europeans to 1857) — Subtopics: balanced mix with NEW facts and angles; at least 6 real PYQs from UPSC/JPSC/BPSC on these chapters.
Modern India — Set 19 — Chapter: Mixed revision (reforms, tribal and peasant movements, national movement to 1919) — Subtopics: balanced mix with NEW facts and angles; strong Jharkhand component; at least 6 real PYQs.
Modern India — Set 20 — Chapter: Mixed revision (whole Modern India) — Subtopics: whole-unit revision at 'exam-day' difficulty from 1919 to 1947, Governors-General and Acts, and Jharkhand's tribal and freedom history; at least 6 real PYQs.
```

---

## Prompt 2B: Batch mode (3 sets in one message)

Paste the three set lines from Prompt 2 under this message:

```
Generate the following 3 sets one after another. Follow every rule of the master prompt for EACH set separately (25 questions, 5 Easy / 13 Medium / 7 Hard, at least 4 genuine PYQs, full question-type mix, answers balanced across A–D, no speculation, full Hindi).
Output format: for each set, write a heading line "SET NN" and then ONE separate json code block holding only that set's array of 25 objects. Do not merge sets into one array. Do not repeat any question from earlier sets or from the ALREADY COVERED list.
If your reply runs out of space, stop at the end of a complete question object and wait. When I say "continue", resume from the next question of the same set, inside a new json block.

[set line 1]
[set line 2]
[set line 3]
```

## Prompt 3: Fix-up message (if a set comes back wrong)

Send this in the same chat if Gemini breaks the format or the mix:

```text
Your last set does not follow the rules. Problems: <paste the problems Claude or the script reported>.
Regenerate the SAME set number completely, fixing these problems, in exactly the same output format
(heading line, summary line, one ```json block of exactly 25 objects). Do not repeat facts from earlier sets.
```

---

## For Claude: how to verify a Gemini set

1. Run `node "Docs/EXAMS - SUBJECTS/tools/validate-question-sets.mjs" "<unit file>"`. It checks: 25 questions, required keys, `set` numbers, unique ids, near-duplicate stems, Hindi present in every `_hi` field, no Devanagari in English fields, 4 distinct options, difficulty and answer spread, and PYQ metadata.
2. Fact-check every question against the standard references (§2.1 and §7 of `QUESTION_BANK_RULES.md`): the answer, each wrong option, each statement, the year and exam of every PYQ, and the English–Hindi match.
3. Fix small errors in place. Replace questions that cannot be fixed. Report to the user what was changed, set by set.
4. Add the new set's covered subtopics to the ALREADY COVERED block in Prompt 1.
