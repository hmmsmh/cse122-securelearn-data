/* ==========================================================================
   SecureLearn · Máy chạy mô phỏng tấn công – phòng thủ
   Người phụ trách: SV1 – Trần Xuân Bách (TASK-04).

   createSimulation(container, scenario, { inputId, defense, onChange })
     Trả về { next, prev, goTo, play, stop, state }.
   ========================================================================== */
import { escapeHtml, icon } from './ui.js';

const AUTO_PLAY_DELAY = 2500;

function motionReduced() {
  return document.documentElement.dataset.motion === 'reduce'
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function replaceData(template, input, escaped = false) {
  const value = escaped ? escapeHtml(escapeHtml(input.value)) : escapeHtml(input.value);
  return escapeHtml(template)
    .replaceAll('{input}', escaped ? value : `<mark>${value}</mark>`)
    .replaceAll('{escaped}', value);
}

function resultFor(index, total, input, defense, control) {
  if (input.risky && defense && control?.stopsAt && index >= control.stopsAt - 1) return 'blocked';
  if (!input.risky && input.stopsAt && index >= input.stopsAt - 1) return 'safe';
  if (index >= total - 1) return input.risky ? 'success' : 'safe';
  return 'running';
}

function outcomeText(result, scenario) {
  return scenario.outcomes?.[result] ?? '';
}

function renderData(template, input) {
  const escaped = template.includes('{escaped}');
  return replaceData(template, input, escaped);
}

function clearMotionAnimations(animations) {
  animations.forEach((animation) => animation.cancel());
  animations.clear();
}

/** Tạo một phần tử SVG kèm thuộc tính. */
function svgElement(name, attributes) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', name);
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
  return element;
}

/** Vị trí của một ô, tính từ góc trên bên trái sơ đồ. (x, y) là tâm ô. */
function nodeBox(diagram, frame, id) {
  const element = diagram.querySelector(`[data-node="${CSS.escape(id)}"]`);
  if (!element) return null;
  const rect = element.getBoundingClientRect();
  const left = rect.left - frame.left;
  const top = rect.top - frame.top;
  return { left, top, right: left + rect.width, bottom: top + rect.height, x: left + rect.width / 2, y: top + rect.height / 2 };
}

/** Các điểm mà đường nối đi qua. Máy tính: ô xếp ngang. Điện thoại: ô xếp dọc. */
function connectorPoints(from, to, detour, horizontal) {
  if (horizontal && detour) {
    const lane = Math.min(from.top, to.top) - 36; // vòng lên phía trên hàng ô
    return [[from.x, from.top], [from.x, lane], [to.x, lane], [to.x, to.top]];
  }
  if (detour) {
    const lane = Math.max(from.right, to.right) + 26; // vòng ra bên phải cột ô
    return [[from.right, from.y], [lane, from.y], [lane, to.y], [to.right, to.y]];
  }
  return horizontal ? [[from.right, from.y], [to.left, to.y]] : [[from.x, from.bottom], [to.x, to.top]];
}

/** Gói tin chạy dọc đường nối rồi dừng ở điểm cuối. Đang giảm chuyển động thì đứng sẵn ở điểm cuối. */
function createPacket(points, blocked, animations) {
  const [endX, endY] = points.at(-1);
  const packet = svgElement('circle', { class: `sim-packet${blocked ? ' is-blocked' : ''}`, r: 6, cx: endX, cy: endY });
  if (motionReduced()) return packet;
  const lengths = points.map(([x, y], i) => (i ? Math.hypot(x - points[i - 1][0], y - points[i - 1][1]) : 0));
  const total = lengths.reduce((sum, length) => sum + length, 0);
  let travelled = 0;
  const keyframes = points.map(([cx, cy], i) => {
    travelled += lengths[i];
    return { cx, cy, offset: travelled / total };
  });
  animations.add(packet.animate(keyframes, { duration: 700, easing: 'linear' }));
  return packet;
}

/** Khiên 28px, tâm đặt tại điểm (x, y). */
function createShield([x, y]) {
  const shield = document.createElement('span');
  shield.className = 'sim-shield';
  shield.setAttribute('aria-hidden', 'true');
  shield.innerHTML = icon('shield-check');
  shield.style.left = `${x - 14}px`;
  shield.style.top = `${y - 14}px`;
  return shield;
}

