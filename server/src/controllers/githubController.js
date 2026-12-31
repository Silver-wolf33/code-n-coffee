import { HttpError } from '../middleware/errorHandler.js';

export function createGithubController(getContributions) {
  return async function contributions(req, res) {
    const raw = req.query.year ?? 'last';
    let year = 'last';

    if (raw !== 'last') {
      const number = typeof raw === 'string' && /^\d{4}$/.test(raw) ? Number(raw) : NaN;
      if (!(number >= 2008 && number <= new Date().getUTCFullYear() + 1)) {
        throw new HttpError(400, 'Use year=last or a valid four-digit year.');
      }
      year = number;
    }

    const data = await getContributions(year);
    res.set('Cache-Control', 'public, max-age=600');
    res.json({ ok: true, data });
  };
}
