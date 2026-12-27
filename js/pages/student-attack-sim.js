import { api } from '../api.js';
import { createSimulation } from '../modules/attack-sim.js';
import { currentUser } from '../modules/auth.js';
import { escapeHtml, icon, renderState, toast, url } from '../modules/ui.js';

const cards = document.querySelector('#scenario-cards');
const notice = document.querySelector('#scenario-notice');
const simulationState = document.querySelector('#simulation-state');
const simulationBox = document.querySelector('#simulation');
const inputPanel = document.querySelector('#input-panel');
const runList = document.querySelector('#run-list');
const saveButton = document.querySelector('#save-run');
const user = currentUser();

let scenarios = [];
let runs = [];
let scenario = null;
let simulation = null;
let inputId = '';
let controlOn = false;
let latestState = null;
let savePending = false;

function requestedScenarioId() {
  const value = Number(new URLSearchParams(location.search).get('scenario'));
  return Number.isInteger(value) && value > 0 ? value : null;
}

function runCount(scenarioId) {
  return runs.filter((run) => run.refId === scenarioId).length;
}

function renderNotice(text) {
  notice.innerHTML = text
    ? `<div class="callout tone-wait">${icon('triangle-alert')}<p>${escapeHtml(text)}</p></div>`
    : '';
}

function renderCards() {
  cards.innerHTML = scenarios.map((item) => {
    const count = runCount(item.id);
    const meta = count ? `Đã chạy ${count} lượt` : item.level;
    return `<button class="scenario-card" type="button" role="tab" data-scenario-id="${item.id}" aria-selected="${item.id === scenario.id}" aria-controls="simulation" tabindex="${item.id === scenario.id ? '0' : '-1'}"><strong>${escapeHtml(item.type)}</strong><span>${escapeHtml(item.title)}</span><small>${icon(count ? 'circle-check' : 'layers')} ${escapeHtml(meta)}</small></button>`;
  }).join('');

  cards.querySelectorAll('[data-scenario-id]').forEach((button) => {
    button.addEventListener('click', () => selectScenario(Number(button.dataset.scenarioId)));
    button.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const index = scenarios.findIndex((item) => item.id === Number(button.dataset.scenarioId));
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? scenarios.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + scenarios.length) % scenarios.length;
      selectScenario(scenarios[next].id);
      cards.querySelector(`[data-scenario-id="${scenarios[next].id}"]`).focus();
    });
  });
}

function renderInputPanel() {
  inputPanel.innerHTML = `<h2>${escapeHtml(scenario.inputLabel)}</h2><fieldset class="input-choices"><legend class="visually-hidden">Dữ liệu đầu vào</legend>${scenario.inputs.map((input) => `<label class="choice"><input type="radio" name="attack-input" value="${escapeHtml(input.id)}" ${input.id === inputId ? 'checked' : ''}><span><strong>${escapeHtml(input.label)}</strong><code>${escapeHtml(input.value)}</code>${input.id === inputId ? `<small>${escapeHtml(input.note)}</small>` : ''}</span></label>`).join('')}</fieldset>${scenario.control ? `<div class="control-option"><label class="switch"><input type="checkbox" id="control-toggle" ${controlOn ? 'checked' : ''}><span class="switch-track" aria-hidden="true"></span><span>Bật ${escapeHtml(scenario.control.label)}</span></label><p class="hint">${escapeHtml(scenario.control.hint)}</p></div>` : ''}`;
  inputPanel.querySelectorAll('[name="attack-input"]').forEach((radio) => radio.addEventListener('change', () => {
    inputId = radio.value;
    renderInputPanel(); // ghi chú chỉ hiện dưới đầu vào đang chọn
    inputPanel.querySelector('[name="attack-input"]:checked').focus();
    restartSimulation(latestState?.index ?? 0);
  }));
  inputPanel.querySelector('#control-toggle')?.addEventListener('change', (event) => {
    controlOn = event.target.checked;
    restartSimulation(latestState?.index ?? 0);
  });
}

function resultLabel(result) {
  if (result === 'blocked') return ['Đã chặn', 'defense', 'shield-check'];
  if (result === 'safe') return ['An toàn', 'defense', 'circle-check'];
  return ['Bị tấn công', 'attack', 'circle-x'];
}

