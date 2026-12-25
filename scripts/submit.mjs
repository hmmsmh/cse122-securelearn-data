/* Nộp một việc: npm run submit
   Kiểm tra, tự thử, chụp ảnh, đẩy nhánh, mở PR vào dev, chờ mục "Kiểm tra" trên GitHub xanh rồi merge.
   Trước khi chạy: commit hết, viết PR.md: mỗi dòng một thay đổi và vì sao. Dòng đầu "# …" là tên PR,
   chỉ cần khi nhánh không phải của một TASK. Phần dưới dòng --- đặt ở cuối PR.
   Bị dừng ở đâu thì sửa theo lời nhắc rồi chạy lại, PR đã mở thì dùng tiếp.
     npm run submit -- --open-only    mở PR rồi dừng, để người khác xem trước khi merge */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { declaration, github, people, REPO, screens, tasks, waitForChecks } from './github.mjs';

const TYPES = /^(feat|fix|style|refactor|docs)(\([^)]+\))?: \S/;
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const lines = (text) => text.split('\n').filter(Boolean);
const step = (text) => console.log(`\n▸ ${text}`);
const stop = (text) => {
  console.error(`\n✗ Dừng: ${text}`);
  process.exit(1);
};
const run = (command) => {
  if (spawnSync(command, { shell: true, stdio: 'inherit' }).status !== 0) stop(`"${command}" báo lỗi ở trên. Sửa, commit, rồi chạy lại npm run submit.`);
};
const attempt = (work, otherwise) => {
  try {
    work();
  } catch (error) {
    console.log(`${otherwise}: ${(error.stderr || error.message).toString().trim().split('\n')[0]}`);
  }
};
/** Ghi rõ nhánh cần lấy: thư mục chỉ tải về một nhánh thì "git fetch origin" không cập nhật dev. */
const fetchDev = () => git('fetch', 'origin', '+refs/heads/dev:refs/remotes/origin/dev');
const pageFiles = (screen) => [screen.path, `css/pages/${screen.slug}.css`, `js/pages/${screen.slug}.js`];

/* ---------- 1. Nhánh sạch, đã có bản mới nhất của dev ---------- */
const branch = git('branch', '--show-current');
if (['', 'dev', 'main'].includes(branch)) stop('phải đứng ở nhánh của việc. Tạo nhánh: git switch -c <tên nhánh> origin/dev');
const dirty = git('status', '--porcelain');
if (dirty) stop(`còn tệp chưa commit:\n${dirty}`);
const task = tasks.find((row) => row.branch === branch);
let access;
try {
  access = github('').permissions.push;
} catch (error) {
  console.error((error.stderr || error.message).toString().trim());
}
if (!access) stop('lệnh gh trên máy này chưa đăng nhập bằng tài khoản có quyền ghi vào repo. Làm mục "Cài máy" trong docs/prompts/README.md.');

step('Lấy bản mới nhất của dev');
fetchDev();
if (git('rev-list', '--count', 'HEAD..origin/dev') !== '0') {
  try {
    git('merge', '--no-edit', 'origin/dev');
  } catch {
    const files = git('diff', '--name-only', '--diff-filter=U');
    git('merge', '--abort');
    stop(`nhánh này và dev cùng sửa một chỗ ở:\n${files}\nChạy git merge origin/dev, giữ phần của cả hai bên, npm test, commit rồi chạy lại.`);
  }
  if (git('diff', '--name-only', 'ORIG_HEAD', 'HEAD', '--', 'package-lock.json')) run('npm ci');
}
const commits = lines(git('log', '--no-merges', '--reverse', '--format=%s', 'origin/dev..HEAD'));
if (!commits.length) stop('nhánh chưa có commit nào khác dev.');
const badNames = lines(git('log', '--no-merges', '--format=%s', 'HEAD', '--not', '--remotes=origin')).filter((name) => !TYPES.test(name));
if (badNames.length) stop(`câu commit phải mở đầu bằng feat: fix: style: refactor: docs:\n${badNames.join('\n')}`);
const changed = lines(git('diff', '--name-only', 'origin/dev...HEAD'));

