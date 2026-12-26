# Question Bank Rules: master reference for every exam and subject

> **Read this file before adding a single question to the app.**
> It applies to every exam (JPSC, JSSC, SSC CGL, and so on) and every subject.
> When someone says "add questions for X, follow the rules file", this is the file.

**Goal:** a student should be able to prepare for the full exam using only this website.
They should never run out of questions, and no question should feel cheap or not worth their time.
Every question must read like the real paper: same length, same pattern, same difficulty. Not easier, and **not harder or longer**. Filler questions added just to raise the count are not allowed.

> **Changed 2026-12-26.** A candidate who sat the JPSC exam reported that our questions were too long and too hard. The real JPSC Prelims papers of 2021, 2023 and April 2026 confirm it: most questions are one- or two-line direct questions. For JPSC, the limits below replace the old multi-statement mix, and the build (`tools/exam-fit.mjs`) keeps longer JPSC questions out of the app.

---

## 1. The three allowed kinds of question

| Kind | `questionType` | When to use | Required metadata |
|---|---|---|---|
| **A. Previous Year Question (PYQ)** | `PYQ` | The question really appeared in a named exam paper | `year`, `pyqExam`, `pyqPaper`, `pyqSource` (see §4) |
| **B. PYQ-modelled question** | `PRACTICE` | Built on a real PYQ: same concept, same structure, different facts or statements | `modelledOn` (exam + year of the original, if known) |
| **C. Original exam-level question** | `PRACTICE` | Written fresh, at the same standard as the real paper | none extra |

Priority order: **A first, then B, then C.** For every chapter, collect all available PYQs first and fill the remaining count with B and C.

> Sources for A: official commission papers (JPSC, UPSC, BPSC, UPPSC, MPPSC, CGPSC, JSSC, SSC) and answer keys.
> Coaching sites and books may be used to *find* PYQs, but the year and exam must be cross-checked (§4).
> The site is public, so do **not** copy a coaching institute's own original questions word for word. Rewrite them as kind B or C.

---

## 2. The quality standard (what "real-exam level" means)

### 2.1 Every question MUST
1. **Test understanding or precise knowledge**: not something a person could answer from general common sense.
2. **Have exactly one correct answer** that holds against standard references (NCERT old and new, Spectrum, R.S. Sharma, Satish Chandra, Bipan Chandra, Laxmikanth, the official Jharkhand government publications).
3. **Have 4 plausible options.** Every wrong option must be from the **same category and period** as the correct one (a Mauryan question gets Mauryan-era or close distractors, not "Mughal Empire").
4. **Have an explanation of 1–3 short sentences** that says (a) why the correct option is right and (b) why the wrong ones are wrong, or adds a related high-yield fact.
5. **Be bilingual**, with proper English and proper Hindi (§6).
6. **Be tagged** to `chapter` and `subtopic` exactly as named in the syllabus file of that exam.

### 2.2 Question formats and length (JPSC)

| Format | Share in each set of 25 | Limit |
|---|---|---|
| Direct question (fact, person, place, article, year, term, "which is NOT…") | **21 or more** | Aim for 8-20 words, never over 32 |
| Match, sequence or short "which statements are correct" | **at most 4** | 50 words in total, 3-4 very short items, each on its own line |
| Assertion-Reason | **0** | Not seen in the real papers checked |

Options: usually 1-6 words, never over 14.

Real examples: "The habitat of Birhor tribe is called" · "Which Section of S.P.T. Act talks about exchange of Raiyati land?" · "The Prayaga Prashasti (Allahabad Pillar Inscription) was composed by".

SSC CGL sets keep their own pattern (25-question sectionals); check them against real Tier 1 shifts before changing them.

### 2.3 Difficulty mix in each set of 25

| Difficulty | Count | Meaning |
|---|---|---|
| Easy | **about 9** | Core fact every serious aspirant knows |
| Medium | **about 12** | Needs a precise fact or a clear concept; typical PYQ level |
| Hard | **about 4** | A less common but exam-tested fact. Hard never means a longer question |

### 2.4 Automatic rejection: these are NOT allowed

