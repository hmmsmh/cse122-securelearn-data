/* Chụp ảnh thật của từng màn vào docs/screens, để gắn vào PR: npm run shots -- -g "22 notifications" */
import { screens, settle, test } from './helpers.mjs';

for (const screen of screens) {
  test(`${screen.no} ${screen.slug}`, async ({ open }) => {
    test.skip(!screen.built, 'Trang chưa dựng');
    // Màn 23 dùng đúng trạng thái sai vai trò trong mockup, không chỉ khách chưa đăng nhập.
    const page = screen.slug === '403' ? await open('403.html?can=admin', 'student') : await open(screen.path, screen.who);
    const save = (tail) => page.screenshot({ path: `docs/screens/${screen.no}-${screen.slug}${tail}.jpg`, type: 'jpeg', quality: 80, fullPage: true });
    await save('');
    await page.setViewportSize({ width: 390, height: 844 });
    await settle(page);
    await save('-mobile');
  });
}
