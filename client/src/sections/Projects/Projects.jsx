import SectionHeading from '../../components/shared/SectionHeading';
import ProjectCard from '../../components/cards/ProjectCard';
import { useReveal } from '../../hooks/useReveal';
import { projects } from '../../data/projects';
import styles from './Projects.module.css';

export default function Projects() {
  const ref = useReveal();
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div ref={ref} className="container">
        <SectionHeading id="projects-title" label="selected work" title="Featured projects">
          Each one has its own case study.
        </SectionHeading>
        <div className={styles.grid}>
          {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </div>
    </section>
  );
}
