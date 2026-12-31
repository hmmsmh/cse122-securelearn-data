/* ==========================================================================
   SecureLearn · Lớp dữ liệu giả lập (mock API)
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-05).

   Mọi trang chỉ gọi dữ liệu qua đối tượng `api`, không gọi fetch hay localStorage trực tiếp.
   Nhờ vậy đổi nguồn dữ liệu không phải sửa trang nào.

   Hai nguồn, cùng một cách gọi:
     - JSON Server  : chạy `npm start`, mở http://localhost:3000
     - LocalStorage : mở bằng Live Server hoặc GitHub Pages, lần đầu nạp từ db.json

   Tham số trên thanh địa chỉ, dùng khi quay video và khi bảo vệ:
     ?state=loading  tải chậm 5 giây      ?state=empty  danh sách rỗng
     ?state=error    báo lỗi              ?reset=1      đưa dữ liệu về ban đầu
   ========================================================================== */

export const ROOT = new URL('../', import.meta.url); // thư mục gốc của dự án
const STORE_KEY = 'securelearn.db.v1';
const params = new URLSearchParams(location.search);
const demoState = params.get('state');

if (params.get('reset') === '1') localStorage.removeItem(STORE_KEY);

export class ApiError extends Error {}
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* ---------- Nguồn 1: JSON Server ---------- */
async function request(path, method = 'GET', body) {
  let response;
  try {
    response = await fetch(new URL(`/${path}`, location.origin), {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    // fetch chỉ ném lỗi khi không tới được máy chủ, kèm câu tiếng Anh “Failed to fetch”
    throw new ApiError('Không kết nối được JSON Server. Kiểm tra cửa sổ đang chạy npm start.');
  }
  if (!response.ok) throw new ApiError(`JSON Server trả về mã ${response.status} cho /${path}`);
  return response.json();
}

const serverSource = {
  all: (entity) => request(entity),
  add: (entity, row) => request(entity, 'POST', row),
  patch: (entity, id, changes) => request(`${entity}/${id}`, 'PATCH', changes),
  drop: (entity, id) => request(`${entity}/${id}`, 'DELETE'),
};

/* ---------- Nguồn 2: LocalStorage ---------- */
async function readStore() {
  const saved = localStorage.getItem(STORE_KEY);
  if (saved) return JSON.parse(saved);
  const response = await fetch(new URL('db.json', ROOT));
  if (!response.ok) throw new ApiError('Không đọc được db.json');
  const db = await response.json();
  localStorage.setItem(STORE_KEY, JSON.stringify(db));
  return db;
}

let lastEdit = Promise.resolve();

/** Đọc cả kho, sửa một bảng, ghi lại cả kho.
    Các lần ghi xếp hàng nối đuôi nhau. Nếu chạy cùng lúc, lần sau sẽ ghi đè mất kết quả của lần trước. */
function editTable(entity, change) {
  const thisEdit = lastEdit.then(async () => {
    const db = await readStore();
    db[entity] ??= [];
    const result = change(db[entity], db);
    localStorage.setItem(STORE_KEY, JSON.stringify(db));
    return result;
  });
  lastEdit = thisEdit.catch(() => {}); // một lần ghi lỗi không làm kẹt các lần sau
  return thisEdit;
}

const localSource = {
  all: async (entity) => (await readStore())[entity] ?? [],
  add: (entity, row) =>
    editTable(entity, (rows) => {
      const created = { id: Math.max(0, ...rows.map((r) => r.id)) + 1, ...row };
      rows.push(created);
      return created;
    }),
  patch: (entity, id, changes) =>
    editTable(entity, (rows) => {
      const row = rows.find((r) => r.id === Number(id));
      if (!row) throw new ApiError(`Không tìm thấy ${entity} có mã ${id}`);
      return Object.assign(row, changes);
    }),
  drop: (entity, id) =>
    editTable(entity, (rows, db) => {
      db[entity] = rows.filter((r) => r.id !== Number(id));
      return {};
    }),
};

/* ---------- Chọn nguồn: cổng 3000 là JSON Server, còn lại dùng LocalStorage ---------- */
async function pickSource() {
  if (location.port !== '3000') return localSource;
  const isJsonServer = await fetch('/rolePermissions').then((r) => r.ok, () => false);
  return isJsonServer ? serverSource : localSource;
}
const sourceReady = pickSource();
export const getSourceName = async () => ((await sourceReady) === serverSource ? 'JSON Server' : 'LocalStorage');

/* ---------- Tìm kiếm, lọc, sắp xếp: dùng chung cho cả hai nguồn ---------- */

/** Bỏ dấu và viết thường để gõ "mat khau" vẫn tìm ra "Mật khẩu". */
export const fold = (text) =>
  String(text ?? '').normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase();

function applyQuery(rows, { where = {}, search = '', searchIn = [], sort = '' } = {}) {
  let result = rows.filter((row) =>
    Object.entries(where).every(([key, wanted]) => {
      if (wanted === '' || wanted == null) return true; // bộ lọc để trống thì bỏ qua
      return Array.isArray(wanted) ? wanted.includes(row[key]) : String(row[key]) === String(wanted);
    }),
  );
  if (search.trim()) {
    const needle = fold(search.trim());
    result = result.filter((row) => searchIn.some((key) => fold(row[key]).includes(needle)));
  }
  if (sort) {
    const key = sort.replace('-', '');
    const direction = sort.startsWith('-') ? -1 : 1;
    result = [...result].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0) * direction);
  }
  return result;
}

