import { defineConfig } from '@playwright/test';
import base from './playwright.config';

// The website's screenshots (screenshots/site.screenshots.ts), kept apart from
// the e2e suite: `npm run screenshots` against a running `npm run e2e:stack`.
export default defineConfig({
  ...base,
  testDir: './screenshots',
  testMatch: '*.screenshots.ts',
  fullyParallel: false,
  workers: 1,
});
