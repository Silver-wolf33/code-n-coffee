import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project }) {
  return (
    <article className={`card card-hover ${styles.card}`}>
      <img
        className={styles.cover}
        src={project.cover}
        alt={project.cover.includes('placeholder') ? `${project.title}: screenshot placeholder` : `${project.title} screenshot`}
        loading="lazy"
        width="800"
        height="500"
      />
      <div className={styles.body}>
        <span className="tag tag-accent">{project.status}</span>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.category}>{project.category}</p>
        <p className={styles.description}>{project.description}</p>
        <ul className="tag-list" aria-label="Technologies">
          {project.technologies.map((tech) => <li key={tech} className="tag">{tech}</li>)}
        </ul>
        <div className={styles.actions}>
          <Link to={`/projects/${project.slug}`} className="btn btn-primary btn-small">
            View Case Study <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {project.liveUrl && (
            <a href={project.liveUrl} className="btn btn-ghost btn-small" target="_blank" rel="noopener noreferrer">
              <ExternalLink size={16} aria-hidden="true" /> Live demo
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} className="btn btn-ghost btn-small" target="_blank" rel="noopener noreferrer">
              <FaGithub size={16} aria-hidden="true" /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
