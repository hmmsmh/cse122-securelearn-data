/* Chấm bài · pages/teacher/teacher-grading.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-12).

   Cột trái là các bài nộp của trạng thái đang chọn, cột phải là bài đang mở. */
import { api } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { renderMessage } from '../modules/awareness.js';
import { STATUS, badge, escapeHtml, formatDate, formatNumber, icon, renderState, toast } from '../modules/ui.js';

const $ = (selector) => document.querySelector(selector);
const user = currentUser();

let submissions = []; // mọi bài nộp, mới nhất đứng trước
let users, chapters, questions; // ba Map để tra theo id: users.get(6) là Lê Gia Khánh
let filter = 'pending'; // trạng thái đang chọn ở hàng chip
let current = null; // bài đang mở

/* ---------- 1. Danh sách bên trái ---------- */
const withStatus = (status) => submissions.filter((submission) => submission.status === status);

/** Bài đã chấm thì ghi điểm giảng viên cho, bài chưa chấm thì ghi điểm tự động. */
const scoreText = ({ score, autoScore }) => (score === null ? `tự động ${formatNumber(autoScore)} điểm` : `${formatNumber(score)} điểm`);

function itemHtml(submission) {
  const isCurrent = submission === current;
  return `
    <li>
      <button class="pick" type="button" data-id="${submission.id}"${isCurrent ? ' aria-current="true"' : ''}>
        <span class="pick-info"><strong>${escapeHtml(users.get(submission.studentId).name)}</strong><span class="small muted">${formatDate(submission.submittedAt)}</span></span>
        <span class="small">${escapeHtml(chapters.get(submission.chapterId).title)}, ${scoreText(submission)}</span>
      </button>
    </li>`;
}

function renderList() {
  document.querySelectorAll('#filters .chip').forEach((chip) => {
    const { status } = chip.dataset;
    chip.setAttribute('aria-pressed', String(status === filter));
    chip.querySelector('span').textContent = withStatus(status).length;
  });
  const items = withStatus(filter);
  $('#submission-list').innerHTML = items.length ? `<ul class="pick-list">${items.map(itemHtml).join('')}</ul>` : '';
}

$('#filters').addEventListener('click', (event) => {
  const chip = event.target.closest('[data-status]');
  if (chip && chip.dataset.status !== filter) openFilter(chip.dataset.status);
});

$('#submission-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-id]');
  if (!button) return;
  openSubmission(submissions.find((submission) => submission.id === Number(button.dataset.id)));
  focusDetail();
});

/* ---------- 2. Bài đang mở bên phải ---------- */
function headHtml({ studentId, chapterId, submittedAt, status, gradedBy, gradedAt }) {
  const chapter = chapters.get(chapterId);
  const gradedText = gradedBy ? ` ${escapeHtml(users.get(gradedBy).name)} chấm lúc ${formatDate(gradedAt)}.` : '';
  return `
    <div>
      <h2>${escapeHtml(users.get(studentId).name)}</h2>
      <p class="muted">Chương ${chapter.order}, ${escapeHtml(chapter.title)}. Nộp lúc ${formatDate(submittedAt)}.${gradedText}</p>
    </div>
    ${badge(status)}`;
}

function answerRow({ questionId, choice, correct }) {
  const question = questions.get(questionId);
  return `
    <tr>
      <th scope="row" data-label="Tình huống"><button class="link-button" type="button" data-question="${questionId}">${escapeHtml(question.scenario)}</button></th>
      <td data-label="Sinh viên chọn" class="nowrap">${escapeHtml(choice)}</td>
      <td data-label="Đáp án" class="nowrap">${escapeHtml(question.answer)}</td>
      <td data-label="Kết quả"><span class="result ${correct ? 'is-right' : 'is-wrong'}">${icon(correct ? 'circle-check' : 'circle-x')}${correct ? 'Đúng' : 'Sai'}</span></td>
    </tr>`;
}

function renderDetail() {
  $('#detail-state').innerHTML = '';
  $('#submission').hidden = !current;
  if (!current) {
    renderNothing();
    return;
  }
  $('#submission-head').innerHTML = headHtml(current);
  $('#answers').innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th scope="col">Tình huống</th><th scope="col">Sinh viên chọn</th><th scope="col">Đáp án</th><th scope="col">Kết quả</th></tr></thead>
        <tbody>${current.answers.map(answerRow).join('')}</tbody>
      </table>
    </div>`;
  $('#reflection').textContent = current.reflection;
}

function renderNothing() {
  const text = filter === 'pending'
    ? { title: 'Không còn bài nào chờ chấm', text: 'Bài mới nộp sẽ hiện ở đây.' }
    : { title: `Không có bài nào ở mục “${STATUS[filter][0]}”`, text: 'Chọn mục khác ở trên để xem.' };
  renderState($('#detail-state'), 'empty', text);
}

function openSubmission(submission) {
  current = submission;
  renderList();
  renderDetail();
}

/** Đổi trạng thái đang xem và mở luôn bài đầu tiên của trạng thái đó. */
function openFilter(status) {
  filter = status;
  openSubmission(withStatus(status)[0] ?? null);
}

/** Đưa con trỏ tới bài vừa mở. Đầu bài đang bị khuất thì cuộn tới, đang thấy thì đứng yên. */
function focusDetail() {
  const detail = $('#detail');
  detail.focus({ preventScroll: true });
  const { top } = detail.getBoundingClientRect();
  const topbarHeight = $('.topbar').offsetHeight;
  if (top < topbarHeight || top > window.innerHeight / 2) detail.scrollIntoView();
}

/* Bấm tên tình huống: xem lại đúng email, tin nhắn mà sinh viên đã đọc, có ghim các dấu hiệu */
$('#answers').addEventListener('click', (event) => {
  const button = event.target.closest('[data-question]');
  if (!button) return;
  const question = questions.get(Number(button.dataset.question));
  $('#question-title').textContent = question.scenario;
  renderMessage($('#question-preview'), question, { reveal: true });
  $('#question-dialog').showModal();
});

/* ---------- 3. Mở trang ---------- */
const byId = (rows) => new Map(rows.map((row) => [row.id, row]));

async function load() {
  renderState($('#page-state'), 'loading');
  try {
    const [submissionRows, userRows, chapterRows, questionRows] = await Promise.all([
      api.list('submissions', { sort: '-submittedAt' }),
      api.list('users'),
      api.list('chapters'),
      api.list('awarenessQuestions'),
    ]);
    submissions = submissionRows;
    users = byId(userRows);
    chapters = byId(chapterRows);
    questions = byId(questionRows);
  } catch (error) {
    renderState($('#page-state'), 'error', { text: error.message, onRetry: load });
    return;
  }
  $('#page-state').innerHTML = '';
  $('#grading').hidden = false;
  openFirst();
}

/** ?submission=6 mở thẳng bài 6. Bảng điều khiển giảng viên dẫn tới đây. Không ghi gì thì mở bài chờ đầu tiên. */
function openFirst() {
  const id = Number(new URLSearchParams(location.search).get('submission'));
  const linked = submissions.find((submission) => submission.id === id);
  if (id && !linked) toast('Không tìm thấy bài nộp này.', 'attack');
  if (linked) {
    filter = linked.status;
    openSubmission(linked);
  } else {
    openFilter('pending');
  }
}

if (user) load(); // chưa đăng nhập thì js/main.js đang chuyển sang trang đăng nhập
