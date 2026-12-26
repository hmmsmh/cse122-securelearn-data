/* Tình huống mô phỏng · pages/teacher/teacher-attack-scenario-build.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-11).

   Trang giữ hai bản của tình huống đang sửa:
     draft      bản nháp, mọi ô nhập sửa vào đây
     savedText  nội dung lúc vừa mở hoặc vừa lưu. Khác với draft nghĩa là còn thay đổi chưa lưu */
import { api } from '../api.js';
import { createSimulation } from '../modules/attack-sim.js';
import { currentUser } from '../modules/auth.js';
import { badge, confirmBox, escapeHtml, icon, renderState, toast } from '../modules/ui.js';
import { checkForm, maxLength, required, setFieldError } from '../modules/validate.js';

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
  renderStatusButton();
  $('#missing').innerHTML = '';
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
  if (name) setFieldError(form, name, ''); // đang sửa ô nào thì bỏ lỗi cũ của ô đó
});

/* ---------- 4. Các bước ---------- */
const MIN_STEPS = 3;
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

/** Vẽ lại thì nút vừa bấm bị thay bằng nút mới. Đưa con trỏ về nút cùng việc để bấm tiếp được bằng phím. */
function focusStep(index, action) {
  const card = $('#steps').children[index];
  const button = card?.querySelector(`[data-action="${action}"]:not(:disabled)`) ?? card?.querySelector('[data-action="toggle"]');
  (button ?? $('#add-step')).focus();
}

/**
 * Mọi lần đổi chỗ hay xóa bước đều đi qua đây.
 * `stopsAt` chỉ là số thứ tự: bước đổi chỗ mà số giữ nguyên thì phòng thủ sẽ chặn nhầm bước khác.
 * Cách làm: nhớ lấy chính bước đó, sửa danh sách, rồi hỏi lại bước đó đang đứng thứ mấy.
 */
function changeSteps(change) {
  const { control, inputs, steps } = draft;
  const owners = [control, ...inputs].filter((owner) => steps[owner.stopsAt - 1]); // đầu vào vô hại cũng có thể có chỗ dừng riêng
  const stopSteps = owners.map((owner) => steps[owner.stopsAt - 1]);
  change(steps);
  owners.forEach((owner, i) => {
    owner.stopsAt = steps.indexOf(stopSteps[i]) + 1 || undefined; // bước đã xóa thì indexOf trả về -1: không còn chỗ dừng
  });
  renderSteps();
}

function toggleStep(index) {
  const step = draft.steps[index];
  openStep = step === openStep ? null : step;
  renderSteps();
  focusStep(index, 'toggle');
}

function moveStep(index, target, action) {
  changeSteps((steps) => { [steps[index], steps[target]] = [steps[target], steps[index]]; });
  focusStep(target, action);
}

const isWritten = (step) => [step.title, step.data, step.attack, step.defense].some((text) => text.trim());

const confirmRemove = (step, index) => confirmBox({
  title: `Xóa bước ${index + 1}?`,
  text: `Nội dung đã viết ở bước “${stepName(step)}” sẽ mất.`,
  confirmLabel: 'Xóa bước',
  danger: true,
});

async function removeStep(index) {
  const step = draft.steps[index];
  const wasStopStep = index === draft.control.stopsAt - 1;
  if (isWritten(step) && !(await confirmRemove(step, index))) return;

  changeSteps((steps) => steps.splice(index, 1));
  if (wasStopStep && draft.steps.length) {
    setFieldError(form, 'stopsAt', 'Bước bị chặn vừa bị xóa. Chọn lại bước khác.');
    form.elements.stopsAt.focus();
  } else {
    focusStep(Math.min(index, draft.steps.length - 1), 'remove'); // xóa bước cuối thì về bước ngay trước
  }
}

$('#steps').addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const index = Number(button.closest('[data-index]').dataset.index);
  const { action } = button.dataset;
  if (action === 'toggle') toggleStep(index);
  if (action === 'up') moveStep(index, index - 1, action);
  if (action === 'down') moveStep(index, index + 1, action);
  if (action === 'remove') removeStep(index);
});

$('#add-step').addEventListener('click', () => {
  openStep = createStep();
  draft.steps.push(openStep);
  renderSteps();
  $('#step-title').focus();
});

/* ---------- 5. Lưu ---------- */

/** Ghi bản nháp, chưa đổi trạng thái. Trả về true nếu đã ghi xong. */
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
  if (draft.status === 'published' && !checkReady('Lớp đang dùng tình huống này nên chưa lưu được, còn thiếu:')) return;
  runWithLock($('#save-button'), async () => {
    if (!(await saveDraft())) return;
    await loadList();
    toast('Đã lưu tình huống.');
  });
});

/* ---------- 6. Mở cho lớp, vô hiệu hóa ---------- */
const STEP_TEXTS = { title: 'tên bước', data: 'dữ liệu máy đang thấy', attack: 'kẻ tấn công làm gì', defense: 'phòng thủ thế nào' };

