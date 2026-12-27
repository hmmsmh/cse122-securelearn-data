/* Luồng 3 trong docs/test-report.md: quản trị viên phân quyền, giảng viên đọc báo cáo.
   Ba tab: quản trị viên, giảng viên, người bị từ chối đăng ký. */
import { expect, rows, settle, test } from './helpers.mjs';

const REASON = 'Lớp ATTT-01 không có sinh viên tên này.';

test('luồng 3: duyệt và từ chối tài khoản, tắt rồi mở lại quyền, giảng viên đọc báo cáo', async ({ open }) => {
  test.setTimeout(120_000);
  const admin = await open('pages/admin/admin-dashboard.html', 'admin');
  const grading = admin.locator('.access-table tr', { hasText: 'Chấm bài và nhận xét' }).locator('input[data-role=teacher]');
  const go = async (page, path) => {
    await page.goto(path);
    await settle(page);
  };
  let teacher;

  await test.step('1. Bảng điều khiển Admin: 2 tài khoản chờ, số việc khớp danh sách bên dưới', async () => {
    await expect(admin.locator('#queue [data-user]')).toHaveCount(2);
    const jobs = (await admin.locator('#queue [data-user]').count()) + (await admin.getByRole('link', { name: 'Xem góp ý' }).count());
    await expect(admin.locator('#queue-count')).toHaveText(`${jobs} việc`);
  });

  await test.step('2. Duyệt một, từ chối một: phải có lý do, người bị từ chối thấy đúng lý do', async () => {
    await go(admin, 'pages/admin/admin-user-management.html');
    await admin.locator('tr[data-user="11"]').getByRole('button', { name: 'Duyệt' }).click();
    await expect(admin.locator('tr[data-user="11"]')).toContainText('Đang hoạt động');
    await admin.locator('tr[data-user="10"]').getByRole('button', { name: 'Từ chối' }).click();
    const send = admin.locator('.dialog').getByRole('button', { name: 'Từ chối đăng ký' });
    await send.click();
    await expect(admin.locator('#reason-error')).not.toBeEmpty();
    await admin.locator('#reject-reason').fill(REASON);
    await send.click();
    await expect(admin.locator('tr[data-user="10"]')).toContainText('Bị từ chối');

    const guest = await open('login.html');
    await guest.getByLabel('Email').fill('dat@securelearn.test');
    await guest.locator('#password').fill('SecureLearn@2026');
    await guest.locator('#login-submit').click();
    await expect(guest.locator('#login-state')).toContainText(REASON);
  });

  await test.step('3. Tắt một quyền, bấm lưu: hết dòng báo chưa lưu, tải lại vẫn tắt', async () => {
    await go(admin, 'pages/admin/admin-scenario-config.html?tab=access');
    await grading.uncheck();
    await expect(admin.locator('#access-dirty')).toHaveText('Có 1 thay đổi chưa lưu');
    await admin.getByRole('button', { name: 'Lưu quyền' }).click();
    await expect(admin.locator('#access-dirty')).toHaveText('Không có thay đổi nào chưa lưu');
    await admin.reload();
    await settle(admin);
    await expect(grading).not.toBeChecked();
  });

  await test.step('4. Giảng viên mở Chấm bài: về 403, nêu đúng tên quyền', async () => {
    teacher = await open('pages/teacher/teacher-grading.html', 'teacher');
    await expect(teacher).toHaveURL(/403\.html\?feature=grading$/);
    await expect(teacher.locator('#error-text')).toContainText('Chấm bài và nhận xét');
  });

  await test.step('5. Khôi phục quyền: giảng viên vào lại Chấm bài được', async () => {
    await grading.check();
    await admin.getByRole('button', { name: 'Lưu quyền' }).click();
    await expect.poll(async () => (await rows(admin, 'rolePermissions')).find((row) => row.feature === 'grading').teacher).toBe(true);
    await go(teacher, 'pages/teacher/teacher-grading.html');
    await expect(teacher).toHaveURL(/teacher-grading\.html$/);
    await expect(teacher.locator('#submission-head h2')).toBeVisible();
  });

  await test.step('6. Bảng điều khiển giảng viên: số bài chờ khớp màn Chấm bài, có người cần hỗ trợ', async () => {
    const waiting = (await teacher.locator('#filters .chip', { hasText: 'Đang chờ' }).innerText()).match(/\d+/)[0];
    await go(teacher, 'pages/teacher/teacher-dashboard.html');
    await expect(teacher.locator('#stats .stat', { hasText: 'Bài chờ chấm' }).locator('.stat-value')).toHaveText(waiting);
    await expect(teacher.locator('#pending-list li')).toHaveCount(Number(waiting));
    await expect(teacher.locator('#help-table tbody tr')).not.toHaveCount(0);
  });

  await test.step('7. Phân tích lớp: lọc theo chương thì cả bốn khối đổi theo', async () => {
    await go(teacher, 'pages/teacher/teacher-class-analysis.html');
    const blocks = ['#chart-average', '#chart-signals', '#hard-list tbody', '#score-grid table'];
    const read = () => Promise.all(blocks.map((block) => teacher.locator(block).innerText()));
    const before = await read();
    await teacher.locator('#filter-chapter').selectOption('4');
    await expect(teacher.locator('#chart-average .bar-row')).toHaveCount(1);
    const after = await read();
    blocks.forEach((block, index) => expect(after[index], block).not.toBe(before[index]));
  });

  await test.step('8. Giao diện sáng: đổi ngay, sang trang khác vẫn sáng', async () => {
    const html = teacher.locator('html');
    await go(teacher, 'settings.html');
    await teacher.locator('.choice', { has: teacher.locator('[name=theme][value=light]') }).click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await go(teacher, 'pages/teacher/teacher-class-analysis.html');
    await expect(html).toHaveAttribute('data-theme', 'light');
  });
});
