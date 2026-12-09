import { JPSC_SYLLABUS_BUNDLE, type JpscPaperId } from '../../data/jpscSyllabus';
import { SyllabusExplorer, type PracticeSelectionPayload } from './SyllabusExplorer';

export type { PracticeSelectionPayload };

export interface JpscSyllabusExplorerProps {
  initialPaper?: JpscPaperId;
  topicQuestionCounts?: Record<string, number>;
  subjectQuestionCounts?: Record<string, number>;
  onPracticeClick?: (payload: PracticeSelectionPayload) => void;
  className?: string;
}

export function JpscSyllabusExplorer(props: JpscSyllabusExplorerProps) {
  return <SyllabusExplorer bundle={JPSC_SYLLABUS_BUNDLE} {...props} />;
}
