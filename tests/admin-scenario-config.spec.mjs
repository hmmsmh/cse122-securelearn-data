/* Màn 16 · Cấu hình tình huống
   Sáu kịch bản của đặc tả: quyền chặn trang, khách bị mời đăng nhập, tình huống mẫu cho khách,
   trả lời góp ý, lưu trữ chương, và Hoàn tác bảng quyền.

   Dữ liệu: mỗi bài một kho riêng nạp từ db.json. Tab mở trong cùng bài thì chung kho,
   nên đi được luồng "quản trị viên đổi → vai trò khác mở trang". */
import { change, db, expect, rows, settle, test } from './helpers.mjs';

const CONFIG = 'pages/admin/admin-scenario-config.html';

/* ---------- 1. Tắt quyền chấm bài của Giảng viên ---------- */

test('tắt quyền Chấm bài của Giảng viên: giảng viên về 403 nêu đúng tên quyền, bật lại thì vào được', async ({ open }) => {
  const admin = await open(`${CONFIG}?tab=access`, 'admin');
  const row = admin.locator('.access-table tr', { hasText: 'Chấm bài và nhận xét' });
  // Cột Quản trị viên luôn bật và khóa, nên chỉ bốn ô còn lại mới bấm được.
  await expect(row.locator('input[type=checkbox]')).toHaveCount(4);
  await expect(row.locator('input[disabled]')).toBeChecked();

  const teacherBox = row.locator('input[data-role="teacher"]');
  await teacherBox.uncheck();
  await expect(admin.locator('#access-dirty')).toHaveText('Có 1 thay đổi chưa lưu');
  await admin.getByRole('button', { name: 'Lưu quyền' }).click();
  await expect(admin.locator('#access-dirty')).toHaveText('Không có thay đổi nào chưa lưu');
  await expect.poll(async () => (await rows(admin, 'rolePermissions')).find((item) => item.feature === 'grading').teacher).toBe(false);

  const blocked = await open('pages/teacher/teacher-grading.html', 'teacher');
  await expect(blocked).toHaveURL(/403\.html\?feature=grading$/);
  await expect(blocked.locator('#error-text')).toContainText('Chấm bài và nhận xét');
  await expect(blocked.locator('#error-text')).toContainText('Giảng viên');

  // Bật lại bằng chính bảng quyền của màn 16, rồi giảng viên vào được.
  await teacherBox.check();
  await admin.getByRole('button', { name: 'Lưu quyền' }).click();
  await settle(admin);
  await expect.poll(async () => (await rows(admin, 'rolePermissions')).find((item) => item.feature === 'grading').teacher).toBe(true);

  const allowed = await open('pages/teacher/teacher-grading.html', 'teacher');
  await expect(allowed).toHaveURL(/teacher-grading\.html$/);
});

/* ---------- 2. Tắt quyền góp ý của Khách ---------- */

test('tắt quyền Góp ý chủ đề của Khách: khách mở trang góp ý thì bị mời đăng nhập kèm next', async ({ open }) => {
  const admin = await open(`${CONFIG}?tab=access`, 'admin');
  await admin.locator('.access-table tr', { hasText: 'Góp ý chủ đề' }).locator('input[data-role="visitor"]').uncheck();
  await admin.getByRole('button', { name: 'Lưu quyền' }).click();
  await settle(admin);

  const guest = await open('pages/visitor/visitor-topic-feedback.html');
  await expect(guest).toHaveURL(/login\.html\?next=/);
  expect(decodeURIComponent(guest.url())).toContain('visitor-topic-feedback.html');
  const simulated = await open('pages/visitor/visitor-topic-feedback.html?state=empty');
  await expect(simulated).toHaveURL(/login\.html\?next=/);
});

/* ---------- 3. Bật Cho khách xem cho tình huống XSS ---------- */

