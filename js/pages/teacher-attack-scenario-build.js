/* Tình huống mô phỏng · pages/teacher/teacher-attack-scenario-build.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-11).

   Trang giữ hai bản của tình huống đang sửa:
     draft      bản nháp, mọi ô nhập sửa vào đây
     savedText  nội dung lúc vừa mở hoặc vừa lưu. Khác với draft nghĩa là còn thay đổi chưa lưu */
import { api } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { badge, confirmBox, escapeHtml, icon, renderState, toast } from '../modules/ui.js';
import { checkForm, maxLength, required } from '../modules/validate.js';

const $ = (selector) => document.querySelector(selector);
const user = currentUser();
const form = $('#scenario-form');

const TYPES = ['SQL Injection', 'Phishing', 'Brute-force', 'XSS', 'Nghe lén'];
const LEVELS = ['Cơ bản', 'Trung bình'];

let scenarios = []; // danh sách đang hiện bên trái, đúng như đã lưu
let filter = ''; // trạng thái đang lọc, để trống là tất cả
let draft = null;
let openStep = null; // bước đang mở để sửa, mỗi lúc chỉ một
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
  openStep = draft.steps[draft.control.stopsAt - 1] ?? null; // mở sẵn bước bị chặn, phần quan trọng nhất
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
  renderSteps();
  checkForm(form, { title: [], controlLabel: [], stopsAt: [] }); // xóa lỗi còn sót của tình huống trước
}

function renderStopsAt() {
  const steps = draft.steps.map((step, index) => [index + 1, `Bước ${index + 1}`]);
  form.elements.stopsAt.innerHTML = optionsHtml([['', 'Chọn bước'], ...steps], draft.control.stopsAt);
}

form.addEventListener('input', (event) => {
  const { name, value, dataset } = event.target;
  if (dataset.step) editOpenStep(dataset.step, value);
  else if (name === 'controlLabel') draft.control.label = value;
  else if (name === 'stopsAt') draft.control.stopsAt = Number(value);
  else draft[name] = value; // title, type, level
});

/* ---------- 4. Các bước ---------- */
const MAX_STEPS = 8;
const stepName = (step) => step.title.trim() || 'Bước chưa đặt tên';

function moveButton(action, iconName, label, isDisabled = false) {
  return `<button class="btn btn-ghost btn-icon" type="button" data-action="${action}" aria-label="${label}"${isDisabled ? ' disabled' : ''}>${icon(iconName)}</button>`;
}

function stepCard(step, index) {
  const number = index + 1;
  const isOpen = step === openStep;
  return `
    <li class="step-card" data-index="${index}">
      <div class="step-head">
        <span class="mono muted" aria-hidden="true">${number}</span>
        <button class="step-toggle" type="button" data-action="toggle" aria-expanded="${isOpen}"><span class="visually-hidden">Bước ${number}: </span><strong>${escapeHtml(stepName(step))}</strong></button>
        <span class="step-moves">
          ${moveButton('up', 'arrow-up', `Đưa bước ${number} lên`, index === 0)}
          ${moveButton('down', 'arrow-down', `Đưa bước ${number} xuống`, number === draft.steps.length)}
          ${moveButton('remove', 'trash-2', `Xóa bước ${number}`)}
        </span>
        ${icon(isOpen ? 'chevron-up' : 'chevron-down')}
      </div>
      ${isOpen ? stepFields(step) : ''}
    </li>`;
}

