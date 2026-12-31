import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { createContactController } from '../controllers/contactController.js';
import { honeypot, validateContact } from '../middleware/validateContact.js';

export default function contactRoutes(config) {
  const router = Router();
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5, // messages per visitor per 15 minutes
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { ok: false, message: 'Too many messages. Please wait a few minutes and try again.' },
  });

  router.post('/', limiter, honeypot, validateContact, createContactController(config));
  return router;
}
