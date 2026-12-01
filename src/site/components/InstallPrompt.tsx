import * as React from 'react';
import { useEffect, useState } from 'react';
import { BRAND } from '../lib/brand';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_KEY = 'install:dismissedAt';
const VISIT_KEY = 'install:visitCount';
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

export interface InstallPromptProps {
  /** Force-show on /mobile-app/ or after a completed activity. */
  afterActivity?: boolean;
  alwaysShow?: boolean;
}

export const InstallPrompt: React.FC<InstallPromptProps> = ({
  afterActivity = false,
  alwaysShow = false,
}) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIos, setIsIos] = useState(false);
  const [visible, setVisible] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    // Never show on the CBT exam screen
    if (window.location.pathname.includes('/mock/test')) return;

    // Already standalone PWA
    if (window.matchMedia?.('(display-mode: standalone)').matches) return;

    // Check 30-day dismissal
    try {
      const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || '0');
      if (!alwaysShow && dismissedAt && Date.now() - dismissedAt < THIRTY_DAYS_MS) {
        return;
      }
      const visits = Number(localStorage.getItem(VISIT_KEY) || '0') + 1;
      localStorage.setItem(VISIT_KEY, String(visits));

      const ua = navigator.userAgent || '';
      const ios = /iPad|iPhone|iPod/.test(ua) && !(window as unknown as { MSStream?: unknown }).MSStream;
      setIsIos(ios);

      if (alwaysShow || afterActivity || visits >= 2) {
        if (ios) setVisible(true);
      }
    } catch {
      // ignore storage errors
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      try {
        const visits = Number(localStorage.getItem(VISIT_KEY) || '1');
        const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || '0');
        const notDismissed = alwaysShow || !dismissedAt || Date.now() - dismissedAt >= THIRTY_DAYS_MS;
        if (notDismissed && (alwaysShow || afterActivity || visits >= 2)) {
          setVisible(true);
        }
      } catch {
        // ignore
      }
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, [afterActivity, alwaysShow]);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstalled(true);
      setVisible(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (installed || !visible) return null;
  if (!deferredPrompt && !isIos) return null;

  return (
    <aside
      className="install-prompt p-4 rounded-[var(--r-lg)] border border-[var(--brand)] bg-[var(--surface-2)] flex flex-wrap items-center justify-between gap-3 mt-4"
      aria-label={`Install ${BRAND.name} app`}
    >
      <div>
        <p className="text-sm font-bold text-[var(--text)]">
          Install {BRAND.name} for offline practice
        </p>
        {isIos ? (
          <p className="text-xs text-[var(--text-2)]">
            Tap <strong>Share</strong> in Safari, then choose <strong>Add to Home Screen</strong>.
          </p>
        ) : (
          <p className="text-xs text-[var(--text-2)]">
            Fast, lightweight app with your bookmarks and mock history saved on-device.
          </p>
        )}
      </div>
      <div className="flex items-center gap-2">
        {deferredPrompt && (
          <button
            type="button"
            onClick={handleInstall}
            className="px-3 py-1.5 rounded-[var(--r-sm)] text-xs font-semibold bg-[var(--brand)] text-white hover:opacity-90"
          >
            Install App
          </button>
        )}
        <button
          type="button"
          onClick={handleDismiss}
          className="px-2.5 py-1.5 rounded-[var(--r-sm)] text-xs font-medium border border-[var(--border)] text-[var(--text-2)] hover:text-[var(--text)]"
        >
          Not now
        </button>
      </div>
    </aside>
  );
};
