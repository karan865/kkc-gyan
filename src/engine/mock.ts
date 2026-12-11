import { ApiError } from './errors';
import {
  getQuestionById,
  getQuestionsByIds,
  getSubjectBySlug,
  loadHierarchy,
  loadSubjectQuestions,
} from './data';
import { getMarkedMap, getMockSessions, setMockSessions } from './storage';
import { newId } from './ids';
import { shuffle } from './random';
import { sliceFixedSetQuestions } from './mockSets';
import { resolveMockBlueprint } from './mockBlueprints';
import { recordMockTestAttempts } from './performance';
import type { MockSectionStored, MockSession, WebQuestion } from './types';
import type {
  MockAdvanceSectionResponse,
  MockMarkedQuestionsResponse,
  MockOptionChoice,
  MockQuestion,
  MockReviewQuestion,
  MockReviewResponse,
  MockSaveAnswerParams,
  MockSaveAnswerResponse,
  MockScoreSummary,
  MockSectionResult,
  MockStartResponse,
} from '../mobile/types/mockTest';

const VALID_OPTIONS = new Set<string>(['A', 'B', 'C', 'D']);

function pyqMetaFields(q: WebQuestion) {
  return {
    ...(q.pyqExam ? { pyqExam: q.pyqExam } : {}),
    ...(q.pyqPaper ? { pyqPaper: q.pyqPaper } : {}),
    ...(q.pyqYear ? { pyqYear: q.pyqYear } : {}),
    ...(q.pyqVerified ? { pyqVerified: true } : {}),
  };
}

function sanitizeMockQuestion(
  q: WebQuestion,
  sectionIndex: number,
  subjectSlug: string
): MockQuestion {
  return {
    _id: q._id,
    sectionIndex,
    subjectSlug,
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
    difficulty: q.difficulty || 'Medium',
    ...pyqMetaFields(q),
  };
}

