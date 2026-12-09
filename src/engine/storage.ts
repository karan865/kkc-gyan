import { createStore, get as idbGet, set as idbSet } from 'idb-keyval';
import { daysBetweenKeys, todayKey } from './dates';
import type {
  DailyPlan,
  MarkedQuestion,
  MockSession,
  PracticeSetRecord,
  QuestionAttempt,
  QuestionRevision,
  StorageMeta,
  StudyStreak,
} from './types';

export const STORAGE_KEYS = {
  ATTEMPTS: 'v1:attempts',
  REVISIONS: 'v1:revisions',
  MARKED: 'v1:marked',
  MOCK_SESSIONS: 'v1:mockSessions',
  PRACTICE_SETS: 'v1:practiceSets',
  PLANS: 'v1:plans',
  STREAK: 'v1:streak',
  META: 'v1:meta',
} as const;

export const PREF_KEYS = {
  EXAM_SLUG: '@selected_exam_slug',
  LANGUAGE: '@preferred_language',
} as const;

export interface StorageBackend {
  get<T>(key: string): Promise<T | undefined>;
  set<T>(key: string, value: T): Promise<void>;
}

const DEFAULT_STREAK: StudyStreak = {
  currentStreak: 0,
  longestStreak: 0,
  lastCompletedDate: null,
  totalCompletedDays: 0,
};

const CURRENT_SCHEMA_VERSION = 1;

interface StorageState {
  [STORAGE_KEYS.ATTEMPTS]: QuestionAttempt[];
  [STORAGE_KEYS.REVISIONS]: Record<string, QuestionRevision>;
  [STORAGE_KEYS.MARKED]: Record<string, MarkedQuestion>;
  [STORAGE_KEYS.MOCK_SESSIONS]: Record<string, MockSession>;
  [STORAGE_KEYS.PRACTICE_SETS]: Record<string, PracticeSetRecord>;
  [STORAGE_KEYS.PLANS]: Record<string, DailyPlan>;
  [STORAGE_KEYS.STREAK]: StudyStreak;
  [STORAGE_KEYS.META]: StorageMeta;
}

function createEmptyState(): StorageState {
  const now = new Date().toISOString();
  return {
    [STORAGE_KEYS.ATTEMPTS]: [],
    [STORAGE_KEYS.REVISIONS]: {},
    [STORAGE_KEYS.MARKED]: {},
    [STORAGE_KEYS.MOCK_SESSIONS]: {},
    [STORAGE_KEYS.PRACTICE_SETS]: {},
    [STORAGE_KEYS.PLANS]: {},
    [STORAGE_KEYS.STREAK]: { ...DEFAULT_STREAK },
    [STORAGE_KEYS.META]: {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      createdAt: now,
      lastOpenedAt: now,
    },
  };
}

let cache: StorageState = createEmptyState();
let initialized = false;
let initPromise: Promise<void> | null = null;
let customBackend: StorageBackend | null = null;
let backendMode: 'idb' | 'localStorage' | 'memory' = 'idb';
let shownMemoryToast = false;
let channel: BroadcastChannel | null = null;

const LS_PREFIX = 'ssc_kv:';

function showMemoryWarningToast() {
  if (shownMemoryToast || typeof document === 'undefined') return;
  shownMemoryToast = true;
  try {
    const toast = document.createElement('div');
    toast.setAttribute('role', 'status');
    toast.textContent = "Progress won't be saved in this browser mode";
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '16px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: '#1e293b',
      color: '#fde68a',
      border: '1px solid #f59e0b',
      borderRadius: '10px',
      padding: '10px 16px',
      fontSize: '13px',
      fontWeight: '600',
      zIndex: '99999',
      boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
    });
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
  } catch {
    // Non-DOM environment
  }
}

let idbStore: ReturnType<typeof createStore> | null = null;

function hasIndexedDB(): boolean {
  try {
    return typeof indexedDB !== 'undefined' && indexedDB !== null;
  } catch {
    return false;
  }
}

