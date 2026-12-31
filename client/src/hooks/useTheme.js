import { useCallback, useSyncExternalStore } from 'react';

const listeners = new Set();
const read = () => document.documentElement.getAttribute('data-theme') || 'dark';

function apply(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read);

  const toggleTheme = useCallback(() => {
    const next = read() === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('cnc-theme', next);
    } catch {
      /* the choice just won't be remembered */
    }
    apply(next);
  }, []);

  return { theme, toggleTheme };
}
