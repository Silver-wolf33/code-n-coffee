import { Mail, MessageSquare } from 'lucide-react';
import { useUI } from '../../app/ui';
import SocialLinks from '../../components/shared/SocialLinks';
import { useReveal } from '../../hooks/useReveal';
import { profile } from '../../data/profile';
import styles from './Contact.module.css';

export default function Contact() {
  const { openContact } = useUI();
  const ref = useReveal();

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div ref={ref} className="container">
        <div className={styles.panel}>
          <p className="comment">// contact</p>
          <h2 id="contact-title">Have an idea? Let's talk it over.</h2>
          <p className={styles.lead}>{profile.tagline} If you have a project, a question or an opportunity, send me a message.</p>
          <div className={`${styles.actions} btn-stack`}>
            <button type="button" className="btn btn-primary" onClick={openContact}>
              <MessageSquare size={18} aria-hidden="true" /> Start a Conversation
            </button>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
              <Mail size={18} aria-hidden="true" /> Email Me
            </a>
          </div>
          <div className={styles.social}><SocialLinks showLabels /></div>
        </div>
      </div>
    </section>
  );
}
