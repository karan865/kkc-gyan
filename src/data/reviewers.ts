export interface ApprovedReviewer {
  name: string;
  date: string;
}

/** Populate a content key only after its matching REVIEW_LOG row is approved. */
export const APPROVED_REVIEWERS: Record<string, ApprovedReviewer> = {};
