/* Phân tích lớp · màn 13. Các phép tính không đọc hay sửa DOM để kiểm tra riêng được. */
import { api } from '../api.js';
import { renderBars } from '../modules/charts.js';
import { escapeHtml, formatNumber, renderState } from '../modules/ui.js';

const $ = (selector) => document.querySelector(selector);
const stateBox = $('#page-state');
const analysis = $('#analysis');
const classFilter = $('#filter-class');
const chapterFilter = $('#filter-chapter');
const timeFilter = $('#filter-time');
let data;

/** Mỗi bài có trọng số như nhau; lấy điểm tự động, không lấy trung bình của điểm từng em. */
export function averageByChapter(submissions, chapters) {
  return chapters.map((chapter) => {
    const mine = submissions.filter((row) => row.status !== 'cancelled' && row.chapterId === chapter.id);
    return {
      chapterId: chapter.id,
      title: chapter.title,
      count: mine.length,
      average: mine.length ? mine.reduce((sum, row) => sum + row.autoScore, 0) / mine.length : null,
    };
  });
}

export function missedSignals(submissions, questions) {
  const byId = new Map(questions.map((question) => [question.id, question]));
  const labels = [
    ['body', 'Nội dung thúc giục'],
    ['link', 'Địa chỉ liên kết'],
    ['sender', 'Địa chỉ người gửi'],
    ['subject', 'Tiêu đề thư'],
  ];
  const count = Object.fromEntries(labels.map(([at]) => [at, 0]));
  for (const row of submissions) {
    if (row.status === 'cancelled') continue;
    for (const answer of row.answers ?? []) {
      if (answer.correct !== false) continue;
      for (const signal of byId.get(answer.questionId)?.signals ?? []) {
        if (signal.at in count) count[signal.at] += 1;
      }
    }
  }
  return labels.map(([at, label]) => ({ at, label, count: count[at] }));
}

export function hardestQuestions(submissions, questions) {
  const counts = new Map(questions.map((question) => [question.id, {
    questionId: question.id, wrong: 0, total: 0, scenario: question.scenario, answer: question.answer,
  }]));
  for (const row of submissions) {
    if (row.status === 'cancelled') continue;
    for (const answer of row.answers ?? []) {
      const item = counts.get(answer.questionId);
      if (!item) continue;
      item.total += 1;
      if (answer.correct === false) item.wrong += 1;
    }
  }
  return [...counts.values()]
    .filter((item) => item.wrong > 0)
    .map((item) => ({ ...item, ratio: item.wrong / item.total }))
    .sort((a, b) => b.ratio - a.ratio || b.wrong - a.wrong || a.questionId - b.questionId)
    .slice(0, 5);
}

/** Một ô là trung bình các lần nộp; chỉ còn điểm tự động thì đánh dấu *. */
export function scoreGrid(submissions, students, chapters) {
  return students.map((student) => ({
    studentId: student.id,
    name: student.name,
    cells: chapters.map((chapter) => {
      const mine = submissions.filter((row) => row.studentId === student.id && row.chapterId === chapter.id);
      const valid = mine.filter((row) => row.status !== 'cancelled' && (row.score != null || row.autoScore != null));
      if (!valid.length) {
        return {
          chapterId: chapter.id,
          value: mine.some((row) => row.status === 'cancelled') ? null : 'Chưa nộp',
          auto: false,
        };
      }
      const value = valid.reduce((sum, row) => sum + (row.score ?? row.autoScore), 0) / valid.length;
      return { chapterId: chapter.id, value, auto: valid.every((row) => row.score == null) };
    }),
  }));
}

function classNames() {
  return [...new Set(data.users.filter((user) => user.role === 'student' && user.className).map((user) => user.className))].sort();
}

function fillFilters() {
  const classes = classNames();
  classFilter.innerHTML = classes.map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join('');
  chapterFilter.innerHTML = `<option value="">Tất cả chương</option>${data.chapters.map((chapter) => `<option value="${chapter.id}">${escapeHtml(chapter.title)}</option>`).join('')}`;
  classFilter.value = classes.includes('ATTT-01') ? 'ATTT-01' : classes[0];
}

/** Trả về bản lọc từ dữ liệu đã tải; không gọi lại API khi thay ô chọn. */
function filtered() {
  const students = data.users.filter((user) => user.role === 'student' && user.status === 'active' && user.className === classFilter.value);
  const ids = new Set(students.map((student) => student.id));
  const chapters = data.chapters.filter((chapter) => !chapterFilter.value || chapter.id === Number(chapterFilter.value));
  let submissions = data.submissions.filter((row) => row.status !== 'cancelled' && ids.has(row.studentId));
  if (timeFilter.value && submissions.length) {
    const newest = Math.max(...submissions.map((row) => new Date(row.submittedAt).getTime()));
    const cutoff = newest - Number(timeFilter.value) * 24 * 60 * 60 * 1000;
    submissions = submissions.filter((row) => new Date(row.submittedAt).getTime() >= cutoff);
  }
  submissions = submissions.filter((row) => chapters.some((chapter) => chapter.id === row.chapterId));
  return { students, chapters, submissions };
}

