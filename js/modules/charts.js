/* ==========================================================================
   SecureLearn · Biểu đồ dùng chung, vẽ bằng HTML và CSS (không dùng thư viện)
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-13).

   BẢN TẠM: renderBars mới in ra bảng chữ. TASK-13 viết phần vẽ.
   Giữ nguyên tên hàm và tham số, vì ba màn 09, 13 và 14 đều gọi tới.

   renderBars(container, rows, { caption, unit, max })
     rows     [{ label, value, note, tone }]   tone = 'attack' | 'defense' | 'wait' hoặc bỏ trống
     caption  câu mô tả biểu đồ, đọc được bằng trình đọc màn hình
     unit     đơn vị ghi sau số, ví dụ '%'
     max      giá trị lớn nhất của trục, mặc định lấy số lớn nhất trong rows
   ========================================================================== */
import { escapeHtml, formatNumber } from './ui.js';

export function renderBars(container, rows, { caption, unit = '' } = {}) {
  container.innerHTML = `
    <table class="table">
      <caption class="visually-hidden">${escapeHtml(caption)}</caption>
      <tbody>${rows
        .map((row) => `<tr><th scope="row">${escapeHtml(row.label)}</th><td class="num">${formatNumber(row.value)}${escapeHtml(unit)}</td></tr>`)
        .join('')}</tbody>
    </table>`;
}
