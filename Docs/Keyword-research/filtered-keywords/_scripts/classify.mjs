// Classifies the merged Semrush keywords (all.json) for a brand-new site.
// Every keyword ends up either KEPT (with exam, section, page, URL, priority) or REJECTED (with a reason).
import fs from 'node:fs';

const data = JSON.parse(fs.readFileSync('all.json', 'utf8'));
const NOW_YEAR = 2026;

const INTENT = { 0: 'Commercial', 1: 'Informational', 2: 'Navigational', 3: 'Transactional' };
const re = (s) => new RegExp(s);
const any = (k, list) => list.some((r) => (typeof r === 'string' ? k.includes(r) : r.test(k)));

function years(k) {
  return (k.match(/\b(20[12]\d)\b/g) || []).map(Number);
}
function lang(k) {
  if (/[ऀ-ॿ]/.test(k)) return 'hi (Devanagari)';
  if (/[ఀ-౿]/.test(k)) return 'te';
  if (/\b(kya|hai|hota|kab|kaise|karen|matlab|hindi|aayega|aaega|kitni|chahiye|ka|ki|ke|me)\b/.test(k)) return 'hi (Roman)';
  return 'en';
}
function seasonality(trend) {
  const mean = trend.reduce((a, b) => a + b, 0) / trend.length || 1;
  const r = Math.max(...trend) / mean;
  return r > 3 ? 'spiky' : r > 1.8 ? 'seasonal' : 'steady';
}
function priority(kd) {
  if (kd <= 20) return 'P1';
  if (kd <= 29) return 'P2';
  return 'P3';
}

// ---------------------------------------------------------------- shared patterns
const NEWS = [/admit card/, /hall ticket/, /\bresults?\b/, /answer key/, /answer sheet/, /exam date/, /\bdate\b/, /notification/, /last date/,
  /\bapply\b/, /application/, /\bform\b/, /exam city/, /\bcity\b/, /city intimation/, /slot/, /vacanc/, /recruitment/, /calendar/, /time table/,
  /postponed/, /cancelled/, /\bkab\b/, /released/, /\bwill\b/, /\bout\b/, /score ?card/, /merit list/, /exam analysis/, /candidates applied/,
  /\bnews\b/, /exam cent(re|er)/, /exam time\b/, /\btoday\b/, /\badvertisement\b/, /\bprotest\b/, /leak/];

const TYPING = /typing|data entry speed/;
const PHOTO = /(photo|sign|signature).*(resize|size)|resize/;

function subjectOf(k) {
  if (/\bgk\b|\bgs\b|general knowledge|general awareness|\bga\b|static gk/.test(k)) return 'gk';
  if (/english|cloze|comprehension/.test(k)) return 'english';
  if (/reasoning/.test(k)) return 'reasoning';
  if (/\bmaths?\b|mathematics|quant|average|percentage|algebra|geometry|trigonometry/.test(k)) return 'maths';
  if (/\bgk\b|\bgs\b|general knowledge|general awareness|\bga\b|static gk|current affairs/.test(k)) return 'gk';
  return null;
}
const SUBJECT_LABEL = { english: 'English', reasoning: 'Reasoning', maths: 'Maths (Quant)', gk: 'GK / General Awareness' };

