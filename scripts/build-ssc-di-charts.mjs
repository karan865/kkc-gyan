// Draws the charts of the SSC CGL data interpretation questions and puts them in the set file.
// Usage: node scripts/build-ssc-di-charts.mjs     Output is the same on every run.
// The data stays in the alt text; the script stops if a chart does not show exactly the numbers of its set.
import fs from 'node:fs';

const OUT_DIR = 'public/figures/ssc';
const MD = 'Docs/EXAMS - SUBJECTS/SSC CGL SUBJECTS/QUESTIONS/Quantitative Aptitude/Data Interpretation.md';
fs.mkdirSync(OUT_DIR, { recursive: true });

const W = 380;
const INK = '#191919', SOFT = '#666666', GRID = '#e3e3e3';
const COLORS = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17'];
const r1 = (x) => +x.toFixed(1);
const t = (x, y, s, { size = 13, fill = INK, anchor = 'middle', bold = false } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" text-anchor="${anchor}" fill="${fill}"${bold ? ' font-weight="bold"' : ''}>${s}</text>`;
const page = (h, title, titleHi, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" font-family="Arial, 'Nirmala UI', 'Noto Sans Devanagari', sans-serif"><rect width="${W}" height="${h}" fill="#fff"/>${t(W / 2, 20, title, { size: 14, bold: true })}${t(W / 2, 38, titleHi, { size: 13, fill: SOFT })}${body}</svg>\n`;

/** Legend row; each item is [text, colour, series number]. */
const legend = (names, y, mark) => {
  const step = W / names.length;
  return names.map((n, i) => mark(step * i + 14, y, i) + t(step * i + 36, y + 4, n, { anchor: 'start', size: 12 })).join('');
};
const axis = (max, step, x0, x1, y0, y1) => {
  let out = '';
  for (let v = 0; v <= max; v += step) {
    const y = y0 - ((y0 - y1) * v) / max;
    out += `<path d="M${x0} ${r1(y)}H${x1}" stroke="${v ? GRID : SOFT}" stroke-width="1"/>` + t(x0 - 6, y + 4, v, { anchor: 'end', size: 12, fill: SOFT });
  }
  return out;
};

function bars({ title, titleHi, cats, series, max, step }) {
  const x0 = 40, x1 = W - 8, y1 = 66, y0 = 270, slot = (x1 - x0) / cats.length;
  const bw = series.length === 1 ? 32 : 26, gap = 4, total = series.length * bw + (series.length - 1) * gap;
  let b = axis(max, step, x0, x1, y0, y1);
  cats.forEach((c, i) => {
    const mid = x0 + slot * (i + 0.5);
    series.forEach((s, k) => {
      const x = mid - total / 2 + k * (bw + gap), h = ((y0 - y1) * s.data[i]) / max;
      b += `<path d="M${r1(x)} ${y0}V${r1(y0 - h + 4)}q0-4 4-4h${bw - 8}q4 0 4 4V${y0}Z" fill="${COLORS[k]}"/>` + t(x + bw / 2, y0 - h - 5, s.data[i]);
    });
    b += t(mid, y0 + 18, c);
  });
  if (series.length > 1) b += legend(series.map((s) => s.name), 306, (x, y, i) => `<rect x="${x}" y="${y - 7}" width="14" height="14" rx="3" fill="${COLORS[i]}"/>`);
  return page(series.length > 1 ? 322 : 300, title, titleHi, b);
}

function lines({ title, titleHi, cats, series, max, step }) {
  const x0 = 40, x1 = W - 8, y1 = 66, y0 = 270, slot = (x1 - x0) / cats.length;
  const X = (i) => x0 + slot * (i + 0.5), Y = (v) => y0 - ((y0 - y1) * v) / max;
  const dot = (x, y, k) => k ? `<rect x="${r1(x - 5)}" y="${r1(y - 5)}" width="10" height="10" fill="${COLORS[k]}" stroke="#fff" stroke-width="2"/>` : `<circle cx="${r1(x)}" cy="${r1(y)}" r="5.5" fill="${COLORS[k]}" stroke="#fff" stroke-width="2"/>`;
  let b = axis(max, step, x0, x1, y0, y1);
  series.forEach((s, k) => { b += `<path d="M${s.data.map((v, i) => `${r1(X(i))} ${r1(Y(v))}`).join('L')}" fill="none" stroke="${COLORS[k]}" stroke-width="2"${k ? ' stroke-dasharray="6 4"' : ''}/>`; });
  series.forEach((s, k) => s.data.forEach((v, i) => {
    const above = series.every((o) => o === s || o.data[i] < v) || Y(v) + 24 > y0;
    b += dot(X(i), Y(v), k) + t(X(i), Y(v) + (above ? -11 : 20), v);
  }));
  cats.forEach((c, i) => { b += t(X(i), y0 + 18, c); });
  b += legend(series.map((s) => s.name), 306, (x, y, i) => `<path d="M${x - 4} ${y}h22" stroke="${COLORS[i]}" stroke-width="2"/>` + dot(x + 7, y, i));
  return page(322, title, titleHi, b);
}

function pie({ title, titleHi, parts, unit, whole }) {
  const cx = W / 2, cy = 176, r = 82;
  let at = 0, b = '';
  const P = (deg, rad) => [cx + rad * Math.sin((deg * Math.PI) / 180), cy - rad * Math.cos((deg * Math.PI) / 180)];
  parts.forEach(([en, hi, v], i) => {
    const deg = (v * 360) / whole, a = P(at, r), z = P(at + deg, r), m = P(at + deg / 2, r + 14);
    b += `<path d="M${cx} ${cy}L${r1(a[0])} ${r1(a[1])}A${r} ${r} 0 ${deg > 180 ? 1 : 0} 1 ${r1(z[0])} ${r1(z[1])}Z" fill="${COLORS[i]}" stroke="#fff" stroke-width="2"/>`;
    const anchor = Math.abs(m[0] - cx) < 14 ? 'middle' : m[0] > cx ? 'start' : 'end';
    const y = m[1] + (m[1] < cy - 60 ? -16 : m[1] > cy + 60 ? 8 : -6);
    b += t(m[0], y, `${en} ${v}${unit}`, { anchor }) + t(m[0], y + 16, hi, { anchor, size: 12, fill: SOFT });
    at += deg;
  });
  if (at < 359.99 || at > 360.01) throw new Error(title + ': parts do not make a whole');
  return page(306, title, titleHi, b);
}

function table({ title, titleHi, head, rows }) {
  const x0 = 8, rowH = 32, headH = 44, y = 54, first = 84, cw = (W - 16 - first) / (head.length - 1), H = headH + rows.length * rowH;
  const left = (i) => (i === 0 ? x0 : x0 + first + (i - 1) * cw), mid = (i) => (i === 0 ? x0 + first / 2 : left(i) + cw / 2);
  let b = `<rect x="${x0}" y="${y}" width="${W - 16}" height="${headH}" fill="#efefef"/>`;
  head.forEach(([en, hi], i) => { b += t(mid(i), y + 18, en, { bold: true }) + t(mid(i), y + 35, hi, { size: 12, fill: SOFT }); });
  rows.forEach((r, k) => r.forEach((c, i) => { b += t(mid(i), y + headH + rowH * k + 21, c, { size: 14, bold: i === 0 }); }));
  for (let k = 0; k < rows.length; k++) b += `<path d="M${x0} ${y + headH + k * rowH}H${W - 8}" stroke="${SOFT}"/>`;
  for (let i = 1; i < head.length; i++) b += `<path d="M${r1(left(i))} ${y}v${H}" stroke="${SOFT}"/>`;
  b += `<rect x="${x0}" y="${y}" width="${W - 16}" height="${H}" fill="none" stroke="${INK}" stroke-width="1.5"/>`;
  return page(y + H + 10, title, titleHi, b);
}

const YEARS = [2019, 2020, 2021, 2022, 2023];
const CHARTS = {
  p01: ['Bar graph. Sales of Company X (₹ crore): 2019: 240, 2020: 300, 2021: 270, 2022: 360, 2023: 450',
    bars({ title: 'Sales of Company X (₹ crore)', titleHi: 'कंपनी X की बिक्री (₹ करोड़)', cats: YEARS, series: [{ data: [240, 300, 270, 360, 450] }], max: 500, step: 100 })],
  p02: ['Bar graph. Factory production (thousand units): 2020: A = 45, B = 55; 2021: A = 60, B = 50; 2022: A = 75, B = 65; 2023: A = 90, B = 80',
    bars({ title: 'Production of two factories (thousand units)', titleHi: 'दो फैक्ट्रियों का उत्पादन (हजार इकाई)', cats: [2020, 2021, 2022, 2023], series: [{ name: 'Factory A / फैक्ट्री A', data: [45, 60, 75, 90] }, { name: 'Factory B / फैक्ट्री B', data: [55, 50, 65, 80] }], max: 100, step: 20 })],
  p03: ['Table. Marks out of 100 in Maths, Science, English, Hindi: Amit: 84, 76, 72, 88; Neha: 90, 82, 86, 78; Ravi: 72, 68, 64, 76; Priya: 78, 94, 82, 86',
    table({ title: 'Marks of four students (out of 100 in each subject)', titleHi: 'चार छात्रों के अंक (प्रत्येक विषय में 100 में से)', head: [['Student', 'छात्र'], ['Maths', 'गणित'], ['Science', 'विज्ञान'], ['English', 'अंग्रेजी'], ['Hindi', 'हिंदी']], rows: [['Amit', 84, 76, 72, 88], ['Neha', 90, 82, 86, 78], ['Ravi', 72, 68, 64, 76], ['Priya', 78, 94, 82, 86]] })],
  p04: ['Table. Population (lakhs) and literacy of five cities: P: 40, 75%; Q: 50, 64%; R: 30, 80%; S: 60, 70%; T: 20, 85%',
    table({ title: 'Population and literacy of five cities', titleHi: 'पाँच शहरों की जनसंख्या और साक्षरता', head: [['City', 'शहर'], ['Population (lakhs)', 'जनसंख्या (लाख)'], ['Literacy (%)', 'साक्षरता (%)']], rows: [['P', 40, '75%'], ['Q', 50, '64%'], ['R', 30, '80%'], ['S', 60, '70%'], ['T', 20, '85%']] })],
  p05: ['Line graph. Trade of Country Z (₹ crore), imports and exports: 2019: 180, 150; 2020: 200, 220; 2021: 240, 210; 2022: 260, 300; 2023: 320, 360',
    lines({ title: 'Imports and exports of Country Z (₹ crore)', titleHi: 'देश Z का आयात और निर्यात (₹ करोड़)', cats: YEARS, series: [{ name: 'Imports / आयात', data: [180, 200, 240, 260, 320] }, { name: 'Exports / निर्यात', data: [150, 220, 210, 300, 360] }], max: 400, step: 100 })],
  p06: ['Pie chart. Monthly budget of a family, total ₹60,000: Food: 30%, Rent: 25%, Education: 15%, Transport: 10%, Savings: 12%, Others: 8%',
    pie({ title: 'Monthly budget of a family (total ₹60,000)', titleHi: 'एक परिवार का मासिक बजट (कुल ₹60,000)', unit: '%', whole: 100, parts: [['Food', 'भोजन', 30], ['Rent', 'किराया', 25], ['Education', 'शिक्षा', 15], ['Transport', 'परिवहन', 10], ['Savings', 'बचत', 12], ['Others', 'अन्य', 8]] })],
  p07: ['Pie chart in degrees. Annual expenses of a company, total ₹72 lakh: Salaries: 120°, Raw Material: 90°, Marketing: 60°, Utilities: 45°, Misc: 45°',
    pie({ title: 'Annual expenses of a company (total ₹72 lakh)', titleHi: 'एक कंपनी का वार्षिक व्यय (कुल ₹72 लाख)', unit: '°', whole: 360, parts: [['Salaries', 'वेतन', 120], ['Raw Material', 'कच्चा माल', 90], ['Marketing', 'विपणन', 60], ['Utilities', 'उपयोगिता', 45], ['Misc', 'विविध', 45]] })],
  p08: ['Bar graph. Exam grades of boys and girls: Grade A: 18, 22; Grade B: 32, 28; Grade C: 30, 20; Grade D: 16, 14',
    bars({ title: 'Number of students in each grade', titleHi: 'प्रत्येक ग्रेड में छात्रों की संख्या', cats: ['Grade A', 'Grade B', 'Grade C', 'Grade D'], series: [{ name: 'Boys / लड़के', data: [18, 32, 30, 16] }, { name: 'Girls / लड़कियाँ', data: [22, 28, 20, 14] }], max: 40, step: 10 })],
  p09: ['Line graph. Revenue and profit of a company (₹ crore): 2019: 150, 30; 2020: 180, 45; 2021: 200, 40; 2022: 240, 60; 2023: 280, 84',
    lines({ title: 'Revenue and profit of a company (₹ crore)', titleHi: 'एक कंपनी का राजस्व और लाभ (₹ करोड़)', cats: YEARS, series: [{ name: 'Revenue / राजस्व', data: [150, 180, 200, 240, 280] }, { name: 'Profit / लाभ', data: [30, 45, 40, 60, 84] }], max: 300, step: 50 })],
  p10: ['Pie chart. Crop production, total 4,000 tonnes: Wheat: 35%, Rice: 25%, Maize: 15%, Pulses: 10%, Sugarcane: 15%',
    pie({ title: 'Crop production (total 4,000 tonnes)', titleHi: 'फसल उत्पादन (कुल 4,000 टन)', unit: '%', whole: 100, parts: [['Wheat', 'गेहूँ', 35], ['Rice', 'चावल', 25], ['Maize', 'मक्का', 15], ['Pulses', 'दालें', 10], ['Sugarcane', 'गन्ना', 15]] })],
};

const nums = (s) => (s.replace(/\/figures\S*/g, '').replace(/(\d),(?=\d{3}\b)/g, '$1').match(/\d+/g) || []).sort().join();
let md = fs.readFileSync(MD, 'utf8');
let changed = 0;
for (const [key, [alt, svg]] of Object.entries(CHARTS)) {
  const token = `![${alt}](/figures/ssc/di-${key}.svg)`;
  const drawn = new Set((svg.match(/>[^<>]+<\/text>/g) || []).flatMap((x) => nums(x).split(',')));
  for (const n of nums(alt).split(',')) if (!drawn.has(n)) throw new Error(`${key}: ${n} is not on the chart`);
  let used = 0;
  md = md.replace(new RegExp(`("passageId":\\s*"ssc-qa-di-${key}",\\s*"passageText":\\s*)"((?:[^"\\\\]|\\\\.)*)"`, 'g'), (_, head, old) => {
    if (nums(old) !== nums(alt)) throw new Error(`${key}: data differs\n${old}\n${alt}`);
    used++;
    return head + JSON.stringify(token);
  });
  if (used !== 5) throw new Error(`${key}: found ${used} questions, expected 5`);
  fs.writeFileSync(`${OUT_DIR}/di-${key}.svg`, svg);
  changed += used;
}
fs.writeFileSync(MD, md);
console.log(`Charts: ${Object.keys(CHARTS).length}, questions: ${changed}`);
