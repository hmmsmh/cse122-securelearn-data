/* ==========================================================================
   SecureLearn · Máy chạy mô phỏng tấn công – phòng thủ
   Người phụ trách: SV1 – Trần Xuân Bách (TASK-04).

   BẢN TẠM: mới liệt kê tên các bước, để những trang dùng chung tệp này không bị lỗi.
   TASK-04 viết lại phần thân. Giữ nguyên tên hàm, tham số và kết quả trả về dưới đây,
   vì TASK-12, TASK-15 và TASK-20 đều gọi tới.

   createSimulation(container, scenario, { inputId, defense, onChange })
     container  phần tử để vẽ mô phỏng vào
     scenario   một bản ghi attackScenarios trong db.json
     inputId    mã dữ liệu đầu vào đang chọn, mặc định là inputs[0].id
     defense    true nếu bật phòng thủ (scenario.control)
     onChange   hàm được gọi mỗi khi đổi bước, nhận vào state

   Trả về { next, prev, goTo, play, stop, state }
     state() → { index, total, step, input, defense, result }
     result  'running' đang chạy · 'success' tấn công thành công · 'blocked' bị chặn · 'safe' đầu vào vô hại

   Luật dừng
     đầu vào nguy hiểm + bật phòng thủ → dừng ở bước scenario.control.stopsAt, kết quả 'blocked'
     đầu vào nguy hiểm + tắt phòng thủ → chạy hết các bước, kết quả 'success'
     đầu vào vô hại                    → dừng ở input.stopsAt (nếu có) hoặc chạy hết, kết quả 'safe'

   Khung "Máy đang thấy"
     bình thường hiện step.data, ở bước bị chặn hiện scenario.control.blockedData
     {input}   thay bằng input.value, bọc trong <mark>
     {escaped} thay bằng input.value sau khi escapeHtml, để người học nhìn thấy &lt; và &gt;
     Cả hai đều phải escapeHtml trước khi đưa vào innerHTML
   ========================================================================== */
import { escapeHtml } from './ui.js';

export function createSimulation(container, scenario, { inputId, defense = false, onChange = () => {} } = {}) {
  const input = scenario.inputs.find((item) => item.id === inputId) ?? scenario.inputs[0];
  const total = scenario.steps.length;
  let index = 0;

  const state = () => ({ index, total, step: scenario.steps[index], input, defense, result: 'running' });

  function goTo(target) {
    index = Math.max(0, Math.min(total - 1, target));
    container.innerHTML = `<ol class="stack">${scenario.steps
      .map((step, i) => `<li>${i === index ? '<strong>' : ''}Bước ${i + 1}. ${escapeHtml(step.title)}${i === index ? '</strong>' : ''}</li>`)
      .join('')}</ol>`;
    onChange(state());
  }

  goTo(0);
  return {
    next: () => goTo(index + 1),
    prev: () => goTo(index - 1),
    goTo,
    play: () => console.info('TASK-04: chưa viết phần tự chạy'),
    stop: () => {},
    state,
  };
}
