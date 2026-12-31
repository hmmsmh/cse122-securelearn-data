import { loadData } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { escapeHtml, renderState } from '../modules/ui.js';

const stateBox = document.querySelector('#guide-state');
const guide = document.querySelector('#guide');
const user = currentUser();
const checklistKey = `securelearn.checklist.${user?.id ?? 'guest'}`;
const quizKey = `securelearn.quiz.${user?.id ?? 'guest'}`;
let guideData;
let flashcards = [];
let activeGroup = '';
let checklistGroup = '';
let checked = JSON.parse(localStorage.getItem(checklistKey) ?? '{}');
let flashQueue = [];
let quizTimer = null;
let quizFeedbackTimer = null;
let quizSeconds = 60;
let quizScore = 0;
let quizCards = [];
let quizIndex = 0;
let quizStarted = false;
let quizChoices = [];

const checklistGroups = () => guideData.checklists.filter((item, index, list) => list.findIndex((row) => row.group === item.group) === index);
const groupItems = () => guideData.checklists.filter((item) => item.group === checklistGroup);

function updateChecklistProgress(items) {
  const done = items.filter((item) => checked[item.id]).length;
  document.querySelector('#checklist-count').textContent = `${done}/${items.length} việc`;
  document.querySelector('#checklist-progress').style.setProperty('--value', `${items.length ? Math.round(done / items.length * 100) : 0}%`);
}

function renderChecklistGroups() {
  document.querySelector('#checklist-groups').innerHTML = checklistGroups().map((item) => `<button class="chip" type="button" data-check-group="${escapeHtml(item.group)}" aria-pressed="${item.group === checklistGroup}">${escapeHtml(item.group)}</button>`).join('');
  const buttons = document.querySelectorAll('[data-check-group]');
  buttons.forEach((button) => button.addEventListener('click', () => {
    checklistGroup = button.dataset.checkGroup;
    buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    renderChecklist();
  }));
}

function renderChecklist() {
  const items = groupItems();
  document.querySelector('#checklist-title').textContent = `Checklist chống ${checklistGroup}`;
  updateChecklistProgress(items);
  document.querySelector('#checklist-items').innerHTML = items.map((item) => `<label class="check-row"><input type="checkbox" data-check-id="${escapeHtml(item.id)}" ${checked[item.id] ? 'checked' : ''}><span>${escapeHtml(item.text)}</span></label>`).join('');
  document.querySelectorAll('[data-check-id]').forEach((input) => input.addEventListener('change', () => {
    checked[input.dataset.checkId] = input.checked;
    localStorage.setItem(checklistKey, JSON.stringify(checked));
    updateChecklistProgress(items);
  }));
}

function renderIncident() {
  document.querySelector('#incident-steps').innerHTML = guideData.incidentSteps.map((step, index) => `<li><span>${index + 1}</span><div><strong>${escapeHtml(step.title)}</strong><p>${escapeHtml(step.text)}</p></div></li>`).join('');
}

function filteredFlashcards() { return flashcards.filter((card) => !activeGroup || card.group === activeGroup); }
function renderFlashGroups() {
  const groups = ['', ...new Set(flashcards.map((card) => card.group))];
  document.querySelector('#flash-groups').innerHTML = groups.map((group) => `<button class="chip" type="button" data-flash-group="${escapeHtml(group)}" aria-pressed="${group === activeGroup}">${escapeHtml(group || 'Tất cả')}</button>`).join('');
  const buttons = document.querySelectorAll('[data-flash-group]');
  buttons.forEach((button) => button.addEventListener('click', () => {
    activeGroup = button.dataset.flashGroup;
    buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    flashQueue = filteredFlashcards();
    renderFlashcard();
  }));
}
function renderFlashcard() {
  const card = flashQueue[0];
  const total = filteredFlashcards().length;
  const remembered = total - flashQueue.length;
  const actions = document.querySelector('#flash-actions');
  document.querySelector('#flash-count').textContent = card ? `Thẻ ${remembered + 1} trong ${total}` : 'Đã hoàn thành';
  document.querySelector('#flashcard').innerHTML = card
    ? `<button class="flashcard-face" type="button" id="flash-face" aria-expanded="false" aria-controls="flash-definition"><span class="small muted">${escapeHtml(card.group)}</span><strong>${escapeHtml(card.term)}</strong><span class="flash-definition" id="flash-definition" hidden>${escapeHtml(card.definition)}</span></button>`
    : `<div class="flashcard-complete"><strong>Đã nhớ hết thẻ của nhóm này.</strong><button class="btn" type="button" data-repeat-flash>Học lại nhóm này</button></div>`;
  actions.hidden = !card;
  document.querySelector('#flash-face')?.addEventListener('click', flipCard);
  document.querySelector('[data-repeat-flash]')?.addEventListener('click', () => {
    flashQueue = filteredFlashcards();
    renderFlashcard();
    document.querySelector('#flash-face')?.focus();
  });
}
function flipCard() {
  const definition = document.querySelector('.flash-definition');
  const face = document.querySelector('#flash-face');
  if (!definition || !face) return;
  const isHidden = definition.toggleAttribute('hidden');
  face.setAttribute('aria-expanded', String(!isHidden));
}
function rememberCard(remembered) {
  if (!flashQueue.length) return;
  const card = flashQueue.shift();
  if (!remembered) flashQueue.push(card);
  renderFlashcard();
  if (!flashQueue.length) document.querySelector('[data-repeat-flash]').focus();
}

