import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3030,
    host: true
  },
  preview: {
    port: 3030,
    host: true
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-router-dom') || id.includes('react-router')) {
              return 'router-vendor';
            }
            if (id.includes('react-dom') || id.includes('react')) {
              return 'react-vendor';
            }
            if (id.includes('lucide-react')) {
              return 'ui-icons';
            }
            return 'vendor';
          }
          if (id.includes('src/data/')) {
            return 'mall-seed-data';
          }
          return undefined;
        }
      }
    }
  }
});
