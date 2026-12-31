/** An error that is safe to show to visitors. */
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function apiNotFound(req, res) {
  res.status(404).json({ ok: false, message: 'API route not found.' });
}

// Express recognises an error handler by its four arguments.
// eslint-disable-next-line no-unused-vars
export function errorHandler(error, req, res, next) {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, message: 'The request body is not valid JSON.' });
  }
  if (error.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, message: 'The request is too large.' });
  }
  if (error instanceof HttpError) {
    return res.status(error.status).json({ ok: false, message: error.message });
  }
  console.error('[error]', error.message);
  return res.status(500).json({ ok: false, message: 'Something went wrong on the server.' });
}
