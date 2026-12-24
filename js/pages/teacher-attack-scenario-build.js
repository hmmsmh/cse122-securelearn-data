/* Tình huống mô phỏng · pages/teacher/teacher-attack-scenario-build.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-11).

   Trang giữ hai bản của tình huống đang sửa:
     draft      bản nháp, mọi ô nhập sửa vào đây
     savedText  nội dung lúc vừa mở hoặc vừa lưu. Khác với draft nghĩa là còn thay đổi chưa lưu */
import { api } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { badge, confirmBox, escapeHtml, renderState, toast } from '../modules/ui.js';
import { checkForm, maxLength, required } from '../modules/validate.js';

const $ = (selector) => document.querySelector(selector);
const user = currentUser();
const form = $('#scenario-form');

const TYPES = ['SQL Injection', 'Phishing', 'Brute-force', 'XSS', 'Nghe lén'];
const LEVELS = ['Cơ bản', 'Trung bình'];

let scenarios = []; // danh sách đang hiện bên trái, đúng như đã lưu
let filter = ''; // trạng thái đang lọc, để trống là tất cả
let draft = null;
let savedText = '';

/** Các <option> của một ô chọn. Mỗi phần tử là [giá trị, chữ hiện ra]. */
const optionsHtml = (items, selected) =>
  items.map(([value, label]) => `<option value="${escapeHtml(value)}"${value === selected ? ' selected' : ''}>${escapeHtml(label)}</option>`).join('');

/* ---------- 1. Danh sách ---------- */
function itemHtml(item) {
  const isCurrent = item.id === draft?.id;
  return `
    <li>
      <button class="pick" type="button" data-id="${item.id}"${isCurrent ? ' aria-current="true"' : ''}>
        <strong>${escapeHtml(item.title)}</strong>
        <span class="pick-info"><span class="small muted">${escapeHtml(item.type)}, ${item.steps.length} bước</span>${badge(item.status)}</span>
      </button>
    </li>`;
}

function renderList() {
  const box = $('#scenario-list');
  if (scenarios.length) {
    box.innerHTML = `<ul class="pick-list">${scenarios.map(itemHtml).join('')}</ul>`;
  } else if (filter || $('#search').value.trim()) {
    renderState(box, 'empty', { title: 'Không có tình huống nào khớp', text: 'Đổi từ khóa hoặc bấm “Tất cả”.' });
  } else {
    renderState(box, 'empty', { title: 'Chưa có tình huống nào', text: 'Bấm “Tình huống mới” để dựng kịch bản đầu tiên.' });
  }
}

async function loadList() {
  const search = $('#search').value;
  const status = filter;
  if (!scenarios.length) renderState($('#scenario-list'), 'loading');
  try {
    const rows = await api.list('attackScenarios', { where: { status }, search, searchIn: ['title', 'type'], sort: 'id' });
    if (search !== $('#search').value || status !== filter) return; // đã gõ tiếp hoặc đổi bộ lọc, kết quả này cũ rồi
    scenarios = rows;
    renderList();
  } catch (error) {
    renderState($('#scenario-list'), 'error', { text: error.message, onRetry: loadList });
  }
}

function setFilter(status) {
  filter = status;
  document.querySelectorAll('#filters .chip').forEach((chip) => {
    chip.setAttribute('aria-pressed', String(chip.dataset.status === filter));
  });
}

$('#search').addEventListener('input', loadList);
$('#filters').addEventListener('click', (event) => {
  const chip = event.target.closest('[data-status]');
  if (!chip) return;
  setFilter(chip.dataset.status);
  loadList();
});
$('#scenario-list').addEventListener('click', async (event) => {
  const button = event.target.closest('[data-id]');
  if (!button || Number(button.dataset.id) === draft?.id) return;
  if (await canLeaveDraft()) openScenario(scenarios.find((item) => item.id === Number(button.dataset.id)));
});

/* ---------- 2. Bản nháp ---------- */

/** Phần giảng viên sửa được trong form. Không có `status`, vì trạng thái chỉ đổi bằng nút riêng. */
function editablePart() {
  const { title, type, level, control, inputs, steps } = draft;
  return { title, type, level, control, inputs, steps };
}

const isChanged = () => draft !== null && JSON.stringify(editablePart()) !== savedText;

/** Còn thay đổi chưa lưu thì hỏi. Trả về true nếu được phép bỏ. */
async function canLeaveDraft() {
  if (!isChanged()) return true;
  return confirmBox({
    title: 'Bỏ thay đổi chưa lưu?',
    text: `Bạn đã sửa “${draft.title}” nhưng chưa bấm “Lưu thay đổi”.`,
    confirmLabel: 'Bỏ thay đổi',
    danger: true,
  });
}
window.addEventListener('beforeunload', (event) => {
  if (isChanged()) event.preventDefault(); // trình duyệt tự hỏi, trang không đổi được câu chữ
});