/** Những chỗ còn thiếu để lớp dùng được. Mảng rỗng nghĩa là đã đủ. */
function findMissing() {
  const { steps, inputs, control } = draft;
  const missing = [];
  if (steps.length < MIN_STEPS || steps.length > MAX_STEPS) missing.push(`Cần từ ${MIN_STEPS} đến ${MAX_STEPS} bước, hiện có ${steps.length}.`);
  steps.forEach((step, index) => {
    const blanks = Object.keys(STEP_TEXTS).filter((part) => !step[part].trim());
    if (blanks.length) missing.push(`Bước ${index + 1}: chưa điền ${blanks.map((part) => STEP_TEXTS[part]).join(', ')}.`);
    if (step.from === step.to) missing.push(`Bước ${index + 1}: “Từ” và “Đến” đang trùng nhau.`);
  });
  if (steps.length && !steps[control.stopsAt - 1]) missing.push('Chưa chọn “Dừng ở bước”.');
  if (!inputs.some((input) => input.risky)) missing.push('Chưa có dữ liệu đầu vào nào nguy hiểm, nên cuộc tấn công không xảy ra.');
  return missing;
}

/** Đủ thì trả về true. Thiếu thì liệt kê từng chỗ ngay trên hàng nút. */
function checkReady(heading) {
  const missing = findMissing();
  $('#missing').innerHTML = missing.length === 0 ? '' : `
    <div class="callout tone-wait">${icon('triangle-alert')}
      <div><strong>${heading}</strong><ul>${missing.map((text) => `<li>${text}</li>`).join('')}</ul></div>
    </div>`;
  return missing.length === 0;
}

function renderStatusButton() {
  const isOpen = draft.status === 'published';
  $('#status-button').className = isOpen ? 'btn btn-danger' : 'btn';
  $('#status-button').innerHTML = isOpen ? `${icon('ban')}Vô hiệu hóa` : `${icon('circle-check')}Mở cho lớp`;
}

async function changeStatus(status) {
  await api.setStatus('attackScenarios', draft.id, status);
  draft.status = status;
  renderStatusButton();
  await loadList();
}

function openForClass() {
  if (!checkReady('Chưa mở được cho lớp, còn thiếu:')) return;
  runWithLock($('#status-button'), async () => {
    if (!(await saveDraft())) return; // lớp phải thấy đúng bản đang hiện trong form
    await changeStatus('published');
    toast('Đã mở cho lớp. Sinh viên chạy được ngay.');
  });
}

async function disableScenario() {
  const agreed = await confirmBox({
    title: 'Vô hiệu hóa tình huống này?',
    text: 'Sinh viên sẽ không thấy nó nữa. Kết quả các bạn đã chạy vẫn được giữ, bạn mở lại lúc nào cũng được.',
    confirmLabel: 'Vô hiệu hóa',
    danger: true,
  });
  if (!agreed) return;
  runWithLock($('#status-button'), async () => {
    await changeStatus('disabled');
    toast('Đã vô hiệu hóa tình huống.');
  });
}

$('#status-button').addEventListener('click', () => (draft.status === 'published' ? disableScenario() : openForClass()));

/* ---------- 7. Xem thử bản nháp ---------- */
const previewDialog = $('#preview-dialog');
let simulation = null;

/** Module mô phỏng gọi hàm này mỗi khi đổi bước. */
function showPreviewState({ index, total, result }) {
  const { control, outcomes } = draft;
  const note = { running: '', blocked: `“${control.label}” chặn ở bước này. ${outcomes.blocked}`, success: outcomes.success, safe: outcomes.safe }[result];
  $('#preview-result').textContent = `Bước ${index + 1}/${total}. ${note}`;

  const isFirst = index === 0;
  const isLast = result !== 'running' || index === total - 1;
  if (isLast && document.activeElement === $('#preview-next')) $('#preview-prev').focus(); // nút sắp bị khóa thì chuyển con trỏ trước
  if (isFirst && document.activeElement === $('#preview-prev')) $('#preview-next').focus();
  $('#preview-prev').disabled = isFirst;
  $('#preview-next').disabled = isLast;
}

function startPreview() {
  simulation?.stop();
  simulation = createSimulation($('#preview-stage'), draft, { inputId: $('#preview-input').value, defense: true, onChange: showPreviewState });
  showPreviewState(simulation.state());
}

function openPreview() {
  const { steps, control, inputs, inputLabel } = draft;
  if (!steps.length) {
    toast('Thêm ít nhất một bước rồi mới xem thử được.', 'wait');
    return;
  }
  setFieldError(form, 'stopsAt', steps[control.stopsAt - 1] ? '' : 'Chọn bước mà biện pháp phòng thủ chặn lại.');
  if (!steps[control.stopsAt - 1]) {
    form.elements.stopsAt.focus();
    return;
  }
  const risky = inputs.find((input) => input.risky) ?? inputs[0]; // chọn sẵn đầu vào nguy hiểm để thấy phòng thủ làm việc
  $('#preview-control').textContent = `Đang bật phòng thủ: ${control.label}, chặn ở bước ${control.stopsAt}.`;
  $('#preview-label').textContent = inputLabel;
  $('#preview-input').innerHTML = optionsHtml(inputs.map((input) => [input.id, `${input.label}: ${input.value}`]), risky.id);
  previewDialog.showModal();
  startPreview();
}

$('#preview-button').addEventListener('click', openPreview);
$('#preview-input').addEventListener('change', startPreview);
$('#preview-prev').addEventListener('click', () => simulation.prev());
$('#preview-next').addEventListener('click', () => simulation.next());
$('#preview-close').addEventListener('click', () => previewDialog.close());
previewDialog.addEventListener('close', () => simulation.stop()); // đóng bằng Esc cũng dừng

/* ---------- 8. Tình huống mới ---------- */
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
