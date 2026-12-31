// Server-side validation. Keep the limits in step with the client form
// (client/src/components/modals/ContactModal.jsx).
export const LIMITS = { name: 80, email: 254, subject: 120, message: 2000 };
const MINIMUM = { name: 2, email: 5, subject: 3, message: 10 };
const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

/** Removes control characters; keeps new lines only when allowed. */
function clean(value, { multiline = false } = {}) {
  if (typeof value !== 'string') return '';
  const withoutControls = value
    .replace(/\r\n?/g, '\n')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '');
  return (multiline ? withoutControls : withoutControls.replace(/[\n\t]+/g, ' ')).trim();
}

export function validateContact(req, res, next) {
  const body = req.body ?? {};
  const data = {
    name: clean(body.name),
    email: clean(body.email),
    subject: clean(body.subject),
    message: clean(body.message, { multiline: true }),
  };

  const errors = {};
  for (const field of Object.keys(data)) {
    if (!data[field]) errors[field] = 'This field is required.';
    else if (data[field].length < MINIMUM[field]) errors[field] = `Use at least ${MINIMUM[field]} characters.`;
    else if (data[field].length > LIMITS[field]) errors[field] = `Use at most ${LIMITS[field]} characters.`;
  }
  if (data.email && !EMAIL_PATTERN.test(data.email)) errors.email = 'Enter a valid email address.';

  if (Object.keys(errors).length) {
    return res.status(400).json({ ok: false, message: 'Please check the highlighted fields.', errors });
  }

  req.contact = data;
  return next();
}

/** Bots tend to fill every field. Humans never see the "website" field. */
export function honeypot(req, res, next) {
  if (req.body?.website) {
    // Pretend it worked so the bot learns nothing. Nothing is sent or saved.
    return res.status(200).json({ ok: true, message: 'Thanks! Your message has been sent.' });
  }
  return next();
}
