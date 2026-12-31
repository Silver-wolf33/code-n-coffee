import Clock from './Clock';
import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';
import { visibleNavigation } from '../../data/siteConfig';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.about}>
          <p className={styles.brand}>{profile.brand}</p>
          <p>{profile.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul>
            {visibleNavigation.map((item) => <li key={item.label}><Link to={item.to}>{item.label}</Link></li>)}
          </ul>
        </nav>
        <Clock />
        <p className={styles.copy}>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
      </div>
    </footer>
  );
}
