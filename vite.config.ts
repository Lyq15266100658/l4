import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    define: {
      // Safely inject the API key. If not present, default to empty string to prevent build error.
      'process.env.API_KEY': JSON.stringify(env.VITE_API_KEY || ''),
    },
    build: {
      outDir: 'dist',
    },
  };
});