test('bật Cho khách xem cho tình huống XSS: trang Mô phỏng mẫu của khách có thêm tab đó', async ({ open }) => {
  const preview = await open('pages/visitor/visitor-attack-preview.html');
  const xss = 'Bình luận chứa mã trong diễn đàn lớp';
  await expect(preview.locator('#scenario-tabs [role=tab]', { hasText: xss })).toHaveCount(0);
  const before = await preview.locator('#scenario-tabs [role=tab]').count();

  const admin = await open(`${CONFIG}?tab=samples`, 'admin');
  const row = admin.locator('.sample-table tr', { hasText: xss });
  const toggle = row.locator('input[data-visitor]');
  await expect(toggle).not.toBeChecked();
  await toggle.check({ force: true }); // ô thật của .switch bị ẩn khỏi mắt (opacity 0), như ở màn Cài đặt
  await expect(toggle).toBeChecked();
  await expect(row.locator('.switch-text')).toHaveText('Có');
  await expect.poll(async () => (await rows(admin, 'attackScenarios')).find((item) => item.id === 4).isPublicSample).toBe(true);

  await preview.reload();
  await settle(preview);
  await expect(preview.locator('#scenario-tabs [role=tab]', { hasText: xss })).toHaveCount(1);
  expect(await preview.locator('#scenario-tabs [role=tab]').count()).toBe(before + 1);
});

/* ---------- 4. Từ chối góp ý kèm câu trả lời ---------- */

test('từ chối một góp ý: phải có câu trả lời từ 10 ký tự, khách thấy đúng câu đó', async ({ open }) => {
  const admin = await open(`${CONFIG}?tab=feedback`, 'admin');
  const topic = 'Lừa đảo qua cuộc gọi video ghép mặt';
  const item = admin.locator('.feedback-item', { hasText: topic });
  await expect(admin.locator('#feedback-filters .chip', { hasText: 'Đang chờ' })).toBeVisible();
  const reply = item.locator('textarea');
  await item.getByRole('button', { name: 'Từ chối' }).click();
  await expect(item.locator('.field-error')).toContainText('Nhập câu trả lời');

  await reply.fill('Ngắn quá');
  await item.getByRole('button', { name: 'Từ chối' }).click();
  await expect(item.locator('.field-error')).toContainText('Cần ít nhất 10 ký tự');
  await expect(item.locator('textarea')).toHaveAttribute('aria-invalid', 'true');

  const answer = 'Đã thêm vào bộ câu hỏi nhận thức, cảm ơn bạn.';
  await reply.fill(answer);
  await item.getByRole('button', { name: 'Từ chối' }).click();
  await settle(admin);
  const saved = (await rows(admin, 'topicFeedbacks')).find((row) => row.id === 1);
  expect(saved.status).toBe('rejected');
  expect(saved.reply).toBe(answer);

  const guest = await open('pages/visitor/visitor-topic-feedback.html');
  await expect(guest.locator('.feedback-reply', { hasText: answer })).toHaveCount(1);
  await expect(guest.locator('.feedback-row', { hasText: topic })).toContainText(answer);
});

/* ---------- 5. Lưu trữ chương 1 ---------- */

test('lưu trữ chương 1: dữ liệu thành archived, trang chủ và bảng điều khiển sinh viên không còn chương đó', async ({ open }) => {
  const chapterOne = 'Mật mã';
  const admin = await open(`${CONFIG}?tab=program`, 'admin');
  await expect(admin.locator('#course-box')).toContainText('An toàn thông tin');
  await expect(admin.locator('#course-box')).toContainText('Nguyễn Thu Hà');

  const row = admin.locator('.chapter-row', { hasText: chapterOne });
  await row.getByRole('button', { name: new RegExp(`Lưu trữ chương ${chapterOne}`) }).click();
  await admin.locator('dialog[open] .btn-danger').click(); // hộp thoại hỏi lại việc khó quay lại
  await settle(admin);
  await expect.poll(async () => (await rows(admin, 'chapters')).find((item) => item.id === 1).status).toBe('archived');
  await expect(admin.locator('.chapter-row', { hasText: chapterOne }).locator('.badge')).toHaveText('Đã lưu trữ');

  const home = await open('index.html');
  await expect(home.locator('#chapter-list')).not.toContainText(chapterOne);

  const dashboard = await open('pages/student/student-dashboard.html', 'student');
  await expect(dashboard.locator('main')).not.toContainText(`1. ${chapterOne}`);
});

/* ---------- 6. Hoàn tác bảng quyền ---------- */