function renderRuns() {
  const ownRuns = runs.filter((run) => run.refId === scenario.id);
  if (!ownRuns.length) {
    runList.innerHTML = '<p class="muted">Bạn chưa lưu lượt chạy nào.</p>';
    return;
  }
  runList.innerHTML = `<ul class="run-list">${ownRuns.map((run) => {
    const [label, tone, iconName] = resultLabel(run.detail?.result);
    const input = scenario.inputs.find((item) => item.id === run.detail?.inputId);
    const date = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short' }).format(new Date(run.updatedAt));
    return `<li><div><strong>${escapeHtml(input?.label ?? 'Dữ liệu đã chọn')}</strong><small>${run.detail?.controlOn ? 'Phòng thủ bật' : 'Phòng thủ tắt'} · ${date}</small></div><span class="badge tone-${tone}">${icon(iconName)}${label}</span></li>`;
  }).join('')}</ul>`;
}

function updateSaveButton(state) {
  saveButton.hidden = !state || state.result === 'running';
  saveButton.disabled = savePending;
}

function onSimulationChange(state) {
  latestState = state;
  updateSaveButton(state);
}

function restartSimulation(stepIndex) {
  simulation?.stop();
  simulation = createSimulation(simulationBox, scenario, { inputId, defense: controlOn, onChange: onSimulationChange });
  simulation.goTo(stepIndex);
}

function selectScenario(id) {
  const next = scenarios.find((item) => item.id === id);
  if (!next) return;
  simulation?.stop();
  scenario = next;
  inputId = scenario.inputs[0]?.id ?? '';
  controlOn = false;
  latestState = null;
  const nextUrl = new URL(location.href);
  nextUrl.searchParams.set('scenario', String(scenario.id));
  history.replaceState(null, '', nextUrl);
  renderNotice('');
  renderCards();
  renderInputPanel();
  renderRuns();
  restartSimulation(0);
}

async function saveRun() {
  if (!latestState || latestState.result === 'running' || savePending) return;
  savePending = true;
  updateSaveButton(latestState);
  try {
    await api.create('progress', { userId: user.id, kind: 'attackSim', refId: scenario.id, status: 'completed', detail: { inputId, controlOn, result: latestState.result }, updatedAt: new Date().toISOString() });
    runs = await api.list('progress', { where: { userId: user.id, kind: 'attackSim' }, sort: '-updatedAt' });
    renderCards();
    renderRuns();
    toast('Đã lưu lượt chạy');
  } catch (error) {
    toast(error.message, 'attack');
  } finally {
    savePending = false;
    updateSaveButton(latestState);
  }
}

async function load() {
  renderState(simulationState, 'loading');
  try {
    const [published, ownRuns] = await Promise.all([
      api.list('attackScenarios', { where: { status: 'published' }, sort: 'id' }),
      api.list('progress', { where: { userId: user.id, kind: 'attackSim' }, sort: '-updatedAt' }),
    ]);
    scenarios = published;
    runs = ownRuns;
    if (!scenarios.length) {
      renderState(simulationState, 'empty', { title: 'Chưa có tình huống nào đang mở', text: 'Bạn có thể sang bài giảng trong lúc chờ tình huống mới.' });
      simulationState.querySelector('.state').insertAdjacentHTML('beforeend', `<a class="btn" href="${url('pages/student/student-dashboard.html')}">Sang bài giảng</a>`);
      return;
    }
    simulationState.innerHTML = '';
    const wanted = requestedScenarioId();
    scenario = scenarios.find((item) => item.id === wanted) ?? scenarios[0];
    if (wanted !== null && !scenarios.some((item) => item.id === wanted)) renderNotice('Tình huống trong địa chỉ không tồn tại hoặc đã bị tắt. Đã mở tình huống đầu tiên.');
    inputId = scenario.inputs[0]?.id ?? '';
    renderCards();
    renderInputPanel();
    renderRuns();
    restartSimulation(0);
  } catch (error) {
    renderState(simulationState, 'error', { text: error.message, onRetry: load });
  }
}

simulationBox.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  simulation?.[event.key === 'ArrowLeft' ? 'prev' : 'next']();
});
saveButton.addEventListener('click', saveRun);
load();
