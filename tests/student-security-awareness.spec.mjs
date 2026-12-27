import { expect, rows, test } from './helpers.mjs';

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
