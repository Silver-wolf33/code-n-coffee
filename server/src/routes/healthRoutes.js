import { Router } from 'express';
import { databaseStatus } from '../config/db.js';

export default function healthRoutes(config) {
  const router = Router();

  // Reports only whether things are configured, never the values.
  router.get('/', (req, res) => {
    res.json({
      ok: true,
      uptime: Math.round(process.uptime()),
      database: databaseStatus(),
      telegram: config.telegram.token && config.telegram.chatId ? 'configured' : 'not configured',
    });
  });

  return router;
}