export async function startMockTest(
  params?:
    | {
        testType?: string;
        examId?: string;
        stageId?: string;
        paperId?: string;
        section?: string;
        demo?: boolean;
        set?: number;
      }
    | string
): Promise<MockStartResponse> {
  const normParams =
    typeof params === 'string' ? { testType: params } : params || { testType: 'TIER_1' };

  const hierarchy = await loadHierarchy();
  const blueprint = resolveMockBlueprint(hierarchy, normParams);

  let fixedSet: number | undefined;
  if (normParams.set !== undefined && !normParams.demo) {
    const parsed = Number(normParams.set);
    if (!Number.isInteger(parsed) || parsed < 1) {
      throw new ApiError('Invalid mock set number', 400);
    }
    fixedSet = parsed;
  }

  const poolsBySlot: Array<{
    slot: (typeof blueprint.sections)[number];
    picked: WebQuestion[];
    remaining: WebQuestion[];
  }> = [];

  for (const slot of blueprint.sections) {
    const sub = getSubjectBySlug(slot.subjectSlug);
    if (!sub || !sub.isActive) {
      throw new ApiError(`Subject configuration error: SUBJECT_NOT_FOUND:${slot.name}`, 404);
    }
    const questions = await loadSubjectQuestions(slot.subjectSlug);
    if (blueprint.strictQuotas && questions.length < slot.quota) {
      throw new ApiError(
        `Cannot start mock test: Not enough questions in ${slot.name} (${questions.length}/${slot.quota})`,
        400
      );
    }
    let picked: WebQuestion[];
    let remaining: WebQuestion[];
    if (fixedSet !== undefined) {
      const sliced = sliceFixedSetQuestions(
        questions,
        blueprint.examSlug,
        blueprint.paperSlug,
        slot.subjectSlug,
        fixedSet,
        slot.quota
      );
      const neededEnd = fixedSet * slot.quota;
      if (blueprint.strictQuotas && neededEnd > sliced.totalAvailable) {
        throw new ApiError(
          `Cannot start mock test: Set ${fixedSet} is not available for ${slot.name} (${sliced.totalAvailable}/${neededEnd} questions)`,
          400
        );
      }
      picked = sliced.picked;
      remaining = sliced.remaining;
    } else {
      const shuffled = shuffle(questions);
      const takeCount = Math.min(slot.quota, shuffled.length);
      picked = shuffled.slice(0, takeCount);
      remaining = shuffled.slice(takeCount);
    }
    poolsBySlot.push({
      slot,
      picked,
      remaining,
    });
  }

  // Quota shortfall redistribution for non-strict blueprints (JPSC Paper-2)
  if (!blueprint.strictQuotas) {
    const targetTotal = blueprint.sections.reduce((s, x) => s + x.quota, 0);
    let currentTotal = poolsBySlot.reduce((s, p) => s + p.picked.length, 0);
    while (currentTotal < targetTotal) {
      let addedInRound = false;
      for (const entry of poolsBySlot) {
        if (currentTotal >= targetTotal) break;
        if (entry.remaining.length > 0) {
          entry.picked.push(entry.remaining.shift()!);
          currentTotal++;
          addedInRound = true;
        }
      }
      if (!addedInRound) break;
    }
  }

  const now = new Date();
  const nowIso = now.toISOString();
  const sessionId = newId();

  const sections: MockSectionStored[] = [];
  const sanitizedQuestions: MockQuestion[] = [];

  if (blueprint.isContinuous) {
    const expiryIso = new Date(
      now.getTime() + blueprint.totalDurationMinutes * 60 * 1000
    ).toISOString();
    let secIdx = 0;
    for (const entry of poolsBySlot) {
      if (entry.picked.length === 0) continue;
      sections.push({
        sectionIndex: secIdx,
        subjectSlug: entry.slot.subjectSlug,
        name: entry.slot.name,
        durationMinutes: entry.slot.durationMinutes,
        startedAt: nowIso,
        expiresAt: expiryIso,
        isLocked: false,
        questionIds: entry.picked.map((q) => q._id),
      });
      for (const q of entry.picked) {
        sanitizedQuestions.push(sanitizeMockQuestion(q, secIdx, entry.slot.subjectSlug));
      }
      secIdx++;
    }
  } else {
    // Sequential (SSC Tier-1): section 0 starts now; sections 1..3 start when reached (B2 fix)
    for (const entry of poolsBySlot) {
      const isFirst = entry.slot.sectionIndex === 0;
      const startIso = isFirst ? nowIso : null;
      const expIso = isFirst
        ? new Date(now.getTime() + entry.slot.durationMinutes * 60 * 1000).toISOString()
        : null;
      sections.push({
        sectionIndex: entry.slot.sectionIndex,
        subjectSlug: entry.slot.subjectSlug,
        name: entry.slot.name,
        durationMinutes: entry.slot.durationMinutes,
        startedAt: startIso,
        expiresAt: expIso,
        isLocked: false,
        questionIds: entry.picked.map((q) => q._id),
      });
      for (const q of entry.picked) {
        sanitizedQuestions.push(
          sanitizeMockQuestion(q, entry.slot.sectionIndex, entry.slot.subjectSlug)
        );
      }
    }
  }

  if (sanitizedQuestions.length === 0) {
    throw new ApiError('Not enough questions available for this mock test.', 400);
  }

  const overallExpiresIso = new Date(
    now.getTime() + blueprint.totalDurationMinutes * 60 * 1000
  ).toISOString();

  const session: MockSession = {
    sessionId,
    testType: blueprint.testType,
    examSlug: blueprint.examSlug,
    paperSlug: blueprint.paperSlug,
    examTitle: fixedSet !== undefined ? `${blueprint.examTitle} — Set ${fixedSet}` : blueprint.examTitle,
    ...(fixedSet !== undefined ? { setNumber: fixedSet } : {}),
    scoringConfig: blueprint.scoringConfig,
    status: 'IN_PROGRESS',
    isContinuous: blueprint.isContinuous,
    currentSectionIndex: 0,
    totalDurationMinutes: blueprint.totalDurationMinutes,
    sections,
    answers: {},
    startedAt: nowIso,
    expiresAt: overallExpiresIso,
    updatedAt: nowIso,
  };

  const sessions = await getMockSessions();
  await setMockSessions({ ...sessions, [sessionId]: session });

  return {
    sessionId,
    testType: session.testType,
    examSlug: session.examSlug,
    paperSlug: session.paperSlug,
    examTitle: session.examTitle,
    ...(session.setNumber !== undefined ? { setNumber: session.setNumber } : {}),
    totalQuestions: sanitizedQuestions.length,
    totalDurationMinutes: session.totalDurationMinutes,
    currentSectionIndex: 0,
    scoringConfig: session.scoringConfig,
    sections: session.sections.map((s) => ({
      sectionIndex: s.sectionIndex,
      subjectSlug: s.subjectSlug,
      name: s.name,
      durationMinutes: s.durationMinutes,
      questionCount: s.questionIds.length,
      startedAt: s.startedAt || '',
      expiresAt: s.expiresAt || '',
      isLocked: s.isLocked,
    })),
    questions: sanitizedQuestions,
  };
}

