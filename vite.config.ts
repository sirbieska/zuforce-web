import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } },
  // Build serwerowy (prerendering) pakuje wszystkie zależności w jeden plik dla Node.
  ssr: { noExternal: true },
  build: { rollupOptions: { input: { main: 'index.html', audyt: 'audyt/index.html', beauty: 'dla-salonow-beauty/index.html' } } },
});
