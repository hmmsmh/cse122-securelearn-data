/* Kiểm tra nhanh trước khi mở PR: npm run check
   Bắt ba lỗi hay gặp nhất: đường dẫn sai (kể cả sai chữ hoa/thường, chạy được trên Windows nhưng hỏng trên GitHub Pages),
   trang thiếu khung chung, và db.json hỏng. */
import { readdirSync, readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { missingParts, tasks } from './github.mjs';

const files = new Set(
  readdirSync('.', { recursive: true, withFileTypes: true })
    .filter((item) => item.isFile())
    .map((item) => posix.join(item.parentPath.replaceAll('\\', '/'), item.name))
    .filter((path) => !/^(node_modules|\.git)\//.test(path)),
);
const problems = [];
const pages = [...files].filter((path) => /^(pages\/.+|[^/]+)\.html$/.test(path));

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|#)/.test(link)) continue;
    const target = posix.join(posix.dirname(page), link.split(/[?#]/)[0]);
    if (!files.has(target)) problems.push(`${page}: không có tệp ${link}`);
  }
  const mustHave = { 'data-role="': 'thuộc tính data-role trên body', 'id="main"': '<main id="main">', '<header class="topbar': '<header class="topbar">', 'js/main.js': 'js/main.js', 'js/theme.js': 'js/theme.js' };
  for (const [text, name] of Object.entries(mustHave)) {
    if (!html.includes(text)) problems.push(`${page}: thiếu ${name}`);
  }
}

const db = JSON.parse(readFileSync('db.json', 'utf8'));
for (const [entity, rows] of Object.entries(db)) {
  const ids = rows.map((row) => row.id);
  if (new Set(ids).size !== ids.length) problems.push(`db.json: ${entity} có id trùng nhau`);
}

// PR trên GitHub từ nhánh của một TASK phải có đủ màn, bài thử riêng, khai báo AI. Trên máy thì npm run submit hỏi việc này.
const task = tasks.find((row) => row.branch === process.env.GITHUB_HEAD_REF);
if (task) problems.push(...missingParts(task).map((part) => `${task.id} còn thiếu ${part}`));

if (problems.length) {
  console.error(`${problems.length} lỗi:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Ổn: ${pages.length} trang, ${Object.keys(db).length} thực thể trong db.json.`);
