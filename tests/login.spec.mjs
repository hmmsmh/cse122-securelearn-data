/* Màn 17 · Đăng nhập */
import { expect, test } from './helpers.mjs';

test('đăng nhập tài khoản sinh viên rồi vào đúng bảng điều khiển', async ({ open }) => {
  const page = await open('login.html');
  await page.getByLabel('Email').fill('sv@securelearn.test');
  await page.getByLabel('Mật khẩu').fill('SecureLearn@2026');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page).toHaveURL(/pages\/student\/student-dashboard\.html$/);
});

test('báo đúng trạng thái tài khoản bị chặn', async ({ open }) => {
  const page = await open('login.html');
  for (const [email, message] of [
    ['dat@securelearn.test', 'đang chờ quản trị viên duyệt'],
    ['test123@securelearn.test', 'đã bị từ chối'],
    ['yen@securelearn.test', 'đã bị vô hiệu hóa'],
  ]) {
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Mật khẩu').fill('SecureLearn@2026');
    await page.getByRole('button', { name: 'Đăng nhập' }).click();
    await expect(page.locator('#login-state')).toContainText(message);
  }
});

test('đường dẫn next ngoài dự án vẫn đưa về bảng điều khiển', async ({ open }) => {
  const page = await open('login.html?next=https://example.com');
  await page.getByLabel('Email').fill('sv@securelearn.test');
  await page.getByLabel('Mật khẩu').fill('SecureLearn@2026');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page).toHaveURL(/pages\/student\/student-dashboard\.html$/);
});

