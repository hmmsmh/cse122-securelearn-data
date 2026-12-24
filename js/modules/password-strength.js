/* ==========================================================================
   SecureLearn · Đánh giá độ mạnh mật khẩu theo quy tắc (không gọi AI, không gửi đi đâu)
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-10).
   Bốn màn 07, 18, 19 và 20 đều gọi tới, nên giữ nguyên tên hàm, tham số và kết quả trả về.

   scorePassword(password, policy, commonList) → { score, label, checks, tips }
     policy      một bản ghi passwordPolicies trong db.json (minLength, requireUpper, requireDigit, requireSpecial, blockCommon)
     commonList  mảng đọc từ assets/data/common-passwords.json
     score       0 đến 4
     label       'Rất yếu' | 'Yếu' | 'Tạm được' | 'Mạnh' | 'Rất mạnh'
     checks      [{ id, label, ok }]   từng tiêu chí của chính sách, đạt hay chưa
     tips        ['...']               việc nên làm tiếp để mật khẩu mạnh hơn, việc cần nhất đứng đầu

   renderStrength(container, result)
     Vẽ kết quả của scorePassword: thước 4 nấc (.meter data-score), nhãn, gợi ý, danh sách tiêu chí.
     Trang nào muốn đặt thước và danh sách ở hai chỗ thì gọi riêng meterHtml(result) và checksHtml(result.checks).
   ========================================================================== */
import { escapeHtml, icon } from './ui.js';

const LABELS = ['Rất yếu', 'Yếu', 'Tạm được', 'Mạnh', 'Rất mạnh'];

/* \p{Ll} là chữ thường, \p{Lu} là chữ hoa, tính cả chữ có dấu. Không phải chữ, không phải số thì là ký tự đặc biệt. */
const KINDS = { lower: /\p{Ll}/u, upper: /\p{Lu}/u, digit: /\d/, special: /[^\p{L}\p{M}\d]/u };

/** Từ 8, 12, 16 ký tự được 1, 2, 3 điểm. Có từ ba loại ký tự thì cộng thêm 1. */
function countPoints(password) {
  const lengthPoints = [8, 12, 16].filter((min) => password.length >= min).length;
  if (lengthPoints === 0) return 0; // dưới 8 ký tự thì có đủ loại vẫn dò ra nhanh
  const kinds = Object.values(KINDS).filter((pattern) => pattern.test(password)).length;
  return lengthPoints + (kinds >= 3 ? 1 : 0);
}

/** Chỉ giữ những tiêu chí mà chính sách đang bật. */
function buildChecks(password, policy, isCommon) {
  return [
    { id: 'length', needed: true, label: `Ít nhất ${policy.minLength} ký tự`, ok: password.length >= policy.minLength },
    { id: 'upper', needed: policy.requireUpper, label: 'Có chữ hoa', ok: KINDS.upper.test(password) },
    { id: 'digit', needed: policy.requireDigit, label: 'Có chữ số', ok: KINDS.digit.test(password) },
    { id: 'special', needed: policy.requireSpecial, label: 'Có ký tự đặc biệt', ok: KINDS.special.test(password) },
    { id: 'common', needed: policy.blockCommon, label: 'Không nằm trong danh sách phổ biến', ok: password !== '' && !isCommon },
  ].filter((check) => check.needed);
}

function buildTips(password, policy, checks, isCommon) {
  if (!password) return ['Ghép vài từ không liên quan thành một câu dài.'];
  const isMissing = (id) => checks.some((check) => check.id === id && !check.ok);
  const tips = [];
  if (isCommon) tips.push('Đổi hẳn sang câu khác, vì kẻ dò thử danh sách phổ biến trước tiên.');
  if (isMissing('length')) tips.push(`Thêm ${policy.minLength - password.length} ký tự nữa.`);
  if (isMissing('upper')) tips.push('Thêm một chữ hoa.');
  if (isMissing('digit')) tips.push('Thêm một chữ số.');
  if (isMissing('special')) tips.push('Thêm một ký tự đặc biệt, ví dụ dấu gạch ngang.');
  if (!tips.length && password.length < 16) tips.push('Dài từ 16 ký tự thì còn mạnh hơn.');
  return tips;
}

export function scorePassword(password, policy, commonList = []) {
  const isCommon = commonList.includes(password.toLowerCase()); // danh sách viết toàn chữ thường
  const score = isCommon ? 0 : countPoints(password);
  const checks = buildChecks(password, policy, isCommon);
  return { score, label: LABELS[score], checks, tips: buildTips(password, policy, checks, isCommon) };
}

/** Thước bốn nấc, nhãn và gợi ý cần làm trước. */
export function meterHtml({ score, label, checks, tips }) {
  const passed = checks.filter((check) => check.ok).length;
  return `
    <div class="meter" data-score="${score}" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
    <p><strong>${label}</strong> <span class="small muted">đạt ${passed}/${checks.length} tiêu chí</span></p>
    ${tips.length ? `<p class="hint">Gợi ý: ${escapeHtml(tips[0])}</p>` : ''}`;
}

/** Danh sách tiêu chí. Màu viết thẳng bằng biến vì bốn trang dùng chung mảnh này mà mỗi trang có một tệp CSS riêng. */
export function checksHtml(checks) {
  const rows = checks.map(({ label, ok }) => `
    <li class="cluster small" style="gap: var(--s2); color: var(${ok ? '--defense' : '--muted'})">
      ${icon(ok ? 'circle-check' : 'x')}<span>${escapeHtml(label)}<span class="visually-hidden">: ${ok ? 'đạt' : 'chưa đạt'}</span></span>
    </li>`);
  return `<ul class="stack" style="gap: var(--s2)">${rows.join('')}</ul>`;
}

export function renderStrength(container, result) {
  container.innerHTML = `<div class="stack" style="gap: var(--s2)">${meterHtml(result)}${checksHtml(result.checks)}</div>`;
}
