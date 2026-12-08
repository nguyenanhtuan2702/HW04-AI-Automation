import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

const studentId = process.env.STUDENT_ID || 'YOUR_STUDENT_ID';
const startedAt = new Date().toISOString();
const activePool = process.env.ACTIVE_POOL || 'full-suite';
const outputFolder = process.env.PLAYWRIGHT_HTML_OUTPUT_DIR || `reports/${activePool}`;
const reportTitle = `Run by: ${studentId} | ${startedAt}`;
const baseURL = process.env.BASE_URL || process.env.WEB_BASE_URL || 'http://localhost:5173';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 7_000 },
  outputDir: 'test-results',
  name: reportTitle,
  metadata: {
    'Run by': studentId,
    'Run timestamp (ISO)': startedAt,
    'Feature group': activePool
  },
  reporter: [
    ['html', { outputFolder, open: 'never', title: reportTitle }],
    ['list']
  ],
  use: {
    baseURL,
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ]
});