export async function getSession(sessionId: string): Promise<MockSession | null> {
  const sessions = await getMockSessions();
  return sessions[sessionId] || null;
}

export async function getStartResponse(sessionId: string): Promise<{
  session: MockSession;
  startData: MockStartResponse;
} | null> {
  const session = await getSession(sessionId);
  if (!session) return null;

  await loadHierarchy();
  const questions: MockQuestion[] = [];
  const allIds = session.sections.flatMap((s) => s.questionIds);
  const hints = session.sections.map((s) => s.subjectSlug);
  const qMap = await getQuestionsByIds(allIds, hints);

  for (const s of session.sections) {
    for (const qId of s.questionIds) {
      const q = qMap.get(qId);
      if (q) {
        questions.push(sanitizeMockQuestion(q, s.sectionIndex, s.subjectSlug));
      }
    }
  }

  return {
    session,
    startData: {
      sessionId: session.sessionId,
      testType: session.testType,
      examSlug: session.examSlug,
      paperSlug: session.paperSlug,
      examTitle: session.examTitle,
      ...(session.setNumber !== undefined ? { setNumber: session.setNumber } : {}),
      totalQuestions: questions.length,
      totalDurationMinutes: session.totalDurationMinutes,
      currentSectionIndex: session.currentSectionIndex,
      scoringConfig: session.scoringConfig,
      sections: session.sections.map((s) => ({
        sectionIndex: s.sectionIndex,
        subjectSlug: s.subjectSlug,
        name: s.name,
        durationMinutes: s.durationMinutes,
        questionCount: s.questionIds.length,
        startedAt: s.startedAt || '',
        expiresAt: s.expiresAt || '',
        isLocked: s.isLocked,
      })),
      questions,
    },
  };
}

export async function saveAnswer(params: MockSaveAnswerParams): Promise<MockSaveAnswerResponse> {
  const { sessionId, questionId, selectedAnswer, isMarkedForReview = false } = params;
  const sessions = await getMockSessions();
  const existing = sessions[sessionId];
  if (!existing) {
    throw new ApiError('Mock test session not found', 404);
  }
  if (existing.status !== 'IN_PROGRESS') {
    throw new ApiError('This mock test session is no longer active', 400);
  }

  const session: MockSession = {
    ...existing,
    sections: existing.sections.map((s) => ({ ...s })),
    answers: { ...existing.answers },
  };

  const nowMs = Date.now();
  const currentSec = session.sections[session.currentSectionIndex];
  if (!currentSec) {
    throw new ApiError('Section not found', 404);
  }
  if (currentSec.expiresAt && nowMs > new Date(currentSec.expiresAt).getTime()) {
    currentSec.isLocked = true;
    session.updatedAt = new Date(nowMs).toISOString();
    await setMockSessions({ ...sessions, [sessionId]: session });
    throw new ApiError('SECTION_LOCKED_EXPIRED', 403);
  }

  const targetSec = session.sections.find((s) => s.questionIds.includes(questionId));
  if (!targetSec) {
    throw new ApiError('Question does not belong to active section in this session', 400);
  }
  if (targetSec.expiresAt && nowMs > new Date(targetSec.expiresAt).getTime()) {
    targetSec.isLocked = true;
    session.updatedAt = new Date(nowMs).toISOString();
    await setMockSessions({ ...sessions, [sessionId]: session });
    throw new ApiError('SECTION_LOCKED_EXPIRED', 403);
  }
  if (targetSec.isLocked) {
    throw new ApiError('Cannot modify questions in a locked section', 403);
  }

  if (!session.isContinuous) {
    if (targetSec.sectionIndex > session.currentSectionIndex) {
      throw new ApiError(
        'Cannot answer question from an upcoming section before advancing to it',
        403
      );
    }
    if (targetSec.sectionIndex < session.currentSectionIndex) {
      throw new ApiError('Cannot modify questions in a locked section', 403);
    }
  }

  if (selectedAnswer !== null && !VALID_OPTIONS.has(selectedAnswer)) {
    throw new ApiError('Option must be one of A, B, C, D, or null to clear', 400);
  }

  const nowIso = new Date(nowMs).toISOString();
  session.answers[questionId] = {
    selectedAnswer,
    isMarkedForReview: Boolean(isMarkedForReview),
    updatedAt: nowIso,
  };
  session.updatedAt = nowIso;
  await setMockSessions({ ...sessions, [sessionId]: session });

  return {
    success: true,
    sessionId,
    questionId,
    selectedAnswer,
    isMarkedForReview: Boolean(isMarkedForReview),
  };
}