/* ---------- Hàm dùng ở các trang ---------- */
export const api = {
  /**
   * Lấy danh sách.
   * api.list('users', { where: { role: 'student', status: ['active', 'pending'] }, search: 'an', searchIn: ['name', 'email'], sort: '-createdAt' })
   */
  async list(entity, query, { ignoreEmptyState = false } = {}) {
    await wait(demoState === 'loading' ? 5000 : 250);
    if (demoState === 'error') throw new ApiError('Lỗi giả lập: không kết nối được máy chủ dữ liệu.');
    if (demoState === 'empty' && !ignoreEmptyState) return [];
    return applyQuery(await (await sourceReady).all(entity), query);
  },

  /** Lấy một bản ghi theo id. Không có thì trả về null. */
  async get(entity, id) {
    const rows = await (await sourceReady).all(entity);
    return rows.find((row) => row.id === Number(id)) ?? null;
  },

  /** Tạo mới. Tự thêm id và createdAt. */
  async create(entity, data) {
    return (await sourceReady).add(entity, { createdAt: new Date().toISOString(), ...data });
  },

  /** Sửa một phần bản ghi. */
  async update(entity, id, changes) {
    return (await sourceReady).patch(entity, id, { ...changes, updatedAt: new Date().toISOString() });
  },

  /**
   * "Xóa" dữ liệu nghiệp vụ = đổi trạng thái (disabled, archived, closed, cancelled), theo Quy tắc CRUD của đề.
   * Dữ liệu vẫn còn nên khôi phục được.
   */
  setStatus(entity, id, status) {
    return api.update(entity, id, { status });
  },

  /** Xóa hẳn. Chỉ dùng cho aiTutorLogs, theo ma trận thực thể của đề. */
  async remove(entity, id) {
    return (await sourceReady).drop(entity, id);
  },

  /** Đưa dữ liệu LocalStorage về như db.json. */
  reset() {
    localStorage.removeItem(STORE_KEY);
  },
};

/** Đọc dữ liệu tham chiếu chỉ xem trong assets/data. Ví dụ: loadData('auth-matrix') */
export async function loadData(name) {
  if (demoState === 'loading') await wait(5000);
  if (demoState === 'error') throw new ApiError('Lỗi giả lập: không đọc được dữ liệu.');
  const response = await fetch(new URL(`assets/data/${name}.json`, ROOT));
  if (!response.ok) throw new ApiError(`Không đọc được assets/data/${name}.json`);
  const data = await response.json();
  return demoState === 'empty' && Array.isArray(data) ? [] : data;
}

// Chỉ gọi sau khi người dùng bật NIM và gửi câu hỏi. Không đi qua kho dữ liệu mô phỏng.
export async function askSupport({ key, screen, role, turns, signal }) {
  const response = await fetch('https://securelearn-nim-datan.petiteislet8192.chatgpt.site/api/chat', {
    method: 'POST', credentials: 'omit', redirect: 'error', cache: 'no-store', referrerPolicy: 'no-referrer',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
    body: JSON.stringify({ screen, role, turns }), signal,
  });
  if (!response.ok) {
    const messages = {
      400: 'Kiểm tra độ dài câu hỏi và bỏ thông tin nhạy cảm.',
      401: 'Khóa không hợp lệ hoặc đã hết hạn. Hãy nhập lại khóa NVIDIA.',
      403: 'Tên miền này chưa được phép kết nối trợ lý.',
      429: 'Đã chạm giới hạn yêu cầu. Hãy thử lại sau một phút.',
      504: 'NVIDIA phản hồi quá lâu. Hãy thử lại sau.',
    };
    throw new ApiError(messages[response.status] || 'NVIDIA đang bận. Hãy thử lại sau.');
  }
  const { answer } = await response.json();
  if (typeof answer !== 'string' || !answer.trim()) throw new ApiError('Chưa có câu trả lời. Hãy thử lại.');
  return answer;
}
