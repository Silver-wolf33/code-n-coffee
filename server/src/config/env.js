// Reads environment variables once, in one place.
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

// The .env file lives in the project root (next to .env.example).
dotenv.config({ path: fileURLToPath(new URL('../../../.env', import.meta.url)), quiet: true });

export function loadConfig(env = process.env) {
  const isProduction = env.NODE_ENV === 'production';

  return {
    isProduction,
    port: Number(env.PORT) || 5000,
    clientOrigins: (env.CLIENT_ORIGIN || 'http://localhost:5173')
      .split(',')
      .map((origin) => origin.trim().replace(/\/$/, ''))
      .filter(Boolean),
    trustProxy: Number(env.TRUST_PROXY) || 0,
    mongoUri: env.MONGODB_URI || '',
    retentionDays: Number(env.MESSAGE_RETENTION_DAYS) || 90,
    telegram: {
      token: env.TELEGRAM_BOT_TOKEN || '',
      chatId: env.TELEGRAM_CHAT_ID || '',
      // The override exists only for automated tests; production ignores it.
      apiBase: (!isProduction && env.TELEGRAM_API_BASE) || 'https://api.telegram.org',
    },
    github: {
      username: env.GITHUB_USERNAME || 'Silver-wolf33',
      token: env.GITHUB_TOKEN || '',
      graphqlUrl: (!isProduction && env.GITHUB_GRAPHQL_URL) || 'https://api.github.com/graphql',
      webBase: (!isProduction && env.GITHUB_WEB_BASE) || 'https://github.com',
      publicApiBase:
        (!isProduction && env.GITHUB_PUBLIC_API_BASE) ||
        'https://github-contributions-api.jogruber.de/v4',
    },
  };
}
