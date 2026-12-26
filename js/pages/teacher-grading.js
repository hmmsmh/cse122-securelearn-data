/* Chấm bài · pages/teacher/teacher-grading.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-12).

   Cột trái là các bài nộp của trạng thái đang chọn, cột phải là bài đang mở và form chấm.
   Lưu xong thì sửa luôn bài đó trong mảng submissions rồi vẽ lại, không phải tải lại từ đầu. */
import { api } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { renderMessage } from '../modules/awareness.js';
import { STATUS, badge, confirmBox, escapeHtml, formatDate, formatNumber, icon, renderState, toast } from '../modules/ui.js';
import { checkForm, inRange, minLength, required, setFieldError } from '../modules/validate.js';

const $ = (selector) => document.querySelector(selector);
const user = currentUser();
const form = $('#grade-form');
const PASS_SCORE = 5; // từ điểm này trở lên thì gợi ý Đạt. Đổi số này thì sửa cả câu gợi ý trong tệp HTML

let submissions = []; // mọi bài nộp, mới nhất đứng trước
let users, chapters, questions; // ba Map để tra theo id: users.get(6) là Lê Gia Khánh
let filter = 'pending'; // trạng thái đang chọn ở hàng chip
let current = null; // bài đang mở
let openedText = ''; // nội dung form lúc vừa mở hoặc vừa lưu. Khác lúc này nghĩa là còn điểm, nhận xét chưa lưu

const studentName = (submission) => users.get(submission.studentId).name;

/* ---------- 1. Danh sách bên trái ---------- */
const withStatus = (status) => submissions.filter((submission) => submission.status === status);

/** Bài đã chấm thì ghi điểm giảng viên cho, bài chưa chấm thì ghi điểm tự động. */
const scoreText = ({ score, autoScore }) => (score === null ? `tự động ${formatNumber(autoScore)} điểm` : `${formatNumber(score)} điểm`);