- ❌ Stems over the length limits in §2.2, or a simple fact dressed up as a long statement question.
- ❌ Joke or filler distractors: "None of these" used lazily, obviously absurd options, options from a different era or category.
- ❌ "All of the above" as the answer in more than 1 question per set.
- ❌ Two questions in the same set testing the same fact. Across the whole bank, no near-duplicates (same fact, same angle).
- ❌ Disputed facts presented as settled (contested dates, contested attributions) unless the stem says "according to …".
- ❌ Stems that leak the answer, or options that leak the rule (the build script already removes `(Options: …` stems).
- ❌ Hindi words inside an English sentence or option, or mixed-script options (the build script removes these automatically).
- ❌ Templated stems such as "Which of the following correctly completes the statement: …".
- ❌ Ordinal or spelling mistakes (21th, Harrapa, Mohenjodaro written three ways in one set).
- ❌ Current-affairs facts that have gone stale, for static subjects.
- ❌ Any question whose answer cannot be confirmed from a standard source.

---

## 3. Quantity targets and set structure

**One set = exactly 25 questions.** All questions are delivered and stored **set by set** (Set 01, Set 02, …).

### 3.1 How to decide the count for a unit

Target = enough for **2–3 full revision cycles** without repeats, scaled by exam weight and syllabus breadth:

- Unit with ≥ 5 questions per paper, or a very broad syllabus → **400–600** (16–24 sets)
- Unit with 3–4 questions per paper → **250–400** (10–16 sets)
- Unit with 1–2 questions per paper → **100–200** (4–8 sets)
- Never fewer than **100 questions (4 sets)** for any unit that appears in the exam.

Inside a unit, divide the sets across chapters **in proportion to how often each chapter appears in PYQs**, and make sure every listed chapter gets at least 1 full set. Some sets should be chapter-wise; the last 2–4 sets of every unit should be **mixed revision sets** across all its chapters.

### 3.2 JPSC Prelims targets

**GS Paper I**

| Section | Unit | Target Qs | Sets |
|---|---|---:|---:|
| A. History of India | Ancient India | **500** | 20 |
| | Medieval India | **400** | 16 |
| | Modern India | **500** | 20 |
| B. Geography of India | General Geography | 200 | 8 |
| | Physical Geography | 400 | 16 |
| | Economic Geography | 300 | 12 |
| | Social & Demographic Geography | 200 | 8 |
| C. Polity & Governance | Constitution of India | 600 | 24 |
| | Public Administration & Good Governance | 300 | 12 |
| | Decentralization: Panchayats & Municipalities | 200 | 8 |
| D. Economy & Sustainable Dev. | Basic Features of Indian Economy | 400 | 16 |
| | Sustainable Dev. & Economic Issues | 300 | 12 |
| | Economic Reforms & Globalization | 200 | 8 |
| E. Science & Technology | General Science | 600 | 24 |
| | Agriculture & Tech Development | 300 | 12 |
| | ICT | 200 | 8 |
| F. Jharkhand Specific | General Awareness: History, Society, Culture & Heritage | 400 | 16 |
| G. Current Events | National & International | 25 per month, rolling; keep the last 18 months live | ~22 |
| H. Miscellaneous | 8 official topics | 400 | 16 |

**Suggested chapter split for History of India** (follow PYQ frequency):

- *Ancient (20 sets):* Pre-historic 1 · Indus Valley 2 · Vedic 2 · Buddhism & Jainism 2 · Mahajanapadas 1 · Mauryan 2 · Post-Mauryan 2 · Gupta 2 · Sangam 1 · Art & Architecture 2 · Mixed revision 3
- *Medieval (16 sets):* Arab & Turk invasions 1 · Delhi Sultanate 3 · Vijayanagara & Bahmani 2 · Bhakti & Sufi 2 · Mughal Empire 3 · Maratha 2 · Administration & Culture 1 · Mixed revision 2
- *Modern (20 sets):* Advent of Europeans 1 · British expansion 2 · 1857 Revolt 2 · Socio-religious reforms 2 · Tribal & peasant movements (Jharkhand focus) 2 · National Movement 1885–1947 6 · Governor-Generals & Acts 2 · Mixed revision 3

**GS Paper II (Jharkhand)**

| Unit type | Target |
|---|---|
| Each unit with weight 1 (Munda Shasan, Sadan, Lok Sahitya, and so on) | 100 (4 sets) |
| Each unit with weight 2 (Jatiya Panchayat, Vibhutiyan, Andolan aur Rajya Gathan, and so on) | 150–200 (6–8 sets) |
| Single-unit sections with weight 3–5 (Sahitya, Shikshan Sansthan, Khel-Kood, and so on) | 200–250 (8–10 sets) |
| CNT Act 1908 · SPT Act 1949 | **300 each** (12 sets) |
| Anya Rajyaparak Adhiniyam | 150 (6 sets) |

