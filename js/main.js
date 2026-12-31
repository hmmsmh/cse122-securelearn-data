/* ==========================================================================
   SecureLearn · Khung trang: đầu trang, điều hướng, phân quyền, chế độ tối/sáng
   Người phụ trách: SV3 – Đinh Hải Anh.

   Mỗi trang HTML khai báo trên thẻ <body>:
     data-role="public" ai cũng xem được      data-role="any"     cần đăng nhập, vai trò nào cũng được
     data-role="student" | "teacher" | "admin" chỉ vai trò đó
   Một số trang có thêm data-feature="...", trùng cột feature trong bảng rolePermissions của db.json.
   Trang có data-feature thì xét data-role trước (đồng bộ), đúng vai trò rồi mới xét quyền tính năng
   (bất đồng bộ, tra bảng rolePermissions); trang không có data-feature giữ luật data-role như trước.
   ========================================================================== */
import { api } from './api.js';
import { mountSupport } from './modules/support-chat.js';
import { currentUser, signOut, HOME, ROLE_LABEL } from './modules/auth.js';
import { escapeHtml, icon, renderState, toast, url } from './modules/ui.js';

const NAV = {
  visitor: [
    ['index.html', 'Trang chủ'],
    ['index.html#hoc-phan', 'Học phần'],
    ['pages/visitor/visitor-attack-preview.html', 'Mô phỏng'],
    ['pages/visitor/visitor-topic-feedback.html', 'Góp ý'],
  ],
  student: [
    ['pages/student/student-dashboard.html', 'Bảng điều khiển', 'layout-dashboard'],
    ['pages/student/student-attack-sim.html', 'Mô phỏng tấn công', 'network'],
    ['pages/student/student-security-awareness.html', 'Nhận thức bảo mật', 'shield-alert'],
    ['pages/student/student-crypto-auth.html', 'Mã hóa và xác thực', 'key-round'],
    ['pages/student/student-defense-guide.html', 'Phòng thủ và ôn tập', 'list-checks'],
  ],
  teacher: [
    ['pages/teacher/teacher-dashboard.html', 'Bảng điều khiển', 'layout-dashboard'],
    ['pages/teacher/teacher-attack-scenario-build.html', 'Tình huống mô phỏng', 'network'],
    ['pages/teacher/teacher-exercise-build.html', 'Bài tập và bài giảng', 'pencil'],
    ['pages/teacher/teacher-grading.html', 'Chấm bài', 'clipboard-check'],
    ['pages/teacher/teacher-class-analysis.html', 'Phân tích lớp', 'chart-column'],
  ],
  admin: [
    ['pages/admin/admin-dashboard.html', 'Bảng điều khiển', 'layout-dashboard'],
    ['pages/admin/admin-user-management.html', 'Quản lý người dùng', 'users'],
    ['pages/admin/admin-scenario-config.html', 'Cấu hình tình huống', 'sliders-horizontal'],
  ],
};
const PERSONAL = [
  ['notifications.html', 'Thông báo', 'bell'],
  ['profile.html', 'Hồ sơ', 'user'],
  ['settings.html', 'Cài đặt', 'settings'],
];

const need = document.body.dataset.role ?? 'public';
const user = currentUser();

/* ---------- 1. Phân quyền ----------
   Hai nhánh:
   - Trang KHÔNG có data-feature: xét data-role ngay, đồng bộ như trước. Không chờ mạng.
   - Trang CÓ data-feature: vẫn xét data-role trước (sai vai trò thì về 403?can=…), đúng vai trò
     rồi mới đọc bảng rolePermissions nên bước sau là bất đồng bộ. Trong lúc chờ thì <main> bị ẩn
     để nội dung không loé lên trước khi biết người dùng có quyền hay không. Ngoại lệ duy nhất là
     ?state=loading: lúc đó phải thấy khung chờ của trang, nên <main> giữ nguyên. */
const feature = document.body.dataset.feature ?? '';
const main = document.querySelector('#main');
const here = () => location.href.replace(url(''), '');

