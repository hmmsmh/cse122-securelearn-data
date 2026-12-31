import { api } from '../api.js';
import { currentUser, HOME } from '../modules/auth.js';
import { startDataStream } from '../modules/data-stream.js';
import { escapeHtml, icon, renderState } from '../modules/ui.js';

const usernameInput = document.querySelector('#username-input');
const defenseToggle = document.querySelector('#defense-toggle');
const sqlQuery = document.querySelector('#sql-query');
const sqlConclusion = document.querySelector('#sql-conclusion');
const moduleList = document.querySelector('#module-list');
const chapterList = document.querySelector('#chapter-list');
const courseTitle = document.querySelector('#course-title');
const courseCount = document.querySelector('#course-count');

const MODULES = [
  {
    key: 'attack',
    page: 'pages/student/student-attack-sim.html',
    icon: 'network',
    title: 'Mô phỏng tấn công',
    description: 'SQL injection, phishing, brute-force, XSS. Đi tới, lùi lại, đổi dữ liệu đầu vào.',
    countLabel: (count) => `${count} mô phỏng, mỗi mô phỏng 5 bước`,
  },
  {
    key: 'awareness',
    page: 'pages/student/student-security-awareness.html',
    icon: 'shield-alert',
    title: 'Nhận thức bảo mật',
    description: 'Đọc email, tin nhắn, mã QR như nhận thật rồi tự đánh giá mức nguy hiểm.',
    countLabel: (count) => `${count} tình huống có lời giải thích`,
  },
  {
    key: 'crypto',
    page: 'pages/student/student-crypto-auth.html',
    icon: 'key-round',
    title: 'Mã hóa và xác thực',
    description: 'Tự mã hóa, băm, ký, đo mật khẩu và so sánh các cách xác thực.',
    countLabel: (count) => `${count} phòng thí nghiệm nhỏ`,
  },
];

/* Điều kiện luôn đúng: dấu nháy đóng chuỗi, rồi OR với hai vế giống nhau (\1 là lặp lại đúng vế trước).
   So chữ:  ' OR 'a'='a    dấu nháy cuối của câu lệnh đóng luôn vế sau
   So số:   ' OR 1=1 --    phải có -- hoặc # để biến dấu nháy cuối thành chú thích */
