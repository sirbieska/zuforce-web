import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react()],build:{rollupOptions:{input:{main:'index.html',audyt:'audyt/index.html',beauty:'dla-salonow-beauty/index.html'}}}});
