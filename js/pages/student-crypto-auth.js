/* Mã hóa và xác thực · pages/student/student-crypto-auth.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-10).

   Mỗi bài thí nghiệm là một tab, khai báo trong bảng LABS với hai hàm:
     draw()    vẽ lại theo thứ người dùng vừa nhập
     detail()  thứ sẽ lưu vào progress, trả về null khi chưa có gì để lưu
   Tab, câu hỏi và nút lưu dùng chung, viết ở cuối tệp. */
import { api, fold, loadData } from '../api.js';
import { currentUser, sha256 } from '../modules/auth.js';
import { checksHtml, meterHtml, scorePassword } from '../modules/password-strength.js';
import { escapeHtml, formatNumber, icon, renderState, toast } from '../modules/ui.js';

const $ = (selector) => document.querySelector(selector);
const user = currentUser();
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** "Hẹn gặp" thành "HEN GAP". Caesar và RSA ở trang này chỉ tính trên 26 chữ A đến Z. */
const toPlainText = (text) => fold(text).toUpperCase();

/* ---------- 1. Caesar ---------- */
let isDecrypted = false; // đang xem bản mã hay bản đã giải mã
let showAllKeys = false;

/** Dịch mỗi chữ đi `key` vị trí, quá Z thì vòng lại A. Dấu cách và số giữ nguyên. `key` âm là dịch ngược để giải mã. */
function shiftText(text, key) {
  return [...text].map((char) => {
    const place = ALPHABET.indexOf(char);
    if (place === -1) return char;
    return ALPHABET[(place + key + 26) % 26]; // cộng 26 để dịch ngược không ra số âm
  }).join('');
}

function drawCaesar() {
  const plain = toPlainText($('#caesar-text').value);
  const key = Number($('#caesar-shift').value);
  const cipher = shiftText(plain, key);
  $('#caesar-key').textContent = key;
  drawAlphabet(plain, key);
  drawKeyList(cipher, key);
  $('#caesar-label').textContent = isDecrypted ? `Bản rõ sau khi giải mã bằng khóa ${key}` : 'Bản mã gửi đi';
  $('#caesar-output').textContent = (isDecrypted ? shiftText(cipher, -key) : cipher) || 'Gõ vài chữ để thấy bản mã.';
  $('#caesar-decrypt').innerHTML = isDecrypted ? `${icon('lock')}Xem lại bản mã` : `${icon('lock-open')}Giải mã bằng khóa ${key}`;
}

/** Bảng chữ hai hàng. Tô chữ cái cuối cùng trong ô nhập, nên gõ tới đâu bảng sáng tới đó. */
function drawAlphabet(plain, key) {
  const lastLetter = plain.replace(/[^A-Z]/g, '').at(-1) ?? 'A';
  $('#caesar-pair').textContent = `Chữ ${lastLetter} được thay bằng chữ ${shiftText(lastLetter, key)}`;
  $('#caesar-alphabet').innerHTML = [...ALPHABET].map((letter) => `
    <li${letter === lastLetter ? ' class="is-hit"' : ''}><span>${letter}</span><span>${shiftText(letter, key)}</span></li>`).join('');
}

/** Kẻ nghe lén không biết khóa nên thử lần lượt. Dòng nào đọc được thì đó là bản rõ. */
function drawKeyList(cipher, rightKey) {
  const count = showAllKeys ? 25 : 8;
  let rows = '';
  for (let key = 1; key <= count; key += 1) {
    const guess = `<span>${String(key).padStart(2, '0')}</span><span>${escapeHtml(shiftText(cipher, -key))}</span>`;
    rows += key === rightKey ? `<li class="is-hit">${guess}${icon('lock-open')}<span class="visually-hidden">trùng bản rõ</span></li>` : `<li>${guess}</li>`;
  }
  $('#caesar-keys').innerHTML = rows;
  $('#caesar-more').textContent = showAllKeys ? 'Thu gọn' : 'Xem đủ 25 khóa';
  $('#caesar-more').setAttribute('aria-expanded', String(showAllKeys));
}

