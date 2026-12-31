import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import styles from './BackHome.module.css';

export default function BackHome() {
  return (
    <Link to="/" className={styles.back}>
      <ArrowLeft size={18} aria-hidden="true" /> <span className={styles.label}>Back to home</span>
    </Link>
  );
}
