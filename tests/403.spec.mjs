/* Màn 23 · Không có quyền */
import { expect, settle, test } from './helpers.mjs';

test('nói rõ trang cần vai trò nào, bạn đang là ai, rồi đưa về đúng chỗ', async ({ open }) => {
  const page = await open('403.html?can=admin', 'student');
  await expect(page.locator('#error-text')).toContainText('Quản trị viên');
  await expect(page.locator('#error-text')).toContainText('Sinh viên');
  await page.locator('#error-actions .btn-primary').click();
  await expect(page).toHaveURL(/student-dashboard\.html$/);
});

test('khách thì được mời đăng nhập, chữ lạ trên địa chỉ không thành thẻ', async ({ open }) => {
  const page = await open('403.html?can=<b>x</b>');
  await expect(page.locator('main')).toContainText(/đăng nhập/i);
  await expect(page.locator('main b')).toHaveCount(0);
});

test('chưa đăng nhập: nút chính là Đăng nhập, không có nút Đổi tài khoản', async ({ open }) => {
  const page = await open('403.html?can=admin');
  await expect(page.locator('#error-actions .btn-primary')).toHaveText('Đăng nhập');
  await expect(page.locator('#error-actions .btn-primary')).toHaveAttribute('href', /login\.html$/);
  await expect(page.locator('#error-actions button')).toHaveCount(0);
});

test('giá trị can lạ thì hiện câu chung, không in giá trị người dùng gõ ra màn hình', async ({ open }) => {
  const page = await open('403.html?can=' + encodeURIComponent('<img src=x onerror=alert(1)>'), 'student');
  await expect(page.locator('#error-text')).toHaveText(/Trang này dành cho vai trò khác\. Bạn đang đăng nhập với vai trò Sinh viên\./);
  await expect(page.locator('main img')).toHaveCount(0); // không dựng được thẻ từ giá trị trên địa chỉ
  await expect(page.locator('#error-actions .btn-primary')).toHaveText('Về bảng điều khiển của tôi');
});

test('Đổi tài khoản xoá phiên rồi về trang đăng nhập', async ({ open }) => {
  const page = await open('403.html?can=teacher', 'student');
  await page.getByRole('button', { name: 'Đổi tài khoản' }).click();
  await expect(page).toHaveURL(/login\.html$/);
  await settle(page);
  expect(await page.evaluate(() => sessionStorage.getItem('securelearn.session'))).toBe(null);
});

test('đăng xuất ở thanh bên vẫn về trang chủ', async ({ open }) => {
  const page = await open('pages/student/student-dashboard.html', 'student');
  const menu = page.getByRole('button', { name: 'Mở menu' });
  if (await menu.isVisible()) {
    await menu.click();
    await expect(page.getByRole('button', { name: 'Đóng menu' })).toHaveAttribute('aria-expanded', 'true');
  }
  await page.locator('[data-sign-out]').click();
  await expect(page).toHaveURL(/index\.html$/);
  expect(await page.evaluate(() => sessionStorage.getItem('securelearn.session'))).toBe(null);
});
