import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'app_shell',
      remotes: {
        'mfe_customers': {
          type: 'module',
          name: 'mfe_customers',
          entry: 'http://localhost:3001/remoteEntry.js',
          entryGlobalName: 'mfe_customers',
          shareScope: 'default',
        },
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: '^19.0.0',
        },
        'react-dom': {
          singleton: true,
          requiredVersion: '^19.0.0',
        },
      },
    }),
  ],
  resolve: {
    alias: {
      '@teddy/design-system': path.resolve(__dirname, '../mfe-design-system/dist/index.es.js'),
    },
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 3000,
  },
  preview: {
    port: 3000,
  },
});