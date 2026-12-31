import { createHash } from 'node:crypto';
import mongoose from 'mongoose';
import ContactMessage from '../models/ContactMessage.js';
import { HttpError } from '../middleware/errorHandler.js';
import { sendToTelegram } from '../services/telegramService.js';

const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;
const SUCCESS = { ok: true, message: 'Thanks! Your message has been sent.' };

export function createContactController(config) {
  const sending = new Set(); // messages being delivered right now
  const delivered = new Map(); // fingerprint -> expiry time

  async function save(contact) {
    if (mongoose.connection.readyState !== 1) return;
    try {
      const expiresAt = new Date(Date.now() + config.retentionDays * 24 * 60 * 60 * 1000);
      await ContactMessage.create({ ...contact, expiresAt });
    } catch (error) {
      // Telegram already delivered it, so the visitor still gets a success reply.
      console.error(`[db] Could not save a message (${error.name}).`);
    }
  }

  return async function submitContact(req, res) {
    const fingerprint = createHash('sha256').update(JSON.stringify(req.contact)).digest('hex');

    for (const [key, expires] of delivered) if (expires < Date.now()) delivered.delete(key);
    if (delivered.has(fingerprint)) return res.status(200).json(SUCCESS);
    if (sending.has(fingerprint)) throw new HttpError(409, 'This message is already being sent.');

    sending.add(fingerprint);
    try {
      await sendToTelegram(req.contact, config.telegram);
      delivered.set(fingerprint, Date.now() + DUPLICATE_WINDOW_MS);
      await save(req.contact);
      return res.status(201).json(SUCCESS);
    } finally {
      sending.delete(fingerprint);
    }
  };
}
