import { useEffect, useState } from 'react';
import styles from './Hero.module.css';

// Speeds in milliseconds. A bigger number is slower.
const TYPE_DELAY = 130; // between typed letters
const DELETE_DELAY = 70; // between deleted letters
const HOLD_DELAY = 2600; // how long a finished role stays still
const NEXT_DELAY = 600; // pause before the next role starts

export default function Typewriter({ words }) {
  const [{ word, length, deleting }, setState] = useState({ word: 0, length: 0, deleting: false });
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const full = words[word];

  useEffect(() => {
    if (still) return undefined;
    const atEnd = !deleting && length === full.length;
    const empty = deleting && length === 0;
    const delay = atEnd ? HOLD_DELAY : empty ? NEXT_DELAY : deleting ? DELETE_DELAY : TYPE_DELAY;
    const timer = setTimeout(() => {
      if (atEnd) setState({ word, length, deleting: true });
      else if (empty) setState({ word: (word + 1) % words.length, length: 0, deleting: false });
      else setState({ word, deleting, length: length + (deleting ? -1 : 1) });
    }, delay);
    return () => clearTimeout(timer);
  }, [word, length, deleting, full, words.length, still]);

  return (
    <p className={styles.title}>
      <span className="visually-hidden">{words.join(', ')}</span>
      {/* Screen readers get the list above, not every keystroke. */}
      <span aria-hidden="true">
        <span className={styles.gradient}>{still ? words[0] : full.slice(0, length)}</span>
        {!still && <span className={styles.cursor} />}
      </span>
    </p>
  );
}
