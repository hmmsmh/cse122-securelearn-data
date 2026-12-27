/* Màn 13 · Phân tích lớp

   Số kỳ vọng lấy từ db.json (bản sao lưu trên máy, không phải từ trang):
   8 bài chưa hủy, trung bình theo chương 5 · 8,4 · 5 · 7,5, dấu hiệu bỏ sót 10 · 5 · 4 · 1. */
import { checkPage, expect, change, rows, settle, test } from './helpers.mjs';

const PAGE = 'pages/teacher/teacher-class-analysis.html';

const barValue = (page, chart, label) => page.locator(`#${chart} .bar-row[data-label="${label}"] .bar-value`);
const barLabels = (page, chart) => page.locator(`#${chart} .bar-row`).evaluateAll((list) => list.map((row) => row.dataset.label));
/** Ô điểm của một sinh viên ở một chương, tìm theo chữ trong hàng chứ không theo thứ tự. */
const cell = (page, name, chapter) => page.locator('#score-grid tbody tr', { hasText: name }).locator(`td[data-label="${chapter}"]`);
const hardestRows = (page) => page.locator('#hard-list tbody tr');

test('bốn phép tính nhận mảng trả về mảng, không đụng tới trang', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  const measured = await page.evaluate(async () => {
    const root = document.querySelector('.logo').href;
    const mod = await import(new URL('js/pages/teacher-class-analysis.js', root).href);
    const chapters = [{ id: 1, title: 'A', order: 1 }, { id: 2, title: 'B', order: 2 }];
    const questions = [{ id: 1, scenario: 'Một', answer: 'Nguy hiểm', signals: [{ at: 'body' }, { at: 'sender' }] }];
    const students = [{ id: 4, name: 'An' }];
    const submissions = [
      { id: 1, studentId: 4, chapterId: 1, autoScore: 4, score: null, status: 'pending', answers: [{ questionId: 1, correct: false }] },
      { id: 2, studentId: 4, chapterId: 1, autoScore: 6, score: 6, status: 'passed', answers: [{ questionId: 1, correct: true }] },
      { id: 3, studentId: 4, chapterId: 2, autoScore: 10, score: 10, status: 'cancelled', answers: [{ questionId: 1, correct: false }] },
    ];
    const chart = document.querySelector('#chart-average');
    const before = chart.innerHTML;
    const result = {
      averages: mod.averageByChapter(submissions, chapters),
      signals: mod.missedSignals(submissions, questions),
      hardest: mod.hardestQuestions(submissions, questions),
      grid: mod.scoreGrid(submissions, students, chapters),
      untouched: chart.innerHTML === before,
    };
    return result;
  });

  // Bài đã hủy không được tính vào đâu cả, kể cả khi nó có điểm cao.
  expect(measured.averages).toEqual([
    { chapterId: 1, title: 'A', count: 2, average: 5 },
    { chapterId: 2, title: 'B', count: 0, average: null },
  ]);
  expect(measured.signals).toEqual([
    { at: 'body', label: 'Nội dung thúc giục', count: 1 },
    { at: 'link', label: 'Địa chỉ liên kết', count: 0 },
    { at: 'sender', label: 'Địa chỉ người gửi', count: 1 },
    { at: 'subject', label: 'Tiêu đề thư', count: 0 },
  ]);
  expect(measured.hardest).toEqual([{ questionId: 1, wrong: 1, total: 2, ratio: 0.5, scenario: 'Một', answer: 'Nguy hiểm' }]);
  expect(measured.grid).toEqual([
    { studentId: 4, name: 'An', cells: [{ chapterId: 1, value: 5, auto: false }, { chapterId: 2, value: null, auto: false }] },
  ]);
  expect(measured.untouched, 'Phép tính không được tự vẽ vào trang').toBe(true);
});

