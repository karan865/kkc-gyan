import { useEffect } from 'react';

export function useFocusEffect(callback: () => void | (() => void)): void {
  useEffect(() => {
    let cleanup = callback();

    const onPageShow = () => {
      if (typeof cleanup === 'function') cleanup();
      cleanup = callback();
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        if (typeof cleanup === 'function') cleanup();
        cleanup = callback();
      }
    };

    window.addEventListener('pageshow', onPageShow);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.removeEventListener('pageshow', onPageShow);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (typeof cleanup === 'function') cleanup();
    };
  }, [callback]);
}
