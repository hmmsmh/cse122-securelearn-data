/* Cấu hình tình huống · pages/admin/admin-scenario-config.html
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-13).

   Bốn tab, mỗi tab một khối:
   1. Tình huống mẫu: tìm, lọc, bật "Cho khách xem", mở / vô hiệu hóa / khôi phục.
   2. Chương trình học: thông tin khóa học, đóng hoặc mở khóa, sửa và sắp xếp chương.
   3. Quyền truy cập: bảng 7 tính năng × 4 vai trò, lưu từng dòng có thay đổi.
   4. Góp ý của khách: lọc theo trạng thái, duyệt hoặc từ chối kèm câu trả lời.

   Dữ liệu chỉ đi qua js/api.js. Chữ lấy từ dữ liệu luôn qua escapeHtml() trước khi vào innerHTML. */
import { api } from '../api.js';
import { badge, confirmBox, escapeHtml, formatDate, icon, renderState, toast } from '../modules/ui.js';
import { checkForm, maxLength, minLength, required, setFieldError } from '../modules/validate.js';

const TABS = ['samples', 'program', 'access', 'feedback'];
const MODULE_LABEL = { crypto: 'Mã hóa và xác thực', attack: 'Mô phỏng tấn công', awareness: 'Nhận thức bảo mật' };
const ROLES = [
  ['visitor', 'Khách'],
  ['student', 'Sinh viên'],
  ['teacher', 'Giảng viên'],
  ['admin', 'Quản trị viên'],
];

const sampleBox = document.querySelector('#sample-list');
const sampleSearch = document.querySelector('#sample-search');
const sampleType = document.querySelector('#sample-type');
const sampleStatus = document.querySelector('#sample-status');
const courseBox = document.querySelector('#course-box');
const chapterList = document.querySelector('#chapter-list');
const addChapterButton = document.querySelector('#add-chapter');
const accessBox = document.querySelector('#access-list');
const accessDirty = document.querySelector('#access-dirty');
const saveAccessButton = document.querySelector('#save-access');
const undoAccessButton = document.querySelector('#undo-access');
const feedbackFilters = document.querySelector('#feedback-filters');
const feedbackBox = document.querySelector('#feedback-list');

const state = { tab: '', sampleSearch: '', sampleType: '', sampleStatus: '', feedbackFilter: 'all' };
const loaded = { samples: false, program: false, access: false, feedback: false };
/** Đang ghi bảng quyền: khóa ô quyền, Hoàn tác và cả việc đổi tab cho tới khi lượt lưu xong. */
let savingAccess = false;

/* ==========================================================================
   1. Bốn tab: mở tab, đổi tab, nhớ tab trên địa chỉ
   ========================================================================== */

/** Đọc ?tab= trên địa chỉ. Giá trị lạ thì về tab đầu, để không bao giờ mở vào khoảng trắng. */
function tabFromUrl() {
  const wanted = new URLSearchParams(location.search).get('tab');
  return TABS.includes(wanted) ? wanted : 'samples';
}

function rememberTab(name) {
  const next = new URL(location.href);
  next.searchParams.set('tab', name);
  history.replaceState(null, '', next);
}

function drawTabs() {
  for (const name of TABS) {
    const tab = document.querySelector(`#tab-${name}`);
    const panel = document.querySelector(`#panel-${name}`);
    const active = name === state.tab;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    panel.hidden = !active;
  }
}

/** Đổi tab. Quyền đang sửa dở thì hỏi lại trước, vì đổi tab mà không lưu là mất công gõ.
    Lúc mở trang không có ?tab= thì giữ nguyên địa chỉ, chỉ ghi ?tab= khi người dùng tự đổi tab.
    Trả về true khi tab thật sự được chuyển: người dùng Hủy hộp thoại xác nhận thì không chuyển,
    nên chỗ gọi chỉ đưa con trỏ tới tab đích khi tab đó đã thành tab đang chọn. */
async function openTab(name, { ask = true, remember = true } = {}) {
  if (!TABS.includes(name)) return false;
  // Đang ghi bảng quyền thì không rời tab: đổi tab lúc này dễ bỏ dở lượt lưu và bỏ mất ô vừa sửa.
  if (savingAccess && name !== state.tab) {
    toast('Đang lưu quyền, đợi xong rồi đổi tab.', 'wait');
    return false;
  }
  if (ask && name !== state.tab && dirtyChanges().length) {
    const yes = await confirmBox({
      title: 'Còn thay đổi chưa lưu',
      text: 'Bạn đã đổi vài ô quyền mà chưa bấm Lưu quyền. Đổi tab bây giờ thì các thay đổi đó bị bỏ.',
      confirmLabel: 'Bỏ thay đổi',
      danger: true,
    });
    if (!yes) return false;
    restoreAccess(); // trả các ô về bản đã lưu trước khi rời tab
  }
  state.tab = name;
  drawTabs();
  if (remember) rememberTab(name);
  await ensureLoaded(name);
  return true;
}

