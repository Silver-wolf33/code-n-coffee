import { CalendarDays, GraduationCap } from 'lucide-react';
import styles from './EducationCard.module.css';

export default function EducationCard({ entry }) {
  return (
    <li className={`card card-hover ${styles.card} ${entry.placeholder ? styles.placeholder : ''}`}>
      <div className={styles.ring}>
        <div className={styles.logo}>
          {entry.logo ? (
            <img src={entry.logo} alt={`${entry.institution} logo`} loading="lazy" width="112" height="112" style={{ padding: entry.logoPadding }} />
          ) : (
            <GraduationCap size={46} aria-hidden="true" />
          )}
        </div>
      </div>
      <h3 className={styles.degree}>{entry.degree}</h3>
      <p>{entry.institution}</p>
      <p className={styles.period}><CalendarDays size={16} aria-hidden="true" /> {entry.period}</p>
      {entry.status && <span className="tag tag-accent">{entry.status}</span>}
    </li>
  );
}
