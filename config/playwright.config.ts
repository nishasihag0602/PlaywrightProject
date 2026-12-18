
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: '../tests',

  timeout: 30_000,

  expect: {
    timeout: 5_000,
  },

  fullyParallel: true,

  forbidOnly: Boolean(process.env.CI),

  retries: process.env.CI ? 2 : 0,

  reporter: [
    ['list'],
    ['html', {
      outputFolder: '../playwright-report',
      open: 'never'
    }],
  ],

  outputDir: '../test-results',

  use: {
    ...devices['Desktop Chrome'],
    browserName: 'chromium',
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },

});
