import { GraduationCap } from 'lucide-react';
import SectionHeading from '../../components/shared/SectionHeading';
import EducationCard from '../../components/cards/EducationCard';
import { useReveal } from '../../hooks/useReveal';
import { education } from '../../data/education';
import styles from './Education.module.css';

export default function Education() {
  const ref = useReveal();
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div ref={ref} className="container">
        <SectionHeading
          id="education-title"
          label="background"
          title={<span className={styles.title}><GraduationCap aria-hidden="true" /> Education</span>}
        />
        <ul className={styles.grid}>
          {education.map((entry) => <EducationCard key={entry.id} entry={entry} />)}
        </ul>
      </div>
    </section>
  );
}
