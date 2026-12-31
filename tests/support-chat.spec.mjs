import { test as mockNim } from '@playwright/test';
import { test, expect, screens, checkPage } from './helpers.mjs';
import { guide } from '../js/modules/support-guide.js';

const button = (page, name) => page.getByRole('button', { name, exact: true });
const launch = (page) => button(page, 'Hỏi đáp SecureLearn');
const log = (page) => page.getByRole('log', { name: 'Tin nhắn' });
const field = (page) => page.locator('#support-question');
async function ask(page, text) {
  await field(page).fill(text);
  await field(page).press('Enter');
}

test('Hỏi đáp dùng hướng dẫn của 24 màn, chạy tại chỗ và trả con trỏ khi đóng', async ({ open }) => {
  expect(guide.map((entry) => entry.path)).toEqual(screens.map((screen) => screen.path));
  const page = await open('index.html');
  await launch(page).press('Enter');
  await expect(field(page)).toBeFocused();
  await checkPage(page, [1280, 360]);
  await ask(page, 'trang nay');
  await expect(log(page)).toContainText(guide[0].answer);
  await ask(page, 'Làm sao để nộp bài?');
  await expect(log(page)).toContainText(guide[5].answer);
  await expect(log(page).getByRole('link')).toHaveAttribute('href', /\/login\.html$/);
  await field(page).press('Escape');
  await expect(launch(page)).toBeFocused();
});

test('Hỏi đáp gợi ý đúng vai trò trên điện thoại và chặn khóa nhập sai chỗ', async ({ open }) => {
  const page = await open(guide[3].path, 'student', { theme: 'light', width: 360 });
  await launch(page).click();
  await button(page, guide[5].question).click();
  await expect(log(page).getByRole('link')).toHaveAttribute('href', new RegExp(guide[5].path + '$'));
  await button(page, 'Cuộc trò chuyện mới').click();
  await ask(page, sampleKey);
  await expect(log(page)).toBeEmpty();
  await expect(page.locator('.support-progress')).toContainText('khóa bí mật');
  await button(page, 'Nhập API key').click();
  await expect(page.locator('#support-key')).toHaveAttribute('type', 'password');
  await page.locator('#support-key').fill('sai');
  await button(page, 'Dùng khóa').click();
  await expect(page.locator('#support-key-error')).toContainText('nvapi-');
  await checkPage(page, [360]);
});

// Chỉ trong bài thử này, chặn yêu cầu tới cổng trước khi ra mạng.
const sampleKey = 'nvapi-' + 'test'.repeat(8);
mockNim('Hỏi đáp NIM giới hạn ngữ cảnh, hiển thị chữ thuần, cho thử lại và xóa khóa', async ({ page }) => {
  const calls = [];
  let status = 200;
  await page.route('https://securelearn-nim-datan.petiteislet8192.chatgpt.site/api/chat', async (route) => {
    const request = route.request();
    const headers = {
      'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST',
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    };
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    calls.push({ auth: request.headers().authorization, data: request.postDataJSON() });
    await route.fulfill({ status, headers, json: { answer: '<b>Chỉ hiển thị chữ</b>' } });
  });
  await page.goto('index.html');
  await launch(page).click();
  await ask(page, 'Nội dung cũ');
  const connect = async () => {
    await button(page, 'Nhập API key').click();
    await page.locator('#support-key').fill(sampleKey);
    await button(page, 'Dùng khóa').click();
    await expect(page.locator('#support-key')).toHaveValue('');
  };
  await connect();
  expect(calls).toHaveLength(0);
  const replies = log(page).getByText('<b>Chỉ hiển thị chữ</b>', { exact: true });
  for (let i = 1; i <= 5; i++) {
    await ask(page, 'Câu ' + i);
    await expect(replies).toHaveCount(i);
  }
  await expect(log(page).locator('b')).toHaveCount(0);
  expect(calls[0]).toEqual({ auth: 'Bearer ' + sampleKey, data: { screen: 1, role: 'visitor', turns: ['Câu 1'] } });
  expect(calls[4].data.turns).toHaveLength(7);
  expect(calls[4].data.turns[0]).toBe('Câu 2');
  expect(await page.evaluate(() => JSON.stringify([localStorage, sessionStorage]))).not.toContain(sampleKey);
  status = 429;
  await ask(page, 'Cách nộp bài?');
  await expect(log(page)).toContainText('giới hạn yêu cầu');
  await expect(log(page)).toContainText(guide[5].answer);
  status = 200;
  await button(page, 'Thử lại').click();
  await expect(replies).toHaveCount(6);
  await button(page, 'Quản lý khóa').click();
  await button(page, 'Xóa khóa').click();
  await ask(page, 'Góp ý');
  await expect(log(page)).toContainText(guide[2].answer);
  expect(calls).toHaveLength(7);
  await connect();
  await page.reload();
  await launch(page).click();
  await expect(button(page, 'Nhập API key')).toBeVisible();
  await expect(log(page)).toBeEmpty();
});