function hasLocalStorage(): boolean {
  try {
    return typeof localStorage !== 'undefined' && localStorage !== null;
  } catch {
    return false;
  }
}

function getIdbStore() {
  if (!idbStore) {
    idbStore = createStore('ssc-practice', 'kv');
  }
  return idbStore;
}

function createDefaultBackend(): StorageBackend {
  return {
    async get<T>(key: string): Promise<T | undefined> {
      if (backendMode === 'idb') {
        if (hasIndexedDB()) {
          try {
            return await idbGet<T>(key, getIdbStore());
          } catch {
            backendMode = 'localStorage';
          }
        } else {
          backendMode = 'localStorage';
        }
      }
      if (backendMode === 'localStorage') {
        if (hasLocalStorage()) {
          try {
            const raw = localStorage.getItem(LS_PREFIX + key);
            return raw ? (JSON.parse(raw) as T) : undefined;
          } catch {
            backendMode = 'memory';
            showMemoryWarningToast();
          }
        } else {
          backendMode = 'memory';
          showMemoryWarningToast();
        }
      }
      return undefined;
    },
    async set<T>(key: string, value: T): Promise<void> {
      if (backendMode === 'idb') {
        if (hasIndexedDB()) {
          try {
            await idbSet(key, value, getIdbStore());
            return;
          } catch {
            backendMode = 'localStorage';
          }
        } else {
          backendMode = 'localStorage';
        }
      }
      if (backendMode === 'localStorage') {
        if (hasLocalStorage()) {
          try {
            localStorage.setItem(LS_PREFIX + key, JSON.stringify(value));
            return;
          } catch {
            backendMode = 'memory';
            showMemoryWarningToast();
          }
        } else {
          backendMode = 'memory';
          showMemoryWarningToast();
        }
      } else if (backendMode === 'memory') {
        showMemoryWarningToast();
      }
    },
  };
}

function getBackend(): StorageBackend {
  return customBackend || createDefaultBackend();
}

function migrate(state: StorageState): StorageState {
  if (!state[STORAGE_KEYS.META]) {
    const now = new Date().toISOString();
    state[STORAGE_KEYS.META] = {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      createdAt: now,
      lastOpenedAt: now,
    };
  }
  state[STORAGE_KEYS.META].schemaVersion = CURRENT_SCHEMA_VERSION;
  state[STORAGE_KEYS.META].lastOpenedAt = new Date().toISOString();
  return state;
}

function pruneState(state: StorageState) {
  // Keep latest 30 mockSessions, pruning older COMPLETED sessions
  const sessions = Object.values(state[STORAGE_KEYS.MOCK_SESSIONS]);
  if (sessions.length > 30) {
    const completed = sessions
      .filter((s) => s.status === 'COMPLETED')
      .sort((a, b) => (a.updatedAt || '').localeCompare(b.updatedAt || ''));
    let excess = sessions.length - 30;
    for (const s of completed) {
      if (excess <= 0) break;
      delete state[STORAGE_KEYS.MOCK_SESSIONS][s.sessionId];
      excess--;
    }
  }

  // Prune plans older than 60 days
  const today = todayKey();
  for (const [k, plan] of Object.entries(state[STORAGE_KEYS.PLANS])) {
    if (plan.dateKey && daysBetweenKeys(plan.dateKey, today) > 60) {
      delete state[STORAGE_KEYS.PLANS][k];
    }
  }
}

function setupBroadcastChannel() {
  if (channel || typeof BroadcastChannel === 'undefined') return;
  try {
    channel = new BroadcastChannel('ssc-practice');
    channel.onmessage = () => {
      // Invalidate & re-read from storage when another tab writes
      initialized = false;
      initPromise = null;
      void initStorage();
    };
  } catch {
    // BroadcastChannel unavailable
  }
}

function notifyOtherTabs() {
  try {
    channel?.postMessage({ type: 'invalidate', at: Date.now() });
  } catch {
    // Ignore
  }
}

