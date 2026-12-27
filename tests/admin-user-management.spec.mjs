/* Màn 15 · Quản lý người dùng */
import { expect, rows, signIn, test } from './helpers.mjs';

const PAGE = 'pages/admin/admin-user-management.html';
/* Mật khẩu mẫu của dự án: sha256(salt + 'SecureLearn@2026') khớp passwordHash của cả 12 tài khoản trong db.json. */
const MAT_KHAU = 'SecureLearn@2026';

const table = (page) => page.locator('#user-table tbody tr');
const count = (page) => page.locator('#user-count');

test('lúc đầu đếm 12 tài khoản và 2 chờ duyệt, gõ “chau” không dấu ra đúng một dòng', async ({ open }) => {
  const page = await open(PAGE, 'admin');
  await expect(count(page)).toHaveText('12 tài khoản, 2 đang chờ duyệt');
  await expect(table(page)).toHaveCount(12);

  await page.locator('#filter-search').fill('chau');
  await expect(table(page)).toHaveCount(1);
  await expect(table(page).first()).toContainText('Phạm Bảo Châu');

  // Gõ không dấu vẫn ra, vì api đã bỏ dấu hai bên trước khi so.
  await page.locator('#filter-search').fill('an');
  await expect(table(page).first()).toBeVisible();
  await expect(page.locator('#user-table')).toContainText('Nguyễn An');

  // Dòng đếm tính trên toàn bộ tài khoản, không theo bộ lọc.
  await expect(count(page)).toHaveText('12 tài khoản, 2 đang chờ duyệt');
});

test('lọc không ra ai thì có nút Xóa bộ lọc, bấm là về đủ 12 dòng', async ({ open }) => {
  const page = await open(PAGE, 'admin');
  await page.locator('#filter-search').fill('khong-co-ai-ten-nay');
  await expect(page.locator('#user-table .state-empty')).toBeVisible();
  await page.getByRole('button', { name: 'Xóa bộ lọc' }).click();
  await expect(table(page)).toHaveCount(12);
  await expect(page.locator('#filter-search')).toHaveValue('');
});

test('?status=pending mở sẵn bộ lọc Đang chờ', async ({ open }) => {
  const page = await open(`${PAGE}?status=pending`, 'admin');
  await expect(page.locator('#filter-status')).toHaveValue('pending');
  await expect(table(page)).toHaveCount(2);
  await expect(table(page).first()).toContainText('Đang chờ');
});

test('duyệt Đặng Thảo Vy thì cô ấy đăng nhập được và có thông báo', async ({ open }) => {
  const page = await open(PAGE, 'admin');
  await page.locator('tr[data-user="11"]').getByRole('button', { name: 'Duyệt' }).click();
  await expect(page.locator('.toast')).toContainText('Đã duyệt Đặng Thảo Vy');
  await expect(count(page)).toHaveText('12 tài khoản, 1 đang chờ duyệt');

  const [vy] = (await rows(page, 'users')).filter((user) => user.email === 'vy@securelearn.test');
  expect(vy.status).toBe('active');
  const notes = (await rows(page, 'notifications')).filter((item) => item.userId === 11);
  expect(notes).toHaveLength(1);
  expect(notes[0].read).toBe(false);

  // Đăng nhập bằng chính hàm của dự án, không cần mở trang đăng nhập.
  expect(await signIn(page, 'vy@securelearn.test', MAT_KHAU)).toBe('Đặng Thảo Vy');
});

