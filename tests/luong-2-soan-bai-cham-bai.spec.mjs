/* Luồng 2 trong docs/test-report.md: giảng viên soạn bài, chấm, sinh viên nhận kết quả.
   Hai tab: giảng viên và Hoàng Nhật Nam, sinh viên đã hủy bài chương 4 nên nộp lại được. */
import { expect, rows, settle, submitAwareness, test } from './helpers.mjs';

const SCENARIO = 'Tin nhắn báo trúng vé hòa nhạc';
const FEEDBACK = 'Nhận ra đúng các dấu hiệu. Lần sau đọc kỹ tên miền trước khi trả lời.';

test('luồng 2: soạn câu hỏi, sinh viên nộp bài, chấm điểm, sinh viên đọc nhận xét', async ({ open }) => {
  test.setTimeout(120_000);
  const teacher = await open('pages/teacher/teacher-exercise-build.html', 'teacher');
  const line = teacher.locator('#question-list tbody tr', { hasText: SCENARIO });
  let nam;
  let bell;
  const unread = async () => (await rows(nam, 'notifications')).filter((item) => item.userId === 8 && !item.read).length;

  await test.step('1. Soạn câu hỏi: lưu ở Bản nháp, xem trước giống màn sinh viên thấy', async () => {
    await teacher.locator('#add-button').click();
    await teacher.locator('#scenario').fill(SCENARIO);
    await teacher.locator('#chapterId').selectOption('4');
    await teacher.locator('#sender').fill('Ban tổ chức hòa nhạc');
    await teacher.locator('#senderAddress').fill('trung-thuong@ve-hoa-nhac.example');
    await teacher.locator('#body').fill('Bạn trúng hai vé, trả lời kèm số thẻ để nhận.');
    await teacher.locator('label.chip', { hasText: 'Nguy hiểm' }).click();
    await teacher.locator('#signals input').first().fill('Đòi số thẻ để nhận quà');
    await teacher.locator('#explanation').fill('Quà tặng thật không cần số thẻ ngân hàng của bạn.');
    await teacher.locator('#action').fill('Không trả lời, xóa tin nhắn.');
    await expect(teacher.locator('#question-preview')).toContainText('Bạn trúng hai vé');
    await teacher.locator('#question-dialog [type=submit]').click();
    await expect(line).toContainText('Bản nháp');
  });

  await test.step('2. Mở câu hỏi cho lớp: trạng thái đổi sang Đang mở', async () => {
    await line.locator('[data-action=status]').click();
    await expect(line).toContainText('Đang mở');
  });

  await test.step('3. Sinh viên làm bài có câu hỏi mới và nộp được', async () => {
    nam = await open('pages/student/student-security-awareness.html', 'nam@securelearn.test');
    bell = await unread();
    const questions = await submitAwareness(nam, 4);
    expect(questions.map((question) => question.scenario)).toContain(SCENARIO);
    await expect.poll(async () => (await rows(nam, 'submissions')).filter((row) => row.studentId === 8 && row.chapterId === 4 && row.status === 'pending')).toHaveLength(1);
  });

  await test.step('4. Chấm điểm và nhận xét: bài sang Đạt, số trên các chip đổi theo', async () => {
    const { id } = (await rows(nam, 'submissions')).find((row) => row.studentId === 8 && row.status === 'pending');
    await teacher.goto(`pages/teacher/teacher-grading.html?submission=${id}`);
    await settle(teacher);
    const chips = teacher.locator('#filters .chip');
    await expect(teacher.locator('#submission-head h2')).toHaveText('Hoàng Nhật Nam');
    await expect(chips).toHaveText(['Đang chờ 4', 'Đạt 3', 'Chưa đạt 2', 'Đã hủy 1']);
    await teacher.locator('#score').fill('9,5');
    await teacher.locator('#feedback').fill(FEEDBACK);
    await teacher.locator('#save').click();
    await expect(chips).toHaveText(['Đang chờ 3', 'Đạt 4', 'Chưa đạt 2', 'Đã hủy 1']);
    expect((await rows(teacher, 'submissions')).find((row) => row.id === id)).toMatchObject({ status: 'passed', score: 9.5 });
  });

  await test.step('5. Chuông của sinh viên tăng thêm 1', async () => {
    await nam.goto('notifications.html');
    await settle(nam);
    expect(await unread()).toBe(bell + 1);
    await expect(nam.locator('.bell-count')).toHaveText(String(bell + 1));
  });

  await test.step('6. Mở thông báo: sang bảng điều khiển, thông báo thành đã đọc', async () => {
    await expect(nam.locator('.noti').first()).toContainText('9,5 điểm');
    await nam.locator('.noti .btn').first().click();
    await expect(nam).toHaveURL(/student-dashboard\.html/);
    await settle(nam);
    expect(await unread()).toBe(bell);
  });

  await test.step('7. Bảng điều khiển: đúng điểm và nhận xét vừa ghi', async () => {
    await nam.locator('#submission-filter [data-filter=graded]').click();
    const row = nam.locator('#submission-list tbody tr', { hasText: 'Nhận thức bảo mật' });
    await expect(row).toContainText('9,5');
    await row.getByRole('button').click();
    await expect(nam.locator('#feedback-dialog')).toContainText(FEEDBACK);
  });

  await test.step('8. Phòng thí nghiệm: lưu được kết quả, tab có dấu tích', async () => {
    await nam.goto('pages/student/student-crypto-auth.html?lab=2');
    await settle(nam);
    await expect(nam.locator('#tab-2 .icon')).toHaveCount(0);
    await nam.locator('#panel-rsa [data-save]').click();
    await expect(nam.locator('#tab-2 .icon')).toHaveCount(1);
    await expect.poll(async () => (await rows(nam, 'progress')).filter((row) => row.userId === 8 && row.kind === 'cryptoLab' && row.refId === 2)).toHaveLength(1);
  });
});
