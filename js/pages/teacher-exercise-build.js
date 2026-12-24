/* Bài tập và bài giảng · pages/teacher/teacher-exercise-build.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-11).

   Lúc soạn, form là nơi duy nhất giữ nội dung. Xem trước, hỏi khi đóng và lưu đều đọc lại từ form. */
import { api } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { CHOICES, renderMessage } from '../modules/awareness.js';
import { badge, confirmBox, escapeHtml, icon, renderState, toast } from '../modules/ui.js';
import { checkForm, maxLength, minLength, required, setFieldError } from '../modules/validate.js';

const $ = (selector) => document.querySelector(selector);
const user = currentUser();

const CHANNELS = { email: 'Email', message: 'Tin nhắn', qr: 'Mã QR', app: 'Ứng dụng', web: 'Trang web', phone: 'Cuộc gọi', usb: 'USB' };

let chapters = []; // mọi chương, cả chương đã lưu trữ
let questions = []; // các câu hỏi đang hiện trong bảng

/** Các <option> của một ô chọn. Mỗi phần tử là [giá trị, chữ hiện ra]. */
const optionsHtml = (items, selected) =>
  items.map(([value, label]) => `<option value="${escapeHtml(value)}"${value === selected ? ' selected' : ''}>${escapeHtml(label)}</option>`).join('');

const chapterName = (chapter) => `${chapter.order}. ${chapter.title}`;

/** Các chương để chọn lúc soạn. Chương đã lưu trữ chỉ hiện khi học liệu đang sửa nằm ở đó. */
function chapterOptions(currentId) {
  const choices = chapters.filter((chapter) => chapter.status !== 'archived' || chapter.id === currentId);
  return optionsHtml(choices.map((chapter) => [chapter.id, chapterName(chapter)]), currentId);
}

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

/* ---------- 2. Hộp thoại soạn: mở, đóng, lưu ---------- */
let openedText = ''; // nội dung lúc vừa mở hộp thoại. Khác lúc này nghĩa là còn thay đổi chưa lưu
let readOpenForm = null; // hàm đọc form của hộp thoại đang mở, mỗi lúc chỉ mở một hộp

function openEditor(dialog, readForm) {
  readOpenForm = readForm;
  openedText = JSON.stringify(readForm());
  dialog.querySelector('[role="alert"]').textContent = '';
  dialog.showModal();
}

const isChanged = () => JSON.stringify(readOpenForm()) !== openedText;

async function closeEditor(dialog) {
  const canClose = !isChanged() || (await confirmBox({
    title: 'Bỏ thay đổi chưa lưu?',
    text: 'Những gì vừa gõ trong hộp thoại này sẽ mất.',
    confirmLabel: 'Bỏ thay đổi',
    danger: true,
  }));
  if (canClose) dialog.close();
}

/** Lưu xong thì đóng hộp thoại và trả về bản ghi. Lỗi thì báo ngay trong hộp, giữ nguyên chữ đã gõ và trả về null. */
async function saveAndClose(dialog, save) {
  const button = dialog.querySelector('[type="submit"]');
  button.disabled = true; // khóa nút để bấm hai lần không lưu trùng
  try {
    const saved = await save();
    dialog.close();
    return saved;
  } catch (error) {
    dialog.querySelector('[role="alert"]').textContent = error.message;
    return null;
  } finally {
    button.disabled = false;
  }
}

document.querySelectorAll('.editor-dialog').forEach((dialog) => {
  dialog.querySelector('[data-close]').addEventListener('click', () => closeEditor(dialog));
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault(); // phím Esc cũng phải hỏi như nút Hủy
    closeEditor(dialog);
  });
});
window.addEventListener('beforeunload', (event) => {
  if (document.querySelector('.editor-dialog[open]') && isChanged()) event.preventDefault(); // tải lại trang thì trình duyệt hỏi
});

/* ---------- 3. Danh sách câu hỏi ---------- */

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
          <button class="btn btn-sm" type="button" data-action="edit" data-id="${id}" aria-label="Sửa: ${name}">Sửa</button>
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
  if (action === 'edit') openQuestion(question);
  if (action === 'status') changeQuestionStatus(question);
  if (action === 'clear-filters') {
    resetFilters();
    loadQuestions();
    $('#search').focus();
  }
});

