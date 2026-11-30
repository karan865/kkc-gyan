import type { Subject } from '../mobile/types/subject';
import type { Topic } from '../mobile/types/topic';
import { loadHierarchy } from './data';
import { ApiError } from './errors';

/**
 * Port of subjectController.getSubjects (04 §2).
 */
export async function getSubjects(
  examSlug?: string,
  stageSlug?: string,
  paperSlug?: string
): Promise<Subject[]> {
  const hierarchy = await loadHierarchy();
  const targetExamSlug = examSlug && examSlug.trim() !== '' ? examSlug.trim().toLowerCase() : 'ssc-cgl';

  const examExists = hierarchy.exams.some((e) => e.slug === targetExamSlug);
  if (!examExists) {
    return [];
  }

  let list = hierarchy.subjects.filter((s) => {
    const exSlug = typeof s.examId === 'string' ? s.examId : s.examId?.slug;
    return s.isActive && exSlug === targetExamSlug;
  });

  if (stageSlug && stageSlug !== 'all') {
    const cleanStage = stageSlug.trim().toLowerCase();
    const stageExists = hierarchy.stages.some(
      (st) => st.examId === targetExamSlug && st.slug === cleanStage
    );
    if (stageExists) {
      list = list.filter((s) => {
        const stSlug = typeof s.stageId === 'string' ? s.stageId : s.stageId?.slug;
        return stSlug === cleanStage;
      });
    }
  }

  if (paperSlug && paperSlug !== 'all') {
    const cleanPaper = paperSlug.trim().toLowerCase();
    const paperExists = hierarchy.papers.some(
      (p) => p.examId === targetExamSlug && p.slug === cleanPaper
    );
    if (paperExists) {
      list = list.filter((s) => {
        const pSlug = typeof s.paperId === 'string' ? s.paperId : s.paperId?.slug;
        return pSlug === cleanPaper;
      });
    }
  }

  list.sort((a, b) => {
    const stageA = typeof a.stageId === 'object' ? (a.stageId?.order ?? 0) : 0;
    const stageB = typeof b.stageId === 'object' ? (b.stageId?.order ?? 0) : 0;
    if (stageA !== stageB) return stageA - stageB;

    const paperA = typeof a.paperId === 'object' ? (a.paperId?.order ?? 0) : 0;
    const paperB = typeof b.paperId === 'object' ? (b.paperId?.order ?? 0) : 0;
    if (paperA !== paperB) return paperA - paperB;

    return (a.order ?? 0) - (b.order ?? 0);
  });

  return list;
}

/**
 * Port of topicController.getTopicsBySubject (04 §2).
 */
export async function getTopics(subjectId: string, _examSlug?: string): Promise<Topic[]> {
  const hierarchy = await loadHierarchy();
  const cleanId = subjectId.trim().toLowerCase();
  const subject = hierarchy.subjects.find(
    (s) => s.isActive && (s._id === subjectId || s.slug === cleanId)
  );

  if (!subject) {
    throw new ApiError('Subject not found or is inactive', 404);
  }

  return hierarchy.topics
    .filter((t) => t.isActive && t.subjectId === subject.slug)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}
