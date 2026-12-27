// Draws the SSC CGL non-verbal reasoning questions (SVG files) and writes their set file.
// Usage: node scripts/build-ssc-figures.mjs     Output is the same on every run.
// Every answer is computed from the drawing data, and the script stops if a wrong option would also be right.
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = 'public/figures/ssc';
const MD = 'Docs/EXAMS - SUBJECTS/SSC CGL SUBJECTS/QUESTIONS/General Intelligence & Reasoning/Non-Verbal Reasoning.md';
fs.mkdirSync(OUT_DIR, { recursive: true });

let seed = 20261227;
const rnd = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const shuffle = (a) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
};
const must = (ok, msg) => { if (!ok) throw new Error(msg); };
const n1 = (x) => +x.toFixed(1);

const INK = 'fill="none" stroke="#111" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Arial, Helvetica, sans-serif"><rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>\n`;
const line = (a, b, extra = '') => `<path d="M${n1(a[0])} ${n1(a[1])}L${n1(b[0])} ${n1(b[1])}" ${INK} ${extra}/>`;
const poly = (pts, extra = '') => `<path d="M${pts.map((p) => `${n1(p[0])} ${n1(p[1])}`).join('L')}Z" ${INK} ${extra}/>`;
const text = (x, y, s, size = 20) =>
  `<text x="${n1(x)}" y="${n1(y)}" font-size="${size}" text-anchor="middle" dominant-baseline="central" fill="#111">${s}</text>`;
const save = (name, content) => { fs.writeFileSync(path.join(OUT_DIR, name + '.svg'), content); return `/figures/ssc/${name}.svg`; };

const questions = [];
const count = { 1: 0, 2: 0 };
/** options: 4 strings; the first one is the answer. */
function add(set, q) {
  const no = String(++count[set]).padStart(2, '0');
  const id = `ssc-gi-nv-s0${set}-q${no}`;
  const file = `nv-s0${set}-q${no}`;
  const fig = save(file, q.figure);
  const at = (count[set] * 3 + set) % 4; // spreads the correct letter evenly
  const wrong = q.options.slice(1);
  const en = [...wrong.slice(0, at), q.options[0], ...wrong.slice(at)];
  must(new Set(en).size === 4, `${id}: options repeat`);
  const opt = en.map((o, i) => (q.pictures ? `![Option figure](${save(`${file}-${'abcd'[i]}`, o)})` : o));
  const L = ['A', 'B', 'C', 'D'];
  questions.push({
    id, set, chapter: CHAPTERS[set], subtopic: q.subtopic, topicSlug: 'non_verbal',
    passageId: id, passageText: `![Question figure](${fig})`,
    questionText: q.en, questionText_hi: q.hi,
    ...Object.fromEntries(L.map((l, i) => ['option' + l, opt[i]])),
    ...Object.fromEntries(L.map((l, i) => [`option${l}_hi`, opt[i]])),
    correctAnswer: L[at], explanation: q.exEn, explanation_hi: q.exHi,
    difficulty: q.difficulty, questionType: 'PRACTICE', modelledOn: 'SSC CGL Tier 1 Reasoning pattern',
  });
}
const CHAPTERS = { 1: 'Mirror Images, Dice & Counting Figures', 2: 'Paper Folding, Figure Series & Embedded Figures' };

// ---------- 1. Mirror images ----------
const SYM_LR = new Set('AHIMOTUVWXY08'.split('')); // look the same in a side mirror
const SYM_UD = new Set('BCDEHIKOX038'.split('')); // look the same in a mirror below
const SLOT = 21;
const drawCells = (cells) => svg(cells.length * SLOT + 18, 48, cells.map((c, i) => {
  const x = 9 + SLOT * (i + 0.5);
  return `<g transform="translate(${n1(x)} 24) scale(${c.fx} ${c.fy})">${text(0, 1, c.ch, 26)}</g>`;
}).join(''));
/** What a cell looks like, ignoring flips that do not change the character. */
const cellLook = (c) => {
  let { fx, fy } = c;
  if (fx < 0 && SYM_LR.has(c.ch)) fx = 1;
  if (fy < 0 && SYM_UD.has(c.ch)) fy = 1;
  return c.ch + fx + fy;
};
const look = (cells) => cells.map(cellLook).join(' ');
function mirrorText(str, below, difficulty) {
  const plain = str.split('').map((ch) => ({ ch, fx: 1, fy: 1 }));
  const flip = below
    ? (cs) => cs.map((c) => ({ ...c, fy: -c.fy }))
    : (cs) => [...cs].reverse().map((c) => ({ ...c, fx: -c.fx }));
  const right = flip(plain);
  const odd = right.map((c, i) => i).filter((i) => !(below ? SYM_UD : SYM_LR).has(right[i].ch));
  const oneUnflipped = right.map((c, i) => (i === odd[Math.floor(odd.length / 2)] ? { ...c, fx: 1, fy: 1 } : c));
  const s = 1 + Math.floor(rnd() * (str.length - 3));
  const swapped = right.map((c, i) => (i === s ? right[s + 1] : i === s + 1 ? right[s] : c));
  const orderKept = below ? [...right].reverse() : plain.map((c) => ({ ...c, fx: -1 }));
  const lettersPlain = below ? right.map((c) => ({ ...c, fx: -1 })) : [...plain].reverse();
  const pool = shuffle([oneUnflipped, swapped, orderKept, lettersPlain]);
  const wrong = [];
  for (const w of pool) if (wrong.length < 3 && ![right, ...wrong].some((o) => look(o) === look(w))) wrong.push(w);
  must(wrong.length === 3, 'mirror text distractors ' + str);
  const w = str.length * SLOT + 18;
  const inner = plain.map((c, i) => text(9 + SLOT * (i + 0.5) + 14, 41, c.ch, 26)).join('');
  const figure = below
    ? svg(w + 60, 104, inner + line([14, 74], [w + 14, 74]) + text(7, 90, 'M', 15) + text(w + 24, 90, 'N', 15))
    : svg(w + 60, 86, inner + line([w + 28, 14], [w + 28, 72]) + text(w + 42, 16, 'M', 15) + text(w + 42, 70, 'N', 15));
  add(1, {
    subtopic: below ? 'Mirror below the figure' : 'Mirror image of letters and numbers', difficulty, figure, pictures: true,
    en: 'Select the correct mirror image of the given combination when the mirror is placed at MN as shown.',
    hi: 'दर्पण को MN पर दर्शाए अनुसार रखने पर दिए गए संयोजन के सही दर्पण प्रतिबिंब का चयन कीजिए।',
    options: [right, ...wrong].map(drawCells),
    exEn: below
      ? 'The mirror is below the figure, so top and bottom change places and the left-to-right order stays the same. Every character must be upside down, in the original order.'
      : 'The mirror is on the right side, so left and right change places. The last character comes first and every character is reversed sideways; top and bottom do not change.',
    exHi: below
      ? 'दर्पण आकृति के नीचे है, इसलिए ऊपर और नीचे के भाग बदल जाते हैं, पर बाएँ से दाएँ का क्रम वही रहता है। हर अक्षर उसी क्रम में उल्टा (ऊपर-नीचे) दिखेगा।'
      : 'दर्पण दाईं ओर है, इसलिए बायाँ और दायाँ भाग बदल जाते हैं। अंतिम अक्षर सबसे पहले आता है और हर अक्षर दाएँ-बाएँ पलट जाता है; ऊपर-नीचे का भाग नहीं बदलता।',
  });
}
mirrorText('RK47P', false, 'Easy');
mirrorText('G5NQ2J', false, 'Easy');
mirrorText('7LBS49', false, 'Medium');
mirrorText('PF3D6R', false, 'Medium');
mirrorText('E9CZ2K', false, 'Medium');
mirrorText('4GRQ7N5', false, 'Hard');
mirrorText('RP5F2J', true, 'Medium');
mirrorText('7GAL4N', true, 'Medium');

