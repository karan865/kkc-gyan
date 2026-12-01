import fs from 'node:fs';
import path from 'node:path';

export interface CurrentAffairsItem {
  month: string;
  category: string;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  sourceUrl: string;
  sourceTitle: string;
  examTags: string[];
  questionType: 'CURRENT_AFFAIRS';
  reviewedOn: string | null;
  questionText_hi?: string;
  explanation_hi?: string;
}

const CA_DIR = path.resolve(process.cwd(), 'data-src/current-affairs');

export function listCurrentAffairsMonths(): string[] {
  if (!fs.existsSync(CA_DIR)) return [];
  return fs
    .readdirSync(CA_DIR)
    .filter((f) => /^\d{4}-\d{2}\.json$/.test(f))
    .map((f) => f.replace(/\.json$/, ''))
    .sort((a, b) => b.localeCompare(a));
}

export function loadCurrentAffairsMonth(month: string): CurrentAffairsItem[] {
  const filePath = path.join(CA_DIR, `${month}.json`);
  if (!fs.existsSync(filePath)) return [];
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8')) as CurrentAffairsItem[];
  return raw.filter((item) => Boolean(item.reviewedOn) && Boolean(item.sourceUrl));
}
