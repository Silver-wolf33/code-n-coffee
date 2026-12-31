import { Link } from 'react-router-dom';
import BackHome from '../../components/buttons/BackHome';
import SectionHeading from '../../components/shared/SectionHeading';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { about } from '../../data/about';
import { profile } from '../../data/profile';
import styles from './About.module.css';

export default function About() {
  useDocumentTitle('About');

  return (
    <div className={`container ${styles.page}`}>
      <BackHome />
      <SectionHeading as="h1" label="about" title={`About ${profile.name}`}>{about.preview[0].replaceAll('**', '')}</SectionHeading>

      <div className={styles.layout}>
        <aside className={styles.side}>
          <img
            className={styles.photo}
            src={profile.photo ?? profile.photoPlaceholder}
            alt={profile.photo ? `Portrait of ${profile.name}` : 'Placeholder: profile photo coming soon'}
            width="640"
            height="640"
          />
          <ul className="tag-list">
            {about.traits.map((trait) => <li key={trait} className="tag">{trait}</li>)}
          </ul>
          <nav aria-label="On this page" className={styles.toc}>
            {about.sections.map((section) => <Link key={section.id} to={`#${section.id}`}>{section.title}</Link>)}
          </nav>
        </aside>

        <div className={styles.content}>
          {about.sections.map((section) => (
            <article key={section.id} id={section.id} className={`card ${styles.block}`}>
              <div className={styles.blockHead}>
                <h2>{section.title}</h2>
                {about.showDraftLabels && section.draft && <span className="tag">Draft</span>}
              </div>
              {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
              {section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
