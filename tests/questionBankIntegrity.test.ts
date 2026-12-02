import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { pyqPageSize } from '../src/site/lib/questionHome';

interface Row {
  _id: string;
  subjectId: string;
  topicId: string;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  questionType?: string;
  cloneOf?: string;
}

const dir = path.resolve('public/data/questions');
const rows: Row[] = fs.existsSync(dir)
  ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).flatMap((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')))
  : [];
const originals = rows.filter((q) => !q.cloneOf);
const norm = (s: string) => String(s ?? '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim();

describe('question bank integrity (public/data, built by scripts/build-data.mjs)', () => {
  it('has data to check', () => {
    expect(rows.length).toBeGreaterThan(1000);
  });

  it('shows each displayed question once per subject (build-data drops repeated copies)', () => {
    const seen = new Map<string, string>();
    const repeats: string[] = [];
    for (const q of originals) {
      const key = [q.subjectId, norm(q.questionText), norm(q.optionA), norm(q.optionB), norm(q.optionC), norm(q.optionD)].join('|');
      if (seen.has(key)) repeats.push(`${q._id} = ${seen.get(key)}`);
      else seen.set(key, q._id);
    }
    expect(repeats).toEqual([]);
  });

  it('does not put the correct answer under one letter for most questions', () => {
    const counts: Record<string, number> = {};
    for (const q of rows) counts[q.correctAnswer] = (counts[q.correctAnswer] ?? 0) + 1;
    for (const letter of ['A', 'B', 'C', 'D']) expect((counts[letter] ?? 0) / rows.length).toBeLessThan(0.4);
  });

  it('does not label templated filler-option items as PYQ', () => {
    const wrongKey = (q: Row) => q.topicId + '|' + (['A', 'B', 'C', 'D'] as const)
      .filter((k) => k !== q.correctAnswer).map((k) => norm(q[`option${k}`])).sort().join('|');
    const uses = new Map<string, number>();
    for (const q of originals) uses.set(wrongKey(q), (uses.get(wrongKey(q)) ?? 0) + 1);
    const offenders = originals.filter((q) => q.questionType === 'PYQ' && (uses.get(wrongKey(q)) ?? 0) >= 3).map((q) => q._id);
    expect(offenders).toEqual([]);
  });
});

describe('question bank quality pass (scripts/build-data.mjs)', () => {
  it('has no PYQ label without a verified source set (VERIFIED_PYQ_SETS is empty)', () => {
    expect(rows.filter((q) => q.questionType === 'PYQ').map((q) => q._id)).toEqual([]);
  });

  it('has no filler options, leaked-option stems, unrewritten templates or bad ordinals', () => {
    const filler = new Set(['opposite meaning', 'minor inconvenience', 'sudden anger', 'part a', 'part d']);
    const bad = originals.filter((q) => {
      const opts = [q.optionA, q.optionB, q.optionC, q.optionD].map((o) => String(o).trim().toLowerCase());
      return opts.filter((o) => filler.has(o)).length >= 2
        || /\(Options:|where the relation is/i.test(q.questionText)
        || /^Which of the following correctly completes the statement:|^Consider the following statement: “/.test(q.questionText)
        || /\b(?:\d*[02-9])?(?:1th|2th|3th)\b/.test(q.questionText.replace(/\b1[123]th\b/g, ''));
    }).map((q) => `${q._id}: ${q.questionText.slice(0, 60)}`);
    expect(bad).toEqual([]);
  });
});

describe('pyqPageSize', () => {
  it('keeps pages at most 50 long and never leaves a short last page', () => {
    for (let total = 1; total <= 400; total++) {
      const size = pyqPageSize(total);
      const pages = Math.ceil(total / size);
      const last = total - (pages - 1) * size;
      expect(size).toBeLessThanOrEqual(50);
      expect(pages).toBe(Math.ceil(total / 50));
      if (pages > 1) expect(last).toBeGreaterThanOrEqual(size - pages);
    }
  });
});
