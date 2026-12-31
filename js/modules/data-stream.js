/* ==========================================================================
   SecureLearn · Nền luồng dữ liệu ở trang chủ
   Vẽ hoàn toàn bằng canvas: không video, không thư viện, không gọi ra ngoài.

   Ý của hình: vạch đỏ là cuộc tấn công lao từ phải sang và luôn bị bức tường chặn lại.
   Màu lấy từ biến trong css/style.css nên hình có cả bản tối và bản sáng, đổi chế độ thì vẽ lại.
   Các cột chữ là dữ liệu máy nhìn thấy: câu truy vấn, mã băm, mã OTP mẫu.

   Mọi tọa độ tính trên khung 1600 × 1000 rồi phóng cho phủ kín thẻ canvas, giống object-fit: cover.
   Phần đứng yên vẽ một lần vào `base`. Mỗi khung hình chỉ vẽ lại những dải có chuyển động nên nhẹ máy.
   ========================================================================== */
const W = 1600;
const H = 1000;
const FRAME = 1000 / 30; // 30 khung hình mỗi giây là đủ mượt cho nền
const ATTACK_Y = 318; // vạch tấn công nằm ở độ cao này
const WALL_X = 1006; // và dừng lại ở bức tường này

const WORDS = [
  "' OR '1'='1", 'SELECT * FROM users WHERE id=1', '<script>alert(1)</script>', 'OTP 482913', 'SHA-256', 'AES-GCM',
  '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08', 'RSA 3233 17 2753', 'sid=8f14e45fceea167a', 'bcrypt$12$',
];
const LETTERS = WORDS.join(' ');
const ATTACKS = ['SQL INJECTION', 'PHISHING', 'BRUTE-FORCE', 'XSS']; // bốn mô phỏng có trong web, mỗi lượt lao tới là một kiểu
const ROUND = 4.2; // một lượt: vệt sáng chạy trong RUN giây đầu, phần còn lại nghỉ
const RUN = 1.5;

const SEED = 122; // đổi số này là ra một hình khác

/* Dãy số "ngẫu nhiên" bắt đầu từ một hạt giống: lần nào mở trang cũng ra đúng một hình, khớp với ảnh tĩnh nằm bên dưới.
   Công thức Park–Miller: nhân với 48271 rồi lấy phần dư cho số nguyên tố 2147483647. */
function randomFrom(seed) {
  let state = seed;
  return (low = 0, high = 1) => {
    state = (state * 48271) % 2147483647;
    return low + (state / 2147483647) * (high - low);
  };
}

/** Càng sang phải càng rõ: bên trái để trống cho chữ của trang. */
const strength = (x) => Math.min(1, Math.max(0, (x - 880) / 420));

/* ---------- Phần đứng yên ---------- */

function line(ctx, color, alpha, width, ...points) {
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
}

function dots(ctx, color, alpha, x, y, columns, rows, gap = 4.6, size = 1.5) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  for (let r = 0; r < rows; r += 1) for (let c = 0; c < columns; c += 1) ctx.fillRect(x + c * gap, y + r * gap, size, size);
}

/** Bo mạch mờ ở mép phải: đường gấp khúc vuông góc, rồi vài cụm linh kiện chi chít. */
function drawCircuit(ctx, random, { ink }) {
  for (let i = 0; i < 130; i += 1) {
    let x = random(1040, W + 40);
    let y = random(-20, H);
    const path = [[x, y]];
    for (let turn = 0; turn < 3; turn += 1) {
      if ((turn + i) % 2) x += random(-110, 110);
      else y += random(-80, 80);
      path.push([x, y]);
    }
    line(ctx, ink, 0.06 + 0.16 * strength(path[0][0]) * random(), 1, ...path);
  }
  for (const [left, top, width, height, parts] of [
    [1330, 176, 240, 130, 70], [1360, 330, 240, 90, 46], [1424, 548, 176, 190, 80], [1250, 180, 80, 110, 24], [1470, 0, 130, 150, 40], [1290, 860, 200, 130, 40],
  ]) {
    for (let i = 0; i < parts; i += 1) {
      const x = left + random(0, width);
      const y = top + random(0, height);
      const long = random(5, 46);
      ctx.globalAlpha = random(0.1, 0.34);
      ctx.fillStyle = ink;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      if (i % 5 === 0) ctx.strokeRect(x, y, long, random(6, 24));
      else if (i % 5 === 1) ctx.fillRect(x, y, long * 0.5, random(2, 9));
      else if (i % 2) ctx.fillRect(x, y, long, 1);
      else ctx.fillRect(x, y, 1, long);
    }
  }
}