// ---------------------------------------------------------------- SSC folder
function sscReject(k) {
  const staff = /staff selection/.test(k);
  if (/kkr|pbks|cricket|colombo|sri lanka|playoffs/.test(k)) return 'Off-topic (cricket / Sri Lanka SSC)';
  if (/[ఀ-౿]/.test(k)) return 'Other language script (Telugu)';
  if (/which exam is today|^ssc cgl online$|^cgl online$/.test(k)) return 'Vague / daily query (no stable page)';
  if (/bihar police/.test(k)) return 'Different exam (Bihar Police — not SSC)';
  if (/government exams 20\d\d|govt exams 20\d\d/.test(k)) return 'Old year (2025) — yearly exam list, time-bound';
  if (/\bmh ssc\b|barcode sticker|maths question paper 20\d\d ssc/.test(k)) return 'Off-topic (10th-board "SSC" — Maharashtra/AP/Telangana/Bangladesh)';
  if (/l&t|\blnt\b|sr kalla|melmet|ab flo|sr executive|lucknow nr|scc online|^scc$|^ssv$|ssc tech|thrust ssc|^ssc gi$|payroll|attendance|sac gov|pmjjby|anm course|epfo|indian navy|ssc logo|^myssc$|my ssc app|sppu|bseb|majhi naukri|^pts test$|nursing|staff nurse|pharmacist/.test(k))
    return 'Off-topic (a different "SSC" / unrelated)';
  if (/testbook|^test book|textbook|adda|oliveboard|mockers|pinnacle|cracku|gradeup|edudose|smartkeeda|studymock|india mock test|freeonlinemocktest|mkc online|parmar|fatman|ssc tube|ssc maker|nitish rajput|rank ?iq|rankmitra|ssc study$|test ranking|ssc 247|^test adda$|^ssc adda$|mock test website/.test(k))
    return 'Competitor / brand / YouTuber name (navigational)';
  if (/sarkari ?result|resultsinfo/.test(k)) return 'Navigational to a job-portal brand (sarkariresult)';
  if (/coaching in jaipur|near me|jaipur/.test(k)) return 'Local coaching intent (another city)';
  if (/ssc\.nic|ssc nic|ssc\.gov|ssc gov\b|sscgov|ssc-cr\.org|sscner\.org|sscgd\.nic|ssckkr|ssc kar nic|\bsscnr\b|\bsscer\b|\bsscwr\b|\bsscsr\b|\bsscnwr\b|\bsscner\b|ssc (nr|er|wr|sr|nwr)\b|ssc (nr|er) region|hssc|haryana ssc|hariyana ssc|bihar ssc|online ssc bihar|jharkhand ssc|^sssc$|wb ssc|west bengal ssc|ssc login|ssc headquarters|staff selection commission headquarters|ssc chairman|ssc helpline|^ssc certificate$|what is ssc certificate|gd gov in|ssc gov in admit card/.test(k))
    return 'Official-site / regional-office / state-commission navigational';
  if (!staff && /10th|10 th|class 9|class 10|9th class|std 9|std 10|\bboard\b|maharashtra|\bmaha\b|mahresult|maharesult|mh-ssc|mh\.ssc|mkcl|gseb|gujarat|telangana|\bts ssc\b|\bap ssc\b|ssc results? (20\d\d )?ap\b|results 20\d\d ap|\bap\b|\bbse\b|bseap|manabadi|science journal|practical|marathi|sanskrit|memo|marksheet|certificate number|time table|hall ticket|\bgoa\b|dhaka|bangla|bengali|suggestion|mcq 2020|mcq solution|mcq answer|math mcq|mcq question 2019|physics|biology|geometry|english ssc board|how to write|ssc and hsc|10th or 12th|marks memo|reduced syllabus/.test(k))
    return 'Off-topic (10th-board "SSC" — Maharashtra/AP/Telangana/Bangladesh)';
  if (/^ssc (exam )?results?\b|^results? ssc|ssc (20\d\d )?results?\b(?!.*(cgl|chsl|mts|gd|cpo|je|steno|phase|selection))|ssc examination result|when is ssc result|check ssc result|how to check ssc result|ssc result by sms|ssc result sms|ssc result via sms|when ssc result|ssc results? date|^ssc 20\d\d$|^ssc 20\d\d result|ssc 20\d\d result|ssc board|^ssc 2022$|^ssc 2026$/.test(k) && !/cgl|chsl|mts|gd|cpo|je|steno|phase|selection/.test(k))
    return 'Ambiguous generic "SSC result/year" (mostly 10th-board searches)';
  if (/ssc (math|maths) (question paper|paper|mcq)|ssc math question(?! in hindi)(?!s with answer)|ssc exam 20\d\d math|ssc 20\d\d math|ssc math suggestion|question of ssc exam 2019|ssc exam math question/.test(k))
    return 'Off-topic (board-exam maths papers, years 2017–2020)';
  if (/paper leak|question out/.test(k)) return 'Leak / gossip news (avoid)';
  if (/ssc (meaning|means?) in marathi|ssc meaning in marathi/.test(k)) return 'Off-topic (board meaning)';
  return null;
}