/* ---------- 4. Soạn câu hỏi ---------- */
const LEVELS = ['Cơ bản', 'Trung bình'];
const SIGNAL_PLACES = { sender: 'Người gửi', subject: 'Tiêu đề', body: 'Nội dung', link: 'Liên kết' };
const NEW_QUESTION = {
  scenario: '', channel: 'email', level: 'Cơ bản', sender: '', senderAddress: '', subject: '', body: [],
  linkText: '', linkUrl: '', attachment: '', answer: '', explanation: '', signals: [], action: '',
};
/* Tên ô nhập trùng tên trường trong db.json, nên đổ dữ liệu vào form chỉ cần một vòng lặp */
const QUESTION_INPUTS = ['scenario', 'chapterId', 'channel', 'level', 'sender', 'senderAddress', 'subject', 'linkText', 'linkUrl', 'answer', 'explanation', 'action'];

const questionDialog = $('#question-dialog');
const questionForm = $('#question-form');
let editingQuestion = null; // câu đang sửa, null là đang thêm mới

questionForm.elements.channel.innerHTML = optionsHtml(Object.entries(CHANNELS));
questionForm.elements.level.innerHTML = optionsHtml(LEVELS.map((level) => [level, level]));

/* Luật riêng của câu hỏi. Mỗi luật nhận (giá trị, mọi giá trị) và trả về câu báo lỗi, giống các luật trong validate.js */
const requiredWith = (otherName, message) => (value, all) => (all[otherName].trim() && !value.trim() ? message : '');

/** Đọc tên miền bằng URL của trình duyệt chứ không tìm chữ trong chuỗi: http://a.example@b.com nhìn như a.example nhưng dẫn tới b.com. */
function isDemoUrl(value) {
  if (!value.trim()) return '';
  const { protocol, hostname } = URL.canParse(value) ? new URL(value) : {};
  const isSafe = ['http:', 'https:'].includes(protocol) && /\.(example|test)$/.test(hostname);
  return isSafe ? '' : 'Dùng tên miền .example hoặc .test, ví dụ http://nhan-qua.example/dang-nhap.';
}

const needsSignal = (_, { answer }) =>
  (['Nghi ngờ', 'Nguy hiểm'].includes(answer) && !readQuestion().signals.length ? 'Viết ít nhất 1 dấu hiệu để sinh viên biết nhìn vào đâu.' : '');

const QUESTION_RULES = {
  scenario: [minLength(10), maxLength(120)],
  chapterId: [required('Chọn chương.')],
  sender: [required('Nhập người gửi.')],
  senderAddress: [required('Nhập địa chỉ gửi. Không có thì ghi cách gửi, ví dụ “Cuộc gọi thoại”.')],
  body: [required('Nhập nội dung tình huống.')],
  linkText: [requiredWith('linkUrl', 'Nhập chữ sinh viên nhìn thấy trên liên kết.')],
  linkUrl: [requiredWith('linkText', 'Nhập địa chỉ thật của liên kết.'), isDemoUrl],
  answer: [required('Chọn một đáp án.')],
  signal: [needsSignal],
  explanation: [minLength(20)],
  action: [minLength(10)],
};

/** Các dòng dấu hiệu đúng như đang gõ, kể cả dòng còn trống. */
function readSignals() {
  const data = new FormData(questionForm);
  const places = data.getAll('at');
  return data.getAll('signal').map((text, i) => ({ at: places[i], text }));
}

/** Nội dung trong form, đúng dạng sẽ lưu. */
function readQuestion() {
  const values = Object.fromEntries(QUESTION_INPUTS.map((name) => [name, questionForm.elements[name].value.trim()]));
  return {
    ...values,
    chapterId: Number(values.chapterId),
    body: questionForm.elements.body.value.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean), // dòng trống tách đoạn
    signals: readSignals().map(({ at, text }) => ({ at, text: text.trim() })).filter(({ text }) => text),
  };
}