/* ---------- 2. Đủ phần của việc ---------- */
if (task) {
  const own = screens.filter((screen) => task.screens.includes(screen.no));
  const stubs = own.filter((screen) => readFileSync(screen.path, 'utf8').includes('class="todo"'));
  if (stubs.length) stop(`${task.id} còn màn chưa dựng: ${stubs.map((s) => `${s.no} ${s.name}`).join(', ')}`);
  const untested = own.filter((screen) => !existsSync(`tests/${screen.slug}.spec.mjs`));
  if (untested.length) stop(`chưa có bài thử riêng: ${untested.map((s) => `tests/${s.slug}.spec.mjs`).join(', ')}. Cách viết: đầu tệp tests/helpers.mjs`);
  const cells = declaration(task.id);
  if ([1, 2, 3, 5, 6].some((i) => !cells[i])) stop(`dòng ${task.id} trong docs/ai-usage-report.md còn trống: công cụ, prompt chính, phần AI sinh, lỗi gặp phải, cách kiểm chứng.`);
}

let [pull] = github(`pulls?state=open&base=dev&head=${REPO.split('/')[0]}:${encodeURIComponent(branch)}`);
const draft = existsSync('PR.md') ? readFileSync('PR.md', 'utf8') : '';
if (!pull && !draft) stop('viết PR.md trước: mỗi dòng một thay đổi và vì sao làm như vậy.');

/* ---------- 3. Kiểm tra và tự thử trên máy này ---------- */
step('npm run check');
run('npm run check');
step('npm test');
run('npm test');
const { stats } = JSON.parse(readFileSync('test-results/results.json', 'utf8'));

const lastCommit = (...files) => Number(git('log', '-1', '--format=%ct', '--', ...files) || 0);
const shot = (screen, tail = '') => `docs/screens/${screen.no}-${screen.slug}${tail}.jpg`;
const drawn = screens.filter((screen) => pageFiles(screen).some((file) => changed.includes(file)));
const stale = drawn.filter((screen) => lastCommit(shot(screen)) < lastCommit(...pageFiles(screen)));
if (stale.length) {
  step(`Chụp ảnh màn ${stale.map((s) => s.no).join(', ')}`);
  const names = stale.map((s) => `${s.no} ${s.slug}$`).join('|');
  if (spawnSync(process.execPath, ['node_modules/@playwright/test/cli.js', 'test', '--project=shots', '-g', names], { stdio: 'inherit' }).status !== 0) stop('chụp ảnh không được, xem lỗi ở trên.');
  git('add', 'docs/screens');
  if (git('status', '--porcelain')) git('commit', '-m', `docs: ảnh chụp màn ${stale.map((s) => s.no).join(', ')}`);
}

/* ---------- 4. Đẩy lên và mở PR ---------- */
step('Đẩy nhánh lên GitHub');
git('push', '-u', 'origin', 'HEAD');
const sha = git('rev-parse', 'HEAD');

