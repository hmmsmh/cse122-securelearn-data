/* ==========================================================================
   SecureLearn · Máy chạy mô phỏng tấn công – phòng thủ
   Người phụ trách: SV1 – Trần Xuân Bách (TASK-04).

   createSimulation(container, scenario, { inputId, defense, onChange })
     Trả về { next, prev, goTo, play, stop, state }.
   ========================================================================== */
import { escapeHtml, icon } from './ui.js';

const AUTO_PLAY_DELAY = 2500;

const SCENARIO_GUIDANCE = {
  'SQL Injection': {
    focus: 'Dữ liệu đầu vào không được trở thành một phần của câu lệnh.',
    signs: 'Dấu nháy hoặc toán tử trong ô nhập làm thay đổi ý nghĩa truy vấn.',
    defense: 'Dùng tham số hóa, kiểm tra đầu vào và cấp quyền tối thiểu cho tài khoản cơ sở dữ liệu.',
  },
  Phishing: {
    focus: 'Tên hiển thị của liên kết không chứng minh được nơi liên kết sẽ mở.',
    signs: 'Thư tạo cảm giác khẩn cấp, tên miền gần giống và yêu cầu nhập thông tin đăng nhập.',
    defense: 'Tự mở dịch vụ từ ứng dụng hoặc địa chỉ đã biết, sau đó báo cáo thư đáng ngờ.',
  },
  'Brute-force': {
    focus: 'Mật khẩu dễ đoán cho phép công cụ thử tự động với tốc độ cao.',
    signs: 'Nhiều lần đăng nhập thất bại liên tiếp hoặc cảnh báo đăng nhập từ thiết bị lạ.',
    defense: 'Dùng mật khẩu dài, giới hạn tốc độ, khóa tạm thời và bật xác thực hai lớp.',
  },
  XSS: {
    focus: 'Nội dung do người dùng nhập phải được xem là dữ liệu trước khi hiển thị.',
    signs: 'HTML hoặc mã sự kiện xuất hiện trong nội dung được đưa lại vào trang.',
    defense: 'Mã hóa đầu ra, dùng textContent và thêm chính sách Content Security Policy phù hợp.',
  },
};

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

function guidanceFor(scenario, step) {
  const guidance = SCENARIO_GUIDANCE[scenario.type] ?? {
    focus: 'Mỗi bước đều cần xác định dữ liệu nào đang được tin cậy.',
    signs: 'Tìm điểm mà dữ liệu hoặc quyền truy cập đi qua mà không được kiểm tra.',
    defense: 'Giảm dữ liệu được tin cậy, giới hạn quyền và ghi nhận hành vi bất thường.',
  };
  return { ...guidance, step: step.defense };
}

function renderData(template, input) {
  const escaped = template.includes('{escaped}');
  return replaceData(template, input, escaped);
}

function clearMotionAnimations(animations) {
  animations.forEach((animation) => animation.cancel());
  animations.clear();
}