// Keywords whose SERP is shared between the Staff Selection Commission and 10th-board "SSC" — check before targeting.
function sscMixed(k) {
  return /^ssc (old |previous )?question paper$|^ssc previous question paper$|^ssc old question paper$|^ssc exam (paper|sample paper|model question paper)$|^ssc paper solution$|^ssc question$|^ssc question paper in hindi$|^ssc model paper in hindi$|^ssc questions and answers$|^ssc exam questions and answers$|^ssc question answer$|^ssc (ka|ke) question$|^ssc related questions$|^ssc mcq( question)?$|^ssc math questions with answer$|^ssc important questions$|^ssc exam question$|^ssc maths paper$|^ssc maths exam$|^ssc mathematics$|^ssc maths syllabus$|^ssc toppers solved papers$/.test(k);
}

function sscExam(k) {
  if (/\bcgl\b|combined graduate|ssccgl|ssg cgl/.test(k)) return 'ssc-cgl';
  if (/chsl/.test(k)) return 'ssc-chsl';
  if (/\bmts\b|sscmts|multi ?tasking|havaldar|havildar|group d\b/.test(k)) return 'ssc-mts';
  if (/delhi police/.test(k)) return 'ssc-delhi-police';
  if (/\bgd\b|sscgd|constable/.test(k)) return 'ssc-gd';
  if (/\bcpo\b/.test(k)) return 'ssc-cpo';
  if (/\bje\b|junior engineer/.test(k)) return 'ssc-je';
  if (/steno/.test(k)) return 'ssc-steno';
  if (/phase|selection post/.test(k)) return 'ssc-selection-post';
  if (/\bssc\b|staff selection|\bssc\w*|स्टाफ|స్టాఫ్/.test(k)) return 'ssc';
  return 'common';
}

// ---------------------------------------------------------------- JPSC folder
function jpscReject(k) {
  if (/[ఀ-౿]/.test(k)) return 'Other language script';
  if (/sarkari result/.test(k)) return 'Navigational to a job-portal brand (sarkariresult)';
  if (/hssc|high court jpsc|public service commission office/.test(k)) return 'Off-topic / unclear entity / brand';
  if (/current affairs 20(1\d|2[0-4])/.test(k)) return 'Old year — stale current affairs';
  if (/^jh$|jharkhand com|^jharkhand government$|jharkhand govt$|jharkhand current government|^jharkhand gov$|jhar gov|www jharkhand gov|www\.jharkhand\.gov|jharkhand official website|jharkhand govt calendar|holi ka danda|school opening|unlock|polytechnic 2021 online form|^jharkhand c$|^jharkhand pass$|jharkhand special|jharkhand secretariat|government press|^jharkhand sarkari$/.test(k))
    return 'Off-topic (general Jharkhand government query)';
  if (/^jac|\bjac\b|jac\./.test(k)) return 'Off-topic (JAC — school board)';
  if (/^psc gov in|^psc official website|^public service commission$|^psc |^www psc$|^psc site|^psc website|^psc jobs|^psc recruitment 2026|pcs govt job|^state psc$|pcs exam date 2025|^mains exam date|online form 2023|govt form|government form|new notification 2023/.test(k))
    return 'Too generic (not JPSC-specific)';
  if (/japit|jap it|^jpac|^jpec$|^josc$|^jasc$|^j sc$|^jsc exam$|^jspsc$|jpsc solutions|gyanjyoti|advt full form|ad officer full form|jhrc|facebook|marksheet|sarkariresult|sarkari result jharkhand|jharkhand sarkari result|^sarkari result jet/.test(k))
    return 'Off-topic / unclear entity / brand';
  if (/gov\.? ?in|\.gov|\bnic\b|\.nic|nic in|www|official website|jpsc login|^jpsc online$|^online jpsc$|jpsc website|jharkhandpsc|jssc\.in|jssc in$|jssc com|jssc home page|jss nic|http |rojgar|recruitment jharkhand|requirement|recruitment portal|jharkhand nic in recruitment|dopt jharkhand|dopjharkhand|personnel department|jpsc office|jssc office|helpline|contact number|jssc ranchi|^jssc online$|^jssc official website$|^jharkhand jssc$/.test(k))
    return 'Official-site navigational (users want jpsc.gov.in / jssc.nic.in)';
  if (/chairman|logo|paper leak|protest/.test(k)) return 'Gossip / organisation trivia (low value)';
  if (/today exam|which exam is today/.test(k)) return 'Daily "today exam" query (no stable page)';
  return null;
}

