import { buildUrl, type ScreenName } from './routes';
import type { RootStackParamList } from '../mobile/navigation/types';

export interface AppNavigation {
  navigate: <T extends ScreenName>(name: T, params?: RootStackParamList[T]) => void;
  replace: <T extends ScreenName>(name: T, params?: RootStackParamList[T]) => void;
  goBack: () => void;
  reset: (state: { index?: number; routes: Array<{ name: ScreenName; params?: any }> }) => void;
  setOptions: (_options: Record<string, any>) => void;
  addListener: (_event: string, _cb: () => void) => () => void;
}

export function createNavigation(): AppNavigation {
  return {
    navigate(name, params) {
      if (typeof window === 'undefined') return;
      window.location.assign(buildUrl(name, params));
    },
    replace(name, params) {
      if (typeof window === 'undefined') return;
      window.location.replace(buildUrl(name, params));
    },
    goBack() {
      if (typeof window === 'undefined') return;
      const sameOriginReferrer =
        document.referrer && document.referrer.startsWith(window.location.origin);
      if (window.history.length > 1 && sameOriginReferrer) {
        window.history.back();
      } else {
        window.location.assign('/home');
      }
    },
    reset(state) {
      if (typeof window === 'undefined') return;
      const first = state?.routes?.[0];
      if (first) {
        window.location.replace(buildUrl(first.name, first.params));
      } else {
        window.location.replace('/home');
      }
    },
    setOptions() {
      // Handled by ScreenHost
    },
    addListener() {
      return () => {};
    },
  };
}
