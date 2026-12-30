import { api } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { CHOICES, gradeAnswers, renderMessage } from '../modules/awareness.js';
import { badge, confirmBox, escapeHtml, formatNumber, icon, renderState, toast } from '../modules/ui.js';

const stateBox = document.querySelector('#awareness-state');
const progressBox = document.querySelector('#awareness-progress');
const messageBox = document.querySelector('#awareness-message');
const answerBox = document.querySelector('#awareness-answer');
const feedbackBox = document.querySelector('#awareness-feedback');
const signalsBox = document.querySelector('#awareness-signals');
const actionBox = document.querySelector('#awareness-action');
const user = currentUser();
const chapterSelect = document.querySelector('#awareness-chapter');
const submissionBox = document.querySelector('#awareness-submission');

let questions = [];
let index = 0;
let answers = [];
let submitted = false;
let chapters = [];
let chapterId = Number(new URLSearchParams(location.search).get('chapter')) || 4;
let latest = null;
let reflection = '';
let saving = false;
const draftKey = () => `securelearn.awareness.${user?.id}.${chapterId}`;

function saveDraft() {
  if (!user) return;
  try {
    localStorage.setItem(draftKey(), JSON.stringify({ ids: questions.map((q) => q.id), index, answers, submitted, reflection }));
  } catch { /* Không lưu được nháp vẫn có thể làm và nộp bài. */ }
}

function clearDraft() {
  try { localStorage.removeItem(draftKey()); } catch { /* Không ảnh hưởng bài đã nộp. */ }
}

function restoreDraft() {
  index = 0;
  answers = [];
  submitted = false;
  reflection = '';
  try {
    const draft = JSON.parse(localStorage.getItem(draftKey()));
    if (!draft || JSON.stringify(draft.ids) !== JSON.stringify(questions.map((q) => q.id))) return;
    if (!Number.isInteger(draft.index) || draft.index < 0 || draft.index >= questions.length || !Array.isArray(draft.answers)) return;
    answers = draft.answers.filter((a) => questions.some((q) => q.id === a.questionId) && CHOICES.some((c) => c.value === a.choice));
    index = draft.index;
    submitted = Boolean(draft.submitted) && answers.some((a) => a.questionId === currentQuestion().id);
    reflection = typeof draft.reflection === 'string' ? draft.reflection : '';
  } catch { /* Nháp cũ bị hỏng thì bắt đầu lại. */ }
}

function clearQuestion() {
  [progressBox, messageBox, answerBox, feedbackBox, signalsBox, actionBox].forEach((box) => { box.innerHTML = ''; });
}

function renderSubmission() {
  submissionBox.innerHTML = '';
  if (!latest) return;
  if (latest.status === 'pending') {
    clearQuestion();
    submissionBox.innerHTML = `<div class="card stack"><h2>Bài đã nộp</h2>${badge(latest.status)}<p>Điểm tự động: ${formatNumber(latest.autoScore)}/10</p><p class="muted">Đang chờ giảng viên chấm bài.</p><button class="btn btn-danger" type="button" id="awareness-cancel">Hủy bài nộp</button></div>`;
    submissionBox.querySelector('button').addEventListener('click', cancelSubmission);
  } else if (['passed', 'failed'].includes(latest.status)) {
    submissionBox.innerHTML = `<div class="card stack"><h2>Kết quả lần trước</h2>${badge(latest.status)}<p>Điểm: ${formatNumber(latest.score)}/10</p><p>${escapeHtml(latest.feedback ?? '')}</p><button class="btn btn-ghost" type="button" id="awareness-retry">Làm lại</button></div>`;
    submissionBox.querySelector('button').addEventListener('click', () => {
      clearDraft(); restoreDraft(); renderQuestion();
    });
  } else if (latest.status === 'cancelled') {
    submissionBox.innerHTML = `<p class="muted">Bài trước ${badge('cancelled')}. Bạn có thể nộp lại.</p>`;
  }
}

async function cancelSubmission() {
  if (saving || latest?.status !== 'pending') return;
  saving = true;
  chapterSelect.disabled = true;
  try {
    if (!await confirmBox({ title: 'Hủy bài nộp?', text: 'Bạn có thể làm và nộp lại bài sau khi hủy.', confirmLabel: 'Hủy bài nộp', danger: true })) return;
    const row = await api.get('submissions', latest.id);
    if (row?.status !== 'pending') { await loadQuestions(); return; }
    latest = await api.setStatus('submissions', latest.id, 'cancelled');
    clearDraft(); restoreDraft(); renderSubmission(); renderQuestion();
    toast('Đã hủy bài nộp');
  } catch (error) { toast(error.message, 'attack'); }
  finally { saving = false; chapterSelect.disabled = false; }
}

