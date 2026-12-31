/* Màn 07 · Mã hóa và xác thực */
import { createHash } from 'node:crypto';
import { expect, rows, test } from './helpers.mjs';

const PAGE = 'pages/student/student-crypto-auth.html';
const sha256 = (text) => createHash('sha256').update(text).digest('hex'); // tính bằng Node để đối chiếu với trang

test('Caesar: khóa 3 ra đúng bản mã, giải mã về bản rõ', async ({ open }) => {
  const page = await open(PAGE, 'student');
  await expect(page.locator('#caesar-output')).toHaveText('KHQ JDS R WKX YLHQ');
  await page.locator('#caesar-decrypt').click();
  await expect(page.locator('#caesar-output')).toHaveText('HEN GAP O THU VIEN');

  await page.locator('#caesar-text').fill('Hẹn gặp Đạt lúc 9h');
  await page.locator('#caesar-shift').focus();
  await page.keyboard.press('ArrowLeft'); // thanh trượt dùng được bằng phím
  await expect(page.locator('#caesar-key')).toHaveText('2');
  await expect(page.locator('#caesar-output')).toHaveText('JGP ICR FCV NWE 9J');
});

test('RSA: chữ H là 8, khóa thành 17, mở lại ra 8', async ({ open }) => {
  const page = await open(`${PAGE}?lab=2`, 'student');
  await page.locator('#rsa-text').fill('HIJKLMNOPQRS');
  const table = await page.locator('#rsa-table tbody tr').evaluateAll((list) => list.map((row) => [...row.cells].map((cell) => parseInt(cell.textContent, 10) || cell.textContent.trim())));
  expect(table[0].slice(0, 3)).toEqual(['H', 8, 17]);
  expect(table.every((row) => row[3] === row[1]), 'Chữ nào mở ra cũng phải bằng số gốc').toBe(true);
});

test('hàm băm: đúng SHA-256, đếm đúng số ký tự khác nhau', async ({ open }) => {
  const page = await open(`${PAGE}?lab=3`, 'student');
  await page.locator('#hash-first').fill('abc');
  await page.locator('#hash-second').fill('abd');
  await expect(page.locator('#hash-first-code')).toHaveText(/^ba7816bf.*f20015ad$/);
  const [one, two] = [sha256('abc'), sha256('abd')];
  const differ = [...one].filter((letter, i) => letter !== two[i]).length;
  await expect(page.locator('#hash-count')).toContainText(`Khác ${differ}/64 ký tự`);
  await expect(page.locator('#hash-first-code mark')).toHaveCount(differ);
});

test('chữ ký số: đổi một dấu phẩy thì không khớp, đổi lại thì khớp', async ({ open }) => {
  const page = await open(`${PAGE}?lab=4`, 'student');
  await expect(page.locator('#verify-button')).toBeDisabled(); // chưa ký thì chưa có gì để kiểm tra
  await page.locator('#sign-button').click();
  const verify = async (tone) => {
    await page.locator('#verify-button').click();
    await expect(page.locator(`#sign-result .tone-${tone}`)).toBeVisible();
  };
  await verify('defense');
  const text = await page.locator('#sign-text').inputValue();
  await page.locator('#sign-text').fill(text.replace(',', ';'));
  await verify('attack');
  await page.locator('#sign-text').fill(text);
  await verify('defense');
});

test('mật khẩu: chấm đúng mức, không lưu mật khẩu', async ({ open }) => {
  const page = await open(`${PAGE}?lab=5`, 'student');
  for (const [password, level, passed] of [
    ['matkhau123', 'Rất yếu', '1/5'],
    ['abcdefgh', 'Yếu', '1/5'],
    ['meo-xanh-an-pho', 'Tạm được', '3/5'],
    ['abcdeF1!abcd', 'Mạnh', '5/5'],
    ['meo-Xanh-an-pho-2', 'Rất mạnh', '5/5'],
  ]) {
    await page.locator('#password-text').fill(password);
    await expect(page.locator('#password-meter strong'), password).toHaveText(level);
    await expect(page.locator('#password-meter'), password).toContainText(`đạt ${passed} tiêu chí`);
  }
  await page.locator('#panel-password [data-save]').click();
  await expect(page.locator('.toast')).toBeVisible();
  expect((await rows(page, 'progress')).find((row) => row.userId === 4 && row.kind === 'cryptoLab' && row.refId === 5).detail).toEqual({ score: 4 });
  expect(await page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }]))).not.toContain('meo-Xanh');
});

