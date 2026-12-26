/* Màn 08 · Phòng thủ và ôn tập */
import { expect, test } from './helpers.mjs';

const PAGE = 'pages/student/student-defense-guide.html';

test('lưu checklist theo nhóm và hiện đủ 6 bước sự cố', async ({ open }) => {
  const page = await open(PAGE, 'student');
  await expect(page.locator('#incident-steps li')).toHaveCount(6);
  await page.getByRole('button', { name: 'Phishing' }).click();
  await page.locator('[data-check-id]').nth(0).check();
  await page.locator('[data-check-id]').nth(1).check();
  await page.locator('[data-check-id]').nth(2).check();
  await expect(page.locator('#checklist-count')).toHaveText('3/5 việc');
  await page.getByRole('button', { name: 'SQL Injection' }).click();
  await page.getByRole('button', { name: 'Phishing' }).click();
  await expect(page.locator('#checklist-count')).toHaveText('3/5 việc');
});

test('nhớ hết năm thẻ Mật mã thì báo hoàn thành', async ({ open }) => {
  const page = await open(`${PAGE}?tab=flash`, 'student');
  await page.getByRole('button', { name: 'Mật mã' }).click();
  for (let index = 0; index < 5; index += 1) await page.getByRole('button', { name: 'Đã nhớ' }).click();
  await expect(page.locator('.flashcard-complete')).toContainText('Đã nhớ hết thẻ');
});

test('đố nhanh giữ nguyên câu hỏi khi đồng hồ đếm ngược', async ({ open }) => {
  const page = await open(`${PAGE}?tab=quiz`, 'student');
  await page.getByRole('button', { name: 'Chơi đố nhanh' }).click();
  const definition = await page.locator('.quiz-definition').innerText();
  const choices = await page.locator('[data-quiz-answer]').allTextContents();
  expect(new Set(choices).size).toBe(4);
  await page.waitForTimeout(1_200);
  await expect(page.locator('.quiz-definition')).toHaveText(definition);
  await expect(page.locator('[data-quiz-answer]')).toHaveText(choices);
  await page.getByRole('tab', { name: 'Thẻ ghi nhớ' }).click();
  const paused = await page.locator('#quiz-box .quiz-head strong').innerText();
  await page.waitForTimeout(1_200);
  await expect(page.locator('#quiz-box .quiz-head strong')).toHaveText(paused);
});

test.describe('trạng thái dữ liệu', () => {
  for (const state of ['loading', 'empty', 'error']) {
    test(`hiển thị trạng thái ${state}`, async ({ open }) => {
      const page = await open(`${PAGE}?state=${state}`, 'student');
      await expect(page.locator(`main .state-${state}`)).toBeVisible();
    });
  }
});