export async function advanceSection(
  sessionId: string,
  currentSectionIndex: number
): Promise<MockAdvanceSectionResponse> {
  const sessions = await getMockSessions();
  const existing = sessions[sessionId];
  if (!existing) {
    throw new ApiError('Mock test session not found', 404);
  }
  if (existing.status !== 'IN_PROGRESS') {
    throw new ApiError('Session is no longer active', 400);
  }
  if (currentSectionIndex < 0 || currentSectionIndex >= existing.sections.length) {
    throw new ApiError('Invalid section index', 400);
  }

  const session: MockSession = {
    ...existing,
    sections: existing.sections.map((s) => ({ ...s })),
  };

  const now = new Date();
  const nowIso = now.toISOString();
  session.sections[currentSectionIndex].isLocked = true;

  const nextIdx = currentSectionIndex + 1;
  if (nextIdx < session.sections.length) {
    session.currentSectionIndex = nextIdx;
    if (!session.isContinuous) {
      const nextSec = session.sections[nextIdx];
      nextSec.startedAt = nowIso;
      nextSec.expiresAt = new Date(
        now.getTime() + nextSec.durationMinutes * 60 * 1000
      ).toISOString();
    }
  }

  session.updatedAt = nowIso;
  await setMockSessions({ ...sessions, [sessionId]: session });

  return {
    success: true,
    sessionId,
    currentSectionIndex: session.currentSectionIndex,
    isFinalSection: session.currentSectionIndex === session.sections.length - 1,
    sections: session.sections.map((s) => ({
      sectionIndex: s.sectionIndex,
      name: s.name,
      isLocked: s.isLocked,
    })),
  };
}

export async function submitMockTest(sessionId: string): Promise<MockScoreSummary> {
  const sessions = await getMockSessions();
  const existing = sessions[sessionId];
  if (!existing) {
    throw new ApiError('Mock test session not found', 404);
  }
  if (existing.status === 'COMPLETED' && existing.scoreSummary) {
    return existing.scoreSummary;
  }

  const session: MockSession = {
    ...existing,
    sections: existing.sections.map((s) => ({ ...s })),
  };

  const scoring = session.scoringConfig || {
    correctMarks: 2,
    wrongMarks: 0.5,
    unansweredMarks: 0,
  };
  const correctMarks = scoring.correctMarks ?? 2;
  const wrongMarks = Math.abs(scoring.wrongMarks ?? 0.5);
  const unansweredMarks = scoring.unansweredMarks ?? 0;

  const allIds = session.sections.flatMap((s) => s.questionIds);
  const hints = session.sections.map((s) => s.subjectSlug);
  const qMap = await getQuestionsByIds(allIds, hints);

  const sectionResults: MockSectionResult[] = [];
  let totalQuestions = 0;
  let totalCorrect = 0;
  let totalWrong = 0;
  let totalUnanswered = 0;
  let totalScore = 0;

  for (const s of session.sections) {
    let sCorrect = 0;
    let sWrong = 0;
    let sUnanswered = 0;

    for (const qId of s.questionIds) {
      totalQuestions++;
      const q = qMap.get(qId);
      const userAns = session.answers[qId]?.selectedAnswer ?? null;
      if (!userAns) {
        sUnanswered++;
      } else if (q && userAns === q.correctAnswer) {
        sCorrect++;
      } else {
        sWrong++;
      }
    }

    const sAttempted = sCorrect + sWrong;
    const sMarks = Number(
      (sCorrect * correctMarks - sWrong * wrongMarks + sUnanswered * unansweredMarks).toFixed(2)
    );
    const sAccuracy = sAttempted > 0 ? Number(((sCorrect / sAttempted) * 100).toFixed(1)) : 0;

    totalCorrect += sCorrect;
    totalWrong += sWrong;
    totalUnanswered += sUnanswered;
    totalScore += sMarks;

    sectionResults.push({
      sectionIndex: s.sectionIndex,
      subjectSlug: s.subjectSlug,
      name: s.name,
      totalQuestions: s.questionIds.length,
      correct: sCorrect,
      wrong: sWrong,
      unanswered: sUnanswered,
      marks: sMarks,
      accuracy: sAccuracy,
    });
  }

  const totalAttempted = totalCorrect + totalWrong;
  const overallAccuracy =
    totalAttempted > 0 ? Number(((totalCorrect / totalAttempted) * 100).toFixed(1)) : 0;

  const scoreSummary: MockScoreSummary = {
    totalQuestions,
    maxMarks: totalQuestions * correctMarks,
    totalScore: Number(totalScore.toFixed(2)),
    totalCorrect,
    totalWrong,
    totalUnanswered,
    accuracy: overallAccuracy,
    sectionResults,
  };

  const nowIso = new Date().toISOString();
  session.status = 'COMPLETED';
  session.submittedAt = nowIso;
  session.updatedAt = nowIso;
  session.scoreSummary = scoreSummary;
  session.sections.forEach((s) => {
    s.isLocked = true;
  });

  await setMockSessions({ ...sessions, [sessionId]: session });

  try {
    await recordMockTestAttempts(session);
  } catch (err) {
    console.warn('Failed to record mock test attempts:', err);
  }

  return scoreSummary;
}