/** Mỗi tab chỉ tải dữ liệu lần đầu mở. Lỗi thì lần mở sau thử lại. */
function ensureLoaded(name) {
  if (name === 'samples' && !loaded.samples) return loadSamples();
  if (name === 'program' && !loaded.program) return loadProgram();
  if (name === 'access' && !loaded.access) return loadAccess();
  if (name === 'feedback' && !loaded.feedback) return loadFeedback();
  return Promise.resolve();
}

function setupTabs() {
  for (const name of TABS) {
    const tab = document.querySelector(`#tab-${name}`);
    tab.addEventListener('click', () => openTab(name));
  }
  // Phím mũi tên trái phải chạy vòng quanh bốn tab, Home và End nhảy về hai đầu.
  document.querySelector('.tabs').addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step && !['Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const now = TABS.indexOf(state.tab);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? TABS.length - 1 : (now + step + TABS.length) % TABS.length;
    // Chỉ đưa con trỏ tới tab đích khi tab đó đã thật sự được chọn: Hủy hộp thoại thì con trỏ ở lại.
    openTab(TABS[next]).then((moved) => {
      if (moved) document.querySelector(`#tab-${TABS[next]}`).focus();
    });
  });
}

/* ==========================================================================
   2. Tab Tình huống mẫu
   ========================================================================== */

let sampleRows = [];
let typeOptionsFilled = false;

/** Đủ 3 bước mới đáng cho khách xem: ít hơn thì chưa kể được một cuộc tấn công. */
const canOpen = (row) => Array.isArray(row.steps) && row.steps.length >= 3;

function fillTypeOptions() {
  if (typeOptionsFilled) return;
  const types = [...new Set(sampleRows.map((row) => row.type))].sort();
  sampleType.insertAdjacentHTML('beforeend', types.map((type) => `<option value="${escapeHtml(type)}">${escapeHtml(type)}</option>`).join(''));
  typeOptionsFilled = true;
}

function visibleSamples() {
  const needle = state.sampleSearch.trim().toLowerCase();
  return sampleRows.filter((row) => {
    if (state.sampleStatus && row.status !== state.sampleStatus) return false;
    if (state.sampleType && row.type !== state.sampleType) return false;
    if (!needle) return true;
    return `${row.title} ${row.type}`.toLowerCase().includes(needle);
  });
}

function sampleActions(row) {
  const button = (action, label, className = 'btn btn-sm') =>
    `<button class="${className}" type="button" data-action="${action}" data-id="${row.id}">${label}</button>`;

  if (row.status === 'published') return button('disable', 'Vô hiệu hóa');
  if (row.status === 'draft') {
    // Chưa đủ bước thì để nút khóa và nói rõ vì sao, thay vì bấm rồi mới báo lỗi.
    if (canOpen(row)) return button('open', 'Mở');
    return `<button class="btn btn-sm" type="button" data-action="open" data-id="${row.id}" disabled>Mở</button><p class="row-note">Chưa đủ 3 bước</p>`;
  }
  return button('restore', 'Khôi phục');
}

function sampleRow(row) {
  return `
    <tr data-sample="${row.id}">
      <th scope="row" data-label="Tình huống">${escapeHtml(row.title)}</th>
      <td data-label="Loại">${escapeHtml(row.type)}</td>
      <td data-label="Mức độ">${escapeHtml(row.level)}</td>
      <td data-label="Cho khách xem">
        <label class="switch">
          <input type="checkbox" data-visitor="${row.id}" aria-label="Cho khách xem: ${escapeHtml(row.title)}"${row.isPublicSample ? ' checked' : ''}>
          <span class="switch-track"></span>
          <span class="switch-text">${row.isPublicSample ? 'Có' : 'Không'}</span>
        </label>
      </td>
      <td data-label="Trạng thái">${badge(row.status)}</td>
      <td data-label="Thao tác"><div class="actions">${sampleActions(row)}</div></td>
    </tr>`;
}

function renderSamples() {
  const rows = visibleSamples();
  if (!rows.length) {
    const filtering = Boolean(state.sampleSearch || state.sampleType || state.sampleStatus);
    renderState(sampleBox, 'empty', filtering
      ? { title: 'Không có tình huống nào khớp', text: 'Thử từ khóa khác, hoặc xóa bộ lọc để xem tất cả.' }
      : { title: 'Chưa có tình huống nào', text: 'Giảng viên soạn tình huống ở màn Xây tình huống mô phỏng.' });
    return;
  }
  sampleBox.innerHTML = `
    <div class="table-wrap">
      <table class="table sample-table">
        <caption class="visually-hidden">Tình huống mẫu theo bộ lọc đang chọn</caption>
        <thead>
          <tr>
            <th scope="col">Tình huống</th>
            <th scope="col">Loại</th>
            <th scope="col">Mức độ</th>
            <th scope="col">Cho khách xem</th>
            <th scope="col">Trạng thái</th>
            <th scope="col">Thao tác</th>
          </tr>
        </thead>
        <tbody>${rows.map(sampleRow).join('')}</tbody>
      </table>
    </div>`;
}

