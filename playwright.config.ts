import { defineConfig } from '@playwright/test';
import { localBaseUrl } from './tests/support/base-url.js';

export default defineConfig({
  testDir: './tests',
  outputDir: './reports/test-results',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { outputFolder: './reports/html', open: 'never' }]],
  use: {
    baseURL: localBaseUrl(),
  },
});
