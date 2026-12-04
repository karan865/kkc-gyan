import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve(process.cwd(), 'dist');

function extractJsonLd(htmlPath: string): unknown[] {
  const full = path.join(DIST, htmlPath);
  if (!fs.existsSync(full)) return [];
  const html = fs.readFileSync(full, 'utf8');
  const blocks: unknown[] = [];
  const re = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    blocks.push(JSON.parse(m[1]));
  }
  return blocks;
}

describe('JSON-LD structured data on built pages', () => {
  const samplePages = [
    'index.html',
    'ssc-cgl/index.html',
    'jpsc/index.html',
    'questions/index.html',
    'exams/index.html',
    'mock-test/index.html',
    'daily-quiz/index.html',
  ];

  it.each(samplePages)('%s has valid JSON-LD blocks without parse errors', (page) => {
    const blocks = extractJsonLd(page);
    expect(blocks.length).toBeGreaterThan(0);
    for (const b of blocks) {
      expect(typeof b).toBe('object');
      expect(b).not.toBeNull();
    }
  });

  it('questions/index.html includes ItemList in @graph', () => {
    const blocks = extractJsonLd('questions/index.html') as Array<{ '@type'?: string; '@graph'?: Array<{ '@type'?: string }> }>;
    const graph: Array<{ '@type'?: string }> = blocks.flatMap((b) => b['@graph'] ?? [b]);
    expect(graph.some((node) => node['@type'] === 'ItemList')).toBe(true);
  });

  it.each(['ssc-cgl/index.html', 'jpsc/index.html', 'exams/index.html', 'mock-test/index.html', 'daily-quiz/index.html'])(
    '%s includes an ItemList of child links',
    (page) => {
      const blocks = extractJsonLd(page) as Array<{ '@type'?: string; '@graph'?: Array<{ '@type'?: string; itemListElement?: unknown[] }> }>;
      const graph = blocks.flatMap((block) => block['@graph'] ?? [block]) as Array<{ '@type'?: string; itemListElement?: unknown[] }>;
      const itemList = graph.find((node) => node['@type'] === 'ItemList');
      expect(itemList).toBeDefined();
      expect(itemList?.itemListElement?.length).toBeGreaterThan(0);
    },
  );

  it('about/index.html includes valid Person JSON-LD and no banned schema types', () => {
    const blocks = extractJsonLd('about/index.html') as Array<{ '@type'?: string | string[]; '@graph'?: Array<{ '@type'?: string | string[] }> }>;
    const graph = blocks.flatMap((b) => b['@graph'] ?? [b]);
    expect(graph.some((node) => node['@type'] === 'Person')).toBe(true);
    const banned = new Set(['FAQPage', 'HowTo', 'QAPage', 'Quiz', 'Course', 'Product', 'AboutPage', 'ContactPage']);
    for (const page of [...samplePages, 'about/index.html', 'contact/index.html']) {
      const pBlocks = extractJsonLd(page) as Array<{ '@type'?: string | string[]; '@graph'?: Array<{ '@type'?: string | string[] }> }>;
      for (const node of pBlocks.flatMap((b) => b['@graph'] ?? [b])) {
        const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
        for (const t of types) {
          expect(banned.has(String(t)), `${page} has banned JSON-LD ${t}`).toBe(false);
        }
      }
    }
  });
});
