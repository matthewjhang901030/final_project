import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  base: '/final_project/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 7000,
  },
});