async function loadSamples() {
  renderState(sampleBox, 'loading');
  try {
    sampleRows = await api.list('attackScenarios', { sort: 'id' });
    loaded.samples = true;
    fillTypeOptions();
    renderSamples();
  } catch (error) {
    renderState(sampleBox, 'error', { text: error.message, onRetry: loadSamples });
  }
}

/** Ghi một trường của tình huống rồi vẽ lại. Nút bị khóa trong lúc chờ để không ghi hai lần. */
async function saveSample(button, id, changes, message) {
  if (button) button.disabled = true;
  try {
    await api.update('attackScenarios', id, changes);
    toast(message);
    await loadSamples();
  } catch (error) {
    if (button) button.disabled = false;
    toast(error.message, 'attack');
    renderSamples();
  }
}

async function handleSampleAction(button) {
  const row = sampleRows.find((item) => item.id === Number(button.dataset.id));
  if (!row) return;
  if (button.dataset.action === 'disable') {
    const yes = await confirmBox({
      title: 'Vô hiệu hóa tình huống?',
      text: `“${row.title}” sẽ không còn dùng để dạy. Bạn khôi phục lại lúc nào cũng được.`,
      confirmLabel: 'Vô hiệu hóa',
      danger: true,
    });
    if (!yes) return;
    await saveSample(button, row.id, { status: 'disabled' }, 'Đã vô hiệu hóa tình huống.');
    return;
  }
  if (button.dataset.action === 'open') {
    if (!canOpen(row)) {
      toast('Tình huống chưa đủ 3 bước nên chưa mở được.', 'wait');
      return;
    }
    await saveSample(button, row.id, { status: 'published' }, 'Đã mở tình huống.');
    return;
  }
  if (button.dataset.action === 'restore') {
    // Khôi phục một tình huống còn thiếu bước thì đưa về bản nháp, không đưa thẳng lên cho khách.
    const status = canOpen(row) ? 'published' : 'draft';
    await saveSample(button, row.id, { status }, status === 'published' ? 'Đã khôi phục tình huống.' : 'Đã khôi phục về bản nháp, cần thêm bước mới mở được.');
  }
}

/** Câu báo sau khi bật "Cho khách xem". Trang khách chỉ hiện tình huống đã published, nên bật cờ
    trên bản nháp hay tình huống đang bị vô hiệu hóa không có nghĩa là khách đã thấy được. */
function visitorNotice(row) {
  if (row.status === 'published') return 'Khách đã xem được tình huống này.';
  if (row.status === 'disabled') return 'Đã bật cho khách xem. Tình huống đang bị vô hiệu hóa nên khách chưa thấy, khôi phục mới hiện.';
  return 'Đã bật cho khách xem. Tình huống còn là bản nháp nên khách chưa thấy, mở tình huống mới hiện.';
}

async function handleSampleChange(input) {
  const id = Number(input.dataset.visitor);
  const on = input.checked;
  const text = input.closest('.switch')?.querySelector('.switch-text');
  if (text) text.textContent = on ? 'Có' : 'Không'; // phản hồi ngay, không chờ mạng
  try {
    await api.update('attackScenarios', id, { isPublicSample: on });
    const row = sampleRows.find((item) => item.id === id);
    if (row) row.isPublicSample = on;
    toast(on ? visitorNotice(row ?? {}) : 'Đã ẩn tình huống khỏi trang Mô phỏng mẫu.');
  } catch (error) {
    toast(error.message, 'attack');
    renderSamples();
  }
}

/* ==========================================================================
   3. Tab Chương trình học
   ========================================================================== */

let course = null;
let chapters = [];
let teachers = [];

function teacherName(id) {
  return teachers.find((user) => user.id === id)?.name ?? 'Chưa gán';
}

