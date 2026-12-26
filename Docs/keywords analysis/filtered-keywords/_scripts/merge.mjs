// Merge all exported keyword CSVs into one deduped JSON per group.
import fs from 'node:fs';
import path from 'node:path';
const root = process.argv[2];
function parseCSV(text) {
  text = text.replace(/^﻿/, '');
  const rows = []; let row = []; let f = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c === '\r') {}
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}
const out = {};
for (const dir of fs.readdirSync(root)) {
  const full = path.join(root, dir);
  if (!fs.statSync(full).isDirectory()) continue;
  const map = new Map(); let raw = 0;
  for (const file of fs.readdirSync(full).filter((f) => f.endsWith('.csv'))) {
    const rows = parseCSV(fs.readFileSync(path.join(full, file), 'utf8'));
    const head = rows[0];
    for (const r of rows.slice(1)) {
      if (r.length < 3) continue; raw++;
      const o = Object.fromEntries(head.map((h, i) => [h, r[i] ?? '']));
      const intents = Object.keys(o).filter((k) => k.startsWith('intents')).map((k) => o[k]).filter((v) => v !== '');
      const serp = Object.keys(o).filter((k) => k.startsWith('serp_features')).map((k) => o[k]).filter((v) => v !== '');
      const trend = Array.from({ length: 12 }, (_, i) => Number(o[`trend.${i}`] || 0));
      const k = o.phrase.trim().toLowerCase();
      const rec = { phrase: k, volume: Number(o.volume), kd: Number(o.difficulty), cpc: Number(o.cpc), comp: Number(o.competition_level), intents, serp, trend, results: o.results, file };
      if (!map.has(k)) map.set(k, rec);
    }
  }
  out[dir] = { raw, list: [...map.values()].sort((a, b) => b.volume - a.volume) };
  console.log(dir, 'raw', raw, 'unique', map.size);
}
fs.writeFileSync('all.json', JSON.stringify(out));