/** Đổi chữ hoặc đổi khóa thì có bản mã mới, nên quay về xem bản mã. */
function changeCaesar() {
  isDecrypted = false;
  drawCaesar();
}
$('#caesar-text').addEventListener('input', changeCaesar);
$('#caesar-shift').addEventListener('input', changeCaesar);
$('#caesar-decrypt').addEventListener('click', () => {
  isDecrypted = !isDecrypted;
  drawCaesar();
});
$('#caesar-copy').addEventListener('click', async () => {
  const cipher = shiftText(toPlainText($('#caesar-text').value), Number($('#caesar-shift').value));
  if (!cipher.trim()) return toast('Chưa có bản mã để chép.', 'wait');
  try {
    await navigator.clipboard.writeText(cipher);
    toast('Đã chép bản mã.');
  } catch {
    toast('Không chép được bản mã. Hãy kiểm tra quyền clipboard hoặc HTTPS/localhost.', 'attack');
  }
});
$('#caesar-more').addEventListener('click', () => {
  showAllKeys = !showAllKeys;
  drawCaesar();
});

/* ---------- 2. RSA số nhỏ ---------- */
const RSA = { n: 55, e: 3, d: 27 }; // n = p × q = 5 × 11

/** Tính base^exponent chia cho n lấy dư. Lấy dư ngay sau mỗi lần nhân để số luôn nhỏ:
    17 ** 27 dài 34 chữ số, JavaScript chỉ giữ đúng khoảng 16 chữ số nên lấy dư sau cùng sẽ sai. */
function powerMod(base, exponent, n) {
  let result = 1;
  for (let turn = 1; turn <= exponent; turn += 1) result = (result * base) % n;
  return result;
}

const rsaLetters = () => toPlainText($('#rsa-text').value).replace(/[^A-Z]/g, '');

/** A là 1, B là 2, tới Z là 26. */
const letterNumber = (letter) => ALPHABET.indexOf(letter) + 1;

function rsaRow(letter) {
  const number = letterNumber(letter);
  const locked = powerMod(number, RSA.e, RSA.n); // ai cũng làm được, vì e công khai
  const opened = powerMod(locked, RSA.d, RSA.n); // chỉ người giữ d làm được
  return `
    <tr>
      <th scope="row">${letter}</th>
      <td class="num">${number}</td>
      <td class="num">${locked}</td>
      <td class="num">${opened}, chữ ${ALPHABET[opened - 1]}</td>
    </tr>`;
}

function drawRsa() {
  const letters = rsaLetters();
  if (!letters) {
    $('#rsa-table').innerHTML = '<p class="hint">Gõ ít nhất một chữ cái để thấy từng bước.</p>';
    $('#rsa-example').textContent = 'Chưa có chữ nào.';
    return;
  }
  $('#rsa-table').innerHTML = `
    <div class="table-wrap short-table">
      <table class="table">
        <thead><tr><th scope="col">Chữ</th><th scope="col" class="num">Số gốc</th><th scope="col" class="num">Mã gửi đi</th><th scope="col" class="num">Giải lại</th></tr></thead>
        <tbody>${[...letters].map(rsaRow).join('')}</tbody>
      </table>
    </div>`;
  const number = letterNumber(letters[0]);
  $('#rsa-example').textContent = `Chữ ${letters[0]} là ${number}. Lấy ${number} × ${number} × ${number} = ${number ** 3}, chia cho 55 dư ${powerMod(number, RSA.e, RSA.n)}.`;
}
$('#rsa-text').addEventListener('input', drawRsa);

/* ---------- 3. Hàm băm ---------- */
const NEED_HTTPS = 'Trình duyệt chỉ cho dùng bộ công cụ mã hóa khi trang chạy ở https hoặc localhost.';
let hashDifference = null; // số ký tự khác nhau giữa hai mã băm

/** Bọc <mark> quanh những ký tự khác với mã băm kia ở cùng vị trí. */
const markChanges = (hash, other) => [...hash].map((char, i) => (char === other[i] ? char : `<mark>${char}</mark>`)).join('');

