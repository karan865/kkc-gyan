import type { Subject } from '../mobile/types/subject';
import type { HierarchyData, HierarchyTopic, ManifestData, WebQuestion } from './types';
import { ApiError } from './errors';

let manifestCache: ManifestData | null = null;
let manifestPromise: Promise<ManifestData> | null = null;

let hierarchyCache: HierarchyData | null = null;
let hierarchyPromise: Promise<HierarchyData> | null = null;

const subjectPromises = new Map<string, Promise<WebQuestion[]>>();
const subjectQuestionsCache = new Map<string, WebQuestion[]>();
const questionsById = new Map<string, WebQuestion>();

let subjectsBySlug = new Map<string, Subject>();
let topicsBySlug = new Map<string, HierarchyTopic>();
let topicsBySubject = new Map<string, HierarchyTopic[]>();
let subjectsByExam = new Map<string, Subject[]>();

function indexHierarchy(h: HierarchyData) {
  hierarchyCache = h;
  subjectsBySlug = new Map();
  topicsBySlug = new Map();
  topicsBySubject = new Map();
  subjectsByExam = new Map();

  for (const s of h.subjects) {
    subjectsBySlug.set(s.slug, s);
    const examSlug = typeof s.examId === 'string' ? s.examId : s.examId?.slug || '';
    if (examSlug) {
      if (!subjectsByExam.has(examSlug)) subjectsByExam.set(examSlug, []);
      subjectsByExam.get(examSlug)!.push(s);
    }
  }
  for (const t of h.topics) {
    topicsBySlug.set(t.slug, t);
    if (!topicsBySubject.has(t.subjectId)) topicsBySubject.set(t.subjectId, []);
    topicsBySubject.get(t.subjectId)!.push(t);
  }
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new ApiError(`Failed to load ${url} (${res.status})`, res.status);
  }
  return (await res.json()) as T;
}

export async function loadManifest(): Promise<ManifestData> {
  if (manifestCache) return manifestCache;
  if (!manifestPromise) {
    manifestPromise = fetchJson<ManifestData>('/data/manifest.json')
      .then((m) => {
        manifestCache = m;
        return m;
      })
      .catch((err) => {
        manifestPromise = null;
        throw err;
      });
  }
  return manifestPromise;
}

export function getCachedManifest(): ManifestData | null {
  return manifestCache;
}

export async function loadHierarchy(): Promise<HierarchyData> {
  if (hierarchyCache) return hierarchyCache;
  if (!hierarchyPromise) {
    hierarchyPromise = (async () => {
      let versionSuffix = '';
      try {
        const m = await loadManifest();
        if (m?.version) versionSuffix = `?v=${encodeURIComponent(m.version)}`;
      } catch {
        // Proceed without manifest cache buster if manifest unavailable
      }
      const h = await fetchJson<HierarchyData>(`/data/hierarchy.json${versionSuffix}`);
      indexHierarchy(h);
      return h;
    })().catch((err) => {
      hierarchyPromise = null;
      throw err;
    });
  }
  return hierarchyPromise;
}

export function getCachedHierarchy(): HierarchyData | null {
  return hierarchyCache;
}

export function getSubjectBySlug(slug: string): Subject | undefined {
  return subjectsBySlug.get(slug);
}

export function getTopicBySlug(slug: string): HierarchyTopic | undefined {
  return topicsBySlug.get(slug);
}

export function getTopicsForSubjectSync(subjectSlug: string): HierarchyTopic[] {
  return topicsBySubject.get(subjectSlug) || [];
}

export function getSubjectsForExamSync(examSlug: string): Subject[] {
  return subjectsByExam.get(examSlug) || [];
}

export async function loadSubjectQuestions(subjectSlug: string): Promise<WebQuestion[]> {
  if (subjectQuestionsCache.has(subjectSlug)) {
    return subjectQuestionsCache.get(subjectSlug)!;
  }
  if (!subjectPromises.has(subjectSlug)) {
    const promise = (async () => {
      await loadHierarchy();
      const sub = subjectsBySlug.get(subjectSlug);
      if (sub && (sub.totalQuestions ?? 0) === 0) {
        subjectQuestionsCache.set(subjectSlug, []);
        return [];
      }
      const manifest = manifestCache;
      const entry = manifest?.perSubject?.[subjectSlug];
      if (manifest && !entry) {
        subjectQuestionsCache.set(subjectSlug, []);
        return [];
      }
      const v = entry?.hash ? `?v=${encodeURIComponent(entry.hash)}` : '';
      const url = entry ? `/data/${entry.file}${v}` : `/data/questions/${subjectSlug}.json`;
      const list = await fetchJson<WebQuestion[]>(url);
      subjectQuestionsCache.set(subjectSlug, list);
      for (const q of list) {
        questionsById.set(q._id, q);
      }
      return list;
    })().catch((err) => {
      subjectPromises.delete(subjectSlug);
      throw err;
    });
    subjectPromises.set(subjectSlug, promise);
  }
  return subjectPromises.get(subjectSlug)!;
}

