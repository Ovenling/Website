import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  cacheDir: fileURLToPath(new URL('../../../../../node_modules/.vite/yellow-pi/', import.meta.url)),
  test: { include: ['tests/unit/**/*.test.ts'], testTimeout: 5000 },
});
