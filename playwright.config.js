import { defineConfig, devices } from '@playwright/test';

const PORT = process.env.PW_PORT || '3100';
const BASE_URL = `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  expect: {
    timeout: 10_000,
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.01
    }
  },
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: BASE_URL,
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'on',
    video: 'off'
  },
  snapshotPathTemplate: '{testDir}/__screenshots__/{testFilePath}/{arg}{ext}',
  webServer: {
    command: 'node apps/web/server.js',
    port: Number(PORT),
    reuseExistingServer: true,
    timeout: 120_000,
    env: {
      ...process.env,
      PORT,
      HOST: '127.0.0.1',
      NODE_ENV: 'test',
      TEST_MODE: '1'
    }
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ]
});
