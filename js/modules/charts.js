/* ==========================================================================
   SecureLearn · Biểu đồ dùng chung, vẽ bằng HTML và CSS (không dùng thư viện)
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-13).

   Ba màn 09, 13 và 14 cùng gọi renderBars, nên tên hàm và tham số giữ nguyên.

   renderBars(container, rows, { caption, unit, max })
     rows     [{ label, value, note, tone, total }]
              tone  = 'attack' | 'defense' | 'wait' hoặc bỏ trống (màu trung tính)
              total = mẫu số của hàng, dùng khi mỗi thanh có thang riêng ("4/6").
                      Có total thì thanh dài value/total, số hiện "4/6".
              Không có total thì thanh dài value/max, số hiện "8" (hoặc "8%" nếu có unit).
     caption  câu mô tả biểu đồ, in thành <figcaption>
     unit     đơn vị ghi sau số, ví dụ '%'
     max      giá trị lớn nhất của trục, mặc định lấy số lớn nhất trong rows

   Biểu đồ là <figure> có <figcaption>. Nhãn và số là chữ thật trong danh sách
   nên trình đọc màn hình đọc được; thanh chỉ là hình, đánh dấu aria-hidden.
   ========================================================================== */
import { escapeHtml, formatNumber } from './ui.js';

const TONES = ['attack', 'defense', 'wait'];

/** Độ dài thanh, tính theo phần trăm. Kẹp trong 0–100 để thanh không tràn khỏi rãnh. */
function percentOf(row, ceiling) {
  const scale = row.total ?? ceiling; // thang riêng của hàng đứng trước thang chung
  if (!scale) return 0;
  return Math.min(100, Math.max(0, (row.value / scale) * 100));
}

/** Số ở cuối hàng: "4/6" khi có mẫu số, "8" hoặc "8%" khi không. */
function valueText(row, unit) {
  const value = formatNumber(row.value);
  return row.total == null ? `${value}${escapeHtml(unit)}` : `${value}/${formatNumber(row.total)}`;
}

function rowHtml(row, ceiling, unit) {
  const tone = TONES.includes(row.tone) ? ` data-tone="${row.tone}"` : '';
  const note = row.note ? `<span class="bar-note">${escapeHtml(row.note)}</span>` : '';
  return `
    <li class="bar-row" data-label="${escapeHtml(row.label)}"${tone}>
      <span class="bar-label">${escapeHtml(row.label)}${note}</span>
      <span class="bar-track" aria-hidden="true"><span class="bar-fill" style="--value: ${percentOf(row, ceiling).toFixed(2)}%"></span></span>
      <span class="bar-value">${valueText(row, unit)}</span>
    </li>`;
}

export function renderBars(container, rows, { caption = '', unit = '', max } = {}) {
  const highest = Math.max(0, ...rows.map((row) => row.total ?? row.value));
  const ceiling = max ?? highest;
  container.innerHTML = `
    <figure class="bars">
      <figcaption class="bars-title">${escapeHtml(caption)}</figcaption>
      <ul class="bars-list">${rows.map((row) => rowHtml(row, ceiling, unit)).join('')}</ul>
    </figure>`;
}