function drawConnections(diagram, nodes, steps, index, result, defense, animations) {
  clearMotionAnimations(animations);
  const svg = diagram.querySelector('.sim-connections');
  const frame = svg.getBoundingClientRect();
  const horizontal = !window.matchMedia('(max-width: 768px)').matches;
  const shieldOffset = horizontal ? 20 : 14; // mép ngoài của khiên cách ô chừng này, phần còn lại lấn vào ô
  svg.setAttribute('viewBox', `0 0 ${frame.width} ${frame.height}`);
  svg.replaceChildren();
  diagram.querySelector('.sim-shield')?.remove();

  const currentStep = steps[index];
  const activeIds = new Set([currentStep.from, currentStep.to]);
  const pastIds = new Set(steps.slice(0, index).flatMap((step) => [step.from, step.to]));
  diagram.querySelectorAll('.sim-node').forEach((node) => {
    const active = activeIds.has(node.dataset.node);
    node.classList.toggle('is-active', active);
    node.classList.toggle('is-past', !active && pastIds.has(node.dataset.node));
    node.classList.toggle('is-blocked', active && result === 'blocked');
  });

  // Hai ô cạnh nhau thì nối thẳng. Đi ngược hoặc nhảy qua ô khác thì đi đường vòng,
  // và đường vòng chỉ hiện ở đúng bước đang chạy để sơ đồ không rối.
  const nodeOrder = new Map(nodes.map((node, nodeIndex) => [node.id, nodeIndex]));
  const isDetour = (step) => nodeOrder.get(step.to) - nodeOrder.get(step.from) !== 1;
  const samePath = (step) => step.from === currentStep.from && step.to === currentStep.to;
  const isVisible = (stepIndex) => stepIndex === index || !(isDetour(steps[stepIndex]) || samePath(steps[stepIndex]));

  // Vẽ bước chưa tới trước, rồi bước đã qua, bước đang chạy sau cùng: đường xám không đè lên đường đỏ
  const stepNumbers = [...steps.keys()];
  const stepOrder = [...stepNumbers.slice(index + 1), ...stepNumbers.slice(0, index + 1)].filter(isVisible);

  stepOrder.forEach((stepIndex) => {
    const step = steps[stepIndex];
    const from = nodeBox(diagram, frame, step.from);
    const to = nodeBox(diagram, frame, step.to);
    if (!from || !to || step.from === step.to) return;

    const points = connectorPoints(from, to, isDetour(step), horizontal);
    const [cornerX, cornerY] = points.at(-2);
    const [endX, endY] = points.at(-1);
    const lastLength = Math.hypot(endX - cornerX, endY - cornerY);
    if (lastLength === 0) return; // sơ đồ đang ẩn nên chưa đo được
    const unitX = (endX - cornerX) / lastLength;
    const unitY = (endY - cornerY) / lastLength;
    const pointBefore = (distance) => [endX - unitX * distance, endY - unitY * distance]; // điểm cách ô đích distance px

    const status = stepIndex < index ? 'passed' : stepIndex === index ? 'current' : 'future';
    const blocked = result === 'blocked' && stepIndex === index;
    const connector = svgElement('g', { class: `sim-connector is-${status}${blocked ? ' is-blocked' : ''}` });
    const linePoints = [...points.slice(0, -1), pointBefore(blocked ? shieldOffset : 11)];
    connector.append(svgElement('polyline', { class: 'sim-connection', points: linePoints.join(' ') }));

    if (blocked) {
      const [x, y] = pointBefore(shieldOffset); // vạch chắn vuông góc với đường nối
      connector.append(svgElement('line', { class: 'sim-barrier', x1: x - unitY * 14, y1: y + unitX * 14, x2: x + unitY * 14, y2: y - unitX * 14 }));
    } else {
      const [x, y] = pointBefore(12); // chân của đầu mũi tên
      connector.append(svgElement('polygon', { class: 'sim-arrow', points: `${pointBefore(1)} ${x - unitY * 6},${y + unitX * 6} ${x + unitY * 6},${y - unitX * 6}` }));
    }
    if (stepIndex === index) {
      connector.append(createPacket([...points.slice(0, -1), pointBefore(blocked ? shieldOffset + 10 : 18)], blocked, animations));
      if (defense) diagram.append(createShield(pointBefore(shieldOffset - 14)));
    }
    svg.append(connector);
  });
}

