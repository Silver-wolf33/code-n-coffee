import { apiRequest } from './api';

export async function fetchContributions(year, signal) {
  const { data } = await apiRequest(`/api/github/contributions?year=${year}`, { signal });
  return data;
}

/** Turns a list of days into week columns (Sunday first), like GitHub. */
export function buildWeeks(days) {
  if (!days.length) return [];
  const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells = [...Array(firstWeekday).fill(null), ...days];
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}