function renderCourse() {
  if (!course) {
    renderState(courseBox, 'empty', { title: 'Chưa có khóa học nào', text: 'Khóa học đầu tiên sẽ hiện ở đây.' });
    return;
  }
  const open = course.status === 'open';
  courseBox.innerHTML = `
    <div class="card course-card">
      <div class="section-head">
        <div>
          <h2>${escapeHtml(course.title)}</h2>
          <p class="hint">Mã khóa ${escapeHtml(course.code)}</p>
        </div>
        ${open
          ? '<button class="btn btn-danger" type="button" data-course="close">Đóng khóa</button>'
          : '<button class="btn btn-safe" type="button" data-course="open">Mở khóa</button>'}
      </div>
      <p>${escapeHtml(course.description)}</p>
      <p class="hint course-meta">${badge(course.status)}<span>Giảng viên: ${escapeHtml(teacherName(course.teacherId))}</span></p>
    </div>`;
}

function chapterRow(chapter, index, total) {
  const archived = chapter.status === 'archived';
  return `
    <li class="chapter-row" data-chapter="${chapter.id}">
      <span class="chapter-order" aria-hidden="true">${chapter.order}</span>
      <div class="grow">
        <strong>${escapeHtml(chapter.title)}</strong>
        <p class="small muted">${escapeHtml(chapter.summary)}</p>
        <p class="small muted">${escapeHtml(MODULE_LABEL[chapter.module] ?? 'Khóa học')}</p>
      </div>
      <div class="chapter-side">
        ${badge(chapter.status)}
        <div class="cluster">
          <button class="btn btn-sm" type="button" data-chapter-action="edit" data-id="${chapter.id}" aria-label="Sửa chương ${escapeHtml(chapter.title)}">Sửa</button>
          ${archived
            ? `<button class="btn btn-sm" type="button" data-chapter-action="restore" data-id="${chapter.id}" aria-label="Khôi phục chương ${escapeHtml(chapter.title)}">Khôi phục</button>`
            : `<button class="btn btn-sm btn-danger" type="button" data-chapter-action="archive" data-id="${chapter.id}" aria-label="Lưu trữ chương ${escapeHtml(chapter.title)}">Lưu trữ</button>`}
          <button class="btn btn-sm btn-icon" type="button" data-chapter-action="up" data-id="${chapter.id}" aria-label="Đưa chương ${escapeHtml(chapter.title)} lên"${index === 0 ? ' disabled' : ''}>${icon('arrow-up')}</button>
          <button class="btn btn-sm btn-icon" type="button" data-chapter-action="down" data-id="${chapter.id}" aria-label="Đưa chương ${escapeHtml(chapter.title)} xuống"${index === total - 1 ? ' disabled' : ''}>${icon('arrow-down')}</button>
        </div>
      </div>
    </li>`;
}

function renderChapters() {
  if (!chapters.length) {
    renderState(chapterList, 'empty', { title: 'Khóa học chưa có chương nào', text: 'Bấm “Thêm chương” để tạo chương đầu tiên.' });
    return;
  }
  chapterList.innerHTML = `<ul class="list chapter-list">${chapters.map((chapter, index) => chapterRow(chapter, index, chapters.length)).join('')}</ul>`;
}

async function loadProgram() {
  renderState(courseBox, 'loading');
  renderState(chapterList, 'loading');
  try {
    const [loadedCourse, loadedChapters, loadedTeachers] = await Promise.all([
      api.get('courses', 1),
      api.list('chapters', { where: { courseId: 1 }, sort: 'order' }),
      api.list('users', { where: { role: 'teacher' } }),
    ]);
    course = loadedCourse;
    chapters = loadedChapters;
    teachers = loadedTeachers;
    loaded.program = true;
    renderCourse();
    renderChapters();
  } catch (error) {
    renderState(courseBox, 'error', { text: error.message, onRetry: loadProgram });
    renderState(chapterList, 'error', { text: 'Không tải được danh sách chương.', onRetry: loadProgram });
  }
}

async function toggleCourse(button) {
  const closing = course.status === 'open';
  if (closing) {
    const yes = await confirmBox({
      title: 'Đóng khóa học?',
      text: 'Sinh viên không vào học được cho tới khi bạn mở lại. Bài làm và điểm đã có vẫn giữ nguyên.',
      confirmLabel: 'Đóng khóa',
      danger: true,
    });
    if (!yes) return;
  }
  button.disabled = true;
  try {
    await api.update('courses', course.id, { status: closing ? 'closed' : 'open' });
    toast(closing ? 'Đã đóng khóa học.' : 'Đã mở khóa học.');
    await loadProgram();
  } catch (error) {
    button.disabled = false;
    toast(error.message, 'attack');
  }
}

/* Hộp thoại dùng chung cho thêm và sửa chương. Ô lỗi giữ id theo tên ô vì checkForm tìm theo tên. */
function chapterField(id, label, inputHtml, hint = '') {
  return `
    <div class="field">
      <label class="required" for="${id}">${label}</label>
      ${inputHtml}
      ${hint ? `<p class="hint">${hint}</p>` : ''}
      <p class="field-error" id="${id.split('-').at(-1)}-error"></p>
    </div>`;
}