async function drawHash() {
  if (!crypto.subtle) {
    $('#hash-count').textContent = NEED_HTTPS;
    return;
  }
  const first = $('#hash-first').value;
  const second = $('#hash-second').value;
  const [firstHash, secondHash] = await Promise.all([sha256(first), sha256(second)]);
  if (first !== $('#hash-first').value || second !== $('#hash-second').value) return; // đã gõ tiếp, kết quả này cũ rồi

  hashDifference = [...firstHash].filter((char, i) => char !== secondHash[i]).length;
  $('#hash-first-code').innerHTML = markChanges(firstHash, secondHash);
  $('#hash-second-code').innerHTML = markChanges(secondHash, firstHash);
  $('#hash-count').innerHTML = hashDifference
    ? `<strong>Khác ${hashDifference}/64 ký tự.</strong> Sửa một chữ trong văn bản là mã băm đổi gần hết.`
    : '<strong>Khác 0/64 ký tự.</strong> Hai văn bản giống hệt nhau thì hai mã băm giống hệt nhau.';
}
$('#hash-first').addEventListener('input', drawHash);
$('#hash-second').addEventListener('input', drawHash);

/* ---------- 4. Chữ ký số ---------- */
const CURVE = { name: 'ECDSA', namedCurve: 'P-256' };
const SIGNING = { name: 'ECDSA', hash: 'SHA-256' }; // văn bản được băm trước, rồi ký lên mã băm
let keyPair = null; // { privateKey, publicKey }
let signature = null;
let isValid = null; // kết quả lần kiểm tra gần nhất, null là chưa kiểm tra bản đang có trong ô

const signText = () => new TextEncoder().encode($('#sign-text').value);
const toHex = (buffer) => [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, '0')).join('');

async function sign() {
  if (!crypto.subtle) {
    $('#sign-result').textContent = NEED_HTTPS;
    return;
  }
  keyPair ??= await crypto.subtle.generateKey(CURVE, false, ['sign', 'verify']); // false: không cho lấy khóa bí mật ra ngoài
  signature = await crypto.subtle.sign(SIGNING, keyPair.privateKey, signText());
  isValid = null;
  drawSignature();
}

async function verify() {
  isValid = await crypto.subtle.verify(SIGNING, keyPair.publicKey, signature, signText());
  drawSignature();
}

function signatureMessage() {
  if (!signature) return '<p class="hint">Bấm ký trước. Sau đó đổi thử một dấu phẩy rồi kiểm tra.</p>';
  if (isValid === null) return '<p class="hint">Chưa kiểm tra bản đang có trong ô. Đổi thử một dấu phẩy rồi bấm kiểm tra.</p>';
  const [tone, iconName, title, text] = isValid
    ? ['tone-defense', 'shield-check', 'Chữ ký khớp', 'Đây đúng là văn bản đã ký, chưa bị sửa chữ nào.']
    : ['tone-attack', 'shield-off', 'Chữ ký không khớp', 'Văn bản đã bị sửa sau khi ký. Bạn vẫn đọc được nó, nhưng không nên tin.'];
  return `<div class="callout ${tone}">${icon(iconName)}<div><strong>${title}</strong><p>${text}</p></div></div>`;
}

function drawSignature() {
  $('#sign-code').textContent = signature ? toHex(signature) : 'Chưa ký';
  $('#verify-button').disabled = !signature;
  $('#sign-result').innerHTML = signatureMessage();
}
$('#sign-button').addEventListener('click', sign);
$('#verify-button').addEventListener('click', verify);
$('#sign-text').addEventListener('input', () => {
  isValid = null; // văn bản vừa đổi nên kết luận cũ không còn đúng
  drawSignature();
});

/* ---------- 5. Mật khẩu ---------- */
let policy = null; // chính sách mật khẩu đang dùng
let commonList = []; // các mật khẩu hay bị thử đầu tiên

function drawPassword() {
  const password = $('#password-text').value;
  const result = scorePassword(password, policy, commonList);
  $('#password-meter').innerHTML = meterHtml(result);
  $('#password-checks').innerHTML = checksHtml(result.checks);
  drawTree(password);
}

/** Chỉ lưu điểm. Mật khẩu người dùng gõ không bao giờ rời khỏi ô nhập. */
function passwordDetail() {
  const password = $('#password-text').value;
  return password ? { score: scorePassword(password, policy, commonList).score } : null;
}

