/* Luồng 1 trong docs/test-report.md: khách thành sinh viên, học mô phỏng rồi nộp bài.
   Ba tab: khách, quản trị viên, sinh viên. Mỗi bước là một dòng trong bảng. */
import { expect, rows, settle, submitAwareness, test } from './helpers.mjs';

const NEW = { name: 'Phan Khánh Vy', email: 'khanh-vy@securelearn.test', password: 'MatKhau-Dai@2026' };

test('luồng 1: khách đăng ký, được duyệt, chạy mô phỏng, nộp bài nhận thức, ôn thẻ ghi nhớ', async ({ open }) => {
  test.setTimeout(120_000);
  const guest = await open('index.html');
  let student;
  const me = async () => (await rows(guest, 'users')).find((user) => user.email === NEW.email);

  await test.step('1. Trang chủ: câu lệnh nguy hiểm ra kết luận đỏ, bật Phòng thủ thì xanh', async () => {
    await guest.locator('#username-input').fill("' OR '1'='1");
    await expect(guest.locator('#sql-conclusion .tone-attack')).toBeVisible();
    await guest.locator('.sql-demo .switch').click();
    await expect(guest.locator('#sql-conclusion .tone-defense')).toBeVisible();
  });

  await test.step('2. Mô phỏng mẫu phishing: đi hết 5 bước thì được mời đăng ký', async () => {
    await guest.getByRole('link', { name: 'Xem thử mô phỏng' }).click();
    await settle(guest);
    await expect(guest.getByRole('tab', { selected: true })).toContainText('Email giả mạo');
    for (let step = 1; step <= 5; step += 1) {
      await expect(guest.locator('.sim-head h2')).toContainText(`${step}/5`);
      if (step < 5) await guest.getByRole('button', { name: 'Bước tiếp' }).click();
    }
    await expect(guest.locator('#completion-callout')).toContainText('Đăng ký');
  });

  await test.step('3. Đăng ký: báo tài khoản đang chờ duyệt', async () => {
    await guest.locator('main').getByRole('link', { name: 'Đăng ký học' }).click();
    await settle(guest);
    await guest.getByLabel('Họ và tên').fill(NEW.name);
    await guest.getByLabel('Email').fill(NEW.email);
    await guest.getByLabel('Lớp').selectOption('ATTT-01');
    await guest.locator('#password').fill(NEW.password);
    await guest.locator('#confirm').fill(NEW.password);
    await guest.locator('#consent').check();
    await guest.getByRole('button', { name: 'Gửi đăng ký' }).click();
    await expect(guest.locator('.register-done')).toContainText('đang chờ quản trị viên duyệt');
    expect((await me()).status).toBe('pending');
  });

  await test.step('4. Quản trị viên duyệt: tài khoản chuyển sang Đang hoạt động', async () => {
    const admin = await open('pages/admin/admin-user-management.html?status=pending', 'admin');
    const row = admin.locator(`tr[data-user="${(await me()).id}"]`);
    await row.getByRole('button', { name: 'Duyệt' }).click();
    await expect(admin.locator('.toast')).toContainText(`Đã duyệt ${NEW.name}`);
    await admin.locator('#filter-status').selectOption('');
    await expect(row).toContainText('Đang hoạt động');
  });

  await test.step('5. Đăng nhập: vào đúng bảng điều khiển sinh viên, tên mới ở đầu trang', async () => {
    student = await open('login.html');
    await student.getByLabel('Email').fill(NEW.email);
    await student.locator('#password').fill(NEW.password);
    await student.locator('#login-submit').click();
    await expect(student).toHaveURL(/pages\/student\/student-dashboard\.html$/);
    await settle(student);
    await expect(student.locator('header').first()).toContainText(NEW.name);
  });

  await test.step('6. SQL Injection có phòng thủ: dừng ở bước 3, lưu được lượt chạy', async () => {
    await student.goto('pages/student/student-attack-sim.html?scenario=1');
    await settle(student);
    await student.getByRole('radio', { name: 'Điều kiện luôn đúng' }).check();
    await student.locator('.switch', { has: student.locator('#control-toggle') }).click();
    const next = student.getByRole('button', { name: 'Bước tiếp' });
    await next.click();
    await next.click();
    await expect(student.locator('.sim-result')).toContainText('Đã chặn ở bước 3');
    await expect(next).toBeDisabled();
    await student.getByRole('button', { name: 'Lưu lượt chạy' }).click();
    await expect(student.locator('.toast')).toContainText('Đã lưu lượt chạy');
    const { id } = await me();
    await expect
      .poll(async () => (await rows(student, 'progress')).filter((row) => row.userId === id && row.kind === 'attackSim'))
      .toEqual([expect.objectContaining({ refId: 1, status: 'completed', detail: { inputId: 'b', controlOn: true, result: 'blocked' } })]);
  });

  await test.step('7. Bài nhận thức: nộp xong ở trạng thái Đang chờ, có điểm tự động', async () => {
    await student.goto('pages/student/student-security-awareness.html');
    await settle(student);
    const total = (await submitAwareness(student, 4, { wrong: 1 })).length;
    const score = Math.round(((total - 1) / total) * 100) / 10;
    await expect(student.locator('main')).toContainText('Đang chờ');
    await expect(student.locator('main')).toContainText(String(score).replace('.', ','));
    const { id } = await me();
    expect((await rows(student, 'submissions')).filter((row) => row.studentId === id)).toEqual([
      expect.objectContaining({ chapterId: 4, status: 'pending', autoScore: score, score: null }),
    ]);
  });

  await test.step('8. Thẻ ghi nhớ: nhớ hết thẻ của một nhóm thì báo hoàn thành', async () => {
    await student.goto('pages/student/student-defense-guide.html?tab=flash');
    await settle(student);
    await student.getByRole('button', { name: 'Mật mã' }).click();
    for (let card = 0; card < 5; card += 1) await student.getByRole('button', { name: 'Đã nhớ' }).click();
    await expect(student.locator('.flashcard-complete')).toContainText('Đã nhớ hết thẻ');
  });
});