// Drawings on a 0..60 square; `dot` is a filled circle.
const SHAPES = [
  { lines: [[[8, 52], [8, 8], [40, 8]], [[8, 30], [30, 30]], [[30, 30], [52, 52]]], dot: [48, 20], open: [22, 46] },
  { lines: [[[6, 54], [54, 54], [6, 6], [6, 54]], [[6, 30], [30, 30], [30, 54]], [[42, 42], [42, 54]]], dot: [15, 44], open: [36, 12] },
];
const T8 = {
  same: ([x, y]) => [x, y], lr: ([x, y]) => [60 - x, y], ud: ([x, y]) => [x, 60 - y], r180: ([x, y]) => [60 - x, 60 - y],
  r90: ([x, y]) => [60 - y, x], r270: ([x, y]) => [y, 60 - x],
};
const shapeBody = (s, t, ox = 0, oy = 0) => {
  const m = (p) => { const q = T8[t](p); return [q[0] + ox, q[1] + oy]; };
  const d = m(s.dot), o = m(s.open);
  return s.lines.map((l) => `<path d="M${l.map(m).map((p) => p.join(' ')).join('L')}" ${INK}/>`).join('')
    + `<circle cx="${d[0]}" cy="${d[1]}" r="4.5" fill="#111"/><circle cx="${o[0]}" cy="${o[1]}" r="4.5" ${INK}/>`;
};
SHAPES.forEach((s, i) => add(1, {
  subtopic: 'Mirror image of a figure', difficulty: i ? 'Hard' : 'Medium', pictures: true,
  figure: svg(150, 96, shapeBody(s, 'same', 18, 18) + line([104, 10], [104, 86]) + text(120, 14, 'M', 15) + text(120, 82, 'N', 15)),
  en: 'Select the correct mirror image of the given figure when the mirror is placed at MN as shown.',
  hi: 'दर्पण को MN पर दर्शाए अनुसार रखने पर दी गई आकृति के सही दर्पण प्रतिबिंब का चयन कीजिए।',
  options: ['lr', ...(i ? ['ud', 'same', 'r90'] : ['same', 'r180', 'ud'])].map((t) => svg(84, 84, shapeBody(s, t, 12, 12))),
  exEn: 'The mirror is on the right side, so only left and right change places. Each part keeps its height from the base: check the two circles first, then the slanting line.',
  exHi: 'दर्पण दाईं ओर है, इसलिए केवल बायाँ और दायाँ भाग बदलते हैं। हर भाग की ऊँचाई वही रहती है: पहले दोनों वृत्तों की स्थिति जाँचें, फिर तिरछी रेखा।',
}));