/** Luật cũ theo data-role. Đồng bộ: quyết định ngay, không cần dữ liệu. */
function guardByRole() {
  if (need === 'public') return true;
  if (!user) {
    location.replace(url(`login.html?next=${encodeURIComponent(here())}`));
    return false;
  }
  if (need !== 'any' && user.role !== need) {
    location.replace(url(`403.html?can=${need}`));
    return false;
  }
  return true;
}

/** Giá trị quyền có thể là true/false, 0/1 hoặc "1"/"true"; đưa hết về true/false.
    Còn lại, kể cả undefined, là không có quyền. */
const permissionOn = (value) => value === true || value === 1 || value === '1' || value === 'true';

/** Tra bảng quyền xem vai trò hiện tại (chưa đăng nhập là visitor) có tính năng của trang không.
    Bảng chưa có dòng cho tính năng này thì coi như không chặn, để thêm tính năng mới không khóa oan cả hệ thống. */
async function featureAllowed() {
  // Trạng thái rỗng của nội dung demo không được thay đổi quyền truy cập.
  const [row] = await api.list('rolePermissions', { where: { feature } }, { ignoreEmptyState: true });
  if (!row) return true;
  return permissionOn(row[user?.role ?? 'visitor']);
}

/** Khóa <main> trong lúc chờ quyền: ẩn hẳn nội dung, và chặn luôn thao tác.
    `inert` cần thiết cả khi nội dung vẫn hiện (?state=loading): khung chờ chỉ để nhìn,
    không được để ai bấm được nút hay gõ được vào ô trong lúc chưa biết có quyền hay không. */
function lockMain() {
  if (!main) return;
  main.inert = true;
  // Trang ?state=loading vẫn phải thấy khung chờ, nên chỉ ẩn khi không phải chế độ trình diễn.
  if (new URLSearchParams(location.search).get('state') !== 'loading') {
    main.hidden = true;
    main.setAttribute('aria-hidden', 'true');
  }
}

/** Mở lại <main> sau khi đã biết kết quả. */
function unlockMain() {
  if (!main) return;
  main.inert = false;
  main.hidden = false;
  main.removeAttribute('aria-hidden');
}

/** Không đọc được bảng quyền: đóng cổng, không đoán là có quyền.
    Vẽ thông báo lỗi ngay trên trang (không phải trang 403, vì người dùng có thể vẫn có quyền,
    chỉ là chưa đọc được dữ liệu) và cho thử lại. Nội dung thật vẫn bị khóa: các khối có sẵn
    trong <main> bị ẩn hết, chỉ còn khối lỗi. */
function showGuardError() {
  if (!main) return;
  main.inert = true;
  main.hidden = false; // khối lỗi phải đọc được, nhưng nội dung thật thì ẩn ở dưới
  main.removeAttribute('aria-hidden');
  if (main.querySelector('#guard-error')) return;
  for (const child of [...main.children]) child.hidden = true;
  const box = document.createElement('div');
  box.id = 'guard-error';
  renderState(box, 'error', {
    title: 'Chưa kiểm tra được quyền vào trang',
    text: 'Không đọc được bảng quyền của hệ thống. Thử lại sau một lát.',
    onRetry: () => location.reload(),
  });
  main.prepend(box);
  // Nội dung thật đã ẩn; nút Thử lại cần nhận được bàn phím và chuột.
  main.inert = false;
}

async function guardWithFeature() {
  // Xét data-role trước: sai vai trò thì về 403?can=… ngay, không cần đọc bảng quyền.
  // Quyền tính năng không thay cho data-role: trang "chỉ giảng viên" vẫn phải là giảng viên.
  if (!guardByRole()) return false;

  // Đúng vai trò rồi mới xét quyền tính năng. Bước này phải chờ dữ liệu nên khóa <main>.
  lockMain();
  let allowed;
  try {
    allowed = await featureAllowed();
  } catch {
    showGuardError(); // đọc lỗi: fail-closed, không rơi về luật data-role như trước
    return false;
  }
  if (!allowed) {
    // Vào được trang nhưng thiếu quyền tính năng: khách được mời đăng nhập, người đã đăng nhập thấy 403.
    if (!user) location.replace(url(`login.html?next=${encodeURIComponent(here())}`));
    else location.replace(url(`403.html?feature=${encodeURIComponent(feature)}`));
    return false;
  }
  unlockMain();
  return true;
}