For other exams, build the same table from that exam's syllabus file using §3.1, and add it to this file under a new heading.

---

## 4. PYQ rules (strict)

A question is labelled `PYQ` **only if all of the following are true:**

1. The exam, year and paper are known exactly, e.g. `JPSC Combined Civil Services Prelims 2021 — GS Paper I`.
2. The wording is the original (translation or minor typo fixes are allowed).
3. The answer matches the **official final answer key**. If the commission changed or dropped the question, say so in the explanation, or leave the question out.
4. A source is recorded: the official paper URL, or at least two independent sources that agree on the year and exam.

If the year or exam is uncertain: **do not label it PYQ.** Save it as `PRACTICE` with `modelledOn: "Reported JPSC PYQ — year unverified"`.

Fields for a PYQ:

```json
"questionType": "PYQ",
"year": 2021,
"pyqExam": "JPSC Combined Civil Services (Prelims)",
"pyqPaper": "GS Paper I",
"pyqQuestionNo": 37,
"pyqSource": "https://www.jpsc.gov.in/... (official paper)",
"pyqVerified": true
```

`pyqVerified` is `true` only after someone has matched the question and its answer against the official paper and final key. A PYQ added from memory or from a secondary source carries `"pyqVerified": false` until it is checked. Only verified PYQs may be listed in `VERIFIED_PYQ_SETS`.

PYQs from other commissions (UPSC, BPSC, UPPSC, MPPSC, CGPSC, JSSC, SSC) are welcome **when the topic is in this exam's syllabus**. Label them with their own exam name, e.g. `"pyqExam": "UPSC Civil Services (Prelims)", "year": 2019`.

> ⚠️ Technical note: `scripts/build-data.mjs` strips the PYQ label unless the `exam|year` pair is listed in `VERIFIED_PYQ_SETS`. When verified PYQs are added, add the matching entry there, with the source and the checker's name. Also note that `parseS7` (the `data-src/jpsc/history/*.json` loader) does not pass `year`, `pyqExam`, `set`, `chapter` or `subtopic` through yet. Wire these up before the PYQ badge and set-wise practice can show in the app.

---

## 5. Output format

### 5.0 Where generated questions are saved (the question bank in Docs)

Every generated question is first saved **inside the exam's folder in `Docs/EXAMS - SUBJECTS/`**, in a `QUESTIONS` folder, with one folder per subject and **one file per unit**:

```
Docs/EXAMS - SUBJECTS/
└── JPSC SUBJECTS/
    ├── jpsc_prelims_gs_i_gs_ii_complete_syllabus.md
    └── QUESTIONS/
        └── History of India/          ← subject folder (syllabus section name)
            ├── Ancient India.md       ← one file per unit (syllabus unit name)
            ├── Medieval India.md
            └── Modern India.md
```

Inside each unit file:

1. A header: exam, subject, unit, target (questions / sets), and a table of contents listing every set with its chapter.
2. Then each set, in order, as:
   ```
   ## Set 01 — <Chapter name>
   PYQ: x | Modelled: y | Original: z | Easy 9 · Medium 12 · Hard 4

   ```json
   [ ...exactly 25 question objects in the §5.2 format... ]
   ```
   ```
3. Sets are numbered 01, 02, … continuously within the unit. Never renumber a set that is already published: add new sets at the end.
4. A new set is appended to the end of the file. Never split one set across two code blocks.

Each ```json block must parse on its own as a JSON array. This way a person can read the file, and a script (or Gemini) can extract every block and import it into `data-src/` (§5.1).

For another exam, use the same shape: `Docs/EXAMS - SUBJECTS/<EXAM> SUBJECTS/QUESTIONS/<Subject>/<Unit>.md`.

### 5.1 File location and naming in the app (import step)

```
data-src/<exam>/<subject>/<unit>-set-<NN>-<NN>.json
e.g. data-src/jpsc/history/ancient-set-01-05.json
     data-src/jpsc/history/medieval-set-06-10.json
