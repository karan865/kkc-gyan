import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { pageTypeForPath, LAUNCH_PHASE, PHASE_TYPES } from '../src/site/seo/launchPhase.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const errors = [];
const warnings = [];
const reportRows = [];
const issue = (id, severity, message) => (severity === 'ERROR' ? errors : warnings).push({ id, message });
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x([0-9a-f]+);/gi, (_, x) => String.fromCodePoint(parseInt(x, 16))).replace(/&#(\d+);/g, (_, x) => String.fromCodePoint(Number(x)));
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/gs)].map((m) => [m[1].toLowerCase(), decode(m[3])]));
const meta = (html, name) => {
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) { const a = attrs(m[0]); if ((a.name || '').toLowerCase() === name.toLowerCase()) return a.content || ''; }
  return '';
};
const strip = (html) => decode(html.replace(/<script\b[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[\s\S]*?<\/style>/gi, ' ').replace(/<nav\b[\s\S]*?<\/nav>/gi, ' ').replace(/<aside\b[\s\S]*?<\/aside>/gi, ' ').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
const words = (s) => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
const shingles = (ws) => { const set = new Set(); for (let i = 0; i + 8 <= ws.length; i++) set.add(ws.slice(i, i + 8).join(' ')); return set; };
const jaccard = (a, b) => { let same = 0; for (const x of a) if (b.has(x)) same++; return same / Math.max(1, a.size + b.size - same); };
const normPath = (p) => { try { const u = new URL(p, 'https://kkcgyan.in'); return u.pathname.endsWith('/') ? u.pathname : u.pathname + '/'; } catch { return ''; } };
const canonical = (html) => {
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) { const a = attrs(m[0]); if ((a.rel || '').toLowerCase().split(/\s+/).includes('canonical')) return a.href || ''; }
  return '';
};
function walk(dir, out = [], htmlOnly = false) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, out, htmlOnly);
    else if ((!htmlOnly || e.name === 'index.html')) out.push(f);
  }
  return out;
}
if (!fs.existsSync(dist)) { console.error('dist/ not found. Run npm run build first.'); process.exit(1); }
const pages = walk(dist, [], true).map((file) => {
  const rel = path.relative(dist, file).replace(/\\/g, '/');
  const url = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '');
  const html = fs.readFileSync(file, 'utf8');
  const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] || '';
  const mainText = strip(main);
  const ws = words(mainText);
  return { file, url, html, main, mainText, ws, type: meta(html, 'kkc-page-type'), noindex: /\bnoindex\b/i.test(meta(html, 'robots')), held: meta(html, 'kkc-index-hold') !== '', sh: shingles(ws) };
});
const byPath = new Map(pages.map((p) => [p.url, p]));
const xmlFiles = walk(dist).filter((f) => /sitemap.*\.xml$/i.test(path.basename(f)));
const sitemapUrls = new Set();
const lastmods = new Map();
for (const file of xmlFiles) {
  const xml = fs.readFileSync(file, 'utf8');
  for (const m of xml.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi)) {
    const loc = m[1].match(/<loc>([\s\S]*?)<\/loc>/i)?.[1];
    if (!loc) continue;
    const url = normPath(decode(loc)); sitemapUrls.add(url);
    const date = m[1].match(/<lastmod>([\s\S]*?)<\/lastmod>/i)?.[1];
    if (date) lastmods.set(url, decode(date).trim());
  }
}
const indexable = pages.filter((p) => sitemapUrls.has(p.url) && !p.noindex);
const indexSet = new Set(indexable.map((p) => p.url));

