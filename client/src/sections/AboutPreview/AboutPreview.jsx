import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CodeXml, Compass, Puzzle } from 'lucide-react';
import SectionHeading from '../../components/shared/SectionHeading';
import { useReveal } from '../../hooks/useReveal';
import { about } from '../../data/about';
import { highlights } from '../../data/highlights';
import styles from './AboutPreview.module.css';

const icons = { puzzle: Puzzle, compass: Compass, code: CodeXml, book: BookOpen };

export default function AboutPreview() {
  const ref = useReveal();
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div ref={ref} className="container">
        <div className={styles.intro}>
          <SectionHeading id="about-title" label="about me" title="Learning by building practical things." />
          <div className={styles.text}>
            {about.preview.map((paragraph) => (
              <p key={paragraph}>
                {paragraph.split('**').map((part, index) => (index % 2 ? <strong key={part} className={styles.highlight}>{part}</strong> : part))}
              </p>
            ))}
          </div>
          <Link to="/about" className={`btn btn-primary ${styles.more}`}>
            View More <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className={styles.cards} aria-label="Highlights">
          {highlights.map(({ icon, title, text }) => {
            const Icon = icons[icon] ?? CodeXml;
            return (
              <li key={title} className={`card card-hover ${styles.item}`}>
                <Icon size={26} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