function openChapterDialog(chapter) {
  const editing = Boolean(chapter);
  const prefix = 'chapter-';
  const dialog = document.createElement('dialog');
  dialog.className = 'dialog';
  dialog.setAttribute('aria-labelledby', 'chapter-dialog-title');
  dialog.innerHTML = `
    <form novalidate>
      <h2 id="chapter-dialog-title">${editing ? 'Sửa chương' : 'Thêm chương'}</h2>
      <div class="stack">
        ${chapterField('chapter-title', 'Tên chương', `<input class="input" id="chapter-title" name="title" value="${escapeHtml(chapter?.title ?? '')}" aria-describedby="title-error">`, 'Từ 3 đến 60 ký tự.')}
        ${chapterField('chapter-summary', 'Tóm tắt', `<textarea class="input" id="chapter-summary" name="summary" aria-describedby="summary-error">${escapeHtml(chapter?.summary ?? '')}</textarea>`, 'Tối đa 160 ký tự.')}
        ${editing ? '' : chapterField('chapter-module', 'Nhóm nội dung', `<select class="input" id="chapter-module" name="module">
          ${Object.entries(MODULE_LABEL).map(([key, label]) => `<option value="${key}">${escapeHtml(label)}</option>`).join('')}
        </select>`)}
      </div>
      <div class="dialog-actions">
        <button class="btn" type="button" data-close>Hủy</button>
        <button class="btn btn-primary" type="submit">${editing ? 'Lưu chương' : 'Tạo chương'}</button>
      </div>
    </form>`;
  document.body.append(dialog);
  dialog.showModal();
  dialog.addEventListener('close', () => dialog.remove());
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());

  const form = dialog.querySelector('form');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const { ok, values } = checkForm(form, {
      title: [required('Nhập tên chương.'), minLength(3), maxLength(60)],
      summary: [maxLength(160)],
    });
    if (!ok) return;
    const submit = form.querySelector('[type=submit]');
    submit.disabled = true;
    try {
      if (editing) {
        await api.update('chapters', chapter.id, { title: values.title.trim(), summary: values.summary.trim() });
      } else {
        await api.create('chapters', {
          courseId: 1,
          order: Math.max(0, ...chapters.map((row) => row.order)) + 1,
          title: values.title.trim(),
          summary: values.summary.trim(),
          module: values.module,
          status: 'published',
        });
      }
      dialog.close();
      toast(editing ? 'Đã lưu chương.' : 'Đã thêm chương mới.');
      await loadProgram();
    } catch (error) {
      submit.disabled = false;
      setFieldError(form, 'title', error.message);
    }
  });
  form.elements.title.focus();
}

async function chapterAction(button) {
  const id = Number(button.dataset.id);
  const chapter = chapters.find((row) => row.id === id);
  const action = button.dataset.chapterAction;
  if (!chapter) return;

  if (action === 'edit') return openChapterDialog(chapter);
  if (action === 'archive' || action === 'restore') {
    const archiving = action === 'archive';
    if (archiving) {
      const yes = await confirmBox({
        title: 'Lưu trữ chương?',
        text: `“${chapter.title}” sẽ biến khỏi trang chủ và bảng điều khiển sinh viên. Khôi phục lại được.`,
        confirmLabel: 'Lưu trữ',
        danger: true,
      });
      if (!yes) return;
    }
    return act(button, () => api.update('chapters', chapter.id, { status: archiving ? 'archived' : 'published' }), archiving ? 'Đã lưu trữ chương.' : 'Đã khôi phục chương.');
  }
  return moveChapter(button, chapter, action === 'up' ? -1 : 1);
}

/** Đổi chỗ hai chương: cập nhật order của đúng hai dòng, không ghi lại cả danh sách.
    Trong lúc ghi thì khóa cả cột thao tác chương, vì bấm hai lần liền sẽ ghi chồng order.
    PATCH thứ hai lỗi thì ghi trả PATCH thứ nhất về order cũ; không báo thành công nếu hoàn lại cũng lỗi. */
let movingChapter = false;

