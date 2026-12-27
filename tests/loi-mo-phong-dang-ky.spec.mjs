/* Các lỗi tìm thấy khi duyệt PR #17 và #20 (màn 02, 05, 18). Bài thử theo đặc tả của từng màn nằm ở tests/<trang>.spec.mjs. */
import { expect, rows, settle, test } from './helpers.mjs';

const SIM = 'pages/student/student-attack-sim.html';

test('mô phỏng mẫu: chỉ có một hàng nút điều khiển, tới bước cuối thì mời đăng ký', async ({ open }) => {
  const page = await open('pages/visitor/visitor-attack-preview.html');
  const next = page.getByRole('button', { name: 'Bước tiếp' });
  await expect(next).toHaveCount(1);
  for (let step = 0; step < 4; step += 1) await next.click();
  await expect(page.locator('.sim-head h2')).toContainText('5/5');
  await expect(page.locator('#completion-callout')).toContainText('Đăng ký');
});

test('mô phỏng: đổi bước bằng bàn phím thì con trỏ vẫn ở trong khung', async ({ open }) => {
  const page = await open(`${SIM}?scenario=1`, 'student');
  const title = page.locator('.sim-head h2');
  await page.getByRole('button', { name: 'Bước tiếp' }).press('Enter');
  await expect(page.getByRole('button', { name: 'Bước tiếp' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(title).toContainText('3/5');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await expect(title).toContainText('5/5');
  await expect(page.locator('.step-dot[aria-current=step]'), 'Nút Bước tiếp bị khóa thì con trỏ sang ô số bước').toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(title).toContainText('4/5');
});

test('mô phỏng: ghi chú đi theo dữ liệu đầu vào đang chọn', async ({ open }) => {
  const page = await open(`${SIM}?scenario=1`, 'student');
  const { inputs } = (await rows(page, 'attackScenarios')).find((row) => row.id === 1);
  for (const input of [...inputs.slice(1), inputs[0]]) { // đầu vào thứ nhất đang được chọn sẵn nên thử sau cùng
    await page.getByRole('radio', { name: input.label }).check();
    await expect(page.locator('#input-panel .choice small')).toHaveText([input.note]);
    await expect(page.getByRole('radio', { name: input.label })).toBeFocused();
  }
});

test('mô phỏng: ô tình huống nào cũng có biểu tượng', async ({ open }) => {
  const page = await open(SIM, 'student');
  const missing = await page.locator('main svg use').evaluateAll(async (items) => {
    const sprite = await (await fetch(items[0].href.baseVal.split('#')[0])).text();
    return items.map((item) => item.href.baseVal.split('#')[1]).filter((name) => !sprite.includes(`id="${name}"`));
  });
  expect(missing).toEqual([]);
});

test('đăng ký: không báo được cho quản trị viên thì tài khoản vẫn tính là đã gửi', async ({ open }) => {
  const page = await open('register.html');
  await page.getByLabel('Họ và tên').fill('Sinh viên gửi một lần');
  await page.getByLabel('Email').fill('mot-lan@securelearn.test');
  await page.getByLabel('Lớp').selectOption({ index: 1 });
  await page.locator('#password').fill('SecureLearn@2026!');
  await page.getByLabel('Nhập lại mật khẩu').fill('SecureLearn@2026!');
  await page.getByLabel('Tôi chỉ dùng kiến thức trong khóa để phòng thủ.').check();
  await page.evaluate(() => {
    // Lần ghi thứ nhất là tài khoản, từ lần thứ hai (thông báo) trở đi thì hỏng
    const real = Storage.prototype.setItem;
    let writes = 0;
    Storage.prototype.setItem = function (...args) {
      if (this === localStorage && ++writes > 1) throw new Error('Bộ nhớ đầy');
      return real.apply(this, args);
    };
  });
  await page.getByRole('button', { name: 'Gửi đăng ký' }).click();
  await expect(page.locator('.register-done')).toContainText('đang chờ quản trị viên duyệt');
  await page.reload();
  await settle(page);
  expect((await rows(page, 'users')).filter((user) => user.email === 'mot-lan@securelearn.test')).toHaveLength(1);
});