// G1: shared 8-word shingles per page type; G2: near-duplicate indexable pages.
const groups = new Map();
for (const p of indexable) {
  if (!p.type) { issue('G1', 'ERROR', p.url + ' is missing kkc-page-type'); continue; }
  const group = groups.get(p.type) || []; group.push(p); groups.set(p.type, group);
}
const templates = new Map();
for (const [type, group] of groups) {
  if (group.length < 2) { templates.set(type, new Set()); continue; }
  const counts = new Map();
  for (const p of group) for (const sh of p.sh) counts.set(sh, (counts.get(sh) || 0) + 1);
  const common = new Set([...counts].filter(([, n]) => n / group.length > 0.5).map(([sh]) => sh));
  templates.set(type, common);
  for (const p of group) {
    const share = p.sh.size ? [...p.sh].filter((sh) => common.has(sh)).length / p.sh.size : 0;
    if (share > 0.4) issue('G1', 'ERROR', p.url + ' boilerplate share ' + share.toFixed(3));
  }
}
const nearPairs = [];
for (let i = 0; i < indexable.length; i++) for (let j = i + 1; j < indexable.length; j++) {
  const a = indexable[i], b = indexable[j], score = jaccard(a.sh, b.sh);
  if (score >= 0.5) { nearPairs.push({ a: a.url, b: b.url, score }); issue('G2', 'ERROR', a.url + ' <> ' + b.url + ' Jaccard ' + score.toFixed(3)); }
}

// G3: unique main words. G4: identical full explanations. G5/G6: phase and claims.
// 02_MUST_DO A4: >= 250 unique main words, OR a working interactive tool with >= 150 words of useful guidance.
// Interactive = the page starts a mock, practice set, quiz or tool. Trust/legal and pure directory pages: >= 120.
const shortTypes = new Set(['trust', 'editorial', 'home', 'exams']);
const interactiveTypes = new Set(['exam-mock', 'exam-sectional', 'common-mock-hub', 'practice-hub', 'subject-practice',
  'daily-quiz', 'daily-quiz-hub', 'tool-hub', 'tool-preset']);
