import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import styles from './Slideshow.module.css';

const DELAY = 2800;
const EDGE = 0.3; // mouse within this share of a side shows that arrow

export default function Slideshow({ slides }) {
  const [index, setIndex] = useState(0);
  const [paused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovered, setHovered] = useState(false); // mouse over
  const [focused, setFocused] = useState(false); // keyboard focus inside
  const [side, setSide] = useState(null); // 'prev' | 'next' | null
  const held = hovered || focused;
  const touchX = useRef(null);
  const total = slides.length;
  const current = slides[index];

  const go = (step) => setIndex((i) => (i + step + total) % total);

  // Auto-advance, right to left. Restarts after every change.
  useEffect(() => {
    if (paused || held) return undefined;
    // An interval, so a tick skipped in a background tab doesn't stop autoplay.
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % total);
    }, DELAY);
    return () => clearInterval(timer);
  }, [index, paused, held, total]);

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') go(-1);
    else if (event.key === 'ArrowRight') go(1);
    else return;
    event.preventDefault();
  };

  return (
    <section
      className={styles.slideshow}
      aria-roledescription="carousel"
      aria-label="CampusConnect screenshots"
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHovered(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
    >
      <div className={styles.frame}>
        <div className={styles.bar} aria-hidden="true"><i /><i /><i /><span>{current.title}</span></div>
        <div
          className={styles.viewport}
          onPointerMove={(e) => {
            if (e.pointerType !== 'mouse') return;
            const box = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - box.left) / box.width;
            setSide(x < EDGE ? 'prev' : x > 1 - EDGE ? 'next' : null);
          }}
          onPointerLeave={() => setSide(null)}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const move = e.changedTouches[0].clientX - (touchX.current ?? e.changedTouches[0].clientX);
            if (Math.abs(move) > 45) go(move < 0 ? 1 : -1);
          }}
        >
          {slides.map((slide, i) => {
            // Shortest way round, so looping never rewinds through every slide.
            let offset = (i - index + total) % total;
            if (offset > total / 2) offset -= total;
            const near = Math.abs(offset) <= 1;
            return (
              <div
                key={slide.src}
                className={`${styles.slide} ${near ? styles.near : ''}`}
                style={{ transform: `translateX(${offset * 100}%)` }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${total}: ${slide.title}`}
                aria-hidden={offset !== 0}
              >
                <img src={slide.src} alt={slide.alt} width="1440" height="1080" loading={near ? 'eager' : 'lazy'} />
              </div>
            );
          })}
          <button type="button" className={`${styles.arrow} ${styles.prev} ${side === 'prev' ? styles.show : ''}`} onClick={() => go(-1)} aria-label="Previous screenshot">
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" className={`${styles.arrow} ${styles.next} ${side === 'next' ? styles.show : ''}`} onClick={() => go(1)} aria-label="Next screenshot">
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <a href={current.src} target="_blank" rel="noopener noreferrer" className={styles.full} aria-label="Open full size" title="Full size">
            <Maximize2 size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      <p className={styles.caption} aria-live={paused ? 'polite' : 'off'}>
        <strong>{current.title}</strong> <span>{index + 1} / {total}</span>
      </p>
    </section>
  );
}
