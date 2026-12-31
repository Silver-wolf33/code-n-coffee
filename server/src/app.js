import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import contactRoutes from './routes/contactRoutes.js';
import githubRoutes from './routes/githubRoutes.js';
import healthRoutes from './routes/healthRoutes.js';
import { apiNotFound, errorHandler } from './middleware/errorHandler.js';

const CLIENT_DIST = fileURLToPath(new URL('../../client/dist', import.meta.url));

export function createApp(config) {
  const app = express();
  if (config.trustProxy) app.set('trust proxy', config.trustProxy);

  app.use(
    helmet({
      contentSecurityPolicy: {
        // Would break plain-http testing of the production build on localhost.
        directives: { upgradeInsecureRequests: config.isProduction ? [] : null },
      },
    }),
  );

  app.use(
    '/api',
    cors({ origin: config.clientOrigins, methods: ['GET', 'POST'] }),
    express.json({ limit: '10kb' }),
  );

  app.use('/api/health', healthRoutes(config));
  app.use('/api/contact', contactRoutes(config));
  app.use('/api/github', githubRoutes(config));
  app.use('/api', apiNotFound);

  // After "npm run build", this same server also serves the website.
  if (existsSync(CLIENT_DIST)) {
    app.use(express.static(CLIENT_DIST));
    app.use((req, res, next) => {
      // Missing files (for example a CV not uploaded yet) must be a real 404.
      if (req.method !== 'GET' || path.extname(req.path)) return next();
      return res.sendFile(path.join(CLIENT_DIST, 'index.html'));
    });
  }

  app.use(errorHandler);
  return app;
}
