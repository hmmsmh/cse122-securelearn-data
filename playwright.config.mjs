/* Cấu hình cho `npm test`: mở từng trang bằng trình duyệt thật rồi tự thao tác.
   Có máy chủ riêng ở một cổng trống nên không đụng tới `npm start`.

   npm test                          thử hết, bằng Chrome hoặc Edge có sẵn trên máy
   npm test -- -g notifications      chỉ thử trang notifications
   npx playwright test --project=firefox   thử bằng Firefox (cần chạy trước: npx playwright install firefox) */
import { existsSync } from 'node:fs';
import { createServer } from 'node:net';
import { join } from 'node:path';
import { defineConfig, devices } from '@playwright/test';

const freePort = () =>
  new Promise((done) => {
    const probe = createServer().listen(0, () => {
      const { port } = probe.address();
      probe.close(() => done(port));
    });
  });
process.env.TEST_PORT ??= String(await freePort()); // các tiến trình con đọc lại tệp này, phải ra cùng một cổng
const baseURL = `http://localhost:${process.env.TEST_PORT}/cse122-securelearn-data/`;

/** Chrome trước, không có thì Edge. Chrome nằm chỗ khác thì đặt biến môi trường CHROME_PATH. */
const windows = (tail) => ['PROGRAMFILES', 'PROGRAMFILES(X86)', 'LOCALAPPDATA'].map((key) => join(process.env[key] ?? '', tail));
const executablePath = [
  process.env.CHROME_PATH ?? '',
  '/opt/google/chrome/chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ...windows('Google/Chrome/Application/chrome.exe'),
  '/opt/microsoft/msedge/msedge',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  ...windows('Microsoft/Edge/Application/msedge.exe'),
].find((path) => path && existsSync(path));

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 4 : undefined,
  reporter: [['dot'], ['json', { outputFile: 'test-results/results.json' }]],
  webServer: { command: `node scripts/serve.mjs ${process.env.TEST_PORT}`, url: baseURL },
  use: {
    baseURL,
    viewport: { width: 1440, height: 900 },
    locale: 'vi-VN',
    timezoneId: 'Asia/Ho_Chi_Minh',
    actionTimeout: 8_000,
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'local', use: { launchOptions: { executablePath } } },
    { name: 'chrome', use: { channel: 'chrome' } },
    { name: 'edge', use: { channel: 'msedge' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'safari', use: { browserName: 'webkit' } },
    { name: 'phone', use: { ...devices['Pixel 7'], channel: 'chrome' } },
    { name: 'shots', testMatch: 'shots.mjs', use: { launchOptions: { executablePath } } },
  ],
});