function jpscExam(k) {
  if (/cdpo/.test(k)) return 'jpsc-cdpo';
  if (/\bjet\b|eligibility test|jharkhand set\b|jharkhand net/.test(k)) return 'jharkhand-jet';
  if (/\bapo\b/.test(k)) return 'jpsc-apo';
  if (/assistant professor|lecturer|polytechnic/.test(k)) return 'jpsc-assistant-professor';
  if (/\bae\b|\baen\b|assistant engineer/.test(k)) return 'jpsc-ae';
  if (/\bje vacancy/.test(k)) return 'jssc';
  if (/forest range|\bacf\b|\bfro\b|bao vacancy/.test(k)) return 'jpsc-forest';
  if (/civil judge|judiciary/.test(k)) return 'jharkhand-judiciary';
  if (/\bfso\b|food safety|drug inspector|factory inspector/.test(k)) return 'jpsc-other-posts';
  if (/departmental exam/.test(k)) return 'jpsc-departmental';
  if (/jssc|staff selection|school service commission|\bpgt\b|si vacancy/.test(k)) return 'jssc';
  if (/jpsc|jharkhand psc|public service commission|jharkhand pcs|jas full form|deputy collector/.test(k)) return 'jpsc';
  if (/vacanc|govt job|government job|sarkari|naukri|recruitment|jobs in|job com|\bjob\b|jharkhand exam|jharkhand admit card|exam calendar|jharkhand examination|all vacancy/.test(k)) return 'jharkhand-jobs';
  return 'jpsc';
}

