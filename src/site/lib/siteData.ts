/**
 * Build-time data for static (Astro frontmatter) pages: reads public/data/hierarchy.json
 * and manifest.json once, so marketing and exam pages show real slugs and counts.
 * Never import this from a React island — it uses node:fs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { routes } from './routes';
import { SUBJECT_METAS, getDefaultMeta, type SubjectMeta } from './subjectMeta';

interface RawRef {
  _id: string;
  slug?: string;
  name?: string;
  order?: number;
}
interface RawSubject {
  slug: string;
  name: string;
  order: number;
  isActive: boolean;
  examId: RawRef;
  stageId: RawRef;
  paperId: RawRef;
  totalQuestions?: number;
}
interface RawTopic {
  slug: string;
  subjectId: string;
  totalQuestions?: number;
}
interface RawHierarchy {
  exams: { slug: string; name: string; icon?: string; order: number }[];
  stages: { slug: string; examId: string; name: string; order: number }[];
  papers: {
    slug: string;
    examId: string;
    stageId: string;
    name: string;
    order: number;
    durationMinutes?: number;
    totalQuestions?: number;
    totalMarks?: number;
  }[];
  subjects: RawSubject[];
  topics: RawTopic[];
}

export interface SyllabusSubject {
  slug: string;
  name: string;
  questions: number;
  topics: number;
  meta: SubjectMeta;
  href: string;
}
export interface SyllabusPaper {
  slug: string;
  name: string;
  questions: number;
  subjects: SyllabusSubject[];
}
export interface SyllabusStage {
  slug: string;
  name: string;
  order: number;
  questions: number;
  subjectCount: number;
  papers: SyllabusPaper[];
}

let cache: RawHierarchy | null = null;
function hierarchy(): RawHierarchy {
  if (!cache) {
    const file = path.resolve('./public/data/hierarchy.json');
    cache = JSON.parse(fs.readFileSync(file, 'utf8')) as RawHierarchy;
  }
  return cache;
}

export function getTotalQuestions(): number {
  try {
    const m = JSON.parse(fs.readFileSync(path.resolve('./public/data/manifest.json'), 'utf8'));
    // Clones (re-tagged copies and repeated source items) are not separate questions.
    if (typeof m.uniqueQuestions === 'number') return m.uniqueQuestions;
    if (typeof m.totalQuestions === 'number') return m.totalQuestions;
  } catch {
    // fall through
  }
  return hierarchy().subjects.reduce((n, s) => n + (s.totalQuestions ?? 0), 0);
}

function topicCount(subjectSlug: string): number {
  return hierarchy().topics.filter((t) => t.subjectId === subjectSlug && (t.totalQuestions ?? 0) > 0).length;
}

export function getExamSyllabus(examSlug: string): SyllabusStage[] {
  const h = hierarchy();
  const examName = h.exams.find((e) => e.slug === examSlug)?.name ?? 'Exam';
  const subjects = h.subjects.filter((s) => s.isActive && s.examId?._id === examSlug);

  return h.stages
    .filter((st) => st.examId === examSlug)
    .sort((a, b) => a.order - b.order)
    .map((st) => {
      const papers = h.papers
        .filter((p) => p.examId === examSlug && p.stageId === st.slug)
        .sort((a, b) => a.order - b.order)
        .map((p) => {
          const subs = subjects
            .filter((s) => s.stageId?._id === st.slug && s.paperId?._id === p.slug)
            .sort((a, b) => a.order - b.order)
            .map<SyllabusSubject>((s) => ({
              slug: s.slug,
              name: s.name,
              questions: s.totalQuestions ?? 0,
              topics: topicCount(s.slug),
              meta: SUBJECT_METAS[s.slug] ?? getDefaultMeta(examName),
              href: routes.app.topics({ examSlug, subjectId: s.slug, subjectName: s.name }),
            }));
          return {
            slug: p.slug,
            name: p.name,
            questions: subs.reduce((n, s) => n + s.questions, 0),
            subjects: subs,
          };
        })
        .filter((p) => p.subjects.length > 0);
      const all = papers.flatMap((p) => p.subjects);
      return {
        slug: st.slug,
        name: st.name,
        order: st.order,
        questions: all.reduce((n, s) => n + s.questions, 0),
        subjectCount: all.length,
        papers,
      };
    })
    .filter((st) => st.papers.length > 0);
}

/** Subjects of the first stage that have questions (home "Practise by subject"). */
export function getPracticeSubjects(examSlug: string, limit = 8): SyllabusSubject[] {
  const first = getExamSyllabus(examSlug).find((st) => st.questions > 0);
  if (!first) return [];
  return first.papers
    .flatMap((p) => p.subjects)
    .filter((s) => s.questions > 0)
    .slice(0, limit);
}

export function getExamQuestionTotal(examSlug: string): number {
  return getExamSyllabus(examSlug).reduce((n, st) => n + st.questions, 0);
}

export function getModuleCount(): number {
  return hierarchy().subjects.filter((s) => s.isActive).length;
}
