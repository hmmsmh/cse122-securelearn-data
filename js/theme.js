// Chạy trước khi trang vẽ, để không bị nháy từ nền tối sang nền sáng.
// Đây là script thường (không phải module) nên trình duyệt chạy ngay tại chỗ.

(function () {
  const read = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  const saved = read('securelearn.theme'); // 'dark' | 'light' | 'system' | null
  const systemLight = matchMedia('(prefers-color-scheme: light)').matches;
  const theme = saved === 'system' ? (systemLight ? 'light' : 'dark') : saved === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;

  // Giảm chuyển động: bật thì nền trang chủ đứng yên và mô phỏng tắt gói tin chạy.
  // Đặt trước khi vẽ để hai nơi đó đọc được ngay từ khung hình đầu tiên.
  if (read('securelearn.motion') === 'reduce') {
    document.documentElement.dataset.motion = 'reduce';
  }

  // Cỡ chữ: 'large' thì nâng cỡ chữ gốc trên thẻ html, mọi chữ tính theo rem sẽ to lên cùng lúc.
  // 'normal' hoặc chưa chọn thì bỏ style để trang dùng cỡ mặc định. Đặt trước khi vẽ nên không bị nháy.
  if (read('securelearn.fontsize') === 'large') {
    document.documentElement.style.fontSize = '112.5%'; // 18px thay cho 16px mặc định
  }
})();
