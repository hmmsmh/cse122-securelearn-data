/* Màn 23 · Không có quyền */
import { expect, test } from './helpers.mjs';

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
