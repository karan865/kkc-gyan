import fs from 'node:fs';
import path from 'node:path';
import type { ExamConfig, FactGroup } from './types';
import { sscCglConfig } from './ssc-cgl';
import { jpscConfig } from './jpsc';

export type { ExamConfig, ExamPaper, ExamStage, ExamPageKey, FactGroup, PaperSection, SourceRef } from './types';

export const EXAMS: ExamConfig[] = [sscCglConfig, jpscConfig];

export function getExam(slug: string): ExamConfig | undefined {
  return EXAMS.find((e) => e.slug === slug);
}

export function liveExams(): ExamConfig[] {
  return EXAMS.filter((e) => e.status === 'live');
}

export function examsByBody(bodySlug: string): ExamConfig[] {
  return EXAMS.filter((e) => e.body.slug === bodySlug);
}

export interface ValidationResult {
  errors: string[];
  warnings: string[];
}

export function validateExamConfig(exam: ExamConfig): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const hPath = path.resolve(process.cwd(), 'public/data/hierarchy.json');
  const hierarchy = JSON.parse(fs.readFileSync(hPath, 'utf8')) as {
    papers?: { slug: string; examId: string }[];
    subjects: { slug: string; examId: string | { slug: string } }[];
    topics: { slug: string }[];
  };

  const paperSlugs = new Set((hierarchy.papers || []).map((p) => p.slug));
  const subjectSlugs = new Set(hierarchy.subjects.map((s) => s.slug));
  const topicSlugs = new Set(hierarchy.topics.map((t) => t.slug));

  const factGroups: [string, FactGroup | undefined][] = [
    ['pattern', exam.pattern],
    ['syllabus', exam.syllabus],
    ['eligibility', exam.eligibility],
    ['posts', exam.posts],
    ['salary', exam.salary],
    ['cutoffs', exam.cutoffs],
    ['cycle', exam.cycle],
    ['howToApply', exam.howToApply],
  ];

  for (const [name, fg] of factGroups) {
    if (fg?.verified && !fg.source?.label) {
      errors.push(`${exam.slug}: verified fact group "${name}" is missing source`);
    }
  }

  for (const stage of exam.pattern.stages) {
    for (const paper of stage.papers) {
      if (exam.hierarchyExamId && !paperSlugs.has(paper.slug)) {
        errors.push(`${exam.slug}: paper slug "${paper.slug}" not found in hierarchy.json`);
      }
      if (paper.sections && paper.sections.length > 0 && typeof paper.marks === 'number') {
        const sumMarks = paper.sections.reduce((acc, s) => acc + s.marks, 0);
        if (sumMarks !== paper.marks) {
          errors.push(`${exam.slug}/${paper.slug}: section marks (${sumMarks}) !== paper marks (${paper.marks})`);
        }
        for (const sec of paper.sections) {
          if (sec.subjectSlug && !subjectSlugs.has(sec.subjectSlug)) {
            errors.push(`${exam.slug}/${paper.slug}: subjectSlug "${sec.subjectSlug}" not found in hierarchy.json`);
          }
        }
      }
    }
  }

  for (const item of exam.syllabus.items) {
    if (item.subjectSlug && !subjectSlugs.has(item.subjectSlug)) {
      errors.push(`${exam.slug}: syllabus subjectSlug "${item.subjectSlug}" not found in hierarchy.json`);
    }
    for (const t of item.topics) {
      if (t.topicSlug && !topicSlugs.has(t.topicSlug)) {
        errors.push(`${exam.slug}: syllabus topicSlug "${t.topicSlug}" not found in hierarchy.json`);
      }
    }
  }

  return { errors, warnings };
}
