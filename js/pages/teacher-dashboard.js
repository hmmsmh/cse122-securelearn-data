/* Lớp của bạn · pages/teacher/teacher-dashboard.html
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-14).

   Bốn phần, mỗi phần một hàm:
   1. Tải sáu danh sách bằng một Promise.all.
   2. Ô chọn lớp: danh sách lớp lấy từ cột className của sinh viên, nên thêm lớp vào db là ô chọn tự có.
   3. Bốn ô .stat, danh sách chờ chấm, biểu đồ chương, bảng sinh viên cần hỗ trợ.
   4. Nhắc sinh viên: tạo thông báo cho đúng người, xong thì khóa nút.

   Mọi con số đều tính từ dữ liệu của lớp đang chọn, không chép sẵn. */
import { api } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { renderBars } from '../modules/charts.js';
import { escapeHtml, formatNumber, icon, renderState, toast } from '../modules/ui.js';

const user = currentUser();
const pageState = document.querySelector('#page-state');
const dashboard = document.querySelector('#dashboard');
const classFilter = document.querySelector('#class-filter');
const statsBox = document.querySelector('#stats');
const pendingBox = document.querySelector('#pending-list');
const gradeFirst = document.querySelector('#grade-first');
const chapterNote = document.querySelector('#chapter-note');
const chapterChart = document.querySelector('#chapter-chart');
const helpBox = document.querySelector('#help-list');

/** Yêu cầu của đề: chỉ cần THUỘC lớp đang chọn, không cần đúng giảng viên phụ trách. */
const AWARENESS_PAGE = 'pages/student/student-security-awareness.html';
/** Lớp đang chọn, để vẽ lại khi đổi lớp mà không tải lại cả kho dữ liệu. */
let data = null; // { students, submissions, chapters, scenarios, questions }
let selectedClass = '';
const reminded = new Set(); // những em đã được nhắc trong lần xem trang này

/* ---------- 1. Tải ---------- */

async function load() {
  renderState(pageState, 'loading');
  dashboard.hidden = true;
  try {
    // Năm danh sách độc lập nên gọi cùng lúc, không chờ nhau.
    const [students, submissions, chapters, scenarios, questions] = await Promise.all([
       api.list('users', { where: { role: 'student' }, sort: 'id' }),
      api.list('submissions', { sort: '-submittedAt' }),
      api.list('chapters', { sort: 'order' }),
      api.list('attackScenarios', {}),
      api.list('awarenessQuestions', {}),
    ]);
    data = { students, submissions, chapters, scenarios, questions };
  } catch (error) {
    dashboard.hidden = true;
    renderState(pageState, 'error', { text: error.message, onRetry: load });
    return;
  }

  const classes = classNames();
  if (!classes.length) {
    renderState(pageState, 'empty', {
      title: 'Chưa có sinh viên nào',
      text: 'Khi sinh viên đăng ký vào lớp, số liệu của lớp hiện ở đây.',
    });
    return;
  }
  pageState.innerHTML = '';
  dashboard.hidden = false;
  selectedClass = classes.includes(selectedClass) ? selectedClass : busiestClass(classes);
  fillClassFilter(classes);
  render();
}

/* ---------- 2. Ô chọn lớp ---------- */

/** Tên các lớp đang có sinh viên, bỏ lớp rỗng, xếp theo chữ cái để lần mở sau vẫn đúng chỗ. */
function classNames() {
  return [...new Set(data.students.map((row) => row.className).filter(Boolean))].sort();
}

/** Lớp nhiều sinh viên đang học nhất là lớp mở sẵn khi vào trang. */
function busiestClass(classes) {
  const count = (name) => inClass(name).filter((row) => row.status === 'active').length;
  return classes.reduce((best, name) => (count(name) > count(best) ? name : best), classes[0]);
}

function fillClassFilter(classes) {
  classFilter.innerHTML = classes.map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join('');
  classFilter.value = selectedClass;
}

/** Sinh viên của một lớp. Gọi trước khi có dữ liệu thì trả về mảng rỗng. */
const inClass = (name) => (data?.students ?? []).filter((row) => row.className === name);

