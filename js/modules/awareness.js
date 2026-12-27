/* ==========================================================================
   SecureLearn · Bài nhận thức bảo mật: "An toàn, Nghi ngờ hay Nguy hiểm?"
   Người phụ trách: SV1 – Trần Xuân Bách (TASK-04).

   BẢN TẠM: renderMessage mới in chữ, chưa giống hộp thư. TASK-04 viết lại phần thân.
   Giữ nguyên tên hàm, tham số và kết quả trả về, vì ba màn 06, 11 và 12 đều gọi tới.

   CHOICES                                      ba lựa chọn, đúng thứ tự hiển thị
   renderMessage(container, question, { reveal })
     Vẽ tình huống như người dùng thật nhìn thấy: email, tin nhắn, thông báo hoặc trang web (question.channel).
     reveal = true thì ghim số lên từng dấu hiệu: mỗi phần tử của question.signals có
     at = 'sender' | 'subject' | 'body' | 'link' | 'attachment' cho biết dấu hiệu nằm ở đâu.
   gradeAnswers(questions, answers)             answers = [{ questionId, choice }]
     → { answers: [{ questionId, choice, correct }], correctCount, total, score }   score tính trên thang 10
   ========================================================================== */
import { escapeHtml, icon } from './ui.js';

export const CHOICES = [
  { value: 'An toàn', tone: 'defense', icon: 'shield-check' },
  { value: 'Nghi ngờ', tone: 'wait', icon: 'triangle-alert' },
  { value: 'Nguy hiểm', tone: 'attack', icon: 'shield-alert' },
];

export function renderMessage(container, question, { reveal = false } = {}) {
  const marker = (at) => reveal ? question.signals
    .map((signal, index) => signal.at === at ? `<span class="awareness-marker" aria-label="Dấu hiệu ${index + 1}">${index + 1}</span>` : '')
    .join('') : '';
  const bodyMarkers = marker('body');
  const body = question.body.map((line, lineIndex) => `<p>${escapeHtml(line)}${lineIndex === question.body.length - 1 && bodyMarkers ? `<span class="awareness-markers">${bodyMarkers}</span>` : ''}</p>`).join('');
  const link = question.linkText ? `<button class="awareness-link" type="button" data-awareness-link>${escapeHtml(question.linkText)}</button>` : '';
  const linkBar = question.linkText ? `<div class="awareness-linkbar">${icon('link')}<span data-awareness-url>Rê chuột hoặc nhấn giữ liên kết để xem địa chỉ thật</span></div>` : '';
  const attachment = question.attachment ? `<p class="awareness-attachment"><strong>Tệp đính kèm</strong> ${escapeHtml(question.attachment)}${marker('attachment')}</p>` : '';
  const header = `<div class="awareness-sender"><span class="awareness-avatar" aria-hidden="true">${escapeHtml((question.sender || '?').charAt(0).toUpperCase())}</span><div><strong>${escapeHtml(question.sender)}</strong><p class="awareness-address">${escapeHtml(question.senderAddress)}${marker('sender')}</p></div></div>`;
  let message = '';
  if (question.channel === 'email') {
    message = `<article class="awareness-message awareness-email">${header}<div class="awareness-content"><h2>${escapeHtml(question.subject)}${marker('subject')}</h2>${body}${attachment}${link ? `<div class="awareness-message-link">${link}${marker('link')}</div>` : ''}</div>${linkBar}</article>`;
  } else if (['message', 'app', 'phone'].includes(question.channel)) {
    message = `<article class="awareness-message awareness-notification">${header}<div class="awareness-content">${question.subject ? `<h2>${escapeHtml(question.subject)}${marker('subject')}</h2>` : ''}${body}${attachment}${link ? `<div class="awareness-message-link">${link}${marker('link')}</div>` : ''}</div>${linkBar}</article>`;
  } else {
    message = `<article class="awareness-message awareness-description">${header}<div class="awareness-content">${question.subject ? `<h2>${escapeHtml(question.subject)}${marker('subject')}</h2>` : ''}${body}${attachment}${link ? `<div class="awareness-message-link">${link}${marker('link')}</div>` : ''}</div>${linkBar}</article>`;
  }
  container.innerHTML = message;
  const urlBar = container.querySelector('[data-awareness-url]');
  const linkButton = container.querySelector('[data-awareness-link]');
  if (linkButton && urlBar) {
    const showUrl = () => { urlBar.textContent = question.linkUrl; };
    const resetUrl = () => { urlBar.textContent = 'Rê chuột hoặc nhấn giữ liên kết để xem địa chỉ thật'; };
    linkButton.addEventListener('mouseenter', showUrl);
    linkButton.addEventListener('mouseleave', resetUrl);
    linkButton.addEventListener('focus', showUrl);
    linkButton.addEventListener('blur', resetUrl);
    linkButton.addEventListener('mousedown', showUrl);
    linkButton.addEventListener('mouseup', resetUrl);
    linkButton.addEventListener('touchstart', showUrl, { passive: true });
    linkButton.addEventListener('touchend', resetUrl, { passive: true });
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
