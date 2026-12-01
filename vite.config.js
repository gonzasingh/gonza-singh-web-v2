import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  build: {
    // Firebase (≈560 kB) va en un chunk aparte que solo se descarga al enviar el formulario o abrir /admin.
    chunkSizeWarningLimit: 700,
  },
});
