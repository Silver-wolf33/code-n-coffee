import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Coffee, FileDown, Menu, Search, X } from 'lucide-react';
import { useUI } from '../../app/ui';
import { features, visibleNavigation } from '../../data/siteConfig';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import ThemeToggle from '../buttons/ThemeToggle';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { key } = useLocation();
  const { openDocuments, openPalette } = useUI();
  const active = useActiveSection();

  useEffect(() => setMenuOpen(false), [key]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      document.getElementById('menu-button')?.focus();
    };
    const wide = window.matchMedia('(min-width: 1121px)');
    const onWide = () => wide.matches && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [menuOpen]);

  return (
    <header className={`${styles.header} ${scrolled || menuOpen ? styles.solid : ''}`}>
      <div className={`container ${styles.bar}`}>
        <Link to="/" className={styles.brand}>
          <span className={styles.logo}><Coffee size={19} aria-hidden="true" /></span>
          <span className={styles.brandText}>{profile.brand}</span>
        </Link>

        <nav id="site-menu" aria-label="Main" className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
          <ul>
            {visibleNavigation.filter((item) => item.navbar !== false).map((item) => {
              const isActive = active === (item.section ?? '');
              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className={isActive ? styles.active : undefined}
                    aria-current={isActive ? (item.to.includes('#') ? 'location' : 'page') : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          {features.commandPalette && (
            <button type="button" className="icon-btn" onClick={openPalette} aria-label="Open command palette (Ctrl K)" title="Command palette (Ctrl + K)">
              <Search size={18} aria-hidden="true" />
            </button>
          )}
          <ThemeToggle />
          <button type="button" className={styles.cv} onClick={openDocuments}>
            <FileDown size={17} aria-hidden="true" />
            <span>CV &amp; Resume</span>
          </button>
          <button
            type="button"
            id="menu-button"
            className={`icon-btn ${styles.menuButton}`}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