export async function getMockReview(sessionId: string): Promise<MockReviewResponse> {
  const session = await getSession(sessionId);
  if (!session) {
    throw new ApiError('Mock test session not found', 404);
  }
  if (session.status !== 'COMPLETED' || !session.scoreSummary) {
    throw new ApiError('SESSION_NOT_COMPLETED', 403);
  }

  const scoring = session.scoringConfig || {
    correctMarks: 2,
    wrongMarks: 0.5,
    unansweredMarks: 0,
  };
  const correctMarks = scoring.correctMarks ?? 2;
  const wrongMarks = Math.abs(scoring.wrongMarks ?? 0.5);
  const unansweredMarks = scoring.unansweredMarks ?? 0;

  const allIds = session.sections.flatMap((s) => s.questionIds);
  const hints = session.sections.map((s) => s.subjectSlug);
  const qMap = await getQuestionsByIds(allIds, hints);

  const questions: MockReviewQuestion[] = [];
  for (const s of session.sections) {
    for (const qId of s.questionIds) {
      const q = qMap.get(qId);
      if (!q) continue;
      const ans = session.answers[qId];
      const userSelectedAnswer = ans?.selectedAnswer ?? null;
      const isMarkedForReview = ans?.isMarkedForReview ?? false;
      const isCorrect = userSelectedAnswer === q.correctAnswer;
      const marksAwarded = userSelectedAnswer
        ? isCorrect
          ? correctMarks
          : -wrongMarks
        : unansweredMarks;

      questions.push({
        questionId: q._id,
        sectionIndex: s.sectionIndex,
        subjectSlug: s.subjectSlug,
        topicId: q.topicId,
        ...(q.passageId ? { passageId: q.passageId } : {}),
        ...(q.passageText ? { passageText: q.passageText } : {}),
        questionText: q.questionText,
        questionText_hi: q.questionText_hi,
        optionA: q.optionA,
        optionB: q.optionB,
        optionC: q.optionC,
        optionD: q.optionD,
        optionA_hi: q.optionA_hi,
        optionB_hi: q.optionB_hi,
        optionC_hi: q.optionC_hi,
        optionD_hi: q.optionD_hi,
        difficulty: q.difficulty || 'Medium',
        ...pyqMetaFields(q),
        userSelectedAnswer,
        correctAnswer: q.correctAnswer,
        isCorrect,
        isMarkedForReview,
        marksAwarded,
        explanation: q.explanation || 'Detailed step-by-step solution.',
        explanation_hi: q.explanation_hi,
      });
    }
  }

  return {
    sessionId: session.sessionId,
    scoreSummary: session.scoreSummary,
    questions,
  };
}

