/* Đưa thẻ Trello đi theo GitHub. Chạy trong .github/workflows/trello.yml mỗi khi có nhánh, PR hoặc nhận xét mới.
     Có nhánh → ĐANG LÀM.   Có PR đang mở → CHỜ DUYỆT.   PR đã merge vào dev → HOÀN THÀNH.
   Kèm theo: gắn link PR vào thẻ, tích những bước GitHub chứng minh được, gắn người phụ trách khi họ đã vào bảng.
   Lần nào cũng xem lại đủ 13 việc, nên lỡ một lần thì lần sau tự bù. Thẻ chỉ đi tới, không bị kéo lùi. */
import { github, people, progress } from './github.mjs';

const BOARD = 'sjRz7l1w';
const COLUMNS = ['TỒN ĐỌNG', 'CẦN LÀM', 'ĐANG LÀM', 'CHỜ DUYỆT', 'HOÀN THÀNH'];
const COLUMN_OF = { 'đang làm': 'ĐANG LÀM', 'chờ merge': 'CHỜ DUYỆT', xong: 'HOÀN THÀNH' };
const HOW = `**Cách dùng bảng**

- Mở agent trong thư mục dự án, gõ \`Tôi là Bách. Làm hết việc của tôi.\` Thẻ tự chạy theo nhánh và PR, không phải kéo tay.
- Các câu khác nằm trong [hướng dẫn](https://github.com/hmmsmh/cse122-securelearn-data/blob/main/docs/huong-dan.md).
- Ba mục phải tự tích, vì GitHub không biết: chốt mockup, video, làm lại được.
- TASK-06 (AI, tùy chọn) không có thẻ. Chỉ làm khi mọi thẻ khác đã xong.`;
const { TRELLO_KEY, TRELLO_TOKEN, TRELLO_API = 'https://api.trello.com/1' } = process.env;
if (!TRELLO_KEY || !TRELLO_TOKEN) {
  console.log('Chưa có TRELLO_KEY và TRELLO_TOKEN trong Secrets của repo nên chưa đồng bộ Trello. Cách thêm: docs/huong-dan.md#trello');
  process.exit(0);
}

async function trello(path, method = 'GET', body) {
  const response = await fetch(`${TRELLO_API}/${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `OAuth oauth_consumer_key="${TRELLO_KEY}", oauth_token="${TRELLO_TOKEN}"` },
    body: body && JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`Trello trả về mã ${response.status} cho ${method} ${path.split('?')[0]}`);
  return response.json();
}

const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]/g, '');
const board = await trello(`boards/${BOARD}?fields=name&lists=open&cards=visible&card_attachments=true&card_checklists=all&members=all&member_fields=fullName,username`);
const listName = Object.fromEntries(board.lists.map((list) => [list.id, list.name]));
const missing = COLUMNS.filter((name) => !board.lists.some((list) => list.name === name));
if (missing.length) throw new Error(`Bảng Trello thiếu cột ${missing.join(', ')}`);

/** Thành viên của bảng có tên hiển thị hoặc tên tài khoản chứa tên người đó. Trùng nhiều người thì thôi, không đoán. */
const memberOf = Object.fromEntries(people.map(({ short }) => {
  const found = board.members.filter((member) => [member.fullName, member.username].some((name) => plain(name ?? '').includes(plain(short))));
  return [short, found.length === 1 ? found[0].id : null];
}));
// Bảng chỉ có người trong nhóm. Còn đúng một người và đúng một tài khoản chưa khớp tên thì hai bên là một: tài khoản đó đặt biệt danh.
const nameless = people.filter(({ short }) => !memberOf[short]);
const strangers = board.members.filter((member) => !Object.values(memberOf).includes(member.id));
if (nameless.length === 1 && strangers.length === 1) memberOf[nameless[0].short] = strangers[0].id;

const guide = board.cards.find((card) => card.name.startsWith('ĐỌC TRƯỚC'));
const intro = guide?.desc.split('**Cách dùng bảng**')[0];
if (guide && guide.desc !== intro + HOW) await trello(`cards/${guide.id}`, 'PUT', { desc: intro + HOW });

const released = github('releases').some((release) => !release.draft);
for (const task of progress()) {
  const card = board.cards.find((item) => task.card.endsWith(item.shortLink));
  if (!card) {
    console.log(`${task.id}: không thấy thẻ trên bảng`);
    continue;
  }
  const done = [];

  const member = memberOf[task.owner];
  if (member && !card.idMembers.includes(member)) {
    await trello(`cards/${card.id}/idMembers`, 'POST', { value: member });
    done.push(`gắn ${task.owner}`);
  }

  const target = COLUMN_OF[task.status];
  if (target && COLUMNS.indexOf(target) > COLUMNS.indexOf(listName[card.idList])) {
    await trello(`cards/${card.id}`, 'PUT', { idList: board.lists.find((list) => list.name === target).id, pos: 'bottom' });
    done.push(`sang ${target}`);
  }

  if (task.pull && !card.attachments.some((item) => item.url === task.pull.url)) {
    await trello(`cards/${card.id}/attachments`, 'POST', { url: task.pull.url, name: `PR #${task.pull.number}` });
    done.push(`gắn PR #${task.pull.number}`);
  }
  const desc = card.desc
    .replace('**Làm theo từng bước ở đây:** [', `**Gõ cho agent:** \`Làm ${task.id}\`. Đặc tả: [`)
    .replace(/^- Link PR:\s*$/m, `- Link PR: ${task.pull?.url ?? ''}`.trimEnd());
  if (desc !== card.desc) {
    await trello(`cards/${card.id}`, 'PUT', { desc });
    done.push('cập nhật mô tả');
  }

  // Chỉ tích điều GitHub chứng minh được. Chốt mockup, video, làm lại được thì người làm tự tích.
  const proven = (text) => {
    if (/mockup$/.test(text)) return false;
    if (/Phát hành/.test(text)) return released;
    if (/Mở việc$/.test(text)) return task.status !== 'chưa mở';
    if (/· Mở PR/.test(text)) return Boolean(task.pull);
    if (/đã duyệt PR$/.test(text)) return task.reviewed;
    return task.status === 'xong' && /^(Bước \d|Đã merge vào dev|Kéo thẻ sang HOÀN THÀNH)/.test(text);
  };
  for (const item of card.checklists.flatMap((list) => list.checkItems)) {
    if (item.state === 'complete' || !proven(item.name)) continue;
    await trello(`cards/${card.id}/checkItem/${item.id}`, 'PUT', { state: 'complete' });
    done.push(`tích “${item.name}”`);
  }
  console.log(`${task.id}: ${done.join(', ') || 'đã khớp'}`);
}