// ---------------------------------------------------------------- section / page mapping (works for every exam)
function infoPage(k) {
  if (/syllabus|sylabus|writing ability/.test(k)) return 'syllabus';
  if (/selection post|phase/.test(k)) return 'hub';
  if (/cut ?off|cutoff|passing marks/.test(k)) return 'cut-off';
  if (/jas full form|deputy collector/.test(k)) return 'salary-posts';
  if (/full form|kya hai|kya hota|what is|\bmeans\b|matlab/.test(k)) return 'hub';
  if (/how to apply|how to fill|form fee|registration$|form fees/.test(k)) return 'how-to-apply';
  if (/height|hight|physical|medical|running|chest/.test(k)) return 'physical-medical';
  if (/\bapp\b/.test(k)) return 'app';
  if (/prepar|crack|tips|strategy|coaching|\bguide\b|tough|material|taiyari|\bcourse\b/.test(k)) return 'preparation';
  if (/pattern|total marks|negative mark|sectional|\btier\b|tier1|descriptive|selection process|interview|calculator allowed|exam guidelines|how many tier/.test(k)) return 'exam-pattern';
  if (/age limit|eligib|qualification|attempts|can .* apply|final year|12 pass/.test(k)) return 'eligibility';
  if (/salary|\bposts?\b|job profile|income tax inspector|uniform|post preference|deputy collector|jas full form/.test(k)) return 'salary-posts';
  if (/book/.test(k)) return 'books';
  if (/notes/.test(k)) return 'notes';
  if (/topper/.test(k)) return 'toppers';
  if (/prepar|crack|tips|strategy|coaching|\bguide\b|tough|material|taiyari|\bcourse\b|\bapp\b/.test(k)) return 'preparation';
  return 'hub';
}
function updatesPage(k) {
  if (/admit card|hall ticket|city|slot/.test(k)) return 'admit-card';
  if (/answer key|answer sheet/.test(k)) return 'answer-key';
  if (/\bresults?\b|score ?card|merit list|candidates applied/.test(k)) return 'result';
  if (/calendar|time table/.test(k)) return 'exam-calendar';
  if (/vacanc|recruitment|jobs?\b/.test(k)) return 'vacancy';
  return 'notification'; // notification, exam date, apply, last date, form, postponed...
}
function practicePage(k) {
  const subj = subjectOf(k);
  if (/cbt|demo/.test(k)) return { page: 'cbt-demo', subj };
  if (/quiz/.test(k) && !subj) return { page: 'daily-quiz', subj };
  if (/model (question )?paper|model question/.test(k)) return { page: 'mock-test', subj };
  if (/pyq|previous year|previous papers?|question paper|paper solve|exam paper|old question|solved papers|question 20\d\d|20\d\d question|mains question|mains paper|prelims question|pt question|\bpaper \d\b|question bank/.test(k)) return { page: 'pyq', subj };
  if (/tier 2|tier-2|tier ii|mains mock/.test(k)) return { page: 'mock-tier-2', subj };
  if (subj && /mock|test|quiz|sectional/.test(k)) return { page: 'sectional', subj };
  if (/mock|test series|online test|free test|online exam|\btest\b|model paper|sample paper|mock paper|model test|mock exam|practice exam|practice paper|online cbt|exam online|set practice/.test(k)) return { page: 'mock-test', subj };
  if (subj) return { page: 'subject-practice', subj };
  return { page: 'practice-hub', subj };
}
const PRACTICE_RE = /mock|test series|online test|free test|\btest\b|demo|cbt|quiz|practice|pyq|previous year|question|paper|mcq|\bgk\b|\bgs\b|general knowledge|general awareness|reasoning|english|\bmaths?\b|mathematics|cloze|current affairs|model test|mock exam|online exam|online mcq|\bmock\b|\bmocks\b|exam test|\bga\b|online set|live mock|practise/;

function classify(k, exam) {
  if (TYPING.test(k)) {
    if (/admit card/.test(k)) return { section: 'Exam updates', page: 'admit-card' };
    return { section: 'Tools', page: 'typing-test' };
  }
  if (PHOTO.test(k)) return { section: 'Tools', page: 'photo-signature-resizer' };
  if (/cut ?off|cutoff|passing marks/.test(k)) return { section: 'Exam info', page: 'cut-off' };
  if (/how to apply|how to fill|form fee|registration$/.test(k) && !/\b20\d\d\b/.test(k) && !/mock|test/.test(k)) return { section: 'Exam info', page: 'how-to-apply' };
  if (/syllabus|sylabus|writing ability/.test(k)) return { section: 'Exam info', page: 'syllabus' };
  if (/full form|kya hai|kya hota|matlab|\bmeans\b|what is/.test(k)) return { section: 'Exam info', page: infoPage(k) };
  if (/can .* apply|age limit|eligib(?!ility test)|qualification/.test(k)) return { section: 'Exam info', page: 'eligibility' };
  if (/descriptive|medical test|physical test|interview/.test(k)) return { section: 'Exam info', page: infoPage(k) };
  if (/\bapp\b/.test(k)) return { section: 'Exam info', page: 'app' };
  if (/current affairs/.test(k)) return { section: 'Practice & mock tests', page: 'current-affairs' };
  if (any(k, NEWS)) return { section: 'Exam updates', page: updatesPage(k) };
  if (/eligibility test|jharkhand set|jharkhand net/.test(k)) return { section: 'Exam info', page: 'hub' };
  if (PRACTICE_RE.test(k) && !/book/.test(k) && !(/pattern/.test(k) && !/mock|test/.test(k)) && !/notes/.test(k)) {
    const p = practicePage(k);
    return { section: 'Practice & mock tests', page: p.page, subj: p.subj };
  }
  return { section: 'Exam info', page: infoPage(k) };
}

