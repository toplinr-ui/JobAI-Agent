import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    proxy: {
      '/coze-api': {
        target: 'https://coze.com',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/coze-api/, ''),
      },
    },
  },
});
