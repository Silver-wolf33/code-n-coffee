import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, LoaderCircle, RefreshCw, TriangleAlert } from 'lucide-react';
import SectionHeading from '../../components/shared/SectionHeading';
import { fetchContributions } from '../../services/githubService';
import { useReveal } from '../../hooks/useReveal';
import { profile } from '../../data/profile';
import Heatmap from './Heatmap';
import styles from './GitHubContributions.module.css';

const profileUrl = `https://github.com/${profile.githubUsername}`;

export default function GitHubContributions() {
  const [year, setYear] = useState('last');
  const [years, setYears] = useState([]);
  const [result, setResult] = useState({ state: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const ref = useReveal();

  useEffect(() => {
    const controller = new AbortController();
    setResult({ state: 'loading' });
    fetchContributions(year, controller.signal)
      .then((data) => {
        setYears(data.years);
        setResult({ state: 'ready', data });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ state: 'error', message: error.message });
      });
    return () => controller.abort();
  }, [year, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const period = year === 'last' ? 'in the last year' : `in ${year}`;
  const { state, data } = result;

  return (
    <section id="github" className="section" aria-labelledby="github-title">
      <div ref={ref} className="container">
        <SectionHeading id="github-title" label="activity" title="GitHub contributions" />

        <div className={styles.layout}>
          <div className={`card ${styles.card}`} aria-busy={state === 'loading'}>
            {state === 'loading' && (
              <p className={styles.message} role="status">
                <LoaderCircle className={styles.spin} aria-hidden="true" /> Loading contribution data…
              </p>
            )}

            {state === 'error' && (
              <div className={styles.message} role="status">
                <TriangleAlert aria-hidden="true" />
                <p>{result.message}<br />You can still see the activity on GitHub.</p>
                <button type="button" className="btn btn-ghost btn-small" onClick={retry}>
                  <RefreshCw size={15} aria-hidden="true" /> Try again
                </button>
              </div>
            )}

            {state === 'ready' && (
              <>
                <p className={styles.total}>
                  <strong>{data.total.toLocaleString('en')}</strong> contribution{data.total === 1 ? '' : 's'} {period}
                </p>
                {data.total === 0 && <p>No public contributions {period}.</p>}
                <Heatmap key={year} days={data.days} label={`GitHub contributions ${period}`} />
                <p className={styles.source}>
                  Source: {data.source}. Updated {new Date(data.fetchedAt).toLocaleDateString('en', { dateStyle: 'medium' })}.
                  {data.stale && ' Showing the last saved copy.'}
                </p>
              </>
            )}

            <a className={styles.profile} href={profileUrl} target="_blank" rel="noopener noreferrer">
              View @{profile.githubUsername} on GitHub <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>

          {years.length > 0 && (
            <div className={styles.years} role="group" aria-label="Choose year">
              {['last', ...years].map((value) => (
                <button key={value} type="button" aria-pressed={year === value} onClick={() => setYear(value)}>
                  {value === 'last' ? 'Last year' : value}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
