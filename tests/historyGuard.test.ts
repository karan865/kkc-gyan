import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcRoot = path.join(repoRoot, 'src');

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(?:astro|ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}

describe('CBT history guard scope', () => {
  it('keeps history mutation inside the app mock test island', () => {
    const usages = sourceFiles(srcRoot).flatMap((file) => {
      const text = readFileSync(file, 'utf8');
      return /(?:window\.)?history\.(?:pushState|replaceState)/.test(text)
        ? [path.relative(repoRoot, file).replaceAll('\\', '/')]
        : [];
    });
    expect(usages).toEqual(['src/site/components/CbtExamIsland.tsx']);

    const testRoute = readFileSync(path.join(srcRoot, 'pages/app/mock/test.astro'), 'utf8');
    expect(testRoute).toContain('CbtExamIsland');
  });

  it('disables the guard before navigating after leave confirmation', () => {
    const island = readFileSync(path.join(srcRoot, 'site/components/CbtExamIsland.tsx'), 'utf8');
    expect(island).toMatch(/const leaveTo = \(url: string, replace = false\) => \{\s*guardActiveRef\.current = false;/);
    expect(island).toContain('leaveTo(routes.app.mocks())');
  });
});
