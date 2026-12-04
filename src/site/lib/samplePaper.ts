/**
 * Build-time sample-paper generator (S13).
 * Uses the full-mock blueprint quotas (SSC: 25 per section; JPSC Paper 1/2 per
 * blueprint) and a deterministic seed so the paper is stable across builds.
 * Build-time only: imports node:fs — never import from a React island.
 */
import fs from 'node:fs';
import path from 'node:path';
import { resolveMockBlueprint } from '../../engine/mockBlueprints';
import { sliceFixedSetQuestions } from '../../engine/mockSets';
import type { HierarchyData } from '../../engine/types';
import type { ExamConfig, ExamPaper } from '../../data/exams/types';
import { getQuestions, getSample, type BankQuestion } from './bank';

/** Bump this (e.g. 'v2') to refresh the sample paper content; the URL stays the same. */
export const SAMPLE_PAPER_SEED_VERSION = 'v1';

export interface SamplePaperSection {
  name: string;
  subjectSlug: string;
  questions: BankQuestion[];
}

export interface SamplePaper {
  examSlug: string;
  paperSlug: string;
  paperName: string;
  seed: string;
  sections: SamplePaperSection[];
  totalQuestions: number;
  setNumber?: number;
  sectionSlug?: string;
}

let cache: HierarchyData | null = null;

export function loadHierarchyData(): HierarchyData {
  if (cache) return cache;
  const file = path.resolve(process.cwd(), 'public/data/hierarchy.json');
  cache = JSON.parse(fs.readFileSync(file, 'utf8')) as HierarchyData;
  return cache;
}

export function samplePaperSetId(examSlug: string, paperSlug: string): string {
  return `paper-${examSlug}-${paperSlug}-sample`;
}

/** All papers of an exam that have a full mock blueprint (e.g. SSC Tier 1, JPSC Paper 1 & 2). */
export function examMockPapers(exam: ExamConfig): ExamPaper[] {
  return exam.pattern.stages
    .flatMap((s) => s.papers)
    .filter((p) => Boolean(p.mockBlueprint));
}

/** The primary mock paper slug used at /<exam>/mock-test/sample-paper/. */
export function primaryMockPaperSlug(exam: ExamConfig): string {
  return examMockPapers(exam)[0]?.slug ?? 'tier-1';
}

export function buildSamplePaper(
  examSlug: string,
  paperSlug: string,
  seedVersion: string = SAMPLE_PAPER_SEED_VERSION,
  options?: { set?: number; section?: string },
): SamplePaper {
  const hierarchy = loadHierarchyData();
  const blueprint = resolveMockBlueprint(hierarchy, {
    examId: examSlug,
    paperId: paperSlug,
    ...(options?.section ? { section: options.section } : {}),
  });
  const setNumber = options?.set;
  const seed = setNumber !== undefined
    ? `set-${examSlug}-${paperSlug}${options?.section ? `-${options.section}` : ''}-${setNumber}`
    : `paper-${examSlug}-${paperSlug}-${seedVersion}`;

  const sections: SamplePaperSection[] = blueprint.sections.map((sec) => {
    if (setNumber !== undefined) {
      const pool = getQuestions({ exam: examSlug, subject: sec.subjectSlug, dedupeClones: false });
      const { picked } = sliceFixedSetQuestions(
        pool,
        blueprint.examSlug,
        blueprint.paperSlug,
        sec.subjectSlug,
        setNumber,
        sec.quota,
      );
      return { name: sec.name, subjectSlug: sec.subjectSlug, questions: picked };
    }
    const questions = getSample(
      { exam: examSlug, subject: sec.subjectSlug, explainedOnly: true },
      sec.quota,
      `${seed}-${sec.subjectSlug}`,
    );
    return { name: sec.name, subjectSlug: sec.subjectSlug, questions };
  });

  const totalQuestions = sections.reduce((n, s) => n + s.questions.length, 0);

  return {
    examSlug,
    paperSlug,
    paperName: blueprint.examTitle,
    seed,
    sections,
    totalQuestions,
    ...(setNumber !== undefined ? { setNumber } : {}),
    ...(options?.section ? { sectionSlug: options.section } : {}),
  };
}