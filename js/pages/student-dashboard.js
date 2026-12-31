/* Bảng điều khiển sinh viên · student-dashboard.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-10).

   Mọi khối trên trang vẽ từ một biến `data`, nạp một lần trong load().
   Lọc hay đánh dấu đã học chỉ đổi `data` rồi vẽ lại, không tải lại trang. */
import { api } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { requireOpenCourse } from '../modules/course-access.js';
import { renderLesson } from '../modules/lesson-view.js';
import { badge, escapeHtml, formatDate, formatNumber, icon, renderState, toast } from '../modules/ui.js';

const $ = (selector) => document.querySelector(selector);
const user = currentUser();
let data = null; // { chapters, lessons, scenarios, labs, submissions, progress }

/* ---------- 1. Đếm tiến độ ---------- */

/** Các mã đã hoàn thành của một loại. Set tự bỏ trùng: chạy một mô phỏng ba lần vẫn chỉ tính một. */
const doneIds = (kind) => new Set(data.progress.filter((row) => row.kind === kind).map((row) => row.refId));

/** Chỉ đếm những mục đang mở, nên bài đã lưu trữ không làm tiến độ vượt 100%. */
function countDone(items, kind) {
  const done = doneIds(kind);
  return items.filter((item) => done.has(item.id)).length;
}

/** Số chương đã có ít nhất một bài nhận thức Đạt. */
const countPassedChapters = () =>
  data.chapters.filter((chapter) => data.submissions.some((row) => row.chapterId === chapter.id && row.status === 'passed')).length;

function progressRow([label, done, total]) {
  const isFull = total > 0 && done === total;
  const percent = total ? Math.round((done / total) * 100) : 0;
  return `
    <div>
      <div class="progress-label"><span>${label}</span>${isFull ? badge('completed') : ''}<strong>${done}/${total}</strong></div>
      <div class="progress${isFull ? ' is-defense' : ''}" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}">
        <span style="--value: ${percent}%"></span>
      </div>
    </div>`;
}

/** Bốn loại việc của học phần, mỗi loại là [tên, số đã xong, tổng số]. */
function progressParts() {
  const { chapters, lessons, scenarios, labs } = data;
  return [
    ['Bài giảng', countDone(lessons, 'lesson'), lessons.length],
    ['Mô phỏng tấn công', countDone(scenarios, 'attackSim'), scenarios.length],
    ['Bài nhận thức đạt', countPassedChapters(), chapters.length],
    ['Phòng thí nghiệm', countDone(labs, 'cryptoLab'), labs.length],
  ];
}

/** Phần trăm chung: gộp cả bốn loại, mỗi bài tính là một việc như nhau. */
function totalPercent() {
  let allDone = 0;
  let all = 0;
  for (const [, done, total] of progressParts()) {
    allDone += done;
    all += total;
  }
  return all ? Math.round((allDone / all) * 100) : 0;
}

function renderProgress() {
  $('#progress-list').innerHTML = progressParts().map(progressRow).join('');
}

/* ---------- 2. Việc nên làm tiếp ---------- */

/** Bài nộp mới nhất của một chương, bỏ qua bài đã hủy. load() đã xếp bài mới lên đầu. */
const latestSubmission = (chapter) => data.submissions.find((row) => row.chapterId === chapter.id && row.status !== 'cancelled');
const lowerFirst = (text) => text.charAt(0).toLowerCase() + text.slice(1);

