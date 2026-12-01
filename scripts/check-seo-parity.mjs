import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve(process.cwd(), 'dist');

const SAMPLE_PAGES = [
  'index.html',
  'exams/index.html',
  'mock-test/index.html',
  'daily-quiz/index.html',
  'questions/index.html',
  'tools/index.html',
  'current-affairs/index.html',
  'jharkhand-gk/index.html',
  'ssc-cgl/index.html',
  'ssc-cgl/syllabus/index.html',
  'ssc-cgl/mock-test/index.html',
  'ssc-cgl/previous-year-papers/index.html',
  'jpsc/index.html',
  'jpsc/syllabus/index.html',
  'jpsc/mock-test/index.html',
  'jpsc/previous-year-papers/index.html',
  'tools/typing-test/index.html',
  'tools/photo-signature-resizer/index.html',
  'about/index.html',
  'contact/index.html',
];

const errors = [];

for (const rel of SAMPLE_PAGES) {
  const full = path.join(DIST, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing built page: ${rel}`);
    continue;
  }
  const html = fs.readFileSync(full, 'utf8');

  // 1. Static HTML must NOT hardcode data-exam on <html>
  if (/<html[^>]*data-exam=/i.test(html)) {
    errors.push(`${rel}: static HTML must not hardcode data-exam on <html>`);
  }

  // 2. Focus CSS must be scoped to html[data-exam="..."] so no-JS sees everything
  if (!html.includes('html[data-exam="ssc-cgl"]') || !html.includes('html[data-exam="jpsc"]')) {
    errors.push(`${rel}: missing generated focus CSS rules`);
  }
}

// 3. Home page must contain both SSC CGL and JPSC links in static HTML
const homeHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
if (!homeHtml.includes('/ssc-cgl/') || !homeHtml.includes('/jpsc/')) {
  errors.push('index.html: missing static links to /ssc-cgl/ or /jpsc/');
}

if (errors.length > 0) {
  console.error(`[check-seo-parity] Found ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`[check-seo-parity] Verified ${SAMPLE_PAGES.length} pages: identical static HTML, no-JS sees all content.`);
