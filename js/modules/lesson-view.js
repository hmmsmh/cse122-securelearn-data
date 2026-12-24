/* ==========================================================================
   SecureLearn · Vẽ nội dung một bài giảng
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-10).

   Hai màn 04 và 11 đều gọi tới, nên giữ nguyên tên hàm và tham số.
   Chỉ dùng lớp có sẵn trong css/style.css, để màn nào gọi cũng hiện đúng mà không cần thêm CSS.

   renderLesson(container, lesson)
     lesson.blocks là mảng các khối:
       { type: 'text', text }                 đoạn văn
       { type: 'note', text }                 điều cần nhớ, đóng khung
       { type: 'code', text }                 chữ mono, lớp .code
       { type: 'steps', items }               danh sách đánh số
       { type: 'compare', left, right }       hai cột, mỗi bên { title, items }
       { type: 'lanes', attack, defense }     hai làn .lanes
   ========================================================================== */
import { escapeHtml, icon } from './ui.js';

const listItems = (items) => items.map((item) => `<li>${escapeHtml(item)}</li>`).join('');

const compareSide = ({ title, items }) => `
  <div class="card card-tight">
    <h3>${escapeHtml(title)}</h3>
    <ul class="stack">${listItems(items)}</ul>
  </div>`;

/** Mỗi loại khối một hàm vẽ. Thêm loại mới thì thêm một dòng ở đây. */
const DRAW = {
  text: ({ text }) => `<p>${escapeHtml(text)}</p>`,
  note: ({ text }) => `<p class="card card-tight"><strong>Cần nhớ:</strong> ${escapeHtml(text)}</p>`,
  code: ({ text }) => `<code class="code">${escapeHtml(text)}</code>`,
  steps: ({ items }) => `
    <ol class="list">${items.map((item, i) => `<li><span class="mono muted">${i + 1}</span><span class="grow">${escapeHtml(item)}</span></li>`).join('')}</ol>`,
  compare: ({ left, right }) => `<div class="grid grid-2">${compareSide(left)}${compareSide(right)}</div>`,
  lanes: ({ attack, defense }) => `
    <div class="lanes">
      <div class="lane lane-attack"><h3 class="lane-title">${icon('bug')}Kẻ tấn công</h3><p>${escapeHtml(attack)}</p></div>
      <div class="lane lane-defense"><h3 class="lane-title">${icon('shield')}Phòng thủ</h3><p>${escapeHtml(defense)}</p></div>
    </div>`,
};

export function renderLesson(container, lesson) {
  const known = lesson.blocks.filter((block) => DRAW[block.type]);
  container.innerHTML = `<div class="stack">${known.map((block) => DRAW[block.type](block)).join('')}</div>`;
}