/* Cây mật khẩu: mỗi ký tự là một tầng, mỗi tầng vẽ bốn nhánh thay cho 62 nhánh thật */
const CHOICES = 62; // 26 chữ thường + 26 chữ hoa + 10 chữ số
const ROW_Y = [44, 104, 164, 224]; // tâm của bốn ô trong một tầng
const HIT_ROW = 1; // hàng đặt ký tự người dùng gõ

/** Một nhánh: đường cong từ `start` tới ô ở hàng `row`, rồi ô và ký tự trong ô. */
function treeBranch(start, x, row, char) {
  const y = ROW_Y[row];
  const middle = (start.x + x) / 2;
  return `
    <g${row === HIT_ROW ? ' class="is-hit"' : ''}>
      <path d="M${start.x} ${start.y} C${middle} ${start.y} ${middle} ${y} ${x} ${y}"/>
      <rect x="${x}" y="${y - 16}" width="36" height="32"/>
      <text x="${x + 18}" y="${y + 6}">${escapeHtml(char)}</text>
    </g>`;
}

/** Một tầng: ba nhánh kẻ dò thử sai vẽ trước, nhánh đúng vẽ sau cùng để nằm trên. */
function treeLevel(start, x, char, level) {
  const [above, below] = ['a', 'z', 'k'].filter((other) => other !== char);
  return `
    <text class="tree-count" x="${x + 18}" y="16">${formatNumber(CHOICES ** level)}</text>
    ${treeBranch(start, x, 0, above)}${treeBranch(start, x, 2, below)}${treeBranch(start, x, 3, '…')}
    ${treeBranch(start, x, HIT_ROW, char)}`;
}

/** Vẽ theo đúng chiều rộng của khung, nhờ vậy chữ trên điện thoại không bị thu nhỏ. */
function drawTree(password) {
  const box = $('#password-tree');
  const isHidden = $('#password-text').type === 'password';
  const chars = [...password].slice(0, 3).map((char) => (isHidden ? '•' : char));
  if (!chars.length) {
    box.innerHTML = '<p class="hint">Gõ một ký tự để cây mọc tầng đầu tiên.</p>';
    return;
  }
  const width = box.clientWidth;
  const levelGap = (width - 56) / 3; // 56 là chỗ cho gốc cây bên trái và ô cuối bên phải
  let start = { x: 8, y: 134 };
  let levels = '';
  chars.forEach((char, index) => {
    const x = 8 + levelGap * (index + 1);
    levels += treeLevel(start, x, char, index + 1);
    start = { x: x + 36, y: ROW_Y[HIT_ROW] }; // tầng sau mọc ra từ ô đúng của tầng này
  });
  box.innerHTML = `
    <svg class="tree" viewBox="0 0 ${width} 248" role="img" aria-label="Cây mật khẩu ${chars.length} tầng, tầng cuối có ${formatNumber(CHOICES ** chars.length)} khả năng">
      ${levels}<circle cx="8" cy="134" r="6"/>
    </svg>`;
}

