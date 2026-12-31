/* Bài tập và bài giảng · pages/teacher/teacher-exercise-build.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-11).

   Hai tab, mỗi tab một danh sách và một hộp thoại soạn. Hai phần đầu tệp dùng chung cho cả hai.
   Lúc soạn, xem trước, hỏi khi đóng và lưu đều gọi cùng một hàm đọc form: readQuestion() hoặc readLesson(). */
import { api } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { CHANNELS, CHOICES, renderMessage } from '../modules/awareness.js';
import { renderLesson } from '../modules/lesson-view.js';
import { badge, confirmBox, escapeHtml, icon, renderState, toast } from '../modules/ui.js';
import { checkForm, inRange, maxLength, minLength, required, setFieldError } from '../modules/validate.js';

const $ = (selector) => document.querySelector(selector);
const user = currentUser();

let chapters = []; // mọi chương, cả chương đã lưu trữ
let questions = []; // các câu hỏi đang hiện trong bảng, đã qua bộ lọc
let lessons = []; // mọi bài giảng

/** Các <option> của một ô chọn. Mỗi phần tử là [giá trị, chữ hiện ra]. */
const optionsHtml = (items, selected) =>
  items.map(([value, label]) => `<option value="${escapeHtml(value)}"${value === selected ? ' selected' : ''}>${escapeHtml(label)}</option>`).join('');

const chapterName = (chapter) => `${chapter.order}. ${chapter.title}`;

/** Các chương để chọn lúc soạn. Chương đã lưu trữ chỉ hiện khi học liệu đang sửa nằm ở đó. */
function chapterOptions(currentId) {
  const choices = chapters.filter((chapter) => chapter.status !== 'archived' || chapter.id === currentId);
  return optionsHtml(choices.map((chapter) => [chapter.id, chapterName(chapter)]), currentId);
}

/* ---------- 1. Nút Sửa và nút đổi trạng thái ở cuối mỗi dòng ---------- */

/* Trạng thái đang có → [chữ trên nút, trạng thái mới].
   Khôi phục thì về bản nháp chứ không mở thẳng, để giảng viên xem lại trước khi lớp thấy. */
const NEXT_STATUS = {
  awarenessQuestions: { published: ['Vô hiệu hóa', 'disabled'], draft: ['Mở', 'published'], disabled: ['Khôi phục', 'draft'] },
  lessons: { published: ['Lưu trữ', 'archived'], draft: ['Mở', 'published'], archived: ['Khôi phục', 'draft'] },
};
const STATUS_TOAST = {
  published: 'Đã mở. Sinh viên thấy ngay.',
  draft: 'Đã khôi phục thành bản nháp. Xem lại rồi bấm “Mở”.',
  disabled: 'Đã vô hiệu hóa.',
  archived: 'Đã lưu trữ.',
};

/** `name` đã qua escapeHtml(). Đưa vào aria-label để trình đọc màn hình phân biệt các nút giống chữ nhau. */
function actionButtons(entity, { id, status }, name) {
  const [nextLabel] = NEXT_STATUS[entity][status];
  return `
    <div class="actions">
      <button class="btn btn-sm" type="button" data-action="edit" data-id="${id}" aria-label="Sửa: ${name}">Sửa</button>
      <button class="btn btn-sm" type="button" data-action="status" data-id="${id}" aria-label="${nextLabel}: ${name}">${nextLabel}</button>
    </div>`;
}

/** Đang mở mà thôi dùng thì hỏi trước, câu hỏi nằm trong `confirmText`. Trả về true nếu đã đổi xong. */
async function changeStatus(entity, item, confirmText) {
  const [label, status] = NEXT_STATUS[entity][item.status];
  if (item.status === 'published' && !(await confirmBox({ ...confirmText, confirmLabel: label, danger: true }))) return false;
  try {
    await api.setStatus(entity, item.id, status);
    toast(STATUS_TOAST[status]);
    return true;
  } catch (error) {
    toast(error.message, 'attack');
    return false;
  }
}

