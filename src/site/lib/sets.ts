import { EXAMS } from '../../data/exams';
import { getPyqYears, getQuestions, getSample } from './bank';
import { buildSamplePaper, samplePaperSetId } from './samplePaper';

export interface QuestionSet {
  id: string;
  title: string;
  exam: string;
  kind: 'sample' | 'pyq' | 'daily' | 'paper';
  questionIds: string[];
  subjectHints: string[];
}

let cachedSets: QuestionSet[] | null = null;

export function getAllQuestionSets(): QuestionSet[] {
  if (cachedSets) return cachedSets;
  const sets: QuestionSet[] = [];

  for (const exam of EXAMS) {
    if (!exam.hierarchyExamId) continue;

    // 1. Sample sets per syllabus subject
    const seenSubjects = new Set<string>();
    for (const item of exam.syllabus.items) {
      if (!item.subjectSlug || seenSubjects.has(item.subjectSlug)) continue;
      seenSubjects.add(item.subjectSlug);
      const sample = getSample(
        { exam: exam.hierarchyExamId, subject: item.subjectSlug },
        10,
        `sample-${exam.slug}-${item.subjectSlug}`,
      );
      if (sample.length > 0) {
        sets.push({
          id: `sample-${exam.slug}-${item.subjectSlug}`,
          title: `${exam.name} ${item.subject} — ${sample.length} sample questions`,
          exam: exam.slug,
          kind: 'sample',
          questionIds: sample.map((q) => q._id),
          subjectHints: [item.subjectSlug],
        });
      }
    }

    // 2. PYQ sets per year & subject (chunks of 25)
    for (const yr of getPyqYears(exam.hierarchyExamId)) {
      for (const subjectSlug of Object.keys(yr.bySubject)) {
        const qs = getQuestions({
          exam: exam.hierarchyExamId,
          year: yr.year,
          subject: subjectSlug,
          pyqOnly: true,
        });
        for (let i = 0; i < qs.length; i += 25) {
          const chunk = qs.slice(i, i + 25);
          const chunkNum = Math.floor(i / 25) + 1;
          sets.push({
            id: `pyq-${exam.slug}-${yr.year}-${subjectSlug}-${chunkNum}`,
            title: `${exam.name} ${yr.year} ${subjectSlug} PYQs (Set ${chunkNum})`,
            exam: exam.slug,
            kind: 'pyq',
            questionIds: chunk.map((q) => q._id),
            subjectHints: [subjectSlug],
          });
        }
      }
    }

    // 3. Sample paper sets per mock paper (full-mock blueprint quotas)
    for (const stage of exam.pattern.stages) {
      for (const paper of stage.papers) {
        if (!paper.mockBlueprint) continue;
        const sample = buildSamplePaper(exam.slug, paper.slug);
        if (sample.totalQuestions === 0) continue;
        sets.push({
          id: samplePaperSetId(exam.slug, paper.slug),
          title: `${exam.name} ${paper.name} — Sample Paper`,
          exam: exam.slug,
          kind: 'paper',
          questionIds: sample.sections.flatMap((s) => s.questions.map((q) => q._id)),
          subjectHints: sample.sections.map((s) => s.subjectSlug),
        });
      }
    }
  }

  cachedSets = sets;
  return cachedSets;
}

export function getQuestionSet(id: string): QuestionSet | undefined {
  return getAllQuestionSets().find((s) => s.id === id);
}