function drawBase(ctx, random, colors) {
  const { red, ink } = colors;
  drawCircuit(ctx, random, colors);

  // Trường chữ số mờ ở góc trên
  ctx.fillStyle = ink;
  ctx.font = colors.font(13);
  for (let y = 14; y < 150; y += 27) {
    for (let x = 1150; x < W; x += 21) {
      ctx.globalAlpha = random() > 0.42 ? random(0.06, 0.26) * strength(x) : 0;
      ctx.fillText(LETTERS[Math.floor(random(0, LETTERS.length))], x, y);
    }
  }

  dots(ctx, ink, 0.4, 1322, 74, 23, 22);
  dots(ctx, ink, 0.45, 1444, 412, 27, 26);
  dots(ctx, ink, 0.4, 1428, 742, 25, 25);
  dots(ctx, red, 0.75, 1150, 896, 34, 13);
  dots(ctx, red, 0.6, 1062, 126, 12, 8);

  // Đường dẫn đứng
  for (const [x, top, bottom, isRed, alpha] of [
    [999, 0, 96, 1, 0.8], [999, 340, 362, 1, 0.8], [1008, 700, 880, 0, 0.45], [1046, 660, 740, 0, 0.4], [1090, 742, 812, 0, 0.5],
    [1218, 500, 660, 0, 0.5], [1318, 180, 640, 0, 0.35], [1362, 480, H, 1, 0.95], [1391, 0, 520, 1, 0.7], [1346, 380, 560, 0, 0.4],
    [1424, 330, H, 0, 0.45], [1429, 0, 118, 1, 0.85], [1453, 104, 404, 1, 0.75], [1575, 86, 420, 1, 0.8], [1290, 640, 800, 1, 0.6], [1573, 700, 930, 1, 0.75],
    [1440, 800, 980, 1, 0.8], [1398, 790, 930, 0, 0.3], [1537, 560, 700, 0, 0.35],
  ]) line(ctx, isRed ? red : ink, alpha, isRed ? 1.6 : 1, [x, top], [x, bottom]);

  // Đường dẫn ngang
  for (const [y, left, right, isRed, alpha, width] of [
    [280, 938, W, 1, 0.75, 1.5], [262, 1030, 1086, 1, 0.5, 1], [250, 866, 904, 1, 0.45, 1], [547, 936, 1024, 1, 0.8, 2], [577, 1216, W, 1, 0.8, 2],
    [716, 970, 1118, 0, 0.45, 1], [820, 1300, 1510, 0, 0.4, 1], [872, 1228, 1452, 1, 0.85, 2], [880, 920, 1066, 0, 0.4, 1], [936, 966, 1156, 1, 0.65, 1.5],
    [124, 1236, 1330, 0, 0.35, 1], [360, 1310, 1380, 0, 0.35, 1], [408, 1040, 1100, 0, 0.2, 1], [634, 1420, W, 1, 0.6, 1.5],
  ]) line(ctx, isRed ? red : ink, alpha, width, [left, y], [right, y]);

  // Nét đứt và các đoạn đỏ đậm
  ctx.setLineDash([7, 5]);
  line(ctx, ink, 0.55, 1.6, [946, 88], [1112, 88]);
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
  ctx.fillStyle = red;
  for (const [x, y, width, height] of [
    [1050, 1, 24, 4], [1088, 120, 24, 3], [1024, 545, 15, 4], [1066, 545, 20, 5], [1093, 722, 30, 4], [1093, 754, 28, 5], [1406, 580, 16, 3],
    [1340, 226, 3, 28], [1300, 6, 3, 24], [1428, 178, 5, 46], [1573, 212, 3, 22], [1318, 846, 4, 24], [1006, 932, 5, 8], [1020, 932, 5, 8], [1040, 932, 10, 8],
  ]) ctx.fillRect(x, y, width, height);

  // Hai dải vạch giống mã vạch
  for (let x = 1212; x < 1312; x += 6) {
    ctx.globalAlpha = random(0.55, 1);
    ctx.fillRect(x, 742 + random(0, 8), 2, random(14, 24));
  }
  for (let x = 1012; x < 1112; x += 9) {
    ctx.globalAlpha = random(0.4, 0.9);
    ctx.fillRect(x, 846, 2, random(8, 30));
  }

  // Bức tường phòng thủ
  ctx.globalAlpha = 1;
  ctx.fillStyle = ink;
  ctx.fillRect(WALL_X - 5, ATTACK_Y - 21, 5, 42);
}

