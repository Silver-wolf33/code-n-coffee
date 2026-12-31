import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Copy, ExternalLink, FileDown, MessageSquare, SunMoon } from 'lucide-react';
import Modal from '../modals/Modal';
import { useUI } from '../../app/ui';
import { useTheme } from '../../hooks/useTheme';
import { sections, visibleNavigation } from '../../data/siteConfig';
import { socialLinks } from '../../data/socialLinks';
import { projects } from '../../data/projects';
import { profile } from '../../data/profile';
import styles from './CommandPalette.module.css';

// Home page sections listed only here, not added to the navbar or footer.
const sectionCommands = [
  ['github', 'GitHub Contribution'],
  ['research', 'Research'],
  ['journey', 'Developer Journey'],
  ['blog', 'Blog'],
];

export default function CommandPalette({ onClose }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const [note, setNote] = useState('');
  const navigate = useNavigate();
  const { openContact, openDocuments } = useUI();
  const { toggleTheme } = useTheme();

  const go = (to) => () => {
    onClose();
    // Wait for the dialog to close so scrolling and focus behave.
    setTimeout(() => navigate(to), 0);
  };

  const commands = [
    ...visibleNavigation
      .filter((item) => item.section !== 'github') // listed below as "GitHub Contribution"
      .map((item) => ({ label: `Go to ${item.label}`, icon: ArrowRight, run: go(item.to) })),
    ...sectionCommands
      .filter(([id]) => sections[id])
      .map(([id, name]) => ({ label: `Go to ${name}`, icon: ArrowRight, run: go(`/#${id}`) })),
    ...(sections.projects ? projects.map((p) => ({ label: `Case study: ${p.title}`, icon: ArrowRight, run: go(`/projects/${p.slug}`) })) : []),
    ...(sections.contact ? [{ label: 'Start a Conversation', icon: MessageSquare, run: openContact }] : []),
    { label: 'Download CV or Resume', icon: FileDown, run: openDocuments },
    { label: 'Toggle dark / light theme', icon: SunMoon, run: () => { toggleTheme(); onClose(); } },
    {
      label: 'Copy email address',
      icon: Copy,
      run: async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setNote('Email address copied.');
        } catch {
          setNote(`Copy it manually: ${profile.email}`);
        }
      },
    },
    ...socialLinks
      .filter((link) => link.url.startsWith('http'))
      .map((link) => ({
        label: `Open ${link.label}`,
        icon: ExternalLink,
        run: () => { window.open(link.url, '_blank', 'noopener,noreferrer'); onClose(); },
      })),
  ];

  const results = commands.filter((c) => c.label.toLowerCase().includes(query.trim().toLowerCase()));
  const index = Math.min(selected, Math.max(results.length - 1, 0));

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = (index + step + results.length) % (results.length || 1);
      setSelected(next);
      document.getElementById(`command-${next}`)?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Enter') {
      event.preventDefault();
      results[index]?.run();
    }
  };

  return (
    <Modal title="Command palette" description="Type to filter. Use ↑ ↓ and Enter." onClose={onClose}>
      <input
        className={styles.input}
        data-autofocus
        role="combobox"
        aria-label="Search commands"
        aria-expanded="true"
        aria-controls="command-list"
        aria-activedescendant={results.length ? `command-${index}` : undefined}
        placeholder="Search pages and actions…"
        value={query}
        onChange={(event) => { setQuery(event.target.value); setSelected(0); }}
        onKeyDown={onKeyDown}
      />
      <ul id="command-list" role="listbox" aria-label="Commands" className={styles.list}>
        {results.map(({ label, icon: Icon, run }, i) => (
          <li
            key={label}
            id={`command-${i}`}
            role="option"
            aria-selected={i === index}
            className={styles.item}
            onMouseMove={() => setSelected(i)}
            onClick={run}
          >
            <Icon size={17} aria-hidden="true" /> {label}
          </li>
        ))}
      </ul>
      {!results.length && <p className={styles.note}>No matching command.</p>}
      <p className={styles.note} role="status">{note}</p>
    </Modal>
  );
}
