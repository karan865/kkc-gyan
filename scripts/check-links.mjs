import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function targetExists(hrefPath) {
  const clean = hrefPath.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(DIST_DIR, 'index.html'));
  const rel = clean.replace(/^\/+/, '');
  const asFile = path.join(DIST_DIR, rel);
  const asIndex = path.join(DIST_DIR, rel, 'index.html');
  return fs.existsSync(asFile) || fs.existsSync(asIndex);
}

const htmlFiles = walkHtml(DIST_DIR);
const broken = [];
let checkedLinks = 0;

for (const file of htmlFiles) {
  const relSource = '/' + path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const hrefRe = /<a\b[^>]*\bhref=["']([^"']+)["']/gi;
  let m;
  while ((m = hrefRe.exec(html)) !== null) {
    const href = m[1].trim();
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('javascript:')
    ) {
      continue;
    }
    if (!href.startsWith('/')) continue;
    checkedLinks++;
    if (!targetExists(href)) {
      broken.push({ source: relSource, href });
    }
  }
}

console.log(`Checked ${checkedLinks} internal link(s) across ${htmlFiles.length} HTML file(s).`);
if (broken.length > 0) {
  console.error(`Found ${broken.length} broken internal link(s):`);
  for (const b of broken.slice(0, 50)) {
    console.error(`  ${b.source} -> ${b.href}`);
  }
  process.exit(1);
}
console.log('0 broken internal links.');
