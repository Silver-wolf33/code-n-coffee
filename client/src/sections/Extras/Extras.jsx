import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, PenLine } from 'lucide-react';
import SectionHeading from '../../components/shared/SectionHeading';
import { research } from '../../data/research';
import { journey, exploring } from '../../data/journey';
import { publishedPosts, categories } from '../../data/blog';
import styles from './Extras.module.css';

function Section({ id, label, title, intro, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeading id={`${id}-title`} label={label} title={title}>{intro}</SectionHeading>
        {children}
      </div>
    </section>
  );
}

export function Research() {
  return (
    <Section id="research" label="research" title="Research & Interests">
      <div className={styles.grid}>
        {research.map((item) => (
          <article key={item.title} className="card card-hover">
            <div className={styles.body}><h3>{item.title}</h3><p>{item.text}</p></div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Journey() {
  return (
    <Section id="journey" label="journey" title="Developer Journey" intro="What I have been studying, building and learning.">
      <div className={styles.split}>
        <ol className={styles.timeline}>
          {journey.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              {step.date && <p className="comment">{step.date}</p>}
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <aside className={`card ${styles.exploring}`} aria-labelledby="exploring-title">
          <h3 id="exploring-title"><Compass size={24} aria-hidden="true" /> Currently Exploring</h3>
          <ul>{exploring.map((item) => <li key={item}>{item}</li>)}</ul>
        </aside>
      </div>
    </Section>
  );
}

export function Blog() {
  const [category, setCategory] = useState('All');
  const shown = publishedPosts.filter((post) => category === 'All' || post.category === category);
  return (
    <Section id="blog" label="blog" title="Blog & Technical Writing" intro="Notes on programming, software engineering and my learning journey.">
      <div className={styles.filters} role="group" aria-label="Filter articles by category">
        {categories.map((name) => (
          <button key={name} type="button" aria-pressed={name === category} onClick={() => setCategory(name)}>{name}</button>
        ))}
      </div>
      <div aria-live="polite">
        {shown.length === 0 ? (
          <div className={`card ${styles.empty}`}>
            <PenLine size={40} aria-hidden="true" />
            <h3>{publishedPosts.length === 0 ? 'Articles Coming Soon' : 'Nothing here yet'}</h3>
            <p>{publishedPosts.length === 0 ? 'I am preparing articles to share here.' : 'There are no articles in this category yet.'}</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {shown.map((post) => (
              <article key={post.slug} className="card card-hover">
                <img className={styles.cover} src={post.cover || '/images/projects/placeholder.svg'} alt="" />
                <div className={styles.body}>
                  <p className="comment">{[post.category, post.date, post.readingTime].filter(Boolean).join(' · ')}</p>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <Link to={`/blog/${post.slug}`}>Read More<span className="visually-hidden">: {post.title}</span></Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