test('ma trận xác thực: ghép đúng hai cách, cùng nhóm thì cảnh báo', async ({ open }) => {
  const page = await open(`${PAGE}?lab=6`, 'student');
  const method = (id) => page.locator(`#matrix-table [value=${id}]`);
  const result = page.locator('#matrix-result');
  await method('fido2').check(); // mật khẩu đã tích sẵn
  await expect(result).toContainText('Mật khẩu + Khóa bảo mật chống được cả 5 kiểu tấn công');
  await method('password').uncheck();
  await method('fido2').uncheck();
  await method('sms').check();
  await method('totp').check();
  await expect(result).toContainText('3/5');
  await expect(result).toContainText('cùng nhóm');
});

test('lưu một bài hai lần vẫn chỉ có một bản ghi, tab có dấu tích', async ({ open }) => {
  const page = await open(`${PAGE}?lab=2`, 'student');
  const save = page.locator('#panel-rsa [data-save]');
  const saved = async () => (await rows(page, 'progress')).filter((row) => row.userId === 4 && row.kind === 'cryptoLab' && row.refId === 2);
  await save.click();
  await expect(page.locator('#tab-2 .icon')).toHaveCount(1);
  await page.locator('#rsa-text').fill('BAN');
  await save.click();
  await expect.poll(async () => (await saved()).map((row) => row.detail)).toEqual([{ text: 'BAN' }]);
});

test('chuyển tab bằng phím mũi tên, ?lab=7 đã đóng thì báo rồi mở bài đầu', async ({ open }) => {
  const page = await open(PAGE, 'student');
  await page.locator('#tab-1').focus();
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('#tab-6')).toBeFocused();
  await expect(page.locator('[role=tabpanel]:visible')).toHaveCount(1);

  const closed = await open(`${PAGE}?lab=7`, 'student');
  await expect(closed.locator('#lab-notice .tone-wait')).toBeVisible();
  await expect(closed.locator('#panel-caesar')).toBeVisible();
});

test('chép bản mã Caesar: luôn chép bản mã, không chép bản rõ hay câu nhắc', async ({ open }) => {
  const page = await open('pages/student/student-crypto-auth.html?lab=caesar', 'student');
  // Mỗi trình duyệt xin quyền clipboard một kiểu, nên thay bằng bản giả để xem trang chép chữ gì
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text) => { window.copied = text; } } }));
  const copy = page.getByRole('button', { name: 'Chép bản mã' });
  const copied = () => page.evaluate(() => window.copied);
  await page.locator('#caesar-text').fill('ABC XYZ');
  await copy.click();
  await expect.poll(copied).toBe('DEF ABC');

  await page.evaluate(() => (window.copied = null));
  await page.locator('#caesar-decrypt').click();
  await expect(page.locator('#caesar-output')).toHaveText('ABC XYZ');
  await copy.click();
  await expect.poll(copied).toBe('DEF ABC');

  await page.evaluate(() => (window.copied = null));
  await page.locator('#caesar-text').fill('');
  await copy.click();
  await expect(page.locator('.toast').last()).toHaveText('Chưa có bản mã để chép.');
  expect(await copied()).toBeNull();

  await page.locator('#caesar-text').fill('ABC');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined })); // như khi mở bằng http
  await copy.click();
  await expect(page.locator('.toast').last()).toContainText('Không chép được bản mã');
});