function renderCharts(submissions, chapters) {
  renderBars($('#chart-average'), averageByChapter(submissions, chapters).map((item) => ({
    label: item.title,
    value: item.average == null ? 0 : Math.round(item.average * 10) / 10,
    note: `${item.count} bài`,
  })), { caption: 'Điểm tự động, thang 10', max: 10 });
  renderBars($('#chart-signals'), missedSignals(submissions, data.questions).map((item) => ({
    label: item.label,
    value: item.count,
    tone: 'attack',
  })), { caption: 'Số lần bỏ sót dấu hiệu', unit: ' lần' });
}

function renderHardest(submissions) {
  const hardest = hardestQuestions(submissions, data.questions);
  $('#hard-list tbody').innerHTML = hardest.map((item) => `<tr>
    <td data-label="Tình huống">${escapeHtml(item.scenario)}</td>
    <td data-label="Đáp án đúng">${escapeHtml(item.answer)}</td>
    <td data-label="Số bài sai" class="num">${formatNumber(item.wrong)}/${formatNumber(item.total)}</td>
    <td data-label="Thao tác"><a href="teacher-exercise-build.html?question=${item.questionId}">Mở câu hỏi</a></td>
  </tr>`).join('');
  const answered = new Set(submissions.flatMap((row) => (row.answers ?? []).map((answer) => answer.questionId)));
  $('#hard-count').textContent = `${hardest.length} tình huống đầu, trên ${answered.size} tình huống lớp đã làm`;
}

function renderGrid(submissions, students, chapters) {
  $('#score-grid thead tr').innerHTML = `<th scope="col">Sinh viên</th>${chapters.map((chapter) => `<th scope="col">${escapeHtml(chapter.title)}</th>`).join('')}`;
  $('#score-grid tbody').innerHTML = scoreGrid(submissions, students, chapters).map((student) => `<tr>
    <th scope="row">${escapeHtml(student.name)}</th>
    ${student.cells.map((cell) => {
      const chapter = chapters.find((item) => item.id === cell.chapterId);
      const value = cell.value == null ? 'Chưa nộp' : typeof cell.value === 'number' ? formatNumber(Math.round(cell.value * 10) / 10) : cell.value;
      const tone = typeof cell.value === 'number' ? cell.value < 5 ? ' is-low' : cell.value >= 8 ? ' is-high' : '' : '';
      return `<td data-label="${escapeHtml(chapter.title)}"><span class="score${tone}">${escapeHtml(value)}${cell.auto ? ' <span class="auto" aria-label="điểm tự động chưa chấm">*</span>' : ''}</span></td>`;
    }).join('')}
  </tr>`).join('');
}

function showEmpty(chapters) {
  analysis.hidden = false;
  analysis.classList.add('is-empty');
  const chapter = chapterFilter.value ? `Chương ${chapters[0]?.title ?? ''}` : 'Tất cả chương';
  renderState(stateBox, 'empty', {
    title: 'Không có bài nộp trong bộ lọc',
    text: `${chapter} · Lớp ${classFilter.value} · ${timeFilter.selectedOptions[0]?.textContent ?? 'Từ đầu khóa'}.`,
  });
  const button = document.createElement('button');
  button.className = 'btn';
  button.type = 'button';
  button.textContent = 'Xóa bộ lọc';
  button.addEventListener('click', () => {
    const classes = classNames();
    classFilter.value = classes.includes('ATTT-01') ? 'ATTT-01' : classes[0] ?? '';
    chapterFilter.value = '';
    timeFilter.value = '';
    render();
  });
  stateBox.querySelector('.state').append(button);
}

function render() {
  const { students, chapters, submissions } = filtered();
  if (!submissions.length) {
    showEmpty(chapters);
    return;
  }
  stateBox.innerHTML = '';
  analysis.hidden = false;
  analysis.classList.remove('is-empty');
  $('#report-count').textContent = formatNumber(submissions.length);
  renderCharts(submissions, chapters);
  renderHardest(submissions);
  renderGrid(submissions, students, chapters);
}

async function load() {
  renderState(stateBox, 'loading');
  analysis.hidden = true;
  try {
    const [submissions, users, chapters, questions] = await Promise.all([
      api.list('submissions'),
      api.list('users', { where: { role: 'student' } }),
      api.list('chapters', { where: { status: 'published' }, sort: 'order' }),
      api.list('awarenessQuestions'),
    ]);
    data = { submissions, users, chapters, questions };
    if (!classNames().length) {
      renderState(stateBox, 'empty', { title: 'Chưa có lớp nào', text: 'Hãy thêm sinh viên vào lớp trước khi xem báo cáo.' });
      return;
    }
    fillFilters();
    render();
  } catch (error) {
    renderState(stateBox, 'error', { text: error.message, onRetry: load });
  }
}

for (const filter of [classFilter, chapterFilter, timeFilter]) filter.addEventListener('change', render);
load();