export function createSimulation(container, scenario, { inputId, defense = false, onChange = () => {} } = {}) {
  container.__attackSimCleanup?.();
  const input = scenario.inputs.find((item) => item.id === inputId) ?? scenario.inputs[0];
  const total = scenario.steps.length;
  let index = 0;
  let timer = null;
  let diagram = null;
  const animations = new Set();

  function state() {
    const result = resultFor(index, total, input, defense, scenario.control);
    return { index, total, step: scenario.steps[index], input, defense, result };
  }

  function stop() {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
    clearMotionAnimations(animations);
  }

  /** Vẽ lại thì nút đang có con trỏ bàn phím bị thay bằng nút mới. Trả về hàm đưa con trỏ về đúng nút đó. */
  function keepFocus() {
    if (!container.contains(document.activeElement)) return () => {};
    const { name, value } = [...document.activeElement.attributes].find((item) => item.name.startsWith('data-sim-')) ?? {};
    return () => {
      const button = name && container.querySelector(`[${name}="${value}"]:not(:disabled)`);
      (button || container.querySelector('[data-sim-step][aria-current="step"]')).focus({ preventScroll: true }); // nút cũ bị khóa thì sang ô số bước
    };
  }

  function draw() {
    clearMotionAnimations(animations);
    const restoreFocus = keepFocus();
    const current = state();
    const step = current.step;
    const data = current.result === 'blocked' && scenario.control?.blockedData
      ? scenario.control.blockedData
      : step.data;
    const terminalResultClass = current.result === 'success' ? ' is-hit' : current.result === 'blocked' ? ' is-blocked' : '';
    const result = current.result === 'running' ? '' : `
      <div class="callout sim-result tone-${current.result === 'success' ? 'attack' : current.result === 'blocked' || current.result === 'safe' ? 'defense' : 'wait'}">
        ${icon(current.result === 'blocked' || current.result === 'safe' ? 'shield-check' : 'bug')}
        <div><strong>${current.result === 'success' ? 'Bị tấn công' : current.result === 'blocked' ? `Đã chặn ở bước ${index + 1}` : 'An toàn'}</strong><p>${escapeHtml(outcomeText(current.result, scenario))}</p></div>
      </div>`;

    container.innerHTML = `
      <div class="sim-head" aria-live="polite">
        <h2><span class="eyebrow">Bước ${index + 1}/${total}</span> ${escapeHtml(step.title)}</h2>
      </div>
      <div class="sim-controls">
        <div class="steps" role="group" aria-label="Các bước mô phỏng">
          ${scenario.steps.map((_, stepIndex) => `<button class="step-dot${stepIndex < index ? ' is-done' : ''}" type="button" data-sim-step="${stepIndex}" aria-label="Bước ${stepIndex + 1}" aria-current="${stepIndex === index ? 'step' : 'false'}"${current.result === 'blocked' && stepIndex > index ? ' disabled' : ''}>${stepIndex + 1}</button>`).join('')}
        </div>
        <button class="btn" type="button" data-sim-prev>${icon('arrow-left')}Bước trước</button>
        <button class="btn btn-primary btn-go" type="button" data-sim-next${current.result !== 'running' || index >= total - 1 ? ' disabled' : ''}>Bước tiếp</button>
        <button class="btn" type="button" data-sim-play>${icon('play')}Tự chạy</button>
        <button class="btn btn-ghost" type="button" data-sim-reset>${icon('rotate-ccw')}Từ đầu</button>
      </div>
      <div class="sim-diagram" data-sim-diagram style="--node-count: ${scenario.nodes.length}">
        <svg class="sim-connections" aria-hidden="true"></svg>
        <div class="sim-nodes">
          ${scenario.nodes.map((node) => `<div class="sim-node" data-node="${escapeHtml(node.id)}">${icon(node.icon)}<span>${escapeHtml(node.label)}</span></div>`).join('')}
        </div>
      </div>
      <div class="sim-machine">
        <p class="label">Máy đang thấy</p>
        <div class="code sim-terminal is-typing${terminalResultClass}">${renderData(data, input)}${current.result === 'blocked' ? '<span class="sim-terminal-badge">[BLOCKED]</span>' : ''}</div>
      </div>
      ${result}
      <div class="lanes">
        <article class="lane lane-attack"><h3 class="lane-title">${icon('bug')}Kẻ tấn công</h3><p>${renderData(step.attack, input)}</p></article>
        <article class="lane lane-defense"><h3 class="lane-title">${icon('shield')}Phòng thủ</h3><p>${renderData(step.defense, input)}</p></article>
      </div>
      `;

    diagram = container.querySelector('[data-sim-diagram]');
    drawConnections(diagram, scenario.nodes, scenario.steps, index, current.result, defense, animations);
    bindControls();
    restoreFocus();
    onChange(current);
  }

  function goTo(target) {
    const requested = Number(target);
    const blockedAt = input.risky && defense && scenario.control?.stopsAt
      ? scenario.control.stopsAt - 1
      : !input.risky && input.stopsAt ? input.stopsAt - 1 : total - 1;
    index = Math.max(0, Math.min(blockedAt, requested));
    draw();
  }

  function userGoTo(target) {
    stop();
    goTo(target);
  }

  function next() {
    if (state().result !== 'running') return;
    userGoTo(index + 1);
  }

  function prev() {
    userGoTo(index - 1);
  }

  function play() {
    if (timer !== null) {
      stop();
      return;
    }
    if (state().result !== 'running') return;
    timer = window.setInterval(() => {
      if (state().result !== 'running') {
        stop();
        return;
      }
      index = Math.min(total - 1, index + 1);
      draw();
      if (state().result !== 'running') stop();
    }, AUTO_PLAY_DELAY);
  }

  function bindControls() {
    container.querySelector('[data-sim-reset]').addEventListener('click', () => userGoTo(0));
    container.querySelector('[data-sim-prev]').addEventListener('click', prev);
    container.querySelector('[data-sim-next]').addEventListener('click', next);
    container.querySelector('[data-sim-play]').addEventListener('click', play);
    container.querySelectorAll('[data-sim-step]').forEach((button) => button.addEventListener('click', () => userGoTo(button.dataset.simStep)));
  }

  draw();
  const resizeHandler = () => diagram && drawConnections(diagram, scenario.nodes, scenario.steps, index, state().result, defense, animations);
  window.addEventListener('resize', resizeHandler, { passive: true });
  const destroy = () => {
    stop();
    window.removeEventListener('resize', resizeHandler);
    if (container.__attackSimCleanup === destroy) delete container.__attackSimCleanup;
  };
  container.__attackSimCleanup = destroy;

  return { next, prev, goTo, play, stop, state, destroy };
}