test('bấm Hoàn tác: các ô trở về như đã lưu, không ghi gì xuống dữ liệu', async ({ open }) => {
  const admin = await open(`${CONFIG}?tab=access`, 'admin');
  const studentBox = admin.locator('.access-table tr', { hasText: 'Mô phỏng tấn công đầy đủ' }).locator('input[data-role="student"]');
  await expect(studentBox).toBeChecked();

  await studentBox.uncheck();
  await admin.locator('.access-table tr', { hasText: 'Làm và nộp bài nhận thức' }).locator('input[data-role="teacher"]').check();
  await expect(admin.locator('#access-dirty')).toHaveText('Có 2 thay đổi chưa lưu');

  await admin.getByRole('button', { name: 'Hoàn tác' }).click();
  await expect(studentBox).toBeChecked();
  await expect(admin.locator('.access-table tr', { hasText: 'Làm và nộp bài nhận thức' }).locator('input[data-role="teacher"]')).not.toBeChecked();
  await expect(admin.locator('#access-dirty')).toHaveText('Không có thay đổi nào chưa lưu');

  // Bản đã lưu không đổi: quyền của khách và sinh viên vẫn như db.json.
  const saved = await rows(admin, 'rolePermissions');
  expect(saved.find((item) => item.feature === 'attack-sim').student).toBe(true);
  expect(saved.find((item) => item.feature === 'awareness').teacher).toBe(false);
});

/* ---------- Phụ: đổi tab khi còn thay đổi chưa lưu phải hỏi lại ---------- */

test('đổi tab khi quyền còn thay đổi chưa lưu thì hỏi lại, Hủy thì ở lại tab', async ({ open, problems }) => {
  const admin = await open(`${CONFIG}?tab=access`, 'admin');
  const feedbackRow = admin.locator('.access-table tr', { hasText: 'Góp ý chủ đề' });
  await feedbackRow.locator('input[data-role="visitor"]').uncheck();
  await admin.getByRole('tab', { name: 'Góp ý của khách' }).click();
  const dialog = admin.locator('dialog[open]');
  await expect(dialog).toContainText('Còn thay đổi chưa lưu');
  await dialog.getByRole('button', { name: 'Hủy' }).click();
  await expect(admin.locator('#panel-access')).toBeVisible();
  await expect(feedbackRow.locator('input[data-role="visitor"]')).not.toBeChecked();

  await admin.getByRole('tab', { name: 'Góp ý của khách' }).click();
  await admin.locator('dialog[open] .btn-danger').click();
  await expect(admin.locator('#panel-feedback')).toBeVisible();
  await expect(feedbackRow.locator('input[data-role="visitor"]')).toBeChecked(); // bỏ thay đổi, ô về như đã lưu
  expect(problems.length).toBe(0);
});

/* ---------- Phụ: ?tab= mở đúng tab, bàn phím mũi tên đổi tab ---------- */

for (const [tab, title] of [
  ['samples', 'Tình huống mẫu'],
  ['program', 'Các chương'],
  ['access', 'Ai được dùng tính năng nào'],
  ['feedback', 'Góp ý của khách'],
]) {
  test(`?tab=${tab} mở đúng tab và bảng quyền đọc từ dữ liệu`, async ({ open }) => {
    const admin = await open(`${CONFIG}?tab=${tab}`, 'admin');
    await expect(admin.locator(`#tab-${tab}`)).toHaveAttribute('aria-selected', 'true');
    await expect(admin.locator(`#panel-${tab}`)).toBeVisible();
    if (tab === 'access') {
      await expect(admin.locator('.access-table tbody tr')).toHaveCount(7);
      await expect(admin.locator('.access-table thead th')).toHaveCount(5);
    }
    if (tab === 'program') await expect(admin.locator('.chapter-row')).toHaveCount(5);
    if (tab === 'samples') await expect(admin.locator('.sample-table tbody tr')).toHaveCount(6);
    if (tab === 'feedback') await expect(admin.locator('.feedback-item')).toHaveCount(5);
  });
}

test('mặc định mở tab Tình huống mẫu khi địa chỉ không có ?tab=', async ({ open }) => {
  const admin = await open(CONFIG, 'admin');
  await expect(admin.locator('#tab-samples')).toHaveAttribute('aria-selected', 'true');
  await expect(admin.locator('#panel-samples')).toBeVisible();
});