function signalRow({ at, text }, index) {
  const number = index + 1;
  return `
    <li class="signal">
      <span class="mono muted" aria-hidden="true">${number}</span>
      <select class="input" name="at" aria-label="Dấu hiệu ${number} nằm ở">${optionsHtml(Object.entries(SIGNAL_PLACES), at)}</select>
      <button class="btn btn-ghost btn-icon" type="button" data-index="${index}" aria-label="Xóa dấu hiệu ${number}">${icon('trash-2')}</button>
      <input class="input" type="text" name="signal" value="${escapeHtml(text)}" aria-label="Dấu hiệu ${number}" aria-describedby="signal-error">
    </li>`;
}

/** Luôn còn ít nhất một dòng để gõ. Dòng để trống thì lúc lưu bỏ qua. */
function renderSignals(signals) {
  const rows = signals.length ? signals : [{ at: 'sender', text: '' }];
  $('#signals').innerHTML = rows.map(signalRow).join('');
}

function renderQuestionPreview() {
  renderMessage($('#question-preview'), { ...editingQuestion, ...readQuestion() }, { reveal: true });
}

/** Mở hộp thoại để sửa một câu. Không truyền gì thì soạn câu mới. */
function openQuestion(question = null) {
  editingQuestion = question;
  const content = question ?? { ...NEW_QUESTION, chapterId: Number(readFilters().chapterId) || chapters[0]?.id };
  $('#question-heading').textContent = question ? 'Sửa câu hỏi' : 'Thêm câu hỏi';
  questionForm.reset();
  questionForm.elements.chapterId.innerHTML = chapterOptions(content.chapterId);
  QUESTION_INPUTS.forEach((name) => { questionForm.elements[name].value = content[name]; });
  questionForm.elements.body.value = content.body.join('\n\n');
  renderSignals(content.signals);
  Object.keys(QUESTION_RULES).forEach((name) => setFieldError(questionForm, name, '')); // lỗi còn sót của lần mở trước
  renderQuestionPreview();
  openEditor(questionDialog, readQuestion);
}

function saveQuestion() {
  const content = readQuestion();
  if (editingQuestion) return api.update('awarenessQuestions', editingQuestion.id, content);
  return api.create('awarenessQuestions', { ...NEW_QUESTION, ...content, status: 'draft', createdBy: user.id });
}

/* Sửa ô này thì lỗi ở ô kia cũng có thể hết: đổi đáp án sang An toàn thì không cần dấu hiệu nữa */
const RELATED_INPUT = { answer: 'signal', linkText: 'linkUrl', linkUrl: 'linkText' };

questionForm.addEventListener('input', (event) => {
  const { name } = event.target;
  setFieldError(questionForm, name, '');
  if (RELATED_INPUT[name]) setFieldError(questionForm, RELATED_INPUT[name], '');
  renderQuestionPreview();
});

questionForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!checkForm(questionForm, QUESTION_RULES).ok) return;
  const saved = await saveAndClose(questionDialog, saveQuestion);
  if (!saved) return;
  if (!editingQuestion) resetFilters(saved.chapterId); // câu mới chắc chắn hiện trong bảng, không bị bộ lọc đang chọn che mất
  toast(editingQuestion ? 'Đã lưu câu hỏi.' : 'Đã thêm vào bản nháp. Bấm “Mở” để sinh viên thấy.');
  await loadQuestions();
  focusQuestion(saved.id, 'edit');
});

$('#add-signal').addEventListener('click', () => {
  renderSignals([...readSignals(), { at: 'body', text: '' }]);
  $('#signals').lastElementChild.querySelector('input').focus();
});
$('#signals').addEventListener('click', (event) => {
  const button = event.target.closest('[data-index]');
  if (!button) return;
  const index = Number(button.dataset.index);
  renderSignals(readSignals().filter((_, i) => i !== index));
  renderQuestionPreview();
  const rows = $('#signals').children;
  rows[Math.min(index, rows.length - 1)].querySelector('input').focus();
});

$('#add-button').addEventListener('click', () => openQuestion());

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
  openLinkedQuestion();
}

/** ?question=9 mở thẳng câu 9. Trang Phân tích lớp dẫn tới đây. */
function openLinkedQuestion() {
  const id = Number(new URLSearchParams(location.search).get('question'));
  if (!id) return;
  const question = questions.find((item) => item.id === id);
  if (question) openQuestion(question);
  else toast('Không tìm thấy câu hỏi này.', 'attack');
}

if (user) load(); // chưa đăng nhập thì js/main.js đang chuyển sang trang đăng nhập
