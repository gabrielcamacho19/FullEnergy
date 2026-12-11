import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Base relativa: el mismo build funciona en el dominio raíz y en
  // https://gabrielcamacho19.github.io/FullEnergy/ (GitHub Pages).
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            if (/framer-motion|gsap|lenis/.test(id)) return 'motion';
            if (/react|react-dom|scheduler/.test(id)) return 'vendor';
            return 'vendor-libs';
          }
          return undefined;
        },
      },
    },
  },
});
