// Chạy trước khi trang vẽ, để không bị nháy từ nền tối sang nền sáng.
// Đây là script thường (không phải module) nên trình duyệt chạy ngay tại chỗ.

(function () {
  const saved = localStorage.getItem('securelearn.theme'); // 'dark' | 'light' | 'system' | null
  const systemLight = matchMedia('(prefers-color-scheme: light)').matches;
  const theme = saved === 'system' ? (systemLight ? 'light' : 'dark') : saved || 'dark';
  document.documentElement.dataset.theme = theme;

  // Giảm chuyển động: bật thì mọi trang tắt hiệu ứng chạy của mô phỏng.
  // Đặt trước khi vẽ để mô phỏng đọc được ngay từ khung hình đầu tiên.
  if (localStorage.getItem('securelearn.motion') === 'reduce') {
    document.documentElement.dataset.motion = 'reduce';
  }

  // Cỡ chữ: 'large' thì nâng cỡ chữ gốc trên thẻ html, mọi chữ tính theo rem sẽ to lên cùng lúc.
  // 'normal' hoặc chưa chọn thì bỏ style để trang dùng cỡ mặc định. Đặt trước khi vẽ nên không bị nháy.
  if (localStorage.getItem('securelearn.fontsize') === 'large') {
    document.documentElement.style.fontSize = '112.5%'; // 18px thay cho 16px mặc định
  }
})();
