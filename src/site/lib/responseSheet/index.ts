import { parseSscCglResponseSheet, type ParsedResponseSheet } from './ssc-cgl';

export interface SectionScoreRow {
  name: string;
  total: number;
  attempted: number;
  correct: number;
  wrong: number;
  unattempted: number;
  marks: number;
}

export interface ScoreSummary {
  sections: SectionScoreRow[];
  totalQuestions: number;
  totalAttempted: number;
  totalCorrect: number;
  totalWrong: number;
  totalUnattempted: number;
  totalMarks: number;
}

export function scoreResponseSheet(
  parsed: ParsedResponseSheet,
  marksPerCorrect: number,
  negativePerWrong: number,
): ScoreSummary {
  const sections: SectionScoreRow[] = parsed.sections.map((sec) => {
    let attempted = 0;
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;

    for (const q of sec.questions) {
      if (!q.chosen) {
        unattempted += 1;
      } else {
        attempted += 1;
        if (q.correct && q.chosen === q.correct) {
          correct += 1;
        } else {
          wrong += 1;
        }
      }
    }

    const marks = Number((correct * marksPerCorrect - wrong * negativePerWrong).toFixed(2));
    return {
      name: sec.name,
      total: sec.questions.length,
      attempted,
      correct,
      wrong,
      unattempted,
      marks,
    };
  });

  return {
    sections,
    totalQuestions: sections.reduce((s, r) => s + r.total, 0),
    totalAttempted: sections.reduce((s, r) => s + r.attempted, 0),
    totalCorrect: sections.reduce((s, r) => s + r.correct, 0),
    totalWrong: sections.reduce((s, r) => s + r.wrong, 0),
    totalUnattempted: sections.reduce((s, r) => s + r.unattempted, 0),
    totalMarks: Number(sections.reduce((s, r) => s + r.marks, 0).toFixed(2)),
  };
}

export function parseResponseSheetByExam(examSlug: string, html: string): ParsedResponseSheet {
  if (examSlug === 'ssc-cgl') {
    return parseSscCglResponseSheet(html);
  }
  throw new Error("This response sheet format isn't supported yet");
}
