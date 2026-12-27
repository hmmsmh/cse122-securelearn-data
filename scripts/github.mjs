/* Hỏi GitHub qua lệnh gh đã đăng nhập sẵn trên máy (hoặc biến GH_TOKEN trong GitHub Actions), và xem 13 việc đang tới đâu.
   Chạy tay để in bảng tiến độ của nhóm: npm run progress */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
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
    const reviewer = people.find((person) => person.short === task.reviewer).github; // chỉ tính đúng người này, không tính bot
    return {
      ...task,
      status: open ? 'chờ merge' : merged ? 'xong' : branches.has(task.branch) ? 'đang làm' : 'chưa mở',
      pull: pull && { number: pull.number, url: pull.html_url, author: pull.user.login, sha: pull.head.sha },
      reviewed: Boolean(pull) && github(`pulls/${pull.number}/reviews`).some((review) => review.user?.login === reviewer),
    };
  });
}

/* Hai cách đọc một tệp, không có thì trả về chuỗi rỗng: bản trong thư mục đang đứng, và bản mới nhất trên dev */
const readHere = (path) => (existsSync(path) ? readFileSync(path, 'utf8') : '');
const readDev = (path) => {
  try {
    return execFileSync('git', ['show', `origin/dev:${path}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return '';
  }
};

/** Dòng của một việc trong bảng khai báo AI: [mã, công cụ, prompt chính, AI sinh, tự sửa, lỗi, kiểm chứng, học được] */
function declaration(id, read) {
  const row = read('docs/ai-usage-report.md').split('\n').find((line) => line.startsWith(`| ${id} |`));
  return (row ?? '').split('|').slice(1, 9).map((cell) => cell.trim());
}

/** Mục "Kiểm tra" của PR đang mở tới đâu, và câu cần gõ. Xanh cũng không bấm merge trên web: lượt đó có thể chạy với dev cũ. */
function checkNote({ id, pull }) {
  const run = github(`commits/${pull.sha}/check-runs?check_name=kiem-tra`).check_runs[0];
  if (run?.status !== 'completed') return '“Kiểm tra” đang chạy';
  return `“Kiểm tra” ${run.conclusion === 'success' ? 'xanh' : 'đỏ'}, gõ “Nộp ${id}” để ${run.conclusion === 'success' ? 'merge' : 'sửa rồi merge'}`;
}

/** Những phần một việc còn thiếu. Mảng rỗng là đủ. */
export function missingParts(task, read = readHere) {
  const own = screens.filter((screen) => task.screens.includes(screen.no));
  const stubs = own.filter((screen) => read(screen.path).includes('class="todo"'));
  const untested = own.filter((screen) => !read(`tests/${screen.slug}.spec.mjs`));
  const cells = declaration(task.id, read);
  const blanks = [[1, 'công cụ'], [2, 'prompt chính'], [3, 'phần AI sinh'], [5, 'lỗi gặp phải'], [6, 'cách kiểm chứng']].filter(([i]) => !cells[i]);
  return [
    stubs.length && `màn chưa dựng: ${stubs.map((screen) => `${screen.no} ${screen.name}`).join(', ')}`,
    untested.length && `bài thử riêng: ${untested.map((screen) => `tests/${screen.slug}.spec.mjs`).join(', ')}`,
    blanks.length && `dòng ${task.id} trong docs/ai-usage-report.md: ${blanks.map(([, name]) => name).join(', ')}`,
  ].filter(Boolean);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  execFileSync('git', ['fetch', '-q', 'origin', '+refs/heads/dev:refs/remotes/origin/dev']);
  const all = progress();
  const statusOf = Object.fromEntries(all.map((task) => [task.id, task.status]));
  const day = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7);
  for (const { short } of people) {
    console.log(`\n${short}`);
    for (const task of all.filter((row) => row.owner === short).sort((a, b) => a.due.localeCompare(b.due))) {
      const [, , , , edited, , , learned] = declaration(task.id, readDev);
      const late = task.status !== 'xong' && Date.now() > Date.parse(task.due);
      const waiting = task.status === 'xong' ? [] : task.after.filter((id) => statusOf[id] !== 'xong');
      const notes = [
        late && 'TRỄ HẠN',
        waiting.length && `phải chờ ${waiting.join(', ')}`,
        task.pull && task.pull.url,
        task.status === 'chờ merge' && checkNote(task),
        task.status === 'xong' && missingParts(task, readDev).map((part) => `còn thiếu ${part}`).join(' · '),
        task.pull && !task.reviewed && `${task.reviewer} chưa nhận xét PR`,
        task.status === 'xong' && !(edited && learned) && 'còn hai cột tự khai',
      ].filter(Boolean);
      console.log(`  ${task.id}  ${task.status.padEnd(9)}  hạn ${day(task.due)}  ${task.name}${notes.map((note) => ` · ${note}`).join('')}`);
    }
  }
}
