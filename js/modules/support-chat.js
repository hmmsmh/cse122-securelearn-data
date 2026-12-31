import { ApiError, askSupport, fold } from '../api.js';
import { icon, url } from './ui.js';
import { guide } from './support-guide.js';

const suggestions = { visitor: [0, 1, 17], student: [5, 3, 7], teacher: [10, 11, 12], admin: [14, 15, 13] };
const clean = (text) => fold(text).replace(/[^a-z0-9-]+/g, ' ').trim();

// So khớp cả cụm từ, ưu tiên câu hỏi mẫu và cụm dài hơn.
function findTopic(question, current) {
  const query = clean(question);
  if (/^(trang nay|huong dan|tro giup|help|man nay|cach dung trang nay)$/.test(query)) return current;
  let best = null;
  let score = 0;
  for (const entry of guide) {
    if (clean(entry.question) === query || clean(entry.title) === query) return entry;
    for (const tag of entry.tags.split('|')) {
      if (tag.length > score && (' ' + query + ' ').includes(' ' + tag + ' ')) {
        score = tag.length;
        best = entry;
      }
    }
  }
  return best;
}

export function mountSupport(role) {
  const tools = document.querySelector('.topbar-end');
  if (!tools || tools.querySelector('.support-toggle')) return;
  tools.insertAdjacentHTML('afterbegin', `
    <button type="button" class="btn support-toggle" aria-label="Hỏi đáp SecureLearn" aria-haspopup="dialog" title="Hỏi đáp SecureLearn">
      ${icon('message-square')}<span>Hỏi đáp</span>
    </button>`);
  let chat;
  const toggle = tools.querySelector('.support-toggle');
  toggle.addEventListener('click', () => {
    chat ??= createChat(role, toggle);
    chat.showModal();
    chat.querySelector('#support-question').focus();
  });
}

