/* Đưa dev lên main để trang demo có bản mới nhất: npm run release
   Kèm bản phát hành có thẻ phiên bản: npm run release -- v1.0   (ghi chú viết sẵn trong RELEASE.md) */
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { setTimeout as wait } from 'node:timers/promises';
import { github, REPO, waitForChecks } from './github.mjs';

const version = process.argv[2];
const stop = (text) => {
  console.error(`\n✗ Dừng: ${text}`);
  process.exit(1);
};
if (version && !/^v\d+\.\d+/.test(version)) stop('phiên bản viết dạng v1.0');
if (version && !existsSync('RELEASE.md')) stop('viết RELEASE.md trước: có gì, chạy thế nào, phần nào là mô phỏng.');

const title = version ? `Phát hành ${version}` : 'Cập nhật trang demo';
const { ahead_by: ahead, commits } = github('compare/main...dev');
if (ahead) {
  const merged = commits.filter((item) => item.parents.length > 1 && item.commit.message.startsWith('Merge pull request')).map((item) => `- ${item.commit.message.split('\n').filter(Boolean).slice(1).join(' ') || item.sha.slice(0, 7)}`);
  const body = `Đưa bản mới nhất của \`dev\` lên \`main\`, trang demo cập nhật theo.\n\n${merged.join('\n')}\n\n**Không xóa nhánh \`dev\` sau khi merge.**`;
  const [open] = github(`pulls?state=open&base=main&head=${REPO.split('/')[0]}:dev`);
  // Lần trước dừng vì chưa xanh thì PR vẫn còn mở: dùng tiếp, viết lại phần mô tả cho đủ những gì mới vào dev
  const pull = open ? github(`pulls/${open.number}`, 'PATCH', { title, body }) : github('pulls', 'POST', { title, head: 'dev', base: 'main', body });
  console.log(`${pull.html_url}\nChờ các kiểm tra, khoảng 5 đến 10 phút`);
  const sha = pull.head.sha;
  const bad = (await waitForChecks(sha, ['kiem-tra', 'Chrome trên Linux', 'Edge trên Windows', 'Firefox trên Linux', 'Nhân Safari trên macOS', 'Điện thoại giả lập'])).filter((item) => item.conclusion !== 'success');
  if (bad.length) stop(`chưa xanh:\n${bad.map((item) => `${item.name}: ${item.conclusion ?? 'chưa có kết quả'} ${item.html_url ?? ''}`).join('\n')}`);
  try {
    github(`pulls/${pull.number}/merge`, 'PUT', { merge_method: 'merge', sha });
  } catch (error) {
    stop(`GitHub chưa cho merge: ${error.stdout || error.message}\nThường là dev vừa có thay đổi mới, chạy lại đúng lệnh này.`);
  }
  console.log('Đã merge vào main.');
} else console.log('main đã có mọi thứ của dev.');

const { sha: main } = github('commits/main');
if (version) {
  const release = github('releases', 'POST', { tag_name: version, target_commitish: main, name: `SecureLearn ${version}`, body: readFileSync('RELEASE.md', 'utf8') });
  rmSync('RELEASE.md');
  console.log(release.html_url);
}
for (let i = 0; i < 40; i += 1) {
  const { workflow_runs: runs } = github(`actions/runs?head_sha=${main}&per_page=30`);
  const pages = runs.find((run) => run.name === 'pages build and deployment');
  if (pages?.conclusion === 'success') {
    console.log('✓ Trang demo đã có bản mới: https://hmmsmh.github.io/cse122-securelearn-data/');
    process.exit(0);
  }
  if (pages?.conclusion) stop(`dựng trang demo báo ${pages.conclusion}: ${pages.html_url}`);
  await wait(10_000);
}
console.log('Trang demo chưa cập nhật xong, xem mục Actions trên GitHub.');
