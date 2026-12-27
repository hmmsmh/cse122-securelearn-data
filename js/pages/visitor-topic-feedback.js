import { api } from '../api.js';
import { checkForm, maxLength, minLength, required } from '../modules/validate.js';
import { badge, escapeHtml, formatDate, renderState, toast } from '../modules/ui.js';

const form = document.querySelector('#feedback-form');
const listBox = document.querySelector('#feedback-list');
const reasonInput = form.elements.reason;
const reasonCount = document.querySelector('#reason-count');
const submitButton = form.querySelector('[type="submit"]');
let feedbackRows = [];
let activeFilter = 'all';

const rules = {
  name: [maxLength(40)],
  attackType: [required('Chọn loại tấn công.')],
  topic: [required('Nhập chủ đề.'), minLength(5), maxLength(80)],
  reason: [required('Nhập lý do.'), minLength(20), maxLength(300)],
};

function updateReasonCount() {
  reasonCount.textContent = `${reasonInput.value.length}/300 ký tự, tối thiểu 20`;
}

function visibleRows() {
  return activeFilter === 'all' ? feedbackRows : feedbackRows.filter((row) => row.status === activeFilter);
}

function renderFeedback() {
  const rows = visibleRows();
  if (!rows.length) {
    renderState(listBox, 'empty', { title: 'Chưa có góp ý trong bộ lọc này', text: 'Chọn bộ lọc khác hoặc gửi góp ý đầu tiên.' });
    return;
  }

  listBox.innerHTML = rows.map((row) => `
    <article class="feedback-row">
      <div>
        <h3>${escapeHtml(row.topic)}</h3>
        <p class="feedback-meta">${escapeHtml(row.name || 'Khách')}, ${escapeHtml(formatDate(row.createdAt))}</p>
        ${row.reply ? `<p class="feedback-reply">${escapeHtml(row.reply)}</p>` : ''}
      </div>
      ${badge(row.status)}
    </article>
  `).join('');
}

async function loadFeedback() {
  renderState(listBox, 'loading');
  try {
    feedbackRows = await api.list('topicFeedbacks', { sort: '-createdAt' });
    renderFeedback();
  } catch (error) {
    renderState(listBox, 'error', { text: error.message, onRetry: loadFeedback });
  }
}

function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll('[data-filter]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
  renderFeedback();
}

async function handleSubmit(event) {
  event.preventDefault();
  const result = checkForm(form, rules);
  if (!result.ok) return;

  submitButton.disabled = true;
  try {
    const feedback = await api.create('topicFeedbacks', {
      name: result.values.name.trim() || 'Khách',
      topic: result.values.topic.trim(),
      attackType: result.values.attackType,
      reason: result.values.reason.trim(),
      status: 'pending',
      reply: '',
    });
    // Góp ý đã lưu. Báo cho quản trị viên mà hỏng thì bỏ qua, nếu báo lỗi ở đây người dùng sẽ gửi lại và bị trùng.
    await api.create('notifications', {
      userId: 1,
      title: 'Góp ý chủ đề mới',
      body: feedback.topic,
      link: 'pages/admin/admin-scenario-config.html',
      read: false,
    }).catch(() => {});
    feedbackRows = [feedback, ...feedbackRows];
    form.reset();
    updateReasonCount();
    setFilter('all');
    toast('Đã gửi góp ý. Quản trị viên sẽ xem sớm.', 'defense');
  } catch (error) {
    toast(`Không gửi được góp ý: ${error.message}`, 'attack');
  } finally {
    submitButton.disabled = false;
  }
}

document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => setFilter(button.dataset.filter)));
reasonInput.addEventListener('input', updateReasonCount);
form.addEventListener('submit', handleSubmit);
updateReasonCount();
loadFeedback();