test('trung bình theo chương là 5 · 8,4 · 5 · 7,5 và dấu hiệu bỏ sót là 10 · 5 · 4 · 1', async ({ open }) => {
  const page = await open(PAGE, 'teacher');

  await expect(page.locator('#chart-average figcaption')).toHaveText('Điểm tự động, thang 10');
  await expect(barValue(page, 'chart-average', 'Mật mã')).toHaveText('5');
  await expect(barValue(page, 'chart-average', 'Xác thực')).toHaveText('8,4');
  await expect(barValue(page, 'chart-average', 'Tấn công và phòng thủ')).toHaveText('5');
  await expect(barValue(page, 'chart-average', 'Nhận thức bảo mật')).toHaveText('7,5');
  // Số bài của từng chương nằm ngay dưới tên chương, như mockup.
  await expect(page.locator('#chart-average .bar-row[data-label="Xác thực"] .bar-note')).toHaveText('2 bài');

  await expect(barValue(page, 'chart-signals', 'Nội dung thúc giục')).toHaveText('10 lần');
  await expect(barValue(page, 'chart-signals', 'Địa chỉ liên kết')).toHaveText('5 lần');
  await expect(barValue(page, 'chart-signals', 'Địa chỉ người gửi')).toHaveText('4 lần');
  await expect(barValue(page, 'chart-signals', 'Tiêu đề thư')).toHaveText('1 lần');

  // Tổng số bài bằng số bài chưa hủy trong db.json.
  const live = (await rows(page, 'submissions')).filter((row) => row.status !== 'cancelled');
  expect(live).toHaveLength(8);
  await expect(page.locator('#report-count')).toHaveText('8');
});

test('tình huống sai nhiều nhất: xếp theo tỉ lệ sai rồi tới số bài sai, mỗi dòng mở đúng câu hỏi', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await expect(hardestRows(page)).toHaveCount(5);
  await expect(page.locator('#hard-count')).toHaveText('5 tình huống đầu, trên 13 tình huống lớp đã làm');

  const wrong = await hardestRows(page).evaluateAll((list) => list.map((row) => row.querySelector('td.num').textContent.trim()));
  expect(wrong).toEqual(['1/1', '1/1', '2/4', '2/4', '1/2']);
  // Cùng tỉ lệ 1/1 thì hai tình huống đứng đầu theo thứ tự trong câu hỏi.
  await expect(hardestRows(page).first()).toContainText('Trang web gửi lại mật khẩu');

  const links = page.getByRole('link', { name: 'Mở câu hỏi' });
  await expect(links).toHaveCount(5);
  await expect(links.first()).toHaveAttribute('href', 'teacher-exercise-build.html?question=9');

  // Bảng rộng nằm trong .table-wrap để chỉ bảng cuộn ngang, không phải cả trang.
  await expect(page.locator('.table-wrap #hard-list table, .table-wrap table').first()).toBeVisible();
  expect(await page.locator('#hard-list > .table-wrap > table').count()).toBe(1);
  expect(await page.locator('#score-grid > .table-wrap > table').count()).toBe(1);
});

test('bảng từng sinh viên: 10 * chưa chấm ở Xác thực, 3 nền đỏ ở Nhận thức bảo mật', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await expect(page.locator('#score-grid tbody tr')).toHaveCount(5);
  await expect(cell(page, 'Nguyễn An', 'Xác thực')).toHaveText('10 *');
  await expect(cell(page, 'Lê Gia Khánh', 'Nhận thức bảo mật').locator('.score')).toHaveClass(/is-low/);
  await expect(cell(page, 'Lê Gia Khánh', 'Nhận thức bảo mật')).toHaveText('3');
  // Điểm đã chấm thì không có dấu sao, và từ 8 trở lên nền xanh.
  await expect(cell(page, 'Nguyễn An', 'Nhận thức bảo mật')).toHaveText('8,5');
  await expect(cell(page, 'Nguyễn An', 'Nhận thức bảo mật').locator('.score')).toHaveClass(/is-high/);
  await expect(cell(page, 'Nguyễn An', 'Mật mã')).toHaveText('Chưa nộp');
  // Chú thích màu và dấu sao đứng ngay trên bảng.
  await expect(page.locator('#grid-legend')).toContainText('Dưới 5');
  await expect(page.locator('#grid-legend')).toContainText('Từ 8');
  await expect(page.locator('#grid-legend')).toContainText('chưa chấm');
});