function openScenario(scenario) {
  draft = structuredClone(scenario); // chép sâu: sửa bản nháp không đụng tới danh sách bên trái
  savedText = JSON.stringify(editablePart());
  $('#editor-state').innerHTML = '';
  form.hidden = false;
  renderList();
  renderForm();
  $('#editor').focus({ preventScroll: true });
  if (matchMedia('(max-width: 1024px)').matches) $('#editor').scrollIntoView(); // màn hẹp thì form nằm dưới danh sách
}

/* ---------- 3. Form ---------- */
function renderForm() {
  form.elements.title.value = draft.title;
  form.elements.type.innerHTML = optionsHtml(TYPES.map((type) => [type, type]), draft.type);
  form.elements.level.innerHTML = optionsHtml(LEVELS.map((level) => [level, level]), draft.level);
  form.elements.controlLabel.value = draft.control.label;
  renderStopsAt();
  checkForm(form, { title: [], controlLabel: [], stopsAt: [] }); // xóa lỗi còn sót của tình huống trước
}

function renderStopsAt() {
  const steps = draft.steps.map((step, index) => [index + 1, `Bước ${index + 1}`]);
  form.elements.stopsAt.innerHTML = optionsHtml([['', 'Chọn bước'], ...steps], draft.control.stopsAt);
}

form.addEventListener('input', (event) => {
  const { name, value } = event.target;
  if (name === 'controlLabel') draft.control.label = value;
  else if (name === 'stopsAt') draft.control.stopsAt = Number(value);
  else draft[name] = value; // title, type, level
});

/** Ghi bản nháp. Trả về true nếu đã ghi xong. */
async function saveDraft() {
  const { ok } = checkForm(form, {
    title: [required('Đặt tên cho tình huống.'), maxLength(80)],
    controlLabel: [required('Nhập biện pháp phòng thủ.')],
  });
  if (!ok) return false;
  const changes = editablePart();
  const text = JSON.stringify(changes);
  await api.update('attackScenarios', draft.id, changes);
  savedText = text;
  await loadList();
  return true;
}

/** Khóa hàng nút trong lúc chờ để không ghi hai lần. Lỗi thì báo, chữ đã gõ vẫn còn trong form. */
async function runWithLock(button, work) {
  const buttons = form.querySelectorAll('.form-actions .btn');
  buttons.forEach((item) => { item.disabled = true; });
  try {
    await work();
  } catch (error) {
    toast(error.message, 'attack');
  }
  buttons.forEach((item) => { item.disabled = false; });
  if (document.activeElement === document.body) button.focus(); // nút bị khóa thì mất con trỏ, trả lại
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  runWithLock($('#save-button'), async () => {
    if (await saveDraft()) toast('Đã lưu tình huống.');
  });
});

/* ---------- 4. Tình huống mới ---------- */
const newDialog = $('#new-dialog');
const newForm = $('#new-form');

$('#new-button').addEventListener('click', async () => {
  if (!(await canLeaveDraft())) return;
  newForm.reset();
  $('#newType').innerHTML = optionsHtml(TYPES.map((type) => [type, type]));
  checkForm(newForm, { newTitle: [] });
  $('#new-error').textContent = '';
  newDialog.showModal();
});
$('#new-cancel').addEventListener('click', () => newDialog.close());

/** Chép sơ đồ, đầu vào, phòng thủ từ tình huống đầu tiên cùng loại, nhờ vậy viết xong bước là chạy thử được ngay. */
async function createScenario(title, type) {
  const [sample] = await api.list('attackScenarios', { where: { type }, sort: 'id' });
  if (!sample) throw new Error('Chưa có tình huống nào thuộc loại này để chép sơ đồ.');
  const { chapterId, level, summary, nodes, inputLabel, inputs, control, outcomes } = sample;
  return api.create('attackScenarios', {
    type, title, chapterId, level, status: 'draft', isPublicSample: false, createdBy: user.id,
    summary, nodes, inputLabel, inputs, control, outcomes, steps: [],
  });
}

newForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const { ok, values } = checkForm(newForm, { newTitle: [required('Đặt tên cho tình huống.'), maxLength(80)] });
  if (!ok) return;
  $('#new-submit').disabled = true;
  try {
    const created = await createScenario(values.newTitle.trim(), values.newType);
    newDialog.close();
    setFilter(''); // bỏ lọc để thấy tình huống vừa tạo trong danh sách
    $('#search').value = '';
    await loadList();
    openScenario(created);
    toast('Đã tạo bản nháp. Viết từ 3 đến 8 bước rồi xem thử.');
  } catch (error) {
    $('#new-error').textContent = error.message; // thông báo nổi nằm dưới hộp thoại nên báo ngay trong hộp
  }
  $('#new-submit').disabled = false;
});

/* ---------- Mở trang ---------- */
if (user) { // chưa đăng nhập thì js/main.js đang chuyển sang trang đăng nhập
  renderState($('#editor-state'), 'empty', { title: 'Chọn một tình huống để sửa', text: 'Hoặc bấm “Tình huống mới” để dựng kịch bản từ đầu.' });
  loadList();
}
