import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';
import { delimiter, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = new URL('../../../../../', import.meta.url);
const host = '127.0.0.1';
const port = 4177;
const appUrl = `http://${host}:${port}/yellow-pi/app/`;
// Keep the preview in Playwright's process tree so it shuts down with the suite.
const preview = `import { preview } from 'astro'; await preview({ server: { host: '${host}', port: ${port} } });`;
const systemChromium = (process.env.PATH ?? '')
  .split(delimiter)
  .map((dir) => join(dir, 'chromium'))
  .find(existsSync);
export default defineConfig({
  testDir: './tests/browser',
  outputDir: fileURLToPath(new URL('outputs/yellow-pi/browser/', projectRoot)),
  fullyParallel: false,
  workers: 1,
  timeout: 30_000,
  reporter: 'list',
  use: {
    baseURL: appUrl,
    browserName: 'chromium',
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || systemChromium,
      args: ['--no-sandbox'],
    },
    viewport: { width: 1440, height: 1080 },
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: `node --input-type=module --eval "${preview}"`,
    cwd: fileURLToPath(projectRoot),
    url: appUrl,
    timeout: 10_000,
  },
});