/** Các ô của bước đang mở. Mỗi lúc chỉ một bước mở nên id không bị trùng. */
function stepFields(step) {
  const places = draft.nodes.map((node) => [node.id, node.label]);
  return `
    <div class="step-body form-2">
      <div class="field wide">
        <label class="required" for="step-title">Tên bước</label>
        <input class="input" type="text" id="step-title" data-step="title" value="${escapeHtml(step.title)}">
      </div>
      <div class="field">
        <label class="required" for="step-from">Từ</label>
        <select class="input" id="step-from" data-step="from">${optionsHtml(places, step.from)}</select>
      </div>
      <div class="field">
        <label class="required" for="step-to">Đến</label>
        <select class="input" id="step-to" data-step="to">${optionsHtml(places, step.to)}</select>
      </div>
      <div class="field wide">
        <label class="required" for="step-data">Dữ liệu máy đang thấy</label>
        <textarea class="input step-data" id="step-data" data-step="data" rows="2" aria-describedby="step-data-hint">${escapeHtml(step.data)}</textarea>
        <p class="hint" id="step-data-hint">Viết {input} ở chỗ cần chèn dữ liệu sinh viên chọn.</p>
      </div>
      <div class="field">
        <label class="required" for="step-attack">Kẻ tấn công làm gì</label>
        <textarea class="input" id="step-attack" data-step="attack">${escapeHtml(step.attack)}</textarea>
      </div>
      <div class="field">
        <label class="required" for="step-defense">Phòng thủ thế nào</label>
        <textarea class="input" id="step-defense" data-step="defense">${escapeHtml(step.defense)}</textarea>
      </div>
    </div>`;
}

function renderSteps() {
  const count = draft.steps.length;
  $('#step-count').textContent = `${count} bước`;
  $('#steps').innerHTML = draft.steps.map(stepCard).join('');
  $('#add-step').disabled = count >= MAX_STEPS;
  renderStopsAt();
}

/** Gõ vào ô nào thì sửa đúng phần đó của bước đang mở. Không vẽ lại thẻ, vì vẽ lại sẽ mất con trỏ. */
function editOpenStep(part, value) {
  openStep[part] = value;
  if (part === 'title') $('#steps [aria-expanded="true"] strong').textContent = stepName(openStep);
}

/** Bước mới nối tiếp bước trước: đi từ nơi bước trước vừa tới sang điểm kế bên trên sơ đồ. */
function createStep() {
  const { nodes, steps } = draft;
  const from = Math.max(0, nodes.findIndex((node) => node.id === steps.at(-1)?.to));
  const to = from + 1 < nodes.length ? from + 1 : from - 1;
  return { title: '', from: nodes[from].id, to: nodes[to].id, data: '', attack: '', defense: '' };
}

function swapSteps(first, second) {
  const { steps } = draft;
  [steps[first], steps[second]] = [steps[second], steps[first]];
}

const isWritten = (step) => [step.title, step.data, step.attack, step.defense].some((text) => text.trim());

async function removeStep(index) {
  const step = draft.steps[index];
  const agreed = !isWritten(step) || await confirmBox({
    title: `Xóa bước ${index + 1}?`,
    text: `Nội dung đã viết ở bước “${stepName(step)}” sẽ mất.`,
    confirmLabel: 'Xóa bước',
    danger: true,
  });
  if (!agreed) return false;
  draft.steps.splice(index, 1);
  return true;
}

/** Vẽ lại thì nút vừa bấm bị thay bằng nút mới. Đưa con trỏ về nút cùng việc để bấm tiếp được bằng phím. */
function focusStep(index, action) {
  const card = $('#steps').children[index];
  const button = card?.querySelector(`[data-action="${action}"]:not(:disabled)`) ?? card?.querySelector('[data-action="toggle"]');
  (button ?? $('#add-step')).focus();
}

$('#steps').addEventListener('click', async (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { action } = button.dataset;
  const index = Number(button.closest('[data-index]').dataset.index);
  let focusIndex = index;

  if (action === 'toggle') {
    openStep = draft.steps[index] === openStep ? null : draft.steps[index];
  } else if (action === 'remove') {
    if (!(await removeStep(index))) return;
    focusIndex = Math.min(index, draft.steps.length - 1); // xóa bước cuối thì về bước ngay trước
  } else {
    focusIndex = action === 'up' ? index - 1 : index + 1;
    swapSteps(index, focusIndex);
  }
  renderSteps();
  focusStep(focusIndex, action);
});

$('#add-step').addEventListener('click', () => {
  openStep = createStep();
  draft.steps.push(openStep);
  renderSteps();
  $('#step-title').focus();
});

/* ---------- 5. Lưu ---------- */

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

/* ---------- 6. Tình huống mới ---------- */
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