test('dùng phím mũi tên phải chuyển tab và đưa con trỏ theo', async ({ open }) => {
  const admin = await open(CONFIG, 'admin');
  await admin.locator('#tab-samples').focus();
  await admin.keyboard.press('ArrowRight');
  await expect(admin.locator('#tab-program')).toHaveAttribute('aria-selected', 'true');
  await expect(admin.locator('#tab-program')).toBeFocused();
  await admin.keyboard.press('End');
  await expect(admin.locator('#tab-feedback')).toHaveAttribute('aria-selected', 'true');
  await admin.keyboard.press('ArrowRight'); // chạy vòng về đầu
  await expect(admin.locator('#tab-samples')).toHaveAttribute('aria-selected', 'true');
});

/* ---------- Phụ: tình huống thiếu bước không mở được, có lý do ---------- */

test('tình huống chưa đủ 3 bước: nút Mở bị khóa và nói rõ lý do', async ({ open }) => {
  const admin = await open(CONFIG, 'admin');
  // Mở một tình huống nháp đang có 5 bước, rồi cắt xuống còn 1 bước để thử luật.
  await change(admin, (db) => {
    db.attackScenarios.find((row) => row.id === 5).steps = db.attackScenarios.find((row) => row.id === 5).steps.slice(0, 1);
  });
  const row = admin.locator('.sample-table tr', { hasText: 'Đọc trộm dữ liệu trên Wi-Fi công cộng' });
  await expect(row.locator('.row-note')).toHaveText('Chưa đủ 3 bước');
  await expect(row.getByRole('button', { name: 'Mở', exact: true })).toBeDisabled();

  // Đủ bước trở lại thì nút bấm được.
  await change(admin, (db) => {
    const scenario = db.attackScenarios.find((item) => item.id === 5);
    scenario.steps = Array.from({ length: 3 }, (_, index) => ({ title: `Bước ${index + 1}`, from: 'a', to: 'b', data: '', attack: '', defense: '' }));
  });
  const fresh = admin.locator('.sample-table tr', { hasText: 'Đọc trộm dữ liệu trên Wi-Fi công cộng' });
  await expect(fresh.locator('.row-note')).toHaveCount(0);
  await expect(fresh.getByRole('button', { name: 'Mở', exact: true })).toBeEnabled();
});

/* ---------- Phụ: validate tên chương 3–60 và tóm tắt ≤160 ---------- */

test('thêm chương: tên 3 đến 60 ký tự, tóm tắt tối đa 160, lỗi nằm dưới ô', async ({ open }) => {
  const admin = await open(`${CONFIG}?tab=program`, 'admin');
  await admin.getByRole('button', { name: 'Thêm chương' }).click();
  const dialog = admin.locator('dialog[open]');
  await dialog.getByRole('button', { name: 'Tạo chương' }).click();
  await expect(dialog.locator('#title-error')).toContainText('Nhập tên chương.');

  await dialog.locator('#chapter-title').fill('ab');
  await dialog.getByRole('button', { name: 'Tạo chương' }).click();
  await expect(dialog.locator('#title-error')).toContainText('Cần ít nhất 3 ký tự');

  await dialog.locator('#chapter-title').fill('x'.repeat(61));
  await dialog.getByRole('button', { name: 'Tạo chương' }).click();
  await expect(dialog.locator('#title-error')).toContainText('Tối đa 60 ký tự');

  await dialog.locator('#chapter-title').fill('Chương thêm từ bài thử');
  await dialog.locator('#chapter-summary').fill('y'.repeat(161));
  await dialog.getByRole('button', { name: 'Tạo chương' }).click();
  await expect(dialog.locator('#summary-error')).toContainText('Tối đa 160 ký tự');

  await dialog.locator('#chapter-summary').fill('Tóm tắt đủ ngắn.');
  await dialog.getByRole('button', { name: 'Tạo chương' }).click();
  await settle(admin);
  await expect(admin.locator('.chapter-row')).toHaveCount(6);
  const created = (await rows(admin, 'chapters')).find((row) => row.title === 'Chương thêm từ bài thử');
  expect(created).toMatchObject({ courseId: 1, order: 6, status: 'published', module: 'crypto' });
});

/* ---------- 7. Đóng khóa học ---------- */

