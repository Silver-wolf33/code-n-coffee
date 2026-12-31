// The only file that talks to Telegram. The bot token never leaves the server.
import { HttpError } from '../middleware/errorHandler.js';

export function formatMessage({ name, email, subject, message }) {
  return [
    "☕ New message from Code 'n Coffee",
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    '',
    message,
  ].join('\n');
}

export async function sendToTelegram(contact, { token, chatId, apiBase }) {
  if (!token || !chatId) {
    console.warn('[telegram] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID are not configured.');
    throw new HttpError(503, 'The contact form is not set up yet. Please email me instead.');
  }

  let response;
  let result;
  try {
    response = await fetch(`${apiBase}/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // No parse_mode: visitor text is always treated as plain text.
      body: JSON.stringify({
        chat_id: chatId,
        text: formatMessage(contact),
        link_preview_options: { is_disabled: true },
      }),
      signal: AbortSignal.timeout(10_000),
    });
    result = await response.json();
  } catch (error) {
    // Log the error type only: the request URL contains the token.
    console.error(`[telegram] Request failed (${error.name}).`);
    throw new HttpError(502, 'Your message could not be delivered. Please try again or email me.');
  }

  if (!response.ok || !result.ok) {
    console.error(`[telegram] API error ${response.status}: ${result.description ?? 'unknown'}`);
    throw new HttpError(502, 'Your message could not be delivered. Please try again or email me.');
  }
}
