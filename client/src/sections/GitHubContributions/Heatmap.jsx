// The calendar grid. Hover or tap a day for details; with the keyboard, Tab in
// once and move with the arrow keys.
import { useEffect, useMemo, useRef, useState } from 'react';
import { buildWeeks } from '../../services/githubService';
import styles from './Heatmap.module.css';

const toDate = (iso) => new Date(`${iso}T00:00:00Z`);
const month = (iso) => toDate(iso).toLocaleDateString('en', { month: 'short', timeZone: 'UTC' });
const describe = (day) =>
  `${day.count} contribution${day.count === 1 ? '' : 's'} on ${toDate(day.date).toLocaleDateString('en', { dateStyle: 'long', timeZone: 'UTC' })}`;

export default function Heatmap({ days, label }) {
  const weeks = useMemo(() => buildWeeks(days), [days]);
  const [focusDate, setFocusDate] = useState(days.at(-1)?.date);
  const [tip, setTip] = useState(null);
  const scroller = useRef(null);

  // On small screens start at the most recent weeks.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, []);

  if (!weeks.length) return <p className={styles.empty}>No days to show for this period yet.</p>;

  // A month label goes on the first column of each new month.
  let previous = '';
  const months = weeks.map((week, index) => {
    const first = week.find(Boolean);
    const name = month(first.date);
    if (name === previous) return '';
    previous = name;
    // Skip a partial first month that would overlap the next label.
    const next = weeks[index + 2]?.find(Boolean);
    return index === 0 && next && month(next.date) !== name ? '' : name;
  });

  const show = (event, day) => {
    const cell = event.currentTarget.getBoundingClientRect();
    setTip({ text: describe(day), x: Math.min(Math.max(cell.left + cell.width / 2, 130), window.innerWidth - 130), y: cell.top });
  };

  const onKeyDown = (event) => {
    const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (event.key === 'Escape') return setTip(null);
    if (!step) return undefined;
    event.preventDefault();
    const index = days.findIndex((day) => day.date === focusDate);
    const next = days[index + step];
    if (next) scroller.current.querySelector(`[data-date="${next.date}"]`).focus();
    return undefined;
  };

  return (
    <>
      <div ref={scroller} className={styles.scroller} onScroll={() => setTip(null)}>
        <table className={styles.table} role="grid" aria-label={label} onKeyDown={onKeyDown}>
          <thead aria-hidden="true">
            <tr>
              <th />
              {months.map((name, i) => <th key={weeks[i].find(Boolean).date} className={styles.month}><span>{name}</span></th>)}
            </tr>
          </thead>
          <tbody>
            {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((weekday, row) => (
              <tr key={row}>
                <th className={styles.weekday} aria-hidden="true">{weekday}</th>
                {weeks.map((week, column) => {
                  const day = week[row];
                  if (!day) return <td key={column} />;
                  return (
                    <td key={day.date}>
                      <div
                        className={styles.cell}
                        data-level={day.level}
                        data-date={day.date}
                        role="img"
                        aria-label={describe(day)}
                        tabIndex={day.date === focusDate ? 0 : -1}
                        onFocus={(event) => { setFocusDate(day.date); show(event, day); }}
                        onBlur={() => setTip(null)}
                        onPointerEnter={(event) => show(event, day)}
                        onPointerLeave={() => setTip(null)}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {tip && <div className={styles.tooltip} style={{ left: tip.x, top: tip.y }} aria-hidden="true">{tip.text}</div>}
      <div className={styles.legend}>
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <span key={level} className={styles.cell} data-level={level} role="img" aria-label={`Activity level ${level} of 4`} />
        ))}
        <span>More</span>
      </div>
    </>
  );
}
