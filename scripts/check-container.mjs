// Chạy ở thư mục gốc sau khi mở cổng 8080 của container trên máy cục bộ.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { setTimeout as wait } from 'node:timers/promises';

const base = 'http://127.0.0.1:8080/';
async function get(path, status) {
  const response = await fetch(base + path, { redirect: 'manual', signal: AbortSignal.timeout(5000) });
  assert.equal(response.status, status, `${path || '/'}: HTTP ${response.status}, cần ${status}`);
  return response;
}

// Docker có thể mở cổng trước khi Nginx sẵn sàng.
for (let attempt = 1; ; attempt++) {
  try {
    await get('', 200);
    break;
  } catch (error) {
    const starting = ['ECONNREFUSED', 'ECONNRESET', 'UND_ERR_SOCKET'].includes(error.cause?.code);
    if (attempt === 10 || !starting) throw error;
    await wait(500);
  }
}

for (const file of ['index.html', 'login.html', 'pages/student/student-dashboard.html',
  'js/api.js', 'css/style.css', 'assets/icons/logo.svg', 'assets/data/auth-matrix.json', 'db.json']) {
  const response = await get(file === 'index.html' ? '' : file, 200);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.ok(bytes.equals(await readFile(file)), `Nội dung khác bản đóng gói: ${file}`);
  if (file.endsWith('.js')) assert.match(response.headers.get('content-type'), /javascript/);
}

for (const path of ['db.local.json', 'package.json', 'docs/ai-usage-report.md', '.git/HEAD', 'pages/missing/page.html']) {
  const html = await (await get(path, 404)).text();
  assert.ok(html.includes('<base href="/">') && html.includes('js/pages/404.js'), `Sai trang 404: ${path}`);
}
console.log('Container phục vụ đúng bản demo và trả 404 cho đường dẫn ngoài bản demo.');