async function moveChapter(button, chapter, step) {
  if (movingChapter) return; // một lượt đổi thứ tự tại một thời điểm
  const sorted = [...chapters].sort((a, b) => a.order - b.order);
  const index = sorted.indexOf(chapter);
  const other = sorted[index + step];
  if (!other) return;

  movingChapter = true;
  const buttons = [...chapterList.querySelectorAll('[data-chapter-action]')];
  const wasDisabled = buttons.map((item) => item.disabled);
  for (const item of buttons) item.disabled = true;
  const unlock = () => {
    buttons.forEach((item, i) => {
      item.disabled = wasDisabled[i];
    });
    movingChapter = false;
  };

  try {
    await api.update('chapters', chapter.id, { order: other.order });
    try {
      await api.update('chapters', other.id, { order: chapter.order });
    } catch (secondError) {
      // Lượt ghi thứ nhất đã vào dữ liệu, phải trả lại để hai chương không trùng order.
      try {
        await api.update('chapters', chapter.id, { order: chapter.order });
        toast(`Chưa đổi được thứ tự: ${secondError.message} Đã trả lại thứ tự cũ.`, 'attack');
      } catch {
        toast(`Chưa đổi được thứ tự và cũng chưa trả lại được: ${secondError.message} Mở lại trang để xem dữ liệu thật.`, 'attack');
      }
      unlock();
      await loadProgram();
      return;
    }
    toast('Đã đổi thứ tự chương.');
    await loadProgram();
    unlock();
  } catch (error) {
    toast(error.message, 'attack');
    unlock();
  }
}

/** Chạy một thao tác ghi, xong thì báo và tải lại. Giữ chỗ cho các nút cùng dạng. */
async function act(button, task, message) {
  button.disabled = true;
  try {
    await task();
    toast(message);
    await loadProgram();
  } catch (error) {
    button.disabled = false;
    toast(error.message, 'attack');
  }
}

/* ==========================================================================
   4. Tab Quyền truy cập
   ========================================================================== */

let accessRows = [];
let accessSaved = {}; // id -> bốn giá trị quyền như lúc vừa đọc hoặc vừa lưu

/** Dữ liệu quyền có thể là true/false, 0/1 hoặc "1"; đưa hết về true/false để so sánh không lệch kiểu. */
const permissionOn = (value) => value === true || value === 1 || value === '1' || value === 'true';

function rememberAccess() {
  accessSaved = Object.fromEntries(accessRows.map((row) => [row.id, Object.fromEntries(ROLES.map(([role]) => [role, permissionOn(row[role])]))]));
}

/**
 * Đọc các ô tích của một dòng.
 * Ô của Quản trị viên luôn bật và bị khóa nên không có data-id: đọc từ DOM sẽ ra undefined
 * và dòng nào cũng bị coi là đã đổi. Vì vậy luôn gán true cho cột này.
 */
function readChecks(id) {
  const boxes = accessBox.querySelectorAll(`input[data-id="${id}"]`);
  const now = Object.fromEntries([...boxes].map((box) => [box.dataset.role, box.checked]));
  now.admin = true;
  return now;
}

/** Các dòng có ô khác với bản đã lưu. Chỉ những dòng này mới bị gửi lên. */
function dirtyChanges() {
  return accessRows
    .map((row) => ({ row, now: readChecks(row.id) }))
    .filter(({ row, now }) => ROLES.some(([role]) => now[role] !== accessSaved[row.id]?.[role]));
}

function updateDirty() {
  const count = dirtyChanges().length;
  accessDirty.textContent = count ? `Có ${count} thay đổi chưa lưu` : 'Không có thay đổi nào chưa lưu';
}

function accessCheck(row, role, label) {
  const checked = row[role] === true;
  if (role === 'admin') {
    // Quản trị viên luôn có quyền: khóa ô lại để không ai tự cắt đường vào của chính mình.
    return `<input type="checkbox" checked disabled aria-label="Quản trị viên luôn được: ${escapeHtml(label)}">`;
  }
  return `<input type="checkbox" data-id="${row.id}" data-role="${role}" aria-label="${escapeHtml(label)} — ${escapeHtml(ROLES.find(([key]) => key === role)[1])}"${checked ? ' checked' : ''}>`;
}

