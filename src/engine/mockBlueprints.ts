import type { HierarchyData } from './types';
import { toDemoBlueprint, toSectionalBlueprint } from './blueprintVariants';

export interface BlueprintSectionSpec {
  sectionIndex: number;
  subjectSlug: string;
  name: string;
  quota: number;
  durationMinutes: number;
}

export interface MockBlueprint {
  key: 'ssc-tier-1' | 'jpsc-paper-1' | 'jpsc-paper-2';
  testType: string;
  examSlug: 'ssc-cgl' | 'jpsc';
  paperSlug: 'tier-1' | 'paper-1' | 'paper-2';
  examTitle: string;
  isContinuous: boolean;
  totalDurationMinutes: number;
  strictQuotas: boolean;
  scoringConfig: {
    correctMarks: number;
    wrongMarks: number;
    unansweredMarks: number;
  };
  sections: BlueprintSectionSpec[];
}

export function resolveMockBlueprint(
  hierarchy: HierarchyData,
  params?: { testType?: string; examId?: string; paperId?: string; section?: string; demo?: boolean }
): MockBlueprint {
  const base = resolveBaseMockBlueprint(hierarchy, params);
  if (params?.demo) return toDemoBlueprint(base);
  if (params?.section) return toSectionalBlueprint(base, params.section);
  return base;
}

function resolveBaseMockBlueprint(
  hierarchy: HierarchyData,
  params?: { testType?: string; examId?: string; paperId?: string }
): MockBlueprint {
  const paperParam = (params?.paperId || '').toLowerCase();
  const examParam = (params?.examId || '').toLowerCase();

  let key: MockBlueprint['key'] = 'ssc-tier-1';
  if (paperParam === 'paper-1' || paperParam === 'gs-1') key = 'jpsc-paper-1';
  else if (paperParam === 'paper-2' || paperParam === 'gs-2') key = 'jpsc-paper-2';
  else if (paperParam === 'tier-1') key = 'ssc-tier-1';
  else if (examParam === 'jpsc') key = 'jpsc-paper-1';

  const subjectsBySlug = new Map(hierarchy.subjects.map((s) => [s.slug, s]));
  const papersBySlug = new Map(hierarchy.papers.map((p) => [p.slug, p]));

  if (key === 'ssc-tier-1') {
    const paper = papersBySlug.get('tier-1');
    return {
      key,
      testType: params?.testType || 'TIER_1',
      examSlug: 'ssc-cgl',
      paperSlug: 'tier-1',
      examTitle: 'SSC CGL Tier-1 Mock Test',
      isContinuous: false,
      totalDurationMinutes: paper?.durationMinutes || 60,
      strictQuotas: true,
      scoringConfig: {
        correctMarks: paper?.scoring?.correctMarks ?? 2,
        wrongMarks: Math.abs(paper?.scoring?.wrongMarks ?? 0.5),
        unansweredMarks: paper?.scoring?.unansweredMarks ?? 0,
      },
      sections: [
        { sectionIndex: 0, subjectSlug: 'reasoning', name: 'General Intelligence & Reasoning', quota: 25, durationMinutes: 15 },
        { sectionIndex: 1, subjectSlug: 'general-awareness', name: 'General Awareness', quota: 25, durationMinutes: 15 },
        { sectionIndex: 2, subjectSlug: 'quantitative-aptitude', name: 'Quantitative Aptitude', quota: 25, durationMinutes: 15 },
        { sectionIndex: 3, subjectSlug: 'english', name: 'English Comprehension', quota: 25, durationMinutes: 15 },
      ],
    };
  }

  if (key === 'jpsc-paper-1') {
    const paper = papersBySlug.get('paper-1') || papersBySlug.get('gs-1');
    const duration = paper?.durationMinutes || 120;
    const gs1Quotas: Array<[string, number]> = [
      ['prelims-gs1-history', 15],
      ['prelims-gs1-geography', 10],
      ['prelims-gs1-polity', 10],
      ['prelims-gs1-economy', 10],
      ['prelims-gs1-science', 15],
      ['prelims-gs1-jharkhand', 10],
      ['prelims-gs1-current', 15],
      ['prelims-gs1-misc', 15],
    ];
    return {
      key,
      testType: params?.testType || 'JPSC_PRELIMS_P1',
      examSlug: 'jpsc',
      paperSlug: 'paper-1',
      examTitle: 'JPSC Prelims Paper-I (GS-I)',
      isContinuous: true,
      totalDurationMinutes: duration,
      strictQuotas: true,
      scoringConfig: {
        correctMarks: paper?.scoring?.correctMarks ?? 2,
        wrongMarks: Math.abs(paper?.scoring?.wrongMarks ?? 0),
        unansweredMarks: paper?.scoring?.unansweredMarks ?? 0,
      },
      sections: gs1Quotas.map(([slug, quota], idx) => ({
        sectionIndex: idx,
        subjectSlug: slug,
        name: subjectsBySlug.get(slug)?.name || slug,
        quota,
        durationMinutes: duration,
      })),
    };
  }

  // jpsc-paper-2: 16 prelims-gs2-* subjects with redistribution
  const paper = papersBySlug.get('paper-2') || papersBySlug.get('gs-2');
  const duration = paper?.durationMinutes || 120;
  const gs2Subjects = hierarchy.subjects
    .filter((s) => {
      const pSlug = typeof s.paperId === 'object' ? s.paperId?.slug : s.paperId;
      return s.isActive && pSlug === 'gs-2';
    })
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return {
    key: 'jpsc-paper-2',
    testType: params?.testType || 'JPSC_PRELIMS_P2',
    examSlug: 'jpsc',
    paperSlug: 'paper-2',
    examTitle: 'JPSC Prelims Paper-II (Jharkhand Specific)',
    isContinuous: true,
    totalDurationMinutes: duration,
    strictQuotas: false,
    scoringConfig: {
      correctMarks: paper?.scoring?.correctMarks ?? 2,
      wrongMarks: Math.abs(paper?.scoring?.wrongMarks ?? 0),
      unansweredMarks: paper?.scoring?.unansweredMarks ?? 0,
    },
    sections: gs2Subjects.map((s, idx) => ({
      sectionIndex: idx,
      subjectSlug: s.slug,
      name: s.name,
      quota: s.questionCount || 0,
      durationMinutes: duration,
    })),
  };
}