async function submitExercise(event) {
  event.preventDefault();
  if (saving || !user || !submitted || index !== questions.length - 1 || answers.length !== questions.length) return;
  const form = event.currentTarget;
  reflection = form.elements.reflection.value;
  const errorBox = form.querySelector('#reflection-error');
  const text = reflection.trim();
  if (text.length < 20) {
    errorBox.textContent = 'Nhập ít nhất 20 ký tự.';
    form.elements.reflection.setAttribute('aria-invalid', 'true');
    form.elements.reflection.focus();
    return;
  }
  saving = true;
  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  chapterSelect.disabled = true;
  try {
    const pending = await api.list('submissions', { where: { studentId: user.id, chapterId, status: 'pending' }, sort: '-submittedAt' });
    if (pending.length) {
      latest = pending[0]; clearDraft(); renderSubmission(); return;
    }
    const chapter = chapters.find((c) => c.id === chapterId);
    const course = await api.get('courses', chapter.courseId);
    const result = gradeAnswers(questions, answers);
    latest = await api.create('submissions', {
      studentId: user.id, chapterId, title: `Bài nhận thức – ${chapter.title}`,
      answers: result.answers, autoScore: result.score, score: null, feedback: '', status: 'pending',
      gradedBy: null, gradedAt: null, reflection: text, submittedAt: new Date().toISOString(),
    });
    clearDraft();
    if (course?.teacherId) {
      try {
        await api.create('notifications', { userId: course.teacherId, title: 'Bài nhận thức mới chờ chấm',
          body: `${user.name} đã nộp bài chương ${chapter.order}.`, link: 'pages/teacher/teacher-grading.html', read: false });
      } catch { toast('Đã nộp bài nhưng chưa gửi được thông báo.', 'wait'); }
    }
    renderSubmission();
    toast('Đã nộp bài');
  } catch (error) {
    errorBox.textContent = error.message;
    saveDraft();
  } finally {
    saving = false;
    button.disabled = false;
    chapterSelect.disabled = false;
  }
}

function currentQuestion() {
  return questions[index];
}

function renderProgress() {
  const question = currentQuestion();
  progressBox.innerHTML = `<div class="awareness-progress-head"><strong>Tình huống ${index + 1} trong ${questions.length}</strong><span class="awareness-progress-dots" role="img" aria-label="Tiến độ ${index + 1} trên ${questions.length}">${questions.map((_, questionIndex) => `<span class="${questionIndex < index ? 'is-done' : questionIndex === index ? 'is-current' : ''}"></span>`).join('')}</span></div><p class="muted">${escapeHtml(question.scenario)}</p>`;
}

function renderAnswers() {
  const question = currentQuestion();
  const selected = answers.find((answer) => answer.questionId === question.id)?.choice;
  answerBox.innerHTML = `<div class="awareness-choices" role="radiogroup" aria-labelledby="awareness-question"><h2 id="awareness-question">Bạn đánh giá tình huống này thế nào?</h2>${CHOICES.map((choice) => `<label class="choice awareness-choice"><input type="radio" name="awareness-choice" value="${escapeHtml(choice.value)}" ${selected === choice.value ? 'checked' : ''} ${submitted ? 'disabled' : ''}><span>${icon(choice.icon)}<strong>${escapeHtml(choice.value)}</strong><small>${choice.value === 'An toàn' ? 'Làm theo được ngay' : choice.value === 'Nghi ngờ' ? 'Cần kiểm tra thêm trước khi làm' : 'Không làm theo và báo cáo'}</small></span></label>`).join('')}</div><button class="btn btn-primary awareness-submit" type="button" ${!selected || submitted ? 'disabled' : ''}>Chốt đáp án</button>`;
  answerBox.querySelectorAll('[name="awareness-choice"]').forEach((radio) => radio.addEventListener('change', () => {
    answers = answers.filter((answer) => answer.questionId !== question.id);
    answers.push({ questionId: question.id, choice: radio.value });
    saveDraft();
    renderAnswers();
  }));
  answerBox.querySelector('.awareness-submit')?.addEventListener('click', submitAnswer);
}