$('#password-text').addEventListener('input', drawPassword);
$('#password-toggle').addEventListener('click', () => {
  const input = $('#password-text');
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  $('#password-toggle').innerHTML = icon(isHidden ? 'eye-off' : 'eye');
  $('#password-toggle').setAttribute('aria-label', isHidden ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
  drawPassword();
});
window.addEventListener('resize', () => {
  if (current?.kind === 'password') drawPassword();
});

/* ---------- 6. Ma trận xác thực ---------- */
let matrix = null; // { attacks, methods } đọc từ assets/data/auth-matrix.json
let chosen = ['password']; // mã các cách đang tích, nhiều nhất là hai

/* Ba mức chống, xếp từ tốt nhất tới kém nhất */
const LEVELS = [
  { id: 'yes', label: 'Chống được', iconName: 'shield-check' },
  { id: 'part', label: 'Một phần', iconName: 'triangle-alert' },
  { id: 'no', label: 'Không', iconName: 'shield-off' },
];
const levelById = (id) => LEVELS.find((level) => level.id === id);

/** Tên gọn để ghép vào câu: "Khóa bảo mật / passkey (FIDO2)" còn "Khóa bảo mật". */
const shortName = (method) => method.label.split(/ \/| \(/)[0];

function matrixRow(method) {
  const name = escapeHtml(method.label);
  const cells = matrix.attacks.map((attack) => {
    const level = levelById(method.cells[attack.id][0]);
    const label = escapeHtml(attack.label);
    return `
      <td data-label="${label}">
        <button class="level is-${level.id}" type="button" data-method="${method.id}" data-attack="${attack.id}" aria-expanded="false" aria-label="${name}, ${label}: ${level.label}">${icon(level.iconName)}${level.label}</button>
      </td>`;
  });
  return `
    <tr>
      <td data-label="Ghép"><input type="checkbox" value="${method.id}" aria-label="Ghép ${name}"${chosen.includes(method.id) ? ' checked' : ''}></td>
      <th scope="row" data-label="Cách xác thực"><div>${name}<br><span class="small muted">${escapeHtml(method.factor)}</span></div></th>
      ${cells.join('')}
    </tr>`;
}

function drawMatrix() {
  $('#matrix-table').innerHTML = `
    <table class="table">
      <thead><tr><th scope="col">Ghép</th><th scope="col">Cách xác thực</th>${matrix.attacks.map((attack) => `<th scope="col">${escapeHtml(attack.label)}</th>`).join('')}</tr></thead>
      <tbody>${matrix.methods.map(matrixRow).join('')}</tbody>
      <tbody id="matrix-best"></tbody>
    </table>`;
  drawCombination();
}

/** Ghép nhiều cách thì mỗi kiểu tấn công tính theo cách chống tốt nhất. */
function bestLevel(attack, methods) {
  const ids = methods.map((method) => method.cells[attack.id][0]);
  return LEVELS.find((level) => ids.includes(level.id));
}

/** Vẽ lại phần đổi theo ô tích: khóa ô thứ ba, dòng "Ghép lại" và câu kết luận. */
function drawCombination() {
  const methods = matrix.methods.filter((method) => chosen.includes(method.id));
  document.querySelectorAll('#matrix-table input').forEach((box) => {
    box.disabled = methods.length === 2 && !box.checked;
  });
  $('#matrix-best').innerHTML = methods.length < 2 ? '' : `
    <tr>
      <td></td>
      <th scope="row">Ghép lại</th>
      ${matrix.attacks.map((attack) => {
        const level = bestLevel(attack, methods);
        return `<td data-label="${escapeHtml(attack.label)}"><span class="level is-${level.id}">${icon(level.iconName)}${level.label}</span></td>`;
      }).join('')}
    </tr>`;
  $('#matrix-result').innerHTML = methods.length ? combinationMessage(methods) : '<p class="hint">Tích một cách xác thực để bắt đầu.</p>';
}

/** Nhận xét về nhóm yếu tố: một cách thì gợi ý ghép, cùng nhóm thì cảnh báo vàng, khác nhóm thì xanh. */
function factorAdvice([first, second]) {
  if (!second) return ['tone-off', 'info', 'Tích thêm một cách thuộc nhóm khác để che chỗ yếu.'];
  const [firstFactor, secondFactor] = [first.factor.toLowerCase(), second.factor.toLowerCase()];
  if (firstFactor === secondFactor) {
    return ['tone-wait', 'triangle-alert', `Hai cách cùng nhóm “${firstFactor}” nên chưa phải xác thực hai yếu tố. Chọn hai nhóm khác nhau sẽ chắc hơn.`];
  }
  return ['tone-defense', 'shield-check', `Hai yếu tố thuộc hai nhóm khác nhau: ${firstFactor} và ${secondFactor}.`];
}

function combinationMessage(methods) {
  const total = matrix.attacks.length;
  const weakSpots = matrix.attacks.filter((attack) => bestLevel(attack, methods).id !== 'yes').map((attack) => attack.label);
  const blocked = total - weakSpots.length;
  const [tone, iconName, advice] = factorAdvice(methods);
  const rest = weakSpots.length ? `Còn yếu trước: ${weakSpots.join(', ')}.` : 'Chỗ yếu của cách này được cách kia che.';
  return `
    <div class="callout ${tone}">${icon(iconName)}
      <div>
        <strong>${escapeHtml(methods.map(shortName).join(' + '))} chống được ${blocked === total ? `cả ${total}` : `${blocked}/${total}`} kiểu tấn công</strong>
        <p>${escapeHtml(`${advice} ${rest}`)}</p>
      </div>
    </div>`;
}

/** Bấm một ô thì lý do hiện ở dòng ngay dưới, bấm lại thì đóng. */
function toggleReason(button) {
  const wasOpen = button.getAttribute('aria-expanded') === 'true';
  $('#matrix-reason')?.remove();
  $('#matrix-table [aria-expanded="true"]')?.setAttribute('aria-expanded', 'false');
  if (wasOpen) return;

  const method = matrix.methods.find((item) => item.id === button.dataset.method);
  const attack = matrix.attacks.find((item) => item.id === button.dataset.attack);
  const reason = method.cells[attack.id][1];
  button.setAttribute('aria-expanded', 'true');
  button.closest('tr').insertAdjacentHTML('afterend', `
    <tr id="matrix-reason"><td colspan="${matrix.attacks.length + 2}"><strong>${escapeHtml(method.label)}, ${escapeHtml(attack.label)}:</strong> ${escapeHtml(reason)}</td></tr>`);
}

$('#matrix-table').addEventListener('change', () => {
  chosen = [...document.querySelectorAll('#matrix-table input:checked')].map((box) => box.value);
  drawCombination();
});
$('#matrix-table').addEventListener('click', (event) => {
  const button = event.target.closest('button.level');
  if (button) toggleReason(button);
});

/* ---------- Bảng khai báo các bài ---------- */
const LABS = {
  caesar: { name: 'Caesar', draw: drawCaesar, detail: () => ($('#caesar-text').value.trim() ? { shift: Number($('#caesar-shift').value) } : null) },
  rsa: { name: 'RSA số nhỏ', draw: drawRsa, detail: () => (rsaLetters() ? { text: rsaLetters() } : null) },
  hash: { name: 'Hàm băm', draw: drawHash, detail: () => (hashDifference === null ? null : { different: hashDifference }) },
  signature: { name: 'Chữ ký số', draw: drawSignature, detail: () => (isValid === null ? null : { valid: isValid }) },
  password: { name: 'Mật khẩu', draw: drawPassword, detail: passwordDetail },
  'auth-matrix': { name: 'Ma trận xác thực', draw: drawMatrix, detail: () => (chosen.length === 2 ? { methods: chosen } : null) },
};

/* ---------- Tab ---------- */
let labs = []; // các bài đang mở, theo thứ tự tab
let current = null; // bài đang xem

const tabOf = (lab) => $(`#tab-${lab.id}`);

function renderTabs() {
  $('#lab-tabs').innerHTML = labs.map((lab) => `
    <button class="tab" type="button" role="tab" id="tab-${lab.id}" data-lab="${lab.id}" aria-controls="panel-${lab.kind}">${LABS[lab.kind].name}</button>`).join('');
}

function showSavedMark(lab) {
  if (tabOf(lab).querySelector('.icon')) return;
  tabOf(lab).insertAdjacentHTML('beforeend', `${icon('circle-check')}<span class="visually-hidden">, đã lưu</span>`);
}

function openLab(lab) {
  current = lab;
  for (const item of labs) {
    tabOf(item).setAttribute('aria-selected', String(item === lab));
    tabOf(item).tabIndex = item === lab ? 0 : -1; // phím Tab chỉ dừng ở tab đang mở, các tab khác đi bằng mũi tên
    $(`#panel-${item.kind}`).hidden = item !== lab;
  }
  tabOf(lab).scrollIntoView({ block: 'nearest', inline: 'nearest' });

  const panel = $(`#panel-${lab.kind}`);
  panel.setAttribute('aria-labelledby', `tab-${lab.id}`);
  panel.querySelector('.lab-head').innerHTML = `<h2>${escapeHtml(lab.title)}</h2><p>${escapeHtml(lab.goal)}</p>`;
  panel.querySelector('.lab-question summary').textContent = `Câu hỏi: ${lab.question}`;
  LABS[lab.kind].draw();
}

$('#lab-tabs').addEventListener('click', (event) => {
  const tab = event.target.closest('[data-lab]');
  if (tab) openLab(labs.find((lab) => lab.id === Number(tab.dataset.lab)));
});

$('#lab-tabs').addEventListener('keydown', (event) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  if (!step) return;
  event.preventDefault();
  const next = labs[(labs.indexOf(current) + step + labs.length) % labs.length]; // hết bên phải thì vòng về đầu
  openLab(next);
  tabOf(next).focus();
});

/* ---------- Lưu kết quả ---------- */

/** Mỗi người chỉ có một bản ghi cho một bài: có rồi thì sửa, chưa có mới tạo. */
async function saveProgress(lab, detail) {
  const key = { userId: user.id, kind: 'cryptoLab', refId: lab.id };
  const [old] = await api.list('progress', { where: key });
  if (old) return api.update('progress', old.id, { detail });
  return api.create('progress', { ...key, status: 'completed', detail, updatedAt: new Date().toISOString() });
}

async function save(button) {
  const lab = current;
  const { name, detail } = LABS[lab.kind];
  const result = detail();
  if (!result) {
    toast('Chưa có gì để lưu. Thử bài này trước đã.', 'wait');
    return;
  }
  button.disabled = true; // chờ ghi xong, bấm đúp cũng chỉ lưu một lần
  try {
    await saveProgress(lab, result);
    showSavedMark(lab);
    toast(`Đã lưu kết quả bài ${name}.`);
  } catch (error) {
    toast(error.message, 'attack');
  }
  button.disabled = false;
  if (document.activeElement === document.body) button.focus(); // nút bị khóa thì mất con trỏ, trả lại
}

document.querySelectorAll('[data-save]').forEach((button) => button.addEventListener('click', () => save(button)));

/* ---------- Lấy dữ liệu ---------- */

/** ?lab=5 mở thẳng bài 5. Bài không còn mở thì nói lý do rồi mở bài đầu. */
async function labFromUrl() {
  const wanted = new URLSearchParams(location.search).get('lab');
  const lab = labs.find((item) => item.id === Number(wanted));
  if (lab || !wanted) return lab ?? labs[0];

  const closed = await api.get('cryptoLabs', wanted);
  const reason = closed ? `Bài “${closed.title}” đã được lưu trữ` : 'Không có bài thí nghiệm này';
  $('#lab-notice').innerHTML = `
    <div class="callout tone-wait">${icon('archive')}<div><strong>${escapeHtml(reason)}</strong><p>Trang mở bài đầu tiên thay cho bài đó.</p></div></div>`;
  return labs[0];
}

async function load() {
  renderState($('#page-state'), 'loading');
  let progress;
  let first;
  try {
    const [rows, saved, policies, common, authMatrix] = await Promise.all([
      api.list('cryptoLabs', { where: { status: 'published' }, sort: 'id' }),
      api.list('progress', { where: { userId: user.id, kind: 'cryptoLab' } }),
      api.list('passwordPolicies', { where: { status: 'active' } }),
      loadData('common-passwords'),
      loadData('auth-matrix'),
    ]);
    [policy] = policies;
    commonList = common;
    matrix = authMatrix;
    labs = rows.filter((lab) => LABS[lab.kind]);
    progress = saved;
    first = await labFromUrl();
  } catch (error) {
    renderState($('#page-state'), 'error', { text: error.message, onRetry: load });
    return;
  }
  if (!labs.length) {
    renderState($('#page-state'), 'empty', { title: 'Chưa có bài thí nghiệm nào', text: 'Giảng viên mở bài nào thì bài đó hiện ở đây.' });
    return;
  }
  $('#page-state').innerHTML = '';
  $('#labs').hidden = false;
  renderTabs();
  labs.filter((lab) => progress.some((row) => row.refId === lab.id)).forEach(showSavedMark);
  openLab(first);
}

if (user) load(); // chưa đăng nhập thì js/main.js đang chuyển sang trang đăng nhập
