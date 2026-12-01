import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { parseSscCglResponseSheet } from '../src/site/lib/responseSheet/ssc-cgl';
import { scoreResponseSheet } from '../src/site/lib/responseSheet/index';

describe('SSC CGL response sheet parser', () => {
  const fixturePath = path.resolve(
    process.cwd(),
    'tests/fixtures/response-sheets/ssc-cgl/sample-tier1.html',
  );
  const html = fs.readFileSync(fixturePath, 'utf8');

  it('parses sections, questions, and candidate roll', () => {
    const parsed = parseSscCglResponseSheet(html);
    expect(parsed.candidate?.roll).toBe('1234567890');
    expect(parsed.sections).toHaveLength(2);
    expect(parsed.sections[0].name).toBe('General Intelligence and Reasoning');
    expect(parsed.sections[0].questions).toHaveLength(3);
    expect(parsed.sections[1].questions).toHaveLength(1);
  });

  it('computes exact marks using +2 / -0.50', () => {
    const parsed = parseSscCglResponseSheet(html);
    const summary = scoreResponseSheet(parsed, 2, 0.5);
    expect(summary.totalQuestions).toBe(4);
    expect(summary.totalAttempted).toBe(3);
    expect(summary.totalCorrect).toBe(2);
    expect(summary.totalWrong).toBe(1);
    expect(summary.totalUnattempted).toBe(1);
    // 2 * 2 - 1 * 0.5 = 3.5
    expect(summary.totalMarks).toBe(3.5);
  });

  it('throws clear error on unsupported HTML', () => {
    expect(() => parseSscCglResponseSheet('<html><body>hello</body></html>')).toThrow(
      "This response sheet format isn't supported yet",
    );
  });
});
