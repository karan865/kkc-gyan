import { initStorage } from '../../engine/storage';
import { loadHierarchy } from '../../engine/data';

let bootstrapPromise: Promise<void> | null = null;

/**
 * Single memoized bootstrap promise for all React islands on a page.
 * Initializes storage (IndexedDB / localStorage) and hierarchy.
 */
export function bootstrap(): Promise<void> {
  if (!bootstrapPromise) {
    bootstrapPromise = (async () => {
      await initStorage();
      try {
        await loadHierarchy();
      } catch (e) {
        console.warn('[bootstrap] Hierarchy preload deferred or failed', e);
      }
    })();
  }
  return bootstrapPromise;
}
