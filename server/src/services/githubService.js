// Gets the public contribution calendar.
//   With GITHUB_TOKEN    -> GitHub's official GraphQL API
//   Then                 -> public community API (github-contributions-api.jogruber.de)
//   Then                 -> the public calendar page on github.com
// Results are cached in memory. If a refresh fails, the last good copy is used.
import { HttpError } from '../middleware/errorHandler.js';

const CACHE_MS = 60 * 60 * 1000; // 1 hour
const RETRY_MS = 2 * 60 * 1000; // wait before retrying after a failure
const UNAVAILABLE = 'GitHub contribution data is unavailable right now.';

const LEVELS = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };

async function requestJson(url, options = {}) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(7_000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function fromGraphql({ username, token, graphqlUrl }, year) {
  const query = `
    query ($login: String!, $from: DateTime, $to: DateTime) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          contributionYears
          contributionCalendar {
            totalContributions
            weeks { contributionDays { date contributionCount contributionLevel } }
          }
        }
      }
    }`;
  const range = year === 'last' ? {} : { from: `${year}-01-01T00:00:00Z`, to: `${year}-12-31T23:59:59Z` };

  const json = await requestJson(graphqlUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'code-n-coffee-portfolio',
    },
    body: JSON.stringify({ query, variables: { login: username, ...range } }),
  });

  const collection = json.data?.user?.contributionsCollection;
  if (json.errors || !collection) throw new Error('GraphQL returned no calendar');

  const calendar = collection.contributionCalendar;
  return {
    total: calendar.totalContributions,
    years: collection.contributionYears,
    days: calendar.weeks
      .flatMap((week) => week.contributionDays)
      .map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: LEVELS[day.contributionLevel] ?? 0,
      })),
    source: 'GitHub GraphQL API',
  };
}

async function fromPublicApi({ username, publicApiBase }, year) {
  const base = `${publicApiBase}/${encodeURIComponent(username)}`;
  const [selected, history] = await Promise.all([
    requestJson(`${base}?y=${year}`),
    requestJson(base), // full history, used only for the list of years
  ]);
  if (!Array.isArray(selected.contributions)) throw new Error('Unexpected response');

  return {
    total: selected.total?.[year === 'last' ? 'lastYear' : year] ?? 0,
    years: Object.keys(history.total ?? {}).map(Number).filter(Number.isInteger),
    days: selected.contributions
      .map(({ date, count, level }) => ({ date, count, level }))
      .sort((a, b) => a.date.localeCompare(b.date)),
    source: 'github-contributions-api (public GitHub profile data)',
  };
}

// Fallback that needs no token: the public calendar on github.com.
export function parseCalendar(html) {
  const tips = new Map(
    [...html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>\s*([\d,]+|No) contributions?/g)]
      .map(([, id, n]) => [id, n === 'No' ? 0 : Number(n.replaceAll(',', ''))]),
  );
  const days = [...html.matchAll(/<td\s[^>]*data-date=[^>]*>/g)].map(([cell]) => {
    const attr = (name) => cell.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
    return { date: attr('data-date'), count: tips.get(attr('id')), level: Number(attr('data-level')) };
  });
  const total = html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)/)?.[1];
  // If GitHub changes its page, fail rather than show wrong numbers.
  if (!total || !days.length || days.some((day) => day.count === undefined)) throw new Error('Unrecognised calendar page');
  return { total: Number(total.replaceAll(',', '')), days: days.sort((a, b) => a.date.localeCompare(b.date)) };
}

async function requestText(url, headers = {}) {
  const response = await fetch(url, { headers: { 'User-Agent': 'code-n-coffee-portfolio', ...headers }, signal: AbortSignal.timeout(7_000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
}

async function fromProfilePage({ username, webBase }, year) {
  const user = encodeURIComponent(username);
  const range = year === 'last' ? '' : `?from=${year}-01-01&to=${year}-12-31`;
  const [calendar, profile] = await Promise.all([
    requestText(`${webBase}/users/${user}/contributions${range}`),
    // Only used for the year buttons.
    requestText(`${webBase}/${user}?tab=overview&from=${new Date().getUTCFullYear()}-01-01`, { 'X-Requested-With': 'XMLHttpRequest' }).catch(() => ''),
  ]);
  return {
    ...parseCalendar(calendar),
    years: [...profile.matchAll(/year-link-(\d{4})/g)].map((match) => Number(match[1])),
    source: 'public GitHub profile',
  };
}

// Try each available source in turn until one answers.
async function fetchFromAny(config, year) {
  const sources = [config.token && fromGraphql, fromPublicApi, config.webBase && fromProfilePage].filter(Boolean);
  const errors = [];
  for (const source of sources) {
    try {
      return await source(config, year);
    } catch (error) {
      errors.push(`${source.name}: ${error.message}`);
      console.warn(`[github] ${errors.at(-1)}`);
    }
  }
  throw new Error(errors.join('; '));
}

export function createGithubService(config, { now = () => Date.now() } = {}) {
  const cache = new Map(); // year -> { data, expires }
  const failures = new Map(); // year -> retry-after time
  const pending = new Map(); // year -> in-flight promise

  async function load(year) {
    const fetched = await fetchFromAny(config, year);
    const today = new Date(now() + 14 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const data = {
      ...fetched,
      username: config.username,
      year,
      // Never draw days that have not happened yet.
      days: fetched.days.filter((day) => day.date <= today),
      years: [...new Set(fetched.years)].sort((a, b) => b - a),
      fetchedAt: new Date(now()).toISOString(),
    };
    cache.set(year, { data, expires: now() + CACHE_MS });
    return data;
  }

  return async function getContributions(year) {
    const cached = cache.get(year);
    if (cached && cached.expires > now()) return { ...cached.data, stale: false };

    if ((failures.get(year) ?? 0) > now()) {
      if (cached) return { ...cached.data, stale: true };
      throw new HttpError(503, UNAVAILABLE);
    }

    try {
      if (!pending.has(year)) pending.set(year, load(year).finally(() => pending.delete(year)));
      const data = await pending.get(year);
      failures.delete(year);
      return { ...data, stale: false };
    } catch (error) {
      console.error(`[github] Could not fetch contributions: ${error.message}`);
      failures.set(year, now() + RETRY_MS);
      if (cached) return { ...cached.data, stale: true };
      throw new HttpError(503, UNAVAILABLE);
    }
  };
}
