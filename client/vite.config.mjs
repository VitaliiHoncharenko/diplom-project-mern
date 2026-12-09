import { defineConfig, transformWithEsbuild } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    {
      name: 'jsx-in-existing-js-files',
      enforce: 'pre',
      transform(code, id) {
        if (id.includes('/src/') && id.endsWith('.js')) {
          return transformWithEsbuild(code, id, { loader: 'jsx', jsx: 'transform' });
        }
      },
    },
    react({ jsxRuntime: 'classic' }),
  ],
  optimizeDeps: { esbuildOptions: { loader: { '.js': 'jsx' } } },
  server: { port: 3000, proxy: { '/api': 'http://localhost:5000' } },
  build: { outDir: 'build' },
  test: { globals: true, environment: 'jsdom', setupFiles: ['./src/setupTests.js'] },
});
