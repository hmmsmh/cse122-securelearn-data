/* Bài tập và bài giảng · pages/teacher/teacher-exercise-build.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-11). */
import { api } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { CHOICES } from '../modules/awareness.js';
import { badge, confirmBox, escapeHtml, icon, renderState, toast } from '../modules/ui.js';

const $ = (selector) => document.querySelector(selector);
const user = currentUser();

const CHANNELS = { email: 'Email', message: 'Tin nhắn', qr: 'Mã QR', app: 'Ứng dụng', web: 'Trang web', phone: 'Cuộc gọi', usb: 'USB' };

let chapters = []; // mọi chương, cả chương đã lưu trữ
let questions = []; // các câu hỏi đang hiện trong bảng

/** Các <option> của một ô chọn. Mỗi phần tử là [giá trị, chữ hiện ra]. */
const optionsHtml = (items, selected) =>
  items.map(([value, label]) => `<option value="${escapeHtml(value)}"${value === selected ? ' selected' : ''}>${escapeHtml(label)}</option>`).join('');

const chapterName = (chapter) => `${chapter.order}. ${chapter.title}`;

/* ---------- 1. Đổi trạng thái, dùng chung cho câu hỏi và bài giảng ---------- */

/* Nút thứ hai trên mỗi dòng tùy trạng thái đang có: [chữ trên nút, trạng thái mới].
   Khôi phục thì về bản nháp chứ không mở thẳng, để giảng viên xem lại trước khi lớp thấy. */
const NEXT_STATUS = {
  published: ['Vô hiệu hóa', 'disabled'],
  draft: ['Mở', 'published'],
  disabled: ['Khôi phục', 'draft'],
};
const STATUS_TOAST = {
  published: 'Đã mở. Sinh viên thấy ngay.',
  draft: 'Đã khôi phục thành bản nháp. Xem lại rồi bấm “Mở”.',
  disabled: 'Đã vô hiệu hóa.',
};

/** Trả về true nếu đã đổi xong. */
async function changeStatus(entity, item, status, confirmText) {
  if (confirmText && !(await confirmBox({ ...confirmText, danger: true }))) return false;
  try {
    await api.setStatus(entity, item.id, status);
    toast(STATUS_TOAST[status]);
    return true;
  } catch (error) {
    toast(error.message, 'attack');
    return false;
  }
}

/* ---------- 2. Danh sách câu hỏi ---------- */

/** Những gì đang chọn trên thanh lọc. Ô nào để trống thì api.list() tự bỏ qua. */
const readFilters = () => ({
  search: $('#search').value.trim(),
  chapterId: $('#filter-chapter').value,
  answer: $('#filter-answer').value,
  status: $('#filter-status').value,
});

function answerBadge(answer) {
  const { tone, icon: iconName } = CHOICES.find((choice) => choice.value === answer);
  return `<span class="badge tone-${tone}">${icon(iconName)}${answer}</span>`;
}

function questionRow({ id, scenario, channel, answer, level, status }) {
  const name = escapeHtml(scenario);
  const [nextLabel] = NEXT_STATUS[status];
  return `
    <tr>
      <th scope="row" data-label="Tình huống">${name}</th>
      <td data-label="Kênh" class="nowrap">${CHANNELS[channel]}</td>
      <td data-label="Đáp án">${answerBadge(answer)}</td>
      <td data-label="Mức độ" class="nowrap">${escapeHtml(level)}</td>
      <td data-label="Trạng thái">${badge(status)}</td>
      <td data-label="Thao tác">
        <div class="actions">
          <button class="btn btn-sm" type="button" data-action="status" data-id="${id}" aria-label="${nextLabel}: ${name}">${nextLabel}</button>
        </div>
      </td>
    </tr>`;
}