/* ---------- 2. Đầu trang và điều hướng ---------- */
const link = ([path, label, iconName]) => {
  const isHere = location.href.split(/[?#]/)[0] === url(path) || (path === 'index.html' && location.href.split(/[?#]/)[0] === url(''));
  return `<a href="${url(path)}"${isHere ? ' aria-current="page"' : ''}>${iconName ? icon(iconName) : ''}${label}</a>`;
};

/** Chữ cái đại diện lấy từ tên gọi, tức chữ cuối của họ tên: Nguyễn An ra A. */
const initialOf = (name) => (name.trim().split(/\s+/).at(-1) || '?')[0];

function renderTopbar() {
  const bar = document.querySelector('.topbar');
  if (!bar) return;
  const isPublic = need === 'public';
  const enter = user ? ['Vào học', url(HOME[user.role])] : ['Đăng nhập', url('login.html')];
  const enterButton = `<a class="btn btn-primary btn-go" href="${enter[1]}">${enter[0]}</a>`;
  bar.innerHTML = `
    <button class="menu-toggle" type="button" aria-expanded="false" aria-label="Mở menu"><span></span><span></span><span></span></button>
    <a class="logo" href="${url('index.html')}">${icon('logo')}SecureLearn</a>
    ${isPublic ? `<nav class="topnav" aria-label="Điều hướng chính"><p class="eyebrow">Menu</p>${NAV.visitor.map(link).join('')}${enterButton}</nav>` : ''}
    <div class="topbar-end">
      <button class="btn btn-ghost btn-icon" type="button" data-theme-toggle aria-label="Đổi chế độ tối hoặc sáng"></button>
      ${
        isPublic
          ? `<div class="hide-phone">${enterButton}</div>`
          : `<a class="btn btn-ghost btn-icon" href="${url('notifications.html')}" aria-label="Thông báo" data-bell>${icon('bell')}</a>
             <a class="identity" href="${url('profile.html')}" aria-label="Hồ sơ của ${escapeHtml(user.name)}"><span class="hide-phone">${escapeHtml(user.name)}</span><b data-initial="${escapeHtml(initialOf(user.name))}" aria-hidden="true"></b></a>`
      }
    </div>`;
}

function renderSidebar() {
  const side = document.querySelector('.sidebar');
  if (!side || !user) return;
  side.innerHTML = `
    <p class="sidebar-title">${ROLE_LABEL[user.role]}</p>
    ${NAV[user.role].map(link).join('')}
    <div class="sidebar-foot">${PERSONAL.map(link).join('')}<button type="button" data-sign-out>${icon('log-out')}Đăng xuất</button></div>`;
  side.querySelector('[data-sign-out]').addEventListener('click', signOut);
}

/* ---------- 3. Menu trên điện thoại ---------- */
function setupMenu() {
  const button = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.topnav, .sidebar');
  if (!button || !menu) return;
  const isOpen = () => document.body.dataset.menu === 'open';
  const setOpen = (open) => {
    document.body.dataset.menu = open ? 'open' : '';
    button.setAttribute('aria-expanded', String(open)); // CSS dựa vào đây để vẽ ba vạch hay dấu nhân
    button.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    if (main) main.inert = open; // menu đang che trang thì phím Tab không đi lạc ra phía sau
  };
  document.body.insertAdjacentHTML('beforeend', '<div class="menu-backdrop"></div>');
  document.querySelector('.menu-backdrop').addEventListener('click', () => setOpen(false));
  button.addEventListener('click', () => setOpen(!isOpen()));
  menu.addEventListener('click', (event) => event.target.closest('a') && isOpen() && setOpen(false)); // “Học phần” chỉ cuộn trong trang nên phải tự đóng
  window.addEventListener('resize', () => isOpen() && !button.offsetParent && setOpen(false)); // xoay ngang máy thì nút ba vạch biến mất, menu phải đóng theo
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return;
    setOpen(false);
    button.focus();
  });
}

/* ---------- 4. Chế độ tối/sáng ----------
   Ba lựa chọn lưu trong localStorage khóa securelearn.theme: 'dark' | 'light' | 'system'.
   'system' nghĩa là đi theo cài đặt của hệ điều hành, và đổi theo khi hệ điều hành đổi.
   Nút trên đầu trang và lựa chọn ở màn 21 cùng đọc một khóa nên luôn khớp nhau. */
