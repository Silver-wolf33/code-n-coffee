import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import styles from './BackHome.module.css';

// Defaults to "Back to home". showLabel keeps the text visible on phones too.
export default function BackHome({ to = '/', label = 'Back to home', showLabel = false }) {
  return (
    <Link to={to} className={`${styles.back} ${showLabel ? styles.keepLabel : ''}`}>
      <ArrowLeft size={18} aria-hidden="true" /> <span className={styles.label}>{label}</span>
    </Link>
  );
}