const claims = [
  /every question includes bilingual support/i, /verified answers/i, /step-by-step explanations/i,
  /official question paper/i, /100%\s+accurate/i, /guaranteed selection/i,
];
const explanations = new Map();
const explainedQuestionIds = new Map();
for (const p of indexable) {
  const threshold = shortTypes.has(p.type) ? 120 : interactiveTypes.has(p.type) ? 150 : 250;
  const unique = new Set(p.ws).size;
  if (unique < threshold) issue('G3', 'ERROR', p.url + ' has ' + unique + ' unique main words (< ' + threshold + ')');
  const pageType = pageTypeForPath(p.url);
  if (!pageType || !PHASE_TYPES[LAUNCH_PHASE].includes(pageType)) issue('G5', 'ERROR', p.url + ' page type is not allowed in phase ' + LAUNCH_PHASE);
  const title = p.html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '';
  const inspected = title + ' ' + meta(p.html, 'description') + ' ' + p.mainText;
  for (const claim of claims) if (claim.test(inspected)) issue('G6', 'ERROR', p.url + ' contains forbidden claim ' + claim);
  for (const m of p.main.matchAll(/<([a-z][\w:-]*)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const content = strip(m[2]);
    if (content.length < 120) continue;
    const key = content.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    if (key.length >= 120) { const refs = explanations.get(key) || []; refs.push(p.url); explanations.set(key, refs); }
  }
  for (const m of p.main.matchAll(/\bdata-explained-id=["']([^"']+)["']/gi)) {
    const qId = m[1].trim();
    if (!qId) continue;
    const refs = explainedQuestionIds.get(qId) || [];
    refs.push(p.url);
    explainedQuestionIds.set(qId, refs);
  }
}
for (const [content, refs] of explanations) if (new Set(refs).size > 1) issue('G4', 'ERROR', 'Repeated explanation (' + content.length + ' chars) on ' + [...new Set(refs)].join(', '));
for (const [qId, refs] of explainedQuestionIds) if (new Set(refs).size > 1) issue('G4', 'ERROR', 'Question ' + qId + ' appears with an explanation on multiple indexable pages: ' + [...new Set(refs)].join(', '));

// G7: placeholders anywhere in distributable text assets.
// example.com only counts in a link or an email address: a DNS explanation may mention it as an example.
const placeholder = /to be confirmed|\bTBD\b|\blorem\b|\bplaceholder\b|@example\.com|https?:\/\/(?:www\.)?example\.com|mailto:\s*(?=["'])/i;
for (const file of walk(dist)) {
  if (!/\.(html|xml|json|txt)$/i.test(file)) continue;
  let body = fs.readFileSync(file, 'utf8');
  if (/\.html$/i.test(file)) {
    body = body.replace(/\bplaceholder\s*=\s*(["'])[^"']*\1/gi, ' ')
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ');
  }
  if (placeholder.test(body)) issue('G7', 'ERROR', path.relative(dist, file).replace(/\\/g, '/') + ' contains a placeholder');
}
// Unfinished-page wording in the visible main text of indexable pages.
const unfinished = /\b(?:page|guide|section|content|note) is being prepared\b|\bcoming soon\b|\bwill be added soon\b|\bunder construction\b|\bTODO\b/i;
for (const p of indexable) {
  const m = p.mainText.match(unfinished);
  if (m) issue('G7', 'ERROR', p.url + ' shows unfinished-page wording: "' + m[0] + '"');
}

// G8: JSON-LD types, visible ItemList links.
const allowedSchema = new Set(['Organization', 'WebSite', 'BreadcrumbList', 'ItemList', 'ListItem', 'Person', 'EducationalOrganization']);
for (const p of pages) for (const m of p.html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
  let data;
  try { data = JSON.parse(m[1]); } catch { issue('G8', 'ERROR', p.url + ' has invalid JSON-LD'); continue; }
  const nodes = [];
  const visit = (x) => { if (!x || typeof x !== 'object') return; if (Array.isArray(x)) return x.forEach(visit); nodes.push(x); for (const v of Object.values(x)) visit(v); };
  visit(data);
  for (const node of nodes) {
    if (node['@type']) for (const type of (Array.isArray(node['@type']) ? node['@type'] : [node['@type']])) if (!allowedSchema.has(type)) issue('G8', 'ERROR', p.url + ' uses disallowed schema type ' + type);
    const isItemList = node['@type'] === 'ItemList' || (Array.isArray(node['@type']) && node['@type'].includes('ItemList'));
    if (!isItemList) continue;
    const hrefs = [...p.html.matchAll(/<a\b[^>]*>/gi)].map((x) => attrs(x[0]).href).filter(Boolean);
    for (const item of node.itemListElement || []) {
      const url = item.url || item.item?.url;
      if (url && !hrefs.some((href) => new URL(href, 'https://kkcgyan.in').href === new URL(url, 'https://kkcgyan.in').href)) issue('G8', 'ERROR', p.url + ' ItemList URL is not linked visibly: ' + url);
    }
  }
}

// G9: internal links, self canonical, and reciprocal hreflang.
for (const p of indexable) {
  const can = canonical(p.html), canPath = normPath(can);
  if (!can || canPath !== p.url || !indexSet.has(canPath)) issue('G9', 'ERROR', p.url + ' canonical is not self and indexable (' + can + ')');
  for (const m of p.html.matchAll(/<a\b[^>]*>/gi)) {
    const href = attrs(m[0]).href || '';
    if (!href.startsWith('/') || href.startsWith('//') || href.startsWith('/app/')) continue;
    const target = normPath(href.split(/[?#]/)[0]);
    // Keyword-held pages (src/site/seo/keywordGate.ts) are real, useful pages kept out of the index only
    // until they target a researched keyword, so indexable pages may link to them.
    if (byPath.has(target) && byPath.get(target).noindex && !byPath.get(target).held) issue('G9', 'ERROR', p.url + ' links to noindex page ' + target);
  }
  const alternates = [...p.html.matchAll(/<link\b[^>]*>/gi)].map((m) => attrs(m[0])).filter((a) => (a.rel || '').toLowerCase() === 'alternate' && a.hreflang && a.href);
  for (const alt of alternates) {
    const target = normPath(alt.href);
    if (!indexSet.has(target)) { issue('G9', 'ERROR', p.url + ' hreflang target is not indexable: ' + target); continue; }
    const other = byPath.get(target);
    const reciprocal = [...other.html.matchAll(/<link\b[^>]*>/gi)].map((m) => attrs(m[0])).some((a) => (a.rel || '').toLowerCase() === 'alternate' && a.hreflang === alt.hreflang && normPath(a.href) === p.url);
    if (!reciprocal) issue('G9', 'ERROR', p.url + ' hreflang is not reciprocal with ' + target);
  }
}

// G10: sitemap lastmod must equal the page's declared last-updated date.
const today = new Date().toISOString().slice(0, 10);
for (const [url, date] of lastmods) {
  const page = byPath.get(url), contentDate = page ? meta(page.html, 'last-updated').slice(0, 10) : '';
  if (!page || !contentDate || date.slice(0, 10) !== contentDate) issue('G10', 'ERROR', url + ' sitemap lastmod ' + date + ' differs from last-updated ' + (contentDate || '(missing)'));
  if (date.slice(0, 10) === today && contentDate !== today) issue('G10', 'ERROR', url + ' has build-date lastmod without matching content date');
}

// G11: embed credits are nofollow and use only the KKC Gyan brand anchor.
for (const p of pages.filter((x) => x.url.startsWith('/embed/'))) {
  for (const m of p.html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/gi)) {
    const open = m[0].match(/<a\b[^>]*>/i)?.[0] || '', a = attrs(open);
    const anchor = strip(m[0]).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (!/\bnofollow\b/i.test(a.rel || '')) issue('G11', 'ERROR', p.url + ' embed link lacks nofollow');
    if (!['kkc gyan', 'kkcgyan'].includes(anchor)) issue('G11', 'ERROR', p.url + ' embed link anchor is not brand-only: ' + anchor);
  }
}

// G12: any data-ai-source on an indexable page must resolve to an approved review-log row.
const reviewText = fs.readFileSync(path.join(root, 'Docs/seo-safety/REVIEW_LOG.md'), 'utf8');
const reviewStatuses = new Map();
{
  const rows = reviewText.split(/\r?\n/).filter((line) => line.startsWith('|') && !line.startsWith('|---'));
  const header = (rows.shift() || '').split('|').map((cell) => cell.trim());
  const keyCol = header.findIndex((cell) => /^key$/i.test(cell));
  const statusCol = header.findIndex((cell) => /^status/i.test(cell));
  if (keyCol < 0 || statusCol < 0) issue('G12', 'ERROR', 'REVIEW_LOG.md table needs "Key" and "Status" columns');
  else for (const row of rows) {
    const cells = row.split('|').map((cell) => cell.trim());
    const key = (cells[keyCol] || '').replace(/\x60/g, '');
    if (key && key !== '—') reviewStatuses.set(key, (cells[statusCol] || '').toLowerCase());
  }
}
for (const p of indexable) {
  const keys = new Set([...p.html.matchAll(/\bdata-ai-source=["']([^"']+)["']/g)].map((m) => m[1]));
  // A "PYQ" label is a factual claim: pages that show one need the owner's approved source check (row pyqLabels).
  if (/^pyq-/.test(p.type) || /\bdata-pyq-label\b/.test(p.html)) keys.add('pyqLabels');
  for (const key of keys) {
    const status = reviewStatuses.get(key);
    if (status !== 'approved') issue('G12', 'ERROR', p.url + ' contains unapproved AI source ' + key + ' (' + (status || 'missing review row') + ')');
  }
}

// G13: source-level chooser safeguards and static fixed overlays.
const chooserFile = path.join(root, 'src/site/components/ExamChooserSheet.tsx');
const chooser = fs.existsSync(chooserFile) ? fs.readFileSync(chooserFile, 'utf8') : '';
if (!/max-h-\[?(?:30|[12]\d)vh\]?/.test(chooser) || !/document\.referrer|isSearchLanding/.test(chooser)) issue('G13', 'ERROR', 'ExamChooserSheet source lacks a <=30vh cap or search-referrer suppression');
for (const p of indexable) {
  for (const m of p.html.matchAll(/<([a-z][\w:-]*)\b[^>]*style=["'][^"']*position\s*:\s*fixed[^"']*["'][^>]*>/gi)) {
    const style = attrs(m[0]).style || '', height = style.match(/height\s*:\s*([\d.]+)(vh|%)/i);
    if (height && Number(height[1]) > 30) issue('G13', 'ERROR', p.url + ' has a fixed element over 30vh');
  }
}

// G14: history mutations are allowed only in the CBT exam island.
for (const file of walk(path.join(root, 'src'))) {
  if (!/\.(tsx?|jsx?)$/.test(file)) continue;
  const source = fs.readFileSync(file, 'utf8');
  if (/\.(?:pushState|replaceState)\s*\(/.test(source) && !file.endsWith(path.join('site', 'components', 'CbtExamIsland.tsx'))) issue('G14', 'ERROR', path.relative(root, file) + ' mutates history outside the exam screen');
}

// G15: repeated 2-3 word phrases; G16: phase-one sitemap size.
for (const p of indexable) {
  const counts = new Map();
  for (const n of [2, 3]) for (let i = 0; i + n <= p.ws.length; i++) {
    const phrase = p.ws.slice(i, i + n).join(' '); counts.set(phrase, (counts.get(phrase) || 0) + 1);
  }
  for (const [phrase, count] of counts) if (count > 12) {
    const share = count / Math.max(1, p.ws.length);
    if (share > 0.05) issue('G15', 'ERROR', p.url + ' phrase "' + phrase + '" repeats ' + count + ' times (' + (share * 100).toFixed(1) + '%)');
    else if (share > 0.03) issue('G15', 'WARN', p.url + ' phrase "' + phrase + '" repeats ' + count + ' times (' + (share * 100).toFixed(1) + '%)');
  }
}
// Expected size of the phase-1 index. Lower bound 20 since 2026-12-02: PYQ pages were withdrawn (no verified source)
// and the keyword gate (src/site/seo/keywordGate.ts) holds back pages with no researched target keyword.
if (indexable.length < 20 || indexable.length > 140) issue('G16', 'WARN', 'Phase ' + LAUNCH_PHASE + ' has ' + indexable.length + ' indexable URLs; expected 20-140');

for (let i = 1; i <= 16; i++) {
  const id = 'G' + i, e = errors.filter((x) => x.id === id), w = warnings.filter((x) => x.id === id);
  reportRows.push({ check: id, errors: e.length, warnings: w.length, result: e.length ? 'FAIL' : w.length ? 'WARN' : 'PASS' });
}
console.table(reportRows);
for (const item of [...errors, ...warnings]) console.log(item.id + ' ' + item.message);
const commit = (() => { try { return execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(); } catch { return 'unknown'; } })();
const boilerplateRows = [...groups].map(([type, group]) => {
  const common = templates.get(type);
  const shares = group.map((p) => p.sh.size ? [...p.sh].filter((s) => common.has(s)).length / p.sh.size : 0);
  return '- ' + type + ': ' + group.length + ' URLs; max ' + Math.max(0, ...shares).toFixed(3) + '; mean ' + (shares.reduce((a, b) => a + b, 0) / Math.max(1, shares.length)).toFixed(3);
});
const lines = [
  '# SEO guard report', '', '- Date: ' + today, '- Commit: ' + commit, '- Launch phase: ' + LAUNCH_PHASE,
  '- Built HTML pages: ' + pages.length, '- Sitemap URLs: ' + sitemapUrls.size, '- Indexable URLs: ' + indexable.length,
  '- Near-duplicate pairs: ' + nearPairs.length, '', '| Check | Errors | Warnings | Result |', '|---|---:|---:|---|',
  ...reportRows.map((r) => '| ' + r.check + ' | ' + r.errors + ' | ' + r.warnings + ' | ' + r.result + ' |'),
  '', '## Boilerplate share by template', '', ...(boilerplateRows.length ? boilerplateRows : ['None']),
  '', '## Near-duplicate pairs', '', ...(nearPairs.length ? nearPairs.map((p) => '- ' + p.a + ' <> ' + p.b + ' (' + p.score.toFixed(3) + ')') : ['None']),
  '', '## Errors', '', ...(errors.length ? errors.map((x) => '- [' + x.id + '] ' + x.message) : ['None']),
  '', '## Warnings', '', ...(warnings.length ? warnings.map((x) => '- [' + x.id + '] ' + x.message) : ['None']), '',
];
fs.writeFileSync(path.join(root, 'Docs/seo-safety/GATE_REPORT.md'), lines.join('\n'));
console.log('SEO guard: ' + errors.length + ' error(s), ' + warnings.length + ' warning(s), ' + indexable.length + ' indexable URL(s).');
if (errors.length) process.exitCode = 1;