// ---------------------------------------------------------------- URLs
const SUBJECT_SLUG = { english: 'english', reasoning: 'reasoning', maths: 'maths', gk: 'general-awareness' };
function urlFor(exam, c, k) {
  const subj = c.subj ? SUBJECT_SLUG[c.subj] : null;
  if (c.page === 'typing-test') {
    if (/hindi/.test(k)) return '/tools/typing-test/hindi/';
    if (exam.startsWith('ssc-')) return `/tools/typing-test/${exam}/`;
    return '/tools/typing-test/';
  }
  if (c.page === 'photo-signature-resizer') return exam === 'common' ? '/tools/photo-signature-resizer/' : `/tools/photo-signature-resizer/${exam.split('-')[0]}/`;
  if (c.page === 'cbt-demo') return '/mock-test/cbt-exam-demo/';
  if (c.page === 'app') return '/mobile-app/';
  if (c.page === 'current-affairs') return '/current-affairs/';
  if (/average/.test(k)) return '/questions/average/';
  if (exam === 'common') {
    if (c.section === 'Exam info') return '/exams/';
    if (c.page === 'sectional' || c.page === 'subject-practice') return subj ? `/mock-test/${subj}/` : '/mock-test/';
    if (c.page === 'practice-hub' && /static gk|gs mcq|gk gs/.test(k)) return '/questions/static-gk/';
    return '/mock-test/';
  }
  if (exam === 'ssc') {
    switch (c.page) {
      case 'hub': return '/ssc/';
      case 'exam-calendar': case 'notification': case 'vacancy': return '/ssc/exam-calendar/';
      case 'salary-posts': return '/ssc/salary/';
      case 'mock-test': case 'mock-tier-2': return '/ssc/mock-test/';
      case 'sectional': return subj ? `/mock-test/${subj}/` : '/ssc/mock-test/';
      case 'subject-practice': case 'practice-hub': return subj ? `/questions/${subj}/` : '/questions/';
      case 'daily-quiz': return '/daily-quiz/';
      case 'pyq': return '/ssc/previous-year-papers/';
      default: return `/ssc/${c.page}/`;
    }
  }
  const base = `/${exam}/`;
  switch (c.page) {
    case 'hub': return base;
    case 'physical-medical': return `${base}eligibility/#physical-medical`;
    case 'mock-test': return `${base}mock-test/`;
    case 'mock-tier-2': return `${base}mock-test/tier-2/`;
    case 'sectional': return subj ? `${base}mock-test/${subj}/` : `${base}mock-test/`;
    case 'subject-practice': return subj ? `${base}practice/${subj}/` : `${base}practice/`;
    case 'practice-hub': return `${base}practice/`;
    case 'pyq': {
      const y = years(k).filter((y) => y >= 2016);
      return y.length ? `${base}previous-year-papers/${y[0]}/` : `${base}previous-year-papers/`;
    }
    case 'daily-quiz': return `${base}daily-quiz/`;
    case 'salary-posts': return `${base}salary/`;
    case 'exam-calendar': return `${base}notification/`;
    default: return `${base}${c.page}/`;
  }
}

// ---------------------------------------------------------------- year rules
function yearReject(k, c) {
  const ys = years(k);
  if (!ys.length) return null;
  const maxY = Math.max(...ys);
  if (c.page === 'cut-off' || c.page === 'pyq') return null; // past years are the point here
  if (c.section === 'Practice & mock tests' && c.page !== 'current-affairs') return null; // "mock test 2022" users still want a mock today; served by the main page
  if (maxY < NOW_YEAR - 1) return `Old year (${maxY}) — time-bound, no future value`;
  if (c.section === 'Exam updates' && maxY < NOW_YEAR) return `Last cycle (${maxY}) — time-bound`;
  return null;
}

