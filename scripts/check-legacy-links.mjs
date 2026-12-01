import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const STUB_PREFIXES = [
  'home',
  'practice',
  'topics',
  'difficulty',
  'result',
  'revision',
  'plan',
  'performance',
  'bookmarks',
  'settings',
  'mock',
  'exam',
];

const FORBIDDEN_EXACT = new Set([
  '/home',
  '/practice',
  '/topics',
  '/difficulty',
  '/result',
  '/revision',
  '/plan',
  '/performance',
  '/bookmarks',
  '/settings',
  '/mock',
]);

function walkHtml(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, out);
    } else if (entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

function isStubFile(relPath) {
  const norm = relPath.replace(/\\/g, '/');
  return STUB_PREFIXES.some((p) => norm === `${p}/index.html` || norm.startsWith(`${p}/`));
}

const files = walkHtml(DIST_DIR);
const errors = [];

for (const file of files) {
  const rel = path.relative(DIST_DIR, file);
  if (isStubFile(rel)) continue;

  const html = fs.readFileSync(file, 'utf8');
  const hrefRegex = /href="(\/[^"#?]*)(?:[?#][^"]*)?"/g;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const target = m[1];
    if (
      target.startsWith('/_astro/') ||
      target.startsWith('/data/') ||
      target.startsWith('/assets/') ||
      /\.[a-z0-9]{2,12}$/i.test(target)
    ) {
      continue;
    }

    const clean = target.replace(/\/+$/, '') || '/';
    if (FORBIDDEN_EXACT.has(clean) || clean.startsWith('/mock/') || clean.startsWith('/exam/')) {
      errors.push(`${rel}: forbidden legacy link "${target}"`);
    } else if (target !== '/' && !target.endsWith('/')) {
      errors.push(`${rel}: internal link missing trailing slash "${target}"`);
    }
  }
}

if (errors.length > 0) {
  console.error(`[check-legacy-links] Found ${errors.length} error(s):`);
  for (const e of errors.slice(0, 30)) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`[check-legacy-links] Checked ${files.length} HTML files: 0 legacy links.`);
