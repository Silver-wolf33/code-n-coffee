import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/** Which navbar item should be highlighted? Returns a section id or ''. */
export function useActiveSection() {
  const { pathname } = useLocation();
  const [section, setSection] = useState('');

  useEffect(() => {
    if (pathname !== '/') return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = '';
      document.querySelectorAll('main section[id]').forEach((element) => {
        if (element.getBoundingClientRect().top <= line) current = element.id;
      });
      // The last section may be too short to reach the line.
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom && document.getElementById('contact')) current = 'contact';
      setSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (pathname === '/about') return 'about';
  if (pathname.startsWith('/projects/')) return 'projects';
  return pathname === '/' ? section : null;
}