export async function getMarkedQuestions(
  sessionId?: string,
  examSlug?: string
): Promise<MockMarkedQuestionsResponse> {
  await loadHierarchy();
  const markedMap = await getMarkedMap();
  const sessions = await getMockSessions();

  const practiceMarks = Object.values(markedMap)
    .filter((m) => m.isMarked)
    .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));

  let session: MockSession | null = null;
  if (sessionId) {
    session = sessions[sessionId] || null;
  } else {
    const candidates = Object.values(sessions)
      .filter((s) => Object.values(s.answers).some((a) => a.isMarkedForReview))
      .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
    session = candidates[0] || null;
  }

  const mockMarkedEntries = session
    ? Object.entries(session.answers).filter(([, a]) => a.isMarkedForReview)
    : [];

  if (practiceMarks.length === 0 && mockMarkedEntries.length === 0) {
    return {
      sessionId: session?.sessionId || '',
      totalMarked: 0,
      questions: [],
    };
  }

  const questionSectionMap = new Map<string, { sectionIndex: number; subjectSlug: string }>();
  if (session) {
    for (const s of session.sections) {
      for (const qId of s.questionIds) {
        questionSectionMap.set(qId, {
          sectionIndex: s.sectionIndex,
          subjectSlug: s.subjectSlug,
        });
      }
    }
  }

  const cleanExam = examSlug?.trim().toLowerCase();
  const processed = new Set<string>();
  const result: MockReviewQuestion[] = [];

  for (const pm of practiceMarks) {
    if (processed.has(pm.questionId)) continue;
    const q = await getQuestionById(pm.questionId, pm.subjectId);
    if (!q) continue;
    if (cleanExam && q.examId !== cleanExam) continue;

    processed.add(pm.questionId);
    const userSelectedAnswer: MockOptionChoice | null = pm.userSelectedAnswer ?? null;
    const isCorrect = userSelectedAnswer === q.correctAnswer;
    const marksAwarded = userSelectedAnswer ? (isCorrect ? 1 : 0) : 0;

    result.push({
      questionId: q._id,
      sectionIndex: 0,
      subjectSlug: q.subjectId,
      topicId: q.topicId,
      ...(q.passageId ? { passageId: q.passageId } : {}),
      ...(q.passageText ? { passageText: q.passageText } : {}),
      questionText: q.questionText,
      questionText_hi: q.questionText_hi,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      optionA_hi: q.optionA_hi,
      optionB_hi: q.optionB_hi,
      optionC_hi: q.optionC_hi,
      optionD_hi: q.optionD_hi,
      difficulty: q.difficulty || 'Medium',
      ...pyqMetaFields(q),
      userSelectedAnswer,
      correctAnswer: q.correctAnswer,
      isCorrect,
      isMarkedForReview: true,
      marksAwarded,
      explanation: q.explanation || 'Detailed step-by-step solution.',
      explanation_hi: q.explanation_hi,
    });
  }

  for (const [qId, ans] of mockMarkedEntries) {
    if (processed.has(qId)) continue;
    const secInfo = questionSectionMap.get(qId);
    const q = await getQuestionById(qId, secInfo?.subjectSlug);
    if (!q) continue;
    if (cleanExam && q.examId !== cleanExam) continue;

    processed.add(qId);
    const userSelectedAnswer = ans.selectedAnswer ?? null;
    const isCorrect = userSelectedAnswer === q.correctAnswer;
    const marksAwarded = userSelectedAnswer ? (isCorrect ? 2 : -0.5) : 0;

    result.push({
      questionId: q._id,
      sectionIndex: secInfo?.sectionIndex ?? 0,
      subjectSlug: secInfo?.subjectSlug ?? q.subjectId,
      topicId: q.topicId,
      ...(q.passageId ? { passageId: q.passageId } : {}),
      ...(q.passageText ? { passageText: q.passageText } : {}),
      questionText: q.questionText,
      questionText_hi: q.questionText_hi,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      optionA_hi: q.optionA_hi,
      optionB_hi: q.optionB_hi,
      optionC_hi: q.optionC_hi,
      optionD_hi: q.optionD_hi,
      difficulty: q.difficulty || 'Medium',
      ...pyqMetaFields(q),
      userSelectedAnswer,
      correctAnswer: q.correctAnswer,
      isCorrect,
      isMarkedForReview: true,
      marksAwarded,
      explanation: q.explanation || 'Detailed step-by-step solution.',
      explanation_hi: q.explanation_hi,
    });
  }

  return {
    sessionId: session?.sessionId || '',
    totalMarked: result.length,
    questions: result,
  };
}
