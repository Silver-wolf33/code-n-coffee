import { useEffect, useState } from 'react';
import styles from './Footer.module.css';

const zone = 'Asia/Dhaka';
const time = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
const date = new Intl.DateTimeFormat('en-US', { timeZone: zone, weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

export default function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  // role="timer" is not announced on every change.
  return (
    <p className={styles.clock} role="timer" aria-label="Current time in Bangladesh">
      <strong>{time.format(now)}</strong>
      <span aria-hidden="true">|</span>
      <span>{date.format(now)}</span>
    </p>
  );
}