/** Danh sách vẽ lại thì nút vừa bấm bị thay bằng nút mới. Đưa con trỏ về nút cùng việc ở đúng dòng. */
const focusAction = (list, id, action) => $(`${list} [data-id="${id}"][data-action="${action}"]`)?.focus();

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
  channel: $('#filter-channel').value,
  status: $('#filter-status').value,
});

function answerBadge(answer) {
  const { tone, icon: iconName } = CHOICES.find((choice) => choice.value === answer);
  return `<span class="badge tone-${tone}">${icon(iconName)}${answer}</span>`;
}

function questionRow(question) {
  const name = escapeHtml(question.scenario);
  return `
    <tr>
      <th scope="row" data-label="Tình huống">${name}</th>
      <td data-label="Kênh" class="nowrap">${CHANNELS[question.channel]}</td>
      <td data-label="Đáp án">${answerBadge(question.answer)}</td>
      <td data-label="Mức độ" class="nowrap">${escapeHtml(question.level)}</td>
      <td data-label="Trạng thái">${badge(question.status)}</td>
      <td data-label="Thao tác">${actionButtons('awarenessQuestions', question, name)}</td>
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

async function changeQuestionStatus(question) {
  const isDone = await changeStatus('awarenessQuestions', question, {
    title: 'Vô hiệu hóa câu hỏi này?',
    text: 'Sinh viên sẽ không thấy câu này trong bài mới. Bài đã nộp vẫn giữ nguyên câu trả lời và điểm.',
  });
  if (!isDone) return;
  await loadQuestions();
  focusAction('#question-list', question.id, 'status');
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
  focusAction('#question-list', saved.id, 'edit');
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

/* ---------- 5. Danh sách bài giảng ---------- */
function lessonRow(lesson) {
  const name = escapeHtml(lesson.title);
  return `
    <tr>
      <th scope="row" data-label="Bài giảng">${name}</th>
      <td data-label="Thời lượng" class="nowrap">${lesson.minutes} phút</td>
      <td data-label="Nội dung" class="nowrap">${lesson.blocks.length} khối</td>
      <td data-label="Trạng thái">${badge(lesson.status)}</td>
      <td data-label="Thao tác">${actionButtons('lessons', lesson, name)}</td>
    </tr>`;
}

/** Mỗi chương là một <tbody>: dòng đầu ghi tên chương, bên dưới là các bài của chương đó. */
function chapterRows(chapter) {
  const items = lessons.filter((lesson) => lesson.chapterId === chapter.id);
  if (!items.length) return '';
  return `
    <tbody>
      <tr class="chapter-row"><th scope="rowgroup" colspan="5"><div>${escapeHtml(chapterName(chapter))}${chapter.status === 'archived' ? badge('archived') : ''}</div></th></tr>
      ${items.map(lessonRow).join('')}
    </tbody>`;
}

function renderLessons() {
  if (!lessons.length) {
    renderState($('#lesson-list'), 'empty', { title: 'Chưa có bài giảng nào', text: 'Bấm “Thêm bài giảng” để soạn bài đầu tiên.' });
    return;
  }
  $('#lesson-list').innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th scope="col">Bài giảng</th><th scope="col">Thời lượng</th><th scope="col">Nội dung</th><th scope="col">Trạng thái</th><th scope="col">Thao tác</th></tr></thead>
        ${chapters.map(chapterRows).join('')}
      </table>
    </div>`;
}

async function loadLessons() {
  if (!lessons.length) renderState($('#lesson-list'), 'loading');
  try {
    lessons = await api.list('lessons', { sort: 'order' });
    renderLessons();
  } catch (error) {
    renderState($('#lesson-list'), 'error', { text: error.message, onRetry: loadLessons });
  }
}

async function changeLessonStatus(lesson) {
  if (lesson.status === 'draft' && !lesson.blocks.length) {
    toast('Bài này chưa có nội dung. Bấm “Sửa” để viết khối đầu tiên.', 'wait');
    return;
  }
  const isDone = await changeStatus('lessons', lesson, {
    title: 'Lưu trữ bài giảng này?',
    text: 'Sinh viên sẽ không thấy bài này nữa. Tiến độ học đã ghi vẫn giữ nguyên.',
  });
  if (!isDone) return;
  await loadLessons();
  focusAction('#lesson-list', lesson.id, 'status');
}