test('đóng khóa học: dữ liệu thành closed, huy hiệu Đã đóng, nút đổi thành Mở khóa; mở lại thì về open', async ({ open }) => {
  const admin = await open(`${CONFIG}?tab=program`, 'admin');
  const box = admin.locator('#course-box');
  await expect(box.locator('[data-course="close"]')).toBeVisible();
  await expect(box.locator('.badge')).toHaveText('Đang mở');

  await box.locator('[data-course="close"]').click();
  await admin.locator('dialog[open] .btn-danger').click(); // hộp thoại hỏi lại việc khó quay lại
  await settle(admin);

  await expect.poll(async () => (await rows(admin, 'courses')).find((item) => item.id === 1).status).toBe('closed');
  await expect(box.locator('.badge')).toHaveText('Đã đóng');
  await expect(box.locator('[data-course="open"]')).toBeVisible(); // cùng một chỗ, giờ là nút mở lại
  await expect(box.locator('[data-course="close"]')).toHaveCount(0);

  await box.locator('[data-course="open"]').click();
  await settle(admin);

  await expect.poll(async () => (await rows(admin, 'courses')).find((item) => item.id === 1).status).toBe('open');
  await expect(box.locator('.badge')).toHaveText('Đang mở');
  await expect(box.locator('[data-course="close"]')).toBeVisible();
});

test('hủy hộp thoại đóng khóa học: dữ liệu vẫn open, không ghi gì xuống kho', async ({ open }) => {
  const admin = await open(`${CONFIG}?tab=program`, 'admin');
  const before = (await rows(admin, 'courses')).find((item) => item.id === 1);

  await admin.locator('#course-box [data-course="close"]').click();
  await admin.locator('dialog[open] .btn').first().click(); // Hủy: đứng đầu nhóm nút của hộp thoại
  await settle(admin);

  expect((await rows(admin, 'courses')).find((item) => item.id === 1)).toEqual(before);
  await expect(admin.locator('#course-box .badge')).toHaveText('Đang mở');
  await expect(admin.locator('dialog[open]')).toHaveCount(0); // hộp thoại đã đóng hẳn
});

/* ---------- Phụ: trạng thái tải / rỗng / lỗi cho từng tab ---------- */

for (const tab of ['samples', 'program', 'access', 'feedback']) {
  for (const state of ['loading', 'empty', 'error']) {
    test(`?tab=${tab}&state=${state} hiện đúng trạng thái`, async ({ open }) => {
      const admin = await open(`${CONFIG}?tab=${tab}&state=${state}`, 'admin');
      const panel = admin.locator(`#panel-${tab}`);
      if (state === 'error' && tab === 'program') await expect(panel.locator('.state-error').first()).toBeVisible();
      else await expect(panel.locator(`.state-${state}`).first()).toBeVisible();
    });
  }
}

/* ---------- 8. Bật "Cho khách xem": câu báo phải đúng trạng thái ---------- */

test('bật Cho khách xem: tình huống đã mở mới báo khách xem được, bản nháp và bị vô hiệu hóa thì nói rõ còn chờ', async ({ open }) => {
  const admin = await open(`${CONFIG}?tab=samples`, 'admin');
  const toasts = admin.locator('.toasts');
  // Chọn dòng theo mã trong dữ liệu, không theo tiêu đề: 1 đang mở, 5 là bản nháp, 6 đang bị vô hiệu hóa.
  // Bấm cả nhãn .switch chứ không bấm ô: ô bị tấm trượt phủ lên, bấm nhãn cũng là thao tác thật của người dùng.
  const sampleRow = (id) => admin.locator('.sample-table tr').filter({ has: admin.locator(`input[data-visitor="${id}"]`) });
  const toggle = (id) => sampleRow(id).locator(`label.switch`);
  const isOn = (id) => sampleRow(id).locator(`input[data-visitor="${id}"]`).isChecked();

  await toggle(1).click();
  await expect(toasts).toContainText('Khách đã xem được tình huống này.');
  await expect(toasts).not.toContainText('bản nháp');
  expect(await isOn(1)).toBe(true);

  await toggle(5).click();
  await expect(toasts).toContainText('Tình huống còn là bản nháp nên khách chưa thấy');

  await admin.locator('#sample-status').selectOption('disabled');
  await toggle(6).click();
  await expect(toasts).toContainText('đang bị vô hiệu hóa nên khách chưa thấy');
  await expect.poll(async () => (await rows(admin, 'attackScenarios')).find((row) => row.id === 6).isPublicSample).toBe(true);
});

