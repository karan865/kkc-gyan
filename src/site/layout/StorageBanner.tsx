import * as React from 'react';
import { AlertTriangle } from 'lucide-react';

export function StorageBanner() {
  const [isMemoryMode, setIsMemoryMode] = React.useState(false);

  React.useEffect(() => {
    try {
      if (typeof window !== 'undefined' && (window as any).__SSC_STORAGE_MODE === 'memory') {
        setIsMemoryMode(true);
      }
    } catch {
      // ignore
    }
  }, []);

  if (!isMemoryMode) return null;

  return (
    <aside
      aria-label="Storage status warning"
      className="sticky top-[68px] z-40 flex items-center justify-center gap-2 border-b border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/60 dark:text-amber-200"
    >
      <AlertTriangle className="size-4 shrink-0 text-amber-600 dark:text-amber-400" />
      <span>
        Storage is in private/memory mode — your question progress will not be saved across page reloads.
      </span>
    </aside>
  );
}