// ---------- 2. Dice ----------
// A dice is [top, bottom, front, back, right, left].
const turn = ([t, bo, f, ba, r, l]) => [t, bo, r, l, ba, f];
const roll = ([t, bo, f, ba, r, l]) => [l, r, f, ba, t, bo];
const allTurns = (d) => {
  const seen = new Map();
  const todo = [d];
  while (todo.length) { const x = todo.pop(); if (seen.has(x.join())) continue; seen.set(x.join(), x); todo.push(turn(x), roll(x)); }
  must(seen.size === 24, 'dice turns');
  return [...seen.values()];
};
const permutations = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => permutations([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
const view = (d) => [d[0], d[4], d[2]]; // top, right, front: clockwise around the corner we see
const opposite = (d, s) => { const i = d.indexOf(s); return d[i % 2 ? i - 1 : i + 1]; };
function possibleOpposites(symbols, views, target) {
  const found = new Set();
  // Fix the first view, then try every placing of the three hidden faces.
  const [t, r, f] = views[0];
  for (const [bo, l, ba] of permutations(symbols.filter((s) => !views[0].includes(s)))) {
    const d = [t, bo, f, ba, r, l];
    const shown = new Set(allTurns(d).map((x) => view(x).join()));
    if (views.every((v) => shown.has(v.join()))) found.add(opposite(d, target));
  }
  return [...found];
}
const drawDice = ([t, r, f], ox) => {
  const x = ox, y = 40, a = 58, dx = 24, dy = -24;
  return poly([[x, y], [x + a, y], [x + a, y + a], [x, y + a]])
    + poly([[x, y], [x + dx, y + dy], [x + a + dx, y + dy], [x + a, y]])
    + poly([[x + a, y], [x + a + dx, y + dy], [x + a + dx, y + a + dy], [x + a, y + a]])
    + text(x + a / 2, y + a / 2, f, 24) + text(x + a / 2 + dx / 2, y + dy / 2, t, 18) + text(x + a + dx / 2, y + a / 2 + dy / 2, r, 19);
};
const DICE = [
  ['QZVTLA', 2, 'Easy'], ['PQRSTU', 2, 'Easy'], ['123456', 2, 'Easy'], ['BDFHKM', 2, 'Medium'],
  ['AMRSYQ', 1, 'Medium'], ['EGJLNX', 1, 'Medium'], ['123456', 1, 'Hard'], ['CFHKRW', 1, 'Hard'],
];
for (const [str, common, difficulty] of DICE) {
  const symbols = str.split('');
  const numeric = /\d/.test(str);
  let made = null;
  for (let tries = 0; !made && tries < 500; tries++) {
    const d = shuffle(symbols);
    const turns = shuffle(allTurns(d));
    const v1 = view(turns[0]);
    const other = turns.find((x) => view(x).filter((s) => v1.includes(s)).length === common);
    const v2 = view(other);
    const shared = v1.filter((s) => v2.includes(s));
    if (common === 1 && v1.indexOf(shared[0]) === v2.indexOf(shared[0])) continue; // make the student turn the dice
    const target = common === 2 ? v1.find((s) => !shared.includes(s)) : v1[(v1.indexOf(shared[0]) + 1) % 3];
    const answers = possibleOpposites(symbols, [v1, v2], target);
    if (answers.length !== 1) continue;
    must(answers[0] === opposite(d, target), 'dice answer');
    made = { v1, v2, shared, target, answer: answers[0] };
  }
  must(made, 'dice ' + str);
  const { v1, v2, shared, target, answer } = made;
  const wrong = shuffle(symbols.filter((s) => s !== target && s !== answer)).slice(0, 3);
  const go = (v, c) => { const i = v.indexOf(c); return [v[i], v[(i + 1) % 3], v[(i + 2) % 3]]; };
  const [c] = shared, g1 = go(v1, c), g2 = go(v2, c);
  if (common === 1) must(g1[1] === target && g2[1] === answer, 'dice clockwise rule');
  add(1, {
    subtopic: 'Dice: opposite faces', difficulty,
    figure: svg(250, 112, drawDice(v1, 14) + drawDice(v2, 146)),
    en: `Six ${numeric ? 'numbers' : 'letters'} ${symbols.slice(0, 5).join(', ')} and ${symbols[5]} are written on different faces of a dice. Two positions of this dice are shown in the figure. Find the ${numeric ? 'number' : 'letter'} on the face opposite to ${target}.`,
    hi: `एक पासे के विभिन्न फलकों पर छह ${numeric ? 'संख्याएँ' : 'अक्षर'} ${symbols.slice(0, 5).join(', ')} और ${symbols[5]} ${numeric ? 'लिखी गई हैं' : 'लिखे गए हैं'}। आकृति में इस पासे की दो स्थितियाँ दिखाई गई हैं। ${target} के विपरीत फलक पर ${numeric ? 'कौन-सी संख्या' : 'कौन-सा अक्षर'} है?`,
    options: [answer, ...wrong],
    exEn: common === 2
      ? `${shared[0]} and ${shared[1]} are seen in both positions. When two faces are common, the third faces are opposite to each other. So ${target} is opposite to ${answer}.`
      : `Only ${c} is common. Read both positions clockwise starting from ${c}: ${g1.join(' → ')} and ${g2.join(' → ')}. Letters or numbers in the same place are opposite, so ${g1[1]} is opposite to ${g2[1]} and ${g1[2]} is opposite to ${g2[2]}.`,
    exHi: common === 2
      ? `${shared[0]} और ${shared[1]} दोनों स्थितियों में दिखते हैं। जब दो फलक समान हों, तो तीसरे फलक एक-दूसरे के विपरीत होते हैं। अतः ${target} के विपरीत ${answer} है।`
      : `केवल ${c} समान है। ${c} से शुरू करके दोनों स्थितियों को घड़ी की दिशा में पढ़ें: ${g1.join(' → ')} और ${g2.join(' → ')}। समान स्थान वाले फलक विपरीत होते हैं, अतः ${g1[1]} के विपरीत ${g2[1]} और ${g1[2]} के विपरीत ${g2[2]} है।`,
  });
}

// ---------- 3. Counting triangles ----------
const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
function meet([a, b], [c, d]) {
  const den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
  if (Math.abs(den) < 1e-9) return null;
  const t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den;
  const u = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / den;
  const e = 1e-6;
  if (t < -e || t > 1 + e || u < -e || u > 1 + e) return null;
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
}
/** Each side of a triangle lies on one full line of the figure, so every triangle is one set of three lines. */
function trianglesIn(lines) {
  const out = [];
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) for (let k = j + 1; k < lines.length; k++) {
    const p = meet(lines[i], lines[j]), q = meet(lines[j], lines[k]), r = meet(lines[i], lines[k]);
    if (p && q && r && Math.abs(cross(p, q, r)) > 1) out.push([p, q, r]);
  }
  return out;
}
const mid = (a, b, t = 0.5) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const A = [90, 24], Bq = [20, 146], Cq = [160, 146];
const S = [[30, 26], [150, 26], [150, 146], [30, 146]];
const star = [0, 1, 2, 3, 4].map((i) => [90 + 68 * Math.sin((i * 2 * Math.PI) / 5), 90 - 68 * Math.cos((i * 2 * Math.PI) / 5)]);
const grid3 = [[A, Bq], [A, Cq], [Bq, Cq], ...[1, 2].flatMap((i) => [
  [mid(A, Bq, i / 3), mid(A, Cq, i / 3)], [mid(A, Bq, i / 3), mid(Bq, Cq, 1 - i / 3)], [mid(A, Cq, i / 3), mid(Bq, Cq, i / 3)]])];
const FIGURES = [
  { d: 'Easy', lines: [[A, Bq], [A, Cq], [Bq, Cq], [A, mid(Bq, Cq, 0.33)], [A, mid(Bq, Cq, 0.67)]] },
  { d: 'Easy', lines: [[S[0], S[1]], [S[1], S[2]], [S[2], S[3]], [S[3], S[0]], [S[0], S[2]], [S[1], S[3]]] },
  { d: 'Medium', lines: [[A, Bq], [A, Cq], [Bq, Cq], [A, mid(Bq, Cq, 0.35)], [A, mid(Bq, Cq, 0.68)], [mid(A, Bq, 0.68), mid(A, Cq, 0.68)]] },
  { d: 'Medium', lines: [0, 1, 2, 3, 4].map((i) => [star[i], star[(i + 2) % 5]]) },
  { d: 'Medium', lines: grid3 },
  { d: 'Hard', lines: [[A, Bq], [A, Cq], [Bq, Cq], [A, mid(Bq, Cq)], [Bq, mid(A, Cq)], [Cq, mid(A, Bq)]] },
  { d: 'Hard', lines: [[S[0], S[1]], [S[1], S[2]], [S[2], S[3]], [S[3], S[0]], [S[0], S[2]], [S[1], S[3]], [mid(S[0], S[1]), mid(S[3], S[2])], [mid(S[0], S[3]), mid(S[1], S[2])]] },
];
for (const f of FIGURES) {
  const tri = trianglesIn(f.lines);
  const n = tri.length;
  // Name the corner points in reading order so that the explanation can list every triangle.
  const pts = [];
  const same = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1;
  for (const p of tri.flat()) if (!pts.some((q) => same(p, q))) pts.push(p);
  pts.sort((a, b) => (Math.abs(a[1] - b[1]) > 2 ? a[1] - b[1] : a[0] - b[0]));
  const name = (p) => 'ABCDEFGHIJKLMNOP'[pts.findIndex((q) => same(p, q))];
  const names = tri.map((t) => t.map(name).sort().join('')).sort();
  must(new Set(names).size === n, 'triangle names');
  const gap = (q) => Math.min(...f.lines.map(([a, b]) => {
    const t = Math.max(0, Math.min(1, ((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2)));
    return Math.hypot(q[0] - a[0] - t * (b[0] - a[0]), q[1] - a[1] - t * (b[1] - a[1]));
  }));
  const labels = pts.map((p) => {
    const around = (r) => Array.from({ length: 24 }, (_, i) => [p[0] + r * Math.cos((i * Math.PI) / 12), p[1] + r * Math.sin((i * Math.PI) / 12)])
      .reduce((x, y) => (gap(y) > gap(x) + 0.01 ? y : x));
    const near = around(13), best = gap(near) < 7 ? around(20) : near;
    return text(best[0], best[1], name(p), 12);
  }).join('');
  const list = names.join(', ');
  add(1, {
    subtopic: 'Counting triangles', difficulty: f.d,
    figure: svg(180, 172, f.lines.map(([a, b]) => line(a, b)).join('') + labels),
    en: 'How many triangles are there in the given figure?', hi: 'दी गई आकृति में कितने त्रिभुज हैं?',
    options: [n, ...(n > 8 ? [n - 2, n + 2, n + (n % 3 ? 1 : 4)] : [n - 2, n + 1, n + 2])].map(String),
    exEn: `Count by naming every triangle once: ${list}. Total = ${n}.`,
    exHi: `हर त्रिभुज का नाम एक बार लिखकर गिनें: ${list}। कुल = ${n}।`,
  });
}

// ---------- 4. Paper folding ----------
// Paper is the square 0..80. A fold is a line through p with direction d; the part on side `s` moves over the other part.
const FOLDS = {
  rightOverLeft: { p: [40, 0], n: [1, 0], en: 'right half over the left', hi: 'दायाँ आधा भाग बाएँ पर' },
  leftOverRight: { p: [40, 0], n: [-1, 0], en: 'left half over the right', hi: 'बायाँ आधा भाग दाएँ पर' },
  topOverBottom: { p: [0, 40], n: [0, -1], en: 'top half over the bottom', hi: 'ऊपरी आधा भाग नीचे वाले पर' },
  bottomOverTop: { p: [0, 40], n: [0, 1], en: 'bottom half over the top', hi: 'निचला आधा भाग ऊपर वाले पर' },
  diagTopRight: { p: [0, 0], n: [Math.SQRT1_2, -Math.SQRT1_2], en: 'top-right corner over the bottom-left corner', hi: 'ऊपरी दायाँ कोना निचले बाएँ कोने पर' },
  diagTopLeft: { p: [80, 0], n: [-Math.SQRT1_2, -Math.SQRT1_2], en: 'top-left corner over the bottom-right corner', hi: 'ऊपरी बायाँ कोना निचले दाएँ कोने पर' },
};
const side = (f, q) => (q[0] - f.p[0]) * f.n[0] + (q[1] - f.p[1]) * f.n[1];
const reflect = (f, q) => { const s = side(f, q); return [q[0] - 2 * s * f.n[0], q[1] - 2 * s * f.n[1]]; };
const clip = (pts, f, sign) => {
  const out = [];
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], sa = sign * side(f, a), sb = sign * side(f, b);
    if (sa <= 1e-6) out.push(a);
    if ((sa < -1e-6 && sb > 1e-6) || (sa > 1e-6 && sb < -1e-6)) out.push(mid(a, b, sa / (sa - sb)));
  });
  return out;
};
const area = (p) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
const holeShape = (kind, [x, y]) => (kind === 'triangle'
  ? [[x - 6, y + 5], [x + 6, y + 5], [x - 6, y - 7]] // right-angled, so a slide and a reflection look different
  : Array.from({ length: 12 }, (_, i) => [x + 5 * Math.cos((i * Math.PI) / 6), y + 5 * Math.sin((i * Math.PI) / 6)]));
