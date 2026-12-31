import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, MapPin, MessageSquare } from 'lucide-react';
import { useUI } from '../../app/ui';
import { profile } from '../../data/profile';
import { sections } from '../../data/siteConfig';
import SocialLinks from '../../components/shared/SocialLinks';
import HeroVisual from './HeroVisual';
import styles from './Hero.module.css';

export default function Hero() {
  const { openContact } = useUI();
  const { hero } = profile;
  const next = ['about', 'skills', 'education', 'projects', 'github', 'contact'].find((id) => sections[id]);

  return (
    <div className={styles.hero}>
      <div className={styles.panel} aria-hidden="true" />
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <p className="comment">{hero.greeting}</p>
          <h1 className={styles.name}>
            {profile.name.split(' ').map((word, index) => (
              <span key={word} className={index ? styles.gradient : undefined}>{word} </span>
            ))}
          </h1>
          <p className={styles.title}>{profile.title}</p>
          <p className={styles.text}>{hero.intro}</p>
          <p className={`comment ${styles.exploring}`}>{hero.exploring}</p>

          <div className={`${styles.actions} btn-stack`}>
            {sections.projects && (
              <Link to="/#projects" className="btn btn-primary">
                {hero.primaryCta} <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
            {sections.contact && (
              <button type="button" className="btn btn-ghost" onClick={openContact}>
                <MessageSquare size={18} aria-hidden="true" /> {hero.secondaryCta}
              </button>
            )}
          </div>

          <div className={styles.meta}>
            <SocialLinks />
            <p><MapPin size={16} aria-hidden="true" /> {profile.location}</p>
          </div>
        </div>

        <div className={styles.visual}>
          <HeroVisual />
          {hero.chips.map((chip, index) => (
            <div key={chip.title} className={`${styles.chip} ${index ? styles.chipB : styles.chipA}`}>
              <span>{chip.title}</span>
              <strong>{chip.text}</strong>
            </div>
          ))}
        </div>
      </div>

      {next && (
        <Link to={`/#${next}`} className={styles.scroll}>
          Scroll <ArrowDown size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
