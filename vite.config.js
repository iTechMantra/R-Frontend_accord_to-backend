import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // ✅ Import shortcut: use "@/components/..." instead of long paths
    },
  },
  server: {
    port: 5173, // ✅ Default Vite port
    proxy: {
      // ✅ Proxy API calls to backend
      '/api': {
        target: 'http://localhost:5000', // Your Express backend
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
