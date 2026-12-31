/* ==========================================================================
   SecureLearn · Bài nhận thức bảo mật: "An toàn, Nghi ngờ hay Nguy hiểm?"
   Người phụ trách: SV1 – Trần Xuân Bách (TASK-04).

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

/** Kênh gửi tình huống: chữ và icon hiện trên thanh đầu của khung thư. */
export const CHANNELS = { email: 'Email', message: 'Tin nhắn', qr: 'Mã QR', app: 'Ứng dụng', web: 'Trang web', phone: 'Cuộc gọi', usb: 'USB' };
const CHANNEL_ICONS = { email: 'mail', message: 'message-square', qr: 'qr-code', app: 'smartphone', web: 'globe', phone: 'phone', usb: 'usb' };

export function renderMessage(container, question, { reveal = false } = {}) {
  /** Số thứ tự của các dấu hiệu nằm ở một chỗ trong thư. Chưa trả lời thì không ghim gì. */
  const marker = (at) => (reveal ? question.signals
    .map((signal, index) => (signal.at === at ? `<span class="awareness-marker" aria-label="Dấu hiệu ${index + 1}">${index + 1}</span>` : ''))
    .join('') : '');

  const bodyMarkers = marker('body') && ` <span class="awareness-markers">${marker('body')}</span>`;
  const lastLine = question.body.length - 1;
  const body = question.body.map((line, index) => `<p>${escapeHtml(line)}${index === lastLine ? bodyMarkers : ''}</p>`).join('');
  const subject = question.subject ? `<h2>${escapeHtml(question.subject)}${marker('subject')}</h2>` : '';
  const attachment = question.attachment ? `<p class="awareness-attachment"><strong>Tệp đính kèm</strong> ${escapeHtml(question.attachment)}${marker('attachment')}</p>` : '';
  const link = question.linkText ? `<div class="awareness-message-link"><button class="awareness-link" type="button" data-awareness-link>${escapeHtml(question.linkText)}</button>${marker('link')}</div>` : '';
  const linkBar = question.linkText ? `<div class="awareness-linkbar">${icon('link')}<span data-awareness-url></span></div>` : '';

  container.innerHTML = `
    <article class="awareness-message is-light">
      <p class="awareness-channel">${icon(CHANNEL_ICONS[question.channel] ?? 'mail')}${escapeHtml(CHANNELS[question.channel] ?? 'Tình huống')}</p>
      <div class="awareness-sender">
        <span class="awareness-avatar" aria-hidden="true">${escapeHtml((question.sender || '?').charAt(0).toUpperCase())}</span>
        <div><strong>${escapeHtml(question.sender)}</strong><p class="awareness-address">${escapeHtml(question.senderAddress)}${marker('sender')}</p></div>
      </div>
      <div class="awareness-content">${subject}${body}${attachment}${link}</div>
      ${linkBar}
    </article>`;
  if (question.linkText) bindLink(container, question.linkUrl, reveal);
}

/** Địa chỉ thật của liên kết hiện ở thanh dưới khi rê chuột, nhấn giữ hoặc đưa con trỏ bàn phím tới. Trả lời xong thì hiện luôn. */
function bindLink(container, url, reveal) {
  const urlBar = container.querySelector('[data-awareness-url]');
  const link = container.querySelector('[data-awareness-link]');
  const showUrl = () => { urlBar.innerHTML = `Địa chỉ thật: <span class="awareness-url">${escapeHtml(url)}</span>`; };
  const hideUrl = () => { urlBar.textContent = 'Rê chuột hoặc nhấn giữ liên kết để xem địa chỉ thật'; };
  if (reveal) {
    showUrl();
    return;
  }
  hideUrl();
  ['mouseenter', 'focus', 'mousedown', 'touchstart'].forEach((name) => link.addEventListener(name, showUrl, { passive: true }));
  ['mouseleave', 'blur', 'mouseup', 'touchend'].forEach((name) => link.addEventListener(name, hideUrl, { passive: true }));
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
