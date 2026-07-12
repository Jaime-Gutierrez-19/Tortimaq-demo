import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuración pensada para poder desplegar tanto en un subdominio de
// cPanel (ajustando "base") como en GitHub Pages o cualquier hosting estático.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  server: {
    port: 5173,
  },
});