/* ---------- 9. Đang lưu quyền: khóa ô, Hoàn tác và đổi tab ---------- */

test('đang lưu quyền: ô quyền và Hoàn tác bị khóa, đổi tab bị chặn tới khi ghi xong', async ({ open }) => {
  const admin = await open(`${CONFIG}?tab=access`, 'admin');
  const feedbackRow = admin.locator('.access-table tr', { hasText: 'Góp ý chủ đề' });
  const visitor = feedbackRow.locator('input[data-role="visitor"]');
  await visitor.uncheck();

  // Làm chậm lượt ghi để bắt được trạng thái đang lưu.
  await admin.evaluate(async () => {
    const { api } = await import(new URL('js/api.js', document.querySelector('.logo').href).href);
    const real = api.update.bind(api);
    api.update = async (...args) => {
      await new Promise((done) => setTimeout(done, 600));
      return real(...args);
    };
  });

  await admin.locator('#save-access').click();
  await expect(admin.locator('#undo-access')).toBeDisabled();
  await expect(visitor).toBeDisabled();

  await admin.getByRole('tab', { name: 'Tình huống mẫu' }).click();
  await expect(admin.locator('.toasts')).toContainText('Đang lưu quyền, đợi xong rồi đổi tab.');
  await expect(admin.locator('#panel-access')).toBeVisible();

  await expect(admin.locator('.toasts')).toContainText('Đã lưu 1 thay đổi quyền.');
  await expect(admin.locator('#access-dirty')).toHaveText('Không có thay đổi nào chưa lưu');
  await expect(visitor).toBeEnabled();
  await expect(admin.locator('#undo-access')).toBeEnabled();
  await expect.poll(async () => (await rows(admin, 'rolePermissions')).find((row) => row.feature === 'topic-feedback').visitor).toBe(false);
});

/* ---------- 10. Hủy đổi tab bằng bàn phím: con trỏ ở lại tab đang mở ---------- */

test('Hủy đổi tab bằng phím mũi tên khi còn thay đổi chưa lưu: con trỏ ở lại tab đang mở', async ({ open }) => {
  const admin = await open(`${CONFIG}?tab=access`, 'admin');
  await admin.locator('.access-table tr', { hasText: 'Góp ý chủ đề' }).locator('input[data-role="visitor"]').uncheck();
  await admin.locator('#tab-access').focus();
  await admin.keyboard.press('ArrowRight');

  const dialog = admin.locator('dialog[open]');
  await expect(dialog).toContainText('Còn thay đổi chưa lưu');
  await dialog.getByRole('button', { name: 'Hủy' }).click();

  await expect(admin.locator('#tab-access')).toHaveAttribute('aria-selected', 'true');
  await expect(admin.locator('#panel-access')).toBeVisible();
  await expect(admin.locator('#tab-samples')).toHaveAttribute('aria-selected', 'false');
  await expect(admin.locator('#tab-access')).toBeFocused(); // không nhảy sang tab đích khi đã hủy
});

test('lỗi đọc quyền: ẩn nội dung và cho thử lại', async ({ page }) => {
  await page.addInitScript((fixture) => {
    if (sessionStorage.getItem('test.badPermissions')) return;
    sessionStorage.setItem('test.badPermissions', '1');
    localStorage.setItem('securelearn.db.v1', JSON.stringify({ ...fixture, rolePermissions: {} }));
  }, db);
  await page.goto('pages/visitor/visitor-topic-feedback.html');
  const retry = page.locator('#guard-error').getByRole('button', { name: 'Thử lại' });
  await expect(retry).toBeVisible();
  await expect(page.locator('#feedback-form')).toBeHidden();
  await page.evaluate((fixture) => localStorage.setItem('securelearn.db.v1', JSON.stringify(fixture)), db);
  await retry.click();
  await expect(page.locator('#guard-error')).toHaveCount(0);
  await expect(page.locator('#feedback-form')).toBeVisible();
});
