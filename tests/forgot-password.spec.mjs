/* Màn 19 · Đặt lại mật khẩu */
import { checkPage, expect, rows, settle, signIn, test } from './helpers.mjs';

const PAGE = 'forgot-password.html';
const NEW = 'Trăng-Sáng-2027-Vườn';
const code = async (page) => (await page.locator('#demo-title').textContent()).match(/\d{6}/)?.[0];
const wrong = (right) => (right === '111111' ? '222222' : '111111');
const enterCode = async (page, value) => {
  await page.locator('#code').fill(value);
  await page.locator('#code').press('Enter');
};
const askCode = async (page, email) => {
  await page.locator('#email').fill(email);
  await page.locator('#email').press('Enter');
  await expect(page.locator('#code-form')).toBeVisible();
};

test('đi trọn ba bước, đăng nhập được bằng mật khẩu mới', async ({ open }) => {
  const page = await open(PAGE);
  await askCode(page, 'sv@securelearn.test');
  await checkPage(page, [1440, 360]);
  const right = await code(page);
  await enterCode(page, wrong(right));
  await expect(page.locator('#code-error')).toContainText('Mã chưa đúng. Bạn còn 4 lần thử.');
  await enterCode(page, right);

  const save = async (password, again = password) => {
    await page.locator('#password').fill(password);
    await page.locator('#confirm').fill(again);
    await page.locator('#password-form [type=submit]').click();
  };
  await save('matkhau123');
  await expect(page.locator('#password-error')).toHaveText('Mật khẩu chưa đạt đủ tiêu chí bên dưới.');
  await checkPage(page, [1440, 360]);
  await save(NEW, `${NEW}x`);
  await expect(page.locator('#confirm-error')).toHaveText('Hai lần nhập chưa giống nhau.');
  await save('SecureLearn@2026');
  await expect(page.locator('#password-error')).toHaveText('Mật khẩu mới phải khác mật khẩu cũ.');
  await save(NEW);
  await expect(page.locator('#done')).toBeVisible();

  expect(JSON.stringify(await rows(page, 'users')), 'Chỉ lưu mã băm, không lưu mật khẩu').not.toContain('Vườn');
  expect(await signIn(page, 'sv@securelearn.test', 'SecureLearn@2026')).toBe('Sai email hoặc mật khẩu.');
  expect(await signIn(page, 'sv@securelearn.test', NEW)).toBe('Nguyễn An');
});

test('email lạ: câu báo giống hệt email có thật, không có mã nào', async ({ open }) => {
  const hint = async (page, email) => {
    await askCode(page, email);
    return (await page.locator('#code-hint').innerText()).replace(email, 'EMAIL').replace(/\d\d:\d\d/, '');
  };
  const real = await open(PAGE);
  const stranger = await open(PAGE);
  expect(await hint(stranger, 'nguoila@securelearn.test')).toBe(await hint(real, 'chau@securelearn.test'));
  expect(await code(stranger)).toBeUndefined();
  await enterCode(stranger, '123456');
  await expect(stranger.locator('#code-error')).toContainText('Mã chưa đúng');
});

test('quá 2 phút thì khóa ô mã, gửi lại thì mã cũ hết hiệu lực', async ({ open }) => {
  const page = await open(PAGE);
  await page.clock.install(); // đồng hồ giả, tua được
  await askCode(page, 'sv@securelearn.test');
  await expect(page.locator('#resend')).toBeDisabled(); // chờ 30 giây mới gửi lại được
  const old = await code(page);
  await page.clock.fastForward('02:05');
  await expect(page.locator('#code-error')).toContainText('Mã đã hết hạn');
  await expect(page.locator('#code')).not.toBeEditable();

  await page.locator('#resend').click();
  await expect(page.locator('#countdown')).toHaveText(/^0[12]:\d\d$/);
  const fresh = await code(page);
  expect(fresh).not.toBe(old);
  await enterCode(page, old);
  await expect(page.locator('#code-error')).toContainText('Mã chưa đúng');
  await enterCode(page, fresh);
  await expect(page.locator('#password-form')).toBeVisible();
});

test('sai 5 lần thì mã bị hủy', async ({ open }) => {
  const page = await open(PAGE);
  await askCode(page, 'chau@securelearn.test');
  const right = await code(page);
  for (let i = 0; i < 5; i += 1) await enterCode(page, wrong(right));
  await expect(page.locator('#code-error')).toContainText('Bạn nhập sai 5 lần');
  await expect(page.locator('#code')).not.toBeEditable();
  await settle(page);
});
