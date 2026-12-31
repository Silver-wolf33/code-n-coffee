import { Link } from 'react-router-dom';
import { Coffee } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import styles from './NotFound.module.css';

export default function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <div className={`container ${styles.page}`}>
      <Coffee size={52} aria-hidden="true" />
      <p className="comment">// error 404</p>
      <h1>This cup is empty.</h1>
      <p>The page you asked for does not exist or has moved.</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </div>
  );
}