/* ---------- 3. Tính số liệu ---------- */

const classStudents = () => inClass(selectedClass);
const activeStudents = () => classStudents().filter((row) => row.status === 'active');
const activeIds = () => new Set(activeStudents().map((row) => row.id));

/** Bài nộp của sinh viên đang học trong lớp. Bài đã hủy không bao giờ tính là đã nộp. */
const classSubmissions = () => {
  const ids = activeIds();
  return data.submissions.filter((row) => ids.has(row.studentId) && row.status !== 'cancelled');
};

/** Chỉ bài đã chấm (Đạt hoặc Chưa đạt) mới có điểm thật để tính trung bình. */
const graded = () => classSubmissions().filter((row) => !['pending', 'cancelled'].includes(row.status) && row.score != null);

/** Trung bình cộng, làm tròn một chữ số. Lớp chưa chấm bài nào thì trả về null, không chia cho 0. */
function averageScore() {
  const rows = graded();
  if (!rows.length) return null;
  const total = rows.reduce((sum, row) => sum + row.score, 0);
  return Math.round((total / rows.length) * 10) / 10;
}

const openScenarios = () => data.scenarios.filter((row) => row.status === 'published');

/** Chương đang dạy: bài đã lưu trữ không còn tính vào mức hoàn thành. */
const liveChapters = () => data.chapters.filter((row) => row.status !== 'archived');

/** Số sinh viên khác nhau đã nộp bài của một chương. Một em nộp hai lần vẫn tính một. */
const submittedCount = (chapterId) => new Set(classSubmissions().filter((row) => row.chapterId === chapterId).map((row) => row.studentId)).size;

/* ---------- 4. Bốn ô số liệu ---------- */

function statCard({ label, value, note, href }) {
  const inner = `
    <span class="stat-label">${escapeHtml(label)}</span>
    <span class="stat-value">${escapeHtml(value)}</span>
    <span class="stat-note">${escapeHtml(note)}</span>`;
  // Ô có trang chi tiết thì là liên kết; ô không có thì để nguyên khối chữ.
  return href ? `<a class="stat card" href="${href}">${inner}</a>` : `<div class="stat card">${inner}</div>`;
}

function renderStats() {
  const avg = averageScore();
  const pendingAccounts = classStudents().filter((row) => row.status === 'pending').length;
  const drafts = data.scenarios.filter((row) => row.status === 'draft').length;
  statsBox.innerHTML = [
    statCard({ label: 'Bài chờ chấm', value: formatNumber(pendingCount()), note: 'Mở trang chấm', href: 'teacher-grading.html' }),
    statCard({ label: 'Sinh viên đang học', value: formatNumber(activeStudents().length), note: `${formatNumber(pendingAccounts)} tài khoản chờ duyệt` }),
    statCard({ label: 'Điểm trung bình', value: avg == null ? '–' : formatNumber(avg), note: `trên ${formatNumber(graded().length)} bài đã chấm`, href: 'teacher-class-analysis.html' }),
    statCard({ label: 'Mô phỏng đang mở', value: formatNumber(openScenarios().length), note: `${formatNumber(drafts)} bản nháp` }),
  ].join('');
}

/* ---------- 5. Chờ bạn chấm ---------- */

const pendingSubmissions = () => classSubmissions().filter((row) => row.status === 'pending');
const pendingCount = () => pendingSubmissions().length;

const studentOf = (submission) => data.students.find((row) => row.id === submission.studentId);
const chapterOf = (submission) => data.chapters.find((row) => row.id === submission.chapterId);

/** "21:05, 22/12" — giờ nộp đúng như mockup, không cần năm. */
function timeText(iso) {
  if (!iso) return '–';
  const date = new Date(iso);
  const time = new Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit' }).format(date);
  const parts = new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit' }).formatToParts(date);
  const day = `${parts.find((part) => part.type === 'day').value}/${parts.find((part) => part.type === 'month').value}`;
  return `${time}, ${day}`;
}