const image = (path, width, alt) => `<img src="https://raw.githubusercontent.com/${REPO}/${sha}/${path}" width="${width}" alt="${alt}">`;
const ownerOf = (file) => people.find((person) => person.owns.some((own) => file === own || file.startsWith(`${own}/`)))?.short;
const heading = /^\s*# (.+)/;
const title = task?.title ?? draft.match(heading)?.[1].trim() ?? commits[0];
function describe() {
  const [note, footer = ''] = draft.replace(heading, '').split(/^---$/m);
  const me = task?.owner;
  const others = changed.filter((file) => me && ownerOf(file) && ownerOf(file) !== me);
  const shown = screens.filter((screen) => drawn.includes(screen) && existsSync(shot(screen)));
  return `## Việc

${task ? `- Mã: ${task.id} · [đặc tả](https://github.com/${REPO}/blob/dev/${task.spec})
- Màn hình: ${task.screens.map((no) => `${no} ${screens.find((s) => s.no === no).name}`).join(', ') || 'không có'}
- Giải quyết: ${task.solves}
- Thẻ Trello: ${task.card}` : `- Nhánh \`${branch}\``}

## Thay đổi và vì sao

${note.trim()}
${others.length ? `\nSửa thêm tệp của người khác: ${others.map((file) => `\`${file}\` (${ownerOf(file)})`).join(', ')}\n` : ''}
## Ảnh

${shown.length ? `| Màn | Máy tính | Điện thoại |\n| --- | --- | --- |\n${shown.map((s) => `| ${s.no} ${s.name} | ${image(shot(s), 560, `Màn ${s.no} trên máy tính`)} | ${image(shot(s, '-mobile'), 180, `Màn ${s.no} trên điện thoại`)} |`).join('\n')}` : 'không có'}

## Đã kiểm tra

- [x] \`npm run check\`
- [x] \`npm test\`: ${stats.expected} bài đạt${stats.skipped ? `, ${stats.skipped} bài bỏ qua vì trang chưa dựng` : ''}
${task ? `- [x] Khai báo dùng AI: dòng ${task.id} trong \`docs/ai-usage-report.md\`` : ''}

## Người duyệt

${task ? `${task.reviewer}. ` : ''}PR do agent mở bằng \`npm run submit\` và tự merge khi mục “Kiểm tra” xanh. Nhận xét sau khi merge vẫn được.
${footer.trim() ? `\n${footer.trim()}\n` : ''}`;
}
if (!pull) pull = github('pulls', 'POST', { title, head: branch, base: 'dev', body: describe() });
else if (draft) github(`pulls/${pull.number}`, 'PATCH', { title, body: describe() });
console.log(pull.html_url);
const reviewer = people.find((person) => person.short === task?.reviewer)?.github;
if (reviewer && reviewer !== pull.user.login) attempt(() => github(`pulls/${pull.number}/requested_reviewers`, 'POST', { reviewers: [reviewer] }), `Chưa mời được ${task.reviewer} duyệt`);

/* ---------- 5. Chờ "Kiểm tra" rồi merge ---------- */
step('Chờ mục "Kiểm tra" trên GitHub');
const [check] = await waitForChecks(sha, ['kiem-tra'], ([run]) => {
  if (!run.status && github(`pulls/${pull.number}`).mergeable === false) stop('dev vừa có thay đổi đụng với nhánh này, chạy lại npm run submit.');
});
if (check.status !== 'completed') stop(`chờ lâu mà chưa có kết quả, xem ${pull.html_url}/checks rồi chạy lại.`);
if (check.conclusion !== 'success') stop(`"Kiểm tra" báo ${check.conclusion}: ${check.html_url}\nXem lỗi: gh run view --job ${check.id} --log-failed`);
console.log('Xanh.');
if (process.argv.includes('--open-only')) process.exit(0);

step('Merge vào dev');
try {
  github(`pulls/${pull.number}/merge`, 'PUT', { merge_method: 'merge', sha });
} catch (error) {
  stop(`GitHub chưa cho merge: ${error.stdout || error.message}\nThường là dev vừa có thay đổi mới, chạy lại npm run submit.`);
}
rmSync('PR.md', { force: true });
attempt(() => github(`git/refs/heads/${branch}`, 'DELETE'), 'Chưa xóa được nhánh trên GitHub');
attempt(() => {
  fetchDev();
  if (git('branch', '--list', 'dev')) {
    git('switch', 'dev');
    git('merge', '--ff-only', 'origin/dev');
  } else git('switch', '-c', 'dev', 'origin/dev');
  git('branch', '-D', branch);
}, 'Chưa về được nhánh dev');
console.log(`\n✓ Đã vào dev: ${pull.html_url}`);
if (task) console.log(`Nhắc sinh viên: gõ “Hỏi tôi ${task.id}” để kiểm tra mình đã hiểu, rồi điền nốt hai cột tự khai.`);
