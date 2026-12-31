// Right-side section navigation. Wide screens with a mouse: a column of small
// lines that shows labels on hover or keyboard focus. Otherwise: a button that
// opens the same list.
import { useEffect, useRef, useState } from 'react';
import { List, X } from 'lucide-react';
import styles from './SectionRail.module.css';

export default function SectionRail({ items }) {
  const [active, setActive] = useState(items[0].id);
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = Math.min(window.innerHeight * 0.35, 180); // short sections must not hand over early
      let current = items[0].id;
      items.forEach(({ id }) => {
        if (document.getElementById(id)?.getBoundingClientRect().top <= line) current = id;
      });
      // The last section may be too short to reach the line.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = items.at(-1).id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (event) => {
      if (!navRef.current.contains(event.target)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const jump = (event, id) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const target = document.getElementById(id);
    target.focus({ preventScroll: true });
    target.scrollIntoView(); // smooth unless reduced motion is preferred (global CSS)
    window.history.replaceState(window.history.state, '', `#${id}`);
    setOpen(false);
  };

  return (
    <nav ref={navRef} className={styles.rail} aria-label="Case study sections">
      <button ref={toggleRef} type="button" className={styles.toggle} aria-expanded={open} aria-controls="case-sections"
        aria-label={open ? 'Close section list' : 'Open section list'} onClick={() => setOpen((v) => !v)}>
        {open ? <X size={20} aria-hidden="true" /> : <List size={20} aria-hidden="true" />}
      </button>
      <ul id="case-sections" className={`${styles.list} ${open ? styles.open : ''}`}>
        {items.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className={styles.link} aria-current={active === id ? 'location' : undefined} onClick={(e) => jump(e, id)}>
              <span className={styles.label}>{label}</span>
              <span className={styles.ticks} aria-hidden="true"><i /><i /><i /><i /><i /></span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
