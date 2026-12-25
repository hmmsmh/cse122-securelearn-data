import { api } from '../api.js';
import { currentUser, HOME } from '../modules/auth.js';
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
    icon: 'network',
    title: 'Mô phỏng tấn công',
    description: 'SQL injection, phishing, brute-force, XSS. Đi tới, lùi lại, đổi dữ liệu đầu vào.',
    countLabel: (count) => `${count} mô phỏng, mỗi mô phỏng 5 bước`,
  },
  {
    key: 'awareness',
    icon: 'shield-alert',
    title: 'Nhận thức bảo mật',
    description: 'Đọc email, tin nhắn, mã QR như nhận thật rồi tự đánh giá mức nguy hiểm.',
    countLabel: (count) => `${count} tình huống có lời giải thích`,
  },
  {
    key: 'crypto',
    icon: 'key-round',
    title: 'Mã hóa và xác thực',
    description: 'Tự mã hóa, băm, ký, đo mật khẩu và so sánh các cách xác thực.',
    countLabel: (count) => `${count} phòng thí nghiệm nhỏ`,
  },
];

const DEFAULT_COUNTS = { attack: 0, awareness: 0, crypto: 0 };

export function isAlwaysTrue(text) {
  const value = String(text ?? '').trim().replace(/\s+/g, ' ');
  return value === "' OR '1'='1" || value === "' OR 1=1 --";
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

  return `<div class="callout tone-defense">
    ${icon('lock')}
    <div><strong>Truy vấn chạy đúng ý định</strong><p>Giá trị tên đăng nhập được đưa vào đúng vị trí trong câu truy vấn minh họa.</p></div>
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

function renderModules(counts = DEFAULT_COUNTS) {
  moduleList.innerHTML = MODULES.map((module) => `
    <article class="module">
      ${icon(module.icon)}
      <h3>${escapeHtml(module.title)}</h3>
      <p>${escapeHtml(module.description)}</p>
      <p class="muted">${escapeHtml(module.countLabel(counts[module.key] ?? 0))}</p>
    </article>
  `).join('');
}

function renderChapters(course, chapters, lessonCount) {
  courseTitle.textContent = course?.title || 'Khóa An toàn thông tin';
  courseCount.textContent = `${chapters.length} chương, ${lessonCount} bài giảng`;

  if (!chapters.length) {
    renderState(chapterList, 'empty', {
      title: 'Chưa có chương nào',
      text: 'Các chương đang được chuẩn bị.',
    });
    return;
  }

  const moduleLabels = {
    attack: 'Mô phỏng tấn công',
    awareness: 'Nhận thức bảo mật',
    crypto: 'Mã hóa và xác thực',
  };

  chapterList.innerHTML = chapters.map((chapter, index) => `
    <article class="chapter">
      <p class="chapter-number" aria-label="Chương ${index + 1}">${index + 1}</p>
      <div>
        <h3>${escapeHtml(chapter.title)}</h3>
        <p class="chapter-summary">${escapeHtml(chapter.summary)}</p>
      </div>
      <p class="chapter-module">${escapeHtml(moduleLabels[chapter.module] ?? 'Khóa học')}</p>
    </article>
  `).join('');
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

    return lessons.length;
  } catch {
    renderModules();
    return 0;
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

function setupStaticIcons() {
  document.querySelector('[data-play-icon]').innerHTML = icon('play');
  document.querySelector('[data-feedback-icon]').innerHTML = icon('message-square');
}

usernameInput.addEventListener('input', updateSqlDemo);
defenseToggle.addEventListener('change', updateSqlDemo);
setupStaticIcons();
setupHeroActions();
updateSqlDemo();
renderModules();
loadHome();
