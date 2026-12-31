import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // In development, requests to /api are forwarded to the Express server.
    proxy: { '/api': process.env.API_PROXY_TARGET || 'http://localhost:5000' },
  },
});
