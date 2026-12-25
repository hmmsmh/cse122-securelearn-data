/* Cài đặt · settings.html
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-01).

   Trang này làm ba việc, mỗi việc một khối:
   1. Giao diện: chọn là áp dụng ngay, không có nút Lưu, để người dùng thấy kết quả trước khi rời trang.
   2. Chuyển động: bật/tắt hiệu ứng chạy của mô phỏng ở mọi trang (js/theme.js đọc lại lúc mở trang).
   3. Dữ liệu demo: nói đang lấy dữ liệu từ đâu và cho đưa về như ban đầu.

   Nút sáng/tối trên đầu trang do js/main.js vẽ. Hai nơi cùng đọc khóa securelearn.theme,
   nên đổi ở đây phải phát sự kiện 'theme:change' để nút kia vẽ lại icon cho khớp,
   và ngược lại nút kia đổi thì ở đây nghe sự kiện để tick lại ô radio. */
import { api, getSourceName } from '../api.js';
import { confirmBox, icon, toast } from '../modules/ui.js';

const THEME_KEY = 'securelearn.theme'; // 'dark' | 'light' | 'system'
const MOTION_KEY = 'securelearn.motion'; // 'reduce' khi đã bật giảm chuyển động
const FONTSIZE_KEY = 'securelearn.fontsize'; // 'normal' | 'large'
const THEMES = ['dark', 'light', 'system'];
const FONTSIZES = ['normal', 'large'];
const LARGE_SIZE = '112.5%'; // cỡ chữ gốc khi chọn Lớn: 18px thay cho 16px mặc định
const systemLight = matchMedia('(prefers-color-scheme: light)');

const themeInputs = [...document.querySelectorAll('input[name="theme"]')];
const themeNote = document.querySelector('#theme-note');
const fontsizeInputs = [...document.querySelectorAll('input[name="fontsize"]')];
const fontsizeNote = document.querySelector('#fontsize-note');
const motionInput = document.querySelector('#motion');
const motionSection = motionInput.closest('.section');
const sourceNote = document.querySelector('#source-note');
const sourceBadge = document.querySelector('#source-badge');
const resetNote = document.querySelector('#reset-note');
const resetButton = document.querySelector('#reset-data');

let savedTheme = readTheme(); // lựa chọn đang lưu; dùng để trả radio về khi ghi lỗi
let savedFontsize = readFontsize(); // 'normal' | 'large', đọc một lần lúc mở trang

/* ---------- 1. Giao diện ---------- */

/**
 * Đọc lựa chọn đã lưu. Giá trị lạ hoặc chưa có thì coi như 'dark' (mặc định của trang).
 * Trình duyệt chặn localStorage (chế độ riêng tư) thì cũng dùng 'dark'.
 */
function readTheme() {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return THEMES.includes(value) ? value : 'dark';
  } catch {
    return 'dark';
  }
}

/** Từ lựa chọn ra giao diện thật sự đang dùng: 'system' thì hỏi hệ điều hành. */
function resolveTheme(value) {
  if (value === 'system') return systemLight.matches ? 'light' : 'dark';
  return value === 'light' ? 'light' : 'dark';
}

/** Câu nhắc chế độ đã lưu, chỉ hiện khi không ghi được (chế độ riêng tư). */
function themeText(value) {
  if (value === 'system') return 'Đang chọn theo máy.';
  return value === 'light' ? 'Đang chọn giao diện sáng.' : 'Đang chọn giao diện tối.';
}

/** Tick đúng ô radio theo lựa chọn đã lưu, để mở trang là thấy đúng trạng thái. */
function checkThemeRadio(value) {
  themeInputs.forEach((input) => {
    input.checked = input.value === value;
  });
}

/**
 * Ghi lựa chọn mới rồi áp dụng ngay, cùng cách js/main.js làm: ghi localStorage,
 * đặt data-theme theo giao diện thật, rồi phát 'theme:change' cho nút đầu trang vẽ lại.
 * localStorage có thể bị chặn (chế độ riêng tư): ghi lỗi thì trả radio về lựa chọn cũ
 * và nói rõ trong #theme-note, không giả vờ là đã đổi.
 */
