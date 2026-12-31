import TechIcon from '../shared/TechIcon';
import styles from './SkillCard.module.css';

export default function SkillCard({ skill }) {
  return (
    <li className={`card card-hover ${styles.card}`}>
      <span className={styles.icon}><TechIcon name={skill.icon} size={30} /></span>
      <h3 className={styles.name}>{skill.name}</h3>
      {skill.description && <p className={styles.description}>{skill.description}</p>}
      {skill.level && <span className="tag tag-accent">{skill.level}</span>}
    </li>
  );
}
