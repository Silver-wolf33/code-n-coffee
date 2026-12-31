import styles from './SectionHeading.module.css';

export default function SectionHeading({ id, label, title, children, align = 'center', as: Tag = 'h2' }) {
  return (
    <header className={`${styles.heading} ${align === 'center' ? styles.center : ''}`}>
      <p className="comment">// {label}</p>
      <Tag id={id} className={styles.title}>{title}</Tag>
      {children && <p className={styles.lead}>{children}</p>}
    </header>
  );
}
