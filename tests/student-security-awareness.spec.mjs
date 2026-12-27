import { checkPage, expect, rows, settle, test } from './helpers.mjs';

test.describe('Màn 06 · Security Awareness', () => {
  for (const state of ['loading', 'empty']) {
    test(`hiển thị trạng thái ${state}`, async ({ open }) => {
      const page = await open(`pages/student/student-security-awareness.html?state=${state}`, 'student');
      await expect(page.locator(`#awareness-state .state-${state}`)).toBeVisible();
    });
  }

  test('lỗi đọc quyền hiển thị cảnh báo và ẩn bài nhận thức', async ({ open }) => {
    const page = await open('pages/student/student-security-awareness.html?state=error', 'student');
    // Lỗi giả lập áp dụng cho cả bảng quyền và dữ liệu câu hỏi.
    const alert = page.locator('#guard-error .state-error');
    await expect(page.locator('main .state-error:visible')).toHaveCount(1);
    await expect(alert).toBeVisible();
    await expect(alert).toContainText('Chưa kiểm tra được quyền vào trang');
    await expect(alert).toContainText('Không đọc được bảng quyền');
    await expect(page.locator('.page-head')).toBeHidden();
    await expect(page.locator('#awareness-state .state-error')).toHaveCount(1);
    await expect(page.locator('.awareness-layout')).toBeHidden();
    await expect(page.locator('#awareness-message')).toBeHidden();
    await expect(page.locator('#awareness-state .state-error')).toBeHidden();
    const retry = alert.getByRole('button', { name: 'Thử lại' });
    await retry.focus();
    await expect(retry).toBeFocused();
  });

  test('xem trước liên kết bằng button và chấm điểm qua gradeAnswers', async ({ open }) => {
    const page = await open('pages/student/student-security-awareness.html', 'student');
    await expect(page.locator('.awareness-link')).toHaveCount(1);
    await expect(page.locator('.awareness-link')).toHaveAttribute('type', 'button');
    await page.locator('.awareness-link').hover();
    await expect(page.locator('[data-awareness-url]')).toContainText('trian-khachhang.example');
    await page.getByRole('radio', { name: 'Nguy hiểm' }).check();
    await page.getByRole('button', { name: 'Chốt đáp án' }).click();
    await expect(page.locator('.awareness-marker')).toHaveCount(6);
    await expect(page.locator('.awareness-signals-list .awareness-marker')).toHaveCount(3);
    await expect(page.locator('#awareness-feedback')).toContainText('Đúng rồi');
  });

  test('lưu progress và đọc rõ ở cả chế độ sáng lẫn tối', async ({ open }) => {
    for (const theme of ['dark', 'light']) {
      const page = await open('pages/student/student-security-awareness.html', 'student', { theme });
      // Nháp dùng chung giữa các tab; bắt đầu lượt mới trước khi thử giao diện thứ hai.
      await page.getByRole('button', { name: 'Làm lại' }).click();
      const colors = await page.locator('.awareness-message').evaluate((element) => {
        const style = getComputedStyle(element);
        return { background: style.backgroundColor, color: style.color };
      });
      expect(colors.background).toBe('rgb(255, 255, 255)');
      expect(colors.color).toBe('rgb(18, 18, 18)');
      await page.getByRole('radio', { name: 'Nguy hiểm' }).check();
      await page.getByRole('button', { name: 'Chốt đáp án' }).click();
      await expect.poll(async () => (await rows(page, 'progress')).some((row) => row.userId === 4 && row.kind === 'lesson' && row.refId === 4 && row.status === 'completed')).toBe(true);
      expect(await rows(page, 'progress')).toEqual(expect.arrayContaining([
        expect.objectContaining({ userId: 4, kind: 'lesson', refId: 4, status: 'completed' }),
      ]));
    }
  });
});

test('nộp bài nhận thức: lưu nháp, kiểm tra cảm nhận, chặn nộp trùng, hủy rồi nộp lại', async ({ open }) => {
  test.setTimeout(120_000);
  const page = await open('pages/student/student-security-awareness.html', 'nam@securelearn.test');
  await page.getByLabel('Bộ câu hỏi theo chương').selectOption('1');
  const questions = (await rows(page, 'awarenessQuestions')).filter((q) => q.chapterId === 1 && q.status === 'published');
  expect(questions.length).toBeGreaterThan(1);
  const pending = async () => (await rows(page, 'submissions')).filter((r) => r.studentId === 8 && r.chapterId === 1 && r.status === 'pending');
  const notiBefore = (await rows(page, 'notifications')).filter((n) => n.userId === 2).length;
  const answer = async (q) => {
    await expect(page.locator('#awareness-progress')).toContainText(q.scenario);
    await page.getByRole('radio', { name: q.answer }).check();
    await page.getByRole('button', { name: 'Chốt đáp án' }).click();
  };
  await answer(questions[0]);
  await page.getByRole('button', { name: 'Tình huống tiếp theo' }).click();
  await page.reload();
  await settle(page);
  await expect(page.locator('#awareness-progress')).toContainText(questions[1].scenario);
  for (const [i, q] of questions.entries()) {
    if (!i) continue;
    await answer(q);
    if (i < questions.length - 1) await page.getByRole('button', { name: 'Tình huống tiếp theo' }).click();
  }
  const reflection = page.getByLabel('Gặp ngoài đời, bạn sẽ làm gì?');
  const submit = page.getByRole('button', { name: 'Nộp bài', exact: true });
  await reflection.fill('Quá ngắn');
  await submit.click();
  await expect(page.locator('#reflection-error')).toContainText('20 ký tự');
  expect(await pending()).toHaveLength(0);
  await reflection.fill('Tôi sẽ kiểm tra nguồn thông tin và trao đổi với người có trách nhiệm.');
  await page.reload();
  await settle(page);
  await expect(reflection).toHaveValue('Tôi sẽ kiểm tra nguồn thông tin và trao đổi với người có trách nhiệm.');
  await checkPage(page, [360, 1440]);
  await submit.click();
  await expect(page.locator('#awareness-submission')).toContainText('Đang chờ');
  await expect.poll(pending).toHaveLength(1);
  expect((await pending())[0]).toMatchObject({ autoScore: 10, score: null, reflection: 'Tôi sẽ kiểm tra nguồn thông tin và trao đổi với người có trách nhiệm.' });
  await expect.poll(async () => (await rows(page, 'notifications')).filter((n) => n.userId === 2).length).toBe(notiBefore + 1);
  await page.reload();
  await settle(page);
  await expect(submit).toHaveCount(0);
  await page.getByRole('button', { name: 'Hủy bài nộp', exact: true }).click();
  await page.locator('dialog[open]').getByRole('button', { name: 'Hủy bài nộp', exact: true }).click();
  await expect.poll(pending).toHaveLength(0);
  await expect(page.locator('#awareness-submission')).toContainText('Đã hủy');
  for (const [i, q] of questions.entries()) {
    await answer(q);
    if (i < questions.length - 1) await page.getByRole('button', { name: 'Tình huống tiếp theo' }).click();
  }
  await reflection.fill('Tôi sẽ xác minh tình huống qua một nguồn độc lập và an toàn.');
  await submit.click();
  await expect.poll(pending).toHaveLength(1);
});
