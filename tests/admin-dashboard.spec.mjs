/* Màn 14 · Bảng điều khiển Admin */
import { expect, rows, settle, test } from './helpers.mjs';

/* Số đo tương phản lấy từ computed style, nên đổi bảng màu trong css/style.css là bài thử tự theo.
   Chữ cần ≥ 4.5:1, hình như thanh biểu đồ cần ≥ 3:1 (WCAG AA). */
const CONTRAST = () => {
  const channel = (value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const luminance = (color) => {
    const [r, g, b] = (color.match(/[\d.]+/g) ?? []).map(Number);
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  };
  const ratio = (a, b) => {
    const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (high + 0.05) / (low + 0.05);
  };
  const text = [...document.querySelectorAll('#chart-users .bar-label, #chart-users .bar-value, #chart-content .bar-label, #chart-content .bar-value, .bars-title')];
  return {
    text: text.map((el) => ({
      what: `${el.className} “${el.textContent.trim().slice(0, 20)}”`,
      ratio: ratio(getComputedStyle(el).color, getComputedStyle(el.closest('.card')).backgroundColor),
    })),
    bars: [...document.querySelectorAll('.bar-row')].map((row) => ({
      what: row.dataset.label,
      ratio: ratio(getComputedStyle(row.querySelector('.bar-fill')).backgroundColor, getComputedStyle(row.querySelector('.bar-track')).backgroundColor),
    })),
  };
};

const queueCount = (page) => page.locator('#queue-count');

test('lúc đầu có 4 việc chờ: 2 tài khoản và 2 góp ý', async ({ open }) => {
  const page = await open('pages/admin/admin-dashboard.html', 'admin');
  await expect(queueCount(page)).toHaveText('4 việc');
  await expect(page.locator('#queue [data-user]')).toHaveCount(2);
  await expect(page.getByRole('link', { name: 'Xem góp ý' })).toHaveCount(2);
  await expect(page.getByRole('link', { name: 'Xem góp ý' }).first()).toHaveAttribute('href', 'admin-scenario-config.html?tab=feedback');
});

test('hai biểu đồ ghi đúng số tài khoản và số nội dung đang mở', async ({ open }) => {
  const page = await open('pages/admin/admin-dashboard.html', 'admin');
  const value = (chart, label) => page.locator(`#${chart} .bar-row[data-label="${label}"] .bar-value`).textContent();

  expect(await value('chart-users', 'Đang hoạt động')).toBe('8');
  expect(await value('chart-users', 'Đang chờ')).toBe('2');
  expect(await value('chart-users', 'Vô hiệu hóa')).toBe('1');
  expect(await value('chart-users', 'Bị từ chối')).toBe('1');

  expect(await value('chart-content', 'Mô phỏng')).toBe('4/6');
  expect(await value('chart-content', 'Câu hỏi nhận thức')).toBe('18/20');
  expect(await value('chart-content', 'Bài giảng')).toBe('9/11');
  expect(await value('chart-content', 'Phòng thí nghiệm')).toBe('6/7');

  await expect(page.locator('#chart-users figure figcaption')).toHaveText('12 tài khoản');
});

test('duyệt tại chỗ một tài khoản: dòng biến mất, số việc còn 3, thanh Đang hoạt động thành 9', async ({ open }) => {
  const page = await open('pages/admin/admin-dashboard.html', 'admin');
  const row = page.locator('#queue .queue-item', { hasText: 'dat@securelearn.test' });
  await row.getByRole('button', { name: 'Duyệt', exact: true }).click();

  await expect(queueCount(page)).toHaveText('3 việc');
  await expect(page.locator('#queue .queue-item', { hasText: 'dat@securelearn.test' })).toHaveCount(0);
  await expect(page.locator('#chart-users .bar-row[data-label="Đang hoạt động"] .bar-value')).toHaveText('9');
  await expect(page.locator('#chart-users .bar-row[data-label="Đang chờ"] .bar-value')).toHaveText('1');
  expect((await rows(page, 'users')).find((user) => user.email === 'dat@securelearn.test').status).toBe('active');
});

test('từ chối tại chỗ phải nhập lý do tối thiểu 10 ký tự', async ({ open }) => {
  const page = await open('pages/admin/admin-dashboard.html', 'admin');
  const row = page.locator('#queue .queue-item', { hasText: 'vy@securelearn.test' });
  await row.getByRole('button', { name: 'Từ chối' }).click();

  const dialog = page.locator('#reject-dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Từ chối đăng ký' }).click();
  await expect(dialog.locator('#reason-error')).toHaveText('Nhập lý do từ chối.');

  await dialog.locator('[name=reason]').fill('Thiếu');
  await dialog.getByRole('button', { name: 'Từ chối đăng ký' }).click();
  await expect(dialog.locator('#reason-error')).toContainText('Cần ít nhất 10 ký tự');
  await expect(queueCount(page)).toHaveText('4 việc'); // chưa gửi thì chưa mất việc nào

  await dialog.locator('[name=reason]').fill('Hồ sơ chưa đủ thông tin lớp.');
  await dialog.getByRole('button', { name: 'Từ chối đăng ký' }).click();
  await expect(dialog).toBeHidden();
  await expect(queueCount(page)).toHaveText('3 việc');
  expect((await rows(page, 'users')).find((user) => user.email === 'vy@securelearn.test').rejectReason).toBe('Hồ sơ chưa đủ thông tin lớp.');
});

