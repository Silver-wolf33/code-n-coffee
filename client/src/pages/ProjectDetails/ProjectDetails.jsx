// One template for every case study. Content comes from data/projects.js.
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, ImageIcon } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import BackHome from '../../components/buttons/BackHome';
import NotFound from '../NotFound/NotFound';
import CampusConnect from '../CampusConnect/CampusConnect';
import { findProject, projects } from '../../data/projects';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import styles from './ProjectDetails.module.css';

const Pending = () => <p className={styles.pending}>To be added by the project owner.</p>;

function Text({ value }) {
  return value ? <p>{value}</p> : <Pending />;
}

function List({ items }) {
  return items?.length ? <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul> : <Pending />;
}

function Pairs({ items, title, body }) {
  if (!items?.length) return <Pending />;
  return (
    <dl>
      {items.map((item) => (
        <div key={item[title]}>
          <dt>{item[title]}</dt>
          <dd>{item[body]}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = findProject(slug);
  useDocumentTitle(project?.title ?? 'Project not found');
  if (!project) return <NotFound />;
  if (project.slug === 'campusconnect') return <CampusConnect project={project} />;

  const study = project.caseStudy;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const blocks = [
    ['Overview', <Text value={study.overview} />],
    ['The problem', <Text value={study.problem} />],
    ['Goals and objectives', <List items={study.goals} />],
    ['My role and responsibilities', <Text value={study.role} />],
    ['Planning and development process', <Text value={study.process} />],
    ['Architecture and workflow', <Text value={study.architecture} />],
    ['Key features', <List items={study.features} />],
    ['Technologies and why', (
      <>
        <ul className="tag-list">{project.technologies.map((tech) => <li key={tech} className="tag">{tech}</li>)}</ul>
        <Pairs items={study.techReasons} title="name" body="reason" />
      </>
    )],
    ['Challenges and solutions', <Pairs items={study.challenges} title="challenge" body="solution" />],
    ['Screenshots', (
      <div className={styles.gallery}>
        {study.screenshots.map((shot, index) => (
          <figure key={`${shot.alt}-${index}`}>
            {shot.src ? (
              <a href={shot.src} target="_blank" rel="noopener noreferrer">
                <img src={shot.src} alt={shot.alt} loading="lazy" />
              </a>
            ) : (
              <div className={styles.placeholder}>
                <ImageIcon size={34} aria-hidden="true" />
                <span>Screenshot placeholder</span>
              </div>
            )}
            <figcaption>{shot.caption}</figcaption>
          </figure>
        ))}
      </div>
    )],
    ...(study.videoUrl ? [['Demo video', <video className={styles.video} src={study.videoUrl} controls preload="metadata" />]] : []),
    ['What I learned', <Text value={study.learned} />],
    ['Future improvements', <List items={study.future} />],
  ];

  return (
    <article className={`container ${styles.page}`}>
      <BackHome />
      <Link to="/#projects" className={styles.back}><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
      <header className={styles.header}>
        <p className="comment">// case study</p>
        <h1>{project.title}</h1>
        <p className={styles.category}>{project.category}</p>
        <p className={styles.description}>{project.description}</p>
        <span className="tag tag-accent">{project.status}</span>
        <div className={styles.actions}>
          {project.liveUrl && (
            <a href={project.liveUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              <ExternalLink size={17} aria-hidden="true" /> Live demo
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
              <FaGithub size={17} aria-hidden="true" /> Source code
            </a>
          )}
        </div>
      </header>

      <img className={styles.cover} src={project.cover} width="800" height="500"
        alt={project.cover.includes('placeholder') ? `${project.title}: screenshot placeholder` : `${project.title} screenshot`} />

      <div className={styles.blocks}>
        {blocks.map(([title, content]) => (
          <section key={title} className={styles.block}>
            <h2>{title}</h2>
            <div className={styles.content}>{content}</div>
          </section>
        ))}
      </div>

      {next !== project && (
        <Link to={`/projects/${next.slug}`} className={`card card-hover ${styles.next}`}>
          <span>Next case study</span>
          <strong>{next.title} <ArrowRight size={18} aria-hidden="true" /></strong>
        </Link>
      )}
    </article>
  );
}
