import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const template = fs.readFileSync(path.join(root, 'scripts/og/og-template.html'), 'utf8');
const browserCandidates = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft Edge/Application/msedge.exe',
];
const browser = browserCandidates.find((candidate) => fs.existsSync(candidate));
if (!browser) throw new Error('Install Edge or Chrome to render Open Graph images.');

const entries = [
  { file: 'ssc-cgl.png', title: 'SSC CGL', subtitle: 'Syllabus, PYQs and free mock tests' },
  { file: 'jpsc.png', title: 'JPSC', subtitle: 'Jharkhand civil services practice and papers' },
  { file: 'typing-test.png', title: 'SSC Typing Test', subtitle: 'DEST and CHSL practice with live WPM' },
  { file: 'photo-resizer.png', title: 'Photo & Signature Resizer', subtitle: 'Prepare exam form images in your browser' },
  { file: 'marks-calculator.png', title: 'Marks Calculator', subtitle: 'Review a response sheet score privately' },
  { file: 'daily-quiz.png', title: 'Daily Quiz', subtitle: 'Ten questions for today’s exam practice' },
];

const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kkc-og-'));
const outputDir = path.join(root, 'public/og');
fs.mkdirSync(outputDir, { recursive: true });

for (const entry of entries) {
  const html = template
    .replace('<title>KKC Gyan — OG Image</title>', `<title>${escapeHtml(entry.title)} — KKC Gyan</title>`)
    .replace('<h1>KKC <span>Gyan</span></h1>', `<h1>${escapeHtml(entry.title)}</h1>`)
    .replace('Free mock tests &amp; daily practice for SSC, JPSC and more', escapeHtml(entry.subtitle));
  const htmlPath = path.join(tempDir, `${entry.file}.html`);
  const outputPath = path.join(outputDir, entry.file);
  fs.writeFileSync(htmlPath, html);
  const result = spawnSync(browser, [
    '--headless', '--disable-gpu', '--disable-gpu-compositing', '--disable-extensions', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    `--user-data-dir=${path.join(tempDir, 'profile')}`,
    '--force-device-scale-factor=1', '--window-size=1200,630', `--screenshot=${outputPath}`, pathToFileURL(htmlPath).href,
  ], { encoding: 'utf8' });
  if (result.status !== 0 || !fs.existsSync(outputPath)) {
    throw new Error(`Failed to render ${entry.file}: ${result.stderr || result.error?.message || `exit ${result.status}`}`);
  }
  console.log(`${entry.file}: ${fs.statSync(outputPath).size} bytes`);
}

fs.rmSync(tempDir, { recursive: true, force: true });