function renderAccess() {
  accessBox.innerHTML = `
    <div class="table-wrap">
      <table class="table access-table">
        <caption class="visually-hidden">Quyền dùng từng tính năng theo vai trò</caption>
        <thead>
          <tr>
            <th scope="col">Tính năng</th>
            ${ROLES.map(([, label]) => `<th scope="col">${escapeHtml(label)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${accessRows.map((row) => `
            <tr>
              <th scope="row" data-label="Tính năng">${escapeHtml(row.label)}</th>
              ${ROLES.map(([role, label]) => `<td data-label="${escapeHtml(label)}">${accessCheck(row, role, row.label)}</td>`).join('')}
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  updateDirty();
}

async function loadAccess() {
  renderState(accessBox, 'loading');
  accessDirty.textContent = '';
  try {
    accessRows = await api.list('rolePermissions', { sort: 'id' });
    if (!accessRows.length) {
      renderState(accessBox, 'empty', { title: 'Chưa có tính năng nào', text: 'Bảng quyền sẽ hiện khi hệ thống có tính năng đầu tiên.' });
      return;
    }
    loaded.access = true;
    rememberAccess();
    renderAccess();
  } catch (error) {
    renderState(accessBox, 'error', { text: error.message, onRetry: loadAccess });
  }
}

/** Trả các ô về đúng bản đã lưu, không gọi máy chủ. */
function restoreAccess() {
  for (const [id, saved] of Object.entries(accessSaved)) {
    for (const box of accessBox.querySelectorAll(`input[data-id="${id}"]`)) box.checked = saved[box.dataset.role] === true;
  }
  updateDirty();
}

/** Khóa các ô quyền và nút Hoàn tác trong lúc ghi; trả về hàm mở khóa theo trạng thái cũ. */
function lockAccessEditing() {
  const fields = [undoAccessButton, ...accessBox.querySelectorAll('input[data-role]')];
  const wasDisabled = fields.map((field) => field.disabled);
  for (const field of fields) field.disabled = true;
  return () => fields.forEach((field, i) => {
    field.disabled = wasDisabled[i];
  });
}

async function saveAccess(button) {
  const changes = dirtyChanges();
  if (!changes.length) {
    toast('Chưa có thay đổi nào để lưu.', 'wait');
    return;
  }
  savingAccess = true;
  button.disabled = true;
  const unlock = lockAccessEditing(); // ghi xong mới cho sửa tiếp: ô đổi giữa lượt lưu sẽ mất dấu
  let saved = 0;
  try {
    for (const { row, now } of changes) {
      await api.update('rolePermissions', row.id, now); // chỉ dòng có đổi
      // Ghi xong dòng nào thì dòng đó thành bản đã lưu; dòng lỗi vẫn ở trạng thái chưa lưu.
      accessSaved[row.id] = Object.fromEntries(ROLES.map(([role]) => [role, permissionOn(now[role])]));
      saved += 1;
    }
    accessRows = await api.list('rolePermissions', { sort: 'id' });
    rememberAccess();
    renderAccess();
    toast(`Đã lưu ${changes.length} thay đổi quyền.`);
  } catch (error) {
    // Lỗi giữa đường: đã ghi được mấy dòng thì giữ, các dòng còn lại vẫn tính là chưa lưu.
    updateDirty();
    toast(saved ? `Đã lưu ${saved}/${changes.length} thay đổi. ${error.message}` : error.message, 'attack');
  }
  unlock();
  savingAccess = false;
  button.disabled = false;
}

/* ==========================================================================
   5. Tab Góp ý của khách
   ========================================================================== */

let feedbackRows = [];

const REPLY_RULE = (value) => required('Nhập câu trả lời cho người góp ý.')(value) || minLength(10)(value);

function visibleFeedback() {
  return state.feedbackFilter === 'all' ? feedbackRows : feedbackRows.filter((row) => row.status === state.feedbackFilter);
}

function feedbackItem(row) {
  const done = row.status !== 'pending';
  return `
    <li class="feedback-item" data-feedback="${row.id}">
      <div class="cluster feedback-head">
        <h3 class="grow">${escapeHtml(row.topic)}</h3>
        ${badge(row.status)}
      </div>
      <p class="small muted">${escapeHtml(row.name || 'Khách')}, ${escapeHtml(formatDate(row.createdAt))} · ${escapeHtml(row.attackType)}</p>
      <p>${escapeHtml(row.reason)}</p>
      <div class="field">
        <label class="small" for="reply-${row.id}">Trả lời góp ý</label>
        <textarea class="input" id="reply-${row.id}" data-reply="${row.id}" aria-describedby="reply-${row.id}-error">${escapeHtml(row.reply ?? '')}</textarea>
        <p class="field-error" id="reply-${row.id}-error"></p>
      </div>
      <div class="cluster feedback-actions">
        <button class="btn btn-sm btn-safe" type="button" data-feedback-action="approve" data-id="${row.id}"${done ? ' disabled' : ''}>Duyệt</button>
        <button class="btn btn-sm btn-danger" type="button" data-feedback-action="reject" data-id="${row.id}"${done ? ' disabled' : ''}>Từ chối</button>
      </div>
    </li>`;
}

function renderFeedback() {
  const rows = visibleFeedback();
  if (!rows.length) {
    renderState(feedbackBox, 'empty', state.feedbackFilter === 'all'
      ? { title: 'Chưa có góp ý nào', text: 'Góp ý của khách gửi ở trang Góp ý chủ đề sẽ hiện ở đây.' }
      : { title: 'Không còn góp ý nào ở trạng thái này', text: 'Chọn một trạng thái khác để xem.' });
    return;
  }
  feedbackBox.innerHTML = `<ul class="feedback-list">${rows.map(feedbackItem).join('')}</ul>`;
}

async function loadFeedback() {
  renderState(feedbackBox, 'loading');
  try {
    feedbackRows = await api.list('topicFeedbacks', { sort: '-createdAt' });
    loaded.feedback = true;
    renderFeedback();
  } catch (error) {
    renderState(feedbackBox, 'error', { text: error.message, onRetry: loadFeedback });
  }
}

function setFeedbackFilter(filter) {
  state.feedbackFilter = filter;
  for (const chip of feedbackFilters.querySelectorAll('[data-filter]')) chip.setAttribute('aria-pressed', String(chip.dataset.filter === filter));
  renderFeedback();
}

/** Khóa mọi thứ dùng để quyết định một góp ý: cả cặp Duyệt/Từ chối và ô trả lời của đúng góp ý đó.
    Trả về hàm mở khóa để dùng lại khi ghi lỗi; thành công thì loadFeedback() vẽ lại cả danh sách. */
function lockFeedback(id) {
  const item = feedbackBox.querySelector(`li[data-feedback="${id}"]`);
  const fields = item ? [...item.querySelectorAll('button, textarea')] : [];
  const wasDisabled = fields.map((field) => field.disabled);
  for (const field of fields) field.disabled = true;
  return () => fields.forEach((field, i) => {
    field.disabled = wasDisabled[i];
  });
}

/** Ghi trạng thái và câu trả lời của một góp ý. Lỗi nhập nằm ngay dưới ô, không dùng alert(). */
async function handleFeedback(button) {
  const id = Number(button.dataset.id);
  const row = feedbackRows.find((item) => item.id === id);
  if (!row) return;
  const textarea = feedbackBox.querySelector(`[data-reply="${id}"]`);
  const errorBox = feedbackBox.querySelector(`#reply-${id}-error`);
  const reply = textarea.value.trim(); // chốt giá trị tại lúc bấm, khóa ô rồi vẫn ghi đúng câu này
  const rejecting = button.dataset.feedbackAction === 'reject';

  const message = rejecting ? REPLY_RULE(reply) : '';
  errorBox.textContent = message;
  textarea.setAttribute('aria-invalid', String(Boolean(message)));
  if (message) {
    textarea.focus();
    return;
  }

  const unlock = lockFeedback(id);
  try {
    // Duyệt và Từ chối là hai quyết định trái chiều trên cùng một góp ý: đọc lại bản ghi trước khi ghi,
    // để một lượt bấm cũ không ghi đè quyết định vừa có ở nơi khác.
    const fresh = await api.get('topicFeedbacks', id);
    if (fresh?.status !== 'pending') {
      toast('Góp ý này vừa được xử lý ở nơi khác.', 'wait');
      await loadFeedback();
      return;
    }
    await api.update('topicFeedbacks', id, { status: rejecting ? 'rejected' : 'approved', reply });
    toast(rejecting ? 'Đã từ chối góp ý và gửi câu trả lời.' : 'Đã duyệt góp ý.');
    await loadFeedback();
  } catch (error) {
    unlock();
    errorBox.textContent = error.message;
  }
}

/* ==========================================================================
   6. Bắt sự kiện
   ========================================================================== */

sampleSearch.addEventListener('input', () => {
  state.sampleSearch = sampleSearch.value;
  renderSamples();
});
sampleType.addEventListener('change', () => {
  state.sampleType = sampleType.value;
  renderSamples();
});
sampleStatus.addEventListener('change', () => {
  state.sampleStatus = sampleStatus.value;
  renderSamples();
});

sampleBox.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (button && !button.disabled) handleSampleAction(button);
});
sampleBox.addEventListener('change', (event) => {
  if (event.target.matches('[data-visitor]')) handleSampleChange(event.target);
});

courseBox.addEventListener('click', (event) => {
  const button = event.target.closest('[data-course]');
  if (button) toggleCourse(button);
});
chapterList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-chapter-action]');
  if (button && !button.disabled) chapterAction(button);
});
addChapterButton.addEventListener('click', () => openChapterDialog(null));

accessBox.addEventListener('change', (event) => {
  if (event.target.matches('input[data-role]')) updateDirty();
});
saveAccessButton.addEventListener('click', () => saveAccess(saveAccessButton));
undoAccessButton.addEventListener('click', () => {
  restoreAccess();
  toast('Đã trả các ô về như đã lưu.', 'wait');
});

feedbackFilters.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-filter]');
  if (chip) setFeedbackFilter(chip.dataset.filter);
});
feedbackBox.addEventListener('click', (event) => {
  const button = event.target.closest('[data-feedback-action]');
  if (button && !button.disabled) handleFeedback(button);
});

/* ==========================================================================
   7. Mở trang
   ========================================================================== */

setupTabs();
// Địa chỉ không có ?tab= thì giữ nguyên địa chỉ (liên kết thông báo dẫn tới đây kỳ vọng URL sạch).
openTab(tabFromUrl(), { ask: false, remember: new URLSearchParams(location.search).has('tab') });