$('#lesson-list').addEventListener('click', (event) => {
  const { action, id } = event.target.closest('[data-action]')?.dataset ?? {};
  const lesson = lessons.find((item) => item.id === Number(id));
  if (action === 'edit') openLesson(lesson);
  if (action === 'status') changeLessonStatus(lesson);
});

/* ---------- 6. Soạn bài giảng ---------- */
const toLines = (text) => text.split('\n').map((line) => line.trim()).filter(Boolean);

/** Một bên của khối so sánh: dòng đầu là tên, mỗi dòng sau là một ý. */
function toSide(text) {
  const [title = '', ...items] = toLines(text);
  return { title, items };
}
const fromSide = ({ title, items }) => [title, ...items].join('\n');

/* Mỗi loại khối một dòng: tên, nhãn của một hoặc hai ô nhập,
   build ghép chữ trong ô thành khối để lưu, split làm ngược lại khi mở bài cũ */
const BLOCK_TYPES = {
  text: { name: 'Đoạn văn', inputs: ['Nội dung'], build: ([text]) => ({ text }), split: ({ text }) => [text] },
  note: { name: 'Điều cần nhớ', inputs: ['Nội dung'], build: ([text]) => ({ text }), split: ({ text }) => [text] },
  code: { name: 'Đoạn mã', inputs: ['Mã'], build: ([text]) => ({ text }), split: ({ text }) => [text] },
  steps: { name: 'Các bước', inputs: ['Mỗi dòng một bước'], build: ([text]) => ({ items: toLines(text) }), split: ({ items }) => [items.join('\n')] },
  compare: {
    name: 'So sánh hai bên',
    inputs: ['Bên trái: dòng đầu là tên, mỗi dòng sau một ý', 'Bên phải: viết giống bên trái'],
    build: ([left, right]) => ({ left: toSide(left), right: toSide(right) }),
    split: ({ left, right }) => [fromSide(left), fromSide(right)],
  },
  lanes: {
    name: 'Tấn công và phòng thủ',
    inputs: ['Kẻ tấn công', 'Phòng thủ'],
    build: ([attack, defense]) => ({ attack, defense }),
    split: ({ attack, defense }) => [attack, defense],
  },
};
const LESSON_RULES = {
  title: [required('Nhập tên bài.'), maxLength(120)],
  lessonChapter: [required('Chọn chương.')],
  minutes: [inRange(1, 60)],
};

const lessonDialog = $('#lesson-dialog');
const lessonForm = $('#lesson-form');
let editingLesson = null; // bài đang sửa, null là đang thêm mới
let blocks = []; // các khối đang soạn, giữ chữ đúng như đã gõ: { type, texts: [ô 1, ô 2] }

const createBlock = () => ({ type: 'text', texts: ['', ''] });
const buildBlock = ({ type, texts }) => ({ type, ...BLOCK_TYPES[type].build(texts.map((text) => text.trim())) });
function splitBlock(block) {
  const [first, second = ''] = BLOCK_TYPES[block.type].split(block);
  return { type: block.type, texts: [first, second] };
}

/** Nội dung trong form, đúng dạng sẽ lưu. */
function readLesson() {
  const { title, lessonChapter, minutes } = lessonForm.elements;
  return { title: title.value.trim(), chapterId: Number(lessonChapter.value), minutes: Number(minutes.value), blocks: blocks.map(buildBlock) };
}

function blockButton(action, iconName, label, isDisabled = false) {
  return `<button class="btn btn-ghost btn-icon" type="button" data-action="${action}" aria-label="${label}"${isDisabled ? ' disabled' : ''}>${icon(iconName)}</button>`;
}

