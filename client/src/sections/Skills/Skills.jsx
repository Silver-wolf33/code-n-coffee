import { useRef, useState } from 'react';
import SectionHeading from '../../components/shared/SectionHeading';
import SkillCard from '../../components/cards/SkillCard';
import { useReveal } from '../../hooks/useReveal';
import { skillCategories } from '../../data/skills';
import styles from './Skills.module.css';

export default function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0]?.id);
  const tabs = useRef([]);
  const ref = useReveal();
  const active = skillCategories.find((category) => category.id === activeId);
  if (!active) return null;

  // Arrow keys, Home and End move between tabs.
  const onKeyDown = (event, index) => {
    const last = skillCategories.length - 1;
    const target = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setActiveId(skillCategories[target].id);
    tabs.current[target].focus();
  };

  return (
    <section id="skills" className={`section ${styles.section}`} aria-labelledby="skills-title">
      <div ref={ref} className="container">
        <SectionHeading id="skills-title" label="skill set" title="Tools I build with" align="center">
          Pick a category. Labels show what I am still learning.
        </SectionHeading>

        <div role="tablist" aria-label="Skill categories" className={styles.tabs}>
          {skillCategories.map((category, index) => (
            <button
              key={category.id}
              ref={(element) => { tabs.current[index] = element; }}
              type="button"
              role="tab"
              id={`tab-${category.id}`}
              aria-selected={category.id === activeId}
              aria-controls="skills-panel"
              tabIndex={category.id === activeId ? 0 : -1}
              className={styles.tab}
              onClick={() => setActiveId(category.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div id="skills-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`} tabIndex={0} className={styles.panel}>
          <ul key={active.id} className={styles.cards}>
            {active.skills.map((skill) => <SkillCard key={skill.name} skill={skill} />)}
          </ul>
        </div>
      </div>
    </section>
  );
}
