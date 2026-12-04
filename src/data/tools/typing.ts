export interface TypingPreset {
  id: string;
  urlSlug: string;
  exam: string;
  title: string;
  language: 'en' | 'hi';
  durationMinutes?: number;
  targetKeyDepressions?: number;
  targetWpm?: number;
  allowBackspace: boolean;
  errorRules?: { category: string; maxErrorPercent: number }[];
  notes?: string[];
  verified: boolean;
  source?: { label: string; url?: string; checkedOn: string };
}

export const TYPING_PRESETS: TypingPreset[] = [
  {
    id: 'ssc-cgl-dest',
    urlSlug: 'ssc-cgl',
    exam: 'SSC CGL',
    title: 'SSC CGL Typing Test (DEST)',
    language: 'en',
    allowBackspace: true,
    notes: [
      'Official duration, key-depression target, and category-wise error limits should be verified against the latest SSC CGL official notice.',
    ],
    verified: false,
  },
  {
    id: 'ssc-chsl-en',
    urlSlug: 'ssc-chsl',
    exam: 'SSC CHSL',
    title: 'SSC CHSL Typing Test (English)',
    language: 'en',
    allowBackspace: true,
    notes: [
      'Official duration, WPM target, and category-wise error limits should be verified against the latest SSC CHSL official notice.',
    ],
    verified: false,
  },
];

export const PRACTICE_PRESET: TypingPreset = {
  id: 'general-practice',
  urlSlug: 'practice',
  exam: 'General practice',
  title: 'Free typing practice (not an official SSC preset)',
  language: 'en',
  allowBackspace: true,
  notes: ["This mode uses no official limits. Check the latest SSC notice for your exam's rules."],
  verified: false,
};

export function getTypingPreset(urlSlug: string): TypingPreset | undefined {
  return TYPING_PRESETS.find((p) => p.urlSlug === urlSlug);
}