/* ---------- Phần chuyển động ---------- */

/** Danh sách cột chữ: vị trí, đoạn nhìn thấy, cỡ chữ, màu, tốc độ rơi. */
function planColumns(random, { red, ink }) {
  const columns = [];
  for (let i = 0; i < 46; i += 1) {
    const x = 926 + 668 * (i / 45) ** 0.86 + random(-5, 5);
    const isRed = random() < 0.64;
    const height = random(110, 260 + 640 * strength(x));
    const top = random(-60, H - height * 0.7);
    columns.push({
      x,
      top: Math.max(0, top),
      bottom: Math.min(H, top + height),
      size: random() < 0.2 ? 9.5 : random(6.4, 8),
      color: isRed ? red : ink,
      alpha: (isRed ? random(0.7, 1) : random(0.3, 0.75)) * (0.45 + 0.55 * strength(x)),
      isBold: isRed && random() < 0.6,
      speed: random(5, 26),
    });
  }
  // Sáu trụ đỏ đậm ở giữa, cho hình có chỗ nặng chỗ nhẹ
  for (const [x, top, bottom, size] of [[1201, 60, 620, 10], [1222, 0, 300, 9], [1262, 250, 560, 10], [1192, 690, 930, 9], [1424, 470, 700, 10], [1545, 640, 980, 9]]) {
    columns.push({ x, top, bottom, size, color: red, alpha: 1, isBold: true, speed: random(8, 18) });
  }
  // Cột chữ to cùng màu chữ của trang, điểm nhấn của hình
  columns.push({ x: 1512, top: 0, bottom: 436, size: 17, color: ink, alpha: 1, isBold: true, speed: 22, isSolid: true });
  return columns;
}

/** Vẽ sẵn cả cột chữ vào một dải riêng, lúc chạy chỉ việc trượt dải đó xuống. */
function renderColumn(column, random, scale, font) {
  const step = column.size * (column.isSolid ? 1.42 : 0.92);
  const width = column.size + 8;
  const length = Math.ceil((column.bottom - column.top) / step + 14) * step;
  const strip = document.createElement('canvas');
  strip.width = Math.ceil(width * scale);
  strip.height = Math.ceil(length * scale);
  const ctx = strip.getContext('2d');
  ctx.scale(scale, scale);
  ctx.font = font(column.size, column.isBold ? 700 : 500);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = column.color;
  let at = Math.floor(random(0, LETTERS.length));
  let left = random(2, 8); // số chữ còn lại của cụm đang viết, hết cụm thì chừa một quãng trống
  let isBlock = false; // cụm đậm: tô kín chữ thành khối, nhìn xa như một vệt sáng
  for (let y = 0; y + step <= length; y += step) {
    left -= 1;
    if (!column.isSolid && left < 0) {
      if (left < -random(2, 12)) {
        left = random(3, 11);
        isBlock = column.isBold && random() < 0.62;
      }
      continue;
    }
    at = (at + 1) % LETTERS.length;
    ctx.globalAlpha = column.alpha * (column.isSolid ? 1 : random(0.65, 1));
    ctx.fillText(LETTERS[at], width / 2, y);
    if (isBlock && random() < 0.8) {
      const wide = column.size * random(0.5, 0.8);
      ctx.fillRect((width - wide) / 2, y + step * 0.1, wide, step * random(0.5, 0.82));
    }
  }
  return { ...column, strip, width, length };
}

