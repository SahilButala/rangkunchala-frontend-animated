import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Static one-page site — no router, no SSR needed.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
  },
});