```

- Use 5 sets (125 questions) per file at most, so files stay reviewable.
- The file name must start with the unit prefix the loader expects (`ancient-`, `medieval-`, `modern-` for JPSC history).

### 5.2 Question object (JSON, an array per file)

```json
{
  "id": "jpsc-hist-anc-s01-q01",
  "set": 1,
  "chapter": "Indus Valley Civilization",
  "subtopic": "Harappan sites and their features",
  "questionText": "Consider the following pairs:\n1. Lothal — dockyard-like structure\n2. Kalibangan — ploughed field\n3. Dholavira — water reservoirs\nWhich of the pairs given above is/are correctly matched?",
  "questionText_hi": "निम्नलिखित युग्मों पर विचार कीजिए:\n1. लोथल — गोदी जैसी संरचना\n2. कालीबंगा — जुता हुआ खेत\n3. धोलावीरा — जलाशय\nउपर्युक्त में से कौन-सा/से युग्म सही सुमेलित है/हैं?",
  "optionA": "1 only",
  "optionB": "1 and 2 only",
  "optionC": "2 and 3 only",
  "optionD": "1, 2 and 3",
  "optionA_hi": "केवल 1",
  "optionB_hi": "केवल 1 और 2",
  "optionC_hi": "केवल 2 और 3",
  "optionD_hi": "1, 2 और 3",
  "correctAnswer": "D",
  "explanation": "All three pairs are correct. Lothal has a large brick basin interpreted as a dockyard; Kalibangan (Early Harappan level) shows a furrowed field; Dholavira is known for its system of reservoirs and channels.",
  "explanation_hi": "तीनों युग्म सही हैं। लोथल में गोदी के रूप में व्याख्यायित एक बड़ी ईंटों की संरचना मिली है; कालीबंगा (प्रारंभिक हड़प्पा स्तर) से जुते हुए खेत के प्रमाण मिले हैं; धोलावीरा अपने जलाशयों और नालियों की व्यवस्था के लिए प्रसिद्ध है।",
  "difficulty": "Medium",
  "questionType": "PRACTICE",
  "modelledOn": "UPSC CSE Prelims 2019 (pattern)"
}
```

Rules for the fields:
- `correctAnswer` is one of `A` `B` `C` `D`. Spread answers roughly evenly across a set (about 5–8 each). The site shuffles the displayed order by ID, so options that name a letter ("Both A and B") break that: avoid them.
- `difficulty` is one of `Easy` `Medium` `Hard`.
- Use `\n` for line breaks in statement and list questions.
- `id` must be unique across the whole bank: `<exam>-<subject>-<unit>-s<NN>-q<NN>`.

### 5.3 Header of every delivered set (in the chat or in a Markdown review copy)

```
## Set 07 — Ancient India — Mauryan Empire
PYQ: 6 | Modelled: 9 | Original: 10
Easy 9 · Medium 12 · Hard 4
Formats: Direct 22 · Match/sequence/statements 3
```

---

## 6. Language rules (bilingual)

- The English and Hindi versions must say **exactly the same thing**, including the numbers in statements.
- Hindi must be standard exam Hindi, the kind JPSC/UPSC Hindi papers use (उपर्युक्त, निम्नलिखित, सुमेलित, कथन), not a machine-literal translation.
- Proper nouns follow the standard Hindi spelling (कालीबंगा, मोहनजोदड़ो, अशोक, हर्यक).
- No English words in Devanagari sentences, except where the official paper also keeps them (for example the names of Acts).
- Numerals stay Western (1, 2, 3) in both languages.

---

## 7. Fact-check checklist (run on every question before saving)

1. Is the answer confirmed by at least one standard reference from §2.1?
2. Are all three wrong options clearly wrong under the same references, and not "also arguably right"?
3. In multi-statement questions, is each statement independently verified?
4. Are dates, names and spellings consistent with the rest of the bank?
5. Is this fact already covered by another question at the same angle? If yes, change the angle or drop it.
6. Do the English and Hindi match?
7. For a PYQ, are the year, exam and paper verified, and does the answer match the final key?

---

## 8. Auditing questions already in the app

Questions already in `data-src/` stay **only if they pass this standard.** Process:

1. **Report first, delete later.** Generate an audit list per subject: `KEEP`, `FIX` (repairable: bad Hindi, weak explanation, one bad distractor) or `REMOVE`, with a one-line reason for each.
2. `REMOVE` when the question breaks any rule in §2.4, has a wrong or disputed answer, or is a near-duplicate of a better question.
3. `FIX` instead of removing whenever the core question is good.
4. Never delete source files blindly. Move removed items to `data-src/_removed/<exam>-<subject>.json` with the reason, so nothing is lost.
5. After the audit, rebuild (`npm run build`) and check `data-src/BUILD_REPORT.md` for counts and for any items the build itself rejected.
6. A PYQ label already in the data stays only if it passes §4.

---

## 9. Workflow for adding a subject

1. Open the exam's syllabus file in `Docs/EXAMS - SUBJECTS/<EXAM>/` and list units, chapters and subtopics.
2. Set the target count and the set-to-chapter split (§3). Add the table to this file if it is a new exam.
3. Collect PYQs per chapter (§4). Write modelled (B) and original (C) questions up to the target.
4. Build each set to the format, length and difficulty limits (§2.2, §2.3).
5. Run the fact-check list (§7) on every question.
6. Save as JSON (§5). Run the build and check the report.
7. Audit the old questions of that subject (§8).

---

## 10. Copy-paste prompt for Gemini or any other LLM

> A full, ready-to-use version for a whole subject (master prompt, set-by-set list and verification steps) is in
> `JPSC SUBJECTS/QUESTIONS/History of India/GEMINI_PROMPT.md`. Copy that file's shape for other subjects.
> Every set is checked with `Docs/EXAMS - SUBJECTS/tools/validate-question-sets.mjs`.

Fill in the `<...>` parts. Ask for **one or two sets per message**: long outputs lose quality.

```text
You are a senior question-paper setter for the <EXAM NAME, e.g. JPSC Combined Civil Services Prelims>,
with 15+ years of experience setting UPSC/state PCS papers.

