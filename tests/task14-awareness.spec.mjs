/* TASK-14 · Năm tình huống nhận thức mới, kiểm tra cả dữ liệu và màn người học. */
import { readFileSync } from 'node:fs';
import { expect, rows, test } from './helpers.mjs';

const db = JSON.parse(readFileSync(new URL('../db.json', import.meta.url), 'utf8'));
const added = db.awarenessQuestions.filter((question) => question.id >= 16 && question.id <= 20);

test('chỉ thêm IDs 16–20: đủ ba đáp án, năm kênh và tín hiệu đúng chỗ', () => {
  expect(added.map((question) => question.id)).toEqual([16, 17, 18, 19, 20]);
  expect(new Set(added.map((question) => question.answer))).toEqual(new Set(['An toàn', 'Nghi ngờ', 'Nguy hiểm']));
  expect(new Set(added.map((question) => question.channel)).size).toBeGreaterThanOrEqual(3);

  for (const question of added) {
    expect(question).toMatchObject({ chapterId: 4, status: 'published', createdBy: 2 });
    for (const field of ['level', 'scenario', 'sender', 'senderAddress', 'subject', 'body', 'attachment', 'linkText', 'linkUrl', 'answer', 'explanation', 'signals', 'action']) {
      expect(question).toHaveProperty(field);
    }
    expect(question.body.length).toBeGreaterThan(0);
    expect(question.signals.length).toBeGreaterThan(0);
    expect(question.signals.every((signal) => ['sender', 'subject', 'body', 'link', 'attachment'].includes(signal.at) && signal.text)).toBe(true);
    if (question.senderAddress.includes('@')) expect(question.senderAddress).toMatch(/@[\w-]+(?:\.[\w-]+)*\.example$/);
    if (question.linkUrl) expect(new URL(question.linkUrl).hostname).toMatch(/\.example$/);
  }
  expect(added.find((question) => question.channel === 'phone').senderAddress).toMatch(/^000-/);
});

test('sinh viên xem và trả lời đủ năm câu mới, ghim từng dấu hiệu đúng vị trí', async ({ open }) => {
  const page = await open('pages/student/student-security-awareness.html', 'student');
  const published = (await rows(page, 'awarenessQuestions')).filter((question) => question.chapterId === 4 && question.status === 'published');
  expect(published).toHaveLength(11);
  await expect(page.locator('#awareness-progress')).toContainText('1 trong 11');

  const locations = {
    sender: '.awareness-address',
    subject: '.awareness-content h2',
    body: '.awareness-markers',
    link: '.awareness-message-link',
    attachment: '.awareness-attachment',
  };
  for (const [index, question] of published.entries()) {
    await expect(page.locator('#awareness-progress')).toContainText(question.scenario);
    await page.getByRole('radio', { name: question.answer }).check();
    await page.getByRole('button', { name: 'Chốt đáp án' }).click();
    if (question.id >= 16) {
      await expect(page.locator('#awareness-feedback')).toContainText('Đúng rồi');
      await expect(page.locator('.awareness-signals-list .awareness-marker')).toHaveCount(question.signals.length);
      for (const [signalIndex, signal] of question.signals.entries()) {
        await expect(page.locator(`#awareness-message ${locations[signal.at]} .awareness-marker`, { hasText: String(signalIndex + 1) })).toHaveCount(1);
      }
    }
    if (index < published.length - 1) await page.getByRole('button', { name: 'Tình huống tiếp theo' }).click();
  }
});

test('màn giảng viên và Admin đếm lại 20 câu, trong đó 18 câu đang mở', async ({ open }) => {
  const teacher = await open('pages/teacher/teacher-exercise-build.html', 'teacher');
  await expect(teacher.locator('#question-list tbody tr')).toHaveCount(20);

  const admin = await open('pages/admin/admin-dashboard.html', 'admin');
  await expect(admin.locator('#chart-content .bar-row[data-label="Câu hỏi nhận thức"] .bar-value')).toHaveText('18/20');
});
