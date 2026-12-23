/* ==========================================================================
   SecureLearn · Đánh giá độ mạnh mật khẩu theo quy tắc (không gọi AI, không gửi đi đâu)
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-17).

   BẢN TẠM: mới kiểm tra độ dài. TASK-17 viết đủ các tiêu chí.
   Giữ nguyên tên hàm, tham số và kết quả trả về, vì TASK-17, TASK-28, TASK-29 và TASK-30 đều gọi tới.

   scorePassword(password, policy, commonList) → { score, label, checks, tips }
     policy      một bản ghi passwordPolicies trong db.json (minLength, requireUpper, requireDigit, requireSpecial, blockCommon)
     commonList  mảng đọc từ assets/data/common-passwords.json
     score       0 đến 4
     label       'Rất yếu' | 'Yếu' | 'Tạm được' | 'Mạnh' | 'Rất mạnh'
     checks      [{ id, label, ok }]   từng tiêu chí của chính sách, đạt hay chưa
     tips        ['...']               việc nên làm tiếp để mật khẩu mạnh hơn
   ========================================================================== */
const LABELS = ['Rất yếu', 'Yếu', 'Tạm được', 'Mạnh', 'Rất mạnh'];

export function scorePassword(password, policy, commonList = []) {
  const checks = [{ id: 'length', label: `Ít nhất ${policy.minLength} ký tự`, ok: password.length >= policy.minLength }];
  const score = checks.every((check) => check.ok) ? 2 : 0;
  return { score, label: LABELS[score], checks, tips: score ? [] : ['Ghép vài từ không liên quan thành một câu dài.'] };
}
