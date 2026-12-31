import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { createGithubController } from '../controllers/githubController.js';
import { createGithubService } from '../services/githubService.js';

export default function githubRoutes(config) {
  const router = Router();
  const limiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 40,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { ok: false, message: 'Too many requests. Please try again shortly.' },
  });

  router.get('/contributions', limiter, createGithubController(createGithubService(config.github)));
  return router;
}
