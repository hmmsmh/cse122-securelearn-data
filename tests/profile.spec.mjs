/* Màn 20 · Hồ sơ của bạn */
import { checkPage, expect, rows, settle, signIn, test } from './helpers.mjs';

const PAGE = 'profile.html';
const OLD = 'SecureLearn@2026';
const NEW = 'Trăng-Sáng-2027-Vườn';
const user = async (page, id) => (await rows(page, 'users')).find((row) => row.id === id);
const nameOnTop = (page) => page.locator('.topbar a[href$="profile.html"]');

test('đổi tên: đầu trang đổi ngay, tải lại vẫn giữ, thẻ HTML chỉ là chữ', async ({ open }) => {
  const page = await open(PAGE, 'student');
  const save = page.locator('#info-form [type=submit]');
  await expect(save).toBeDisabled(); // chưa sửa gì
  await page.locator('#name').fill('A');
  await save.click();
  await expect(page.locator('#name-error')).toHaveText('Cần ít nhất 2 ký tự, hiện có 1.');

  await page.locator('#name').fill('  <i>An</i>  ');
  await save.click();
  await expect(nameOnTop(page)).toContainText('<i>An</i>');
  await expect(page.locator('.topbar i')).toHaveCount(0);
  await expect(save).toBeDisabled();
  expect(await user(page, 4)).toMatchObject({ name: '<i>An</i>', email: 'sv@securelearn.test', role: 'student' });

  await page.reload();
  await settle(page);
  await expect(nameOnTop(page)).toContainText('<i>An</i>');
});

test('đổi mật khẩu: sai ô nào báo ô đó, xong thì vào được bằng mật khẩu mới', async ({ open }) => {
  const page = await open(PAGE, 'student');
  const save = page.locator('#password-form [type=submit]');
  const error = (name) => page.locator(`#${name}-error`);
  const send = async (current, password, confirm) => {
    await page.locator('#current').fill(current);
    await page.locator('#password').fill(password);
    await page.locator('#confirm').fill(confirm);
    await save.click();
  };
  await expect(save).toBeDisabled();
  await send(OLD, 'ngắn', 'ngắn');
  await expect(error('password')).toContainText('Mật khẩu cần ít nhất 12 ký tự');
  await checkPage(page, [1440, 360]);
  await send(OLD, OLD, OLD);
  await expect(error('password')).toHaveText('Mật khẩu mới phải khác mật khẩu hiện tại.');
  await send(OLD, NEW, `${NEW}x`);
  await expect(error('confirm')).toHaveText('Hai lần nhập chưa giống nhau.');
  await send('sai-mat-khau', NEW, NEW);
  await expect(error('current')).toHaveText('Mật khẩu hiện tại chưa đúng.');
  expect(await signIn(page, 'sv@securelearn.test', OLD)).toBe('Nguyễn An');

  await send(OLD, NEW, NEW);
  await expect(page.locator('.toast')).toContainText('Đã đổi mật khẩu');
  for (const name of ['current', 'password', 'confirm']) await expect(page.locator(`#${name}`)).toHaveValue('');
  expect(await signIn(page, 'sv@securelearn.test', OLD)).toBe('Sai email hoặc mật khẩu.');
  expect(await signIn(page, 'sv@securelearn.test', NEW)).toBe('Nguyễn An');
});

test('nút đổi thành “Đang lưu…” trong lúc chờ, lưu xong hay lỗi đều về đúng chữ cũ', async ({ open }) => {
  const page = await open(PAGE, 'student');
  // Ghi lại mọi lần chữ trên nút thay đổi, vì lưu vào LocalStorage quá nhanh để nhìn kịp
  await page.evaluate(() => {
    window.labels = [];
    document.querySelectorAll('form [type=submit]').forEach((button) => {
      new MutationObserver(() => window.labels.push(button.textContent)).observe(button, { childList: true });
    });
  });
  const labels = () => page.evaluate(() => window.labels);
  const forget = () => page.evaluate(() => { window.labels = []; });

  await page.locator('#name').fill('Nguyễn An Bình');
  await page.locator('#info-form [type=submit]').click();
  await expect.poll(labels).toEqual(['Đang lưu…', 'Lưu thông tin']);
  await forget();

  await page.locator('#current').fill(OLD);
  await page.locator('#password').fill(NEW);
  await page.locator('#confirm').fill(NEW);
  await page.locator('#password-form [type=submit]').click();
  await expect.poll(labels).toEqual(['Đang lưu…', 'Đổi mật khẩu']);

  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('hết chỗ'); }; });
  await page.locator('#name').fill('Tên khác');
  await page.locator('#info-form [type=submit]').click();
  await expect(page.locator('.toast.tone-attack')).toBeVisible();
  await expect(page.locator('#info-form [type=submit]')).toHaveText('Lưu thông tin');
  await expect(page.locator('#info-form [type=submit]')).toBeEnabled();
});
