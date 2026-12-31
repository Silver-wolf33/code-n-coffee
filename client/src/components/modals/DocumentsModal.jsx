import { useEffect, useState } from 'react';
import { Download, FileText } from 'lucide-react';
import Modal from './Modal';
import { documents } from '../../data/documents';
import styles from './DocumentsModal.module.css';

/** A missing file may return the website's HTML, so check the type too. */
async function pdfExists(path) {
  try {
    const response = await fetch(path, { method: 'HEAD', cache: 'no-store' });
    return response.ok && (response.headers.get('content-type') || '').includes('pdf');
  } catch {
    return false;
  }
}

export default function DocumentsModal({ onClose }) {
  const [available, setAvailable] = useState({}); // id -> true | false (undefined = checking)

  useEffect(() => {
    let active = true;
    documents.forEach(async (doc) => {
      const exists = await pdfExists(doc.path);
      if (active) setAvailable((current) => ({ ...current, [doc.id]: exists }));
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <Modal title="CV & Resume" description="Which document would you like?" onClose={onClose}>
      <ul className={styles.list}>
        {documents.map((doc) => {
          const state = available[doc.id];
          const content = (
            <>
              <FileText size={22} aria-hidden="true" className={styles.icon} />
              <span className={styles.text}>
                <strong>{doc.label}</strong>
                <span>
                  {state === undefined && 'Checking availability…'}
                  {state === true && `${doc.hint} · PDF`}
                  {state === false && 'Coming soon: document not uploaded yet.'}
                </span>
              </span>
              {state === true && <Download size={20} aria-hidden="true" />}
            </>
          );
          return (
            <li key={doc.id}>
              {state === true ? (
                <a className={styles.item} href={doc.path} download={doc.downloadName}>{content}</a>
              ) : (
                <div className={`${styles.item} ${styles.disabled}`} data-state={state === false ? 'missing' : 'checking'}>
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </Modal>
  );
}
