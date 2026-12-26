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
import { currentUser, signOut, HOME, ROLE_LABEL } from './modules/auth.js';
import { escapeHtml, icon, url } from './modules/ui.js';

const NAV = {
  visitor: [
    ['index.html', 'Trang chủ'],
    ['pages/visitor/visitor-attack-preview.html', 'Mô phỏng mẫu'],
    ['pages/visitor/visitor-topic-feedback.html', 'Góp ý chủ đề'],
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
  const [row] = await api.list('rolePermissions', { where: { feature } });
  if (!row) return true;
  return permissionOn(row[user?.role ?? 'visitor']);
}

async function guardWithFeature() {
  // Xét data-role trước: sai vai trò thì về 403?can=… ngay, không cần đọc bảng quyền.
  // Quyền tính năng không thay cho data-role: trang "chỉ giảng viên" vẫn phải là giảng viên.
  if (!guardByRole()) return false;

  // Đúng vai trò rồi mới xét quyền tính năng. Bước này phải chờ dữ liệu nên ẩn <main> để nội dung
  // không loé lên trước khi biết người dùng có quyền hay không.
  // Trang đang ở ?state=loading thì phải cho khung chờ hiện ra, nếu ẩn <main> thì người xem không thấy gì.
  const showWhileChecking = new URLSearchParams(location.search).get('state') === 'loading';
  if (main && !showWhileChecking) main.hidden = true;
  try {
    if (!(await featureAllowed())) {
      // Vào được trang nhưng thiếu quyền tính năng: khách được mời đăng nhập, người đã đăng nhập thấy 403.
      if (!user) location.replace(url(`login.html?next=${encodeURIComponent(here())}`));
      else location.replace(url(`403.html?feature=${encodeURIComponent(feature)}`));
      return false;
    }
  } catch {
    // Không đọc được bảng quyền thì rơi về luật data-role, không khóa cả hệ thống vì một lần lỗi mạng.
  }
  if (main) main.hidden = false;
  return true;
}

/* ---------- 2. Đầu trang và điều hướng ---------- */
const link = ([path, label, iconName]) => {
  const isHere = location.href.split(/[?#]/)[0] === url(path) || (path === 'index.html' && location.href.split(/[?#]/)[0] === url(''));
  return `<a href="${url(path)}"${isHere ? ' aria-current="page"' : ''}>${iconName ? icon(iconName) : ''}${label}</a>`;
};

function renderTopbar() {
  const bar = document.querySelector('.topbar');
  if (!bar) return;
  const isPublic = need === 'public';
  bar.innerHTML = `
    <button class="btn btn-ghost btn-icon menu-toggle" type="button" aria-expanded="false" aria-label="Mở menu">${icon('menu')}</button>
    <a class="logo" href="${url('index.html')}"><img src="${url('assets/icons/logo.svg')}" alt="" width="28" height="28">SecureLearn</a>
    ${isPublic ? `<nav class="topnav" aria-label="Điều hướng chính">${NAV.visitor.map(link).join('')}</nav>` : ''}
    <div class="topbar-end">
      <button class="btn btn-ghost btn-icon" type="button" data-theme-toggle aria-label="Đổi chế độ tối hoặc sáng"></button>
      ${
        user
          ? isPublic
            ? `<a class="btn btn-sm" href="${url(HOME[user.role])}">Vào học</a>`
            : `<a class="btn btn-ghost btn-icon" href="${url('notifications.html')}" aria-label="Thông báo" data-bell>${icon('bell')}</a>
               <a class="btn btn-sm hide-phone" href="${url('profile.html')}">${escapeHtml(user.name)}<span class="muted">${ROLE_LABEL[user.role]}</span></a>`
          : `<a class="btn btn-primary btn-sm" href="${url('login.html')}">Đăng nhập</a>`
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
  if (!button) return;
  const setOpen = (open) => {
    document.body.dataset.menu = open ? 'open' : '';
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    button.innerHTML = icon(open ? 'x' : 'menu');
  };
  document.body.insertAdjacentHTML('beforeend', '<div class="menu-backdrop"></div>');
  document.querySelector('.menu-backdrop').addEventListener('click', () => setOpen(false));
  button.addEventListener('click', () => setOpen(document.body.dataset.menu !== 'open'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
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

/**
 * Đổi lựa chọn giao diện. Nơi nào đổi xong cũng gọi hàm này để mọi phần trên trang
 * cùng cập nhật, nhờ vậy nút đầu trang và màn Cài đặt không bao giờ lệch nhau.
 * Trả về lựa chọn đã lưu. Ném lỗi nếu trình duyệt không cho ghi localStorage.
 */
function setTheme(saved) {
  localStorage.setItem(THEME_KEY, saved);
  document.documentElement.dataset.theme = resolveTheme(saved);
  document.dispatchEvent(new CustomEvent('theme:change', { detail: { theme: saved } }));
  return saved;
}

function applySystemTheme() {
  if (localStorage.getItem(THEME_KEY) === 'system') {
    document.documentElement.dataset.theme = resolveTheme('system');
    document.dispatchEvent(new CustomEvent('theme:change', { detail: { theme: 'system' } }));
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
      setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
    } catch {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      draw();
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
  showUnread();
}
