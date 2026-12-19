import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: ['babel-plugin-react-compiler'],
      },
    }),
  ],
  server: {
    // Same-origin API calls: the session cookie works without CORS or SameSite tweaks.
    proxy: {'/api': 'http://localhost:8000'},
  },
  build: {
    outDir: 'build',
  },
});
