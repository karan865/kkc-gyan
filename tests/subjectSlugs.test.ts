import { describe, it, expect } from 'vitest';
import { SUBJECT_SLUGS_BY_EXAM } from '../src/data/exams/subjectSlugs';
import { getQuestions } from '../src/site/lib/bank';

describe('subjectSlugs mapping', () => {
  it('every mapped subjectId exists in the question bank', () => {
    for (const [examSlug, entries] of Object.entries(SUBJECT_SLUGS_BY_EXAM)) {
      const qs = getQuestions({ exam: examSlug });
      const availableSubjects = new Set(qs.map((q) => q.subjectId));
      for (const entry of entries) {
        expect(availableSubjects.has(entry.subjectId)).toBe(true);
      }
    }
  });
});