/** Xét lần lượt theo mức ưu tiên, gặp việc nào chưa xong thì trả về việc đó. */
function nextStep() {
  const { chapters, lessons, scenarios } = data;

  const failed = chapters.find((chapter) => latestSubmission(chapter)?.status === 'failed');
  if (failed) {
    const lesson = lessons.find((item) => item.chapterId === failed.id);
    return {
      title: `Học lại chương ${failed.order}: ${failed.title}`,
      text: `Bài nộp gần nhất được ${formatNumber(latestSubmission(failed).score)} điểm, chưa đạt. Đọc lại bài giảng rồi nộp lại.`,
      action: ['rotate-ccw', 'Học lại', lesson ? `student-dashboard.html?lesson=${lesson.id}` : 'student-security-awareness.html'],
    };
  }

  const scenario = scenarios.find((item) => !doneIds('attackSim').has(item.id));
  if (scenario) {
    return {
      title: `Mô phỏng ${scenario.type}: ${lowerFirst(scenario.title)}`,
      text: `Bạn đã chạy ${countDone(scenarios, 'attackSim')} trong ${scenarios.length} mô phỏng. Bài này mất khoảng 5 phút.`,
      action: ['play', 'Chạy mô phỏng', `student-attack-sim.html?scenario=${scenario.id}`],
    };
  }

  const lesson = lessons.find((item) => !doneIds('lesson').has(item.id));
  if (lesson) {
    return {
      title: `Đọc bài: ${lowerFirst(lesson.title)}`,
      text: `Bạn đã học ${countDone(lessons, 'lesson')} trong ${lessons.length} bài giảng. Bài này mất ${lesson.minutes} phút.`,
      action: ['book-open', 'Đọc bài', `student-dashboard.html?lesson=${lesson.id}`],
    };
  }

  const chapter = chapters.find((item) => !latestSubmission(item));
  if (chapter) {
    return {
      title: `Làm bài nhận thức chương ${chapter.order}: ${chapter.title}`,
      text: 'Bạn chưa nộp bài của chương này. Chọn đúng chương ở góc trên bên phải của trang bài tập.',
      action: ['shield-alert', 'Làm bài', 'student-security-awareness.html'],
    };
  }

  return {
    title: 'Chúc mừng, bạn đã làm xong mọi phần',
    text: 'Ôn lại bằng thẻ ghi nhớ để nhớ lâu hơn.',
    action: ['layers', 'Ôn thẻ ghi nhớ', 'student-defense-guide.html?tab=flash'],
  };
}

function renderNextStep() {
  const box = $('#next-step');
  box.hidden = data.chapters.length === 0;
  const { title, text, action } = nextStep();
  const [iconName, label, href] = action;
  const percent = totalPercent();
  box.innerHTML = `
    <p class="eyebrow">Tiến độ học phần</p>
    <p class="stat-value">${percent}%</p>
    <div class="progress" role="progressbar" aria-label="Tiến độ học phần" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="--value: ${percent}%"></span></div>
    <p class="small muted">Việc nên làm tiếp</p>
    <h2 id="next-title">${escapeHtml(title)}</h2>
    <p>${escapeHtml(text)}</p>
    <a class="btn btn-primary" href="${href}">${icon(iconName)}${label}</a>`;
}

/* ---------- 3. Bài đã nộp ---------- */
const SUBMISSION_FILTERS = {
  all: { match: () => true, empty: 'Bạn chưa nộp bài nào' },
  pending: { match: (row) => row.status === 'pending', empty: 'Không có bài nào đang chờ chấm' },
  graded: { match: (row) => ['passed', 'failed'].includes(row.status), empty: 'Chưa có bài nào được chấm' },
};
let submissionFilter = 'all';

const chapterTitle = (submission) => data.chapters.find((chapter) => chapter.id === submission.chapterId)?.title ?? submission.title;

function submissionRow(row) {
  const title = escapeHtml(chapterTitle(row));
  const feedback = row.feedback
    ? `<button class="btn btn-sm" type="button" data-feedback="${row.id}" aria-label="Xem nhận xét bài ${title}">Xem</button>`
    : '<span class="muted">Chưa có</span>';
  return `
    <tr>
      <th scope="row" data-label="Bài nhận thức">${title}</th>
      <td data-label="Nộp lúc">${formatDate(row.submittedAt)}</td>
      <td data-label="Điểm" class="num">${formatNumber(row.score)}</td>
      <td data-label="Trạng thái">${badge(row.status)}</td>
      <td data-label="Nhận xét">${feedback}</td>
    </tr>`;
}

