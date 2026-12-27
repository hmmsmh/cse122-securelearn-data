/* Hàm dùng chung cho các bài thử. Bài thử của một màn viết ở tests/<trang>.spec.mjs, ví dụ:

     import { test, expect, rows } from './helpers.mjs';

     test('đọc hết thông báo thì chuông mất số', async ({ open }) => {
       const page = await open('notifications.html', 'student'); // mở tab mới, đã đăng nhập sẵn
       await page.getByRole('button', { name: 'Đánh dấu tất cả đã đọc' }).click();
       await expect(page.locator('.bell-count')).toBeHidden();
       expect((await rows(page, 'notifications')).filter((n) => n.userId === 4 && !n.read)).toEqual([]);
     });

   Mỗi bài thử có dữ liệu riêng, nạp mới từ db.json. Các tab mở trong cùng một bài thì chung dữ liệu,
   nên thử được luồng nhiều vai trò. Có dòng đỏ trong Console là bài thử hỏng, không phải tự kiểm tra.
   Bài thử còn chạy trên Firefox và Safari khi đưa dev lên main. Safari không đưa con trỏ vào nút khi bấm chuột,
   nên bài “đóng hộp thoại thì con trỏ về nút cũ” phải mở hộp thoại bằng nút.press('Enter'), không dùng click(). */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test as base, expect } from '@playwright/test';

export { expect };
export const db = JSON.parse(readFileSync('db.json', 'utf8'));
/** 24 màn: no, slug, path, states; need là data-role của trang; who là vai trò dùng để mở; built là đã dựng hay chưa. */
export const screens = JSON.parse(readFileSync('scripts/tasks.json', 'utf8')).screens.map((screen) => {
  const html = readFileSync(screen.path, 'utf8');
  const need = html.match(/<body[^>]*data-role="(\w+)"/)[1];
  return { ...screen, need, who: need === 'public' ? undefined : need === 'any' ? 'student' : need, built: !html.includes('class="todo"') };
});
const AXE = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
/* Trang chuyển đi nơi khác khi còn đang tải dở thì hai trình duyệt vẫn ghi thành lỗi: Firefox với phông chữ (mã này nghĩa là "bị ngắt"),
   Safari với dữ liệu. Thiếu tệp thật thì vẫn bị bắt nhờ mã 404, gọi ra ngoài thì bị bắt ở dòng "Gọi ra ngoài thư mục dự án". */
const INTERRUPTED = /status=2152398850|due to access control checks/;

export const test = base.extend({
  /** Lỗi gặp trong lúc chạy. Bài nào cố ý gây lỗi thì xóa đi: problems.length = 0 */
  problems: [
    async ({ context, baseURL, browser, browserName }, use, testInfo) => {
      testInfo.annotations.push({ type: 'browser', description: `${browserName} ${browser.version()}` }); // có trong results.json, để điền báo cáo kiểm thử
      const problems = [];
      context.on('console', (message) => message.type() === 'error' && !INTERRUPTED.test(message.text()) && problems.push(`Console: ${message.text()}`));
      context.on('weberror', (error) => !INTERRUPTED.test(error.error().message) && problems.push(`Lỗi JavaScript: ${error.error().message}`));
      context.on('response', (response) => response.status() >= 400 && problems.push(`Mã ${response.status()}: ${response.url()}`));
      context.on('request', (request) => {
        if (!request.url().startsWith(baseURL) && /^https?:/.test(request.url())) problems.push(`Gọi ra ngoài thư mục dự án: ${request.url()}`);
      });
      await use(problems);
      expect(problems, 'Lỗi trong lúc chạy').toEqual([]);
    },
    { auto: true },
  ],

  /**
   * open(địa chỉ, ai): mở một tab mới, đã đăng nhập sẵn.
   * ai: 'student' | 'teacher' | 'admin' (tài khoản mẫu của vai trò đó), một email trong db.json, hoặc bỏ trống là khách.
   * tùy chọn: theme 'dark' | 'light', width, dirty (xem dirtyData ở cuối tệp).
   */
  open: async ({ context, problems }, use) => {
    await use(async (path, who, { theme = 'dark', width, dirty = false } = {}) => {
      const user = db.users.find((row) => row.email === who) ?? db.users.find((row) => row.role === who && row.status === 'active');
      if (who && !user) throw new Error(`Không có tài khoản ${who} trong db.json`);
      const page = await context.newPage();
      if (dirty) await dirtyData(page);
      if (width) await page.setViewportSize({ width, height: 900 });
      const session = user && { id: user.id, name: dirty ? user.name + DIRT : user.name, email: user.email, role: user.role };
      await page.addInitScript(
        ([saved, colors]) => {
          if (sessionStorage.getItem('test.ready')) return; // chỉ đăng nhập sẵn lần đầu, để thử được cả đăng xuất
          sessionStorage.setItem('test.ready', '1');
          if (saved) sessionStorage.setItem('securelearn.session', JSON.stringify(saved));
          if (!localStorage.getItem('securelearn.theme')) localStorage.setItem('securelearn.theme', colors);
        },
        [session, theme],
      );
      await page.goto(path);
      await settle(page);
      return page;
    });
  },
});

/** Chờ trang tải xong dữ liệu, phông chữ và hiệu ứng. */
export async function settle(page) {
  await page.waitForLoadState('networkidle');
  if (!page.url().includes('state=loading')) await expect(page.locator('main .state-loading'), 'Trang kẹt ở trạng thái Đang tải').toHaveCount(0);
  await page.evaluate(async () => {
    await document.fonts.ready;
    const running = document.getAnimations().filter((item) => item.effect?.getTiming().iterations !== Infinity);
    await Promise.race([Promise.allSettled(running.map((item) => item.finished)), new Promise((done) => setTimeout(done, 1500))]);
  });
}

