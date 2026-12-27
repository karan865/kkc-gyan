import type {
  PracticeStartResponse,
  Question,
  StartPracticeParams,
} from '../mobile/types/question';
import { getSubjectBySlug, getTopicBySlug, loadHierarchy, loadQuestionsForExam, loadSubjectQuestions } from './data';
import { todayKey } from './dates';
import { ApiError } from './errors';
import { keepPassagesTogether, toUnits } from './passages';
import { sample, shuffle } from './random';
import { getAttempts, getPlans, getSelectedExamPref } from './storage';
import { buildPracticeSetsFromPool } from './practiceSets';
import type { WebQuestion } from './types';

function sanitizeQuestion(q: WebQuestion): Question {
  return {
    _id: q._id,
    subjectId: q.subjectId,
    topicId: q.topicId,
    ...(q.passageId ? { passageId: q.passageId } : {}),
    ...(q.passageText ? { passageText: q.passageText } : {}),
    questionText: q.questionText,
    ...(q.questionText_hi ? { questionText_hi: q.questionText_hi } : {}),
    optionA: q.optionA,
    optionB: q.optionB,
    optionC: q.optionC,
    optionD: q.optionD,
    ...(q.optionA_hi ? { optionA_hi: q.optionA_hi } : {}),
    ...(q.optionB_hi ? { optionB_hi: q.optionB_hi } : {}),
    ...(q.optionC_hi ? { optionC_hi: q.optionC_hi } : {}),
    ...(q.optionD_hi ? { optionD_hi: q.optionD_hi } : {}),
    difficulty: q.difficulty,
    ...(q.pyqExam ? { pyqExam: q.pyqExam } : {}),
    ...(q.pyqPaper ? { pyqPaper: q.pyqPaper } : {}),
    ...(q.pyqYear ? { pyqYear: q.pyqYear } : {}),
    ...(q.pyqVerified ? { pyqVerified: true } : {}),
    ...(q.setNumber ? { setNumber: q.setNumber } : {}),
    ...(q.setTitle ? { setTitle: q.setTitle } : {}),
    ...(q.chapter ? { chapter: q.chapter } : {}),
    ...(q.subtopic ? { subtopic: q.subtopic } : {}),
  };
}

