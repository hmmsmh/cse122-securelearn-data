/* Màn 10 · Tình huống mô phỏng */
import { readFileSync } from 'node:fs';
import { checkPage, expect, rows, test } from './helpers.mjs';

const PAGE = 'pages/teacher/teacher-attack-scenario-build.html';
const scenario = async (page, id) => (await rows(page, 'attackScenarios')).find((row) => row.id === id);
const step = (page, number, action) => page.locator('.step-card').nth(number - 1).locator(`[data-action=${action}]`);
const pick = (page, title) => page.locator('.pick', { hasText: title }).click();
const answer = (page, value) => page.locator(`dialog[open] [value=${value}]`).click(); // 'yes' hoặc 'no' trong hộp hỏi lại

test('đổi chỗ, xóa bước thì “Dừng ở bước” đi theo đúng bước cũ', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await pick(page, 'Chiếm quyền form đăng nhập');
  const stop = page.locator('#stopsAt');
  await expect(stop).toHaveValue('3');
  await checkPage(page);

  await step(page, 3, 'up').click();
  await expect(stop).toHaveValue('2');
  await step(page, 1, 'remove').click();
  await answer(page, 'yes');
  await expect(stop).toHaveValue('1');

  await step(page, 1, 'remove').click(); // xóa đúng bước bị chặn
  await answer(page, 'yes');
  await expect(stop).toHaveValue('');
  await expect(page.locator('#stopsAt-error')).toContainText('Chọn lại bước khác');
  expect((await scenario(page, 1)).steps, 'Chưa bấm Lưu thì dữ liệu cũ còn nguyên').toHaveLength(5);
});

test('tình huống mới: thiếu gì thì báo đúng chỗ, đủ rồi mới mở cho lớp', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await page.locator('#new-button').click();
  await page.locator('#newTitle').fill('Tin nhắn trúng thưởng');
  await page.locator('#newType').selectOption('Phishing');
  await page.locator('#new-submit').dblclick();
  await expect(page.locator('.pick[aria-current=true]')).toContainText('Tin nhắn trúng thưởng');
  const { id } = (await rows(page, 'attackScenarios')).at(-1);

  const publish = page.locator('#status-button');
  const missing = page.locator('#missing li');
  await publish.click();
  await expect(missing).toHaveText(['Cần từ 3 đến 8 bước, hiện có 0.']);
  expect((await scenario(page, id)).status).toBe('draft');

  const write = async (title, text) => {
    await page.locator('#add-step').click();
    await page.locator('#step-title').fill(title);
    for (const name of ['data', 'attack', 'defense']) await page.locator(`#step-${name}`).fill(text);
  };
  await write('Gửi tin nhắn', 'SMS: {input}');
  await write('Bấm liên kết', '   '); // toàn dấu cách vẫn là thiếu
  await write('Nhập mật khẩu', 'matkhau={input}');
  await publish.click();
  await expect(missing).toHaveText(['Bước 2: chưa điền dữ liệu máy đang thấy, kẻ tấn công làm gì, phòng thủ thế nào.']);

  await step(page, 2, 'toggle').click();
  for (const name of ['data', 'attack', 'defense']) await page.locator(`#step-${name}`).fill('Đã điền');
  await page.locator('#stopsAt').selectOption('');
  await publish.click();
  await expect(missing).toHaveText(['Chưa chọn “Dừng ở bước”.']);

  await page.locator('#stopsAt').selectOption('3');
  await publish.click();
  await expect(publish).toHaveText('Vô hiệu hóa');
  const saved = await scenario(page, id);
  expect([saved.status, saved.steps.length, saved.steps[1].data, saved.control.stopsAt]).toEqual(['published', 3, 'Đã điền', 3]);
  expect((await rows(page, 'attackScenarios')).filter((row) => row.title === 'Tin nhắn trúng thưởng'), 'Bấm đúp cũng chỉ tạo một').toHaveLength(1);
});

test('còn thay đổi chưa lưu thì hỏi lại, chọn Hủy thì chữ còn nguyên', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await pick(page, 'Chiếm quyền form đăng nhập');
  await page.locator('#title').fill('Tên đang sửa dở');
  await pick(page, 'Nhận diện email giả mạo ngân hàng');
  await expect(page.locator('dialog[open]')).toContainText('Bỏ thay đổi chưa lưu?');
  await answer(page, 'no');
  await expect(page.locator('#title')).toHaveValue('Tên đang sửa dở');

  await pick(page, 'Nhận diện email giả mạo ngân hàng');
  await answer(page, 'yes');
  await expect(page.locator('#title')).toHaveValue('Nhận diện email giả mạo ngân hàng');
  expect((await scenario(page, 1)).title).toBe('Chiếm quyền form đăng nhập bằng SQL Injection');
});

test('xem thử nói rõ bước bị chặn, đóng thì con trỏ về nút Xem thử', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await pick(page, 'Chiếm quyền form đăng nhập');
  await page.locator('#preview-button').press('Enter'); // mở bằng bàn phím: Safari không đưa con trỏ vào nút khi bấm chuột
  await expect(page.locator('#preview-control')).toHaveText('Đang bật phòng thủ: Prepared Statement, chặn ở bước 3.');
  await checkPage(page, [1440, 360]);
  await page.keyboard.press('Escape');
  await expect(page.locator('#preview-button')).toBeFocused();
});

test('xem thử dừng đúng bước đã chọn, {input} thay bằng dữ liệu sinh viên chọn', async ({ open }) => {
  test.skip(readFileSync('js/modules/attack-sim.js', 'utf8').includes('BẢN TẠM'), 'Máy chạy mô phỏng còn là bản tạm, TASK-04 viết bản thật');
  const page = await open(PAGE, 'teacher');
  await pick(page, 'Chiếm quyền form đăng nhập');
  await page.locator('#step-data').fill('TRUY VẤN {input} HẾT'); // bước 3 mở sẵn, chưa bấm Lưu
  await page.locator('#preview-button').click();
  const next = page.locator('#preview-next');
  await next.click();
  await next.click();
  await expect(page.locator('#preview-result')).toContainText('chặn ở bước này');
  await expect(next).toBeDisabled();
  await page.locator('#preview-input').selectOption('a');
  await next.click();
  await next.click();
  await expect(page.locator('#preview-stage')).toContainText('TRUY VẤN an.nguyen HẾT');
});
