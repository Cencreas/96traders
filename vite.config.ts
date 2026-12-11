import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    rollupOptions: {
      // Duas páginas: o site e a página 404 (a Vercel usa dist/404.html
      // automaticamente para qualquer endereço que não exista)
      input: {
        main: 'index.html',
        notFound: '404.html',
      },
    },
  },
});
