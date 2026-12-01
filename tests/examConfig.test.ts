import { describe, expect, it } from 'vitest';
import { EXAMS, getExam, liveExams, validateExamConfig } from '../src/data/exams';

const RESERVED_SLUGS = new Set([
  'app', 'exams', 'about', 'contact', 'tools', 'questions', 'mock-test',
  'daily-quiz', 'hi', 'data', 'ssc', 'jharkhand-gk', 'current-affairs',
  'mobile-app', 'privacy-policy', 'terms', 'disclaimer', 'embed',
  'embed-quiz', 'live-mock', 'q',
]);

describe('ExamConfig', () => {
  it('validates all exam configs against hierarchy.json', () => {
    for (const exam of EXAMS) {
      const res = validateExamConfig(exam);
      expect(res.errors, `Errors for ${exam.slug}: ${res.errors.join(', ')}`).toEqual([]);
    }
  });

  it('has unique non-reserved exam slugs', () => {
    const seen = new Set<string>();
    for (const exam of EXAMS) {
      expect(RESERVED_SLUGS.has(exam.slug), `Reserved slug: ${exam.slug}`).toBe(false);
      expect(seen.has(exam.slug), `Duplicate slug: ${exam.slug}`).toBe(false);
      seen.add(exam.slug);
    }
  });

  it('exposes getExam and liveExams helpers', () => {
    expect(getExam('ssc-cgl')?.name).toBe('SSC CGL');
    expect(getExam('jpsc')?.name).toBe('JPSC');
    expect(liveExams().length).toBeGreaterThanOrEqual(2);
  });
});
