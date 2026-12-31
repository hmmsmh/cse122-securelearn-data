/* Màn 08 · Phòng thủ và ôn tập */
import { readFileSync } from 'node:fs';
import { checkPage, expect, test } from './helpers.mjs';

const PAGE = 'pages/student/student-defense-guide.html';
/** Phím sang mục kế tiếp. Safari mặc định chỉ Tab qua ô nhập chữ, muốn tới nút và ô tích thì bấm Option + Tab. */
const nextKey = (browserName) => (browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
const flashcards = JSON.parse(readFileSync(new URL('../assets/data/flashcards.json', import.meta.url), 'utf8'));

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

test('giữ vị trí bàn phím khi tích nhiều việc liên tiếp', async ({ open, browserName }) => {
  const page = await open(PAGE, 'student');
  const group = page.getByRole('button', { name: 'Phishing' });
  await group.press('Enter');
  await expect(group).toBeFocused();
  const items = page.locator('[data-check-id]');
  await items.first().press('Space');
  await expect(items.first()).toBeChecked();
  await expect(items.first()).toBeFocused();
  await page.keyboard.press(nextKey(browserName));
  await expect(items.nth(1)).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page.locator('#checklist-count')).toHaveText('2/5 việc');
  await page.reload();
  await group.click();
  await expect(page.locator('#checklist-count')).toHaveText('2/5 việc');
});

test('trở lại tất cả thẻ sau khi lọc theo nhóm', async ({ open }) => {
  const page = await open(`${PAGE}?tab=flash`, 'student');
  const all = page.getByRole('button', { name: 'Tất cả', exact: true });
  await page.getByRole('button', { name: 'Mật mã' }).click();
  await expect(page.locator('#flash-count')).toHaveText('Thẻ 1 trong 5');
  await expect(all).toHaveAttribute('aria-pressed', 'false');
  await all.click();
  await expect(all).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#flash-count')).toHaveText(`Thẻ 1 trong ${flashcards.length}`);
  await expect(page.locator('#flash-face')).toContainText(flashcards[0].term);
  await checkPage(page, [1440, 360]);
});

test('giữ vị trí bàn phím trên nhóm thẻ vừa chọn', async ({ open }) => {
  const page = await open(`${PAGE}?tab=flash`, 'student');
  const group = page.getByRole('button', { name: 'Mật mã', exact: true });
  await group.press('Enter');
  await expect(group).toHaveAttribute('aria-pressed', 'true');
  await expect(group).toBeFocused();
});