function blockCard({ type, texts }, index) {
  const number = index + 1;
  const typeOptions = Object.entries(BLOCK_TYPES).map(([value, { name }]) => [value, name]);
  const inputs = BLOCK_TYPES[type].inputs.map((label, part) => `
      <div class="field">
        <label for="block-${index}-${part}">${label}</label>
        <textarea class="input" id="block-${index}-${part}" data-part="${part}" aria-describedby="blocks-error">${escapeHtml(texts[part])}</textarea>
      </div>`);
  return `
    <li class="block stack" data-index="${index}">
      <div class="block-head">
        <span class="mono muted" aria-hidden="true">${number}</span>
        <select class="input" data-part="type" aria-label="Loại khối ${number}">${optionsHtml(typeOptions, type)}</select>
        ${blockButton('up', 'arrow-up', `Đưa khối ${number} lên`, index === 0)}
        ${blockButton('down', 'arrow-down', `Đưa khối ${number} xuống`, number === blocks.length)}
        ${blockButton('remove', 'trash-2', `Xóa khối ${number}`)}
      </div>
      ${inputs.join('')}
    </li>`;
}

/** Vẽ lại các khối và khung xem trước. Luôn còn ít nhất một khối để gõ. */
function renderBlocks() {
  if (!blocks.length) blocks.push(createBlock());
  $('#blocks').innerHTML = blocks.map(blockCard).join('');
  $('#blocks-error').textContent = '';
  renderLessonPreview();
}
const renderLessonPreview = () => renderLesson($('#lesson-preview'), readLesson());

/** Con trỏ về nút vừa bấm ở vị trí mới. Nút đó bị khóa (khối đã lên đầu hoặc xuống cuối) thì về ô chọn loại khối. */
function focusBlock(index, action) {
  const card = $('#blocks').children[index];
  (card.querySelector(`[data-action="${action}"]:not(:disabled)`) ?? card.querySelector('select')).focus();
}

const blockIndex = (element) => Number(element.closest('[data-index]').dataset.index);

function editBlock(input) {
  const index = blockIndex(input);
  const { part } = input.dataset;
  if (part === 'type') {
    blocks[index].type = input.value; // chữ đã gõ vẫn giữ, chỉ đổi cách hiện
    renderBlocks();
    focusBlock(index);
  } else {
    blocks[index].texts[part] = input.value;
    $('#blocks-error').textContent = '';
    input.removeAttribute('aria-invalid');
    renderLessonPreview();
  }
}

function moveBlock(index, target, action) {
  [blocks[index], blocks[target]] = [blocks[target], blocks[index]];
  renderBlocks();
  focusBlock(target, action);
}

async function removeBlock(index) {
  const isWritten = blocks[index].texts.some((text) => text.trim());
  const confirmText = { title: `Xóa khối ${index + 1}?`, text: 'Chữ đã viết trong khối này sẽ mất.', confirmLabel: 'Xóa khối' };
  if (isWritten && !(await confirmBox({ ...confirmText, danger: true }))) return;
  blocks.splice(index, 1);
  renderBlocks();
  focusBlock(Math.min(index, blocks.length - 1), 'remove');
}

/** Khối nào còn ô trống thì báo đúng số khối và đưa con trỏ tới ô đó. */
function checkBlocks() {
  const emptyInput = [...document.querySelectorAll('#blocks textarea')].find((input) => !input.value.trim());
  if (!emptyInput) return true;
  $('#blocks-error').textContent = `Khối ${blockIndex(emptyInput) + 1} còn ô trống. Viết thêm hoặc xóa khối đó.`;
  emptyInput.setAttribute('aria-invalid', 'true');
  emptyInput.focus();
  return false;
}

/** Mở hộp thoại để sửa một bài. Không truyền gì thì soạn bài mới. */
function openLesson(lesson = null) {
  editingLesson = lesson;
  $('#lesson-heading').textContent = lesson ? 'Sửa bài giảng' : 'Thêm bài giảng';
  lessonForm.elements.title.value = lesson?.title ?? '';
  lessonForm.elements.minutes.value = lesson?.minutes ?? 5;
  lessonForm.elements.lessonChapter.innerHTML = chapterOptions(lesson?.chapterId);
  Object.keys(LESSON_RULES).forEach((name) => setFieldError(lessonForm, name, '')); // lỗi còn sót của lần mở trước
  blocks = lesson ? lesson.blocks.map(splitBlock) : [];
  renderBlocks();
  openEditor(lessonDialog, readLesson);
}

