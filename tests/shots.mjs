/* Chụp ảnh thật của từng màn vào docs/screens, để gắn vào PR: npm run shots -- -g "22 notifications" */
import { screens, settle, test } from './helpers.mjs';

for (const screen of screens) {
  test(`${screen.no} ${screen.slug}`, async ({ open }) => {
    test.skip(!screen.built, 'Trang chưa dựng');
    const page = await open(screen.path, screen.who);
    const save = (tail) => page.screenshot({ path: `docs/screens/${screen.no}-${screen.slug}${tail}.jpg`, type: 'jpeg', quality: 80, fullPage: true });
    await save('');
    await page.setViewportSize({ width: 390, height: 844 });
    await settle(page);
    await save('-mobile');
  });
}