function renderResult() {
  const question = currentQuestion();
  const answer = gradeAnswers([question], answers.filter((item) => item.questionId === question.id)).answers[0];
  const correct = answer?.correct;
  feedbackBox.innerHTML = `<div class="callout tone-${correct ? 'defense' : 'attack'}">${icon(correct ? 'circle-check' : 'circle-x')}<div><strong>${correct ? 'Đúng rồi' : 'Chưa đúng'}. Đáp án: ${escapeHtml(question.answer)}</strong><p>${escapeHtml(question.explanation)}</p></div></div>`;
  signalsBox.innerHTML = `<h2>Dấu hiệu trong tình huống</h2><ol class="awareness-signals-list">${question.signals.map((signal, signalIndex) => `<li><span class="awareness-marker">${signalIndex + 1}</span><span>${escapeHtml(signal.text)}</span></li>`).join('')}</ol>`;
  const result = gradeAnswers(questions, answers);
  const score = index === questions.length - 1 ? `<div class="callout tone-defense awareness-score">${icon('circle-check')}<div><strong>Điểm của bạn: ${formatNumber(result.score)}/10</strong><p>Đúng ${result.correctCount}/${result.total} tình huống.</p></div></div>` : '';
  const next = index < questions.length - 1 ? '<button class="btn btn-primary awareness-next" type="button">Tình huống tiếp theo</button>' : '';
  actionBox.innerHTML = `<div class="callout tone-defense">${icon('shield-check')}<div><strong>Nên làm</strong><p>${escapeHtml(question.action)}</p></div></div>${score}${next}`;
  actionBox.querySelector('.awareness-next')?.addEventListener('click', nextQuestion);
  if (index === questions.length - 1 && answers.length === questions.length) {
    actionBox.insertAdjacentHTML('beforeend', `<form id="awareness-submit-form" class="card stack" novalidate>
      <h2>Tổng kết bài nhận thức</h2>
      <ul class="list">${result.answers.map((a) => `<li>${escapeHtml(questions.find((q) => q.id === a.questionId)?.scenario ?? '')}: ${a.correct ? 'Đúng' : 'Sai'}</li>`).join('')}</ul>
      <div class="field"><label for="reflection">Gặp ngoài đời, bạn sẽ làm gì?</label>
        <textarea class="input" name="reflection" id="reflection" required minlength="20" aria-describedby="reflection-error"></textarea>
        <p id="reflection-error" class="field-error" role="alert"></p></div>
      <button class="btn btn-primary" type="submit">Nộp bài</button>
    </form>`);
    const form = actionBox.querySelector('form');
    form.elements.reflection.value = reflection;
    form.elements.reflection.addEventListener('input', () => {
      reflection = form.elements.reflection.value;
      form.elements.reflection.removeAttribute('aria-invalid');
      form.querySelector('#reflection-error').textContent = '';
      saveDraft();
    });
    form.addEventListener('submit', submitExercise);
  }
}

function renderQuestion() {
  const question = currentQuestion();
  renderProgress();
  renderMessage(messageBox, question, { reveal: submitted });
  renderAnswers();
  if (submitted) renderResult();
  else {
    feedbackBox.innerHTML = '';
    signalsBox.innerHTML = '';
    actionBox.innerHTML = '';
  }
}

async function saveProgress(result) {
  await api.create('progress', {
    userId: user.id,
    kind: 'lesson',
    refId: currentQuestion().chapterId,
    status: 'completed',
    detail: { questionId: currentQuestion().id, choice: answers.find((item) => item.questionId === currentQuestion().id)?.choice, correct: result.correct },
    updatedAt: new Date().toISOString(),
  });
}

async function submitAnswer() {
  const question = currentQuestion();
  const answer = answers.find((item) => item.questionId === question.id);
  if (!answer) return;
  submitted = true;
  saveDraft();
  renderQuestion();
  const result = gradeAnswers([question], [answer]).answers[0];
  try {
    await saveProgress(result);
    toast('Đã lưu tiến độ');
  } catch (error) {
    toast(error.message, 'attack');
  }
}

function nextQuestion() {
  if (index >= questions.length - 1) return;
  index += 1;
  submitted = false;
  saveDraft();
  renderQuestion();
}

async function loadQuestions() {
  renderState(stateBox, 'loading');
  chapterSelect.disabled = true;
  if (new URLSearchParams(location.search).get('state') === 'loading') return;
  try {
    if (!user) return;
    chapters = await api.list('chapters', { where: { status: 'published' }, sort: 'order' });
    chapterSelect.innerHTML = chapters.map((c) => `<option value="${c.id}">Chương ${c.order}: ${escapeHtml(c.title)}</option>`).join('');
    if (!chapters.some((c) => c.id === chapterId)) chapterId = 4;
    chapterSelect.value = String(chapterId);
    const [questionRows, submissions] = await Promise.all([
      api.list('awarenessQuestions', { where: { chapterId, status: 'published' }, sort: 'id' }),
      api.list('submissions', { where: { studentId: user.id, chapterId }, sort: '-submittedAt' }),
    ]);
    questions = questionRows;
    chapterSelect.disabled = chapters.length === 0;
    latest = submissions.find((s) => s.status === 'pending') ?? submissions[0] ?? null;
    clearQuestion();
    renderSubmission();
    if (latest?.status === 'pending') { stateBox.innerHTML = ''; return; }
    if (!questions.length) {
      renderState(stateBox, 'empty', { title: 'Chưa có tình huống nào đang mở', text: 'Hãy quay lại sau để làm bài nhận thức.' });
      return;
    }
    stateBox.innerHTML = '';
    restoreDraft();
    renderQuestion();
  } catch (error) {
    renderState(stateBox, 'error', { text: error.message, onRetry: loadQuestions });
  }
}

chapterSelect.addEventListener('change', () => {
  if (saving) return;
  chapterId = Number(chapterSelect.value);
  const address = new URL(location.href);
  address.searchParams.set('chapter', chapterId);
  history.replaceState(null, '', address);
  clearQuestion();
  submissionBox.innerHTML = '';
  loadQuestions();
});
loadQuestions();