/** Bài mới, hoặc bài vừa chuyển sang chương khác, thì xếp cuối chương. */
function lessonOrder(chapterId) {
  if (editingLesson?.chapterId === chapterId) return editingLesson.order;
  const orders = lessons.filter((lesson) => lesson.chapterId === chapterId).map((lesson) => lesson.order);
  return Math.max(0, ...orders) + 1;
}

function saveLesson() {
  const lesson = readLesson();
  const content = { ...lesson, order: lessonOrder(lesson.chapterId) };
  if (editingLesson) return api.update('lessons', editingLesson.id, content);
  return api.create('lessons', { ...content, status: 'draft' });
}

lessonForm.addEventListener('input', (event) => {
  if (event.target.dataset.part) editBlock(event.target);
  else setFieldError(lessonForm, event.target.name, '');
});

$('#blocks').addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const index = blockIndex(button);
  const { action } = button.dataset;
  if (action === 'up') moveBlock(index, index - 1, action);
  if (action === 'down') moveBlock(index, index + 1, action);
  if (action === 'remove') removeBlock(index);
});

$('#add-block').addEventListener('click', () => {
  blocks.push(createBlock());
  renderBlocks();
  $('#blocks').lastElementChild.querySelector('textarea').focus();
});

lessonForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const hasFullBlocks = checkBlocks(); // kiểm tra khối trước, để nếu ô phía trên cũng sai thì con trỏ dừng ở ô trên cùng
  if (!checkForm(lessonForm, LESSON_RULES).ok || !hasFullBlocks) return;
  const saved = await saveAndClose(lessonDialog, saveLesson);
  if (!saved) return;
  toast(editingLesson ? 'Đã lưu bài giảng.' : 'Đã thêm vào bản nháp. Bấm “Mở” để sinh viên thấy.');
  await loadLessons();
  focusAction('#lesson-list', saved.id, 'edit');
});

/* ---------- 7. Tab ---------- */
const TABS = {
  questions: { addLabel: 'Thêm câu hỏi', add: () => openQuestion() },
  lessons: { addLabel: 'Thêm bài giảng', add: () => openLesson() },
};
let openTab = 'questions';

function showTab(name) {
  openTab = name;
  document.querySelectorAll('[role="tab"]').forEach((tab) => {
    const isOpen = tab.dataset.tab === name;
    tab.setAttribute('aria-selected', String(isOpen));
    tab.tabIndex = isOpen ? 0 : -1; // phím Tab chỉ dừng ở tab đang mở, tab kia đi bằng mũi tên
    $(`#panel-${tab.dataset.tab}`).hidden = !isOpen;
  });
  $('#add-label').textContent = TABS[name].addLabel;
}

$('[role="tablist"]').addEventListener('click', (event) => {
  const tab = event.target.closest('[data-tab]');
  if (tab) showTab(tab.dataset.tab);
});
$('[role="tablist"]').addEventListener('keydown', (event) => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  showTab(openTab === 'questions' ? 'lessons' : 'questions'); // chỉ có hai tab nên mũi tên nào cũng sang tab còn lại
  $(`#tab-${openTab}`).focus();
});
$('#add-button').addEventListener('click', () => TABS[openTab].add());

/* ---------- 8. Mở trang ---------- */
async function load() {
  const lists = [$('#question-list'), $('#lesson-list')];
  lists.forEach((box) => renderState(box, 'loading'));
  try {
    chapters = await api.list('chapters', { sort: 'order' }); // cả hai tab đều cần tên chương nên tải trước
  } catch (error) {
    lists.forEach((box) => renderState(box, 'error', { text: error.message, onRetry: load }));
    return;
  }
  $('#add-button').disabled = false;
  const openChapters = chapters.filter((chapter) => chapter.status !== 'archived');
  $('#filter-chapter').innerHTML = optionsHtml([['', 'Tất cả'], ...openChapters.map((chapter) => [chapter.id, chapterName(chapter)])]);
  $('#filter-answer').innerHTML = optionsHtml([['', 'Tất cả'], ...CHOICES.map(({ value }) => [value, value])]);
  $('#filter-channel').innerHTML = optionsHtml([['', 'Tất cả'], ...Object.entries(CHANNELS)]);
  loadLessons();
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