function drawConnections(diagram, nodes, steps, index, result, defense, animations) {
  clearMotionAnimations(animations);
  const svg = diagram.querySelector('.sim-connections');
  const diagramRect = svg.getBoundingClientRect();
  const horizontal = !window.matchMedia('(max-width: 768px)').matches;
  svg.setAttribute('viewBox', `0 0 ${diagramRect.width} ${diagramRect.height}`);
  svg.replaceChildren();

  const currentStep = steps[index];
  const activeIds = new Set([currentStep.from, currentStep.to]);
  const pastIds = new Set(steps.slice(0, index).flatMap((step) => [step.from, step.to]));
  diagram.querySelectorAll('.sim-node').forEach((node) => {
    const active = activeIds.has(node.dataset.node);
    node.classList.toggle('is-active', active);
    node.classList.toggle('is-past', !active && pastIds.has(node.dataset.node));
    node.classList.toggle('is-blocked', active && result === 'blocked');
  });

  const nodeOrder = new Map(nodes.map((node, nodeIndex) => [node.id, nodeIndex]));
  const reverseSteps = steps.filter((step) => nodeOrder.get(step.from) > nodeOrder.get(step.to));
  const overlapsForwardStep = (stepIndex) => {
    const step = steps[stepIndex];
    const fromIndex = nodeOrder.get(step.from);
    const toIndex = nodeOrder.get(step.to);
    if (fromIndex == null || toIndex == null || fromIndex <= toIndex) return false;
    const start = Math.min(fromIndex, toIndex);
    const end = Math.max(fromIndex, toIndex);
    return steps.some((candidate, candidateIndex) => {
      if (candidateIndex === stepIndex) return false;
      const candidateFrom = nodeOrder.get(candidate.from);
      const candidateTo = nodeOrder.get(candidate.to);
      if (candidateFrom == null || candidateTo == null || candidateFrom >= candidateTo) return false;
      return Math.max(start, candidateFrom) < Math.min(end, candidateTo);
    });
  };
  const visibleStep = (stepIndex) => !overlapsForwardStep(stepIndex);
  const stepOrder = steps.map((_, stepIndex) => stepIndex).filter((stepIndex) => visibleStep(stepIndex) && stepIndex !== index);
  if (visibleStep(index)) stepOrder.push(index);
  stepOrder.forEach((stepIndex) => {
    const step = steps[stepIndex];
    const from = nodes.find((node) => node.id === step.from);
    const to = nodes.find((node) => node.id === step.to);
    if (!from || !to) return;

    const fromRect = diagram.querySelector(`[data-node="${CSS.escape(from.id)}"]`).getBoundingClientRect();
    const toRect = diagram.querySelector(`[data-node="${CSS.escape(to.id)}"]`).getBoundingClientRect();
    const fromCenter = horizontal ? fromRect.left + fromRect.width / 2 : fromRect.top + fromRect.height / 2;
    const toCenter = horizontal ? toRect.left + toRect.width / 2 : toRect.top + toRect.height / 2;
    const reverse = horizontal
      ? fromCenter > toCenter
      : fromRect.top > toRect.top;
    const reverseLane = reverseSteps.indexOf(step);
    const fromLeft = fromRect.left - diagramRect.left;
    const fromRight = fromRect.right - diagramRect.left;
    const fromTop = fromRect.top - diagramRect.top;
    const fromBottom = fromRect.bottom - diagramRect.top;
    const toLeft = toRect.left - diagramRect.left;
    const toRight = toRect.right - diagramRect.left;
    const toTop = toRect.top - diagramRect.top;
    const toBottom = toRect.bottom - diagramRect.top;
    let points;
    if (horizontal && reverse) {
      const lane = Math.max(14, Math.min(fromTop, toTop) - 24 - reverseLane * 22);
      points = [[fromLeft, (fromTop + fromBottom) / 2], [fromLeft, lane], [toRight, lane], [toRight, (toTop + toBottom) / 2]];
    } else if (!horizontal && reverse) {
      const lane = Math.min(diagramRect.width - 14, Math.max(fromRight, toRight) + 24 + reverseLane * 22);
      points = [[(fromLeft + fromRight) / 2, fromTop], [lane, fromTop], [lane, toBottom], [(toLeft + toRight) / 2, toBottom]];
    } else if (horizontal) {
      points = [[fromRight, (fromTop + fromBottom) / 2], [toLeft, (toTop + toBottom) / 2]];
    } else {
      points = [[(fromLeft + fromRight) / 2, fromBottom], [(toLeft + toRight) / 2, toTop]];
    }
    const [startPoint, endPoint] = [points[0], points.at(-1)];
    const directionX = endPoint[0] - points.at(-2)[0];
    const directionY = endPoint[1] - points.at(-2)[1];
    const segmentLength = Math.hypot(directionX, directionY);
    const unitX = directionX / segmentLength;
    const unitY = directionY / segmentLength;
    const pathData = points.map(([x, y], pointIndex) => `${pointIndex ? 'L' : 'M'} ${x} ${y}`).join(' ');
    const length = points.slice(1).reduce((sum, point, pointIndex) => sum + Math.hypot(point[0] - points[pointIndex][0], point[1] - points[pointIndex][1]), 0);
    if (length === 0) return;
    const status = stepIndex < index ? 'passed' : stepIndex === index ? 'current' : 'future';
    const blocked = result === 'blocked' && stepIndex === index;
    const tipOffset = blocked ? 24 : 10;
    const tipX = endPoint[0] - unitX * tipOffset;
    const tipY = endPoint[1] - unitY * tipOffset;
    const baseX = tipX - unitX * 10;
    const baseY = tipY - unitY * 10;
    const connector = document.createElementNS(svg.namespaceURI, 'g');
    connector.setAttribute('class', `sim-connector is-${status}${blocked ? ' is-blocked' : ''}`);

    const line = document.createElementNS(svg.namespaceURI, 'path');
    line.setAttribute('d', pathData);
    line.setAttribute('class', 'sim-connection');

    const arrow = document.createElementNS(svg.namespaceURI, 'polygon');
    arrow.setAttribute('class', 'sim-arrow');
    arrow.setAttribute('points', `
      ${tipX},${tipY}
      ${baseX - unitY * 5},${baseY + unitX * 5}
      ${baseX + unitY * 5},${baseY - unitX * 5}
    `);
    connector.append(line, arrow);

    if (status === 'current') {
      const packet = document.createElementNS(svg.namespaceURI, 'circle');
      const firstSegment = points[1] ?? endPoint;
      const firstLength = Math.hypot(firstSegment[0] - startPoint[0], firstSegment[1] - startPoint[1]);
      const packetStart = [
        startPoint[0] + ((firstSegment[0] - startPoint[0]) / firstLength) * 10,
        startPoint[1] + ((firstSegment[1] - startPoint[1]) / firstLength) * 10,
      ];
      const packetEnd = blocked
        ? [tipX, tipY]
        : [endPoint[0] - unitX * 10, endPoint[1] - unitY * 10];
      const flowPoints = [packetStart, ...points.slice(1, -1), packetEnd];
      packet.setAttribute('class', `sim-packet${blocked ? ' is-blocked' : ''}`);
      packet.setAttribute('r', '6');
      packet.setAttribute('cx', packetStart[0]);
      packet.setAttribute('cy', packetStart[1]);
      connector.append(packet);
      if (!motionReduced()) {
        const flowLength = flowPoints.slice(1).reduce((sum, point, pointIndex) => sum + Math.hypot(point[0] - flowPoints[pointIndex][0], point[1] - flowPoints[pointIndex][1]), 0);
        let travelled = 0;
        const keyframes = flowPoints.map((point, pointIndex) => {
          if (pointIndex > 0) travelled += Math.hypot(point[0] - flowPoints[pointIndex - 1][0], point[1] - flowPoints[pointIndex - 1][1]);
          return { cx: point[0], cy: point[1], offset: travelled / flowLength };
        });
        const animation = packet.animate(keyframes, { duration: 700, easing: 'linear', fill: 'forwards' });
        animations.add(animation);
      } else {
        packet.setAttribute('cx', packetEnd[0]);
        packet.setAttribute('cy', packetEnd[1]);
      }
    }

    if (blocked) {
      const clearance = document.createElementNS(svg.namespaceURI, 'line');
      clearance.setAttribute('x1', tipX);
      clearance.setAttribute('y1', tipY);
      clearance.setAttribute('x2', endPoint[0]);
      clearance.setAttribute('y2', endPoint[1]);
      clearance.setAttribute('class', 'sim-barrier-clearance');

      const barrier = document.createElementNS(svg.namespaceURI, 'line');
      const barrierX = endPoint[0] - unitX * 14;
      const barrierY = endPoint[1] - unitY * 14;
      barrier.setAttribute('x1', barrierX - unitY * 14);
      barrier.setAttribute('y1', barrierY + unitX * 14);
      barrier.setAttribute('x2', barrierX + unitY * 14);
      barrier.setAttribute('y2', barrierY - unitX * 14);
      barrier.setAttribute('class', 'sim-barrier');
      connector.prepend(clearance);
      connector.append(barrier);
    }
    svg.append(connector);
  });

  diagram.querySelector('.sim-shield')?.remove();
  if (defense) {
    const target = nodes.find((node) => node.id === currentStep.to);
    const targetElement = diagram.querySelector(`[data-node="${CSS.escape(target.id)}"]`);
    if (targetElement) {
      const targetRect = targetElement.getBoundingClientRect();
      const shield = document.createElement('span');
      shield.className = `sim-shield is-visible${result === 'blocked' ? ' is-blocked' : ''}`;
      shield.setAttribute('aria-hidden', 'true');
      shield.innerHTML = icon('shield-check');
      shield.style.left = `${(horizontal ? targetRect.left - diagramRect.left - 14 : targetRect.left - diagramRect.left + targetRect.width / 2 - 14)}px`;
      shield.style.top = `${(horizontal ? targetRect.top - diagramRect.top + targetRect.height / 2 - 14 : targetRect.top - diagramRect.top - 14)}px`;
      diagram.append(shield);
    }
  }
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
    const guidance = guidanceFor(scenario, step);
    const title = `${index + 1}/${total} ${escapeHtml(step.title)}`;
    const terminalResultClass = current.result === 'success' ? ' is-hit' : current.result === 'blocked' ? ' is-blocked' : '';
    const result = current.result === 'running' ? '' : `
      <div class="sim-result tone-${current.result === 'success' ? 'attack' : current.result === 'blocked' || current.result === 'safe' ? 'defense' : 'wait'}">
        ${icon(current.result === 'blocked' || current.result === 'safe' ? 'shield-check' : 'bug')}
        <div><strong>${current.result === 'success' ? 'Bị tấn công' : current.result === 'blocked' ? `Đã chặn ở bước ${index + 1}` : 'An toàn'}</strong><p>${escapeHtml(outcomeText(current.result, scenario))}</p></div>
      </div>`;

    container.innerHTML = `
      <div class="sim-head" aria-live="polite">
        <h2>${title}</h2>
        <div class="sim-stepper" style="--step-count: ${total}" role="progressbar" aria-label="Tiến độ mô phỏng" aria-valuemin="1" aria-valuemax="${total}" aria-valuenow="${index + 1}">
          ${scenario.steps.map((_, stepIndex) => `<span class="${stepIndex <= index ? stepIndex === index ? 'is-current' : 'is-done' : ''}"></span>`).join('')}
        </div>
      </div>
      <div class="sim-controls">
        <button class="btn" type="button" data-sim-prev>${icon('arrow-left')}Bước trước</button>
        <div class="steps" role="group" aria-label="Các bước mô phỏng">
          ${scenario.steps.map((_, stepIndex) => `<button class="step-dot${stepIndex < index ? ' is-done' : ''}" type="button" data-sim-step="${stepIndex}" aria-label="Bước ${stepIndex + 1}" aria-current="${stepIndex === index ? 'step' : 'false'}"${current.result === 'blocked' && stepIndex > index ? ' disabled' : ''}>${stepIndex + 1}</button>`).join('')}
        </div>
        <button class="btn btn-primary" type="button" data-sim-next${current.result !== 'running' || index >= total - 1 ? ' disabled' : ''}>${icon('arrow-right')}Bước tiếp</button>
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
      <section class="sim-takeaway" aria-labelledby="sim-takeaway-title">
        <h3 id="sim-takeaway-title">Sau bước này nên nhớ</h3>
        <ul>
          <li><strong>Điểm trọng tâm</strong><span>${escapeHtml(guidance.focus)}</span></li>
          <li><strong>Dấu hiệu cần nhận ra</strong><span>${escapeHtml(guidance.signs)}</span></li>
          <li><strong>Phòng thủ nên dùng</strong><span>${escapeHtml(guidance.defense)}</span></li>
        </ul>
      </section>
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