const centreOf = (h) => [h.reduce((s, p) => s + p[0], 0) / h.length, h.reduce((s, p) => s + p[1], 0) / h.length];
/** Round holes look the same after any turn, so only their centres count. */
const holesKey = (hs, kind) => hs.map((h) => (kind === 'circle' ? [centreOf(h)] : h).map((p) => p.map((v) => Math.round(v)).join(',')).sort().join(';')).sort().join('|');
const unfold = (holes, folds, change = () => null) => {
  let hs = holes;
  [...folds].reverse().forEach((f, i) => {
    const how = change(i);
    if (how === 'skip') return;
    const f2 = how && how.n ? how : f;
    const copy = hs.map((h) => {
      if (how !== 'slide') return h.map((p) => reflect(f2, p));
      const c = centreOf(h), t = reflect(f, c);
      return h.map((p) => [p[0] + t[0] - c[0], p[1] + t[1] - c[1]]);
    });
    hs = [...hs, ...copy];
  });
  return hs;
};
const nudge = (h, dx, dy) => h.map(([x, y]) => [x + dx, y + dy]);
const SQ = [[0, 0], [80, 0], [80, 80], [0, 80]];
const move = (pts, dx, dy) => pts.map(([x, y]) => [x + dx, y + dy]);
const drawSheet = (hs) => svg(100, 100, poly(move(SQ, 10, 10)) + hs.map((h) => poly(move(h, 10, 10), 'style="fill:#fff"')).join(''));
const PAPERS = [
  { folds: ['rightOverLeft'], kind: 'triangle', at: [[14, 22], [26, 60]], d: 'Easy' },
  { folds: ['topOverBottom'], kind: 'triangle', at: [[20, 54], [56, 66]], d: 'Easy' },
  { folds: ['rightOverLeft', 'topOverBottom'], kind: 'circle', at: [[14, 66]], d: 'Easy' },
  { folds: ['leftOverRight', 'bottomOverTop'], kind: 'triangle', at: [[64, 16]], d: 'Medium' },
  { folds: ['bottomOverTop', 'rightOverLeft'], kind: 'circle', at: [[12, 12], [28, 28]], d: 'Medium' },
  { folds: ['diagTopRight'], kind: 'circle', at: [[14, 40], [36, 64]], d: 'Medium' },
  { folds: ['diagTopLeft'], kind: 'triangle', at: [[62, 44]], d: 'Medium' },
  { folds: ['topOverBottom', 'leftOverRight'], kind: 'triangle', at: [[52, 50], [66, 68]], d: 'Hard' },
  { folds: ['rightOverLeft', 'bottomOverTop'], kind: 'triangle', at: [[12, 28], [30, 12]], d: 'Hard' },
];
for (const P of PAPERS) {
  const folds = P.folds.map((k) => FOLDS[k]);
  const sheets = [SQ];
  for (const f of folds) {
    const now = sheets.at(-1), keep = clip(now, f, 1), moved = clip(now, f, -1);
    must(Math.abs(area(keep) - area(moved)) < 0.01, 'fold must halve the sheet');
    sheets.push(keep);
  }
  const holes = P.at.map((c) => holeShape(P.kind, c));
  for (const h of holes) for (const p of h) for (const f of folds) must(side(f, p) < -0.5, 'hole lies on the folded sheet');
  const right = unfold(holes, folds);
  must(right.length === P.at.length * 2 ** folds.length, 'hole count');
  const last = folds.length - 1;
  const across = { p: [0, 40], n: [0, 1] }, down = { p: [40, 0], n: [1, 0] };
  const isDiag = P.folds[0].startsWith('diag');
  const pool = [
    unfold(holes, folds, () => 'slide'),
    unfold(holes, folds, (i) => (i === last ? 'slide' : null)),
    unfold(holes, folds, (i) => (i === 0 ? 'slide' : null)),
    unfold(holes, folds, () => (isDiag || P.folds[0].startsWith('top') || P.folds[0].startsWith('bottom') ? down : across)),
    unfold(holes, folds, () => (isDiag ? across : null)),
    unfold(holes.map((h, i) => (i === 0 ? nudge(h, 0, centreOf(h)[1] < 40 ? 12 : -12) : h)), folds),
    unfold(holes.map((h, i) => (i === 0 ? nudge(h, centreOf(h)[0] < 40 ? 10 : -10, 0) : h)), folds),
    ...[[-9, 9], [9, -9], [9, 9], [-9, -9]].map(([dx, dy]) => unfold(holes.map((h, i) => (i === holes.length - 1 ? nudge(h, dx, dy) : h)), folds)),
    unfold(holes, folds, (i) => (i === last ? 'skip' : null)),
  ];
  const inside = (hs) => hs.every((h) => h.every(([x, y]) => x > 2 && x < 78 && y > 2 && y < 78));
  const apart = (hs) => hs.every((a, i) => hs.every((b, j) => i >= j || Math.hypot(centreOf(a)[0] - centreOf(b)[0], centreOf(a)[1] - centreOf(b)[1]) > 11));
  const wrong = [];
  for (const w of pool) if (wrong.length < 3 && inside(w) && apart(w) && ![right, ...wrong].some((o) => holesKey(o, P.kind) === holesKey(w, P.kind))) wrong.push(w);
  must(wrong.length === 3 && inside(right) && apart(right), 'paper options ' + P.folds + ' ' + wrong.length);
  // Steps: dotted fold line with an arrow, then the punched sheet.
  const stepW = 112;
  let body = '';
  sheets.forEach((sh, i) => {
    const ox = 10 + i * stepW, oy = 16;
    if (i > 0) body += poly(move(SQ, ox, oy), 'stroke-dasharray="1 5" style="stroke:#999;stroke-width:1"');
    body += poly(move(sh, ox, oy));
    if (i < folds.length) {
      const f = folds[i], on = [];
      sh.forEach((a, k) => {
        const b = sh[(k + 1) % sh.length], sa = side(f, a), sb = side(f, b);
        if (Math.abs(sa) < 1e-6) on.push(a);
        else if (sa * sb < -1e-6) on.push(mid(a, b, sa / (sa - sb)));
      });
      const [a, b] = move(on, ox, oy), m = mid(a, b);
      body += line(a, b, 'stroke-dasharray="4 4"');
      const from = [m[0] + f.n[0] * 17, m[1] + f.n[1] * 17], to = [m[0] - f.n[0] * 15, m[1] - f.n[1] * 15];
      const wing = [-f.n[1] * 5, f.n[0] * 5];
      body += line(from, to) + line(to, [to[0] + f.n[0] * 8 + wing[0], to[1] + f.n[1] * 8 + wing[1]]) + line(to, [to[0] + f.n[0] * 8 - wing[0], to[1] + f.n[1] * 8 - wing[1]]);
    } else body += holes.map((h) => poly(move(h, ox, oy))).join('');
    body += text(ox + 40, 110, ['X', 'Y', 'Z'][i], 14);
  });
  const stepsEn = [...folds].reverse().map((f) => f.en), stepsHi = [...folds].reverse().map((f) => f.hi);
  add(2, {
    subtopic: 'Paper folding and punching', difficulty: P.d, pictures: true, figure: svg(sheets.length * stepW, 124, body),
    en: 'A square sheet of paper is folded along the dotted line in the direction shown and is then punched as shown last. How will the paper look when it is unfolded?',
    hi: 'कागज की एक वर्गाकार शीट को बिंदीदार रेखा पर दिखाई गई दिशा में मोड़ा जाता है और फिर अंत में दिखाए अनुसार छेद किया जाता है। खोलने पर कागज कैसा दिखेगा?',
    options: [right, ...wrong].map(drawSheet),
    exEn: `Open the folds in reverse order (${stepsEn.join(', then ')}). Each time, every hole gets a mirror copy across the fold line, at the same distance from it. ${holes.length} ${holes.length > 1 ? 'holes become' : 'hole becomes'} ${right.length}.`,
    exHi: `मोड़ों को उल्टे क्रम में खोलें (${stepsHi.join(', फिर ')})। हर बार प्रत्येक छेद का मोड़ रेखा के दूसरी ओर समान दूरी पर दर्पण प्रतिबिंब बनता है। छेदों की संख्या ${holes.length} से ${right.length} हो जाती है।`,
  });
}

