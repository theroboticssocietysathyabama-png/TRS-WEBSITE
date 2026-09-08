import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiTarget = env.VITE_API_BASE || 'http://localhost:5000';

  return {
    plugins: [react()],
    resolve: {
      alias: { '@': path.resolve(__dirname, './src') },
    },
    build: {
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks: {
            'three':         ['three'],
            'react-vendor':  ['react', 'react-dom', 'react-router-dom'],
            'markdown':      ['react-markdown'],
          },
        },
      },
    },
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: mode === 'development' ? (env.VITE_API_LOCAL || 'http://localhost:5000') : apiTarget,
          changeOrigin: true,
        },
      },
    },
  };
});
