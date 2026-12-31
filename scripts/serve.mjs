/* Máy chủ tĩnh cho `npm test`, làm giống GitHub Pages: trang nằm dưới một thư mục con,
   địa chỉ sai thì trả 404.html kèm mã 404. Dữ liệu vì vậy lấy từ LocalStorage, giống trang demo.
   Chạy tay: node scripts/serve.mjs 4173 */
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';

const ROOT = resolve('.');
const BASE = '/cse122-securelearn-data/';
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2',
};

const server = createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  const file = resolve(ROOT, path.slice(BASE.length) || 'index.html');
  try {
    if (!path.startsWith(BASE) || !file.startsWith(ROOT + sep)) throw new Error('ngoài thư mục dự án');
    const body = await readFile(file);
    response.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' }).end(body);
  } catch {
    response.writeHead(404, { 'Content-Type': TYPES['.html'] }).end(await readFile(resolve(ROOT, '404.html')));
  }
});
server.listen(Number(process.argv[2] ?? 4173), () => console.log(`http://localhost:${server.address().port}${BASE}`));
