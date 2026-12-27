import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { simplifyRecordHindi } from './jpsc-simple-hindi.mjs';
import { examFitProblem } from '../Docs/EXAMS - SUBJECTS/tools/exam-fit.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA_SRC = path.join(ROOT, 'data-src');
const OUT_DIR = path.join(ROOT, 'public', 'data');
const OUT_QUESTIONS_DIR = path.join(OUT_DIR, 'questions');
const REPORT_PATH = path.join(DATA_SRC, 'BUILD_REPORT.md');

function readText(relPath) {
  return fs.readFileSync(path.join(DATA_SRC, relPath), 'utf8');
}

function readJson(relPath) {
  return JSON.parse(readText(relPath));
}

function sha1Hex(input) {
  return crypto.createHash('sha1').update(input, 'utf8').digest('hex');
}

export function normaliseText(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const SOURCE_TAG_RE = /^\s*\[(?:Q|[A-Za-z]{2,6}-)\d{1,4}\]\s*/;
function stripSourceTag(str) {
  const out = String(str || '').replace(SOURCE_TAG_RE, '');
  return out || String(str || '');
}

// --- Displayed option order -------------------------------------------------------------------------------
const OPTION_KEYS = ['A', 'B', 'C', 'D'];
// Explanation or option text that names an option letter ("Error is in (B)", "Both A and B", "option c").
const LETTER_REF_RE = /\b(?:option|answer|choice|statement)s?\s*\(?\s*[a-d]\s*\)?(?![a-z])|\(\s*[a-d]\s*\)|\b[a-d]\s*(?:and|&|,)\s*[a-d]\b|\bboth\s*\(?[a-d]\)?\s*and\b|\bonly\s*\(?[a-d]\)?(?:\s|$)/i;
// Options that conventionally keep their slot ("None of the above", "No improvement", "Cannot be determined").
const POSITIONAL_OPTION_RE = /^(?:all|none|both|neither)\b.*\b(?:above|these|of them)\b|^no (?:improvement|error|substitution|correction)\b|^can(?:not|'?t) be determined|^data (?:inadequate|insufficient)|^(?:none|all)$/i;

function seededRandom(seedText) {
  let a = parseInt(sha1Hex(seedText).slice(0, 8), 16) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function applyOptionOrder(record, order) {
  // order[i] = the old key that moves into slot OPTION_KEYS[i]
  const en = Object.fromEntries(OPTION_KEYS.map((k) => [k, record['option' + k]]));
  const hi = Object.fromEntries(OPTION_KEYS.map((k) => [k, record['option' + k + '_hi']]));
  OPTION_KEYS.forEach((slot, i) => {
    record['option' + slot] = en[order[i]];
    if (hi[order[i]] === undefined) delete record['option' + slot + '_hi'];
    else record['option' + slot + '_hi'] = hi[order[i]];
  });
  record.correctAnswer = OPTION_KEYS[order.indexOf(record.correctAnswer)];
}

/** Returns 'aligned' | 'shuffled' | 'kept'. Mutates record options + correctAnswer (Hindi options move with them). */
function reorderOptions(record) {
  const texts = OPTION_KEYS.map((k) => String(record['option' + k] || '').trim());
  if (texts.some((t) => LETTER_REF_RE.test(t))) return 'kept';
  const positional = texts.map((t) => POSITIONAL_OPTION_RE.test(t));
  const stem = String(record.questionText || '');

  // Error-spotting stems label their parts "(A) / (B) / …": list options in the stem's order so letters match.
  if (/\(A\)/.test(stem) && /\(B\)/.test(stem)) {
    const movable = OPTION_KEYS.filter((_, i) => !positional[i]);
    const at = Object.fromEntries(movable.map((k) => [k, stem.indexOf(texts[OPTION_KEYS.indexOf(k)])]));
    if (movable.length >= 3 && movable.every((k) => at[k] >= 0)) {
      const sorted = [...movable].sort((x, y) => at[x] - at[y]);
      const order = OPTION_KEYS.map((k, i) => (positional[i] ? k : null));
      let next = 0;
      for (let i = 0; i < 4; i++) if (order[i] === null) order[i] = sorted[next++];
      if (order.some((k, i) => k !== OPTION_KEYS[i])) applyOptionOrder(record, order);
      return 'aligned';
    }
  }

  // An explanation that names letters would become wrong after a shuffle.
  if (LETTER_REF_RE.test(String(record.explanation || '')) || LETTER_REF_RE.test(String(record.explanation_hi || ''))) return 'kept';

  const free = OPTION_KEYS.filter((_, i) => !positional[i]);
  if (free.length < 2) return 'kept';
  const rand = seededRandom(`options|${record.cloneOf ?? record._id}`);
  const shuffled = [...free];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const order = OPTION_KEYS.map((k, i) => (positional[i] ? k : null));
  let next = 0;
  for (let i = 0; i < 4; i++) if (order[i] === null) order[i] = shuffled[next++];
  applyOptionOrder(record, order);
  return 'shuffled';
}

function normaliseDifficulty(val) {
  const s = String(val || 'Medium').trim().toLowerCase();
  if (s === 'easy') return 'Easy';
  if (s === 'hard') return 'Hard';
  return 'Medium';
}

function evalTsExports(code, exportNames) {
  // Strip TS interfaces, type annotations, and export keywords for Node-agnostic evaluation
  const cleaned = code
    .replace(/export\s+interface\s+\w+\s*\{[\s\S]*?\n\}/g, '')
    .replace(/export\s+type\s+\w+\s*=[\s\S]*?;/g, '')
    .replace(/export\s+const\s+(\w+)\s*:\s*[^=]+=/g, 'const $1 =')
    .replace(/export\s+const\s+(\w+)\s*=/g, 'const $1 =');
  const context = {};
  vm.createContext(context);
  vm.runInContext(`${cleaned}\nthis.__exports = { ${exportNames.join(', ')} };`, context);
  return context.__exports;
}

// ============================================================================
// 1. BUILD CANONICAL HIERARCHY
// ============================================================================
function buildHierarchy() {
  const snapshot = readJson('hierarchy/snapshot.json');
  const sscSubjectsRaw = readJson('hierarchy/ssc-tier1-subjects.json');
  const sscTopicsRaw = readJson('hierarchy/ssc-tier1-topics.json');
  const jpscSeedCode = readText('hierarchy/seedFullJPSCPDF.ts');

  const examMetaBySlug = {
    'ssc-cgl': { icon: '🏆', shortName: 'SSC' },
    jpsc: { icon: '🏛️', shortName: 'JPSC' },
  };

  // Map old Mongo ObjectIds -> canonical slugs
  const examIdToSlug = new Map();
  const exams = snapshot.exams
    .filter((e) => e.isActive)
    .map((e) => {
      examIdToSlug.set(e._id, e.slug);
      return {
        _id: e.slug,
        slug: e.slug,
        name: e.name,
        icon: examMetaBySlug[e.slug]?.icon || e.icon || '📘',
        order: e.order ?? 1,
      };
    })
    .sort((a, b) => a.order - b.order);

  const stageIdToObj = new Map();
  const stages = snapshot.stages
    .filter((st) => st.isActive && examIdToSlug.has(st.examId))
    .map((st) => {
      const examSlug = examIdToSlug.get(st.examId);
      const obj = {
        _id: st.slug,
        examId: examSlug,
        slug: st.slug,
        name: st.name,
        order: st.order ?? 1,
      };
      stageIdToObj.set(st._id, obj);
      return obj;
    })
    .sort((a, b) => a.order - b.order);

  const paperIdToRaw = new Map();
  for (const p of snapshot.papers) {
    paperIdToRaw.set(p._id, p);
  }

  // Active subjects (rename jpsc-history -> prelims-gs1-history)
  const activeSnapshotSubjects = snapshot.subjects.filter((s) => s.isActive);
  const referencedPaperSlugs = new Set(['tier-1', 'paper-1', 'paper-2']);
  for (const s of activeSnapshotSubjects) {
    const pRaw = paperIdToRaw.get(s.paperId);
    if (pRaw) referencedPaperSlugs.add(pRaw.slug);
  }

  const papers = snapshot.papers
    .filter((p) => referencedPaperSlugs.has(p.slug) && examIdToSlug.has(p.examId) && stageIdToObj.has(p.stageId))
    .map((p) => ({
      _id: p.slug,
      examId: examIdToSlug.get(p.examId),
      stageId: stageIdToObj.get(p.stageId).slug,
      slug: p.slug,
      name: p.name,
      order: p.order ?? 1,
      durationMinutes: p.durationMinutes ?? null,
      totalQuestions: p.totalQuestions ?? null,
      totalMarks: p.totalMarks ?? null,
      scoring: {
        correctMarks: p.scoring?.correctMarks ?? 0,
        wrongMarks: Math.abs(p.scoring?.wrongMarks ?? 0),
        unansweredMarks: p.scoring?.unansweredMarks ?? 0,
      },
    }))
    .sort((a, b) => a.order - b.order);

  const paperBySlug = new Map(papers.map((p) => [p.slug, p]));
  const examBySlug = new Map(exams.map((e) => [e.slug, e]));

  const subjects = activeSnapshotSubjects
    .map((s) => {
      const slug = s.slug === 'jpsc-history' ? 'prelims-gs1-history' : s.slug;
      const examSlug = examIdToSlug.get(s.examId);
      const stage = stageIdToObj.get(s.stageId);
      const paperRaw = paperIdToRaw.get(s.paperId);
      const paper = paperRaw ? paperBySlug.get(paperRaw.slug) : undefined;
      const exam = examBySlug.get(examSlug);
      if (!exam || !stage || !paper) {
        throw new Error(`Subject ${slug} references missing exam/stage/paper`);
      }
      return {
        _id: slug,
        slug,
        name: s.name,
        description: s.description || undefined,
        order: s.order ?? 1,
        isActive: true,
        examId: {
          _id: exam.slug,
          name: exam.name,
          slug: exam.slug,
          icon: exam.icon,
          shortName: examMetaBySlug[exam.slug]?.shortName || exam.name,
        },
        stageId: {
          _id: stage.slug,
          name: stage.name,
          slug: stage.slug,
          order: stage.order,
        },
        paperId: {
          _id: paper.slug,
          name: paper.name,
          slug: paper.slug,
          order: paper.order,
        },
        questionCount: s.questionCount ?? null,
        marks: s.marks ?? null,
        marksPerQuestion: s.marksPerQuestion ?? null,
        totalMarks: s.totalMarks ?? null,
        marksSpecifiedByPDF: Boolean(s.marksSpecifiedByPDF),
        questionCountSpecifiedByPDF: Boolean(s.questionCountSpecifiedByPDF),
        totalQuestions: 0,
      };
    })
    .sort((a, b) => {
      if (a.examId.slug !== b.examId.slug) return a.examId.slug.localeCompare(b.examId.slug);
      if (a.stageId.order !== b.stageId.order) return a.stageId.order - b.stageId.order;
      if (a.paperId.order !== b.paperId.order) return a.paperId.order - b.paperId.order;
      return a.order - b.order;
    });

  const subjectBySlug = new Map(subjects.map((s) => [s.slug, s]));

  // Topics
  const topics = [];
  const topicAliasMap = new Map(); // `${subjectSlug}|${alias}` -> topicSlug

  // 1. SSC Tier-1 topics
  for (const t of sscTopicsRaw) {
    if (!subjectBySlug.has(t.subjectSlug)) continue;
    topics.push({
      _id: t.slug,
      subjectId: t.subjectSlug,
      slug: t.slug,
      name: t.name,
      order: t.order ?? 1,
      isActive: true,
      totalQuestions: 0,
      questionCount: null,
      marks: null,
      questionCountSpecifiedByPDF: false,
      marksSpecifiedByPDF: false,
      difficultyCounts: { Easy: 0, Medium: 0, Hard: 0 },
    });
    if (Array.isArray(t.aliases)) {
      for (const al of t.aliases) {
        topicAliasMap.set(`${t.subjectSlug}|${al.toLowerCase()}`, t.slug);
      }
    }
  }

  // 2. SSC Tier-2 Maths topics
  const t2MathsTopics = [
    { slug: 't2-algebra', name: 'Algebra', order: 1 },
    { slug: 't2-geometry-mensuration', name: 'Geometry & Mensuration', order: 2 },
    { slug: 't2-arithmetic', name: 'Arithmetic', order: 3 },
    { slug: 't2-trigonometry', name: 'Trigonometry & Heights and Distances', order: 4 },
    { slug: 't2-number-system', name: 'Number System & Simplification', order: 5 },
    { slug: 't2-profit-loss', name: 'Profit, Loss & Discount', order: 6 },
    { slug: 't2-time-speed-distance', name: 'Time, Speed & Distance', order: 7 },
  ];
  for (const t of t2MathsTopics) {
    topics.push({
      _id: t.slug,
      subjectId: 'ssc-t2-maths',
      slug: t.slug,
      name: t.name,
      order: t.order,
      isActive: true,
      totalQuestions: 0,
      questionCount: null,
      marks: null,
      questionCountSpecifiedByPDF: false,
      marksSpecifiedByPDF: false,
      difficultyCounts: { Easy: 0, Medium: 0, Hard: 0 },
    });
  }

  // 3. JPSC topics parsed from seedFullJPSCPDF.ts
  const varToSubjectSlug = new Map();
  const subRegex = /const\s+(\w+)\s*=\s*await\s+upsertSubject\([^,]+,\s*[^,]+,\s*['"`]([^'"`]+)['"`]/g;
  let m;
  while ((m = subRegex.exec(jpscSeedCode)) !== null) {
    varToSubjectSlug.set(m[1], m[2]);
  }

  // Parse topic calls line by line to handle to = 1 resets and loops
  const lines = jpscSeedCode.split(/\r?\n/);
  let currentTo = 1;
  const languagesLoop = [
    'Oriyya', 'Bangali', 'Urdu', 'Sanskrit', 'English', 'Hindi', 'Santhali', 'Panchpargania',
    'Nagpuri', 'Mundari', 'Kurux', 'Kurmali', 'Khortha', 'Khadia', 'Ho',
  ];

  for (const line of lines) {
    if (/^\s*to\s*=\s*1\s*;/.test(line)) {
      currentTo = 1;
      continue;
    }
    if (line.includes('`mains-p2-${lang.toLowerCase()}-lit`')) {
      for (const lang of languagesLoop) {
        const sSlug = `mains-p2-${lang.toLowerCase()}`;
        const tSlug = `mains-p2-${lang.toLowerCase()}-lit`;
        if (subjectBySlug.has(sSlug)) {
          topics.push({
            _id: tSlug,
            subjectId: sSlug,
            slug: tSlug,
            name: `${lang} Language & Literature`,
            order: 1,
            isActive: true,
            totalQuestions: 0,
            questionCount: null,
            marks: null,
            questionCountSpecifiedByPDF: false,
            marksSpecifiedByPDF: false,
            difficultyCounts: { Easy: 0, Medium: 0, Hard: 0 },
          });
        }
      }
      continue;
    }

    const tMatch = line.match(
      /upsertTopic\(\s*(\w+)\._id\s*,\s*[^,]+,\s*[^,]+,\s*['"`]([^'"`]+)['"`]\s*,\s*['"`]([^'"`]+)['"`]\s*,\s*(to\+\+|\d+)\s*(?:,\s*(\{[^}]*\}))?\s*\)/
    );
    if (tMatch) {
      const [, varName, tSlug, tName, orderExpr, metaStr] = tMatch;
      const sSlug = varToSubjectSlug.get(varName);
      if (!sSlug || !subjectBySlug.has(sSlug)) continue;
      const orderVal = orderExpr === 'to++' ? currentTo++ : Number(orderExpr);
      let questionCount = null;
      let marks = null;
      let qSpec = false;
      let mSpec = false;
      if (metaStr) {
        const qc = metaStr.match(/questionCount:\s*(\d+)/);
        const mk = metaStr.match(/marks:\s*(\d+)/);
        const qs = metaStr.match(/qSpec:\s*(true|false)/);
        const ms = metaStr.match(/mSpec:\s*(true|false)/);
        if (qc) questionCount = Number(qc[1]);
        if (mk) marks = Number(mk[1]);
        if (qs) qSpec = qs[1] === 'true';
        if (ms) mSpec = ms[1] === 'true';
      }
      topics.push({
        _id: tSlug,
        subjectId: sSlug,
        slug: tSlug,
        name: tName,
        order: orderVal,
        isActive: true,
        totalQuestions: 0,
        questionCount,
        marks,
        questionCountSpecifiedByPDF: qSpec,
        marksSpecifiedByPDF: mSpec,
        difficultyCounts: { Easy: 0, Medium: 0, Hard: 0 },
      });
    }
  }

  // Fallback <subjectSlug>-all for any included subject with 0 topics
  const subjectsWithTopics = new Set(topics.map((t) => t.subjectId));
  for (const s of subjects) {
    if (!subjectsWithTopics.has(s.slug)) {
      const tSlug = `${s.slug}-all`;
      topics.push({
        _id: tSlug,
        subjectId: s.slug,
        slug: tSlug,
        name: 'All Topics',
        order: 1,
        isActive: true,
        totalQuestions: 0,
        questionCount: null,
        marks: null,
        questionCountSpecifiedByPDF: false,
        marksSpecifiedByPDF: false,
        difficultyCounts: { Easy: 0, Medium: 0, Hard: 0 },
      });
    }
  }

  // Check topic slug collisions
  const seenTopicSlugs = new Map();
  const collisions = [];
  for (const t of topics) {
    if (seenTopicSlugs.has(t.slug)) {
      const prefixed = `${t.subjectId}--${t.slug}`;
      collisions.push(`${t.slug} -> ${prefixed}`);
      t.slug = prefixed;
      t._id = prefixed;
    }
    seenTopicSlugs.set(t.slug, t);
  }
  if (collisions.length > 0) {
    console.log('[build-data] Topic slug collisions prefixed:', collisions);
  }

  return {
    exams,
    stages,
    papers,
    subjects,
    topics,
    subjectBySlug,
    topicBySlug: seenTopicSlugs,
    topicAliasMap,
    sscSubjectsRaw,
  };
}

// ============================================================================
// 2. SOURCE PARSERS (S1 - S8)
// ============================================================================
function parseS1(hierarchy) {
  const folderMap = {
    quant: 'quantitative-aptitude',
    reasoning: 'reasoning',
    english: 'english',
    general_awareness: 'general-awareness',
  };
  const records = [];
  for (const [folder, subjectSlug] of Object.entries(folderMap)) {
    const dir = path.join(DATA_SRC, 'ssc', 'tier1', folder);
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
    for (const file of files) {
      const rawSlug = file.replace(/\.json$/, '');
      const topicSlug =
        hierarchy.topicBySlug.has(rawSlug)
          ? rawSlug
          : hierarchy.topicAliasMap.get(`${subjectSlug}|${rawSlug.toLowerCase()}`) || rawSlug;
      const arr = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
      for (const item of arr) {
        const opts = Array.isArray(item.options) ? item.options : [];
        const idx = Number(item.correctAnswerIndex);
        records.push({
          source: 'S1',
          subjectSlug,
          topicSlug,
          questionText: item.questionText,
          optionA: opts[0],
          optionB: opts[1],
          optionC: opts[2],
          optionD: opts[3],
          correctAnswer: ['A', 'B', 'C', 'D'][idx] || '',
          explanation: item.explanation,
          difficulty: item.difficulty,
          questionType: item.questionType,
          year: item.year,
          passageId: item.passageId,
          passageText: item.passageText,
        });
      }
    }
  }
  return records;
}

function classifyS2English(qText) {
  const s = qText.toLowerCase();
  if (/synonym|antonym|nearest in meaning|opposite in meaning/.test(s)) return 'synonyms_antonyms';
  if (/idiom|phrase|meaning of the given/.test(s)) return 'idioms_phrases';
  if (/one word|one-word|substituted for the given/.test(s)) return 'one_word_substitution';
  if (/passive voice|active voice|active\/passive/.test(s)) return 'active_passive';
  if (/grammatical error|error|segment which contains/.test(s)) return 'error_spotting';
  return 'sentence_improvement';
}

function classifyS2GA(qText) {
  const s = qText.toLowerCase();
  if (/constitution|article|parliament|president|governor|fundamental|amendment|lok sabha|rajya sabha|supreme court|prime minister|panchayat|vice-president|writ|schedule/.test(s))
    return 'polity';
  if (/dynasty|empire|mughal|gandhi|independence|battle|revolt|ashoka|harappa|vedic|congress|viceroy|buddha|maurya|gupta|maratha|chola|akbar|shivaji|satyagraha/.test(s))
    return 'history';
  if (/river|mountain|ocean|planet|equator|monsoon|latitude|longitude|soil|forest|desert|strait|canal|peak|continent|volcano|himalaya|tropic|lake|pass/.test(s))
    return 'geography';
  if (/gdp|rbi|inflation|bank|tax|fiscal|budget|monetary|repo|tariff|market|currency|poverty|five year plan|gst|sebi|niti aayog/.test(s))
    return 'economics';
  if (/vitamin|acid|cell|blood|atom|newton|light|sound|disease|metal|gas|chemical|physics|biology|organ|bone|ph |si unit|lens|ohm|mirror|electron|protein|enzyme/.test(s))
    return 'general_science';
  return 'static_gk';
}

function parseS2() {
  const code = readText('ssc/tier1/seed-questionsData.ts');
  const exported = evalTsExports(code, [
    'PROFIT_LOSS_QUESTIONS',
    'REASONING_ANALOGY_QUESTIONS',
    'ENGLISH_QUESTIONS',
    'GENERAL_AWARENESS_QUESTIONS',
  ]);
  const records = [];
  const pushList = (arr, subjectSlug, getTopicSlug) => {
    for (const q of arr || []) {
      records.push({
        source: 'S2',
        subjectSlug,
        topicSlug: getTopicSlug(q.questionText),
        questionText: q.questionText,
        optionA: q.optionA,
        optionB: q.optionB,
        optionC: q.optionC,
        optionD: q.optionD,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        difficulty: q.difficulty,
      });
    }
  };
  pushList(exported.PROFIT_LOSS_QUESTIONS, 'quantitative-aptitude', () => 'profit_loss');
  pushList(exported.REASONING_ANALOGY_QUESTIONS, 'reasoning', () => 'analogy');
  pushList(exported.ENGLISH_QUESTIONS, 'english', classifyS2English);
  pushList(exported.GENERAL_AWARENESS_QUESTIONS, 'general-awareness', classifyS2GA);
  return records;
}

function mapTier2HeadingToTopic(heading) {
  const h = heading.toLowerCase();
  if (h.includes('algebra') || h.includes('polynomial')) return 't2-algebra';
  if (h.includes('geometry') || h.includes('mensuration')) return 't2-geometry-mensuration';
  if (h.includes('arithmetic')) return 't2-arithmetic';
  if (h.includes('trigonometry')) return 't2-trigonometry';
  if (h.includes('number system') || h.includes('simplification')) return 't2-number-system';
  if (h.includes('profit') || h.includes('loss') || h.includes('discount')) return 't2-profit-loss';
  if (h.includes('time, speed') || h.includes('time, speed & distance')) return 't2-time-speed-distance';
  throw new Error(`Unmapped Tier-2 Maths heading: ${heading}`);
}

function parseS3() {
  const md = readText('ssc/tier2/maths-tier2.md');
  const lines = md.split(/\r?\n/);
  const records = [];
  let currentTopic = null;
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (/^##\s+📘\s+Batch\s+\d+:/.test(line)) {
      if (!/Batch\s+1:/i.test(line)) {
        currentTopic = mapTier2HeadingToTopic(line);
      }
      i++;
      continue;
    }
    if (/^###\s+🔹\s+Section\s+/.test(line)) {
      currentTopic = mapTier2HeadingToTopic(line);
      i++;
      continue;
    }
    const qMatch = line.match(/^####\s+Q\d+\.\s*(.+)$/);
    if (qMatch) {
      let questionText = qMatch[1].trim();
      i++;
      const options = {};
      let answer = '';
      const expLines = [];
      let inExp = false;

      while (i < lines.length) {
        const l = lines[i];
        if (
          /^####\s+Q\d+\./.test(l) ||
          /^##\s+📘/.test(l) ||
          /^###\s+🔹/.test(l) ||
          /^\s*---\s*$/.test(l) ||
          /^\s*"""\s*$/.test(l)
        ) {
          break;
        }
        const optMatch = l.match(/^-\s+\*\*\(([A-D])\)\*\*\s*(.+)$/);
        if (optMatch && !inExp) {
          options[optMatch[1]] = optMatch[2].trim();
          i++;
          continue;
        }
        const ansMatch = l.match(/^\*\*Answer:\*\*\s*\(([A-D])\)/);
        if (ansMatch) {
          answer = ansMatch[1];
          i++;
          continue;
        }
        const expStart = l.match(/^\*\*Explanation:\*\*\s*(.*)$/);
        if (expStart) {
          inExp = true;
          if (expStart[1].trim()) expLines.push(expStart[1].trim());
          i++;
          continue;
        }
        if (inExp) {
          expLines.push(l.replace(/\s+$/, ''));
        } else if (l.trim() && Object.keys(options).length === 0) {
          questionText += '\n' + l.trim();
        }
        i++;
      }

      const rawExplanation = expLines.join('\n').trim();
      const explanation =
        rawExplanation ||
        (answer && options[answer] ? `Correct answer: (${answer}) ${options[answer]}` : '');
      const hasMath =
        questionText.includes('$') ||
        Object.values(options).some((o) => String(o).includes('$')) ||
        explanation.includes('$');

      records.push({
        source: 'S3',
        subjectSlug: 'ssc-t2-maths',
        topicSlug: currentTopic,
        questionText,
        optionA: options.A,
        optionB: options.B,
        optionC: options.C,
        optionD: options.D,
        correctAnswer: answer,
        explanation,
        difficulty: 'Medium',
        hasMath: hasMath ? true : undefined,
      });
      continue;
    }
    i++;
  }
  return records;
}

const S4_MAPPING = {
  'jpsc-history|ancient-india': ['prelims-gs1-history', 'prelims-gs1-hist-ancient'],
  'jpsc-history|medieval-india': ['prelims-gs1-history', 'prelims-gs1-hist-medieval'],
  'jpsc-history|modern-india': ['prelims-gs1-history', 'prelims-gs1-hist-modern'],
  'jpsc-geography|general-physical-geography': ['prelims-gs1-geography', 'prelims-gs1-geo-physical'],
  'jpsc-geography|economic-social-geography': ['prelims-gs1-geography', 'prelims-gs1-geo-economic'],
  'jpsc-polity|indian-constitution': ['prelims-gs1-polity', 'prelims-gs1-pol-const'],
  'jpsc-polity|public-administration': ['prelims-gs1-polity', 'prelims-gs1-pol-pubad'],
  'jpsc-polity|panchayati-raj': ['prelims-gs1-polity', 'prelims-gs1-pol-decentralization'],
  'jpsc-economy|basic-economy': ['prelims-gs1-economy', 'prelims-gs1-eco-basics'],
  'jpsc-economy|sustainable-development': ['prelims-gs1-economy', 'prelims-gs1-eco-sustainable'],
  'jpsc-economy|economic-reforms': ['prelims-gs1-economy', 'prelims-gs1-eco-reforms'],
  'jpsc-science|general-science': ['prelims-gs1-science', 'prelims-gs1-sci-general'],
  'jpsc-science|agriculture-science': ['prelims-gs1-science', 'prelims-gs1-sci-agri'],
  'jpsc-science|information-technology': ['prelims-gs1-science', 'prelims-gs1-sci-ict'],
  'jpsc-jharkhand|*': ['prelims-gs1-jharkhand', 'prelims-gs1-jh-gk'],
  'jpsc-current-affairs|*': ['prelims-gs1-current', 'prelims-gs1-cur-latest'],
  'jpsc-miscellaneous|human-rights': ['prelims-gs1-misc', 'prelims-gs1-misc-hr'],
  'jpsc-miscellaneous|environment-biodiversity': ['prelims-gs1-misc', 'prelims-gs1-misc-env'],
  'jpsc-miscellaneous|disaster-management': ['prelims-gs1-misc', 'prelims-gs1-misc-disaster'],
  'jpsc-miscellaneous|sports-urbanization-misc': ['prelims-gs1-misc', 'prelims-gs1-misc-sports'],
};

function parseS4() {
  const dir = path.join(DATA_SRC, 'jpsc', 'paper1-legacy');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
  const records = [];
  for (const file of files) {
    const arr = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    for (const q of arr) {
      const exactKey = `${q.subjectSlug}|${q.topicSlug}`;
      const wildKey = `${q.subjectSlug}|*`;
      const mapped = S4_MAPPING[exactKey] || S4_MAPPING[wildKey];
      if (!mapped) {
        throw new Error(`Unmapped S4 legacy slug: ${exactKey} in ${file}`);
      }
      const opts = Array.isArray(q.options) ? q.options : [];
      const idx = Number(q.correctAnswerIndex);
      records.push({
        source: 'S4',
        subjectSlug: mapped[0],
        topicSlug: mapped[1],
        questionText: q.questionText,
        optionA: opts[0],
        optionB: opts[1],
        optionC: opts[2],
        optionD: opts[3],
        correctAnswer: ['A', 'B', 'C', 'D'][idx] || '',
        explanation: q.explanation,
        difficulty: q.difficulty,
        questionType: q.questionType,
        year: q.year,
      });
    }
  }
  return records;
}

const S5_MAPPING = {
  'jpsc-p2-tribal-governance|munda-nagvanshi-governance': ['prelims-gs2-history', 'prelims-gs2-hist-munda'],
  'jpsc-p2-tribal-governance|munda-manki-dhoklo': ['prelims-gs2-history', 'prelims-gs2-hist-manki'],
  'jpsc-p2-tribal-governance|padha-panchayat-manjhi': ['prelims-gs2-history', 'prelims-gs2-hist-parha'],
  'jpsc-p2-movements-personalities|statehood-movement': ['prelims-gs2-movement', 'prelims-gs2-mov-state'],
  'jpsc-p2-movements-personalities|*': ['prelims-gs2-movement', 'prelims-gs2-mov-freedom'],
  'jpsc-p2-land-laws|cnt-act-1908': ['prelims-gs2-land-laws', 'prelims-gs2-land-cnt'],
  'jpsc-p2-land-laws|spt-act-1949': ['prelims-gs2-land-laws', 'prelims-gs2-land-spt'],
  'jpsc-p2-geography-rivers|*': ['prelims-gs2-econ-dev', 'prelims-gs2-econ-dev-geo'],
  'jpsc-p2-minerals-industries|mineral-resources-mining': ['prelims-gs2-econ-dev', 'prelims-gs2-econ-dev-geo'],
  'jpsc-p2-minerals-industries|industrial-policies-plants': ['prelims-gs2-industries', 'prelims-gs2-indus-major'],
  'jpsc-p2-schemes-development|*': ['prelims-gs2-schemes', 'prelims-gs2-schemes-jh'],
  'jpsc-p2-forest-environment|forest-wildlife-sanctuaries': ['prelims-gs2-forest', 'prelims-gs2-forest-mgmt'],
  'jpsc-p2-forest-environment|environmental-issues-disaster': ['prelims-gs2-env', 'prelims-gs2-env-facts'],
  'jpsc-p2-culture-sports|folk-literature-dance-festivals': ['prelims-gs2-folk', 'prelims-gs2-folk-arts'],
  'jpsc-p2-culture-sports|sports-stadiums': ['prelims-gs2-sports', 'prelims-gs2-sports-jh'],
  'jpsc-p2-culture-sports|famous-personalities-awards': ['prelims-gs2-current', 'prelims-gs2-curr-jh'],
};

function parseS5() {
  const code = readText('jpsc/paper2-legacy/paper2Data.ts');
  const exported = evalTsExports(code, ['PAPER_2_QUESTIONS']);
  const records = [];
  for (const q of exported.PAPER_2_QUESTIONS || []) {
    const exactKey = `${q.subjectSlug}|${q.topicSlug}`;
    const wildKey = `${q.subjectSlug}|*`;
    const mapped = S5_MAPPING[exactKey] || S5_MAPPING[wildKey];
    if (!mapped) {
      throw new Error(`Unmapped S5 legacy slug: ${exactKey}`);
    }
    records.push({
      source: 'S5',
      subjectSlug: mapped[0],
      topicSlug: mapped[1],
      questionText: q.questionText,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      difficulty: q.difficulty,
      questionType: q.questionType,
      year: q.sourceYear,
    });
  }
  return records;
}

function parseS6() {
  const content = readText('jpsc/history/ancient-1.md');
  const blocks = content.split(/##\s+Question\s+\d+/i).filter((b) => b.includes('**English:**'));
  const records = [];
  for (const block of blocks) {
    const qTextMatch = block.match(/\*\*English:\*\*\s*([\s\S]+?)(?=\*\*Hindi:\*\*|$)/);
    const qTextHiMatch = block.match(/\*\*Hindi:\*\*\s*([\s\S]+?)(?=\n-\s*A\.|$)/);
    const optAMatch = block.match(/-\s*A\.\s*(.+)/);
    const optBMatch = block.match(/-\s*B\.\s*(.+)/);
    const optCMatch = block.match(/-\s*C\.\s*(.+)/);
    const optDMatch = block.match(/-\s*D\.\s*(.+)/);
    const correctMatch = block.match(/\*\*Correct Answer:\*\*\s*([A-D])/);
    const correctHiMatch = block.match(/\*\*Correct Option \(Hindi\):\*\*\s*(.+)/);
    const diffMatch = block.match(/\*\*Difficulty:\*\*\s*(Easy|Medium|Hard)/i);
    const typeMatch = block.match(/\*\*Question Type:\*\*\s*([A-Z_]+)/);

    const optMap = {
      A: optAMatch?.[1]?.trim() || '',
      B: optBMatch?.[1]?.trim() || '',
      C: optCMatch?.[1]?.trim() || '',
      D: optDMatch?.[1]?.trim() || '',
    };
    const ans = correctMatch?.[1]?.trim() || '';
    const expEn = ans && optMap[ans] ? `Correct answer: ${optMap[ans]}` : `Correct answer: ${ans}`;
    const expHi = correctHiMatch ? `सही उत्तर: ${correctHiMatch[1].trim()}` : undefined;

    records.push({
      source: 'S6',
      subjectSlug: 'prelims-gs1-history',
      topicSlug: 'prelims-gs1-hist-ancient',
      questionText: qTextMatch?.[1]?.trim() || '',
      questionText_hi: qTextHiMatch?.[1]?.trim() || undefined,
      optionA: optMap.A,
      optionB: optMap.B,
      optionC: optMap.C,
      optionD: optMap.D,
      correctAnswer: ans,
      explanation: expEn,
      explanation_hi: expHi,
      difficulty: diffMatch?.[1] || 'Medium',
      questionType: typeMatch?.[1]?.trim() || 'PRACTICE',
    });
  }
  return records;
}

function parseS7() {
  const dir = path.join(DATA_SRC, 'jpsc', 'history');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
  const records = [];
  for (const file of files) {
    let topicSlug = 'prelims-gs1-hist-ancient';
    if (file.startsWith('medieval-')) topicSlug = 'prelims-gs1-hist-medieval';
    else if (file.startsWith('modern-')) topicSlug = 'prelims-gs1-hist-modern';
    const arr = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    for (const q of arr) {
      records.push({
        source: 'S7',
        subjectSlug: 'prelims-gs1-history',
        topicSlug,
        questionText: q.questionText,
        questionText_hi: q.questionText_hi,
        optionA: q.optionA,
        optionB: q.optionB,
        optionC: q.optionC,
        optionD: q.optionD,
        optionA_hi: q.optionA_hi,
        optionB_hi: q.optionB_hi,
        optionC_hi: q.optionC_hi,
        optionD_hi: q.optionD_hi,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        explanation_hi: q.explanation_hi,
        difficulty: q.difficulty,
        questionType: q.questionType,
      });
    }
  }
  return records;
}

function splitOptionEnHi(raw) {
  const str = String(raw || '').trim();
  const idx = str.lastIndexOf(' / ');
  if (idx === -1) return [str, str];
  return [str.slice(0, idx).trim(), str.slice(idx + 3).trim()];
}

function parseS8() {
  const dir = path.join(DATA_SRC, 'jpsc', 'jharkhand-gk');
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort((a, b) => Number(a.replace('.md', '')) - Number(b.replace('.md', '')));
  const records = [];
  for (const file of files) {
    const content = fs.readFileSync(path.join(dir, file), 'utf8');
    const blocks = content.split(/^##\s+Q\d+\.\s*/m).slice(1);
    for (const block of blocks) {
      const lines = block.split(/\r?\n/);
      const questionText = (lines[0] || '').trim();
      const rest = lines.slice(1).join('\n');

      const hiMatch = rest.match(/\*\*हिंदी:\*\*\s*([\s\S]+?)(?=\n\*\*A\.\*\*|$)/);
      const optAMatch = rest.match(/\*\*A\.\*\*\s*(.+)/);
      const optBMatch = rest.match(/\*\*B\.\*\*\s*(.+)/);
      const optCMatch = rest.match(/\*\*C\.\*\*\s*(.+)/);
      const optDMatch = rest.match(/\*\*D\.\*\*\s*(.+)/);
      const ansMatch = rest.match(/\*\*Correct Answer:\*\*\s*([A-D])/);
      const expEnMatch = rest.match(/\*\*Explanation \(English\):\*\*\s*([\s\S]+?)(?=\n\*\*व्याख्या|$)/);
      const expHiMatch = rest.match(/\*\*व्याख्या \(हिंदी\):\*\*\s*([\s\S]+?)(?=\n\*\*Difficulty:|$)/);
      const diffMatch = rest.match(/\*\*Difficulty:\*\*\s*(Easy|Medium|Hard)/i);
      const typeMatch = rest.match(/\*\*Question Type:\*\*\s*(.+)/);

      const [optionA, optionA_hi] = splitOptionEnHi(optAMatch?.[1] || '');
      const [optionB, optionB_hi] = splitOptionEnHi(optBMatch?.[1] || '');
      const [optionC, optionC_hi] = splitOptionEnHi(optCMatch?.[1] || '');
      const [optionD, optionD_hi] = splitOptionEnHi(optDMatch?.[1] || '');

      records.push({
        source: 'S8',
        subjectSlug: 'prelims-gs1-jharkhand',
        topicSlug: 'prelims-gs1-jh-gk',
        questionText,
        questionText_hi: hiMatch?.[1]?.trim() || undefined,
        optionA,
        optionB,
        optionC,
        optionD,
        optionA_hi,
        optionB_hi,
        optionC_hi,
        optionD_hi,
        correctAnswer: ansMatch?.[1]?.trim() || '',
        explanation: expEnMatch?.[1]?.trim() || '',
        explanation_hi: expHiMatch?.[1]?.trim() || undefined,
        difficulty: diffMatch?.[1] || 'Medium',
        questionType: typeMatch?.[1]?.trim() || 'PRACTICE',
      });
    }
  }
  return records;
}

const DOCS_SET_FILES = [
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/History of India/Ancient India.md',
    subjectSlug: 'prelims-gs1-history',
    topicSlug: 'prelims-gs1-hist-ancient',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/History of India/Medieval India.md',
    subjectSlug: 'prelims-gs1-history',
    topicSlug: 'prelims-gs1-hist-medieval',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/History of India/Modern India.md',
    subjectSlug: 'prelims-gs1-history',
    topicSlug: 'prelims-gs1-hist-modern',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Geography of India/General Geography.md',
    subjectSlug: 'prelims-gs1-geography',
    topicSlug: 'prelims-gs1-geo-general',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Geography of India/Physical Geography.md',
    subjectSlug: 'prelims-gs1-geography',
    topicSlug: 'prelims-gs1-geo-physical',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Geography of India/Economic Geography.md',
    subjectSlug: 'prelims-gs1-geography',
    topicSlug: 'prelims-gs1-geo-economic',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Geography of India/Social & Demographic Geography.md',
    subjectSlug: 'prelims-gs1-geography',
    topicSlug: 'prelims-gs1-geo-social',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Indian Polity & Governance/Constitution of India.md',
    subjectSlug: 'prelims-gs1-polity',
    topicSlug: 'prelims-gs1-pol-const',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Indian Polity & Governance/Public Administration & Good Governance.md',
    subjectSlug: 'prelims-gs1-polity',
    topicSlug: 'prelims-gs1-pol-pubad',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Indian Polity & Governance/Decentralization.md',
    subjectSlug: 'prelims-gs1-polity',
    topicSlug: 'prelims-gs1-pol-decentralization',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Indian Economy & Sustainable Development/Indian Economy Basics.md',
    subjectSlug: 'prelims-gs1-economy',
    topicSlug: 'prelims-gs1-eco-basics',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Indian Economy & Sustainable Development/Sustainable Development & Economic Issues.md',
    subjectSlug: 'prelims-gs1-economy',
    topicSlug: 'prelims-gs1-eco-sustainable',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Indian Economy & Sustainable Development/Economic Reforms & Globalization.md',
    subjectSlug: 'prelims-gs1-economy',
    topicSlug: 'prelims-gs1-eco-reforms',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Jharkhand General Awareness/History, Society, Culture & Heritage.md',
    subjectSlug: 'prelims-gs1-jharkhand',
    topicSlug: 'prelims-gs1-jh-gk',
    mode: 'md',
  },  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Science & Technology/General Science.md',
    subjectSlug: 'prelims-gs1-science',
    topicSlug: 'prelims-gs1-sci-general',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Science & Technology/Agriculture & Tech Development.md',
    subjectSlug: 'prelims-gs1-science',
    topicSlug: 'prelims-gs1-sci-agri',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Science & Technology/ICT.md',
    subjectSlug: 'prelims-gs1-science',
    topicSlug: 'prelims-gs1-sci-ict',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/General Awareness (Miscellaneous)/Environment & Climate Change.md',
    subjectSlug: 'prelims-gs1-misc',
    topicSlug: 'prelims-gs1-misc-env',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/General Awareness (Miscellaneous)/Human Rights.md',
    subjectSlug: 'prelims-gs1-misc',
    topicSlug: 'prelims-gs1-misc-hr',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/General Awareness (Miscellaneous)/Disaster Management.md',
    subjectSlug: 'prelims-gs1-misc',
    topicSlug: 'prelims-gs1-misc-disaster',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/General Awareness (Miscellaneous)/Sports.md',
    subjectSlug: 'prelims-gs1-misc',
    topicSlug: 'prelims-gs1-misc-sports',
    mode: 'md',
  },
  {
    relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/General Awareness (Miscellaneous)/UN & International Agencies.md',
    subjectSlug: 'prelims-gs1-misc',
    topicSlug: 'prelims-gs1-misc-un',
    mode: 'md',
  },
  // Auto-discover all SSC CGL curated topic-wise set files (excluding legacy single mixed Sectional Sets.md so topic setNumbers stay exact 25-Q sets).
  ...(() => {
    const sscBase = path.join(ROOT, 'Docs/EXAMS - SUBJECTS/SSC CGL SUBJECTS/QUESTIONS');
    const folderSubjectMap = {
      'General Awareness': 'general-awareness',
      'Quantitative Aptitude': 'quantitative-aptitude',
      'General Intelligence & Reasoning': 'reasoning',
      'English Comprehension': 'english',
      'Tier 2 Mathematics': 'ssc-t2-maths',
    };
    const fallbackTopicMap = {
      'Indian Polity.md': 'polity',
      'History.md': 'history',
      'Geography.md': 'geography',
      'Economics.md': 'economics',
      'General Science.md': 'general_science',
      'Static GK.md': 'static_gk',
    };
    const specs = [];
    for (const [folder, subjectSlug] of Object.entries(folderSubjectMap)) {
      const dir = path.join(sscBase, folder);
      if (!fs.existsSync(dir)) continue;
      for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'Sectional Sets.md').sort()) {
        specs.push({
          relPath: `Docs/EXAMS - SUBJECTS/SSC CGL SUBJECTS/QUESTIONS/${folder}/${file}`,
          subjectSlug,
          topicSlug: fallbackTopicMap[file],
          mode: 'md',
        });
      }
    }
    return specs;
  })(),
  // Files that cover several topics: every question names its own topicSlug and the subject follows from it.
  ...[
    'JPSC SUBJECTS/QUESTIONS/GS Paper II (Jharkhand)/Land Laws.md',
    'JPSC SUBJECTS/QUESTIONS/GS Paper II (Jharkhand)/History & Governance Systems.md',
    'JPSC SUBJECTS/QUESTIONS/GS Paper II (Jharkhand)/Movement & Personalities.md',
    'JPSC SUBJECTS/QUESTIONS/GS Paper II (Jharkhand)/Identity & Folk Culture.md',
    'JPSC SUBJECTS/QUESTIONS/GS Paper II (Jharkhand)/Literature, Education, Sports & Geography.md',
    'JPSC SUBJECTS/QUESTIONS/GS Paper II (Jharkhand)/Industry, Schemes, Forest & Environment.md',
    'JPSC SUBJECTS/QUESTIONS/Current Events & Miscellaneous/Current Affairs & Miscellaneous.md',
  ].map((p) => ({ relPath: `Docs/EXAMS - SUBJECTS/${p}`, mode: 'md' })),
  // Short, direct versions of JPSC questions that were longer than the real paper (exam-fit guard below).
  // Each one names the long question it replaces (derivedFrom) and stays in that question's set.
  ...['economy', 'geography', 'history', 'jharkhand', 'misc', 'polity', 'science', 'current'].map((s) => ({
    relPath: `Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Exam-Fit Short Questions/${s}.md`, mode: 'md',
  })),
  // Questions transcribed from real papers. pyqVerified is honoured only here, and only where the answer
  // was matched against the official JPSC key.
  { relPath: 'Docs/EXAMS - SUBJECTS/JPSC SUBJECTS/QUESTIONS/Previous Year Papers/JPSC Prelims.md', mode: 'md', realPapers: true },
];

function parseS9(hierarchy) {
  const records = [];
  const blockRe =
    /^## Set (\d+)(?:\s*[—–-]\s*([^\n]+))?\s*\r?\n[\s\S]*?```json\s*\r?\n([\s\S]*?)\r?\n```/gm;

  for (const spec of DOCS_SET_FILES) {
    const abs = path.join(ROOT, spec.relPath);
    if (!fs.existsSync(abs)) continue;
    const rawText = fs.readFileSync(abs, 'utf8');

    const pushItems = (arr, fallbackSetNo, fallbackSetTitle) => {
      for (const q of arr) {
        const setNumber = Number.isFinite(Number(q.set)) ? Number(q.set) : fallbackSetNo;
        records.push({
          source: 'S9',
          subjectSlug: spec.subjectSlug || hierarchy.topicBySlug.get(q.topicSlug)?.subjectId,
          topicSlug: q.topicSlug || spec.topicSlug,
          passageId: q.passageId,
          passageText: q.passageText,
          derivedFrom: cleanOptionalString(q.derivedFrom),
          itemKey: cleanOptionalString(q.itemKey),
          realPaper: spec.realPapers === true,
          pyqVerified: spec.realPapers === true && q.pyqVerified === true,
          setNumber: setNumber > 0 ? setNumber : undefined,
          setTitle: cleanOptionalString(q.setTitle || fallbackSetTitle),
          chapter: cleanOptionalString(q.chapter),
          subtopic: cleanOptionalString(q.subtopic),
          questionText: q.questionText,
          questionText_hi: q.questionText_hi,
          optionA: q.optionA,
          optionB: q.optionB,
          optionC: q.optionC,
          optionD: q.optionD,
          optionA_hi: q.optionA_hi,
          optionB_hi: q.optionB_hi,
          optionC_hi: q.optionC_hi,
          optionD_hi: q.optionD_hi,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          explanation_hi: q.explanation_hi,
          difficulty: q.difficulty,
          questionType: q.questionType || 'PRACTICE',
          year: typeof q.year === 'number' ? q.year : undefined,
          pyqExam: cleanOptionalString(q.pyqExam || q.exam),
          pyqPaper: cleanOptionalString(q.pyqPaper || q.paper),
        });
      }
    };

    if (spec.mode === 'json') {
      const arr = JSON.parse(rawText);
      if (Array.isArray(arr)) pushItems(arr, undefined);
      continue;
    }

    blockRe.lastIndex = 0;
    let match;
    while ((match = blockRe.exec(rawText)) !== null) {
      const setNo = Number(match[1]);
      const setTitle = cleanOptionalString(match[2]);
      const arr = JSON.parse(match[3]);
      if (Array.isArray(arr)) pushItems(arr, setNo, setTitle);
    }
  }
  return records;
}

// ============================================================================
// 3. NORMALISE, VALIDATE, DEDUP
// ============================================================================
// Collapses the many spellings of one exam ("UPSC CSE Prelims", "UPSC Civil Services (Prelims)") into one label.
function normaliseExamName(name) {
  const s = String(name).replace(/\s+/g, ' ').trim();
  const rules = [
    [/^UPSC (CSE|Civil Services)\b/i, 'UPSC CSE'],
    [/^UPSC NDA/i, 'UPSC NDA'],
    [/^UPSC CDS/i, 'UPSC CDS'],
    [/^UPSC CAPF/i, 'UPSC CAPF'],
    [/^UPPSC RO\/ARO/i, 'UPPSC RO/ARO'],
    [/^UPPSC BEO/i, 'UPPSC BEO'],
    [/^UPPSC\b/i, 'UPPSC'],
    [/^BPSC\b/i, 'BPSC'],
    [/^MPPSC\b/i, 'MPPSC'],
    [/^CGPSC\b/i, 'CGPSC'],
    [/^JPSC\b/i, 'JPSC'],
    [/^GPSC\b/i, 'GPSC'],
    [/^APPSC\b/i, 'APPSC'],
    [/^(KAS|KPSC KAS)$/i, 'KPSC KAS'],
    [/^SSC CGL\b/i, 'SSC CGL'],
  ];
  for (const [re, label] of rules) if (re.test(s)) return label || s;
  return s;
}

function richnessScore(q) {
  let score = 0;
  if (q.setNumber) score += 10;
  if (q.chapter) score += 2;
  if (q.questionText_hi) score += 3;
  if (q.optionA_hi && q.optionB_hi && q.optionC_hi && q.optionD_hi) score += 2;
  if (q.explanation_hi) score += 2;
  if (q.explanation && !q.explanation.startsWith('Correct answer:')) score += 2;
  if (q.year || q.pyqYear) score += 1;
  if (q.pyqExam) score += 1;
  if (q.questionType) score += 1;
  return score;
}

function cleanOptionalString(val) {
  if (val === undefined || val === null) return undefined;
  const s = String(val).trim();
  return s.length > 0 ? s : undefined;
}

function main() {
  const hierarchy = buildHierarchy();
  const rawSources = [
    ...parseS1(hierarchy),
    ...parseS2(),
    ...parseS3(),
    ...parseS4(),
    ...parseS5(),
    ...parseS6(),
    ...parseS7(),
    ...parseS8(),
    ...parseS9(hierarchy),
  ];

  const sourceStats = {};
  for (const id of ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9']) {
    sourceStats[id] = { parsed: 0, valid: 0, invalid: 0, duplicates: 0 };
  }

  const invalidDetails = [];
  const dedupMap = new Map();

  for (const raw of rawSources) {
    const st = sourceStats[raw.source];
    st.parsed++;

    const sub = hierarchy.subjectBySlug.get(raw.subjectSlug);
    const top = hierarchy.topicBySlug.get(raw.topicSlug);

    const questionText = String(raw.questionText || '').trim();
    const optionA = String(raw.optionA || '').trim();
    const optionB = String(raw.optionB || '').trim();
    const optionC = String(raw.optionC || '').trim();
    const optionD = String(raw.optionD || '').trim();
    const correctAnswer = String(raw.correctAnswer || '').trim().toUpperCase();
    const explanation = String(raw.explanation || '').trim();
    const difficulty = normaliseDifficulty(raw.difficulty);
    const passageId = cleanOptionalString(raw.passageId);
    const passageText = cleanOptionalString(raw.passageText);

    const opts = [optionA, optionB, optionC, optionD];
    const distinctOpts = new Set(opts.map((o) => o.toLowerCase()));

    let failReason = null;
    if (!sub) failReason = `Unknown subject: ${raw.subjectSlug}`;
    else if (!top || top.subjectId !== sub.slug) failReason = `Unknown/mismatched topic: ${raw.topicSlug} for ${raw.subjectSlug}`;
    else if (!questionText) failReason = 'Empty questionText';
    else if (opts.some((o) => !o)) failReason = 'Empty option';
    else if (distinctOpts.size < 4) failReason = 'Duplicate options';
    else if (!['A', 'B', 'C', 'D'].includes(correctAnswer)) failReason = `Invalid correctAnswer: ${correctAnswer}`;
    else if (!explanation) failReason = 'Empty explanation';
    else if (Boolean(passageId) !== Boolean(passageText)) failReason = 'passageId and passageText must both be set';

    if (failReason) {
      st.invalid++;
      invalidDetails.push(`[${raw.source}] ${raw.subjectSlug}/${raw.topicSlug}: ${failReason} — "${questionText.slice(0, 60)}"`);
      continue;
    }

    const normStem = normaliseText(questionText);
    const dedupSeed = passageId ? `${sub.slug}|${passageId}|${normStem}` : `${sub.slug}|${normStem}`;
    // Short versions may share a stem ("Which of the following came first?"), so their options are part of the key.
    // Exam stems such as "Select the correctly spelt word." are the same for many questions, so those source
    // rows carry an itemKey that keeps each one separate.
    const dedupKey = raw.derivedFrom
      ? `${dedupSeed}|${raw.derivedFrom}|${normaliseText(optionA)}`
      : raw.itemKey ? `${dedupSeed}|${raw.itemKey}` : dedupSeed;
    const _id = 'q_' + sha1Hex(dedupKey).slice(0, 12);
    // Source files prefix some stems with internal tags like "[Q12]" or "[OWS-3]". Strip them for display
    // AFTER computing _id/dedupKey, so question IDs (and users' saved progress) stay unchanged.
    const displayText = stripSourceTag(questionText);

    const rawQt = cleanOptionalString(raw.questionType);
    const rawPyqExam = cleanOptionalString(raw.pyqExam);
    const rawPyqPaper = cleanOptionalString(raw.pyqPaper);
    const parsedYear =
      typeof raw.year === 'number' && !Number.isNaN(raw.year) ? raw.year : undefined;
    // Source badge only where the source itself names the exam and year; never guess an exam from the data source.
    const isSourcePyq = Boolean(rawPyqExam) && parsedYear !== undefined;

    const record = {
      _id,
      examId: sub.examId.slug,
      stageId: sub.stageId.slug,
      paperId: sub.paperId.slug,
      subjectId: sub.slug,
      topicId: top.slug,
      passageId,
      passageText,
      questionText: displayText,
      questionText_hi: raw.questionText_hi ? stripSourceTag(cleanOptionalString(raw.questionText_hi)) : undefined,
      optionA,
      optionB,
      optionC,
      optionD,
      optionA_hi: cleanOptionalString(raw.optionA_hi),
      optionB_hi: cleanOptionalString(raw.optionB_hi),
      optionC_hi: cleanOptionalString(raw.optionC_hi),
      optionD_hi: cleanOptionalString(raw.optionD_hi),
      correctAnswer,
      explanation,
      explanation_hi: cleanOptionalString(raw.explanation_hi),
      difficulty,
      questionType: rawQt,
      year: parsedYear,
      pyqExam: isSourcePyq ? normaliseExamName(rawPyqExam) : undefined,
      pyqPaper: isSourcePyq ? rawPyqPaper : undefined,
      pyqYear: isSourcePyq ? parsedYear : undefined,
      pyqVerified: isSourcePyq && raw.pyqVerified ? true : undefined,
      setNumber: typeof raw.setNumber === 'number' && raw.setNumber > 0 ? raw.setNumber : undefined,
      setTitle: cleanOptionalString(raw.setTitle),
      chapter: cleanOptionalString(raw.chapter),
      subtopic: cleanOptionalString(raw.subtopic),
      hasMath: raw.hasMath || undefined,
    };
    // Strip undefined keys
    for (const k of Object.keys(record)) {
      if (record[k] === undefined) delete record[k];
    }

    if (dedupMap.has(dedupKey)) {
      const existing = dedupMap.get(dedupKey);
      if (richnessScore(record) > richnessScore(existing.record)) {
        sourceStats[existing.source].duplicates++;
        sourceStats[existing.source].valid--;
        dedupMap.set(dedupKey, { source: raw.source, record, realPaper: raw.realPaper });
        st.valid++;
      } else {
        st.duplicates++;
      }
    } else {
      dedupMap.set(dedupKey, { source: raw.source, record, realPaper: raw.realPaper });
      st.valid++;
    }
  }

  // Some source files repeat the same item behind different internal tags ("[Id-23] …", "[Id-28] …").
  // The tag is part of the ID hash, so the copies survive the dedup above. Keep one canonical record per
  // identical displayed question (its ID is unchanged) and drop the other copies from the published data,
  // so no page, practice set or mock shows the same question twice. (Removed 2026-12-02, before launch:
  // no saved attempts referenced the dropped IDs.)
  const displayKey = (r) => [r.subjectId, r.passageId || '', normaliseText(r.questionText), normaliseText(r.optionA), normaliseText(r.optionB),
    normaliseText(r.optionC), normaliseText(r.optionD), r.correctAnswer].join('|');
  const displayGroups = new Map();
  for (const { record } of dedupMap.values()) {
    const key = displayKey(record);
    if (!displayGroups.has(key)) displayGroups.set(key, []);
    displayGroups.get(key).push(record);
  }
  let displayCloneCount = 0;
  const repeatedCopies = new Set();
  for (const group of displayGroups.values()) {
    if (group.length < 2) continue;
    group.sort((a, b) => a._id.localeCompare(b._id));
    // Prefer the copy whose source text had no tag (its ID is the hash of the displayed stem).
    const untaggedId = (r) =>
      'q_' + sha1Hex(r.passageId ? `${r.subjectId}|${r.passageId}|${normaliseText(r.questionText)}` : `${r.subjectId}|${normaliseText(r.questionText)}`).slice(0, 12);
    const canonical = group.find((r) => r._id === untaggedId(r)) ?? group[0];
    for (const r of group) {
      if (r === canonical) continue;
      repeatedCopies.add(r);
      displayCloneCount++;
    }
  }
  for (const [key, entry] of [...dedupMap]) {
    if (!repeatedCopies.has(entry.record)) continue;
    dedupMap.delete(key);
    sourceStats[entry.source].valid--;
    sourceStats[entry.source].duplicates++;
  }

  // A "PYQ" label is a factual claim and needs evidence: the question, as worded, must appear in an official paper.
  // Web check on 2026-12-02 (sample per exam/subject/year): none of the SSC "PYQ 2023/2024" items was found in an
  // SSC CGL paper (one matched an SSC CHSL 2023 paper); the JPSC "OFFICIAL_PYQ" items are reworded, and the one
  // topic found in a JPSC paper (Mahuadanr, 2016) sits in a different paper with different wording. So no set is
  // verified. List a set here only with the official source (paper PDF or answer key) after checking each question.
  const VERIFIED_PYQ_SETS = {
    // 'jpsc|2021': 'https://jpsc.gov.in/sam_question_paper.php — Civil Services PT 2021, GS I + II, checked by <name> on <date>',
  };
  const unverifiedPyq = [];
  for (const { record } of dedupMap.values()) {
    if (record.questionType !== 'PYQ') continue;
    if (VERIFIED_PYQ_SETS[`${record.examId}|${record.year}`]) {
      record.pyqVerified = true;
      continue;
    }
    unverifiedPyq.push(record._id);
    record.questionType = 'PRACTICE';
    delete record.year;
  }

  // Within a verified set, items whose three wrong options are the same filler set as at least two other questions in
  // the same topic (e.g. "Opposite meaning / Minor inconvenience / Sudden anger") are templated, not exam papers.
  const wrongOptionsKey = (r) => r.topicId + '|' + ['A', 'B', 'C', 'D'].filter((k) => k !== r.correctAnswer)
    .map((k) => normaliseText(r['option' + k])).sort().join('|');
  const wrongOptionUse = new Map();
  for (const { record } of dedupMap.values()) {
    if (record.cloneOf) continue;
    const key = wrongOptionsKey(record);
    wrongOptionUse.set(key, (wrongOptionUse.get(key) || 0) + 1);
  }
  const demotedPyq = [];
  for (const { record } of dedupMap.values()) {
    const isTemplated = (wrongOptionUse.get(wrongOptionsKey(record)) || 0) >= 3;
    if (!isTemplated) continue;
    if (record.questionType === 'PYQ') {
      demotedPyq.push(`${record._id} ${record.subjectId}/${record.topicId} (${record.year ?? 'no year'}): ${record.questionText.slice(0, 90).replace(/\s+/g, ' ')}`);
      record.questionType = 'PRACTICE';
      delete record.year;
    }
    delete record.pyqExam;
    delete record.pyqPaper;
    delete record.pyqYear;
  }

  // --- Quality pass (review of 2026-12-02) ---------------------------------------------------------------------
  // Drop items that cannot be repaired: filler wrong options ("Opposite meaning / Sudden anger", "Part A / Part D"),
  // stems that leak their options or rule ("(Options: 121, 169...)", "where the relation is product…"), and
  // generated Jharkhand items that mix Hindi words into an English sentence or option. Repair generated
  // fill-in templates ("Which of the following correctly completes the statement: X?") into "X ____.", and fix
  // ordinals such as "21th". IDs are not touched.
  const FILLER_OPTION_TEXTS = new Set(['opposite meaning', 'minor inconvenience', 'sudden anger', 'part a', 'part d']);
  const BROKEN_STEM_RE = /\(Options:|where the relation is/i;
  const DEVANAGARI_RE = /[ऀ-ॿ]/;
  const LATIN_WORD_RE = /[A-Za-z]{3,}/g;
  const QUOTED_RE = /[“"‘'][^”"’']*[”"’']/g;
  const FILL_IN_TEMPLATES = [
    /^Which of the following correctly completes the statement:\s*([\s\S]+?)\s*\??\s*$/,
    /^Which option correctly identifies the answer to the following Jharkhand tribal-society fact:\s*([\s\S]+?)\s*\??\s*$/,
    /^Consider the following statement:\s*[“"]([\s\S]+?)[”"]\.\s*Which option gives the correct conclusion\?\s*$/,
  ];
  const fixOrdinals = (text) => String(text).replace(/\b(\d+)(st|nd|rd|th)\b/g, (m, n) => {
    const v = Number(n);
    const suffix = v % 100 >= 11 && v % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[v % 10] ?? 'th');
    return n + suffix;
  });
  const lowQualityRemoved = [];
  const qualityStats = { templatesRewritten: 0, ordinalsFixed: 0 };
  for (const [key, entry] of [...dedupMap]) {
    const r = entry.record;
    const wrong = OPTION_KEYS.filter((k) => k !== r.correctAnswer).map((k) => String(r['option' + k]).trim().toLowerCase());
    const latinWords = (String(r.questionText).match(LATIN_WORD_RE) || []).length;
    let reason = null;
    if (wrong.filter((o) => FILLER_OPTION_TEXTS.has(o)).length >= 2) reason = 'filler wrong options';
    else if (BROKEN_STEM_RE.test(r.questionText)) reason = 'stem leaks its options or rule';
    else if (latinWords >= 3 && DEVANAGARI_RE.test(String(r.questionText).replace(QUOTED_RE, ' '))) reason = 'Hindi words inside an English stem';
    else if (OPTION_KEYS.some((k) => DEVANAGARI_RE.test(String(r['option' + k])) && /[A-Za-z]{3,}/.test(String(r['option' + k])))) reason = 'option mixes Hindi and English';
    if (reason) {
      lowQualityRemoved.push(`${r._id} ${r.subjectId}/${r.topicId}: ${reason} — ${String(r.questionText).slice(0, 90).replace(/\s+/g, ' ')}`);
      dedupMap.delete(key);
      sourceStats[entry.source].valid--;
      sourceStats[entry.source].invalid++;
      continue;
    }
    for (const re of FILL_IN_TEMPLATES) {
      const m = String(r.questionText).match(re);
      if (!m) continue;
      r.questionText = `${m[1].trim().replace(/[?.:\s]+$/, '')} ____.`;
      qualityStats.templatesRewritten++;
      break;
    }
    for (const field of ['questionText', 'optionA', 'optionB', 'optionC', 'optionD', 'explanation']) {
      if (typeof r[field] !== 'string') continue;
      const fixed = fixOrdinals(r[field]);
      if (fixed !== r[field]) { r[field] = fixed; qualityStats.ordinalsFixed++; }
    }
  }

  // Exam-fit guard: keep both JPSC and SSC CGL questions within real-paper length limits
  // measured in exam-fit.mjs. Legacy SSC CGL items are also retired below in favour of curated S9 sets.
  const notExamFit = [];
  for (const [key, entry] of [...dedupMap]) {
    const r = entry.record;
    if (entry.realPaper || (r.examId !== 'jpsc' && r.examId !== 'ssc-cgl')) continue;
    const problem = examFitProblem(r);
    if (!problem) continue;
    notExamFit.push(`${r._id} ${r.subjectId}/${r.topicId}: ${problem} — ${r.questionText.slice(0, 90).replace(/\s+/g, ' ')}`);
    dedupMap.delete(key);
    sourceStats[entry.source].valid--;
    sourceStats[entry.source].invalid++;
  }

  // Checked corrections (data-src/corrections.json): wrong keys or explanations found in review.
  const corrections = JSON.parse(readText('corrections.json'));
  const recordsById = new Map([...dedupMap.values()].map(({ record }) => [record._id, record]));
  let correctionsApplied = 0;
  for (const [id, fix] of Object.entries(corrections)) {
    if (id.startsWith('_')) continue;
    const r = recordsById.get(id);
    if (!r) {
      if (notExamFit.some((line) => line.startsWith(id + ' '))) continue;
      throw new Error(`corrections.json: question ${id} not found`);
    }
    if (fix.questionText) r.questionText = fix.questionText;
    if (fix.explanation) r.explanation = fix.explanation;
    if (fix.correctOptionText) {
      const key = OPTION_KEYS.find((k) => String(r['option' + k]).trim() === fix.correctOptionText);
      if (!key) throw new Error(`corrections.json: ${id} has no option "${fix.correctOptionText}"`);
      r.correctAnswer = key;
    }
    correctionsApplied++;
  }

  // Legacy SSC CGL banks (S1, S2, S3: English-only, untagged, many 1-line explanations & skewed difficulty)
  // are retired in favour of the curated bilingual chapter/topic-wise S9 set files (exam-fit questions).
  // Source files remain intact under data-src/ssc/.
  let sscLegacyRetiredCount = 0;
  for (const [key, entry] of [...dedupMap]) {
    const r = entry.record;
    if (r.examId === 'ssc-cgl' && (entry.source === 'S1' || entry.source === 'S2' || entry.source === 'S3')) {
      dedupMap.delete(key);
      sourceStats[entry.source].valid--;
      sscLegacyRetiredCount++;
    }
  }
  if (sscLegacyRetiredCount) console.log(`[build-data] Retired ${sscLegacyRetiredCount} legacy SSC CGL items (replaced by curated S9 sets).`);

  // Source files store most correct answers as option A (about two thirds of the bank), so "always pick A" would
  // score well. Fix the displayed order once, deterministically (seeded by the question ID, so every build gives the
  // same order), for every consumer: static pages, practice, mocks and review.
  const optionOrderStats = { aligned: 0, shuffled: 0, kept: 0 };
  for (const { record } of dedupMap.values()) {
    const result = reorderOptions(record);
    optionOrderStats[result]++;
  }

  // Everyday Hindi for JPSC questions only (scripts/jpsc-simple-hindi.mjs).
  for (const { record } of dedupMap.values()) if (record.examId === 'jpsc') simplifyRecordHindi(record);

  // GS1 Jharkhand legacy banks (S8 templated Jharkhand GK and the English-only S4 jharkhand-specific.json)
  // failed the 2026-12 audit (QUESTION_BANK_RULES.md §8) and are no longer shown in GS1; the usable facts were
  // rewritten into the Docs set file. They stay only as the source of the GS2 clones until GS2 is rebuilt.
  const gs2CloneOnly = [];
  for (const [key, entry] of [...dedupMap]) {
    const r = entry.record;
    if (r.subjectId === 'prelims-gs1-jharkhand' && (entry.source === 'S8' || entry.source === 'S4')) {
      gs2CloneOnly.push(r);
      dedupMap.delete(key);
    }
  }

  // Items that failed an audit (QUESTION_BANK_RULES.md §8) are listed by _id in data-src/_removed/*.json
  // files that carry a `removedIds` map; they are hidden here while their source files stay unchanged.
  const removedDir = path.join(DATA_SRC, '_removed');
  const auditRemoved = new Set();
  if (fs.existsSync(removedDir)) {
    for (const f of fs.readdirSync(removedDir)) {
      if (!f.endsWith('.json')) continue;
      const data = JSON.parse(fs.readFileSync(path.join(removedDir, f), 'utf8'));
      if (data && data.removedIds) for (const id of Object.keys(data.removedIds)) auditRemoved.add(id);
    }
  }
  let auditRemovedCount = 0;
  for (const [key, entry] of [...dedupMap]) {
    if (auditRemoved.has(entry.record._id)) {
      dedupMap.delete(key);
      auditRemovedCount++;
    }
  }
  if (auditRemovedCount) console.log(`[build-data] Hidden ${auditRemovedCount} audit-removed questions.`);

  // Group by subject
  const questionsBySubject = new Map();
  for (const { record } of dedupMap.values()) {
    if (!questionsBySubject.has(record.subjectId)) {
      questionsBySubject.set(record.subjectId, []);
    }
    questionsBySubject.get(record.subjectId).push(record);
  }

  // Update hierarchy counts
  const topicCounts = new Map();
  for (const q of [...dedupMap.values()].map((x) => x.record)) {
    if (q.cloneOf) continue;
    const sub = hierarchy.subjectBySlug.get(q.subjectId);
    sub.totalQuestions++;
    if (!topicCounts.has(q.topicId)) {
      topicCounts.set(q.topicId, { total: 0, Easy: 0, Medium: 0, Hard: 0 });
    }
    const tc = topicCounts.get(q.topicId);
    tc.total++;
    tc[q.difficulty]++;
  }
  for (const t of hierarchy.topics) {
    const tc = topicCounts.get(t.slug);
    if (tc) {
      t.totalQuestions = tc.total;
      t.difficultyCounts = { Easy: tc.Easy, Medium: tc.Medium, Hard: tc.Hard };
    }
  }

  // Write question files & manifest
  fs.mkdirSync(OUT_QUESTIONS_DIR, { recursive: true });
  // Remove stale question files
  for (const existingFile of fs.readdirSync(OUT_QUESTIONS_DIR)) {
    if (existingFile.endsWith('.json')) {
      fs.unlinkSync(path.join(OUT_QUESTIONS_DIR, existingFile));
    }
  }

  // S16: clone mapped GS1 Jharkhand GK questions into JPSC Prelims Paper 2 (GS2) topics
  let retagClonesCount = 0;
  const retagPath = path.join(DATA_SRC, 'jpsc', 'retag', 'jharkhand-gk-to-gs2.json');
  if (fs.existsSync(retagPath)) {
    const retagMap = JSON.parse(fs.readFileSync(retagPath, 'utf8'));
    const gs1List = [...(questionsBySubject.get('prelims-gs1-jharkhand') || []), ...gs2CloneOnly];
    const gs1ById = new Map(gs1List.map((q) => [q._id, q]));
    const topicBySlug = new Map(hierarchy.topics.map((t) => [t.slug, t]));
    const subjectById = new Map(hierarchy.subjects.map((s) => [s._id, s]));

    for (const [origId, targetTopicSlug] of Object.entries(retagMap)) {
      if (!targetTopicSlug) continue;
      const orig = gs1ById.get(origId);
      const targetTopic = topicBySlug.get(targetTopicSlug);
      if (!orig || !targetTopic) continue;
      const targetSubId = typeof targetTopic.subjectId === 'object' ? targetTopic.subjectId._id : targetTopic.subjectId;
      const targetSub = subjectById.get(targetSubId);
      if (!targetSub) continue;

      const cloneId = 'q_' + sha1Hex(`clone|gs2|${origId}`).slice(0, 12);
      const clone = {
        ...orig,
        _id: cloneId,
        cloneOf: origId,
        subjectId: targetSub.slug,
        topicId: targetTopic.slug,
        paperId: 'paper-2',
      };
      if (!questionsBySubject.has(targetSub.slug)) {
        questionsBySubject.set(targetSub.slug, []);
      }
      questionsBySubject.get(targetSub.slug).push(clone);
      retagClonesCount++;
    }
  }

  const perSubject = {};
  let totalQuestions = 0;
  let uniqueQuestions = 0;
  for (const sub of hierarchy.subjects) {
    const list = (questionsBySubject.get(sub.slug) || []).sort((a, b) => a._id.localeCompare(b._id));
    if (list.length === 0) continue;
    const jsonStr = JSON.stringify(list);
    const fileRel = `questions/${sub.slug}.json`;
    fs.writeFileSync(path.join(OUT_DIR, fileRel), jsonStr, 'utf8');
    perSubject[sub.slug] = {
      count: list.length,
      file: fileRel,
      hash: sha1Hex(jsonStr).slice(0, 10),
    };
    totalQuestions += list.length;
    uniqueQuestions += list.filter((q) => !q.cloneOf).length;
  }

  const hierarchyPayload = {
    version: '',
    exams: hierarchy.exams,
    stages: hierarchy.stages,
    papers: hierarchy.papers,
    subjects: hierarchy.subjects,
    topics: hierarchy.topics,
  };
  const contentHash = sha1Hex(JSON.stringify(hierarchyPayload) + JSON.stringify(perSubject)).slice(0, 12);
  hierarchyPayload.version = contentHash;
  fs.writeFileSync(path.join(OUT_DIR, 'hierarchy.json'), JSON.stringify(hierarchyPayload), 'utf8');

  const manifest = {
    version: contentHash,
    builtAt: new Date().toISOString(),
    totalQuestions,
    uniqueQuestions,
    perSubject,
  };
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest), 'utf8');

  // Optional check against un-answered backend/docs/question_papers/[1-4]_*.md
  let missingFromS1Note = 'Not checked (../backend/docs/question_papers not present).';
  const qpDir = path.resolve(ROOT, '..', 'backend', 'docs', 'question_papers');
  if (fs.existsSync(qpDir)) {
    const mdFiles = fs.readdirSync(qpDir).filter((f) => /^[1-4]_.*\.md$/.test(f));
    const s1Stems = new Set(
      [...dedupMap.values()]
        .map((x) => x.record)
        .filter((r) => r.examId === 'ssc-cgl' && r.stageId === 'tier-1')
        .map((r) => normaliseText(r.questionText))
    );
    let totalExportedStems = 0;
    let missingStems = 0;
    for (const f of mdFiles) {
      const txt = fs.readFileSync(path.join(qpDir, f), 'utf8');
      const matches = [...txt.matchAll(/^(?:###\s+Q\d+\.|####\s+Q\d+\.|\*\*Q\d+\.?\*\*)\s*(.+)$/gm)];
      for (const match of matches) {
        totalExportedStems++;
        if (!s1Stems.has(normaliseText(match[1]))) missingStems++;
      }
    }
    missingFromS1Note = `Scanned ${mdFiles.length} legacy question_papers/*.md files (${totalExportedStems} detected stems); ${missingStems} stems not in S1 (ignored as they lack answers).`;
  }

  // Mock feasibility check
  const allRecords = [...dedupMap.values()].map((x) => x.record);
  const countBySub = new Map();
  for (const r of allRecords) countBySub.set(r.subjectId, (countBySub.get(r.subjectId) || 0) + 1);

  const mockChecks = [
    { paper: 'SSC Tier-1: reasoning', slug: 'reasoning', quota: 25 },
    { paper: 'SSC Tier-1: general-awareness', slug: 'general-awareness', quota: 25 },
    { paper: 'SSC Tier-1: quantitative-aptitude', slug: 'quantitative-aptitude', quota: 25 },
    { paper: 'SSC Tier-1: english', slug: 'english', quota: 25 },
    { paper: 'JPSC P1: prelims-gs1-history', slug: 'prelims-gs1-history', quota: 15 },
    { paper: 'JPSC P1: prelims-gs1-geography', slug: 'prelims-gs1-geography', quota: 10 },
    { paper: 'JPSC P1: prelims-gs1-polity', slug: 'prelims-gs1-polity', quota: 10 },
    { paper: 'JPSC P1: prelims-gs1-economy', slug: 'prelims-gs1-economy', quota: 10 },
    { paper: 'JPSC P1: prelims-gs1-science', slug: 'prelims-gs1-science', quota: 15 },
    { paper: 'JPSC P1: prelims-gs1-jharkhand', slug: 'prelims-gs1-jharkhand', quota: 10 },
    { paper: 'JPSC P1: prelims-gs1-current', slug: 'prelims-gs1-current', quota: 15 },
    { paper: 'JPSC P1: prelims-gs1-misc', slug: 'prelims-gs1-misc', quota: 15 },
  ];
  for (const sub of hierarchy.subjects.filter((s) => s.paperId.slug === 'gs-2')) {
    mockChecks.push({ paper: `JPSC P2: ${sub.slug}`, slug: sub.slug, quota: sub.questionCount || 0 });
  }

  const diffCounts = { Easy: 0, Medium: 0, Hard: 0 };
  let bilingualCount = 0;
  for (const r of allRecords) {
    diffCounts[r.difficulty]++;
    if (r.questionText_hi) bilingualCount++;
  }

  // Write BUILD_REPORT.md
  const lines = [
    '# Data Build Report',
    '',
    `- **Built at:** ${manifest.builtAt}`,
    `- **Content version hash:** \`${manifest.version}\``,
    `- **Total valid unique questions:** **${totalQuestions}**`,
    `- **Bilingual (Hindi) coverage:** ${bilingualCount} / ${totalQuestions} (${((bilingualCount / Math.max(1, totalQuestions)) * 100).toFixed(1)}%)`,
    `- **Difficulty distribution:** Easy ${diffCounts.Easy} · Medium ${diffCounts.Medium} · Hard ${diffCounts.Hard}`,
    `- **Unanswered legacy export check:** ${missingFromS1Note}`,
    `- **Re-tag clones:** ${retagClonesCount}`,
    `- **Repeated copies removed (same displayed question and options, behind different source tags):** ${displayCloneCount}`,
    `- **Unique questions shown on the site (clones excluded):** ${uniqueQuestions}`,
    `- **PYQ labels removed (no verified official source; see VERIFIED_PYQ_SETS in build-data.mjs):** ${unverifiedPyq.length}`,
    `- **PYQ labels removed (templated filler options, see list below):** ${demotedPyq.length}`,
    `- **Low-quality items removed (see list below):** ${lowQualityRemoved.length}; generated fill-in stems rewritten: ${qualityStats.templatesRewritten}; ordinal fixes: ${qualityStats.ordinalsFixed}; checked corrections applied (data-src/corrections.json): ${correctionsApplied}`,
    `- **Longer than the real paper, kept out (see list below):** ${notExamFit.length}`,
    `- **Displayed option order:** ${optionOrderStats.shuffled} shuffled (seeded by ID), ${optionOrderStats.aligned} aligned to the stem's (A)/(B) labels, ${optionOrderStats.kept} kept as stored (explanation or options name a letter)`,
    '',
    '## Per-Source Summary',
    '',
    '| Source | Parsed | Valid (kept) | Invalid | Duplicates removed |',
    '|---|---:|---:|---:|---:|',
    ...Object.entries(sourceStats).map(
      ([id, s]) => `| ${id} | ${s.parsed} | ${s.valid} | ${s.invalid} | ${s.duplicates} |`
    ),
    '',
    '## Per-Subject Counts',
    '',
    '| Exam | Paper | Subject Slug | Subject Name | Questions |',
    '|---|---|---|---|---:|',
    ...hierarchy.subjects.map(
      (s) => `| ${s.examId.slug} | ${s.paperId.slug} | \`${s.slug}\` | ${s.name} | ${s.totalQuestions} |`
    ),
    '',
    '## Per-Topic Counts (non-zero)',
    '',
    '| Subject | Topic Slug | Topic Name | Total | Easy | Medium | Hard |',
    '|---|---|---|---:|---:|---:|---:|',
    ...hierarchy.topics
      .filter((t) => t.totalQuestions > 0)
      .map(
        (t) =>
          `| \`${t.subjectId}\` | \`${t.slug}\` | ${t.name} | ${t.totalQuestions} | ${t.difficultyCounts.Easy} | ${t.difficultyCounts.Medium} | ${t.difficultyCounts.Hard} |`
      ),
    '',
    '## Mock Feasibility Check',
    '',
    '| Blueprint Slot | Available | Quota | Status |',
    '|---|---:|---:|---|',
    ...mockChecks.map((m) => {
      const avail = countBySub.get(m.slug) || 0;
      const ok = avail >= m.quota ? '✅ OK' : `⚠️ Shortfall (${avail}/${m.quota})`;
      return `| ${m.paper} | ${avail} | ${m.quota} | ${ok} |`;
    }),
    '',
    `## PYQ labels removed (${demotedPyq.length})`,
    '',
    'These items carried a PYQ label but share their three wrong options with at least two other questions in the same topic, so they are templated practice items. They are now PRACTICE with no year. Restore a label only with the official paper as evidence.',
    '',
    ...(demotedPyq.length ? demotedPyq.map((d) => `- ${d}`) : ['- None']),
    '',
    `## Low-quality items removed (${lowQualityRemoved.length})`,
    '',
    ...(lowQualityRemoved.length ? lowQualityRemoved.map((d) => `- ${d}`) : ['- None']),
    '',
    `## Excluded Invalid Records (${invalidDetails.length})`,
    '',
    ...(invalidDetails.length ? invalidDetails.map((d) => `- ${d}`) : ['- None']),
    '',
  ];
  fs.writeFileSync(REPORT_PATH, lines.join('\n'), 'utf8');

  console.log(`[build-data] Built ${totalQuestions} questions across ${Object.keys(perSubject).length} subjects (version ${contentHash}).`);
  console.log(`[build-data] Invalid: ${invalidDetails.length}, Report: data-src/BUILD_REPORT.md`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) main();