TASK: Produce Set <NN> (exactly 25 MCQs) for:
  Subject: <e.g. History of India>
  Unit: <e.g. Ancient India>
  Chapter(s) for this set: <e.g. Mauryan Empire — Chandragupta, Bindusara, Ashoka, Dhamma, edicts, administration, Arthashastra, Megasthenes, Mauryan art, decline>
  Sets already delivered for this unit: <list chapters/topics already covered, so you do not repeat facts>

SOURCES AND PRIORITY:
  1. First include genuine previous-year questions on these chapters from JPSC, UPSC CSE, BPSC, UPPSC,
     MPPSC, CGPSC, JSSC and SSC papers. For each PYQ give the exact exam name, year, paper and question number,
     and use the official final answer key. If you are not certain of the year or exam, do NOT label it PYQ:
     label it PRACTICE with modelledOn: "Reported PYQ — year unverified".
  2. Then add questions modelled on real PYQs (same concept and pattern, different statements).
  3. Then add original questions at the same level.
  Verify every fact against standard references (NCERT, R.S. Sharma, Upinder Singh, Satish Chandra,
  Spectrum/Bipan Chandra, Laxmikanth, official Jharkhand government sources).

MANDATORY PATTERN FOR THE 25 QUESTIONS (copy the real JPSC paper):
  At least 21 direct questions of 8-20 words (never over 32), with four short options (1-6 words).
  At most 4 short match / sequence / statement questions, each under 50 words in total.
  No Assertion-Reason. No "Consider the following statements" unless it is one of those 4.
  Difficulty: about 9 Easy, 12 Medium, 4 Hard.
  Spread correct answers evenly across A/B/C/D.

QUALITY RULES (reject and rewrite any question that breaks one):
  - Same level and length as the real paper: not trivial, and not harder or longer than the real exam.
  - All 4 options plausible and from the same era or category; no joke distractors; options must not name a letter.
  - Exactly one defensible correct answer; no disputed facts stated as settled.
  - No two questions testing the same fact.
  - Explanation of 1–3 short sentences: why the answer is right, why the others are wrong, or an extra high-yield fact.
  - Full Hindi version of the stem, all options and the explanation, in standard exam Hindi
    (उपर्युक्त, निम्नलिखित, सुमेलित, कथन). Never mix Hindi and English in one sentence.

OUTPUT:
  First a header line:
    Set <NN> — <Unit> — <Chapter> | PYQ: x | Modelled: y | Original: z | Easy 9 · Medium 12 · Hard 4
  Then ONE valid JSON array of 25 objects, no comments, using exactly these keys:
    id, set, chapter, subtopic, questionText, questionText_hi, optionA, optionB, optionC, optionD,
    optionA_hi, optionB_hi, optionC_hi, optionD_hi, correctAnswer, explanation, explanation_hi,
    difficulty, questionType, modelledOn (PRACTICE only),
    year, pyqExam, pyqPaper, pyqQuestionNo, pyqSource, pyqVerified (PYQ only)
  id format: <exam>-<subject>-<unit>-s<NN>-q<NN>, e.g. jpsc-hist-anc-s07-q01
  Use \n for line breaks inside statement and list questions.
```

---

*Created 2026-12-08. Update §3 when a new exam or subject is added, and when PYQ frequency data changes a chapter split.*
