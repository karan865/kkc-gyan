export function orderQuestionsByIds<T extends { _id: string }>(
  ids: string[],
  questions: T[],
): T[] {
  const byId = new Map<string, T>();
  for (const q of questions) {
    byId.set(q._id, q);
  }
  const ordered: T[] = [];
  for (const id of ids) {
    const q = byId.get(id);
    if (q) ordered.push(q);
  }
  return ordered;
}
