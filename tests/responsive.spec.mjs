/* TASK-03 · Co giãn dùng chung */
import { expect, test } from './helpers.mjs';

test('bảng đổi thành thẻ có tên cột ở 360px', async ({ open }) => {
  const page = await open('pages/admin/admin-user-management.html', 'admin', { width: 360 });
  const table = page.locator('#user-table');
  await expect(table.locator('tbody tr')).toHaveCount(12);
  const result = await table.evaluate((element) => ({
    rowDisplay: getComputedStyle(element.querySelector('tbody tr')).display,
    headPosition: getComputedStyle(element.querySelector('thead')).position,
    labels: [...element.querySelectorAll('tbody td, tbody th')].every((cell) => cell.dataset.label),
    visibleLabels: [...element.querySelectorAll('tbody td, tbody th')].every((cell) => {
      const content = getComputedStyle(cell, '::before').content;
      return content !== 'none' && content !== '""' && content.trim() !== '';
    }),
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }));
  expect(result.rowDisplay).toBe('block');
  expect(result.headPosition).toBe('absolute');
  expect(result.labels).toBe(true);
  expect(result.visibleLabels).toBe(true);
  expect(result.overflow).toBeLessThanOrEqual(0);
});

test('menu điện thoại mở, đóng bằng Esc và trả con trỏ về nút mở', async ({ open }) => {
  const page = await open('pages/student/student-dashboard.html', 'student', { width: 360 });
  const menu = page.getByRole('button', { name: 'Mở menu' });
  await menu.click();
  await expect(page.locator('body')).toHaveAttribute('data-menu', 'open');
  const sidebar = page.locator('.sidebar');
  await expect(sidebar).toBeVisible();
  const signOut = sidebar.getByRole('button', { name: 'Đăng xuất' });
  await signOut.focus();
  await expect(signOut).toBeFocused();
  const controls = await page.locator('.sidebar a, .sidebar button').evaluateAll((items) => items.map((item) => item.getBoundingClientRect().height));
  expect(controls.every((height) => height >= 44)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(sidebar).toBeHidden();
  await expect(page.locator('body')).not.toHaveAttribute('data-menu', 'open');
  await expect(page.getByRole('button', { name: 'Mở menu' })).toBeFocused();
});

test('màn hình ngang 740x360 vẫn chừa khoảng cho đầu trang', async ({ open }) => {
  const page = await open('pages/student/student-dashboard.html', 'student', { width: 740 });
  await page.setViewportSize({ width: 740, height: 360 });
  const result = await page.evaluate(() => {
    const topbar = document.querySelector('.topbar').getBoundingClientRect();
    const main = document.querySelector('main').getBoundingClientRect();
    return { topbarBottom: topbar.bottom, mainTop: main.top, topbarHeight: topbar.height, overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth };
  });
  expect(result.mainTop).toBeGreaterThanOrEqual(result.topbarBottom);
  expect(result.topbarHeight).toBeLessThan(120);
  expect(result.overflow).toBeLessThanOrEqual(0);
});