/** Cả bảng dữ liệu đang lưu, để kiểm tra trang đã ghi đúng. */
export const rows = (page, entity) => page.evaluate((name) => JSON.parse(localStorage.getItem('securelearn.db.v1'))[name], entity);

/** Sửa thẳng dữ liệu đang lưu rồi tải lại trang: await change(page, (db) => { db.users[3].status = 'locked'; }); */
export async function change(page, edit) {
  await page.evaluate(`{
    const db = JSON.parse(localStorage.getItem('securelearn.db.v1'));
    (${edit})(db);
    localStorage.setItem('securelearn.db.v1', JSON.stringify(db));
  }`);
  await page.reload();
  await settle(page);
}

/** Đăng nhập bằng chính hàm của dự án. Trả về tên người dùng, hoặc câu báo lỗi. */
export const signIn = (page, email, password) =>
  page.evaluate(
    async ([who, secret]) => {
      const auth = await import(new URL('js/modules/auth.js', document.querySelector('.logo').href).href);
      return auth.signIn(who, secret).then((user) => user.name, (error) => error.message);
    },
    [email, password],
  );

/** Làm hết bài nhận thức đang mở ở màn 06 rồi nộp. wrong: số câu đầu cố ý trả lời sai. Trả về các câu đã gặp. */
export async function submitAwareness(page, chapterId, { wrong = 0 } = {}) {
  const questions = (await rows(page, 'awarenessQuestions')).filter((row) => row.chapterId === chapterId && row.status === 'published');
  for (const [index, question] of questions.entries()) {
    await expect(page.locator('#awareness-progress')).toContainText(question.scenario);
    const choice = index >= wrong ? question.answer : ['An toàn', 'Nghi ngờ', 'Nguy hiểm'].find((value) => value !== question.answer);
    await page.getByRole('radio', { name: choice }).check();
    await page.getByRole('button', { name: 'Chốt đáp án' }).click();
    if (index < questions.length - 1) await page.getByRole('button', { name: 'Tình huống tiếp theo' }).click();
  }
  await page.getByLabel('Gặp ngoài đời, bạn sẽ làm gì?').fill('Tôi sẽ tự mở ứng dụng để kiểm tra, không bấm liên kết trong thư.');
  await page.getByRole('button', { name: 'Nộp bài' }).click();
  return questions;
}

/** Không cuộn ngang, đúng một h1, không lỗi tiếp cận. Gọi lại sau khi mở hộp thoại hay đổi tab để xem phần vừa hiện. */
export async function checkPage(page, widths = [1440, 1024, 768, 360]) {
  await page.evaluate(readFileSync(AXE, 'utf8'));
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await settle(page);
    const found = await page.evaluate(async () => {
      const edge = document.documentElement.clientWidth;
      const name = (el) => `${el.localName}${el.id && `#${el.id}`}${[...el.classList].map((c) => `.${c}`).join('')}`;
      const seen = (el) => el.checkVisibility(); // không tính phần đang gập trong <details>
      const scrollsInside = '.tabs, .table-wrap, .visually-hidden';
      const wide = [...document.querySelectorAll('body *')].filter((el) => seen(el) && !el.closest(scrollsInside) && getComputedStyle(el).position !== 'fixed' && el.getBoundingClientRect().right > edge + 1);
      const result = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] });
      return {
        overflow: document.documentElement.scrollWidth - edge,
        wide: wide.slice(0, 5).map((el) => `${name(el)} thừa ${Math.round(el.getBoundingClientRect().right - edge)}px`),
        headings: [...document.querySelectorAll('h1')].filter(seen).length,
        axe: result.violations.flatMap((rule) => rule.nodes.slice(0, 3).map((node) => `${rule.id}: ${node.target.join(' ')} · ${(node.any[0] ?? node.all[0] ?? node.none[0])?.message ?? rule.help}`)),
      };
    });
    expect.soft(found.overflow, `Trang cuộn ngang ở ${width}px, phần tử thừa ra: ${found.wide.join('; ')}`).toBeLessThanOrEqual(0);
    expect.soft(found.wide, `Có phần tử tràn khỏi mép phải ở ${width}px`).toEqual([]);
    expect.soft(found.headings, `Số thẻ h1 ở ${width}px`).toBe(1);
    expect.soft(found.axe, `Lỗi tiếp cận ở ${width}px`).toEqual([]);
  }
}

/* ---------- Dữ liệu bẩn ----------
   Gắn một thẻ lạ vào sau mọi câu chữ trong db.json và assets/data. Trang nào đưa dữ liệu vào innerHTML
   mà quên escapeHtml() thì thẻ đó thành phần tử thật, đếm được bằng '[data-dirt]'. */
export const DIRT = '"><i data-dirt></i>'; // dấu nháy để bắt cả chỗ quên escapeHtml() trong thuộc tính
const CODES = ['level', 'type', 'attackType', 'answer', 'choice', 'group']; // giá trị cố định, trang dùng để so sánh
function soil(value, key) {
  if (Array.isArray(value)) return value.map((item) => soil(item, key));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, soil(v, k)]));
  return typeof value === 'string' && value.includes(' ') && !CODES.includes(key) ? value + DIRT : value;
}
const dirtyData = (page) =>
  page.route(/\/(db|assets\/data\/[\w-]+)\.json$/, async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, json: soil(await response.json()) });
  });
