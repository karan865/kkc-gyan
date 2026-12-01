import type { MockBlueprint } from './mockBlueprints';

export function toSectionalBlueprint(base: MockBlueprint, subjectSlug: string): MockBlueprint {
  const match = base.sections.find((s) => s.subjectSlug === subjectSlug);
  if (!match) {
    throw new Error(`Unknown section "${subjectSlug}" for ${base.examSlug} (${base.paperSlug})`);
  }

  const isSsc = base.examSlug === 'ssc-cgl';
  const quota = 25;
  const durationMinutes = isSsc ? match.durationMinutes : 30;

  return {
    ...base,
    testType: 'SECTIONAL',
    examTitle: `${base.examSlug === 'ssc-cgl' ? 'SSC CGL' : 'JPSC'} ${match.name} — Sectional Test`,
    isContinuous: true,
    totalDurationMinutes: durationMinutes,
    strictQuotas: isSsc,
    sections: [
      {
        ...match,
        sectionIndex: 0,
        quota,
        durationMinutes,
      },
    ],
  };
}

export function toDemoBlueprint(base: MockBlueprint): MockBlueprint {
  const sections = base.sections.map((s, idx) => ({
    ...s,
    sectionIndex: idx,
    quota: 3,
    durationMinutes: 3,
  }));

  return {
    ...base,
    testType: 'DEMO',
    examTitle: 'CBT Exam Demo',
    isContinuous: false,
    totalDurationMinutes: sections.length * 3,
    strictQuotas: true,
    sections,
  };
}

export function isDemoSession(s: { testType?: string }): boolean {
  return s.testType === 'DEMO';
}

export function isSectionalSession(s: { testType?: string }): boolean {
  return s.testType === 'SECTIONAL';
}

export function isFullMockSession(s: { testType?: string }): boolean {
  return !isDemoSession(s) && !isSectionalSession(s);
}
