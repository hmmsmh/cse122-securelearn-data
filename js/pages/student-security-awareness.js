import { api } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { CHOICES, gradeAnswers, renderMessage } from '../modules/awareness.js';
import { escapeHtml, icon, renderState, toast } from '../modules/ui.js';

const stateBox = document.querySelector('#awareness-state');
const progressBox = document.querySelector('#awareness-progress');
const messageBox = document.querySelector('#awareness-message');
const answerBox = document.querySelector('#awareness-answer');
const feedbackBox = document.querySelector('#awareness-feedback');
const signalsBox = document.querySelector('#awareness-signals');
const actionBox = document.querySelector('#awareness-action');
const methodBox = document.querySelector('#awareness-method');
const user = currentUser();

let questions = [];
let index = 0;
let answers = [];
let submitted = false;

function renderMethod() {
  methodBox.innerHTML = `<section class="awareness-method" aria-labelledby="awareness-method-title"><h2 id="awareness-method-title">Quy trình xử lý</h2><ol><li><strong>Dừng lại</strong><span>Không bấm, trả lời hoặc tải tệp khi bạn chưa hiểu rõ yêu cầu.</span></li><li><strong>Kiểm tra</strong><span>Đối chiếu người gửi, tên miền, ngữ cảnh và dấu hiệu bất thường.</span></li><li><strong>Báo cáo</strong><span>Dùng kênh chính thức để hỏi lại hoặc báo cáo khi vẫn còn nghi ngờ.</span></li></ol></section>`;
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
  const score = index === questions.length - 1 ? `<div class="callout tone-defense awareness-score">${icon('circle-check')}<div><strong>Điểm của bạn: ${result.score}/10</strong><p>Đúng ${result.correctCount}/${result.total} tình huống.</p></div></div>` : '';
  const next = index < questions.length - 1 ? '<button class="btn btn-primary awareness-next" type="button">Tình huống tiếp theo</button>' : '';
  actionBox.innerHTML = `<div class="callout tone-defense">${icon('shield-check')}<div><strong>Nên làm</strong><p>${escapeHtml(question.action)}</p></div></div>${score}${next}`;
  actionBox.querySelector('.awareness-next')?.addEventListener('click', nextQuestion);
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
  renderQuestion();
}

async function loadQuestions() {
  renderState(stateBox, 'loading');
  if (new URLSearchParams(location.search).get('state') === 'loading') return;
  try {
    questions = await api.list('awarenessQuestions', { where: { chapterId: 4, status: 'published' }, sort: 'id' });
    if (!questions.length) {
      renderState(stateBox, 'empty', { title: 'Chưa có tình huống nào đang mở', text: 'Hãy quay lại sau để làm bài nhận thức.' });
      return;
    }
    stateBox.innerHTML = '';
    renderMethod();
    renderQuestion();
  } catch (error) {
    renderState(stateBox, 'error', { text: error.message, onRetry: loadQuestions });
  }
}

loadQuestions();