// ---------- 5. Figure series ----------
const BOX = 84;
const rad = (deg) => (deg * Math.PI) / 180;
const corners = [[18, 18], [66, 18], [66, 66], [18, 66]];
const sym = (k, [x, y]) => ({
  circle: `<circle cx="${x}" cy="${y}" r="7" ${INK}/>`,
  dot: `<circle cx="${x}" cy="${y}" r="6" fill="#111"/>`,
  square: poly([[x - 6, y - 6], [x + 6, y - 6], [x + 6, y + 6], [x - 6, y + 6]]),
  triangle: poly([[x, y - 8], [x + 8, y + 6], [x - 8, y + 6]]),
  cross: line([x - 6, y - 6], [x + 6, y + 6]) + line([x + 6, y - 6], [x - 6, y + 6]),
  plus: line([x - 7, y], [x + 7, y]) + line([x, y - 7], [x, y + 7]),
}[k]);
const mod = (a, m) => ((a % m) + m) % m;
const arrow = (deg) => {
  const v = [Math.sin(rad(deg)), -Math.cos(rad(deg))], c = [42, 42];
  const tip = [c[0] + v[0] * 19, c[1] + v[1] * 19], tail = [c[0] - v[0] * 19, c[1] - v[1] * 19], w = [-v[1] * 6, v[0] * 6];
  return line(tail, tip) + line(tip, [tip[0] - v[0] * 9 + w[0], tip[1] - v[1] * 9 + w[1]]) + line(tip, [tip[0] - v[0] * 9 - w[0], tip[1] - v[1] * 9 - w[1]]);
};
const DRAW = {
  arrowDot: (s) => arrow(s.a) + sym('dot', corners[s.c]),
  arrowTwo: (s) => arrow(s.a) + sym('dot', corners[s.c]) + sym('circle', corners[s.o]),
  four: (s) => s.k.map((k, i) => sym(k, corners[i])).join('') + (s.fill ? '<circle cx="42" cy="42" r="8" fill="#111"/>' : `<circle cx="42" cy="42" r="8" ${INK}/>`),
  grow: (s) => Array.from({ length: s.n }, (_, i) => sym('dot', [14 + i * 14, 66])).join('')
    + `<circle cx="42" cy="30" r="20" ${INK}/>${line([42, 10], [42, 50])}${line([22, 30], [62, 30])}`
    + `<path d="M42 30L${42 + 20 * Math.sin(rad(s.q * 90))} ${30 - 20 * Math.cos(rad(s.q * 90))}A20 20 0 0 1 ${n1(42 + 20 * Math.sin(rad(s.q * 90 + 90)))} ${n1(30 - 20 * Math.cos(rad(s.q * 90 + 90)))}Z" fill="#111"/>`,
};
const turnList = (l, k) => l.map((_, i) => l[mod(i - k, l.length)]);
const SHAPE4 = ['circle', 'triangle', 'square', 'cross'], SHAPE4B = ['plus', 'square', 'dot', 'triangle'];
const cw = (k) => [k > 0 ? 'clockwise' : 'anticlockwise', k > 0 ? 'दक्षिणावर्त' : 'वामावर्त'];
const arrowDot = (a0, da, c0, dc, d) => ({
  draw: 'arrowDot', d, at: (n) => ({ a: mod(a0 + da * n, 360), c: mod(c0 + dc * n, 4) }),
  wrong: [{ a: mod(a0 + da * 3, 360) }, { c: mod(c0 + dc * 4 + 2, 4) }, { a: mod(a0 + da * 4 + 180, 360) }],
  en: `In each step the arrow turns ${Math.abs(da)}° ${cw(da)[0]} and the black dot moves one corner ${cw(dc)[0]}.`,
  hi: `हर चरण में तीर ${Math.abs(da)}° ${cw(da)[1]} घूमता है और काला बिंदु एक कोना ${cw(dc)[1]} आगे बढ़ता है।`,
});
const arrowTwo = (a0, da, d) => ({
  draw: 'arrowTwo', d, at: (n) => ({ a: mod(a0 + da * n, 360), c: mod(n, 4), o: mod(2 + n, 4) }),
  wrong: [{ c: 2, o: 0 }, { a: mod(a0 + da * 4 - da, 360) }, { a: mod(a0 + da * 4 + 180, 360), c: 2, o: 0 }],
  en: `In each step the arrow turns ${Math.abs(da)}° ${cw(da)[0]}, and the black dot and the white circle each move one corner clockwise.`,
  hi: `हर चरण में तीर ${Math.abs(da)}° ${cw(da)[1]} घूमता है, और काला बिंदु तथा सफेद वृत्त एक-एक कोना दक्षिणावर्त आगे बढ़ते हैं।`,
});
const four = (list, k, d) => ({
  draw: 'four', d, at: (n) => ({ k: turnList(list, k * n), fill: n % 2 }),
  wrong: [{ fill: 1 }, { k: turnList(list, k * 4 + 1) }, { k: turnList(list, k * 4 + 2) }],
  en: `In each step the four corner symbols move one corner ${cw(k)[0]}, and the centre circle is white and black in turn.`,
  hi: `हर चरण में कोनों के चारों चिह्न एक कोना ${cw(k)[1]} आगे बढ़ते हैं, और बीच का वृत्त बारी-बारी से सफेद और काला होता है।`,
});
const grow = (q0, dq, d) => ({
  draw: 'grow', d, at: (n) => ({ n: n + 1, q: mod(q0 + dq * n, 4) }),
  wrong: [{ n: 4 }, { q: mod(q0 + dq * 4 + 1, 4) }, { q: mod(q0 + dq * 4 + 2, 4) }],
  en: `In each step one more dot is added below, and the shaded quarter moves one place ${cw(dq)[0]}.`,
  hi: `हर चरण में नीचे एक बिंदु बढ़ता है, और छायांकित चौथाई भाग एक स्थान ${cw(dq)[1]} आगे बढ़ता है।`,
});
const SERIES = [
  arrowDot(0, 45, 0, 1, 'Easy'), grow(0, 1, 'Easy'), four(SHAPE4, 1, 'Easy'),
  arrowDot(90, -45, 1, -1, 'Medium'), arrowDot(45, 90, 3, -1, 'Medium'), grow(2, -1, 'Medium'), four(SHAPE4B, -1, 'Medium'),
  arrowTwo(0, 135, 'Hard'), arrowTwo(270, -45, 'Hard'),
];
for (const s of SERIES) {
  const states = [0, 1, 2, 3].map(s.at), next = s.at(4);
  const opts = [next, ...s.wrong.map((w) => ({ ...next, ...w }))];
  const pics = opts.map(DRAW[s.draw]);
  must(new Set(pics).size === 4, 'series options ' + s.en);
  const frame = (x) => `<rect x="${x + 1}" y="1" width="${BOX - 2}" height="${BOX - 2}" ${INK}/>`;
  add(2, {
    subtopic: 'Figure series', difficulty: s.d, pictures: true,
    figure: svg(5 * BOX + 32, BOX, states.map((st, i) => `<g transform="translate(${i * (BOX + 8)} 0)">${frame(0)}${DRAW[s.draw](st)}</g>`).join('')
      + `<g transform="translate(${4 * (BOX + 8)} 0)">${frame(0)}${text(42, 42, '?', 34)}</g>`),
    en: 'Identify the figure given in the options which, when put in place of the question mark (?), will logically complete the series.',
    hi: 'विकल्पों में से उस आकृति की पहचान कीजिए जिसे प्रश्नवाचक चिह्न (?) के स्थान पर रखने से श्रृंखला तार्किक रूप से पूरी होगी।',
    options: pics.map((p) => svg(BOX, BOX, frame(0) + p)),
    exEn: s.en + ' Applying both changes to the fourth figure gives the answer.', exHi: s.hi + ' चौथी आकृति में दोनों परिवर्तन करने पर उत्तर मिलता है।',
  });
}

