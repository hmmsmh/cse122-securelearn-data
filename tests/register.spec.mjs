/* Màn 18 · Đăng ký */
import { expect, rows, test } from './helpers.mjs';

test('báo mật khẩu phổ biến và giữ dữ liệu an toàn khi đăng ký', async ({ open }) => {
  const page = await open('register.html');
  await page.locator('#password').fill('matkhau123');
  await expect(page.locator('#password-strength')).toContainText('Không nằm trong danh sách phổ biến');

  const email = `sinhvien-${Date.now()}@securelearn.test`;
  await page.getByLabel('Họ và tên').fill('Sinh viên kiểm thử');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Lớp').selectOption({ index: 1 });
  await page.locator('#password').fill('SecureLearn@2026!');
  await page.getByLabel('Nhập lại mật khẩu').fill('SecureLearn@2026!');
  await page.getByLabel('Tôi chỉ dùng kiến thức trong khóa để phòng thủ.').check();
  await page.getByRole('button', { name: 'Gửi đăng ký' }).click();
  await expect(page.locator('.register-done')).toContainText('đang chờ quản trị viên duyệt');

  const created = (await rows(page, 'users')).find((user) => user.email === email);
  expect(created).toEqual(expect.objectContaining({ role: 'student', status: 'pending' }));
  expect(created.password).toBeUndefined();
  expect(created.passwordHash).toMatch(/^[0-9a-f]{64}$/);
  expect(created.salt).toMatch(/^[0-9a-f]{8}$/);
});

test('đăng nhập tài khoản mới báo đang chờ duyệt', async ({ open }) => {
  const page = await open('register.html');
  const email = `cho-duyet-${Date.now()}@securelearn.test`;
  await page.getByLabel('Họ và tên').fill('Tài khoản chờ duyệt');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Lớp').selectOption({ index: 1 });
  await page.locator('#password').fill('SecureLearn@2026!');
  await page.getByLabel('Nhập lại mật khẩu').fill('SecureLearn@2026!');
  await page.getByLabel('Tôi chỉ dùng kiến thức trong khóa để phòng thủ.').check();
  await page.getByRole('button', { name: 'Gửi đăng ký' }).click();
  await page.getByRole('link', { name: 'Về đăng nhập' }).click();
  // Chờ mô-đun đăng nhập gắn xử lý submit trước khi điền và gửi biểu mẫu.
  await page.waitForURL('**/login.html', { waitUntil: 'domcontentloaded' });
  await page.getByLabel('Email').fill(email);
  await page.locator('#password').fill('SecureLearn@2026!');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page.locator('#login-state')).toContainText('đang chờ quản trị viên duyệt');
});