test('đếm thẻ đã nhớ theo tổng số thẻ của nhóm khi ôn và học lại', async ({ open }) => {
  const page = await open(`${PAGE}?tab=flash`, 'student');
  await page.getByRole('button', { name: 'Mật mã' }).click();
  const count = page.locator('#flash-count');
  const remember = page.getByRole('button', { name: 'Đã nhớ' });
  for (let index = 0; index < 3; index += 1) await remember.click();
  await expect(count).toHaveText('Thẻ 4 trong 5');
  const term = await page.locator('#flash-face strong').innerText();
  await page.getByRole('button', { name: 'Chưa nhớ' }).click();
  await expect(page.locator('#flash-face strong')).not.toHaveText(term);
  await remember.click();
  await expect(count).toHaveText('Thẻ 5 trong 5');
  await expect(page.locator('#flash-face strong')).toHaveText(term);
  await remember.click();
  const repeat = page.getByRole('button', { name: 'Học lại nhóm này' });
  await expect(repeat).toBeFocused();
  await repeat.press('Enter');
  await expect(count).toHaveText('Thẻ 1 trong 5');
  await expect(page.locator('#flash-face')).toBeFocused();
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

async function startTimedQuiz(open) {
  const page = await open(`${PAGE}?tab=quiz`, 'student');
  await page.clock.install({ time: new Date('2026-12-01T08:00:00Z') });
  await page.clock.pauseAt(new Date('2026-12-01T08:01:00Z'));
  await page.getByRole('button', { name: 'Chơi đố nhanh' }).click();
  return page;
}

async function currentCard(page) {
  const definition = await page.locator('.quiz-definition').innerText();
  return flashcards.find((card) => card.definition === definition);
}

test('mở đố nhanh từ thẻ ghi nhớ bằng bàn phím rồi nhấn Enter để chơi', async ({ open }) => {
  const page = await open(`${PAGE}?tab=flash`, 'student');
  await page.locator('[data-open-quiz]').press('Enter');
  await expect(page.getByRole('tab', { name: 'Đố nhanh' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-start-quiz]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('.quiz-definition')).toBeFocused();
});

test('dùng bàn phím từ lúc bắt đầu đố nhanh đến câu tiếp theo', async ({ open, browserName }) => {
  const page = await open(`${PAGE}?tab=quiz`, 'student');
  await page.getByRole('button', { name: 'Chơi đố nhanh' }).press('Enter');
  await expect(page.locator('.quiz-definition')).toBeFocused();
  await page.keyboard.press(nextKey(browserName));
  await expect(page.locator('[data-quiz-answer]').first()).toBeFocused();
  const card = await currentCard(page);
  await page.getByRole('button', { name: card.term, exact: true }).press('Enter');
  await expect(page.locator('.quiz-head strong')).toContainText('1 điểm');
  await expect(page.locator('.quiz-definition')).toBeFocused();
});

test('đố nhanh làm nổi đáp án đúng trước khi chuyển câu khi trả lời sai', async ({ open }) => {
  const page = await startTimedQuiz(open);
  const card = await currentCard(page);
  const correctAnswer = page.locator(`[data-quiz-answer="${card.id}"]`);
  const wrongAnswer = page.locator(`[data-quiz-answer]:not([data-quiz-answer="${card.id}"])`).first();
  await wrongAnswer.click();
  await expect(page.locator('.quiz-definition')).toHaveText(card.definition);
  await expect(correctAnswer).toHaveClass(/is-correct/);
  await expect(wrongAnswer).toHaveClass(/is-wrong/);
  await expect(correctAnswer).toHaveCSS('opacity', '1');
  await expect(wrongAnswer).toHaveCSS('opacity', '1');
  await expect(page.locator('.quiz-options button:disabled')).toHaveCount(4);
  await expect(page.locator('#quiz-box [role="status"]')).toContainText(card.term);
  await page.clock.runFor(2_000);
  await expect(page.locator('.quiz-definition')).not.toHaveText(card.definition);
  await expect(page.locator('.quiz-head strong')).toHaveText('58s · 0 điểm');
});

test('đố nhanh hoàn thành sớm và cập nhật kỷ lục ngay trên thẻ ghi nhớ', async ({ open }) => {
  const page = await startTimedQuiz(open);
  for (const question of flashcards) {
    const card = await currentCard(page);
    const choices = await page.locator('[data-quiz-answer]').allTextContents();
    expect(new Set(choices).size).toBe(4);
    await page.getByRole('button', { name: card.term, exact: true }).click();
  }
  await expect(page.locator('#quiz-box h2')).toContainText('Hoàn thành');
  await expect(page.locator('#quiz-box .stat-value')).toHaveText(`${flashcards.length} điểm`);
  await page.getByRole('button', { name: 'Chơi lại' }).click();
  await page.clock.runFor(60_000);
  await expect(page.locator('#quiz-box h2')).toHaveText('Hết giờ');
  await page.getByRole('tab', { name: 'Thẻ ghi nhớ' }).click();
  await expect(page.locator('#quiz-record')).toHaveText(`Kỷ lục: ${flashcards.length} điểm`);
});

test('đố nhanh dừng hẳn khi hết giờ trong lúc hiện đáp án', async ({ open }) => {
  const page = await startTimedQuiz(open);
  await page.clock.runFor(59_500);
  const card = await currentCard(page);
  await page.locator(`[data-quiz-answer]:not([data-quiz-answer="${card.id}"])`).first().click();
  await expect(page.locator('.quiz-definition')).toHaveText(card.definition);
  await page.clock.runFor(500);
  await expect(page.locator('#quiz-box h2')).toHaveText('Hết giờ');
  await page.getByRole('button', { name: 'Chơi lại' }).click();
  const first = await currentCard(page);
  await page.clock.runFor(2_000);
  await expect(page.locator('.quiz-definition')).toHaveText(first.definition);
  await expect(page.locator('.quiz-head strong')).toHaveText('58s · 0 điểm');
});

test.describe('trạng thái dữ liệu', () => {
  for (const state of ['loading', 'empty', 'error']) {
    test(`hiển thị trạng thái ${state}`, async ({ open }) => {
      const page = await open(`${PAGE}?state=${state}`, 'student');
      await expect(page.locator(`main .state-${state}`)).toBeVisible();
    });
  }
});