/** Trượt dải chữ: phần trôi quá đáy được nối lại lên đầu. */
function drawColumn(ctx, { strip, x, top, bottom, width, length, speed }, seconds, scale) {
  const shift = (seconds * speed) % length;
  let y = top;
  let from = (length - shift) % length;
  while (y < bottom) {
    const height = Math.min(bottom - y, length - from);
    ctx.drawImage(strip, 0, from * scale, strip.width, height * scale, x - width / 2, y, width, height);
    y += height;
    from = 0;
  }
}

/** Vạch tấn công, hai hàng chữ chạy theo và vệt sáng lao tới bức tường. */
function drawAttack(ctx, seconds, { red, ink, font }) {
  ctx.globalAlpha = 1;
  ctx.fillStyle = red;
  ctx.shadowColor = red;
  ctx.shadowBlur = 18;
  ctx.fillRect(WALL_X, ATTACK_Y - 2.5, W - WALL_X, 5);
  ctx.shadowBlur = 0;

  ctx.fillStyle = ink;
  ctx.font = font(11, 700);
  ctx.textAlign = 'center';
  const tick = Math.floor(seconds * 7);
  for (let i = 0; i < 46; i += 1) {
    ctx.globalAlpha = Math.min(0.92, 0.14 + i * 0.09); // chữ mờ dần khi tới gần bức tường
    ctx.fillText(LETTERS[(i + tick) % LETTERS.length], 1132 + i * 10.4, ATTACK_Y - 8);
  }
  const name = ATTACKS[Math.floor(seconds / ROUND) % ATTACKS.length];
  ctx.globalAlpha = 0.95;
  ctx.font = font(13, 700);
  [...name].forEach((letter, i) => ctx.fillText(letter, 1240 + i * 18, ATTACK_Y + 20));

  const now = seconds % ROUND;
  if (now < RUN) {
    const head = W - (W - WALL_X) * (now / RUN);
    const tail = ctx.createLinearGradient(head, 0, head + 190, 0);
    tail.addColorStop(0, ink);
    tail.addColorStop(1, 'transparent');
    ctx.globalAlpha = 1;
    ctx.fillStyle = tail;
    ctx.fillRect(head, ATTACK_Y - 2.5, 190, 5);
  }
  const hit = now - RUN; // chạm tường thì tường lóe lên rồi tắt dần
  if (hit > 0 && hit < 0.7) {
    ctx.globalAlpha = 1 - hit / 0.7;
    ctx.fillStyle = ink;
    ctx.shadowColor = ink;
    ctx.shadowBlur = 26;
    ctx.fillRect(WALL_X - 5, ATTACK_Y - 21, 5, 42);
    ctx.shadowBlur = 0;
  }
}

/* ---------- Dựng cảnh và chạy ---------- */