function pendingItem(submission) {
  const student = studentOf(submission);
  const chapter = chapterOf(submission);
  const title = chapter ? `Chương ${chapter.order}: ${chapter.title}` : (submission.title ?? 'Bài nhận thức');
  return `
    <li>
      ${'' /* icon đứng đầu dòng như các danh sách khác */}
      <span class="pending-icon">${icon('clipboard-list')}</span>
      <div class="pending-text">
        <strong>${escapeHtml(student?.name ?? 'Sinh viên')}</strong>
        <span class="small muted">${escapeHtml(title)}, nộp lúc ${escapeHtml(timeText(submission.submittedAt))}</span>
      </div>
      <div class="pending-actions">
        <span class="pending-score">Tự động ${escapeHtml(formatNumber(submission.autoScore))}</span>
        <a class="btn btn-sm" href="teacher-grading.html?submission=${submission.id}" aria-label="Chấm bài của ${escapeHtml(student?.name ?? 'sinh viên')}">Chấm</a>
      </div>
    </li>`;
}

function renderPending() {
  // Bài mới nộp nhất đứng đầu: đó cũng là "bài đầu tiên" nút chính mở ra.
  const rows = [...pendingSubmissions()].sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  gradeFirst.href = rows.length ? `teacher-grading.html?submission=${rows[0].id}` : 'teacher-grading.html';
  gradeFirst.hidden = rows.length === 0;
  if (!rows.length) {
    renderState(pendingBox, 'empty', { title: 'Không còn bài nào chờ chấm', text: 'Bài mới nộp sẽ hiện ở đây.' });
    return;
  }
  pendingBox.innerHTML = `<ul class="list">${rows.slice(0, 5).map(pendingItem).join('')}</ul>`;
}

/* ---------- 6. Đã nộp theo chương ---------- */

function renderChapters() {
  const total = activeStudents().length;
  chapterNote.textContent = `Trong ${formatNumber(total)} sinh viên đang học`;
  const rows = liveChapters().map((chapter) => ({
    label: chapter.title,
    value: submittedCount(chapter.id),
    total,
    tone: 'defense',
  }));
  if (!rows.length) {
    renderState(chapterChart, 'empty', { title: 'Chưa có chương nào đang dạy' });
    return;
  }
  renderBars(chapterChart, rows, { caption: 'Số bài đã nộp trên số sinh viên đang học' });
}

/* ---------- 7. Sinh viên cần hỗ trợ ---------- */

const firstSentence = (text) => String(text ?? '').split(/(?<=[.!?])\s/)[0].replace(/[.!?]$/, '');
const lowerFirst = (text) => text.charAt(0).toLowerCase() + text.slice(1);

/**
 * Vì sao một em cần hỗ trợ, hoặc null nếu không cần.
 * Xét bài đã chấm gần nhất: còn Chưa đạt là phải học lại. Em đã hủy bài mà không nộp lại
 * thì cũng cần nhắc. Bài đang chờ chấm thì chưa kết luận gì.
 */
function needsHelp(student) {
  const mine = data.submissions.filter((row) => row.studentId === student.id);
  if (!mine.length) return { reason: 'Chưa nộp bài nào', chapter: null, score: null, action: 'remind-submit' };

  const latestGraded = mine.find((row) => ['passed', 'failed'].includes(row.status));
  if (latestGraded?.status === 'failed') {
    const chapter = chapterOf(latestGraded);
    const why = firstSentence(latestGraded.feedback);
    return {
      reason: `Chưa đạt chương ${chapter?.order ?? '?'}${why ? `, ${lowerFirst(why)}` : ''}`,
      chapter,
      score: latestGraded,
      action: 'remind-study',
    };
  }

  // Bài ở chương khác không thay thế được bài đã hủy của chương này.
  const cancelled = mine.find((row, index) =>
    row.status === 'cancelled' && !mine.slice(0, index).some((newer) =>
      newer.chapterId === row.chapterId && newer.status !== 'cancelled'));
  if (cancelled) {
    const chapter = chapterOf(cancelled);
    return { reason: `Đã hủy bài chương ${chapter?.order ?? '?'}, chưa nộp lại`, chapter, score: null, action: 'remind-submit' };
  }
  return null;
}

