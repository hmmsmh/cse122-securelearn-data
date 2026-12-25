/* Hỏi GitHub qua lệnh gh đã đăng nhập sẵn trên máy (hoặc biến GH_TOKEN trong GitHub Actions), và xem 13 việc đang tới đâu.
   Chạy tay để in bảng tiến độ của nhóm: npm run progress */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { setTimeout as wait } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

export const REPO = 'hmmsmh/cse122-securelearn-data';
export const { people, tasks, screens } = JSON.parse(readFileSync('scripts/tasks.json', 'utf8'));

/** Gọi API của GitHub. path tính từ repo này, ví dụ github('pulls?state=open') hay github('pulls', 'POST', { title, head }). Để trống là chính repo. */
export function github(path, method = 'GET', body) {
  const input = body ? ['--input', '-'] : [];
  const answer = execFileSync('gh', ['api', '-X', method, `repos/${REPO}${path && `/${path}`}`, ...input], {
    encoding: 'utf8', maxBuffer: 50e6, input: body && JSON.stringify(body), stdio: ['pipe', 'pipe', 'pipe'],
  });
  return answer ? JSON.parse(answer) : null;
}

/** Chờ các mục kiểm tra của một commit chạy xong, tối đa 25 phút. Trả về mỗi tên một mục { name, status, conclusion, id, html_url }. */
export async function waitForChecks(sha, names, meanwhile = () => {}) {
  let checks = [];
  for (let i = 0; i < 150; i += 1) {
    await wait(10_000);
    const runs = github(`commits/${sha}/check-runs?per_page=100`).check_runs;
    checks = names.map((name) => {
      const same = runs.filter((run) => run.name === name); // một commit có thể được kiểm tra hai lần: lúc push và lúc mở PR
      return same.find((run) => run.status !== 'completed') ?? same.find((run) => run.conclusion !== 'success') ?? same[0] ?? { name };
    });
    if (checks.every((run) => run.status === 'completed')) break;
    meanwhile(checks);
  }
  return checks;
}

/** Mỗi việc đang ở đâu: chưa mở, đang làm (đã có nhánh), chờ merge (PR đang mở), xong (đã merge vào dev). */
export function progress() {
  const pulls = github('pulls?state=all&base=dev&per_page=100');
  const branches = new Set(github('branches?per_page=100').map((branch) => branch.name));
  return tasks.map((task) => {
    const own = pulls.filter((pull) => pull.head.ref === task.branch);
    const open = own.find((pull) => pull.state === 'open');
    const merged = own.find((pull) => pull.merged_at);
    const pull = open ?? merged;
    return {
      ...task,
      status: open ? 'chờ merge' : merged ? 'xong' : branches.has(task.branch) ? 'đang làm' : 'chưa mở',
      pull: pull && { number: pull.number, url: pull.html_url, author: pull.user.login },
      reviewed: Boolean(pull) && github(`pulls/${pull.number}/reviews`).some((review) => review.user.login !== pull.user.login),
    };
  });
}

/** Dòng của một việc trong bảng khai báo AI: [mã, công cụ, prompt chính, AI sinh, tự sửa, lỗi, kiểm chứng, học được] */
export const declaration = (id) => {
  const row = readFileSync('docs/ai-usage-report.md', 'utf8').split('\n').find((line) => line.startsWith(`| ${id} |`));
  return (row ?? '').split('|').slice(1, 9).map((cell) => cell.trim());
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const all = progress();
  const statusOf = Object.fromEntries(all.map((task) => [task.id, task.status]));
  const day = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7);
  for (const { short } of people) {
    console.log(`\n${short}`);
    for (const task of all.filter((row) => row.owner === short).sort((a, b) => a.due.localeCompare(b.due))) {
      const [, , , , edited, , , learned] = declaration(task.id);
      const late = task.status !== 'xong' && Date.now() > Date.parse(task.due);
      const waiting = task.status === 'xong' ? [] : task.after.filter((id) => statusOf[id] !== 'xong');
      const notes = [
        late && 'TRỄ HẠN',
        waiting.length && `phải chờ ${waiting.join(', ')}`,
        task.pull && task.pull.url,
        task.pull && !task.reviewed && `${task.reviewer} chưa nhận xét PR`,
        task.status === 'xong' && !(edited && learned) && 'còn hai cột tự khai',
      ].filter(Boolean);
      console.log(`  ${task.id}  ${task.status.padEnd(9)}  hạn ${day(task.due)}  ${task.name}${notes.map((note) => ` · ${note}`).join('')}`);
    }
  }
}
