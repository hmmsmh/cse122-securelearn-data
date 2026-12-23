// Chạy trước khi trang vẽ, để không bị nháy từ nền tối sang nền sáng.
// Đây là script thường (không phải module) nên trình duyệt chạy ngay tại chỗ.
(function () {
  const saved = localStorage.getItem('securelearn.theme'); // 'dark' | 'light' | 'system' | null
  const systemLight = matchMedia('(prefers-color-scheme: light)').matches;
  const theme = saved === 'system' ? (systemLight ? 'light' : 'dark') : saved || 'dark';
  document.documentElement.dataset.theme = theme;
})();
