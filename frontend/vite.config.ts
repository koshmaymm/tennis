import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Keep in sync with "paths" in tsconfig.json.
    alias: [
      { find: /^(atoms|molecules|organisms|pages)\//, replacement: '/src/components/$1/' },
      { find: /^routes\//, replacement: '/src/pages/' },
      { find: /^store$/, replacement: '/src/store' },
      { find: /^api$/, replacement: '/src/api.ts' },
    ],
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