function itemHtml(submission) {
  const isCurrent = submission === current;
  return `
    <li>
      <button class="pick" type="button" data-id="${submission.id}"${isCurrent ? ' aria-current="true"' : ''}>
        <span class="pick-info"><strong>${escapeHtml(studentName(submission))}</strong><span class="small muted">${formatDate(submission.submittedAt)}</span></span>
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

$('#filters').addEventListener('click', async (event) => {
  const chip = event.target.closest('[data-status]');
  if (!chip || chip.dataset.status === filter) return;
  if (await canLeave()) openFilter(chip.dataset.status);
});

$('#submission-list').addEventListener('click', async (event) => {
  const button = event.target.closest('[data-id]');
  if (!button) return;
  const submission = submissions.find((item) => item.id === Number(button.dataset.id));
  if (submission !== current) {
    if (!(await canLeave())) return;
    openSubmission(submission);
  }
  focusDetail();
});

/* ---------- 2. Bài đang mở bên phải ---------- */
function headHtml(submission) {
  const { submittedAt, status, gradedBy, gradedAt } = submission;
  const chapter = chapters.get(submission.chapterId);
  const gradedText = gradedBy ? ` ${escapeHtml(users.get(gradedBy).name)} chấm lúc ${formatDate(gradedAt)}.` : '';
  return `
    <div>
      <h2>${escapeHtml(studentName(submission))}</h2>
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
  $('#detail').setAttribute('aria-label', `Bài của ${studentName(current)}`);
  $('#submission-head').innerHTML = headHtml(current);
  $('#answers').innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th scope="col">Tình huống</th><th scope="col">Sinh viên chọn</th><th scope="col">Đáp án</th><th scope="col">Kết quả</th></tr></thead>
        <tbody>${current.answers.map(answerRow).join('')}</tbody>
      </table>
    </div>`;
  $('#reflection').textContent = current.reflection;
  renderForm();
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

/* ---------- 3. Form chấm ---------- */
const RULES = {
  score: [required('Nhập điểm từ 0 đến 10.'), inRange(0, 10)],
  result: [required('Chọn Đạt hoặc Chưa đạt.')],
  feedback: [minLength(10)],
};

const toNumber = (text) => Number(text.replace(',', '.')); // 6,5 → 6.5, vì Number() chỉ hiểu dấu chấm
const readForm = () => Object.fromEntries(new FormData(form)); // { score, result, feedback } đúng như đang gõ
const isChanged = () => current !== null && JSON.stringify(readForm()) !== openedText;

/** Bài chờ chấm: form trống, hai nút. Bài đã chấm: điền sẵn điểm cũ, một nút “Sửa điểm”. Bài đã hủy: không có form. */
function renderForm() {
  const isPending = current.status === 'pending';
  const isCancelled = current.status === 'cancelled';
  $('#cancelled-note').hidden = !isCancelled;
  form.hidden = isCancelled;
  form.reset();
  Object.keys(RULES).forEach((name) => setFieldError(form, name, '')); // lỗi còn sót của bài trước
  if (!isPending && !isCancelled) {
    form.elements.score.value = formatNumber(current.score);
    form.elements.result.value = current.status;
    form.elements.feedback.value = current.feedback;
  }
  $('#score-hint').textContent = `Điểm tự động: ${formatNumber(current.autoScore)}. Nhập từ 0 đến 10.`;
  $('#save-next').hidden = !isPending;
  $('#save').textContent = isPending ? 'Lưu' : 'Sửa điểm';
  $('#save').classList.toggle('btn-primary', !isPending);
  openedText = JSON.stringify(readForm());
}

/** Còn điểm hoặc nhận xét chưa lưu thì hỏi. Trả về true nếu được phép bỏ. */
async function canLeave() {
  if (!isChanged()) return true;
  return confirmBox({
    title: 'Bỏ phần chấm chưa lưu?',
    text: `Điểm và nhận xét bạn vừa gõ cho ${studentName(current)} sẽ mất.`,
    confirmLabel: 'Bỏ phần chấm',
    danger: true,
  });
}
window.addEventListener('beforeunload', (event) => {
  if (isChanged()) event.preventDefault(); // tải lại trang thì trình duyệt hỏi
});

/** Gõ điểm hợp lệ thì chọn sẵn Đạt hoặc Chưa đạt. Giảng viên vẫn bấm đổi được. */
function suggestResult(text) {
  const isValid = RULES.score.every((check) => check(text) === '');
  if (!isValid) return;
  form.elements.result.value = toNumber(text) >= PASS_SCORE ? 'passed' : 'failed';
  setFieldError(form, 'result', '');
}

form.addEventListener('input', ({ target }) => {
  setFieldError(form, target.name, '');
  if (target.name === 'score') suggestResult(target.value);
});

/* ---------- 4. Lưu điểm và báo cho sinh viên ---------- */
async function saveGrade({ score, result, feedback }) {
  const latest = await api.get('submissions', current.id);
  if (latest.status === 'cancelled') throw new Error('Sinh viên vừa hủy bài này nên không lưu điểm. Tải lại trang để cập nhật danh sách.');
  const saved = await api.update('submissions', current.id, {
    score: toNumber(score),
    feedback: feedback.trim(),
    status: result,
    gradedBy: user.id,
    gradedAt: new Date().toISOString(),
  });
  Object.assign(current, saved); // current cũng là phần tử trong mảng submissions, nên danh sách đổi theo
}

function notifyStudent({ studentId, chapterId, status, score, feedback }, verb) {
  return api.create('notifications', {
    userId: studentId,
    title: `Bài nhận thức chương ${chapters.get(chapterId).order} đã được ${verb}: ${STATUS[status][0]}, ${formatNumber(score)} điểm`,
    body: feedback,
    link: 'pages/student/student-dashboard.html',
    read: false,
  });
}

/** Bài chờ chấm đứng sau bài đang mở. Hết danh sách thì vòng lại từ đầu, không còn bài nào thì trả về null. */
function nextPending() {
  const index = submissions.indexOf(current);
  const others = [...submissions.slice(index + 1), ...submissions.slice(0, index)];
  return others.find((submission) => submission.status === 'pending') ?? null;
}

const setSaving = (isSaving) => form.querySelectorAll('button').forEach((button) => { button.disabled = isSaving; });

/** Lưu điểm, khóa nút trong lúc chờ để bấm hai lần không lưu trùng. Trả về false nếu lỗi, chữ đã gõ vẫn còn trong form. */
async function trySave(values) {
  setSaving(true);
  try {
    await saveGrade(values);
    return true;
  } catch (error) {
    toast(error.message, 'attack');
    return false;
  } finally {
    setSaving(false);
  }
}

/** Điểm đã lưu rồi mới báo. Báo không được thì nói đúng như vậy, vì điểm không bị mất. */
async function tryNotify(verb) {
  try {
    await notifyStudent(current, verb);
    toast(`Đã lưu điểm của ${studentName(current)} và gửi thông báo.`);
  } catch {
    toast(`Đã lưu điểm của ${studentName(current)}, nhưng chưa gửi được thông báo.`, 'wait');
  }
}

/* Bấm đúp thì chỉ tính lần đầu. Nếu không, lần bấm thứ hai rơi vào form trống của bài kế tiếp và hiện toàn lỗi. */
form.addEventListener('click', (event) => {
  if (event.detail > 1 && event.target.closest('button')) event.preventDefault(); // detail: đây là lần bấm thứ mấy liền nhau
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const { ok, values } = checkForm(form, RULES);
  if (!ok) return;
  if (!isChanged()) {
    toast('Điểm và nhận xét chưa có gì thay đổi.', 'wait');
    return;
  }
  const isFirstTime = current.status === 'pending';
  const isSaved = await trySave(values);
  event.submitter.focus(); // nút bị khóa thì mất con trỏ, mở khóa xong trả con trỏ về
  if (!isSaved) return;
  await tryNotify(isFirstTime ? 'chấm' : 'chấm lại');
  if (isFirstTime && event.submitter.id === 'save-next') {
    openSubmission(nextPending());
    focusDetail();
  } else {
    openSubmission(current); // vẫn ở bài này, vẽ lại để đổi nhãn và số trên chip
  }
});

/* ---------- 5. Mở trang ---------- */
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
