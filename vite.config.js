import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

function noJekyllPlugin() {
  return {
    name: 'write-nojekyll',
    closeBundle() {
      const outDir = path.resolve(process.cwd(), 'dist');
      if (fs.existsSync(outDir)) {
        fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
      }
    },
  };
}

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2020',
  },
  plugins: [noJekyllPlugin()],
  test: {
    environment: 'node',
    include: ['tests/**/*.test.js'],
  },
});