// ---------- 6. Embedded figures ----------
// A figure is a set of unit edges on a 4 × 4 grid. X is embedded when all its edges, moved together, are in the option.
const G = 4, U = 22;
const edge = (a, b) => (a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]) ? `${a}|${b}` : `${b}|${a}`);
const pathEdges = (...paths) => new Set(paths.flatMap((p) => p.slice(1).flatMap((b, i) => {
  const a = p[i], k = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])), d = [(b[0] - a[0]) / k, (b[1] - a[1]) / k];
  must(d.every(Number.isInteger), 'grid line');
  return Array.from({ length: k }, (_, j) => edge([a[0] + d[0] * j, a[1] + d[1] * j], [a[0] + d[0] * (j + 1), a[1] + d[1] * (j + 1)]));
})));
const ends = (e) => e.split('|').map((p) => p.split(',').map(Number));
const shift = (es, dx, dy, k = 1) => new Set([...es].flatMap((e) => {
  const [a, b] = ends(e), d = [b[0] - a[0], b[1] - a[1]];
  return Array.from({ length: k }, (_, j) => edge([a[0] * k + d[0] * j + dx, a[1] * k + d[1] * j + dy], [a[0] * k + d[0] * (j + 1) + dx, a[1] * k + d[1] * (j + 1) + dy]));
}));
const contains = (big, small) => {
  for (const k of [1, 2]) for (let dx = -G; dx <= G; dx++) for (let dy = -G; dy <= G; dy++) if ([...shift(small, dx, dy, k)].every((e) => big.has(e))) return true;
  return false;
};
const drawEdges = (es, w, h, ox, oy) => svg(w, h, [...es].map((e) => { const [a, b] = ends(e); return line([ox + a[0] * U, oy + a[1] * U], [ox + b[0] * U, oy + b[1] * U]); }).join(''));
const BORDER = [[0, 0], [4, 0], [4, 4], [0, 4], [0, 0]];
// Long lines used to hide the figure, as in the real papers.
const HIDE = [
  [[0, 2], [4, 2]], [[2, 0], [2, 4]], [[0, 0], [4, 4]], [[4, 0], [0, 4]], [[0, 2], [2, 0]], [[2, 0], [4, 2]], [[4, 2], [2, 4]], [[2, 4], [0, 2]],
  [[0, 1], [4, 1]], [[0, 3], [4, 3]], [[1, 0], [1, 4]], [[3, 0], [3, 4]], [[0, 1], [3, 4]], [[1, 0], [4, 3]], [[0, 3], [3, 0]], [[1, 4], [4, 1]],
];
const EMBED = [
  { x: [[[0, 0], [2, 0], [2, 2], [0, 0]], [[2, 2], [2, 3]]], at: [1, 1], d: 'Easy' },
  { x: [[[0, 1], [1, 0], [2, 1], [2, 3], [0, 3], [0, 1]]], at: [1, 0], d: 'Easy' },
  { x: [[[0, 0], [2, 0], [0, 2], [2, 2]]], at: [1, 1], d: 'Medium' },
  { x: [[[0, 2], [1, 1], [3, 1], [2, 2], [0, 2]]], at: [0, 1], d: 'Medium' },
  { x: [[[0, 0], [0, 2], [2, 2]], [[0, 0], [1, 1], [2, 0]]], at: [1, 1], d: 'Medium' },
  { x: [[[1, 0], [2, 1], [1, 2], [0, 1], [1, 0]], [[1, 2], [1, 3]]], at: [1, 0], d: 'Hard' },
  { x: [[[0, 0], [1, 0], [3, 2], [2, 2], [0, 0]], [[1, 0], [1, 1]]], at: [0, 1], d: 'Hard' },
];
for (const E of EMBED) {
  const x = pathEdges(...E.x.filter((p) => p.length));
  const placed = shift(x, ...E.at);
  for (const e of placed) for (const p of ends(e)) must(p.every((v) => v >= 0 && v <= G), 'embedded figure inside the frame');
  const base = pathEdges(BORDER);
  const withLines = (start, k) => { const out = new Set([...base, ...start]); for (const h of shuffle(HIDE).slice(0, k)) for (const e of pathEdges(h)) out.add(e); return out; };
  let right = null;
  for (let i = 0; !right && i < 500; i++) { const o = withLines(placed, 3); if (o.size >= 30 && o.size <= 38) right = o; }
  must(right && contains(right, x), 'embedded answer');
  const wrong = [];
  for (let i = 0; wrong.length < 3 && i < 20000; i++) {
    const drop = shuffle([...placed].filter((e) => !base.has(e))).slice(0, 1 + (i % 2));
    const o = withLines([...placed].filter((e) => !drop.includes(e)), 3);
    if (contains(o, x) || Math.abs(o.size - right.size) > 4) continue;
    const key = [...o].sort().join();
    if ([right, ...wrong].some((w) => [...w].sort().join() === key)) continue;
    wrong.push(o);
  }
  must(wrong.length === 3 && wrong.every((w) => !contains(w, x)), 'embedded distractors');
  const P = [...x].flatMap(ends), wx = Math.max(...P.map((p) => p[0])), hx = Math.max(...P.map((p) => p[1]));
  const wide = 40 + wx * U, high = 50 + hx * U;
  add(2, {
    subtopic: 'Embedded figures', difficulty: E.d, pictures: true,
    figure: drawEdges(x, wide, high, 20, 14).replace('</svg>', `${text(wide / 2, high - 14, 'X', 14)}</svg>`),
    en: 'Select the option figure in which the given figure (X) is embedded (rotation is NOT allowed).',
    hi: 'उस विकल्प आकृति का चयन कीजिए जिसमें दी गई आकृति (X) निहित है (घुमाने की अनुमति नहीं है)।',
    options: [right, ...wrong].map((o) => drawEdges(o, 4 * U + 16, 4 * U + 16, 8, 8)),
    exEn: 'Look for every line of figure X in the same direction and the same size. Only the correct option has all of them joined in the same way; in each of the others at least one line of X is missing.',
    exHi: 'आकृति X की हर रेखा को उसी दिशा और उसी आकार में खोजें। केवल सही विकल्प में सभी रेखाएँ उसी तरह जुड़ी हैं; बाकी हर विकल्प में X की कम से कम एक रेखा नहीं है।',
  });
}

