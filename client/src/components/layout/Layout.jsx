import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { UIContext } from '../../app/ui';
import { features, sections } from '../../data/siteConfig';
import Navbar from '../navigation/Navbar';
import CommandPalette from '../navigation/CommandPalette';
import ContactModal from '../modals/ContactModal';
import DocumentsModal from '../modals/DocumentsModal';
import BackToTop from '../buttons/BackToTop';
import Footer from '../../sections/Footer/Footer';

export default function Layout() {
  const [modal, setModal] = useState(null); // 'contact' | 'documents' | 'palette' | null
  const location = useLocation();
  const navigationType = useNavigationType();
  const mainRef = useRef(null);
  const firstRender = useRef(true);

  const close = useCallback(() => setModal(null), []);
  const ui = useMemo(
    () => ({
      openContact: () => setModal('contact'),
      openDocuments: () => setModal('documents'),
      openPalette: () => setModal('palette'),
    }),
    [],
  );

  // Ctrl + K / Cmd + K
  useEffect(() => {
    if (!features.commandPalette) return undefined;
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setModal((current) => (current === 'palette' ? null : current ?? 'palette'));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Scroll to the #section, or to the top of a new page.
  useEffect(() => {
    const isFirst = firstRender.current;
    firstRender.current = false;
    const id = location.hash.slice(1);
    let observer;
    let timer;
    const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    const stop = () => {
      observer?.disconnect();
      clearTimeout(timer);
      inputs.forEach((name) => window.removeEventListener(name, stop));
    };
    const frame = requestAnimationFrame(() => {
      const target = id && document.getElementById(id);
      if (target) {
        // Content above (the GitHub graph) may load late and push the section
        // down, so keep it aligned until the visitor takes over.
        observer = new ResizeObserver(() => target.scrollIntoView({ behavior: 'instant' }));
        observer.observe(mainRef.current);
        inputs.forEach((name) => window.addEventListener(name, stop, { passive: true }));
        timer = setTimeout(stop, 8000);
        target.scrollIntoView();
      } else if (!id && navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
      if (!isFirst && !id) mainRef.current?.focus({ preventScroll: true });
    });
    return () => {
      cancelAnimationFrame(frame);
      stop();
    };
  }, [location.key, location.hash, navigationType]);

  return (
    <UIContext.Provider value={ui}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      {modal === 'documents' && <DocumentsModal onClose={close} />}
      {sections.contact && <ContactModal open={modal === 'contact'} onClose={close} />}
      {modal === 'palette' && <CommandPalette onClose={close} />}
    </UIContext.Provider>
  );
}
