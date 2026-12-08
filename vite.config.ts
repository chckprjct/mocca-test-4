import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/mocca-test-4/',
  build: {
    outDir: 'out',
    emptyOutDir: true,
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
});