function renderSubmissions() {
  const box = $('#submission-list');
  const { match, empty } = SUBMISSION_FILTERS[submissionFilter];
  const rows = data.submissions.filter(match);
  if (!rows.length) {
    renderState(box, 'empty', { title: empty, text: 'Làm bài nhận thức để giảng viên chấm và nhận xét.' });
    box.firstElementChild.insertAdjacentHTML('beforeend', '<a class="btn" href="student-security-awareness.html">Làm bài nhận thức</a>');
    return;
  }
  box.innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th scope="col">Bài nhận thức</th><th scope="col">Nộp lúc</th><th scope="col" class="num">Điểm</th><th scope="col">Trạng thái</th><th scope="col">Nhận xét</th></tr></thead>
        <tbody>${rows.map(submissionRow).join('')}</tbody>
      </table>
    </div>`;
}

async function openFeedback(id) {
  const submission = data.submissions.find((row) => row.id === id);
  const teacher = await api.get('users', submission.gradedBy);
  const dialog = $('#feedback-dialog');
  dialog.innerHTML = `
    <form method="dialog">
      <h2 id="feedback-title">Nhận xét bài ${escapeHtml(chapterTitle(submission))}</h2>
      <p class="feedback-score"><span class="stat-value">${formatNumber(submission.score)}</span> điểm ${badge(submission.status)}</p>
      <p>${escapeHtml(submission.feedback)}</p>
      <p class="small muted">${escapeHtml(teacher?.name ?? 'Giảng viên')} chấm lúc ${formatDate(submission.gradedAt)}</p>
      <div class="dialog-actions"><button class="btn">Đóng</button></div>
    </form>`;
  dialog.showModal(); // tự giữ con trỏ trong hộp thoại, Esc để đóng, đóng xong trả con trỏ về nút Xem
}

/* ---------- 4. Danh sách bài giảng ---------- */
const LESSON_FILTERS = {
  all: { match: () => true, empty: 'Chưa có bài giảng nào' },
  todo: { match: (isDone) => !isDone, empty: 'Bạn đã học hết bài giảng' },
  done: { match: (isDone) => isDone, empty: 'Bạn chưa học bài nào' },
};
let lessonFilter = 'all';

function lessonItem(lesson, isDone) {
  const label = isDone ? 'Đọc lại' : 'Đọc';
  return `
    <li>
      <span class="lesson-icon${isDone ? ' is-done' : ''}">${icon(isDone ? 'circle-check' : 'book-open')}</span>
      <div class="grow">
        <strong>${escapeHtml(lesson.title)}</strong>
        <p class="small muted">${lesson.minutes} phút${isDone ? ', đã học' : ''}</p>
      </div>
      <button class="btn btn-sm" type="button" data-lesson="${lesson.id}" aria-label="${label}: ${escapeHtml(lesson.title)}">${label}</button>
    </li>`;
}

function renderLessons() {
  const done = doneIds('lesson');
  const { match, empty } = LESSON_FILTERS[lessonFilter];
  const groups = data.chapters.map((chapter) => {
    const shown = data.lessons.filter((lesson) => lesson.chapterId === chapter.id && match(done.has(lesson.id)));
    if (!shown.length) return '';
    return `
      <div>
        <h3>${chapter.order}. ${escapeHtml(chapter.title)}</h3>
        <ul class="list">${shown.map((lesson) => lessonItem(lesson, done.has(lesson.id))).join('')}</ul>
      </div>`;
  }).join('');
  if (groups) $('#lesson-list').innerHTML = groups;
  else renderState($('#lesson-list'), 'empty', { title: empty, text: 'Bấm “Tất cả” để xem đủ các bài.' });
}

/* ---------- 5. Đọc bài giảng ---------- */
const lessonDialog = $('#lesson-dialog');
const markButton = $('#mark-learned');
let currentLesson = null; // bài đang mở
let openedFrom = null; // mã bài của nút vừa bấm, để đóng xong đưa con trỏ về đúng nút đó

const followingLesson = () => data.lessons[data.lessons.indexOf(currentLesson) + 1];

function renderMarkButton() {
  const isDone = doneIds('lesson').has(currentLesson.id);
  markButton.innerHTML = `${icon('check')}${isDone ? 'Đã học' : 'Đánh dấu đã học'}`;
  markButton.disabled = isDone;
}

function showLesson(lesson) {
  currentLesson = lesson;
  const chapter = data.chapters.find((item) => item.id === lesson.chapterId);
  const siblings = data.lessons.filter((item) => item.chapterId === lesson.chapterId);
  $('#lesson-place').textContent = `Chương ${chapter.order}, bài ${siblings.indexOf(lesson) + 1} trong ${siblings.length}, ${lesson.minutes} phút`;
  $('#lesson-title').textContent = lesson.title;
  $('#lesson-error').textContent = '';
  renderLesson($('#lesson-body'), lesson);
  renderMarkButton();
  $('#next-lesson').hidden = !followingLesson();
  if (!lessonDialog.open) lessonDialog.showModal();
  lessonDialog.scrollTop = 0;
  $('#lesson-title').focus(); // trình đọc màn hình đọc ngay tên bài mới
}

async function markLearned() {
  markButton.disabled = true; // chờ ghi xong, bấm hai lần cũng chỉ tạo một bản ghi
  try {
    const row = await api.create('progress', {
      userId: user.id, kind: 'lesson', refId: currentLesson.id, status: 'completed', detail: {}, updatedAt: new Date().toISOString(),
    });
    data.progress.push(row);
    render();
  } catch (error) {
    $('#lesson-error').textContent = error.message; // toast bị hộp thoại che, nên báo lỗi ngay bên trong
  }
  renderMarkButton();
  if (markButton.disabled) $('#next-lesson').focus(); // nút vừa bị khóa thì mất con trỏ
}

/** ?lesson=3 mở thẳng bài giảng 3. */
function openLessonFromUrl() {
  const wanted = new URLSearchParams(location.search).get('lesson');
  if (!wanted) return;
  const lesson = data.lessons.find((item) => item.id === Number(wanted));
  if (!lesson) {
    toast('Bài giảng này không có hoặc đã đóng.', 'wait');
    return;
  }
  openedFrom = lesson.id;
  showLesson(lesson);
}

/* ---------- 6. Lấy dữ liệu ---------- */
function render() {
  renderNextStep();
  renderSubmissions();
  renderLessons();
  renderProgress();
}

async function load() {
  renderState($('#page-state'), 'loading');
  // Khóa đã đóng thì không tải, không vẽ bài giảng: chặn trước khi nội dung kịp hiện ra.
  if (!(await requireOpenCourse(1, { box: $('#page-state'), retry: load }))) return;
  const published = { status: 'published' };
  try {
    // Sáu danh sách không phụ thuộc nhau nên tải cùng lúc
    const [chapters, lessons, scenarios, labs, submissions, progress] = await Promise.all([
      api.list('chapters', { where: published, sort: 'order' }),
      api.list('lessons', { where: published, sort: 'order' }),
      api.list('attackScenarios', { where: published }),
      api.list('cryptoLabs', { where: published }),
      api.list('submissions', { where: { studentId: user.id }, sort: '-submittedAt' }),
      api.list('progress', { where: { userId: user.id } }),
    ]);
    // Xếp bài giảng theo chương rồi mới theo thứ tự trong chương
    const orderedLessons = chapters.flatMap((chapter) => lessons.filter((lesson) => lesson.chapterId === chapter.id));
    data = { chapters, lessons: orderedLessons, scenarios, labs, submissions, progress };
  } catch (error) {
    renderState($('#page-state'), 'error', { text: error.message, onRetry: load });
    return;
  }
  $('#page-state').innerHTML = '';
  $('#dashboard').hidden = false;
  render();
  openLessonFromUrl();
}

/* ---------- 7. Bắt sự kiện ---------- */

/** Nhóm chip lọc: bấm chip nào thì chip đó sáng lên, rồi gọi onChange với giá trị của nó. */
function setupChips(group, onChange) {
  group.addEventListener('click', (event) => {
    const chosen = event.target.closest('[data-filter]');
    if (!chosen) return;
    group.querySelectorAll('[data-filter]').forEach((chip) => chip.setAttribute('aria-pressed', String(chip === chosen)));
    onChange(chosen.dataset.filter);
  });
}

setupChips($('#submission-filter'), (value) => {
  submissionFilter = value;
  renderSubmissions();
});
setupChips($('#lesson-filter'), (value) => {
  lessonFilter = value;
  renderLessons();
});

$('#submission-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-feedback]');
  if (button) openFeedback(Number(button.dataset.feedback));
});

$('#lesson-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-lesson]');
  if (!button) return;
  openedFrom = Number(button.dataset.lesson);
  showLesson(data.lessons.find((lesson) => lesson.id === openedFrom));
});
$('#next-lesson').addEventListener('click', () => showLesson(followingLesson()));
$('#close-lesson').addEventListener('click', () => lessonDialog.close());
markButton.addEventListener('click', markLearned);
// Danh sách có thể đã vẽ lại nên trình duyệt không tự trả con trỏ được, phải tìm lại nút theo mã bài
lessonDialog.addEventListener('close', () => {
  const opener = $(`[data-lesson="${openedFrom}"]`) ?? $('#lesson-filter [aria-pressed="true"]');
  opener.focus();
});

if (user) load(); // chưa đăng nhập thì js/main.js đang chuyển sang trang đăng nhập
