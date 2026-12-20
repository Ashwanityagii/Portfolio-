import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Relative base ensures assets like ./AshwaniTyagiresume.pdf work cleanly
// across Netlify, Vercel, and GitHub Pages (including subpath deployments).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
