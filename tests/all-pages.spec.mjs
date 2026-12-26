/* Kiểm tra chung cho cả 24 trang, chạy cho mọi PR. Trang chưa dựng (còn khối .todo) thì bỏ qua. */
import { checkPage, expect, screens, settle, test } from './helpers.mjs';

for (const screen of screens) {
  const { need, who } = screen;

  test.describe(`${screen.no} ${screen.slug}`, () => {
    test.skip(!screen.built, 'Trang chưa dựng');

    for (const theme of ['dark', 'light']) {
      test(`không tràn ngang, không lỗi tiếp cận, nền ${theme === 'dark' ? 'tối' : 'sáng'}`, async ({ open }) => {
        const page = await open(screen.path, who, { theme });
        await checkPage(page);
      });
    }

    test('mở thẳng trên điện thoại', async ({ open }) => {
      const page = await open(screen.path, who, { width: 360 });
      await checkPage(page, [360]);
    });

    for (const state of screen.states) {
      test(`?state=${state}`, async ({ open }) => {
        const page = await open(`${screen.path}?state=${state}`, who, { width: 390 });
        await expect(page.locator(`main .state-${state}`).first()).toBeVisible();
      });
    }

    test('dữ liệu có thẻ HTML vẫn chỉ hiện như chữ', async ({ open }) => {
      const page = await open(screen.path, who, { dirty: true });
      const holes = await page.locator('[data-dirt]').evaluateAll((list) => list.map((el) => el.parentElement.outerHTML.slice(0, 160)));
      expect(holes, 'Chữ từ dữ liệu vào thẳng innerHTML, quên escapeHtml()').toEqual([]);
    });

    test('đi hết trang bằng phím Tab', async ({ open, browserName }) => {
      test.skip(browserName === 'webkit', 'Safari chỉ Tab qua ô nhập, trừ khi người dùng bật thêm trong cài đặt');
      const page = await open(screen.path, who);
      const stops = await page.evaluate(() => {
        const name = (el) => `${el.localName}${el.id && `#${el.id}`} “${(el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 40)}”`;
        const list = [...document.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex="0"]')].filter((el) => {
          if (el.disabled || el.tabIndex < 0 || el.type === 'hidden' || !el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') return false;
          if (el.type !== 'radio') return true; // cả nhóm radio chỉ có một chỗ dừng: ô đang chọn, hoặc ô đầu tiên
          const group = [...document.querySelectorAll('input[type=radio]')].filter((item) => item.name === el.name && item.form === el.form && !item.disabled);
          return el === (group.find((item) => item.checked) ?? group[0]);
        });
        list.forEach((el, i) => (el.dataset.stop = i));
        return list.map(name);
      });
      const reached = new Set();
      const noRing = [];
      for (let i = 0; i < stops.length + 5 && reached.size < stops.length; i += 1) {
        await page.keyboard.press('Tab');
        const now = await page.evaluate(() => {
          const el = document.activeElement;
          const drawn = (node) => node && getComputedStyle(node).outlineStyle !== 'none' && parseFloat(getComputedStyle(node).outlineWidth) > 0;
          return { stop: el.dataset.stop, ring: el === document.body || [el, el.closest('label'), el.nextElementSibling].some(drawn) };
        });
        if (now.stop === undefined) continue;
        reached.add(Number(now.stop));
        if (!now.ring) noRing.push(stops[now.stop]);
      }
      expect.soft(stops.filter((_, i) => !reached.has(i)), 'Phím Tab không tới được').toEqual([]);
      expect.soft(noRing, 'Tới được nhưng không thấy khung chọn').toEqual([]);
      const mouseOnly = await page.evaluate(() =>
        [...document.querySelectorAll('main *')]
          .filter((el) => getComputedStyle(el).cursor === 'pointer' && el.getClientRects().length && !el.closest('a, button, label, input, select, textarea, summary, [tabindex="0"]'))
          .slice(0, 5)
          .map((el) => `${el.localName}.${[...el.classList].join('.')}`),
      );
      expect.soft(mouseOnly, 'Bấm được bằng chuột nhưng không phải button hay a').toEqual([]);
    });

    if (need !== 'public') {
      test('chặn khách và chặn sai vai trò', async ({ open }) => {
        const guest = await open(screen.path);
        await expect(guest).toHaveURL(/login\.html\?next=/);
        if (need === 'any') return;
        const other = await open(screen.path, need === 'student' ? 'teacher' : 'student');
        await expect(other, 'Sai vai trò thì trang 403 phải nói trang này dành cho ai. guard() trong js/main.js xét data-role trước, data-feature sau').toHaveURL(new RegExp(`403\\.html\\?can=${need}`));
        await settle(other);
      });
    }
  });
}