function renderQuestions() {
  const chapter = chapters.find((item) => item.id === Number(readFilters().chapterId));
  $('#question-count').textContent = questions.length ? `${questions.length} câu hỏi${chapter ? ` trong chương ${chapter.order}` : ''}` : '';
  if (!questions.length) {
    renderNoQuestion();
    return;
  }
  $('#question-list').innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th scope="col">Tình huống</th><th scope="col">Kênh</th><th scope="col">Đáp án</th><th scope="col">Mức độ</th><th scope="col">Trạng thái</th><th scope="col">Thao tác</th></tr></thead>
        <tbody>${questions.map(questionRow).join('')}</tbody>
      </table>
    </div>`;
}

function renderNoQuestion() {
  const box = $('#question-list');
  const isFiltering = Object.values(readFilters()).some(Boolean);
  if (!isFiltering) {
    renderState(box, 'empty', { title: 'Chưa có câu hỏi nào', text: 'Bấm “Thêm câu hỏi” để soạn câu đầu tiên.' });
    return;
  }
  renderState(box, 'empty', { title: 'Không có câu hỏi nào khớp', text: 'Thử từ khóa ngắn hơn hoặc bỏ bớt bộ lọc.' });
  box.firstElementChild.insertAdjacentHTML('beforeend', '<button class="btn" type="button" data-action="clear-filters">Xóa bộ lọc</button>');
}

async function loadQuestions() {
  const filters = readFilters();
  const { search, ...where } = filters;
  if (!questions.length) renderState($('#question-list'), 'loading');
  try {
    const rows = await api.list('awarenessQuestions', { where, search, searchIn: ['scenario'], sort: 'id' });
    if (JSON.stringify(filters) !== JSON.stringify(readFilters())) return; // đã đổi bộ lọc trong lúc chờ, kết quả này cũ rồi
    questions = rows;
    renderQuestions();
  } catch (error) {
    renderState($('#question-list'), 'error', { text: error.message, onRetry: loadQuestions });
  }
}

/** Đặt lại thanh lọc. Truyền mã chương thì chỉ còn lọc theo chương đó. */
function resetFilters(chapterId = '') {
  document.querySelectorAll('#filters .input').forEach((input) => { input.value = ''; });
  $('#filter-chapter').value = chapterId;
}

let searchTimer;
$('#search').addEventListener('input', () => {
  clearTimeout(searchTimer); // còn đang gõ thì bỏ lần hẹn cũ, dừng tay 250ms mới lọc
  searchTimer = setTimeout(loadQuestions, 250);
});
$('#filters').addEventListener('change', (event) => {
  if (event.target.matches('select')) loadQuestions();
});

/** Bảng vẽ lại thì nút vừa bấm bị thay bằng nút mới. Đưa con trỏ về nút cùng việc ở đúng dòng. */
const focusQuestion = (id, action) => $(`#question-list [data-id="${id}"][data-action="${action}"]`)?.focus();

async function changeQuestionStatus(question) {
  const [label, status] = NEXT_STATUS[question.status];
  const confirmText = status === 'disabled' && {
    title: 'Vô hiệu hóa câu hỏi này?',
    text: 'Sinh viên sẽ không thấy câu này trong bài mới. Bài đã nộp vẫn giữ nguyên câu trả lời và điểm.',
    confirmLabel: label,
  };
  if (!(await changeStatus('awarenessQuestions', question, status, confirmText))) return;
  await loadQuestions();
  focusQuestion(question.id, 'status');
}

$('#question-list').addEventListener('click', (event) => {
  const { action, id } = event.target.closest('[data-action]')?.dataset ?? {};
  const question = questions.find((item) => item.id === Number(id));
  if (action === 'status') changeQuestionStatus(question);
  if (action === 'clear-filters') {
    resetFilters();
    loadQuestions();
    $('#search').focus();
  }
});

/* ---------- Mở trang ---------- */
async function load() {
  renderState($('#question-list'), 'loading');
  try {
    chapters = await api.list('chapters', { sort: 'order' });
  } catch (error) {
    renderState($('#question-list'), 'error', { text: error.message, onRetry: load });
    return;
  }
  const openChapters = chapters.filter((chapter) => chapter.status !== 'archived');
  $('#filter-chapter').innerHTML = optionsHtml([['', 'Tất cả'], ...openChapters.map((chapter) => [chapter.id, chapterName(chapter)])]);
  $('#filter-answer').innerHTML = optionsHtml([['', 'Tất cả'], ...CHOICES.map(({ value }) => [value, value])]);
  await loadQuestions();
}

if (user) load(); // chưa đăng nhập thì js/main.js đang chuyển sang trang đăng nhập
