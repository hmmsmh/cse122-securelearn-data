/* ==========================================================================
   SecureLearn · Kiểm tra hợp lệ biểu mẫu
   Người phụ trách: SV2 – Vũ Gia Huy.

   Cách dùng:
     const { ok, values } = checkForm(form, {
       email:  [required('Nhập email.'), isEmail()],
       reason: [required('Nhập lý do.'), minLength(20)],
     });
     if (!ok) return;

   HTML đi kèm cho mỗi ô (id của ô lỗi = name + "-error"):
     <div class="field">
       <label class="required" for="email">Email</label>
       <input class="input" id="email" name="email" aria-describedby="email-error">
       <p class="field-error" id="email-error"></p>
     </div>
   ========================================================================== */

/* Mỗi luật là một hàm nhận (giá trị, mọi giá trị) và trả về câu báo lỗi, hoặc '' nếu hợp lệ. */
export const required = (message = 'Không được để trống.') => (value) => (String(value ?? '').trim() ? '' : message);
export const minLength = (min) => (value) => (value.trim().length >= min ? '' : `Cần ít nhất ${min} ký tự, hiện có ${value.trim().length}.`);
export const maxLength = (max) => (value) => (value.trim().length <= max ? '' : `Tối đa ${max} ký tự, hiện có ${value.trim().length}.`);
export const isEmail = () => (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Email cần có dạng ten@truong.vn.');
export const inRange = (min, max) => (value) => {
  const text = value.trim().replace(',', '.'); // nhận cả 6,5 lẫn 6.5
  const isValid = text !== '' && Number(text) >= min && Number(text) <= max; // Number('') là 0, nên phải chặn ô trống
  return isValid ? '' : `Nhập số từ ${min} đến ${max}.`;
};
export const sameAs = (otherName, message) => (value, all) => (value === all[otherName] ? '' : message);

/** Hiện hoặc xóa lỗi của một ô. */
export function setFieldError(form, name, message) {
  const field = form.elements[name];
  const inputs = field instanceof RadioNodeList ? [...field] : [field];
  inputs.forEach((input) => input?.toggleAttribute('aria-invalid', false));
  if (message) inputs.forEach((input) => input?.setAttribute('aria-invalid', 'true'));
  const box = form.querySelector(`#${name}-error`);
  if (box) box.textContent = message;
}

/** Kiểm tra cả biểu mẫu, hiện lỗi cạnh từng ô và đưa con trỏ tới ô sai đầu tiên. */
export function checkForm(form, rules) {
  const values = Object.fromEntries(new FormData(form));
  let firstInvalid = null;
  for (const [name, checks] of Object.entries(rules)) {
    const message = checks.map((check) => check(values[name] ?? '', values)).find(Boolean) ?? '';
    setFieldError(form, name, message);
    if (message && !firstInvalid) firstInvalid = name;
  }
  if (firstInvalid) {
    const field = form.elements[firstInvalid];
    (field instanceof RadioNodeList ? field[0] : field)?.focus();
  }
  return { ok: !firstInvalid, values };
}
