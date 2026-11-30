import { getSubjects, getTopics } from '../../../engine/catalog';
import type { Subject } from '../../types/subject';
import type { Topic } from '../../types/topic';

export const subjectApi = {
  getSubjects: async (
    examSlug?: string,
    stageSlug?: string,
    paperSlug?: string
  ): Promise<Subject[]> => {
    return getSubjects(examSlug, stageSlug, paperSlug);
  },

  getTopics: async (subjectId: string, examSlug?: string): Promise<Topic[]> => {
    return getTopics(subjectId, examSlug);
  },
};