/** "3 điểm, 18/12" — bài gần nhất đã có điểm. */
function latestText(info) {
  if (!info.score) return 'Chưa có điểm';
  return `${formatNumber(info.score.score)} điểm, ${timeText(info.score.submittedAt).split(', ')[1]}`;
}

function remindKey(student, info) {
  return `${student.id}:${info.chapter?.id ?? 0}:${info.action}`;
}

function helpRow(student) {
  const info = needsHelp(student);
  const key = remindKey(student, info);
  const done = reminded.has(key);
  const label = info.action === 'remind-study' ? 'Nhắc học lại' : 'Nhắc nộp bài';
  return `
    <tr data-student="${student.id}">
      <th scope="row" data-label="Sinh viên"><strong>${escapeHtml(student.name)}</strong></th>
      <td data-label="Vì sao">${escapeHtml(info.reason)}</td>
      <td data-label="Bài gần nhất">${escapeHtml(latestText(info))}</td>
      <td data-label="Việc nên làm">
        <button class="btn btn-sm" type="button" data-remind="${student.id}" data-key="${escapeHtml(key)}" ${done ? 'disabled' : ''}>${done ? 'Đã nhắc' : label}</button>
      </td>
    </tr>`;
}

function helpRows() {
  // Giữ thứ tự danh sách lớp (id tăng dần) để bảng không nhảy chỗ giữa hai lần tải.
  return classStudents().filter((row) => row.status === 'active' && needsHelp(row));
}

function renderHelp() {
  const rows = helpRows();
  if (!rows.length) {
    renderState(helpBox, 'empty', { title: 'Không em nào cần hỗ trợ', text: 'Khi có bài chưa đạt hay bài bị hủy, tên sinh viên hiện ở đây.' });
    return;
  }
  helpBox.innerHTML = `
    <div class="table-wrap">
      <table class="table" id="help-table">
        <thead>
          <tr>
            <th scope="col">Sinh viên</th>
            <th scope="col">Vì sao</th>
            <th scope="col">Bài gần nhất</th>
            <th scope="col">Việc nên làm</th>
          </tr>
        </thead>
        <tbody>${rows.map(helpRow).join('')}</tbody>
      </table>
    </div>`;
}

/* ---------- 8. Nhắc một sinh viên ---------- */

function reminderText(student, info) {
  const chapter = info.chapter;
  if (info.action === 'remind-study') {
    return {
      title: `Giảng viên nhắc bạn học lại chương ${chapter?.order ?? ''}`.trim(),
      body: `Bài nhận thức chương ${chapter?.order ?? ''} của bạn chưa đạt. Đọc lại bài giảng rồi làm lại nhé.`.trim(),
    };
  }
  return {
    title: chapter ? `Giảng viên nhắc bạn nộp bài chương ${chapter.order}` : 'Giảng viên nhắc bạn nộp bài nhận thức',
    body: 'Bạn chưa nộp lại bài nhận thức. Vào trang bài tập, chọn đúng chương rồi nộp nhé.',
  };
}

async function remind(button) {
  const student = data.students.find((row) => row.id === Number(button.dataset.remind));
  if (!student) return;
  const info = needsHelp(student);
  if (!info) return;
  button.disabled = true; // chờ ghi xong: bấm hai lần cũng chỉ gửi một thông báo
  try {
    await api.create('notifications', {
      userId: student.id,
      ...reminderText(student, info),
      link: AWARENESS_PAGE,
      read: false,
    });
    reminded.add(button.dataset.key);
    button.textContent = 'Đã nhắc';
    toast(`Đã nhắc ${student.name}.`);
  } catch (error) {
    button.disabled = false;
    toast(error.message, 'attack');
  }
}

/* ---------- 9. Vẽ tất cả, bắt sự kiện ---------- */

function render() {
  renderStats();
  renderPending();
  renderChapters();
  renderHelp();
}

classFilter.addEventListener('change', () => {
  selectedClass = classFilter.value;
  render();
});

helpBox.addEventListener('click', (event) => {
  const button = event.target.closest('[data-remind]');
  if (button) remind(button);
});

if (user) load(); // chưa đăng nhập thì js/main.js đang chuyển sang trang đăng nhập
