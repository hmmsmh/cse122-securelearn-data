/* ==========================================================================
   SecureLearn · Vẽ nội dung một bài giảng
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-14).

   BẢN TẠM: mới in nội dung ra dạng chữ. TASK-14 vẽ đủ 6 loại khối.
   Giữ nguyên tên hàm và tham số, vì TASK-14 và TASK-21 đều gọi tới.

   renderLesson(container, lesson)
     lesson.blocks là mảng các khối:
       { type: 'text', text }                 đoạn văn
       { type: 'note', text }                 điều cần nhớ, đóng khung
       { type: 'code', text }                 chữ mono, lớp .code
       { type: 'steps', items }               danh sách đánh số
       { type: 'compare', left, right }       hai cột, mỗi bên { title, items }
       { type: 'lanes', attack, defense }     hai làn .lanes
   ========================================================================== */
import { escapeHtml } from './ui.js';

const asText = (block) => block.text ?? block.items?.join('. ') ?? [block.left?.title, block.right?.title, block.attack, block.defense].filter(Boolean).join('. ');

export function renderLesson(container, lesson) {
  container.innerHTML = lesson.blocks.map((block) => `<p>${escapeHtml(asText(block))}</p>`).join('');
}