test('từ chối Bùi Thành Đạt kèm lý do thì đăng nhập thấy đúng lý do đó', async ({ open }) => {
  const page = await open(PAGE, 'admin');
  let nativeDialog = false;
  page.on('dialog', (dialog) => {
    nativeDialog = true;
    dialog.dismiss();
  });

  const reason = 'Lớp ATTT-01 không có sinh viên tên này.';
  await page.locator('tr[data-user="10"]').getByRole('button', { name: 'Từ chối' }).click();
  const dialog = page.locator('.dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('textarea#reject-reason')).toHaveAttribute('aria-describedby', 'reason-error');

  // Lý do ngắn hơn 10 ký tự: lỗi nằm ngay dưới ô, hộp thoại vẫn mở.
  await dialog.locator('textarea#reject-reason').fill('ngắn');
  await dialog.getByRole('button', { name: 'Từ chối đăng ký' }).click();
  await expect(dialog.locator('#reason-error')).toContainText('ít nhất 10 ký tự');
  await expect(dialog).toBeVisible();

  await dialog.locator('textarea#reject-reason').fill(reason);
  await dialog.getByRole('button', { name: 'Từ chối đăng ký' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.locator('.toast')).toContainText('Đã từ chối Bùi Thành Đạt');

  const [dat] = (await rows(page, 'users')).filter((user) => user.email === 'dat@securelearn.test');
  expect(dat.status).toBe('rejected');
  expect(dat.rejectReason).toBe(reason);

  const message = await signIn(page, 'dat@securelearn.test', MAT_KHAU);
  expect(message).toContain('bị từ chối');
  expect(message).toContain(reason);
  expect(nativeDialog, 'Dùng alert() thay cho lỗi dưới ô').toBe(false);
});

test('dòng của Lê Minh Quân ghi Tài khoản của bạn và không có nút Vô hiệu hóa', async ({ open }) => {
  const page = await open(PAGE, 'admin');
  const mine = page.locator('tr[data-user="1"]');
  await expect(mine).toContainText('Tài khoản của bạn');
  await expect(mine.locator('button')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Vô hiệu hóa' })).not.toHaveCount(0);

  // Mở form sửa một tài khoản khác thì đổi vai trò được, còn form của mình thì ô vai trò bị khóa.
  await page.locator('tr[data-user="4"]').getByRole('button', { name: 'Sửa' }).click();
  await expect(page.locator('.dialog select#edit-role')).toBeEnabled();
  await page.locator('.dialog').getByRole('button', { name: 'Hủy' }).click();
});

test('thêm tài khoản: sinh viên phải có lớp, tạo xong hiện mật khẩu tạm dùng được ngay', async ({ open }) => {
  const page = await open(PAGE, 'admin');
  await page.getByRole('button', { name: 'Thêm tài khoản' }).click();
  const dialog = page.locator('.dialog');

  await dialog.locator('#new-name').fill('Người Thử Mới');
  await dialog.locator('#new-email').fill('moi@securelearn.test');
  await dialog.locator('#new-role').selectOption('student');
  await dialog.getByRole('button', { name: 'Tạo tài khoản' }).click();
  await expect(dialog.locator('#email-error')).toHaveText('');
  await expect(dialog.locator('#className-error')).toContainText('cần có lớp');

  await dialog.locator('#new-role').selectOption('teacher');
  await dialog.getByRole('button', { name: 'Tạo tài khoản' }).click();
  const passwordBox = page.locator('.temp-password code');
  await expect(passwordBox).toBeVisible();
  const password = (await passwordBox.textContent()).trim();
  expect(password).toHaveLength(10);

  await page.locator('.dialog').getByRole('button', { name: 'Đã chép xong' }).click();
  await expect(page.locator('.temp-password')).toHaveCount(0);
  await expect(count(page)).toHaveText('13 tài khoản, 2 đang chờ duyệt');
  expect(await signIn(page, 'moi@securelearn.test', password)).toBe('Người Thử Mới');
});

test('email đã có người dùng thì báo ngay dưới ô email', async ({ open }) => {
  const page = await open(PAGE, 'admin');
  await page.getByRole('button', { name: 'Thêm tài khoản' }).click();
  const dialog = page.locator('.dialog');
  await dialog.locator('#new-name').fill('Trùng Email');
  await dialog.locator('#new-email').fill('sv@securelearn.test');
  await dialog.locator('#new-role').selectOption('teacher');
  await dialog.getByRole('button', { name: 'Tạo tài khoản' }).click();
  await expect(dialog.locator('#email-error')).toContainText('đã có tài khoản khác');
  await expect(dialog).toBeVisible();
});

test('360px bảng thành thẻ, nút xuống dòng, không tràn ngang', async ({ open }) => {
  const page = await open(PAGE, 'admin', { width: 360 });
  const seen = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    row: getComputedStyle(document.querySelector('#user-table tbody tr')).display,
    head: getComputedStyle(document.querySelector('#user-table thead')).position,
    wrapping: getComputedStyle(document.querySelector('#user-table .actions')).flexWrap,
    wide: [...document.querySelectorAll('#user-table .actions .btn, .toolbar .input, #add-user')]
      .filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
      .map((el) => el.outerHTML.slice(0, 90)),
  }));
  expect(seen.scroll, `Tràn ngang: ${seen.wide.join('; ')}`).toBeLessThanOrEqual(0);
  expect(seen.row).toBe('block'); // <tr> thành thẻ
  expect(seen.head).toBe('absolute'); // hàng tiêu đề ẩn đi, tên cột lấy từ data-label
  expect(seen.wrapping).toBe('wrap'); // nút tự xuống dòng
  expect(seen.wide).toEqual([]);
});
