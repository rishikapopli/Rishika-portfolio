import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  // Spotify sign-in only accepts the loopback address by number (http://127.0.0.1:5173/)
  server: { host: '127.0.0.1' },
});