function selectTab(name) {
  document.querySelectorAll('[role="tab"]').forEach((tab) => {
    const selected = tab.id === `tab-${name}`;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  document.querySelectorAll('[role="tabpanel"]').forEach((panel) => { panel.hidden = panel.id !== `panel-${name}`; });
  if (name !== 'quiz') {
    stopQuiz();
    quizStarted = false;
    quizCards = [];
    quizScore = 0;
    quizSeconds = 60;
    quizIndex = 0;
  }
  if (name === 'quiz' && !quizStarted) renderQuizStart();
  history.replaceState(null, '', `${location.pathname}?tab=${name}`);
}
function shuffle(items) { const result = [...items]; for (let i = result.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; } return result; }
function startQuiz() {
  stopQuiz();
  quizStarted = true;
  selectTab('quiz');
  quizSeconds = 60;
  quizScore = 0;
  quizIndex = 0;
  quizCards = shuffle(flashcards);
  quizTimer = window.setInterval(() => {
    quizSeconds -= 1;
    if (quizSeconds <= 0) finishQuiz(true);
    else updateQuizStatus();
  }, 1000);
  renderQuiz();
}
function stopQuiz() {
  if (quizTimer) { clearInterval(quizTimer); quizTimer = null; }
  if (quizFeedbackTimer) { clearTimeout(quizFeedbackTimer); quizFeedbackTimer = null; }
}
function renderQuizStart() {
  const record = Number(localStorage.getItem(quizKey) ?? 0);
  document.querySelector('#quiz-box').innerHTML = `<div class="quiz-start"><h2>Đố nhanh 60 giây</h2><p>Đọc định nghĩa rồi chọn đúng thuật ngữ. Mỗi câu đúng được 1 điểm.</p><p class="hint">Kỷ lục của bạn: ${record} điểm</p><button class="btn btn-primary" type="button" data-start-quiz>Chơi đố nhanh</button></div>`;
  document.querySelector('[data-start-quiz]').addEventListener('click', startQuiz);
}
function renderQuiz() {
  const card = quizCards[quizIndex];
  if (!card || quizSeconds <= 0) { finishQuiz(quizSeconds <= 0); return; }
  const wrong = shuffle(flashcards.filter((item) => item.id !== card.id)).slice(0, 3); quizChoices = shuffle([card, ...wrong]);
  document.querySelector('#quiz-box').innerHTML = `<div class="quiz-head"><h2>Đố nhanh</h2><strong>${quizSeconds}s · ${quizScore} điểm</strong></div><p class="quiz-definition" tabindex="-1">${escapeHtml(card.definition)}</p><div class="quiz-options">${quizChoices.map((item) => `<button class="btn" type="button" data-quiz-answer="${escapeHtml(String(item.id))}">${escapeHtml(item.term)}</button>`).join('')}</div>`;
  if (document.activeElement === document.body) document.querySelector('.quiz-definition').focus();
  const choices = document.querySelectorAll('[data-quiz-answer]');
  choices.forEach((button) => button.addEventListener('click', () => {
    if (button.dataset.quizAnswer === String(card.id)) {
      quizScore += 1;
      quizIndex += 1;
      renderQuiz();
      return;
    }
    choices.forEach((choice) => {
      choice.disabled = true;
      if (choice.dataset.quizAnswer === String(card.id)) choice.classList.add('is-correct');
    });
    button.classList.add('is-wrong');
    const feedback = document.createElement('p');
    feedback.className = 'quiz-feedback';
    feedback.setAttribute('role', 'status');
    feedback.textContent = `Sai. Đáp án đúng là ${card.term}.`;
    document.querySelector('.quiz-options').after(feedback);
    quizFeedbackTimer = window.setTimeout(() => {
      quizFeedbackTimer = null;
      quizIndex += 1;
      renderQuiz();
    }, 800);
  }));
}
function updateQuizStatus() { const status = document.querySelector('.quiz-head strong'); if (status) status.textContent = `${quizSeconds}s · ${quizScore} điểm`; }
function finishQuiz(timedOut = false) {
  stopQuiz();
  quizStarted = false;
  const record = Math.max(Number(localStorage.getItem(quizKey) ?? 0), quizScore);
  localStorage.setItem(quizKey, String(record));
  document.querySelector('#quiz-record').textContent = `Kỷ lục: ${record} điểm`;
  document.querySelector('#quiz-box').innerHTML = `<h2>${timedOut ? 'Hết giờ' : 'Hoàn thành'}</h2><p class="stat-value">${quizScore} điểm</p><button class="btn btn-primary" type="button" data-restart-quiz>Chơi lại</button>`;
  const restart = document.querySelector('[data-restart-quiz]');
  restart.addEventListener('click', startQuiz);
  if (document.activeElement === document.body) restart.focus();
}

async function load() {
  renderState(stateBox, 'loading');
  try {
    const [guideRaw, cardsRaw] = await Promise.all([loadData('defense-guide'), loadData('flashcards')]);
    if (new URLSearchParams(location.search).get('state') === 'empty') {
      renderState(stateBox, 'empty', { title: 'Chưa có nội dung ôn tập', text: 'Hãy quay lại sau để xem hướng dẫn phòng thủ.' });
      return;
    }
    guideData = Array.isArray(guideRaw) ? { checklists: [], incidentSteps: [] } : guideRaw;
    guideData.checklists = (guideData.checklists ?? []).flatMap((group) => group.items.map((text, index) => ({ id: `${group.type}-${index}`, group: group.type, text })));
    flashcards = Array.isArray(cardsRaw) ? cardsRaw : [];
    if (!guideData.checklists.length && !flashcards.length) { renderState(stateBox, 'empty', { title: 'Chưa có nội dung ôn tập', text: 'Hãy quay lại sau để xem hướng dẫn phòng thủ.' }); return; }
    stateBox.innerHTML = '';
    guide.hidden = false;
    checklistGroup = checklistGroups()[0]?.group ?? '';
    flashQueue = filteredFlashcards();
    renderChecklistGroups(); renderChecklist(); renderIncident(); renderFlashGroups(); renderFlashcard();
    document.querySelector('#quiz-record').textContent = `Kỷ lục: ${Number(localStorage.getItem(quizKey) ?? 0)} điểm`;
    const tab = new URLSearchParams(location.search).get('tab');
    selectTab(['flash', 'quiz'].includes(tab) ? tab : 'checklist');
  } catch (error) { renderState(stateBox, 'error', { text: error.message, onRetry: load }); }
}

document.querySelectorAll('[role="tab"]').forEach((tab) => {
  tab.addEventListener('click', () => selectTab(tab.id.replace('tab-', '')));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    const index = tabs.indexOf(tab);
    const offset = event.key === 'ArrowRight' ? 1 : -1;
    const next = tabs[(index + offset + tabs.length) % tabs.length];
    event.preventDefault();
    selectTab(next.id.replace('tab-', ''));
    next.focus();
  });
});
document.querySelector('#flash-flip').addEventListener('click', flipCard);
document.querySelector('#flash-forget').addEventListener('click', () => rememberCard(false));
document.querySelector('#flash-remember').addEventListener('click', () => rememberCard(true));
document.querySelector('[data-open-quiz]').addEventListener('click', () => {
  selectTab('quiz');
  document.querySelector('[data-start-quiz]').focus();
});
load();
