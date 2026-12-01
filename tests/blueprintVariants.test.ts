import { describe, it, expect } from 'vitest';
import { resolveMockBlueprint } from '../src/engine/mockBlueprints';
import {
  toSectionalBlueprint,
  toDemoBlueprint,
  isDemoSession,
  isSectionalSession,
  isFullMockSession,
} from '../src/engine/blueprintVariants';
import type { HierarchyData } from '../src/engine/types';

const mockHierarchy: HierarchyData = {
  version: '1',
  exams: [],
  stages: [],
  papers: [{ _id: 'tier-1', slug: 'tier-1', name: 'Tier 1', durationMinutes: 60 } as any],
  subjects: [
    { _id: 's1', slug: 'quantitative-aptitude', name: 'Quantitative Aptitude' } as any,
    { _id: 's2', slug: 'reasoning', name: 'General Intelligence & Reasoning' } as any,
    { _id: 's3', slug: 'english', name: 'English Comprehension' } as any,
    { _id: 's4', slug: 'general-awareness', name: 'General Awareness' } as any,
  ],
  topics: [],
};

describe('blueprintVariants', () => {
  it('keeps base resolveMockBlueprint untouched when section and demo are absent', () => {
    const base = resolveMockBlueprint(mockHierarchy, { examId: 'ssc-cgl', paperId: 'tier-1' });
    expect(base.testType).toBe('TIER_1');
    expect(base.sections.length).toBe(4);
    expect(base.totalDurationMinutes).toBe(60);
  });

  it('builds a sectional blueprint with 25 questions and 15 min for SSC', () => {
    const base = resolveMockBlueprint(mockHierarchy, { examId: 'ssc-cgl', paperId: 'tier-1' });
    const sec = toSectionalBlueprint(base, 'reasoning');
    expect(sec.testType).toBe('SECTIONAL');
    expect(sec.sections.length).toBe(1);
    expect(sec.sections[0].quota).toBe(25);
    expect(sec.totalDurationMinutes).toBe(15);
    expect(sec.examTitle).toContain('Sectional Test');
  });

  it('throws a clear error for unknown section', () => {
    const base = resolveMockBlueprint(mockHierarchy, { examId: 'ssc-cgl', paperId: 'tier-1' });
    expect(() => toSectionalBlueprint(base, 'unknown-subject')).toThrow(/Unknown section/);
  });

  it('builds a 12-question CBT demo blueprint', () => {
    const base = resolveMockBlueprint(mockHierarchy, { examId: 'ssc-cgl', paperId: 'tier-1' });
    const demo = toDemoBlueprint(base);
    expect(demo.testType).toBe('DEMO');
    expect(demo.examTitle).toBe('CBT Exam Demo');
    expect(demo.sections.every((s) => s.quota === 3 && s.durationMinutes === 3)).toBe(true);
    expect(demo.totalDurationMinutes).toBe(12);
  });

  it('filters demo and sectional sessions cleanly', () => {
    expect(isDemoSession({ testType: 'DEMO' })).toBe(true);
    expect(isFullMockSession({ testType: 'DEMO' })).toBe(false);
    expect(isSectionalSession({ testType: 'SECTIONAL' })).toBe(true);
    expect(isFullMockSession({ testType: 'SECTIONAL' })).toBe(false);
    expect(isFullMockSession({ testType: 'TIER_1' })).toBe(true);
  });
});