function buildScene(canvas) {
  const style = getComputedStyle(canvas);
  const mono = style.getPropertyValue('--mono');
  const colors = {
    red: style.getPropertyValue('--signal').trim(),
    ink: style.getPropertyValue('--text').trim(),
    font: (size, weight = 500) => `${weight} ${size}px ${mono}`,
  };
  const box = canvas.getBoundingClientRect();
  const pixels = Math.min(devicePixelRatio || 1, 1.5); // màn hình nét gấp đôi mà vẽ đủ nét thì nặng gần gấp đôi, nhìn không khác
  const cover = Math.max(box.width / W, box.height / H);
  const scale = cover * pixels;
  canvas.width = Math.round(box.width * pixels);
  canvas.height = Math.round(box.height * pixels);
  const focus = parseFloat(style.objectPosition) / 100; // cùng điểm neo với ảnh tĩnh nằm dưới
  const shiftX = -(W * cover - box.width) * focus * pixels;

  const place = (ctx) => ctx.setTransform(scale, 0, 0, scale, shiftX, 0);
  const base = document.createElement('canvas');
  base.width = canvas.width;
  base.height = canvas.height;
  const paper = base.getContext('2d');
  paper.fillStyle = style.getPropertyValue('--art-bg');
  paper.fillRect(0, 0, base.width, base.height);
  place(paper);
  const random = randomFrom(SEED);
  drawBase(paper, random, colors);
  const columns = planColumns(random, colors).map((column) => renderColumn(column, random, scale, colors.font));

  const ctx = canvas.getContext('2d', { alpha: false });
  ctx.drawImage(base, 0, 0);

  /** Trả một dải về hình gốc trước khi vẽ chuyển động mới lên. */
  const wipe = (x, y, width, height) => {
    const left = Math.max(0, Math.floor(x * scale + shiftX));
    const right = Math.min(canvas.width, Math.ceil((x + width) * scale + shiftX));
    const top = Math.max(0, Math.floor(y * scale));
    const bottom = Math.min(canvas.height, Math.ceil((y + height) * scale));
    if (right > left && bottom > top) ctx.drawImage(base, left, top, right - left, bottom - top, left, top, right - left, bottom - top);
  };

  return function draw(seconds) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    for (const { x, top, bottom, width } of columns) wipe(x - width / 2 - 1, top, width + 2, bottom - top);
    wipe(WALL_X - 40, ATTACK_Y - 60, W - WALL_X + 40, 120);
    place(ctx);
    for (const column of columns) drawColumn(ctx, column, seconds, scale);
    drawAttack(ctx, seconds, colors);
  };
}

/**
 * Chạy nền trên một thẻ canvas. Trả về hàm setPlaying(true | false) để dừng hoặc chạy tiếp.
 * Tự nghỉ khi canvas ra khỏi màn hình; tab bị ẩn thì trình duyệt tự ngừng gọi khung hình.
 */
export async function startDataStream(canvas, { playing = true, at = 1.15 } = {}) {
  await Promise.all([500, 700].map((weight) => document.fonts.load(`${weight} 12px "JetBrains Mono"`)));
  let draw = buildScene(canvas);
  let seconds = at; // mở trang là thấy vệt sáng đang lao tới, không phải chờ
  let last = 0;
  let isVisible = true;
  let request = 0;
  draw(seconds);

  const loop = (now) => {
    request = requestAnimationFrame(loop);
    if (now - last < FRAME - 4) return;
    seconds += Math.min(0.1, (now - last) / 1000);
    last = now;
    draw(seconds);
  };
  const update = () => {
    cancelAnimationFrame(request);
    if (!playing || !isVisible) return;
    last = performance.now();
    request = requestAnimationFrame(loop);
  };

  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    update();
  }).observe(canvas);

  const rebuild = () => {
    draw = buildScene(canvas);
    draw(seconds);
  };
  document.addEventListener('theme:change', rebuild); // vẽ lại ngay, để hiệu ứng đổi màu chụp được hình mới
  let wait = 0;
  new ResizeObserver(() => {
    clearTimeout(wait);
    wait = setTimeout(rebuild, 120);
  }).observe(canvas);

  return function setPlaying(next) {
    playing = next;
    update();
  };
}