test('renderBars có unit: số hiện kèm phần trăm, giá trị 0 vẫn hiện 0', async ({ open }) => {
  const page = await open('pages/admin/admin-dashboard.html', 'admin');
  const measured = await page.evaluate(async () => {
    const { renderBars } = await import(new URL('js/modules/charts.js', document.querySelector('.logo').href).href);
    const box = document.createElement('div');
    document.querySelector('main').append(box);
    renderBars(box, [{ label: 'Đã xong', value: 50 }, { label: 'Chưa làm', value: 0 }], { caption: 'Thử đơn vị', unit: '%', max: 100 });
    return {
      values: [...box.querySelectorAll('.bar-value')].map((el) => el.textContent),
      widths: [...box.querySelectorAll('.bar-fill')].map((el) => el.style.getPropertyValue('--value')),
    };
  });
  expect(measured.values).toEqual(['50%', '0%']);
  expect(measured.widths).toEqual(['50.00%', '0.00%']);
  // Bài thử chạy trong trang thật: trang phải đang ở trạng thái bình thường, không phải khối lỗi.
  await expect(page.locator('main .state-error')).toHaveCount(0);
});

for (const theme of ['dark', 'light']) {
  test(`nền ${theme === 'dark' ? 'tối' : 'sáng'}: chữ và thanh biểu đồ đủ tương phản`, async ({ open }) => {
    const page = await open('pages/admin/admin-dashboard.html', 'admin', { theme });
    await settle(page);
    const measured = await page.evaluate(CONTRAST);

    expect(measured.text.length).toBeGreaterThan(0);
    for (const item of measured.text) {
      expect.soft(item.ratio, `Chữ ${item.what} chỉ đạt ${item.ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(4.5);
    }
    expect(measured.bars).toHaveLength(8);
    for (const item of measured.bars) {
      expect.soft(item.ratio, `Thanh “${item.what}” chỉ đạt ${item.ratio.toFixed(2)}:1 so với rãnh`).toBeGreaterThanOrEqual(3);
    }
  });
}

test('từ bảng điều khiển mở danh sách chỉ gồm tài khoản chờ duyệt', async ({ open }) => {
  const page = await open('pages/admin/admin-dashboard.html', 'admin');
  await page.getByRole('link', { name: 'Xem tài khoản chờ duyệt' }).click();
  await expect(page).toHaveURL(/admin-user-management\.html\?status=pending$/);
  await expect(page.locator('#filter-status')).toHaveValue('pending');
  await expect(page.locator('#user-table tbody tr')).toHaveCount(2);
});