// ---------------------------------------------------------------- run
const kept = { ssc: [], jpsc: [] };
const rejected = { ssc: [], jpsc: [] };
const mixed = [];

for (const [folder, { list }] of Object.entries(data)) {
  const isSSC = folder.startsWith('SSC');
  const bucket = isSSC ? 'ssc' : 'jpsc';
  for (const r of list) {
    const k = r.phrase;
    const base = {
      keyword: k, volume: r.volume, kd: r.kd, cpc: r.cpc ? r.cpc.toFixed(2) : '0',
      intent: r.intents.map((i) => INTENT[i]).join(' + ') || '-', trend: seasonality(r.trend), lang: lang(k),
    };
    let reason = isSSC ? sscReject(k) : jpscReject(k);
    if (reason) { rejected[bucket].push({ ...base, reason }); continue; }
    if (isSSC && sscMixed(k)) { mixed.push({ ...base, note: 'SERP shared with 10th-board SSC — open Google India in incognito; target only if most results are Staff Selection Commission pages' }); continue; }
    const exam = isSSC ? sscExam(k) : jpscExam(k);
    const c = classify(k, exam);
    reason = yearReject(k, c);
    if (reason) { rejected[bucket].push({ ...base, reason }); continue; }
    const notes = [];
    if (/pdf/.test(k)) notes.push('wants PDF → offer a printable / downloadable version');
    if (base.lang.startsWith('hi')) notes.push('Hindi query → needs Hindi version of the page');
    if (base.trend === 'spiky') notes.push('spiky demand (event-driven)');
    if (/average/.test(k)) notes.push('content gap: bank has 0 "average" questions');
    if (/cloze/.test(k)) notes.push('content gap: bank has 0 cloze-test questions');
    if (/static gk/.test(k)) notes.push('content gap: only 2 static-GK questions');
    if (c.page === 'pyq' && exam === 'ssc-cgl' && years(k).some((y) => y !== 2023 && y !== 2024)) notes.push(`content gap: bank has CGL PYQs from 2023–2024 only`);
    if (c.page === 'pyq' && exam === 'jpsc' && years(k).some((y) => y > 2024)) notes.push('content gap: add the 14th JPSC (2026) prelims paper');
    if (/mains/.test(k) && exam === 'jpsc' && c.section === 'Practice & mock tests') notes.push('Mains is descriptive — offer question papers + model answers, not MCQ');
    if (/in hindi/.test(k) && exam.startsWith('ssc') && c.section === 'Practice & mock tests') notes.push('SSC bank has no Hindi yet');
    if (/online coaching|coaching/.test(k)) notes.push('be honest: free self-study programme, not video coaching');
    const pr = c.section === 'Exam updates' ? `${priority(r.kd)}-news` : priority(r.kd);
    kept[bucket].push({ ...base, priority: pr, exam, section: c.section, page: c.page + (c.subj ? `:${c.subj}` : ''), url: urlFor(exam, c, k), notes: notes.join('; ') });
  }
}

fs.writeFileSync('classified.json', JSON.stringify({ kept, rejected, mixed }, null, 1));
for (const b of ['ssc', 'jpsc']) {
  console.log(`\n== ${b}: kept ${kept[b].length}, rejected ${rejected[b].length}`);
  const bySec = {};
  for (const x of kept[b]) { const key = `${x.exam} | ${x.section}`; bySec[key] = bySec[key] || { n: 0, v: 0 }; bySec[key].n++; bySec[key].v += x.volume; }
  console.log(Object.entries(bySec).sort().map(([k, v]) => `${k}: ${v.n} kw, ${v.v}`).join('\n'));
  const rr = {}; for (const x of rejected[b]) rr[x.reason] = (rr[x.reason] || 0) + 1; console.log(rr);
}
console.log('mixed', mixed.length);
