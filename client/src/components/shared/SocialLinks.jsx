import TechIcon from './TechIcon';
import { socialLinks } from '../../data/socialLinks';
import styles from './SocialLinks.module.css';

export default function SocialLinks({ showLabels = false }) {
  return (
    <ul className={styles.list} aria-label="Social links">
      {socialLinks.map((link) => {
        const external = link.url.startsWith('http');
        return (
          <li key={link.label}>
            <a
              href={link.url}
              className={showLabels ? styles.labelled : styles.round}
              aria-label={showLabels ? undefined : link.label}
              title={link.label}
              {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            >
              <TechIcon name={link.icon} size={18} />
              {showLabels && link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
