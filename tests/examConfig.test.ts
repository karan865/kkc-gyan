import { describe, expect, it } from 'vitest';
import { EXAMS, getExam, liveExams, validateExamConfig } from '../src/data/exams';

describe('ExamConfig', () => {
  it('validates all exam configs against hierarchy.json', () => {
    for (const exam of EXAMS) {
      const res = validateExamConfig(exam);
      expect(res.errors, `Errors for ${exam.slug}: ${res.errors.join(', ')}`).toEqual([]);
    }
  });

  it('exposes getExam and liveExams helpers', () => {
    expect(getExam('ssc-cgl')?.name).toBe('SSC CGL');
    expect(getExam('jpsc')?.name).toBe('JPSC');
    expect(liveExams().length).toBeGreaterThanOrEqual(2);
  });
});
