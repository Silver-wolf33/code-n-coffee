import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import styles from './BackToTop.module.css';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const toTop = () => {
    window.scrollTo({ top: 0 }); // smooth unless the visitor prefers reduced motion (CSS)
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <button type="button" className={styles.button} onClick={toTop} aria-label="Back to top">
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}
