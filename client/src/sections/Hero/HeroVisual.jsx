// The portrait, layered over a glow, rings and a floor shadow. The layers tilt
// slightly with the mouse; the photo itself is never altered.
import { profile } from '../../data/profile';
import styles from './HeroVisual.module.css';

function tilt(event) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--x', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
  event.currentTarget.style.setProperty('--y', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
}

function reset(event) {
  event.currentTarget.style.removeProperty('--x');
  event.currentTarget.style.removeProperty('--y');
}

export default function HeroVisual() {
  return (
    <div className={styles.wrap} onPointerMove={tilt} onPointerLeave={reset}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.ring} aria-hidden="true" />
      <div className={styles.floor} aria-hidden="true" />
      <img className={styles.photo} src={profile.heroPhoto} alt={`Portrait of ${profile.name}`} width="529" height="1163" fetchPriority="high" />
    </div>
  );
}
