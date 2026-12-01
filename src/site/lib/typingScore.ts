export interface TypingMistake {
  expected: string;
  typed: string;
  type: 'full' | 'half';
}

export interface TypingScoreResult {
  keyDepressions: number;
  grossWpm: number;
  netWpm: number;
  accuracyPercent: number;
  fullErrors: number;
  halfErrors: number;
  errorPercent: number;
  passageWordsCount: number;
  mistakes: TypingMistake[];
}

function normalizeWord(w: string): string {
  return w.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Word-level Levenshtein alignment between `passageText` (up to the reached segment) and `typedText`.
 * - Substitutions, omissions, additions = full errors.
 * - Differences only in case or punctuation = half errors.
 */
export function scoreTyping(
  passageText: string,
  typedText: string,
  elapsedMinutes: number,
): TypingScoreResult {
  const keyDepressions = typedText.length;
  const safeMinutes = Math.max(elapsedMinutes, 1 / 60);
  const grossWpm = Math.round((keyDepressions / 5) / safeMinutes);

  const typedWords = typedText.trim() ? typedText.trim().split(/\s+/) : [];
  const allPassageWords = passageText.trim() ? passageText.trim().split(/\s+/) : [];

  if (typedWords.length === 0 || allPassageWords.length === 0) {
    return {
      keyDepressions,
      grossWpm,
      netWpm: 0,
      accuracyPercent: 0,
      fullErrors: 0,
      halfErrors: 0,
      errorPercent: 0,
      passageWordsCount: 0,
      mistakes: [],
    };
  }

  const lastTyped = typedWords[typedWords.length - 1];
  const lastMatchIdx = allPassageWords.indexOf(lastTyped, Math.max(0, typedWords.length - 3));
  const segmentLen = Math.min(
    allPassageWords.length,
    lastMatchIdx >= 0 ? lastMatchIdx + 1 : typedWords.length,
  );
  const target = allPassageWords.slice(0, segmentLen);

  const m = target.length;
  const n = typedWords.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = target[i - 1] === typedWords[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost,
      );
    }
  }

  let i = m;
  let j = n;
  let fullErrors = 0;
  let halfErrors = 0;
  const mistakes: TypingMistake[] = [];

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && target[i - 1] === typedWords[j - 1]) {
      i--;
      j--;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      const exp = target[i - 1];
      const typ = typedWords[j - 1];
      if (normalizeWord(exp) === normalizeWord(typ)) {
        halfErrors++;
        mistakes.push({ expected: exp, typed: typ, type: 'half' });
      } else {
        fullErrors++;
        mistakes.push({ expected: exp, typed: typ, type: 'full' });
      }
      i--;
      j--;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      fullErrors++;
      mistakes.push({ expected: target[i - 1], typed: '(omitted)', type: 'full' });
      i--;
    } else {
      fullErrors++;
      mistakes.push({ expected: '(extra)', typed: typedWords[j - 1], type: 'full' });
      j--;
    }
  }

  mistakes.reverse();
  const weightedErrors = fullErrors + 0.5 * halfErrors;
  const errorPercent = Number(((weightedErrors / m) * 100).toFixed(2));
  const accuracyPercent = Math.max(0, Number((100 - errorPercent).toFixed(2)));
  const netWpm = Math.max(0, Math.round(grossWpm - weightedErrors / safeMinutes));

  return {
    keyDepressions,
    grossWpm,
    netWpm,
    accuracyPercent,
    fullErrors,
    halfErrors,
    errorPercent,
    passageWordsCount: m,
    mistakes,
  };
}
