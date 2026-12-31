import { loadConfig } from './config/env.js';
import { connectDatabase } from './config/db.js';
import { createApp } from './app.js';

const config = loadConfig();

await connectDatabase(config.mongoUri);

createApp(config).listen(config.port, (error) => {
  if (error) {
    console.error(`[server] Could not start: ${error.message}`);
    process.exit(1);
  }
  console.log(`[server] Running on http://localhost:${config.port}`);
});