export async function loadQuestionsForExam(examSlug: string): Promise<WebQuestion[]> {
  await loadHierarchy();
  const subjects = subjectsByExam.get(examSlug) || [];
  const withQs = subjects.filter((s) => (s.totalQuestions ?? 0) > 0);
  const chunks = await Promise.all(withQs.map((s) => loadSubjectQuestions(s.slug)));
  return chunks.flat();
}

export async function loadAllQuestions(): Promise<WebQuestion[]> {
  const h = await loadHierarchy();
  const withQs = h.subjects.filter((s) => (s.totalQuestions ?? 0) > 0);
  const chunks = await Promise.all(withQs.map((s) => loadSubjectQuestions(s.slug)));
  return chunks.flat();
}

export async function getQuestionById(
  questionId: string,
  subjectHint?: string
): Promise<WebQuestion | undefined> {
  const cached = questionsById.get(questionId);
  if (cached) return cached;

  if (subjectHint) {
    await loadSubjectQuestions(subjectHint);
    const found = questionsById.get(questionId);
    if (found) return found;
  }

  // Fallback: load remaining subjects until found
  const h = await loadHierarchy();
  for (const s of h.subjects) {
    if ((s.totalQuestions ?? 0) === 0 || subjectQuestionsCache.has(s.slug)) continue;
    await loadSubjectQuestions(s.slug);
    const found = questionsById.get(questionId);
    if (found) return found;
  }
  return undefined;
}

export async function getQuestionsByIds(
  ids: string[],
  subjectHints: string[] = []
): Promise<Map<string, WebQuestion>> {
  const result = new Map<string, WebQuestion>();
  const missing: string[] = [];

  for (const id of ids) {
    const q = questionsById.get(id);
    if (q) result.set(id, q);
    else missing.push(id);
  }

  if (missing.length > 0 && subjectHints.length > 0) {
    const uniqueHints = [...new Set(subjectHints)];
    await Promise.all(uniqueHints.map((s) => loadSubjectQuestions(s)));
    for (const id of missing) {
      const q = questionsById.get(id);
      if (q) result.set(id, q);
    }
  }

  const stillMissing = ids.filter((id) => !result.has(id));
  if (stillMissing.length > 0) {
    const h = await loadHierarchy();
    for (const s of h.subjects) {
      if ((s.totalQuestions ?? 0) === 0 || subjectQuestionsCache.has(s.slug)) continue;
      await loadSubjectQuestions(s.slug);
      let allDone = true;
      for (const id of stillMissing) {
        const q = questionsById.get(id);
        if (q) result.set(id, q);
        else allDone = false;
      }
      if (allDone) break;
    }
  }

  return result;
}

// Test helpers
export function setTestData(
  hierarchy: HierarchyData,
  questionsBySubject: Record<string, WebQuestion[]>,
  manifest?: ManifestData
) {
  manifestPromise = null;
  hierarchyPromise = null;
  subjectPromises.clear();
  subjectQuestionsCache.clear();
  questionsById.clear();

  indexHierarchy(hierarchy);
  let totalQuestions = 0;
  const perSubject: ManifestData['perSubject'] = {};
  for (const [slug, qs] of Object.entries(questionsBySubject)) {
    subjectQuestionsCache.set(slug, qs);
    for (const q of qs) questionsById.set(q._id, q);
    totalQuestions += qs.length;
    perSubject[slug] = { count: qs.length, file: `questions/${slug}.json`, hash: 'test' };
  }
  manifestCache = manifest || {
    version: hierarchy.version || 'test',
    builtAt: new Date().toISOString(),
    totalQuestions,
    perSubject,
  };
}

export function resetDataForTests() {
  manifestCache = null;
  manifestPromise = null;
  hierarchyCache = null;
  hierarchyPromise = null;
  subjectPromises.clear();
  subjectQuestionsCache.clear();
  questionsById.clear();
  subjectsBySlug.clear();
  topicsBySlug.clear();
  topicsBySubject.clear();
  subjectsByExam.clear();
}
