export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export interface ParsedQuestion {
  id: string;
  chosen: OptionLetter | null;
  correct: OptionLetter | null;
  status: string;
}

export interface ParsedSection {
  name: string;
  questions: ParsedQuestion[];
}

export interface ParsedResponseSheet {
  candidate?: { roll?: string };
  sections: ParsedSection[];
}

const NUM_TO_LETTER: Record<string, OptionLetter> = {
  '1': 'A',
  '2': 'B',
  '3': 'C',
  '4': 'D',
  A: 'A',
  B: 'B',
  C: 'C',
  D: 'D',
};

/**
 * Pure regex-based parser for SSC-style response sheet HTML.
 * Runs identically in browser and Node/Vitest without DOM dependencies.
 */
export function parseSscCglResponseSheet(html: string): ParsedResponseSheet {
  if (!html || typeof html !== 'string') {
    throw new Error("This response sheet format isn't supported yet");
  }

  const rollMatch = html.match(/Roll\s*Number\s*<\/td>\s*<td[^>]*>\s*([^<\s]+)/i);
  const candidate = rollMatch ? { roll: rollMatch[1].trim() } : undefined;

  const sections: ParsedSection[] = [];
  const sectionRegex = /<div[^>]*class="[^"]*section-cntnr[^"]*"[^>]*>([\s\S]*?)(?=<div[^>]*class="[^"]*section-cntnr[^"]*"|$)/gi;
  let secMatch: RegExpExecArray | null;

  while ((secMatch = sectionRegex.exec(html)) !== null) {
    const block = secMatch[1];
    const nameMatch = block.match(/class="[^"]*section-lbl[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
    const name = nameMatch ? nameMatch[1].replace(/<[^>]+>/g, '').trim() : `Section ${sections.length + 1}`;

    const questions: ParsedQuestion[] = [];
    const qRegex = /<div[^>]*class="[^"]*question-pnl[^"]*"[^>]*>([\s\S]*?)(?=<div[^>]*class="[^"]*question-pnl[^"]*"|$)/gi;
    let qMatch: RegExpExecArray | null;

    while ((qMatch = qRegex.exec(block)) !== null) {
      const qBlock = qMatch[1];
      const idMatch = qBlock.match(/Question\s*ID\s*:?\s*<\/td>\s*<td[^>]*>\s*([^<\s]+)/i);
      const statusMatch = qBlock.match(/Status\s*:?\s*<\/td>\s*<td[^>]*>\s*([^<]+)/i);
      const chosenMatch = qBlock.match(/Chosen\s*Option\s*:?\s*<\/td>\s*<td[^>]*>\s*([^<\s]+)/i);
      const rightMatch = qBlock.match(/class="[^"]*rightAns[^"]*"[^>]*>\s*([1-4A-D])[\.\)]/i);

      const id = idMatch ? idMatch[1].trim() : `q-${questions.length + 1}`;
      const status = statusMatch ? statusMatch[1].trim() : 'Unknown';
      const chosenRaw = chosenMatch ? chosenMatch[1].trim().toUpperCase() : '';
      const chosen = NUM_TO_LETTER[chosenRaw] ?? null;
      const correctRaw = rightMatch ? rightMatch[1].trim().toUpperCase() : '';
      const correct = NUM_TO_LETTER[correctRaw] ?? null;

      questions.push({ id, chosen, correct, status });
    }

    if (questions.length > 0) {
      sections.push({ name, questions });
    }
  }

  if (sections.length === 0) {
    throw new Error("This response sheet format isn't supported yet");
  }

  return { candidate, sections };
}