export async function initStorage(): Promise<void> {
  if (initialized) return;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    setupBroadcastChannel();
    const backend = getBackend();
    const empty = createEmptyState();
    const loaded: StorageState = {
      [STORAGE_KEYS.ATTEMPTS]: (await backend.get(STORAGE_KEYS.ATTEMPTS)) ?? empty[STORAGE_KEYS.ATTEMPTS],
      [STORAGE_KEYS.REVISIONS]: (await backend.get(STORAGE_KEYS.REVISIONS)) ?? empty[STORAGE_KEYS.REVISIONS],
      [STORAGE_KEYS.MARKED]: (await backend.get(STORAGE_KEYS.MARKED)) ?? empty[STORAGE_KEYS.MARKED],
      [STORAGE_KEYS.MOCK_SESSIONS]: (await backend.get(STORAGE_KEYS.MOCK_SESSIONS)) ?? empty[STORAGE_KEYS.MOCK_SESSIONS],
      [STORAGE_KEYS.PRACTICE_SETS]: (await backend.get(STORAGE_KEYS.PRACTICE_SETS)) ?? empty[STORAGE_KEYS.PRACTICE_SETS],
      [STORAGE_KEYS.PLANS]: (await backend.get(STORAGE_KEYS.PLANS)) ?? empty[STORAGE_KEYS.PLANS],
      [STORAGE_KEYS.STREAK]: (await backend.get(STORAGE_KEYS.STREAK)) ?? empty[STORAGE_KEYS.STREAK],
      [STORAGE_KEYS.META]: (await backend.get(STORAGE_KEYS.META)) ?? empty[STORAGE_KEYS.META],
    };
    cache = migrate(loaded);
    pruneState(cache);
    initialized = true;
    await backend.set(STORAGE_KEYS.META, cache[STORAGE_KEYS.META]);
  })();

  return initPromise;
}

async function ensureInit(): Promise<void> {
  if (!initialized) await initStorage();
}

async function writeKey<K extends keyof StorageState>(key: K, value: StorageState[K]): Promise<void> {
  await ensureInit();
  cache[key] = value;
  try {
    await getBackend().set(key, value);
    notifyOtherTabs();
  } catch {
    // Non-fatal
  }
}

export async function getAttempts(): Promise<QuestionAttempt[]> {
  await ensureInit();
  return cache[STORAGE_KEYS.ATTEMPTS];
}

export async function setAttempts(attempts: QuestionAttempt[]): Promise<void> {
  await writeKey(STORAGE_KEYS.ATTEMPTS, attempts);
}

export async function getRevisions(): Promise<Record<string, QuestionRevision>> {
  await ensureInit();
  return cache[STORAGE_KEYS.REVISIONS];
}

export async function setRevisions(revisions: Record<string, QuestionRevision>): Promise<void> {
  await writeKey(STORAGE_KEYS.REVISIONS, revisions);
}

export async function getMarkedMap(): Promise<Record<string, MarkedQuestion>> {
  await ensureInit();
  return cache[STORAGE_KEYS.MARKED];
}

export async function setMarkedMap(marked: Record<string, MarkedQuestion>): Promise<void> {
  await writeKey(STORAGE_KEYS.MARKED, marked);
}

export async function getMockSessions(): Promise<Record<string, MockSession>> {
  await ensureInit();
  return cache[STORAGE_KEYS.MOCK_SESSIONS];
}

export async function setMockSessions(sessions: Record<string, MockSession>): Promise<void> {
  cache[STORAGE_KEYS.MOCK_SESSIONS] = sessions;
  pruneState(cache);
  await writeKey(STORAGE_KEYS.MOCK_SESSIONS, cache[STORAGE_KEYS.MOCK_SESSIONS]);
}

export async function getPracticeSetMap(): Promise<Record<string, PracticeSetRecord>> {
  await ensureInit();
  return cache[STORAGE_KEYS.PRACTICE_SETS];
}

export async function setPracticeSetMap(
  records: Record<string, PracticeSetRecord>,
): Promise<void> {
  await writeKey(STORAGE_KEYS.PRACTICE_SETS, records);
}

export async function getPlans(): Promise<Record<string, DailyPlan>> {
  await ensureInit();
  return cache[STORAGE_KEYS.PLANS];
}

