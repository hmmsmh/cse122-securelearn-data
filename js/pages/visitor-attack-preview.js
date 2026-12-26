import { api } from '../api.js';
import { createSimulation } from '../modules/attack-sim.js';
import { escapeHtml, icon, renderState, url } from '../modules/ui.js';

const tabs = document.querySelector('#scenario-tabs');
const stateBox = document.querySelector('#scenario-state');
const simulationBox = document.querySelector('#simulation');
const completionBox = document.querySelector('#completion-callout');
const controls = document.querySelector('#preview-controls');
const stepButtons = document.querySelector('#step-buttons');
const prevButton = document.querySelector('[data-prev]');
const nextButton = document.querySelector('[data-next]');
const playButton = document.querySelector('[data-play]');

let scenarios = [];
let activeIndex = 0;
let simulation = null;

function getScenarioFromUrl() {
  const wanted = Number(new URLSearchParams(location.search).get('scenario'));
  const index = scenarios.findIndex((scenario) => scenario.id === wanted);
  return index >= 0 ? index : 0;
}

function updateUrl(scenario) {
  const nextUrl = new URL(location.href);
  nextUrl.searchParams.set('scenario', scenario.id);
  history.replaceState(null, '', nextUrl);
}

function renderTabs() {
  tabs.innerHTML = scenarios.map((scenario, index) => `
    <button class="tab" type="button" role="tab" id="scenario-tab-${scenario.id}"
      aria-controls="simulation-panel" aria-selected="${index === activeIndex}" tabindex="${index === activeIndex ? '0' : '-1'}">
      ${escapeHtml(scenario.title)}
    </button>
  `).join('');

  tabs.querySelectorAll('[role="tab"]').forEach((tab, index) => {
    tab.addEventListener('click', () => selectScenario(index));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const target = event.key === 'Home' ? 0 : event.key === 'End' ? scenarios.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + scenarios.length) % scenarios.length;
      selectScenario(target);
      tabs.querySelectorAll('[role="tab"]')[target].focus();
    });
  });
}

function renderStepButtons(state) {
  stepButtons.innerHTML = Array.from({ length: state.total }, (_, index) => `
    <button class="step-dot" type="button" aria-label="Bước ${index + 1}" aria-current="${index === state.index ? 'step' : 'false'}">${index + 1}</button>
  `).join('');
  stepButtons.querySelectorAll('button').forEach((button, index) => button.addEventListener('click', () => simulation.goTo(index)));
}

function handleSimulationChange(state) {
  renderStepButtons(state);
  prevButton.disabled = state.index === 0;
  nextButton.disabled = state.index === state.total - 1;
  completionBox.innerHTML = state.index === state.total - 1
    ? `<div class="callout tone-attack">${icon('triangle-alert')}<div><strong>Cuộc tấn công đã đi hết 5 bước</strong><p>Đăng ký để tự đổi dữ liệu đầu vào và bật phòng thủ.</p></div></div>`
    : '';
}

function startSimulation(index) {
  if (simulation) simulation.stop();
  activeIndex = index;
  const scenario = scenarios[activeIndex];
  updateUrl(scenario);
  renderTabs();
  simulationBox.id = 'simulation-panel';
  simulationBox.setAttribute('role', 'tabpanel');
  simulationBox.setAttribute('aria-labelledby', `scenario-tab-${scenario.id}`);
  completionBox.innerHTML = '';
  simulation = createSimulation(simulationBox, scenario, { inputId: 'b', defense: false, onChange: handleSimulationChange });
  controls.hidden = false;
  handleSimulationChange(simulation.state());
}

function selectScenario(index) {
  if (scenarios[index]) startSimulation(index);
}

async function loadScenarios() {
  renderState(stateBox, 'loading');
  controls.hidden = true;
  try {
    scenarios = await api.list('attackScenarios', { where: { status: 'published', isPublicSample: true }, sort: 'id' });
    if (!scenarios.length) {
      stateBox.innerHTML = `
        <div class="state state-empty" role="status">
          ${icon('inbox')}
          <p class="state-title">Quản trị viên chưa mở mô phỏng mẫu nào</p>
          <p>Bạn có thể quay về trang chủ để xem phần giới thiệu.</p>
          <button class="btn" type="button">Về trang chủ</button>
        </div>`;
      stateBox.querySelector('button').addEventListener('click', () => { location.href = url('index.html'); });
      return;
    }
    stateBox.innerHTML = '';
    selectScenario(getScenarioFromUrl());
  } catch (error) {
    renderState(stateBox, 'error', { text: error.message, onRetry: loadScenarios });
  }
}

prevButton.addEventListener('click', () => simulation?.prev());
nextButton.addEventListener('click', () => simulation?.next());
playButton.addEventListener('click', () => simulation?.play());
loadScenarios();
