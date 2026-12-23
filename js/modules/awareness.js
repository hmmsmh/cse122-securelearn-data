/* ==========================================================================
   SecureLearn · Bài nhận thức bảo mật: "An toàn, Nghi ngờ hay Nguy hiểm?"
   Người phụ trách: SV1 – Trần Xuân Bách (TASK-04).

   BẢN TẠM: renderMessage mới in chữ, chưa giống hộp thư. TASK-04 viết lại phần thân.
   Giữ nguyên tên hàm, tham số và kết quả trả về, vì TASK-16, TASK-21 và TASK-22 đều gọi tới.

   CHOICES                                      ba lựa chọn, đúng thứ tự hiển thị
   renderMessage(container, question, { reveal })
     Vẽ tình huống như người dùng thật nhìn thấy: email, tin nhắn, thông báo hoặc trang web (question.channel).
     reveal = true thì ghim số lên từng dấu hiệu: mỗi phần tử của question.signals có
     at = 'sender' | 'subject' | 'body' | 'link' | 'attachment' cho biết dấu hiệu nằm ở đâu.
   gradeAnswers(questions, answers)             answers = [{ questionId, choice }]
     → { answers: [{ questionId, choice, correct }], correctCount, total, score }   score tính trên thang 10
   ========================================================================== */
import { escapeHtml } from './ui.js';

export const CHOICES = [
  { value: 'An toàn', tone: 'defense', icon: 'shield-check' },
  { value: 'Nghi ngờ', tone: 'wait', icon: 'triangle-alert' },
  { value: 'Nguy hiểm', tone: 'attack', icon: 'shield-alert' },
];

export function renderMessage(container, question, { reveal = false } = {}) {
  const lines = [question.sender, question.senderAddress, question.subject, ...question.body, question.linkText];
  container.innerHTML = `<div class="card stack">${lines.filter(Boolean).map((line) => `<p>${escapeHtml(line)}</p>`).join('')}</div>`;
  if (reveal) {
    container.insertAdjacentHTML('beforeend', `<ul class="list">${question.signals.map((signal) => `<li>${escapeHtml(signal.text)}</li>`).join('')}</ul>`);
  }
}

export function gradeAnswers(questions, answers) {
  const graded = answers.map(({ questionId, choice }) => ({
    questionId,
    choice,
    correct: questions.find((question) => question.id === questionId)?.answer === choice,
  }));
  const correctCount = graded.filter((answer) => answer.correct).length;
  const total = questions.length;
  return { answers: graded, correctCount, total, score: total ? Math.round((correctCount / total) * 100) / 10 : 0 };
}