const THEME_KEY = 'securelearn.theme';

/** Từ lựa chọn đã lưu ra giao diện thật sự đang dùng: 'light' hoặc 'dark'. */
function resolveTheme(saved) {
  if (saved === 'system') return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  return saved === 'light' ? 'light' : 'dark';
}

/** Tô trang theo lựa chọn đang lưu, rồi phát 'theme:change' để nút đầu trang, màn Cài đặt và hình nền cùng cập nhật. */
function showTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  document.documentElement.dataset.theme = resolveTheme(saved);
  document.dispatchEvent(new CustomEvent('theme:change', { detail: { theme: saved } }));
}

/**
 * Tô lại trang, cho màu mới loang thành vòng tròn từ giữa nút ra hết màn hình.
 * Đổi màu ngay, không loang, khi: trình duyệt chưa có View Transitions, người dùng chọn giảm chuyển động,
 * hoặc lượt loang trước chưa xong. Mở hai lượt chồng nhau từng làm Chrome sập trang.
 */
function spreadTheme(button) {
  const root = document.documentElement;
  const wantsLess = matchMedia('(prefers-reduced-motion: reduce)').matches || root.dataset.motion === 'reduce';
  const isSpreading = 'themeSwitching' in root.dataset;
  if (!document.startViewTransition || wantsLess || isSpreading) {
    showTheme();
    return;
  }

  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  // Bán kính tới góc màn hình xa nút nhất thì vòng tròn mới phủ kín
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  root.dataset.themeSwitching = '';
  const transition = document.startViewTransition(showTheme);
  transition.ready
    .then(() => root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 700, easing: 'cubic-bezier(0.45, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
    ))
    .catch(() => {}); // trình duyệt bỏ hiệu ứng, ví dụ khi tab bị ẩn: màu vẫn đổi đúng
  transition.finished.finally(() => delete root.dataset.themeSwitching);
}

function applySystemTheme() {
  try {
    if (localStorage.getItem(THEME_KEY) === 'system') showTheme();
  } catch {
    // Không đọc được lựa chọn thì giữ nguyên màu đang có
  }
}

function setupTheme() {
  const button = document.querySelector('[data-theme-toggle]');
  if (!button) return;
  const root = document.documentElement;
  // icon vẽ chế độ sẽ chuyển sang, nên đang tối thì hiện mặt trời
  const draw = () => (button.innerHTML = icon(root.dataset.theme === 'light' ? 'moon' : 'sun'));
  draw();
  document.addEventListener('theme:change', draw); // màn Cài đặt đổi thì nút ở đây vẽ lại

  button.addEventListener('click', () => {
    try {
      // Nút chỉ gạt giữa hai chế độ có hình. Muốn "Theo máy" thì vào màn Cài đặt.
      // Đọc lựa chọn đã lưu chứ không đọc màu đang hiện: bấm hai lần thật nhanh thì màu hiện chưa kịp đổi.
      const isLight = resolveTheme(localStorage.getItem(THEME_KEY)) === 'light';
      localStorage.setItem(THEME_KEY, isLight ? 'dark' : 'light');
      spreadTheme(button);
    } catch {
      toast('Trình duyệt không cho lưu lựa chọn giao diện.', 'attack');
    }
  });

  matchMedia('(prefers-color-scheme: light)').addEventListener('change', applySystemTheme);
}

/* ---------- 5. Số thông báo chưa đọc ---------- */
async function showUnread() {
  const bell = document.querySelector('[data-bell]');
  if (!bell) return;
  const unread = await api.list('notifications', { where: { userId: user.id, read: false } }).catch(() => []);
  if (unread.length) {
    bell.setAttribute('aria-label', `Thông báo, ${unread.length} chưa đọc`);
    bell.insertAdjacentHTML('beforeend', `<span class="bell-count">${unread.length}</span>`);
  }
}

const ok = feature ? await guardWithFeature() : guardByRole();

if (ok) {
  renderTopbar();
  renderSidebar();
  setupMenu();
  setupTheme();
  mountSupport(user?.role ?? 'visitor');
  showUnread();
}