// ---------- Write the set file ----------
must(count[1] === 25 && count[2] === 25, `sets hold ${count[1]} and ${count[2]} questions`);
const setBlock = (s) => {
  const qs = questions.filter((q) => q.set === s), n = (d) => qs.filter((q) => q.difficulty === d).length;
  return `## Set 0${s} — ${CHAPTERS[s]}\nPYQ: 0 | Modelled: 0 | Original: 25 | Easy ${n('Easy')} · Medium ${n('Medium')} · Hard ${n('Hard')}\n\n\`\`\`json\n[\n${qs.map((q) => JSON.stringify(q)).join(',\n')}\n]\n\`\`\`\n`;
};
fs.writeFileSync(MD, `# SSC CGL — Tier 1 — General Intelligence & Reasoning — Non-Verbal Reasoning (Figures)

- **Exam:** SSC Combined Graduate Level (CGL), Tier 1 (Part A, 25 questions).
- **Format:** 2 sets of 25 figure questions: mirror images, dice, counting triangles, paper folding, figure series and embedded figures.
- **Do not edit by hand.** This file and the drawings in \`public/figures/ssc/\` are written by \`node scripts/build-ssc-figures.mjs\`, which also checks every answer.
- **PYQ note:** all questions are original. No item is labelled PYQ.

${setBlock(1)}
${setBlock(2)}`);
console.log(`Wrote ${questions.length} questions and ${fs.readdirSync(OUT_DIR).length} drawings.`);