function createChat(role, toggle) {
  const index = guide.findIndex((item) => new URL(url(item.path)).pathname === location.pathname);
  const screen = index >= 0 ? index : location.pathname === new URL(url('')).pathname ? 0 : 23;
  const current = guide[screen];
  const dialog = document.createElement('dialog');
  dialog.className = 'support';
  dialog.setAttribute('aria-labelledby', 'support-title');
  dialog.innerHTML = `
    <div class="support-head">
      <span class="support-mark">${icon('bot')}</span>
      <div><h2 id="support-title">Trợ lý SecureLearn</h2><p class="support-mode" aria-live="polite"></p></div>
      <button type="button" class="btn btn-ghost btn-icon" data-reset aria-label="Cuộc trò chuyện mới" title="Cuộc trò chuyện mới">${icon('rotate-ccw')}</button>
      <button type="button" class="btn btn-ghost btn-icon" data-close aria-label="Đóng trợ lý">${icon('x')}</button>
    </div>
    <div class="support-bar">
      <span class="support-page"></span>
      <button class="btn btn-sm" type="button" data-key aria-controls="support-key-panel" aria-expanded="false">
        ${icon('key-round')}<span>Nhập API key</span>
      </button>
    </div>
    <section id="support-key-panel" hidden aria-labelledby="support-key-title">
      <h3 id="support-key-title">Kết nối NVIDIA NIM</h3>
      <p>Chỉ dùng khóa của bạn. Khóa ở trong bộ nhớ đến khi bạn xóa hoặc rời trang.</p>
      <p>Khi gửi, cổng SecureLearn chuyển khóa, câu hỏi, tối đa 3 lượt trao đổi, vai trò và màn hiện tại tới NVIDIA. NVIDIA có thể lưu nội dung và tính vào hạn mức của bạn.</p>
      <a href="https://build.nvidia.com/nvidia/nemotron-3.5-lightning-30b-a3b" target="_blank" rel="noopener noreferrer">Tạo khóa trên NVIDIA ${icon('external-link')}</a>
      <div class="field">
        <label for="support-key">NVIDIA API key</label>
        <input class="input" id="support-key" type="password" autocomplete="off" spellcheck="false" autocapitalize="off"
          placeholder="nvapi-…" maxlength="206" aria-describedby="support-key-error">
        <p id="support-key-error" class="field-error" role="alert"></p>
      </div>
      <div class="cluster">
        <button type="button" class="btn btn-primary" data-use>Dùng khóa</button>
        <button type="button" class="btn" data-remove hidden>Xóa khóa</button>
        <button type="button" class="btn btn-ghost" data-back>Quay lại</button>
      </div>
    </section>
    <div class="support-chat">
      <div class="support-scroll" tabindex="0" aria-label="Nội dung trò chuyện" role="region">
        <div class="support-welcome">
          <h3>Bạn cần hỗ trợ gì?</h3>
          <p>Chọn một gợi ý hoặc đặt câu hỏi về màn hình bạn đang xem.</p>
          <div class="support-suggestions"></div>
        </div>
        <div role="log" aria-label="Tin nhắn" aria-live="polite" aria-relevant="additions"></div>
        <p role="status" class="support-progress"></p>
      </div>
      <form class="support-compose">
        <label for="support-question" class="visually-hidden">Câu hỏi</label>
        <div>
          <textarea id="support-question" maxlength="1200" rows="2" placeholder="Nhập câu hỏi…" aria-describedby="support-hint"></textarea>
          <button type="submit" class="btn btn-icon btn-primary" aria-label="Gửi câu hỏi" title="Gửi câu hỏi">${icon('send')}</button>
          <button type="button" class="btn btn-sm" data-stop hidden>Dừng</button>
        </div>
        <p id="support-hint">Không gửi mật khẩu, OTP hoặc thông tin cá nhân.</p>
      </form>
    </div>`;
  document.body.append(dialog);
  const $ = (selector) => dialog.querySelector(selector);
  const panel = $('#support-key-panel');
  const input = $('#support-question');
  const keyField = $('#support-key');
  const keyButton = $('[data-key]');
  const log = $('[role="log"]');
  const scroll = $('.support-scroll');
  const status = $('.support-progress');
  const send = $('button[type="submit"]');
  const stop = $('[data-stop]');
  let key = '';
  let turns = [];
  let request = null;

  $('.support-page').textContent = current.title;
  function updateMode() {
    $('.support-mode').textContent = key ? 'NVIDIA NIM' : 'Hướng dẫn có sẵn';
    $('[data-key] span').textContent = key ? 'Quản lý khóa' : 'Nhập API key';
    $('[data-remove]').hidden = !key;
  }
  function showKey(open) {
    keyField.value = '';
    $('#support-key-error').textContent = '';
    panel.hidden = !open;
    $('.support-chat').hidden = open;
    keyButton.setAttribute('aria-expanded', String(open));
    (open ? keyField : input).focus();
  }
  function useKey(value) {
    key = value;
    turns = []; // Không chuyển câu hỏi cũ sang một khóa mới.
    updateMode();
    showKey(false);
    status.textContent = value ? 'Khóa sẽ được kiểm tra khi bạn gửi câu hỏi.' : 'Đã xóa khóa.';
    scroll.scrollTop = scroll.scrollHeight;
  }
  keyButton.onclick = () => showKey(panel.hidden);
  $('[data-back]').onclick = () => showKey(false);
  $('[data-remove]').onclick = () => useKey('');
  $('[data-use]').onclick = () => {
    const value = keyField.value.trim();
    if (!/^nvapi-[\w-]{20,200}$/.test(value)) {
      $('#support-key-error').textContent = 'Nhập đầy đủ khóa NVIDIA bắt đầu bằng nvapi-.';
      keyField.focus();
      return;
    }
    useKey(value);
  };
  keyField.onkeydown = (event) => {
    if (event.key === 'Enter' && !event.isComposing) $('[data-use]').click();
  };

  function bubble(label, text, mine = false) {
    const row = document.createElement('div');
    row.className = mine ? 'support-msg mine' : 'support-msg';
    const author = document.createElement('strong');
    author.textContent = label;
    const content = document.createElement('p');
    content.textContent = text;
    row.append(author, content);
    log.append(row);
    while (log.childElementCount > 30) log.firstElementChild.remove();
    return row;
  }
  function localAnswer(text, reason = '') {
    const item = findTopic(text, current);
    const fallback = key
      ? 'Bạn có thể hỏi “Trang này” để xem hướng dẫn có sẵn.'
      : 'Mình có hướng dẫn cho các màn trong SecureLearn. Hãy hỏi “Trang này” hoặc nhập API key để hỏi NVIDIA NIM chi tiết hơn.';
    const row = bubble('Hướng dẫn có sẵn', [reason, item?.answer ?? fallback].filter(Boolean).join('\n\n'));
    if (item && item !== current) {
      const required = item.path.split('/')[1];
      const allowed = !required || required === 'visitor' || required === role;
      const a = document.createElement('a');
      a.textContent = allowed ? 'Mở ' + item.title : 'Đăng nhập đúng vai trò';
      a.href = url(allowed ? item.path : 'login.html');
      row.append(a);
    }
    return row;
  }
  function setBusy(value) {
    send.hidden = value;
    stop.hidden = !value;
    input.readOnly = value;
    keyButton.disabled = value;
    scroll.scrollTop = scroll.scrollHeight;
    status.textContent = value ? 'NVIDIA đang trả lời…' : '';
  }
  function cancel() {
    request?.abort();
    request = null;
    setBusy(false);
  }
  async function submit(text) {
    const question = text.trim();
    if (!question || request) return;
    if (/(?:nvapi-|sk-|ghp_)[\w-]{12,}/i.test(question)) {
      input.value = '';
      status.textContent = 'Đã bỏ nội dung giống khóa bí mật. Chỉ nhập khóa trong mục API key.';
      scroll.scrollTop = scroll.scrollHeight;
      return;
    }
    $('.support-welcome').hidden = true;
    log.querySelector('[data-retry]')?.remove();
    bubble('Bạn', question, true);
    input.value = '';
    input.focus();
    status.textContent = '';
    if (!key || ['trang nay', 'man nay'].includes(clean(question))) {
      localAnswer(question);
      scroll.scrollTop = scroll.scrollHeight;
      return;
    }
    const controller = new AbortController();
    request = controller;
    setBusy(true);
    scroll.scrollTop = scroll.scrollHeight;
    const timer = setTimeout(() => controller.abort(), 32000);
    try {
      const answer = await askSupport({ key, screen: screen + 1, role, turns: [...turns, question], signal: controller.signal });
      if (request !== controller) return;
      bubble('NVIDIA NIM', answer);
      turns = [...turns, question, answer.slice(0, 2500)].slice(-6);
    } catch (error) {
      if (request !== controller) return;
      const why = error instanceof ApiError ? error.message : 'Chưa kết nối được với trợ lý. Kiểm tra mạng rồi thử lại.';
      const row = localAnswer(question, why);
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'btn btn-sm';
      retry.dataset.retry = '';
      retry.textContent = 'Thử lại';
      retry.onclick = () => submit(question);
      row.append(retry);
    } finally {
      clearTimeout(timer);
      if (request === controller) {
        request = null;
        setBusy(false);
        scroll.scrollTop = scroll.scrollHeight;
      }
    }
  }

  const choices = [...new Set([screen, ...suggestions[role]])].slice(0, 3);
  for (const n of choices) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn';
    button.textContent = guide[n].question;
    button.onclick = () => submit(guide[n].question);
    $('.support-suggestions').append(button);
  }
  $('.support-compose').onsubmit = (event) => { event.preventDefault(); submit(input.value); };
  input.onkeydown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      submit(input.value);
    }
  };
  stop.onclick = () => { cancel(); status.textContent = 'Đã dừng.'; input.focus(); };
  function reset() {
    cancel();
    turns = [];
    log.replaceChildren();
    $('.support-welcome').hidden = false;
    input.value = '';
    showKey(false);
  }
  $('[data-reset]').onclick = reset;
  $('[data-close]').onclick = () => dialog.close();
  dialog.onclose = () => {
    cancel();
    showKey(false);
    toggle.focus();
  };
  window.addEventListener('pagehide', () => {
    key = '';
    reset();
    updateMode();
    dialog.close();
  });
  updateMode();
  return dialog;
}
