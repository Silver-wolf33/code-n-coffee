import Hero from '../../sections/Hero/Hero';
import AboutPreview from '../../sections/AboutPreview/AboutPreview';
import Skills from '../../sections/Skills/Skills';
import Education from '../../sections/Education/Education';
import Projects from '../../sections/Projects/Projects';
import GitHubContributions from '../../sections/GitHubContributions/GitHubContributions';
import { Research, Journey, Blog } from '../../sections/Extras/Extras';
import Contact from '../../sections/Contact/Contact';
import { sections } from '../../data/siteConfig';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function Home() {
  useDocumentTitle();
  return (
    <>
      <Hero />
      {sections.about && <AboutPreview />}
      {sections.skills && <Skills />}
      {sections.education && <Education />}
      {sections.projects && <Projects />}
      {sections.github && <GitHubContributions />}
      {sections.research && <Research />}
      {sections.journey && <Journey />}
      {sections.blog && <Blog />}
      {sections.contact && <Contact />}
    </>
  );
}