const SAME_TEXT = /'\s*or\s+'([^']*)'\s*=\s*'\1('\s*(--|#).*)?$/i;
const SAME_NUMBER = /'\s*or\s+(\d+)\s*=\s*\1\s*(--|#).*$/i;

export function isAlwaysTrue(text) {
  return SAME_TEXT.test(text) || SAME_NUMBER.test(text);
}

function renderSqlCallout(defended, alwaysTrue) {
  if (defended) {
    return `<div class="callout tone-defense">
      ${icon('shield-check')}
      <div><strong>Phòng thủ đã chặn câu lệnh</strong><p>Dấu nháy chỉ còn là dữ liệu. Máy chủ kiểm tra tên đăng nhập như một giá trị bình thường.</p></div>
    </div>`;
  }

  if (alwaysTrue) {
    return `<div class="callout tone-attack">
      ${icon('lock-open')}
      <div><strong>Vào được mà không cần mật khẩu</strong><p>Dấu nháy đơn biến chữ bạn gõ thành câu lệnh. Bật phòng thủ để xem điều gì thay đổi.</p></div>
    </div>`;
  }

  if (/[']/.test(usernameInput.value)) {
    return `<div class="callout tone-wait">
      ${icon('triangle-alert')}
      <div><strong>Câu lệnh bị lỗi cú pháp</strong><p>Dấu nháy đã làm thay đổi câu lệnh nhưng chưa tạo thành điều kiện luôn đúng.</p></div>
    </div>`;
  }

  return `<div class="callout">
    ${icon('lock')}
    <div><strong>Máy chủ kiểm tra mật khẩu như bình thường</strong><p>Giá trị tên đăng nhập được đưa vào đúng vị trí trong câu truy vấn minh họa.</p></div>
  </div>`;
}

export function updateSqlDemo() {
  const value = usernameInput.value;
  const safeValue = escapeHtml(value);
  const defended = defenseToggle.checked;
  const alwaysTrue = isAlwaysTrue(value);

  if (defended) {
    sqlQuery.innerHTML = `SELECT * FROM users WHERE password = ? AND username = ?\n[ '…', "${safeValue}" ]`;
  } else {
    sqlQuery.innerHTML = `SELECT * FROM users WHERE password = '…' AND username = '<mark>${safeValue}</mark>'`;
  }

  sqlConclusion.innerHTML = renderSqlCallout(defended, alwaysTrue);
}

/** Số liệu ở phần mở đầu, viết đủ hai chữ số cho thẳng hàng. Chưa đọc được dữ liệu thì HTML để sẵn dấu gạch. */
function renderStat(name, count) {
  document.querySelector(`[data-stat="${name}"]`).textContent = String(count).padStart(2, '0');
}

/** counts bỏ trống khi chưa đọc được dữ liệu: không ghi số 0, vì 0 nghĩa là không có bài nào. */
function renderModules(counts) {
  moduleList.innerHTML = MODULES.map((module) => `
    <article class="module">
      ${icon(module.icon)}
      <h3>${escapeHtml(module.title)}</h3>
      <p>${escapeHtml(module.description)}</p>
      <p class="muted">${escapeHtml(counts ? module.countLabel(counts[module.key]) : 'Chưa có số lượng')}</p>
    </article>
  `).join('');
}

function renderChapters(course, chapters, lessonCount) {
  courseTitle.textContent = `Khóa ${course.title}`;
  courseCount.textContent = `${chapters.length} chương${lessonCount === null ? '' : `, ${lessonCount} bài giảng`}`;
  renderStat('chapters', chapters.length);

  if (!chapters.length) {
    renderState(chapterList, 'empty', {
      title: 'Chưa có chương nào',
      text: 'Các chương đang được chuẩn bị.',
    });
    return;
  }

  chapterList.innerHTML = chapters.map((chapter, index) => {
    const practice = MODULES.find((module) => module.key === chapter.module);
    return `
    <article class="chapter">
      <p class="chapter-number"><span class="visually-hidden">Chương </span>${String(index + 1).padStart(2, '0')}</p>
      <div>
        <h3>${escapeHtml(chapter.title)}</h3>
        <p class="chapter-summary">${escapeHtml(chapter.summary)}</p>
      </div>
      <p class="chapter-module"><a href="${practice.page}">${escapeHtml(practice.title)}</a></p>
    </article>`;
  }).join('');
}

async function loadModules() {
  try {
    const [lessons, attackScenarios, awarenessQuestions, cryptoLabs] = await Promise.all([
      api.list('lessons', { where: { status: 'published' } }),
      api.list('attackScenarios', { where: { status: 'published' } }),
      api.list('awarenessQuestions', { where: { status: 'published' } }),
      api.list('cryptoLabs', { where: { status: 'published' } }),
    ]);

    renderModules({
      attack: attackScenarios.length,
      awareness: awarenessQuestions.length,
      crypto: cryptoLabs.length,
    });
    renderStat('attack', attackScenarios.length);
    renderStat('awareness', awarenessQuestions.length);

    return lessons.length;
  } catch {
    renderModules();
    return null;
  }
}

async function loadHome() {
  renderState(chapterList, 'loading');

  const courseTask = api.get('courses', 1);
  const chaptersTask = api.list('chapters', { where: { courseId: 1, status: 'published' }, sort: 'order' });
  const modulesTask = loadModules();

  try {
    const [course, chapters] = await Promise.all([courseTask, chaptersTask]);
    const lessonCount = await modulesTask;
    renderChapters(course, chapters, lessonCount);
  } catch (error) {
    renderState(chapterList, 'error', { text: error.message, onRetry: loadHome });
  }
}

function setupHeroActions() {
  const user = currentUser();
  if (!user || !HOME[user.role]) return;

  const studyLink = document.querySelector('[data-study-link]');
  studyLink.href = HOME[user.role];
  studyLink.textContent = 'Vào học';
}

/** Đầu trang nằm đè lên hình mở đầu nên lúc đầu trong suốt. Cuộn xuống thì cho nó nền, để chữ không lẫn vào nội dung. */
function updateTopbar() {
  document.querySelector('.topbar').classList.toggle('is-solid', window.scrollY > 24);
}

/** Nền chuyển động: ai cũng dừng được bằng nút. Người đã chọn giảm chuyển động (trong máy hoặc ở màn Cài đặt) thì mở trang là hình đứng yên. */
async function setupHeroArt() {
  const button = document.querySelector('#hero-pause');
  const wantsLess = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'reduce';
  let isPlaying = !wantsLess;
  const setPlaying = await startDataStream(document.querySelector('#hero-art'), { playing: isPlaying });

  const drawButton = () => {
    button.innerHTML = `${icon(isPlaying ? 'pause' : 'play')}<span>${isPlaying ? 'Dừng nền' : 'Chạy nền'}</span>`;
  };
  drawButton();
  button.addEventListener('click', () => {
    isPlaying = !isPlaying;
    setPlaying(isPlaying);
    drawButton();
  });
}

usernameInput.addEventListener('input', updateSqlDemo);
defenseToggle.addEventListener('change', updateSqlDemo);
window.addEventListener('scroll', updateTopbar, { passive: true });
updateTopbar();
setupHeroActions();
setupHeroArt();
updateSqlDemo();
renderModules();
loadHome();
