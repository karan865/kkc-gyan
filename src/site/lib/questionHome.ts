import fs from 'node:fs';
import path from 'node:path';
import { THRESHOLDS } from '../seo/indexing';
import { phaseAllows } from '../seo/launchPhase';
import { publicTopics } from '../../data/topics';
import { urlSlugForSubjectId } from '../../data/exams/subjectSlugs';
import { getQuestions, getTopicQuestions, isExplained, isPyq, type BankQuestion } from './bank';
import { routes } from './routes';
import { Q_BATCH, Q_BATCH_SIZE, selectQuestionPages } from './questionPages';

export interface QuestionHome {
  href: string;
  kind: 'pyq' | 'topic' | 'q-page';
  indexable: boolean;
}

/** PYQ year-subject pages hold at most 50 questions, split evenly so the last page is never a short leftover. */
export function pyqPageSize(total: number): number {
  return Math.ceil(total / Math.max(1, Math.ceil(total / 50)));
}

let noteSlugs: Set<string> | null = null;
let selectedQPages: ReturnType<typeof selectQuestionPages> | null = null;

function topicNotes(): Set<string> {
  if (noteSlugs) return noteSlugs;
  const dir = path.resolve(process.cwd(), 'src/content/topics');
  noteSlugs = new Set(
    fs.existsSync(dir)
      ? fs.readdirSync(dir).filter((file) => file.endsWith('.md')).map((file) => file.slice(0, -3))
      : [],
  );
  return noteSlugs;
}

function resolvedQuestion(question: BankQuestion): BankQuestion {
  if (!question.cloneOf) return question;
  return getQuestions({ dedupeClones: false }).find((candidate) => candidate._id === question.cloneOf) ?? question;
}

function pyqHome(question: BankQuestion): QuestionHome | null {
  if (!isPyq(question) || !question.year) return null;
  const subjectSlug = urlSlugForSubjectId(question.examId, question.subjectId);
  if (!subjectSlug) return null;
  const set = getQuestions({
    exam: question.examId,
    subject: question.subjectId,
    year: question.year,
    pyqOnly: true,
  });
  const index = set.findIndex((item) => item._id === question._id);
  if (set.length < THRESHOLDS.pyqYearSubjectMin || index < 0) return null;
  const page = Math.floor(index / pyqPageSize(set.length)) + 1;
  return {
    href: routes.pyqYearSubject(question.examId, question.year, subjectSlug, page),
    kind: 'pyq',
    indexable: true,
  };
}

function topicHome(question: BankQuestion): QuestionHome | null {
  const topic = publicTopics().find((candidate) => candidate.sources.includes(question.topicId));
  if (!topic || !topicNotes().has(topic.slug)) return null;
  const topicQuestions = getTopicQuestions(topic.sources);
  if (
    topicQuestions.length < THRESHOLDS.topicMinQuestions
    || topicQuestions.filter(isExplained).length < THRESHOLDS.topicMinExplained
  ) return null;
  return { href: routes.questionTopic(topic.slug), kind: 'topic', indexable: true };
}

function qPageHome(question: BankQuestion): QuestionHome | null {
  selectedQPages ??= selectQuestionPages(Q_BATCH * Q_BATCH_SIZE);
  const page = selectedQPages.find((entry) => entry.question._id === question._id);
  return page ? { href: routes.questionDetail(page.slug), kind: 'q-page', indexable: phaseAllows('q-page') } : null;
}

/** Returns the sole indexable page that should carry a question's full explanation. */
export function primaryQuestionHome(input: BankQuestion): QuestionHome | null {
  const question = resolvedQuestion(input);
  return pyqHome(question) ?? topicHome(question) ?? qPageHome(question);
}

export function questionHasPrimaryExplanation(question: BankQuestion, pathname: string): boolean {
  const home = primaryQuestionHome(question);
  if (!home?.indexable) return false;
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return normalized === home.href;
}
