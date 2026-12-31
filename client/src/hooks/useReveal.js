import { useEffect, useRef } from 'react';

/** Fades an element in when it scrolls into view. Add the returned ref to it. */
export function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!element || reduced || !('IntersectionObserver' in window)) return undefined;

    element.classList.add('reveal');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('reveal-visible');
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -60px 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
}