export async function selectPracticeQuestions(
  params: StartPracticeParams
): Promise<PracticeStartResponse> {
  const { subjectId, topicId, difficulty = 'Medium', count = 25, setNumber, examId } = params;

  if (!['Easy', 'Medium', 'Hard'].includes(difficulty)) {
    throw new ApiError('Difficulty must be Easy, Medium, or Hard', 400);
  }

  await loadHierarchy();

  const isWholeExamMiniMock = subjectId === 'mini-mock' || (topicId === 'mixed' && !subjectId);
  const isSubjectMix = topicId === 'mixed' && Boolean(subjectId) && subjectId !== 'mini-mock';
  const isMiniMock = isWholeExamMiniMock || isSubjectMix;
  let resolvedExamId = examId?.trim().toLowerCase();

  if (isWholeExamMiniMock && !resolvedExamId) {
    const plans = await getPlans();
    const today = todayKey();
    const todayPlans = Object.values(plans)
      .filter((p) => p.dateKey === today)
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
    if (todayPlans[0]?.examSlug) {
      resolvedExamId = todayPlans[0].examSlug;
    } else {
      resolvedExamId = getSelectedExamPref() || 'ssc-cgl';
    }
  }

  let pool: WebQuestion[] = [];
  if (isSubjectMix) {
    const subject = getSubjectBySlug(subjectId);
    if (!subject || !subject.isActive) {
      throw new ApiError('Subject not found or is inactive', 404);
    }
    const subjectPool = await loadSubjectQuestions(subject.slug);
    pool = resolvedExamId
      ? subjectPool.filter((q) => q.examId === resolvedExamId)
      : subjectPool;
  } else if (isWholeExamMiniMock) {
    pool = await loadQuestionsForExam(resolvedExamId || 'ssc-cgl');
  } else {
    const subject = getSubjectBySlug(subjectId);
    if (!subject || !subject.isActive) {
      throw new ApiError('Subject not found or is inactive', 404);
    }
    const topic = getTopicBySlug(topicId);
    if (!topic || !topic.isActive || topic.subjectId !== subject.slug) {
      throw new ApiError('Topic not found, inactive, or belongs to another subject', 404);
    }
    const subjectPool = await loadSubjectQuestions(subject.slug);
    pool = subjectPool.filter((q) => q.topicId === topic.slug);
    if (resolvedExamId) {
      pool = pool.filter((q) => q.examId === resolvedExamId);
    }
  }

  const totalInTopic = pool.length;
  if (totalInTopic === 0) {
    throw new ApiError('Not enough questions available for this test.', 400);
  }

  const attempts = await getAttempts();
  const attemptedSet = new Set<string>();
  for (const a of attempts) {
    if (isSubjectMix) {
      if (a.subjectId === subjectId) attemptedSet.add(a.questionId);
    } else if (!isMiniMock) {
      if (a.topicId === topicId) attemptedSet.add(a.questionId);
    } else if (!resolvedExamId || a.examId === resolvedExamId) {
      attemptedSet.add(a.questionId);
    }
  }

  // Deterministic 25-question set slicing (Set 1, Set 2, ...) for topic & subject set practice
  if (setNumber !== undefined && Number.isFinite(Number(setNumber))) {
    const cleanSetNum = Math.max(1, Math.floor(Number(setNumber)));
    const builtSets = buildPracticeSetsFromPool(pool);
    const chosenSet = builtSets.find((s) => s.setNumber === cleanSetNum);
    if (!chosenSet) {
      throw new ApiError('Selected practice set is out of range.', 400);
    }
    let unseenCount = 0;
    let reviewCount = 0;
    for (const q of chosenSet.questions) {
      if (attemptedSet.has(q._id)) reviewCount += 1;
      else unseenCount += 1;
    }
    return {
      totalQuestions: chosenSet.questions.length,
      questions: chosenSet.questions.map(sanitizeQuestion),
      selectionInfo: {
        unseenCount,
        reviewCount,
        totalEligible: pool.length,
        setNumber: cleanSetNum,
        totalSets: builtSets.length,
      },
    };
  }

  const rawTargetCount = Math.max(1, Number(count) || 25);
  const eligibleInDifficulty = pool.filter((q) => q.difficulty === difficulty);

  if (rawTargetCount > 100 && eligibleInDifficulty.length < rawTargetCount) {
    throw new ApiError('Not enough questions available for this test.', 400);
  }

  const targetCount = Math.min(rawTargetCount, totalInTopic);

  const selected: WebQuestion[] = [];
  const selectedIds = new Set<string>();
  let unseenCount = 0;
  let reviewCount = 0;

  const pickFrom = (candidates: WebQuestion[], isReview: boolean) => {
    const needed = targetCount - selected.length;
    if (needed <= 0) return;
    const picked = sample(
      candidates.filter((q) => !selectedIds.has(q._id)),
      needed
    );
    for (const q of picked) {
      selected.push(q);
      selectedIds.add(q._id);
    }
    if (isReview) reviewCount += picked.length;
    else unseenCount += picked.length;
  };

  // A topic made of passages or charts (cloze, comprehension, data interpretation): take whole passages, the ones
  // with the most unseen questions first, then those closest to the chosen difficulty.
  const units = shuffle(toUnits(pool));
  const isPassageTopic = !isMiniMock && units.every((u) => u.length > 1);
  if (isPassageTopic) {
    const unseen = (u: WebQuestion[]) => u.filter((q) => !attemptedSet.has(q._id)).length;
    const fitting = (u: WebQuestion[]) => u.filter((q) => q.difficulty === difficulty).length;
    units.sort((a, b) => unseen(b) - unseen(a) || fitting(b) - fitting(a));
    for (const q of units.flat().slice(0, targetCount)) {
      selected.push(q);
      selectedIds.add(q._id);
      if (attemptedSet.has(q._id)) reviewCount += 1;
      else unseenCount += 1;
    }
  }

  // a. same difficulty, unseen
  pickFrom(
    eligibleInDifficulty.filter((q) => !attemptedSet.has(q._id)),
    false
  );
  // b. same difficulty, attempted
  pickFrom(
    eligibleInDifficulty.filter((q) => attemptedSet.has(q._id)),
    true
  );
  // c. other difficulties, unseen
  if (selected.length < targetCount) {
    pickFrom(
      pool.filter((q) => q.difficulty !== difficulty && !attemptedSet.has(q._id)),
      false
    );
  }
  // d. other difficulties, attempted
  if (selected.length < targetCount) {
    pickFrom(
      pool.filter((q) => q.difficulty !== difficulty && attemptedSet.has(q._id)),
      true
    );
  }

  const shuffled = (isPassageTopic ? selected : keepPassagesTogether(shuffle(selected))).map(sanitizeQuestion);

  return {
    totalQuestions: shuffled.length,
    questions: shuffled,
    selectionInfo: {
      unseenCount,
      reviewCount,
      totalEligible: eligibleInDifficulty.length,
    },
  };
}