function applyTheme(value) {
  try {
    localStorage.setItem(THEME_KEY, value);
  } catch {
    checkThemeRadio(savedTheme);
    themeNote.textContent = `Trình duyệt không cho lưu lựa chọn (chế độ riêng tư?). ${themeText(savedTheme)}`;
    return;
  }
  savedTheme = value;
  document.documentElement.dataset.theme = resolveTheme(value);
  // Nút trên đầu trang nghe sự kiện này để vẽ lại icon.
  document.dispatchEvent(new CustomEvent('theme:change', { detail: { theme: value } }));
  themeNote.textContent = ''; // đổi được thì không còn gì phải nhắc
}

/**
 * Nút trên đầu trang đổi giao diện thì tick lại ô radio cho khớp.
 * Hàm này chỉ gán checked, không phát lại sự kiện, nên không thành vòng lặp.
 * Không đụng tới #theme-note: nút đầu trang chỉ gạt tối/sáng, không nói gì thêm.
 */
function syncThemeRadio(event) {
  const value = event.detail?.theme;
  if (!THEMES.includes(value)) return;
  savedTheme = value;
  checkThemeRadio(value);
}

themeInputs.forEach((input) => input.addEventListener('change', () => applyTheme(input.value)));
document.addEventListener('theme:change', syncThemeRadio);

// Đang chọn 'system' mà hệ điều hành đổi thì js/main.js đã đổi màu, không cần làm gì thêm.

/* ---------- 1b. Cỡ chữ ---------- */

/**
 * Đọc cỡ chữ đã lưu. Giá trị lạ hoặc chưa có thì coi như 'normal'.
 * Trình duyệt chặn localStorage (chế độ riêng tư) thì tin vào cỡ chữ js/theme.js đã đặt trên thẻ html.
 */
function readFontsize() {
  try {
    const value = localStorage.getItem(FONTSIZE_KEY);
    return FONTSIZES.includes(value) ? value : 'normal';
  } catch {
    return document.documentElement.style.fontSize ? 'large' : 'normal';
  }
}

/** Tick đúng ô radio theo cỡ chữ đã lưu, để mở trang là thấy đúng trạng thái. */
function checkFontsizeRadio(value) {
  fontsizeInputs.forEach((input) => {
    input.checked = input.value === value;
  });
}

/**
 * Ghi cỡ chữ mới rồi áp dụng ngay cho trang đang mở: 'large' nâng cỡ chữ gốc trên thẻ html,
 * 'normal' thì bỏ style để về mặc định. Các trang khác đọc lại khóa này lúc mở (js/theme.js).
 * Ghi lỗi (chế độ riêng tư) thì trả radio về lựa chọn cũ và nói rõ, không giả vờ là đã đổi.
 */
function applyFontsize(value) {
  try {
    localStorage.setItem(FONTSIZE_KEY, value);
  } catch {
    checkFontsizeRadio(savedFontsize);
    fontsizeNote.textContent = `Trình duyệt không cho lưu lựa chọn (chế độ riêng tư?). Vẫn đang dùng cỡ chữ ${fontsizeText(savedFontsize)}.`;
    return;
  }
  savedFontsize = value;
  document.documentElement.style.fontSize = value === 'large' ? LARGE_SIZE : '';
  fontsizeNote.textContent = ''; // đổi được thì không còn gì phải nhắc
}

/** Câu nhắc cỡ chữ đang chọn, dùng chung cho lúc mở trang và lúc ghi lỗi. */
function fontsizeText(value) {
  return value === 'large' ? 'lớn' : 'vừa';
}

/* ---------- 2. Chuyển động ---------- */

/**
 * Dòng báo lỗi của khối Chuyển động. HTML không có sẵn chỗ này,
 * nên tạo một lần khi cần và dùng lại ở các lần sau.
 */
function motionNote() {
  let note = document.querySelector('#motion-note');
  if (!note) {
    note = document.createElement('p');
    note.className = 'hint';
    note.id = 'motion-note';
    note.setAttribute('aria-live', 'polite');
    motionSection.append(note);
  }
  return note;
}

/** Trạng thái đã lưu. Đọc lỗi (chế độ riêng tư) thì tin vào data-motion js/theme.js đã đặt. */
function readMotion() {
  try {
    return localStorage.getItem(MOTION_KEY) === 'reduce';
  } catch {
    return document.documentElement.dataset.motion === 'reduce';
  }
}

