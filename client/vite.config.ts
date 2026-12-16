import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const rawApiTarget = (env.VITE_API_PROXY_TARGET || env.VITE_API_BASE || '').trim();
  const apiTarget = /^https?:\/\//i.test(rawApiTarget)
    ? rawApiTarget
    : mode === 'production'
      ? 'https://trs-website.onrender.com'
      : 'http://localhost:5000';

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
            'three-stdlib':  ['three-stdlib'],
            'react-three':   ['@react-three/fiber', '@react-three/drei', '@react-three/postprocessing', 'postprocessing'],
            'gsap':          ['gsap'],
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