test('chọn chương 4: cả bốn khối chỉ còn dữ liệu chương 4, không gọi lại api', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  // Đếm số lần trang gọi api.list sau khi đã tải xong: đổi bộ lọc thì phải tính lại từ dữ liệu đã có.
  await page.evaluate(async () => {
    const mod = await import(new URL('js/api.js', document.querySelector('.logo').href).href);
    window.apiCalls = 0;
    mod.api.list = () => {
      window.apiCalls += 1;
      return Promise.resolve([]);
    };
  });

  await page.locator('#filter-chapter').selectOption('4');
  expect(await barLabels(page, 'chart-average')).toEqual(['Nhận thức bảo mật']);
  await expect(barValue(page, 'chart-signals', 'Nội dung thúc giục')).toHaveText('6 lần');
  await expect(hardestRows(page)).toHaveCount(4);
  await expect(page.locator('#hard-list > .table-wrap > table tbody tr td.num').first()).toHaveText('2/4');
  await expect(page.locator('#score-grid tbody tr')).toHaveCount(5);
  await expect(cell(page, 'Phạm Bảo Châu', 'Xác thực')).toHaveCount(0);
  await expect(page.locator('#report-count')).toHaveText('4');

  expect(await page.evaluate(() => window.apiCalls), 'Đổi bộ lọc không được gọi lại api').toBe(0);
});

test('bộ lọc không có bài nào: nói rõ đang lọc gì và cho xóa bộ lọc', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  // Hủy hết bài của chương 1 rồi chọn chương 1: bộ lọc không còn bài nào.
  await change(page, (store) => {
    for (const row of store.submissions) if (row.chapterId === 1) row.status = 'cancelled';
  });
  await page.reload();
  await settle(page);
  await page.locator('#filter-chapter').selectOption('1');

  const empty = page.locator('#page-state .state-empty');
  await expect(empty).toBeVisible();
  await expect(empty).toContainText('Chương Mật mã');
  await expect(page.locator('#analysis')).toBeVisible();
  await expect(page.locator('#filter-chapter')).toBeVisible();
  await expect(page.locator('.analysis-charts')).toBeHidden();

  await empty.getByRole('button', { name: 'Xóa bộ lọc' }).click();
  await expect(page.locator('#analysis')).toBeVisible();
  await expect(page.locator('#filter-chapter')).toHaveValue('');
  await expect(hardestRows(page)).not.toHaveCount(0);
});

test('lớp chưa có bài: vẫn chọn được lớp khác mà không cần tải lại', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await change(page, (store) => {
    const student = store.users.find((user) => user.role === 'student' && user.status === 'active');
    store.users.push({ ...student, id: 999, email: 'new@student.example', name: 'Sinh viên lớp mới', className: 'ATTT-02' });
  });
  await page.locator('#filter-class').selectOption('ATTT-02');
  await expect(page.locator('#page-state .state-empty')).toBeVisible();
  await expect(page.locator('#filter-class')).toBeVisible();
  await page.getByRole('button', { name: 'Xóa bộ lọc' }).click();
  await expect(page.locator('#filter-class')).toHaveValue('ATTT-01');
  await expect(page.locator('#report-count')).toHaveText('8');
  await expect(page.locator('#page-state .state-empty')).toHaveCount(0);
});

test('đổi thời gian: 3 ngày tính từ bài nộp mới nhất', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await page.locator('#filter-time').selectOption('3');
  // Bài mới nhất là 23/12 07:15, ba ngày trước là 20/12 07:15: còn bài 2, 4, 6 và 8.
  await expect(page.locator('#report-count')).toHaveText('4');
  await expect(page.locator('#chart-signals .bar-row[data-label="Tiêu đề thư"] .bar-value')).toHaveText('0 lần');
  await page.locator('#filter-time').selectOption('');
  await expect(page.locator('#report-count')).toHaveText('8');
});

for (const state of ['loading', 'error']) {
  test(`?state=${state} hiện đúng khung trạng thái`, async ({ open }) => {
    const page = await open(`${PAGE}?state=${state}`, 'teacher');
    await expect(page.locator(`main .state-${state}`).first()).toBeVisible();
    await expect(page.locator('#analysis')).toBeHidden();
    if (state === 'error') {
      await expect(page.getByRole('button', { name: 'Thử lại' })).toBeVisible();
    }
    await checkPage(page, [1440, 360]);
  });
}

test('không tràn ngang ở mọi bề ngang, đủ một h1', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await settle(page);
  await checkPage(page);
});
