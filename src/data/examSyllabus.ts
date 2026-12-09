import {
  JPSC_SYLLABUS_BUNDLE,
  getJpscSubjectSyllabus,
  getJpscTopicSyllabus,
} from './jpscSyllabus';
import {
  SSC_CGL_SYLLABUS_BUNDLE,
  getSscCglSubjectSyllabus,
  getSscCglTopicSyllabus,
} from './sscCglSyllabus';
import type {
  ExamSubjectSyllabusLookup,
  ExamSyllabusBundle,
  ExamTopicSyllabusLookup,
} from './syllabusTypes';

export const EXAM_SYLLABUS_BUNDLES: Record<string, ExamSyllabusBundle> = {
  jpsc: JPSC_SYLLABUS_BUNDLE,
  'ssc-cgl': SSC_CGL_SYLLABUS_BUNDLE,
};

export function getExamSyllabusBundle(examSlug?: string | null): ExamSyllabusBundle | null {
  if (!examSlug) return null;
  return EXAM_SYLLABUS_BUNDLES[examSlug] ?? null;
}

export function getExamSubjectSyllabus(
  examSlug: string | null | undefined,
  subjectSlug: string,
): ExamSubjectSyllabusLookup | null {
  const tryJpsc = () => {
    const res = getJpscSubjectSyllabus(subjectSlug);
    return res ? { bundle: JPSC_SYLLABUS_BUNDLE, ...res } : null;
  };
  const trySsc = () => {
    const res = getSscCglSubjectSyllabus(subjectSlug);
    return res ? { bundle: SSC_CGL_SYLLABUS_BUNDLE, ...res } : null;
  };

  if (examSlug === 'jpsc') return tryJpsc();
  if (examSlug === 'ssc-cgl') return trySsc();
  return tryJpsc() ?? trySsc();
}

export function getExamTopicSyllabus(
  examSlug: string | null | undefined,
  topicSlug: string,
): ExamTopicSyllabusLookup | null {
  const tryJpsc = () => {
    const res = getJpscTopicSyllabus(topicSlug);
    return res ? { bundle: JPSC_SYLLABUS_BUNDLE, ...res } : null;
  };
  const trySsc = () => getSscCglTopicSyllabus(topicSlug);

  if (examSlug === 'jpsc') return tryJpsc();
  if (examSlug === 'ssc-cgl') return trySsc();
  return tryJpsc() ?? trySsc();
}