/** Bật/tắt giảm chuyển động. Tắt thì xóa hẳn khóa để mọi trang dùng cài đặt mặc định. */
function applyMotion(reduce) {
  const root = document.documentElement;
  try {
    if (reduce) localStorage.setItem(MOTION_KEY, 'reduce');
    else localStorage.removeItem(MOTION_KEY);
  } catch {
    motionInput.checked = !reduce; // trả công tắc về trạng thái trước khi bấm
    const wasOn = !reduce;
    motionNote().textContent = `Trình duyệt không cho lưu lựa chọn (chế độ riêng tư?). Vẫn đang ${wasOn ? 'bật' : 'tắt'} giảm chuyển động.`;
    return;
  }
  if (reduce) root.dataset.motion = 'reduce';
  else delete root.dataset.motion;
  motionNote().textContent = ''; // lưu được thì xóa câu báo lỗi cũ (nếu có)
}

motionInput.addEventListener('change', () => applyMotion(motionInput.checked));

/* ---------- 3. Dữ liệu demo ---------- */

/** Vẽ nhãn nguồn dữ liệu: icon tĩnh + tên nguồn dạng chữ, không dựng HTML từ chuỗi. */
function drawSourceBadge(name) {
  const server = name === 'JSON Server';
  sourceBadge.className = server ? 'badge tone-wait' : 'badge';
  sourceBadge.innerHTML = icon(server ? 'server' : 'database'); // icon() là chuỗi tĩnh trong sprite
  sourceBadge.append(name);
}

/**
 * Hiện tên nguồn dữ liệu đang dùng và quyết định nút đặt lại có bấm được không.
 * JSON Server đọc thẳng db.json nên đặt lại trong trình duyệt không có tác dụng:
 * phải khóa nút và chỉ dẫn cách làm đúng, tránh để người dùng bấm mà không thấy gì đổi.
 */
async function showSource() {
  const name = await getSourceName();
  drawSourceBadge(name);

  if (name === 'JSON Server') {
    sourceNote.textContent = 'Đang dùng JSON Server (npm start). Muốn nạp lại db.json thì tắt npm start rồi chạy lại.';
    resetButton.disabled = true;
    resetNote.textContent = 'Nút đặt lại bị khóa vì trình duyệt không giữ dữ liệu này. Tắt npm start rồi chạy lại để nạp lại db.json.';
    return;
  }

  sourceNote.textContent = 'LocalStorage của trình duyệt này, nạp từ db.json.';
  resetNote.textContent = '';
  resetButton.disabled = false;
}

/** Hỏi lại rồi mới xóa. Xóa xong tải lại trang để mọi nơi đọc dữ liệu gốc. */
async function resetData() {
  const agreed = await confirmBox({
    title: 'Đưa dữ liệu về ban đầu?',
    text: 'Mọi thay đổi bạn đã thử trên trình duyệt này sẽ mất: bài nộp, tài khoản, tình huống. Không hoàn lại được.',
    confirmLabel: 'Đặt lại dữ liệu',
    danger: true,
  });
  if (!agreed) return;

  resetButton.disabled = true; // khóa trong lúc chờ để không bấm hai lần
  resetNote.textContent = 'Đang đặt lại…';
  try {
    api.reset();
    toast('Đã đưa dữ liệu về ban đầu. Đang tải lại trang…');
    location.reload();
  } catch (error) {
    resetButton.disabled = false;
    resetNote.textContent = '';
    toast(error.message, 'attack');
  }
}

resetButton.addEventListener('click', resetData);

/* ---------- 4. Trạng thái lúc mở trang ---------- */

resetButton.innerHTML = icon('rotate-ccw'); // HTML chừa chỗ cho icon, chữ điền ngay sau
resetButton.append('Đặt lại dữ liệu');
checkThemeRadio(savedTheme);
themeNote.textContent = themeText(savedTheme);
checkFontsizeRadio(savedFontsize); // mở trang là thấy đúng ô cỡ chữ đang dùng
fontsizeNote.textContent = `Đang dùng cỡ chữ ${fontsizeText(savedFontsize)}.`;
fontsizeInputs.forEach((input) => input.addEventListener('change', () => applyFontsize(input.value)));
motionInput.checked = readMotion();
showSource().catch((error) => {
  sourceBadge.className = 'badge tone-off';
  sourceBadge.textContent = 'Không rõ';
  sourceNote.textContent = error.message;
  resetButton.disabled = true;
});
