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

function drawConnections(diagram, nodes, steps, index, result) {
  const svg = diagram.querySelector('.sim-connections');
  const diagramRect = svg.getBoundingClientRect();
  const horizontal = !window.matchMedia('(max-width: 768px)').matches;
  svg.setAttribute('viewBox', `0 0 ${diagramRect.width} ${diagramRect.height}`);
  svg.replaceChildren();

  const stepOrder = steps.map((_, stepIndex) => stepIndex).filter((stepIndex) => stepIndex !== index);
  stepOrder.push(index);
  stepOrder.forEach((stepIndex) => {
    const step = steps[stepIndex];
    const from = nodes.find((node) => node.id === step.from);
    const to = nodes.find((node) => node.id === step.to);
    if (!from || !to) return;

    const fromRect = diagram.querySelector(`[data-node="${CSS.escape(from.id)}"]`).getBoundingClientRect();
    const toRect = diagram.querySelector(`[data-node="${CSS.escape(to.id)}"]`).getBoundingClientRect();
    const fromCenter = horizontal ? fromRect.left + fromRect.width / 2 : fromRect.top + fromRect.height / 2;
    const toCenter = horizontal ? toRect.left + toRect.width / 2 : toRect.top + toRect.height / 2;
    const reverse = fromCenter > toCenter;
    const x1 = (horizontal ? (reverse ? fromRect.left : fromRect.right) : fromRect.left + fromRect.width / 2) - diagramRect.left;
    const y1 = (horizontal ? fromRect.top + fromRect.height / 2 : (reverse ? fromRect.top : fromRect.bottom)) - diagramRect.top;
    const x2 = (horizontal ? (reverse ? toRect.right : toRect.left) : toRect.left + toRect.width / 2) - diagramRect.left;
    const y2 = (horizontal ? toRect.top + toRect.height / 2 : (reverse ? toRect.bottom : toRect.top)) - diagramRect.top;
    const length = Math.hypot(x2 - x1, y2 - y1);
    if (length === 0) return;
    const directionX = (x2 - x1) / length;
    const directionY = (y2 - y1) / length;
    const status = stepIndex < index ? 'passed' : stepIndex === index ? 'current' : 'future';
    const blocked = result === 'blocked' && stepIndex === index;
    const tipOffset = blocked ? 24 : 6;
    const tipX = x2 - directionX * tipOffset;
    const tipY = y2 - directionY * tipOffset;
    const baseX = tipX - directionX * 10;
    const baseY = tipY - directionY * 10;
    const connector = document.createElementNS(svg.namespaceURI, 'g');
    connector.setAttribute('class', `sim-connector is-${status}`);

    const line = document.createElementNS(svg.namespaceURI, 'line');
    line.setAttribute('x1', x1 + directionX * 6);
    line.setAttribute('y1', y1 + directionY * 6);
    line.setAttribute('x2', baseX + directionX);
    line.setAttribute('y2', baseY + directionY);
    line.setAttribute('class', 'sim-connection');

    const arrow = document.createElementNS(svg.namespaceURI, 'polygon');
    arrow.setAttribute('class', 'sim-arrow');
    arrow.setAttribute('points', `
      ${tipX},${tipY}
      ${baseX - directionY * 5},${baseY + directionX * 5}
      ${baseX + directionY * 5},${baseY - directionX * 5}
    `);
    connector.append(line, arrow);

    if (blocked) {
      const clearance = document.createElementNS(svg.namespaceURI, 'line');
      clearance.setAttribute('x1', tipX);
      clearance.setAttribute('y1', tipY);
      clearance.setAttribute('x2', x2);
      clearance.setAttribute('y2', y2);
      clearance.setAttribute('class', 'sim-barrier-clearance');

      const barrier = document.createElementNS(svg.namespaceURI, 'line');
      const barrierX = x2 - directionX * 14;
      const barrierY = y2 - directionY * 14;
      barrier.setAttribute('x1', barrierX - directionY * 14);
      barrier.setAttribute('y1', barrierY + directionX * 14);
      barrier.setAttribute('x2', barrierX + directionY * 14);
      barrier.setAttribute('y2', barrierY - directionX * 14);
      barrier.setAttribute('class', 'sim-barrier');
      connector.prepend(clearance);
      connector.append(barrier);
    }
    svg.append(connector);
  });
}

export function createSimulation(container, scenario, { inputId, defense = false, onChange = () => {} } = {}) {
  const input = scenario.inputs.find((item) => item.id === inputId) ?? scenario.inputs[0];
  const total = scenario.steps.length;
  let index = 0;
  let timer = null;
  let diagram = null;

  function state() {
    const result = resultFor(index, total, input, defense, scenario.control);
    return { index, total, step: scenario.steps[index], input, defense, result };
  }

  function stop() {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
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
    const restoreFocus = keepFocus();
    const current = state();
    const step = current.step;
    const data = current.result === 'blocked' && scenario.control?.blockedData
      ? scenario.control.blockedData
      : step.data;
    const title = `${index + 1}/${total} ${escapeHtml(step.title)}`;
    const result = current.result === 'running' ? '' : `
      <div class="sim-result tone-${current.result === 'success' ? 'attack' : current.result === 'blocked' || current.result === 'safe' ? 'defense' : 'wait'}">
        ${icon(current.result === 'blocked' || current.result === 'safe' ? 'shield-check' : 'bug')}
        <div><strong>${current.result === 'success' ? 'Bị tấn công' : current.result === 'blocked' ? `Đã chặn ở bước ${index + 1}` : 'An toàn'}</strong><p>${escapeHtml(outcomeText(current.result, scenario))}</p></div>
      </div>`;

    container.innerHTML = `
      <div class="sim-head" aria-live="polite">
        <h2>${title}</h2>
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
        <div class="code">${renderData(data, input)}</div>
      </div>
      ${result}
      <div class="lanes">
        <article class="lane lane-attack"><h3 class="lane-title">${icon('bug')}Kẻ tấn công</h3><p>${renderData(step.attack, input)}</p></article>
        <article class="lane lane-defense"><h3 class="lane-title">${icon('shield')}Phòng thủ</h3><p>${renderData(step.defense, input)}</p></article>
      </div>
      <div class="sim-controls">
        <button class="btn" type="button" data-sim-prev>${icon('arrow-left')}Bước trước</button>
        <div class="steps" role="group" aria-label="Các bước mô phỏng">
          ${scenario.steps.map((_, stepIndex) => `<button class="step-dot${stepIndex < index ? ' is-done' : ''}" type="button" data-sim-step="${stepIndex}" aria-label="Bước ${stepIndex + 1}" aria-current="${stepIndex === index ? 'step' : 'false'}"${current.result === 'blocked' && stepIndex > index ? ' disabled' : ''}>${stepIndex + 1}</button>`).join('')}
        </div>
        <button class="btn btn-primary" type="button" data-sim-next${current.result !== 'running' || index >= total - 1 ? ' disabled' : ''}>${icon('arrow-right')}Bước tiếp</button>
        <button class="btn" type="button" data-sim-play>${icon('play')}Tự chạy</button>
      </div>`;

    diagram = container.querySelector('[data-sim-diagram]');
    drawConnections(diagram, scenario.nodes, scenario.steps, index, current.result);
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
  window.addEventListener('resize', () => diagram && drawConnections(diagram, scenario.nodes, scenario.steps, index, state().result), { passive: true });

  return { next, prev, goTo, play, stop, state };
}