export async function setPlans(plans: Record<string, DailyPlan>): Promise<void> {
  cache[STORAGE_KEYS.PLANS] = plans;
  pruneState(cache);
  await writeKey(STORAGE_KEYS.PLANS, cache[STORAGE_KEYS.PLANS]);
}

export async function getStreakRecord(): Promise<StudyStreak> {
  await ensureInit();
  return cache[STORAGE_KEYS.STREAK];
}

export async function setStreakRecord(streak: StudyStreak): Promise<void> {
  await writeKey(STORAGE_KEYS.STREAK, streak);
}

export function getSelectedExamPref(): string | null {
  try {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(PREF_KEYS.EXAM_SLUG);
    }
  } catch {
    // Ignore
  }
  return null;
}

export function setSelectedExamPref(slug: string): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(PREF_KEYS.EXAM_SLUG, slug);
    }
  } catch {
    // Ignore
  }
}

export async function exportProgress(): Promise<string> {
  await ensureInit();
  const payload = {
    exportedAt: new Date().toISOString(),
    schemaVersion: CURRENT_SCHEMA_VERSION,
    prefs: {
      examSlug: getSelectedExamPref(),
      language:
        typeof localStorage !== 'undefined' ? localStorage.getItem(PREF_KEYS.LANGUAGE) : null,
    },
    data: {
      attempts: cache[STORAGE_KEYS.ATTEMPTS],
      revisions: cache[STORAGE_KEYS.REVISIONS],
      marked: cache[STORAGE_KEYS.MARKED],
      mockSessions: cache[STORAGE_KEYS.MOCK_SESSIONS],
      practiceSets: cache[STORAGE_KEYS.PRACTICE_SETS],
      plans: cache[STORAGE_KEYS.PLANS],
      streak: cache[STORAGE_KEYS.STREAK],
      meta: cache[STORAGE_KEYS.META],
    },
  };
  return JSON.stringify(payload, null, 2);
}

export async function importProgress(jsonStr: string): Promise<void> {
  const parsed = JSON.parse(jsonStr);
  if (!parsed || !parsed.data) {
    throw new Error('Invalid backup file format.');
  }
  const d = parsed.data;
  await ensureInit();
  await setAttempts(Array.isArray(d.attempts) ? d.attempts : []);
  await setRevisions(d.revisions && typeof d.revisions === 'object' ? d.revisions : {});
  await setMarkedMap(d.marked && typeof d.marked === 'object' ? d.marked : {});
  await setMockSessions(d.mockSessions && typeof d.mockSessions === 'object' ? d.mockSessions : {});
  await setPracticeSetMap(d.practiceSets && typeof d.practiceSets === 'object' ? d.practiceSets : {});
  await setPlans(d.plans && typeof d.plans === 'object' ? d.plans : {});
  await setStreakRecord(d.streak && typeof d.streak === 'object' ? d.streak : { ...DEFAULT_STREAK });
  if (parsed.prefs && typeof localStorage !== 'undefined') {
    try {
      if (parsed.prefs.examSlug) localStorage.setItem(PREF_KEYS.EXAM_SLUG, parsed.prefs.examSlug);
      if (parsed.prefs.language) localStorage.setItem(PREF_KEYS.LANGUAGE, parsed.prefs.language);
    } catch {
      // Ignore
    }
  }
}

export function getStorageMode(): 'idb' | 'localStorage' | 'memory' {
  return backendMode;
}

// Test helpers
export function createInMemoryStorageBackend(): StorageBackend {
  const map = new Map<string, unknown>();
  return {
    async get<T>(key: string): Promise<T | undefined> {
      return map.get(key) as T | undefined;
    },
    async set<T>(key: string, value: T): Promise<void> {
      map.set(key, structuredClone(value));
    },
  };
}

export function resetStorageForTests(backend?: StorageBackend) {
  customBackend = backend || createInMemoryStorageBackend();
  backendMode = 'idb';
  cache = createEmptyState();
  initialized = false;
  initPromise = null;
}
