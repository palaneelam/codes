import { defineConfig, devices } from '@playwright/test';

declare const process: { env: { CI?: string } };

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  use: {
    // Set OrangeHRM demo as your base URL
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    // Take screenshot on failure
    screenshot: 'only-on-failure',
    // Record video on failure
    video: 'retain-on-failure',
    // Show browser (change to false for headless)
    headless: false,
  },
  reporter: 'html',
});

