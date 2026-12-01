import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('dist/ not found. Run npm run build first.');
  process.exit(1);
}

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.isFile() && entry.name === 'index.html') {
      const rel = path.relative(distDir, full).replace(/\\/g, '/');
      const urlPath = rel === 'index.html' ? '/' : `/${rel.replace(/\/index\.html$/, '/')}`;
      out.push({ full, urlPath });
    }
  }
  return out;
}

const getMeta = (html, name) => {
  const m =
    html.match(new RegExp(`<meta\\s+[^>]*name=["']${name}["'][^>]*content=["']([^"']*)["']`, 'i')) ||
    html.match(new RegExp(`<meta\\s+[^>]*content=["']([^"']*)["'][^>]*name=["']${name}["']`, 'i'));
  return m?.[1] ?? '';
};

const getCanonical = (html) => {
  const m =
    html.match(/<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i) ||
    html.match(/<link\s+[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["']/i);
  return m?.[1] ?? '';
};

const stripTags = (s) =>
  s
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const pages = walkHtml(distDir);
const existingPaths = new Set(pages.map((p) => p.urlPath));
existingPaths.add('/404.html');

const titles = new Map();
const descriptions = new Map();
let totalErrors = 0;
let totalWarnings = 0;
const rows = [];

for (const { full, urlPath } of pages) {
  const html = fs.readFileSync(full, 'utf8');
  const robots = getMeta(html, 'robots').toLowerCase();
  if (robots.includes('noindex') || urlPath.startsWith('/app/')) continue;

  const errs = [];
  const warns = [];

  if (!/<html[^>]*\blang=["'][^"']+["']/i.test(html)) errs.push('missing <html lang>');

  const title = (html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim();
  if (!title) errs.push('missing <title>');
  else {
    if (title.length > 70) errs.push(`title > 70 (${title.length})`);
    else if (title.length > 60) warns.push(`title > 60 (${title.length})`);
    if (titles.has(title)) errs.push(`duplicate title (${titles.get(title)})`);
    else titles.set(title, urlPath);
  }

  const desc = getMeta(html, 'description').trim();
  if (!desc) errs.push('missing description');
  else {
    if (desc.length < 70 || desc.length > 170) errs.push(`description len ${desc.length} (need 70-170)`);
    else if (desc.length < 120) warns.push(`description < 120 (${desc.length})`);
    if (descriptions.has(desc)) errs.push(`duplicate description (${descriptions.get(desc)})`);
    else descriptions.set(desc, urlPath);
  }

  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) errs.push(`H1 count = ${h1Count}`);

  const canonical = getCanonical(html);
  if (!canonical) errs.push('missing canonical');
  else if (!/^https?:\/\//.test(canonical) || !canonical.endsWith('/')) {
    errs.push(`bad canonical: ${canonical}`);
  }

  const mainHtml = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? '';
  const mainWords = stripTags(mainHtml).split(/\s+/).filter(Boolean).length;
  if (mainWords < 250) errs.push(`<main> words = ${mainWords} (< 250)`);

  for (const m of html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(m[1]);
    } catch {
      errs.push('invalid JSON-LD');
    }
  }

  for (const m of html.matchAll(/<a\s+[^>]*href=["']([^"']+)["']/gi)) {
    const href = m[1];
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const cleanPath = href.split('#')[0].split('?')[0];
    if (!cleanPath || cleanPath.startsWith('/app/')) continue;
    const normalized = cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`;
    if (!existingPaths.has(normalized) && !fs.existsSync(path.join(distDir, cleanPath))) {
      errs.push(`broken link: ${href}`);
    }
  }

  totalErrors += errs.length;
  totalWarnings += warns.length;
  rows.push({
    url: urlPath,
    words: mainWords,
    errors: errs.join('; ') || 'OK',
    warnings: warns.join('; ') || '-',
  });
}

console.table(rows);
console.log(`Checked ${rows.length} indexable page(s): ${totalErrors} error(s), ${totalWarnings} warning(s).`);
if (totalErrors > 0) process.exit(1);
