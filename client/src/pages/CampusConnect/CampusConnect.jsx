// The CampusConnect case study. Text and screenshots live in data/campusconnect.js.
// Other projects keep using the generic template in pages/ProjectDetails.
import {
  Bot, Building2, CalendarDays, Cable, CircleDollarSign, Database, ExternalLink, FlaskConical, Hash, KanbanSquare,
  KeyRound, MonitorSmartphone, Network, ShieldCheck, Target, Trophy,
} from 'lucide-react';
import { FaCss3Alt, FaGitAlt, FaGithub, FaHtml5, FaJs, FaNodeJs } from 'react-icons/fa6';
import { SiSqlite } from 'react-icons/si';
import BackHome from '../../components/buttons/BackHome';
import * as content from '../../data/campusconnect';
import { useReveal } from '../../hooks/useReveal';
import SectionRail from './SectionRail';
import Slideshow from './Slideshow';
import styles from './CampusConnect.module.css';

const ICONS = {
  html: FaHtml5, css: FaCss3Alt, js: FaJs, node: FaNodeJs, api: Cable, sqlite: SiSqlite, database: Database,
  git: FaGitAlt, rbac: ShieldCheck, session: KeyRound, hash: Hash, responsive: MonitorSmartphone, testing: FlaskConical,
  payment: CircleDollarSign, ai: Bot, industry: Building2, projects: KanbanSquare, reputation: Trophy, ecosystem: Network,
};

// Section ids, in page order. The right-side rail is built from this list.
const SECTIONS = [
  { id: 'thinking', label: 'Thinking Behind It' },
  { id: 'problem', label: 'Problem Statement' },
  { id: 'goals', label: 'Goals & Objectives' },
  { id: 'features', label: 'Key Features' },
  { id: 'technologies', label: 'Technologies Used' },
  { id: 'timeline', label: 'Development Timeline' },
  { id: 'future', label: 'Future Improvements' },
];

function Block({ id, label, children }) {
  const ref = useReveal();
  return (
    <section id={id} ref={ref} className={styles.block} tabIndex={-1} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{label}</h2>
      {children}
    </section>
  );
}

export default function CampusConnect({ project }) {
  const live = project.status === 'Live';
  const [thinking, problem, goals, features, technologies, timeline, future] = SECTIONS;

  return (
    <article className={`container ${styles.page}`}>
      <header>
        <p className="comment">// case study</p>
        <h1>{project.title}</h1>
        <p className={styles.subtitle}>{project.category}</p>
        <p className={`${styles.status} ${live ? styles.live : ''}`}>
          <span aria-hidden="true" /> Website status: <strong>{live ? 'Live' : 'Not Live'}</strong>
        </p>
        <div className={styles.actions}>
          {project.liveUrl ? (
            <a href={project.liveUrl} className={`btn btn-primary ${styles.liveButton}`} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={18} aria-hidden="true" /> Live Site
            </a>
          ) : (
            <button type="button" className="btn btn-primary" disabled>Live Site</button>
          )}
          {project.githubUrl ? (
            <a href={project.githubUrl} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
              <FaGithub size={18} aria-hidden="true" /> Source Code
            </a>
          ) : (
            <button type="button" className="btn btn-ghost" disabled aria-describedby="source-note">
              <FaGithub size={18} aria-hidden="true" /> Source Code
            </button>
          )}
        </div>
        {!project.githubUrl && <p id="source-note" className={styles.note}>Source code link not added yet.</p>}
      </header>

      <Slideshow slides={content.screenshots} />

      <div className={styles.blocks}>
        <Block {...thinking}>
          {content.thinking.map((text) => <p key={text}>{text}</p>)}
        </Block>

        <Block {...problem}>
          <p className={styles.statement}>{content.problem}</p>
        </Block>

        <Block {...goals}>
          <ul className={styles.goals}>
            {content.goals.map((goal) => <li key={goal}><Target size={20} aria-hidden="true" /> {goal}</li>)}
          </ul>
        </Block>

        <Block {...features}>
          <dl className={styles.features}>
            {content.features.map(([name, text]) => (
              <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </Block>

        <Block {...technologies}>
          {content.technologies.map(({ group, items }) => (
            <div key={group} className={styles.group}>
              <h3>{group}</h3>
              <ul className={styles.techs}>
                {items.map(([icon, name]) => {
                  const Icon = ICONS[icon];
                  return (
                    <li key={name} tabIndex={0}>
                      <span className={styles.techIcon}><Icon size={18} aria-hidden="true" /></span>
                      <span>{name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </Block>

        <Block {...timeline}>
          <div className={`card ${styles.timeline}`}>
            <CalendarDays size={32} aria-hidden="true" />
            <div>
              <strong>{content.timeline.duration}</strong>
              <p>{content.timeline.detail}</p>
            </div>
          </div>
        </Block>

        <Block {...future}>
          <ul className={styles.cards}>
            {content.improvements.map(([icon, name, text]) => {
              const Icon = ICONS[icon];
              return (
                <li key={name} className="card card-hover">
                  <span className={styles.cardIcon}><Icon size={22} aria-hidden="true" /></span>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              );
            })}
          </ul>
          <figure className={styles.vision}>
            <figcaption>Long-Term Vision</figcaption>
            <blockquote>{content.vision}</blockquote>
          </figure>
        </Block>
      </div>

      <SectionRail items={SECTIONS} />
      <BackHome to="/#projects" label="All Projects" showLabel />
    </article>
  );
}
