'use strict';
/* 중급 모의고사 5회 유사문제 원고. 원문 30문항을 직접 보고 작성. 원장 승인 전(approval: null).
   그림과 solve() 는 같은 데이터 상수에서 만든다. */
const L = require('../lib');
const { figure, line, rect, circle, polygon, path, text, grid, digit, range, only, product } = L;

const V = (stem, answer, unit, solutionSteps, change, solve, extra) =>
  Object.assign({ text: stem, answer, solutionSteps, change, solve }, unit ? { unit } : {}, extra || {});
const Q = (no, subarea, detailType, learningPoint, original, variants) => ({ no, subarea, detailType, learningPoint, original, variants });
const sum = a => a.reduce((s, v) => s + v, 0);
const f2 = v => Math.round(v * 100) / 100;

/* ───────── 1번: 위·앞·옆에서 본 모양 ───────── */
// top: 뒤쪽 줄부터. front: 왼쪽 열부터 최고 층수. rows: 뒤쪽 줄부터 최고 층수(오른쪽 옆 그림은 앞줄이 왼쪽).
const V1 = {
  o: { top: ['110', '110', '111'], front: [2, 2, 3], rows: [2, 1, 3] },
  a: { top: ['111', '110', '110'], front: [3, 2, 1], rows: [3, 2, 1] },
  b: { top: ['1100', '1110', '0111'], front: [2, 2, 3, 1], rows: [2, 3, 1] },
  c: { top: ['110', '111', '010'], front: [2, 2, 3], rows: [2, 3, 2] }
};
function countStacks(d) {
  const R = d.top.length, C = d.front.length, H = Math.max(...d.front, ...d.rows);
  const cells = [];
  d.top.forEach((row, r) => row.split('').forEach((ch, c) => { if (ch === '1') cells.push([r, c]); }));
  const total = Math.pow(H, cells.length);
  let n = 0;
  for (let code = 0; code < total; code++) {
    const g = d.top.map(() => Array(C).fill(0));
    let k = code;
    for (const [r, c] of cells) { g[r][c] = k % H + 1; k = Math.floor(k / H); }
    const frontOk = d.front.every((h, c) => Math.max(...range(0, R - 1).map(r => g[r][c])) === h);
    if (frontOk && d.rows.every((h, r) => Math.max(...g[r]) === h)) n++;
  }
  return n;
}
function fig1(d) {
  const s = 28, gap = 36, maxH = Math.max(...d.front, ...d.rows, d.top.length);
  const widths = [d.front.length * s, d.front.length * s, d.rows.length * s];
  const W = sum(widths) + gap * 2 + 24, base = 10 + maxH * s;
  let x = 12, body = '';
  const box = (px, py) => rect(px, py, s, s, { width: 1.2 });
  d.top.forEach((row, r) => row.split('').forEach((ch, c) => { if (ch === '1') body += box(x + c * s, base - (d.top.length - r) * s); }));
  body += text(x + widths[0] / 2, base + 20, '위');
  x += widths[0] + gap;
  d.front.forEach((h, c) => range(1, h).forEach(k => { body += box(x + c * s, base - k * s); }));
  body += text(x + widths[1] / 2, base + 20, '앞');
  x += widths[1] + gap;
  d.rows.slice().reverse().forEach((h, c) => range(1, h).forEach(k => { body += box(x + c * s, base - k * s); }));
  body += text(x + widths[2] / 2, base + 20, '옆');
  return figure(W, base + 34, body, '쌓기나무를 위, 앞, 오른쪽 옆에서 본 모양');
}
const text1 = '쌓기나무로 쌓은 도형을 위와 앞, 오른쪽 옆에서 본 그림이 다음과 같습니다. 이 그림이 되도록 쌓기나무를 쌓는 방법은 모두 몇 가지인지 구하시오.';
const make1 = (d, steps, change) => V(text1, String(countStacks(d)), '가지', steps, change, () => String(countStacks(d)), { figure: fig1(d) });

/* ───────── 2번: 바둑돌 삼각형 배열 ───────── */
function stones(n, first) { // first: 맨 윗줄 색
  const c = { w: 0, b: 0 };
  for (let row = 1; row <= n; row++) c[(row % 2 === 1) === (first === 'w') ? 'w' : 'b'] += row;
  return c;
}
function findStage(more, diff) {
  const hits = range(1, 400).filter(n => { const c = stones(n, 'w'); return more === 'w' ? c.w - c.b === diff : c.b - c.w === diff; });
  return stones(only(hits, '단계'), 'w');
}
function fig2() {
  const r = 13;
  let body = '', x = 8;
  for (let n = 1; n <= 4; n++) {
    const w = n * 2 * r;
    for (let row = 1; row <= n; row++) {
      for (let i = 0; i < row; i++) {
        const cx = x + w / 2 - (row - 1) * r + i * 2 * r, cy = 112 - (n - row) * 23.5;
        body += circle(f2(cx), f2(cy), r, { fill: row % 2 ? '#fff' : '#a6a6a6', width: 1.2 });
      }
    }
    x += w + 26;
  }
  body += text(x - 2, 105, '…', { size: 18 });
  return figure(x + 18, 134, body, '흰 줄과 검은 줄이 번갈아 놓인 삼각형 모양 바둑돌 배열');
}

/* ───────── 3번: 막대 담그기 ───────── */
function stickLength(depth, overlap) { // 길이를 1cm 씩 늘려 가며 양끝에서 젖은 칸의 겹침을 센다
  const hits = range(depth, 2 * depth).filter(len => {
    let both = 0;
    for (let i = 0; i < len; i++) if (i < depth && i >= len - depth) both++;
    return both === overlap;
  });
  return only(hits, '막대 길이');
}
function stickDepth(len, overlap) {
  const hits = range(1, len).filter(depth => {
    let both = 0;
    for (let i = 0; i < len; i++) if (i < depth && i >= len - depth) both++;
    return both === overlap;
  });
  return only(hits, '물의 깊이');
}
const mcm = v => `${Math.floor(v / 100)}m ${v % 100}cm`;

/* ───────── 4번: 선분으로 나뉜 삼각형 ───────── */
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function cross(p, q, r, s) { // 직선 pq 와 직선 rs 의 교점
  const d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]);
  const t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d;
  return lerp(p, q, t);
}
function segments4(kind) {
  const A = [180, 205], B = [1203, 90], C = [1020, 720];
  const E = cross(A, [1083, 500], B, C), F = cross(B, [458, 375], C, A), D = cross(C, [843, 131], A, B);
  const P = cross(A, E, B, F), Qp = cross(B, F, C, D), S = cross(A, E, C, D);
  const outer = [[A, B], [B, C], [C, A], [A, E], [B, F], [C, D]];
  const toX = cross(P, [910, 355], Qp, S), toY = cross(Qp, [695, 372], P, S), toZ = cross(S, [790, 248], P, Qp);
  const mQS = lerp(Qp, S, 0.5), mPS = lerp(P, S, 0.5), mPQ = lerp(P, Qp, 0.5);
  const inner = {
    o: [[P, toX], [Qp, toY], [S, toZ]],
    a: [[P, toX], [Qp, toY]],
    b: [[P, mQS], [Qp, mPS], [S, mPQ]],
    c: [[P, lerp(Qp, S, 1 / 3)], [P, lerp(Qp, S, 2 / 3)]]
  }[kind];
  return outer.concat(inner);
}
function countTriangles(segs) {
  const pts = [];
  const add = p => {
    let i = pts.findIndex(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-5);
    if (i < 0) { pts.push(p); i = pts.length - 1; }
    return i;
  };
  const on = segs.map(() => new Set());
  const within = (p, a, b) => Math.abs(Math.hypot(p[0] - a[0], p[1] - a[1]) + Math.hypot(p[0] - b[0], p[1] - b[1]) - Math.hypot(a[0] - b[0], a[1] - b[1])) < 1e-5;
  segs.forEach((s, i) => {
    on[i].add(add(s[0])); on[i].add(add(s[1]));
    segs.forEach((t, j) => {
      if (j <= i) return;
      const d = (s[1][0] - s[0][0]) * (t[1][1] - t[0][1]) - (s[1][1] - s[0][1]) * (t[1][0] - t[0][0]);
      if (Math.abs(d) < 1e-7) return;
      const x = cross(s[0], s[1], t[0], t[1]);
      if (within(x, ...s) && within(x, ...t)) { const k = add(x); on[i].add(k); on[j].add(k); }
    });
  });
  const link = (a, b) => on.findIndex(s => s.has(a) && s.has(b));
  let n = 0;
  for (let a = 0; a < pts.length; a++) for (let b = a + 1; b < pts.length; b++) for (let c = b + 1; c < pts.length; c++) {
    const x = link(a, b), y = link(b, c), z = link(a, c);
    if (x >= 0 && y >= 0 && z >= 0 && !(x === y && y === z)) n++;
  }
  return n;
}
function fig4(kind, flip) {
  const segs = segments4(kind), k = 0.36;
  const map = p => {
    let x = (p[0] - 180) * k + 10, y = (p[1] - 90) * k + 10;
    if (flip.x) x = 388 - x;
    if (flip.y) y = 247 - y;
    return [f2(x), f2(y)];
  };
  let body = polygon([segs[0][0], segs[1][0], segs[2][0]].map(map), { fill: '#e4e4e4' });
  segs.forEach(s => { const a = map(s[0]), b = map(s[1]); body += line(a[0], a[1], b[0], b[1], { width: 1.3 }); });
  return figure(388, 247, body, '여러 선분으로 나뉜 삼각형');
}
const text4 = '아래 도형의 크고 작은 삼각형의 개수를 구하시오.';
const make4 = (kind, flip, steps, change) => V(text4, String(countTriangles(segments4(kind))), '개', steps, change, () => String(countTriangles(segments4(kind))), { figure: fig4(kind, flip) });

/* ───────── 5번: 양팔 저울 ───────── */
// 각 저울 [왼쪽 접시, 오른쪽 접시]. 접시는 구슬 글자 + 추 무게
const W5 = {
  o: [[['ABC'], ['', 190]], [['BCD'], ['', 158]], [['AD'], ['BC']], [['AC'], ['BD', 44]]],
  a: [[['ABC'], ['', 185]], [['BCD'], ['', 145]], [['AD'], ['BC']], [['AC'], ['BD', 56]]],
  b: [[['ABC'], ['', 225]], [['BCD'], ['', 162]], [['AD'], ['BC']], [['AC'], ['BD', 50]]],
  c: [[['ABC'], ['', 157]], [['ABD'], ['', 119]], [['AB'], ['CD']], [['AC'], ['BD', 62]]]
};
function solve5(scales, want) {
  const sols = [];
  const side = (p, w) => sum((p[0] || '').split('').filter(Boolean).map(ch => w[ch])) + (p[1] || 0);
  // 무게의 합 두 개로 후보를 줄여 가며 1g 단위 전수 확인
  for (let A = 1; A <= 150; A++) for (let B = 1; B <= 150; B++) for (let C = 1; C <= 150; C++) {
    const first = side(scales[0][0], { A, B, C, D: 0 });
    if (scales[0][0][0] === 'ABC' && first !== scales[0][1][1]) continue;
    for (let D = 1; D <= 150; D++) {
      const w = { A, B, C, D };
      if (new Set([A, B, C, D]).size === 4 && scales.every(([l, r]) => side(l, w) === side(r, w))) sols.push(w);
    }
  }
  return String(only(sols, '구슬 무게')[want]);
}
function fig5(scales) {
  let body = '';
  const pan = (cx, py, content) => {
    const beads = (content[0] || '').split('').filter(Boolean), weight = content[1];
    const wBox = weight ? 40 : 0, total = beads.length * 20 + wBox;
    let x = cx - total / 2, out = '';
    beads.forEach(ch => { out += circle(x + 10, py - 11, 9.5, { fill: '#fff', width: 1.1 }) + text(x + 10, py - 11, ch, { size: 12 }); x += 20; });
    if (weight) out += rect(x + 1, py - 21, 38, 19, { fill: '#fff', width: 1.1 }) + text(x + 20, py - 11, weight + 'g', { size: 11 });
    out += path(`M ${cx - 44} ${py - 5} L ${cx - 40} ${py} L ${cx + 40} ${py} L ${cx + 44} ${py - 5}`, { width: 1.3 });
    out += rect(cx - 3, py, 6, 13, { width: 1 });
    return out;
  };
  scales.forEach(([l, r], i) => {
    const ox = (i % 2) * 220, oy = Math.floor(i / 2) * 82;
    body += pan(ox + 58, oy + 30, l) + pan(ox + 162, oy + 30, r);
    body += line(ox + 58, oy + 43, ox + 162, oy + 43) + polygon([[ox + 110, oy + 44], [ox + 100, oy + 60], [ox + 120, oy + 60]]);
  });
  return figure(440, 150, body, '평형을 이룬 양팔 저울 네 개');
}
const text5 = ch => `무게가 다른 네 종류의 구슬이 있습니다. 각 저울들은 그림과 같이 평형을 이루고 있을 때, ${ch}구슬의 무게는 몇 g입니까?`;

/* ───────── 6번: 배차 간격 ───────── */
function lastArrival(h, m, gap, nth, travel) {
  let t = h * 60 + m;
  for (let bus = 1; bus < nth; bus++) t += gap;
  t += travel;
  const hh = Math.floor(t / 60) % 24, mm = t % 60;
  return `${hh < 12 ? '오전' : '오후'} ${hh % 12 || 12}시 ${mm}분`;
}
const clock = { answerContract: { kind: 'clock-time', format: '오전/오후 시 분' } };

/* ───────── 7번: 함께 접은 날 ───────── */
const together = (one, two, days, total) => String(only(range(0, days).filter(t => t * two + (days - t) * one === total), '함께 접은 날'));
const text7 = (a, b, d, t) => `형과 동생이 종이학을 접었습니다. 둘 중 한 명만 접은 날은 하루에 ${a}개씩, 두 명이 함께 접은 날은 하루에 ${b}개씩 접어서 ${d}일 동안 모두 ${t}개를 접었습니다. 두 사람이 함께 접은 날은 모두 며칠일까요?`;

/* ───────── 8번: 성냥개비 정삼각형 ───────── */
// down[줄] = 역삼각형의 왼쪽 위 꼭짓점 X(반 칸 단위), up = [위 꼭짓점 X, 줄]
const M8 = {
  o: [{ down: [[0, 2, 4, 6], [1, 3, 5], [2, 4]], up: [] }, { down: [[0, 2, 4], [1, 3], [0, 2], [1]], up: [[5, 1], [1, 1]] }],
  a: [{ down: [[0, 2, 4, 6], [1, 3, 5], [2, 4], [3]], up: [] }, { down: [[2, 4], [1, 3, 5], [0, 2, 4, 6], [3]], up: [] }],
  b: [{ down: [[0, 2, 4, 6], [1, 3, 5], [4]], up: [] }, { down: [[2], [1, 3], [0, 2, 4], [1, 3]], up: [] }],
  c: [{ down: [[0, 2, 4, 6, 8], [1, 3, 5, 7], [2, 4]], up: [] }, { down: [[2, 4], [1, 3, 5], [0, 2, 4, 6], [1, 5]], up: [] }]
};
const ekey = (a, b) => [a.join(','), b.join(',')].sort().join('|');
function matches(shape) {
  const set = new Map();
  const add = (a, b) => set.set(ekey(a, b), [a, b]);
  shape.down.forEach((row, r) => row.forEach(x => { add([x, r], [x + 2, r]); add([x, r], [x + 1, r + 1]); add([x + 2, r], [x + 1, r + 1]); }));
  shape.up.forEach(([x, r]) => { add([x - 1, r + 1], [x + 1, r + 1]); add([x, r], [x - 1, r + 1]); add([x, r], [x + 1, r + 1]); });
  return set;
}
function equilateral(shape) {
  const edges = matches(shape);
  const has = (a, b) => edges.has(ekey(a, b));
  const side = (p, dx, dy, k) => range(0, k - 1).every(i => has([p[0] + dx * i, p[1] + dy * i], [p[0] + dx * (i + 1), p[1] + dy * (i + 1)]));
  let n = 0;
  for (let k = 1; k <= 6; k++) for (let x = -4; x <= 14; x++) for (let y = 0; y <= 6; y++) {
    const p = [x, y];
    if (side(p, 2, 0, k) && side(p, 1, 1, k) && side([x + 2 * k, y], -1, 1, k)) n++;
    if (side(p, 1, 1, k) && side(p, -1, 1, k) && side([x - k, y + k], 2, 0, k)) n++;
  }
  return n;
}
function solve8(key) {
  const [g, n] = M8[key];
  if (matches(g).size !== matches(n).size) throw new Error('성냥개비 수가 다릅니다');
  return String(Math.abs(equilateral(g) - equilateral(n)));
}
function fig8(key) {
  const u = 19, h = 33;
  let body = '', left = 10, maxY = 0;
  M8[key].forEach((shape, i) => {
    const edges = [...matches(shape).values()];
    const xs = edges.flat().map(p => p[0]), minX = Math.min(...xs), wide = (Math.max(...xs) - minX) * u;
    edges.forEach(([a, b]) => {
      const p = [left + (a[0] - minX) * u, 32 + a[1] * h], q = [left + (b[0] - minX) * u, 32 + b[1] * h];
      const s = lerp(p, q, 0.08), e = lerp(p, q, 0.92);
      body += line(f2(s[0]), f2(s[1]), f2(e[0]), f2(e[1]), { width: 3, stroke: '#8a8a8a' });
      body += circle(f2(e[0]), f2(e[1]), 3.2, { fill: '#c9644c', stroke: '#8c3f2e', width: 0.7 });
      maxY = Math.max(maxY, p[1], q[1]);
    });
    body += text(left + wide / 2, 12, ['㉮', '㉯'][i], { size: 16 });
    left += wide + 34;
  });
  return figure(left - 24, maxY + 10, body, '성냥개비로 만든 도형 ㉮와 ㉯');
}
const text8 = n => `똑같은 성냥개비를 각각 ${n}개씩 사용하여 도형 ㉮와 ㉯를 만들었습니다. 도형 ㉮와 ㉯에서 각각 찾을 수 있는 크고 작은 정삼각형의 개수의 차는 몇 개입니까?`;
const make8 = (key, steps, change) => V(text8(matches(M8[key][0]).size), solve8(key), '개', steps, change, () => solve8(key), { figure: fig8(key) });

/* ───────── 9번: 달력 ───────── */
const WEEK = ['일', '월', '화', '수', '목', '금', '토'];
function firstWeekday(total, wanted) {
  const answers = new Set();
  for (let startDay = 0; startDay < 7; startDay++) {
    const dayOf = d => (startDay + d - 1) % 7;
    for (let s = 1; s + 6 <= 31; s++) {
      if (dayOf(s) !== 0 || sum(range(s, s + 6)) !== total) continue;
      answers.add(range(1, 7).find(d => dayOf(d) === wanted));
    }
  }
  return String(only([...answers], '날짜'));
}
const text9 = (m, t, w) => `어느 해 ${m}월의 달력에서 일요일부터 토요일까지 1주일 간의 날짜의 합을 구했더니 ${t}${[2, 4, 5, 9].includes(t % 10) ? '였습니다' : '이었습니다'}. ${m}월의 첫 번째 ${w}요일의 날짜를 구하시오.`;

/* ───────── 10번: 세 가지 좋아하는 과일 ───────── */
const F10 = {
  o: { total: 32, apple: 16, pear: 16, grape: 11, ag: 5, gOnly: 5, pOnly: 8, all: 3 },
  a: { total: 40, apple: 20, pear: 18, grape: 17, ag: 8, gOnly: 6, pOnly: 7, all: 4 },
  b: { total: 35, apple: 19, pear: 15, grape: 14, ag: 7, gOnly: 4, pOnly: 5, all: 2 },
  c: { total: 45, apple: 24, pear: 21, grape: 19, ag: 9, gOnly: 7, pOnly: 9, all: 4 }
};
function appleOnly(d) {
  const sols = [];
  for (let a = 0; a <= d.total; a++) for (let ap = 0; ap <= d.total; ap++) for (let ag = 0; ag <= d.total; ag++) for (let pg = 0; pg <= d.total; pg++) {
    const apple = a + ap + ag + d.all, pear = d.pOnly + ap + pg + d.all, grape = d.gOnly + ag + pg + d.all;
    const union = a + d.pOnly + d.gOnly + ap + ag + pg + d.all;
    if (apple === d.apple && pear === d.pear && grape === d.grape && ag + d.all === d.ag && union <= d.total) sols.push(a);
  }
  return String(only(sols, '사과만'));
}
const text10 = d => `어느 반 학생 ${d.total}명에게 사과, 배, 포도 중에서 좋아하는 과일을 조사하였습니다. 사과를 좋아하는 학생은 ${d.apple}명, 배를 좋아하는 학생은 ${d.pear}명, 포도를 좋아하는 학생은 ${d.grape}명이었습니다. 또 사과와 포도를 좋아하는 학생은 ${d.ag}명, 포도만 좋아하는 학생은 ${d.gOnly}명, 배만 좋아하는 학생은 ${d.pOnly}명, 세 가지를 모두 좋아하는 학생은 ${d.all}명이었습니다. 사과만 좋아하는 학생은 몇 명일까요?`;
const make10 = (d, steps, change) => V(text10(d), appleOnly(d), '명', steps, change, () => appleOnly(d));

/* ───────── 11번: 거리표 ───────── */
const PLACE = ['가', '나', '다', '라', '마'];
// 거리 단위 m. [앞 장소, 뒤 장소, 거리]
const T11 = {
  o: { given: [[0, 1, 2830], [2, 3, 3480], [0, 4, 10210], [2, 4, 6188]], star: [0, 2], ask: [1, 2] },
  a: { given: [[0, 1, 3750], [2, 3, 2960], [0, 4, 12400], [2, 4, 5083]], star: [0, 2], ask: [1, 2] },
  b: { given: [[0, 1, 2460], [2, 3, 3700], [0, 4, 11050], [3, 4, 2835]], star: [0, 2], ask: [1, 2] },
  c: { given: [[0, 2, 5320], [1, 3, 6145], [0, 3, 8900], [0, 4, 11400]], star: null, ask: [1, 2] }
};
const km = m => String(m / 1000);
function solve11(d) { // 가를 0 으로 놓고 알 수 있는 위치부터 차례로 채운다
  const pos = [0, null, null, null, null];
  for (let pass = 0; pass < 6; pass++) for (const [i, j, v] of d.given) {
    if (pos[i] !== null && pos[j] === null) pos[j] = pos[i] + v;
    else if (pos[j] !== null && pos[i] === null) pos[i] = pos[j] - v;
    else if (pos[i] !== null && pos[j] !== null && pos[j] - pos[i] !== v) throw new Error('거리 조건이 모순입니다');
  }
  const [i, j] = d.ask;
  if (pos[i] === null || pos[j] === null || !pos.every((p, k) => k === 0 || p === null || pos[k - 1] === null || p > pos[k - 1])) throw new Error('거리가 정해지지 않습니다');
  return km(pos[j] - pos[i]);
}
function fig11(d) {
  const w = 56, h = 28, x0 = 14, y0 = 12;
  let body = '';
  const value = new Map(d.given.map(([i, j, v]) => [j + ',' + i, (v / 1000).toString()]));
  if (d.star) value.set(d.star[1] + ',' + d.star[0], '☆');
  for (let r = 0; r < 5; r++) for (let c = 0; c <= Math.min(r + 1, 4); c++) {
    body += rect(x0 + c * w, y0 + r * h, w, h, { width: 1.1 });
    const label = c === r ? PLACE[r] : value.get(r + ',' + c);
    if (label) body += text(x0 + c * w + w / 2, y0 + r * h + h / 2, label, { size: 14 });
  }
  body += text(x0 + 4 * w + 10, y0 + 12, '(단위 : km)', { size: 13 });
  return figure(x0 + 5 * w + 14, y0 + 5 * h + 10, body, '가, 나, 다, 라, 마 사이의 거리를 나타낸 계단 모양 표');
}
const road = '곧게 뻗은 한 길을 따라 가, 나, 다, 라, 마가 이 순서대로 있습니다. 다음 표는 이 장소들 사이의 거리를 나타낸 것입니다.';

/* ───────── 12번: 쌓기나무 최대·최소 ───────── */
const B12 = {
  o: { top: ['1111111', '0001000', '0001000', '0001000'], h: 3 },
  a: { top: ['11111', '00100', '00100'], h: 4 },
  b: { top: ['00100', '11111', '00100', '00100'], h: 5 },
  c: { top: ['0000010', '1111111', '0100000', '0100000'], h: 4 }
};
function minMax12(d) {
  const R = d.top.length, C = d.top[0].length, cells = [];
  d.top.forEach((row, r) => row.split('').forEach((ch, c) => { if (ch === '1') cells.push([r, c]); }));
  let lo = Infinity, hi = 0;
  const colMax = Array(C).fill(0), rowMax = Array(R).fill(0);
  const walk = (i, total, cols, rows) => {
    if (i === cells.length) {
      if (cols.every(v => v === d.h) && rows.every(v => v === d.h)) { lo = Math.min(lo, total); hi = Math.max(hi, total); }
      return;
    }
    const [r, c] = cells[i];
    for (let k = 1; k <= d.h; k++) {
      const pc = cols[c], pr = rows[r];
      cols[c] = Math.max(pc, k); rows[r] = Math.max(pr, k);
      walk(i + 1, total + k, cols, rows);
      cols[c] = pc; rows[r] = pr;
    }
  };
  walk(0, 0, colMax, rowMax);
  return String(lo + hi);
}
function fig12(d) {
  const s = 21, gap = 22, R = d.top.length, C = d.top[0].length;
  let body = '', x = 8;
  const base = 8 + Math.max(R, d.h) * s;
  d.top.forEach((row, r) => row.split('').forEach((ch, c) => { if (ch === '1') body += rect(x + c * s, 8 + r * s, s, s, { width: 1.1 }); }));
  body += text(x + C * s / 2, base + 18, '〈위〉', { size: 13 });
  x += C * s + gap;
  body += grid(x, base - d.h * s, C, d.h, s, { width: 1.1 }) + text(x + C * s / 2, base + 18, '〈앞〉', { size: 13 });
  x += C * s + gap;
  body += grid(x, base - d.h * s, R, d.h, s, { width: 1.1 }) + text(x + R * s / 2, base + 18, '〈옆〉', { size: 13 });
  return figure(x + R * s + 8, base + 32, body, '쌓기나무를 위, 앞, 옆에서 본 모양');
}
const text12 = '다음은 쌓기나무를 위, 앞, 옆에서 본 그림입니다. 쌓기나무의 개수가 가장 많을 때와 가장 적을 때의 개수의 합을 구하시오.';
const make12 = (d, steps, change) => V(text12, minMax12(d), '개', steps, change, () => minMax12(d), { figure: fig12(d) });

/* ───────── 13번: 같은 숫자가 두 번 이상 ───────── */
function repeated(from, to, allowed, odd) {
  let n = 0;
  for (let v = from; v <= to; v++) {
    const d = String(v).split('');
    if (allowed && !d.every(c => allowed.includes(c))) continue;
    if (odd && v % 2 === 0) continue;
    if (new Set(d).size < d.length) n++;
  }
  return String(n);
}

/* ───────── 14번: 겹친 원과 정삼각형 ───────── */
function triangles14(n) { // 반지름을 1 로 놓고 중심 0..n 인 원의 교점 좌표를 구한다
  const pts = [];
  const add = (x, y) => { if (x >= -1e-9 && x <= n + 1e-9 && !pts.some(p => Math.hypot(p[0] - x, p[1] - y) < 1e-6)) pts.push([x, y]); };
  for (let i = 0; i <= n; i++) {
    add(i, 0);
    for (let j = i + 1; j <= n; j++) {
      const d = j - i;
      if (d > 2) continue;
      const h = Math.sqrt(Math.max(0, 1 - d * d / 4));
      add((i + j) / 2, h); add((i + j) / 2, -h);
    }
  }
  const near = (a, b) => Math.abs(Math.hypot(a[0] - b[0], a[1] - b[1]) - 1) < 1e-6;
  const drawn = (a, b) => { // 길이 1 인 선분을 곧게 이어 갈 수 있는지
    const len = Math.hypot(a[0] - b[0], a[1] - b[1]), k = Math.round(len);
    if (k < 1 || Math.abs(len - k) > 1e-6) return false;
    const slope = Math.abs(b[1] - a[1]) / len;
    if (Math.min(slope, Math.abs(slope - Math.sqrt(3) / 2)) > 1e-6) return false;
    return range(0, k - 1).every(i => {
      const p = lerp(a, b, i / k), q = lerp(a, b, (i + 1) / k);
      return [p, q].every(z => pts.some(w => Math.hypot(w[0] - z[0], w[1] - z[1]) < 1e-6)) && near(p, q);
    });
  };
  let count = 0;
  for (let a = 0; a < pts.length; a++) for (let b = a + 1; b < pts.length; b++) for (let c = b + 1; c < pts.length; c++) {
    const s = [[a, b], [b, c], [a, c]].map(([i, j]) => Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]));
    if (Math.abs(s[0] - s[1]) < 1e-6 && Math.abs(s[1] - s[2]) < 1e-6 && drawn(pts[a], pts[b]) && drawn(pts[b], pts[c]) && drawn(pts[a], pts[c])) count++;
  }
  return String(count);
}
function fig14(n) {
  const r = 36, x0 = r + 20, y = r + 8, h = r * Math.sqrt(3) / 2;
  let body = '';
  for (let i = 0; i < 3; i++) body += `<circle cx="${x0 + i * r}" cy="${y}" r="${r}" fill="#d9d9d9" fill-opacity="0.55" stroke="#999" stroke-width="1"/>`;
  const up = i => [x0 + (i + 0.5) * r, f2(y - h)], dn = i => [x0 + (i + 0.5) * r, f2(y + h)], mid = i => [x0 + i * r, y];
  const seg = (a, b) => line(a[0], a[1], b[0], b[1], { width: 1.2 });
  for (let i = 0; i < 3; i++) body += seg(mid(i), up(i)) + seg(up(i), mid(i + 1)) + seg(mid(i), dn(i)) + seg(dn(i), mid(i + 1));
  body += seg(up(0), up(2)) + seg(dn(0), dn(2)) + seg(mid(0), mid(n));
  body += text(x0 - 10, y, 'ㄱ', { size: 14 }) + text(x0 + n * r + 11, y, 'ㄴ', { size: 14 });
  return figure(Math.max(x0 + n * r + 24, x0 + 3 * r + 24), 2 * r + 16, body, '선분 ㄱㄴ 위에 겹쳐 그린 원과 교점을 이은 삼각형의 일부');
}
const text14 = (r, len) => `다음 그림과 같이 선분 ㄱㄴ 위에 원의 중심을 잡아 반지름이 ${r} cm인 원을 ${r} cm씩 겹쳐 그리고, 원과 원이 만난 점을 이어 삼각형을 그리려고 합니다. 선분 ㄱㄴ의 길이가 ${len} cm일 때 그릴 수 있는 원을 모두 그린 후 삼각형을 그리면, 그려진 크고 작은 정삼각형은 모두 몇 개입니까?`;
const make14 = (r, len, steps, change) => V(text14(r, len), triangles14(len / r), '개', steps, change, () => triangles14(len / r), { figure: fig14(len / r) });

/* ───────── 15번: 삼각기둥 쌓기 ───────── */
// 위에서 본 네 조각(뒤쪽 +y). 순서: 위(T), 왼쪽(L), 가운데(C), 오른쪽(R)
const PIECE = [[[1, 1], [3, 1], [2, 2]], [[0, 0], [2, 0], [1, 1]], [[1, 1], [3, 1], [2, 0]], [[2, 0], [4, 0], [3, 1]]];
const VIEW = {
  front: { map: p => [p[0], -p[1]], samples: [0.5, 1.5, 2.5, 3.5] },
  side: { map: p => [p[1] - p[0], p[0] + p[1]], samples: [-3.5, -2.5, -1.5, -0.5] }
};
const FACE = Object.fromEntries(Object.entries(VIEW).map(([name, view]) => [name, view.samples.map(u => PIECE.map((poly, pi) => {
  let best = null;
  poly.forEach((p, ei) => {
    const a = view.map(p), b = view.map(poly[(ei + 1) % 3]);
    if (Math.abs(a[0] - b[0]) < 1e-9 || u < Math.min(a[0], b[0]) || u > Math.max(a[0], b[0])) return;
    const depth = a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]);
    if (!best || depth > best.depth) best = { depth, id: pi + ':' + ei };
  });
  return best;
}))]));
function levelFaces(name, heights, level) { // 한 층에서 보이는 면을 왼쪽부터
  return FACE[name].map(column => {
    let best = null;
    column.forEach((hit, pi) => { if (hit && heights[pi] >= level && (!best || hit.depth > best.depth)) best = hit; });
    return best ? best.id : '-';
  });
}
function levelCells(name, heights, level) { // 그림에 실제로 그려지는 칸 [시작, 끝]. 면의 이름이 아니라 보이는 경계만 남긴다
  const faces = levelFaces(name, heights, level), cells = [];
  let start = 0;
  faces.forEach((id, i) => {
    if (i < faces.length - 1 && faces[i + 1] === id) return;
    if (id !== '-') cells.push([start, i + 1]);
    start = i + 1;
  });
  return cells;
}
const signature = heights => JSON.stringify(['front', 'side'].map(n => range(1, 8).map(k => levelCells(n, heights, k))));
function solve15(heights) {
  const target = signature(heights);
  const hits = product([range(1, 8), range(1, 8), range(1, 8), range(1, 8)]).filter(h => signature(h) === target);
  return String(sum(only(hits, '층수 배치')));
}
function fig15(heights) {
  const W = 440;
  let body = '';
  // 보기: 직각이등변삼각형을 밑면으로 하는 각기둥
  const bx = 160, bw = 112, apexUp = 42, ph = 66, ty = 64;
  const bl = [bx, ty], br = [bx + bw, ty], ba = [bx + bw / 2, ty - apexUp];
  body += rect(10, 12, W - 20, 138, { stroke: '#888', width: 1 });
  body += rect(W / 2 - 24, 4, 48, 17, { fill: '#fff', stroke: '#888', width: 1 }) + text(W / 2, 12.5, '보기', { size: 12 });
  body += polygon([bl, br, ba]);
  body += line(bl[0], bl[1], bl[0], ty + ph) + line(br[0], br[1], br[0], ty + ph) + line(bx, ty + ph, bx + bw, ty + ph);
  const bapex = [ba[0], ba[1] + ph];
  body += line(ba[0], ba[1], bapex[0], bapex[1], { dash: '4 3' }) + line(bl[0], ty + ph, bapex[0], bapex[1], { dash: '4 3' }) + line(br[0], ty + ph, bapex[0], bapex[1], { dash: '4 3' });
  body += path(`M ${ba[0] - 8} ${ba[1] + 6} L ${ba[0]} ${ba[1] + 12} L ${ba[0] + 8} ${ba[1] + 6}`, { width: 1 });
  // (가) 위에서 본 그림
  const lh = 36, u = 30;
  const base = 180 + Math.max(...heights) * lh;
  const gx = 14, gy = base - 90;
  const T = p => [gx + p[0] * u, gy - p[1] * u];
  PIECE.forEach(poly => { body += polygon(poly.map(T), { width: 1.2 }); });
  const mark = (v, a, b) => {
    const dir = p => { const dx = p[0] - v[0], dy = p[1] - v[1], len = Math.hypot(dx, dy); return [dx / len * 6, dy / len * 6]; };
    const m = dir(a), n = dir(b);
    return path(`M ${f2(v[0] + m[0])} ${f2(v[1] + m[1])} L ${f2(v[0] + m[0] + n[0])} ${f2(v[1] + m[1] + n[1])} L ${f2(v[0] + n[0])} ${f2(v[1] + n[1])}`, { width: 0.9 });
  };
  body += mark(T([2, 2]), T([1, 1]), T([3, 1])) + mark(T([1, 1]), T([0, 0]), T([2, 0])) + mark(T([2, 0]), T([1, 1]), T([3, 1])) + mark(T([3, 1]), T([2, 0]), T([4, 0]));
  body += L.arrow(gx + 2 * u, gy + 28, gx + 2 * u, gy + 6, { head: 6, width: 1 }) + text(gx + 2 * u, gy + 40, '앞', { size: 13 });
  body += L.arrow(gx + 3 * u + 27, gy - u - 27, gx + 3 * u + 5, gy - u - 5, { head: 6, width: 1 }) + text(gx + 3 * u + 34, gy - u - 34, '옆', { size: 13 });
  // (나) 앞, (다) 옆
  const draw = (name, x0, unit) => {
    let out = '';
    range(1, 8).forEach(k => levelCells(name, heights, k).forEach(([from, to]) => {
      out += rect(x0 + from * unit, base - k * lh, (to - from) * unit, lh, { width: 1.2 });
    }));
    return out;
  };
  body += draw('front', 192, 28) + draw('side', 346, 19);
  const cap = (x, a, b) => text(x, base + 18, a, { size: 13 }) + text(x, base + 36, b, { size: 13 });
  body += cap(gx + 2 * u, '(가)', '위에서 본 그림') + cap(192 + 56, '(나)', '앞에서 본 그림') + cap(346 + 38, '(다)', '옆에서 본 그림');
  body += rect(6, 162, W - 12, base + 50 - 162, { stroke: '#888', width: 1 });
  return figure(W, base + 56, body, '각기둥 보기와 위, 앞, 옆에서 본 그림');
}
const text15 = '보기의 각기둥을 여러 개 쌓아서 만든 입체도형이 있습니다. 이 입체도형을 위에서 내려다본 그림이 (가)이고, (나)와 (다)는 앞과 옆에서 본 그림입니다. 각기둥은 모두 몇 개일까요?';
const make15 = (h, steps, change) => V(text15, solve15(h), '개', steps, change, () => solve15(h), { figure: fig15(h) });

/* ───────── 16번: 크고 작은 정사각형 ───────── */
function squaresIn(n) {
  let c = 0;
  for (let k = 1; k <= n; k++) for (let x = 0; x + k <= n; x++) for (let y = 0; y + k <= n; y++) c++;
  return c;
}
function closestGrid(target) {
  const gaps = range(1, 30).map(n => ({ n, gap: Math.abs(squaresIn(n) - target) }));
  const best = Math.min(...gaps.map(g => g.gap));
  const n = only(gaps.filter(g => g.gap === best), '칸 수').n;
  return String(n * n);
}
const fig16 = n => figure(n * 40 + 16, n * 40 + 16, grid(8, 8, n, n, 40), `가로 ${n}칸, 세로 ${n}칸인 정사각형 모눈`);
const text16 = (n, t) => `아래 그림과 같이 작은 정사각형 ${n * n}개로 그린 도형에서 크고 작은 정사각형의 개수는 ${squaresIn(n)}개입니다. 같은 방법으로 큰 정사각형을 만들 때, 크고 작은 정사각형의 개수가 ${t}개에 가장 가까우려면 작은 정사각형 몇 개로 만들어야 하는지 구하시오.`;
const make16 = (n, t, steps, change) => V(text16(n, t), closestGrid(t), '개', steps, change, () => closestGrid(t), { figure: fig16(n) });

/* ───────── 17번: 주머니 속 동전 ───────── */
const Q17 = {
  a: { coins: 15, asks: [['B', 'A'], ['C', 'B']] },
  b: { coins: 14, asks: [['A', 'B'], ['B', 'C']] },
  c: { coins: 13, asks: [['C', 'A'], ['B', 'C']] }
};
function solve17(d) { // asks: [[많은 주머니, 적은 주머니]]
  let n = 0;
  for (let A = 1; A < d.coins; A++) for (let B = 1; B < d.coins; B++) {
    const v = { A, B, C: d.coins - A - B };
    if (v.C >= 1 && d.asks.every(([more, less]) => v[more] > v[less])) n++;
  }
  return String(n);
}
function fig17(d) {
  const [[m1, l1], [m2, l2]] = d.asks;
  const rows = [
    '동생 : "비어 있는 주머니가 있어?"',
    '형    : "아니, 없어."',
    `동생 : "${m1}주머니와 ${l1}주머니 중 어느 쪽 동전이 더 많아?"`,
    `형    : "${m1}주머니의 동전 개수가 ${l1}주머니의 동전 개수보다 많아."`,
    `동생 : "${m2}주머니의 동전 개수는 ${l2}주머니의 동전 개수보다 많아?"`,
    '형    : "응."'
  ];
  let body = rect(4, 4, 412, 160, { width: 1.2 });
  rows.forEach((s, i) => { body += text(18, 25 + i * 24, s, { size: 13.5, anchor: 'start' }); });
  return figure(420, 168, body, '형과 동생의 대화 상자');
}
const text17 = n => `형과 동생이 주머니 세 개에 동전을 나누어 담고 그 개수를 맞히는 놀이를 하고 있습니다. 형이 ${n}개의 동전을 A, B, C 세 주머니에 나누어 넣은 다음, 동생의 질문에 아래와 같이 답해 주었습니다. 형의 답을 듣고 동생이 예상할 수 있는 경우는 모두 몇 가지일까요?`;
const make17 = (d, steps, change) => V(text17(d.coins), solve17(d), '가지', steps, change, () => solve17(d), { figure: fig17(d) });

/* ───────── 18번: 시침과 분침의 직각 ───────── */
function rightAngles(from, to) { // from, to: 자정부터의 분. 시간을 1/11분 단위로 하나씩 확인
  if (to < from) to += 1440;
  let n = 0;
  for (let u = from * 11; u <= to * 11; u++) {
    const half = u % 720; // 두 바늘 사이 각(반 도 단위)
    if (half === 180 || half === 540) n++;
  }
  return String(n);
}

/* ───────── 19번: 네 변 위의 점으로 만든 삼각형 ───────── */
const P19 = { o: [3, 2, 3, 2], a: [4, 2, 3, 1], b: [3, 3, 4, 2], c: [4, 2, 2, 3] }; // 위, 오른쪽, 아래, 왼쪽
function sidePoints(counts) {
  const W = 12, H = 6, out = [];
  counts.forEach((n, side) => range(1, n).forEach(i => {
    const t = i / (n + 1);
    out.push({ side, p: [[W * t, 0], [W, H * t], [W * (1 - t), H], [0, H * (1 - t)]][side] });
  }));
  return out;
}
function solve19(counts) {
  const pts = sidePoints(counts);
  let n = 0;
  for (let a = 0; a < pts.length; a++) for (let b = a + 1; b < pts.length; b++) for (let c = b + 1; c < pts.length; c++) {
    const [p, q, r] = [pts[a], pts[b], pts[c]];
    const area = (q.p[0] - p.p[0]) * (r.p[1] - p.p[1]) - (q.p[1] - p.p[1]) * (r.p[0] - p.p[0]);
    if (new Set([p.side, q.side, r.side]).size === 3 && Math.abs(area) > 1e-9) n++;
  }
  return String(n);
}
function fig19(counts) {
  const k = 20, x0 = 34, y0 = 30, names = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ';
  let body = rect(x0, y0, 12 * k, 6 * k, { width: 1.2 });
  sidePoints(counts).forEach((d, i) => {
    const x = f2(x0 + d.p[0] * k), y = f2(y0 + d.p[1] * k);
    const off = [[0, -15], [15, 0], [0, 16], [-15, 0]][d.side];
    body += circle(x, y, 3, { fill: '#111' }) + text(x + off[0], y + off[1], names[i], { size: 14 });
  });
  return figure(12 * k + 68, 6 * k + 60, body, '네 변 위에 점이 찍힌 직사각형');
}
const text19 = n => `다음 그림과 같이 직사각형의 네 변 위에 ${n}개의 점이 있습니다. 이 점들 중 서로 다른 변 위의 세 개의 점을 꼭짓점으로 하여 만들 수 있는 삼각형은 모두 몇 개인지 구하시오.`;
const make19 = (c, steps, change) => V(text19(sum(c)), solve19(c), '개', steps, change, () => solve19(c), { figure: fig19(c) });

/* ───────── 20번: 점을 이은 정사각형 ───────── */
// 모눈 7×6. 각 줄(위에서 1~5번째 가로선)의 점이 놓인 세로선 번호
const D20 = {
  o: [[4, 5, 6], [3, 4, 5, 6], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5], [1, 2, 3]],
  a: [[2, 3], [1, 2, 3, 4], [1, 2, 3, 4, 5], [2, 3, 4, 5, 6], [3, 4, 5]],
  b: [[1, 2, 3, 4], [1, 2, 3, 4], [2, 3, 4, 5], [3, 4, 5, 6], [5, 6]],
  c: [[2, 3, 4], [1, 2, 3, 4, 5], [2, 3, 4, 5], [2, 3, 4], [3]]
};
const dots20 = rows => rows.flatMap((xs, i) => xs.map(x => [x, i + 1]));
function solve20(rows) { // 네 점을 모두 골라 변 4개와 대각선 2개의 길이로 판정
  const p = dots20(rows);
  let n = 0;
  const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
  for (let a = 0; a < p.length; a++) for (let b = a + 1; b < p.length; b++) for (let c = b + 1; c < p.length; c++) for (let d = c + 1; d < p.length; d++) {
    const q = [p[a], p[b], p[c], p[d]];
    const s = [d2(q[0], q[1]), d2(q[0], q[2]), d2(q[0], q[3]), d2(q[1], q[2]), d2(q[1], q[3]), d2(q[2], q[3])].sort((x, y) => x - y);
    if (s[0] > 0 && s[0] === s[3] && s[4] === s[5] && s[4] === 2 * s[0]) n++;
  }
  return String(n);
}
function fig20(rows) {
  const s = 32;
  let body = grid(10, 10, 7, 6, s, { width: 0.9, stroke: '#777' });
  dots20(rows).forEach(([x, y]) => { body += circle(10 + x * s, 10 + y * s, 4, { fill: '#000', stroke: '#000' }); });
  return figure(7 * s + 20, 6 * s + 20, body, '모눈종이 위에 찍은 점');
}
const text20 = n => `다음은 모눈종이 위에 ${n}개의 점을 찍은 것입니다. 각 점을 꼭짓점으로 하여 그릴 수 있는 정사각형은 모두 몇 개인지 구하시오.`;
const make20 = (rows, steps, change) => V(text20(dots20(rows).length), solve20(rows), '개', steps, change, () => solve20(rows), { figure: fig20(rows) });

/* ───────── 21번: 타일 덮기 ───────── */
const K21 = {
  a: { tiles: ['A', 'BC'], len: 7 },
  b: { tiles: ['A', 'BCD'], len: 8 },
  c: { tiles: ['BC', 'DEF'], len: 9 }
};
function solve21(d) { // 실제 글자 배열을 만들어 서로 다른 것만 센다
  const forms = d.tiles.flatMap(t => [t, t.split('').reverse().join('')]);
  const seen = new Set();
  const walk = (s, n) => {
    if (n === d.len) { seen.add(s); return; }
    forms.forEach(f => { if (n + f.length <= d.len) walk(s + f + '|', n + f.length); });
  };
  walk('', 0);
  return String(seen.size);
}
function fig21(d) {
  // 글자마다 색을 다르게 해 뒤집은 타일이 구별되게 한다(원문처럼 칸마다 다른 색).
  const s = 36, fills = { A: '#d9b3dc', B: '#f6a866', C: '#b7c9ee', D: '#b9dcae', E: '#f6df8a', F: '#f2b3b3' };
  let body = '', x = 14;
  d.tiles.forEach((t, i) => {
    t.split('').forEach((ch, j) => { body += rect(x + j * s, 10, s, s, { fill: fills[ch] }) + text(x + j * s + s / 2, 10 + s / 2, ch, { size: 17 }); });
    x += t.length * s + 34;
  });
  body += grid(14, 70, d.len, 1, s);
  return figure(Math.max(x, d.len * s + 28), 70 + s + 10, body, '두 종류의 타일과 바닥');
}
const text21 = d => `다음 그림과 같이 두 종류의 타일을 사용하여 바닥을 덮으려고 합니다. ${d.len}×1 크기의 바닥을 덮을 수 있는 방법은 모두 몇 가지인지 구하시오. (단, 타일을 뒤집을 수도 있습니다.)`;
const make21 = (d, steps, change) => V(text21(d), solve21(d), '가지', steps, change, () => solve21(d), { figure: fig21(d) });

/* ───────── 22번: 비둘기집 ───────── */
function biggestGroup(books, students) {
  const pairs = [];
  for (let i = 0; i < books; i++) for (let j = i + 1; j < books; j++) pairs.push(0);
  for (let s = 0; s < students; s++) pairs[pairs.indexOf(Math.min(...pairs))]++;
  return String(Math.max(...pairs));
}
const text22 = (b, s) => `어느 반에서 선생님이 ${b}권의 책 중에서 2권의 책을 읽고 그 내용을 발표하는 숙제를 내 주었습니다. 이때 읽고 싶은 2권의 책이 모두 같은 학생들끼리는 모둠을 만들어 숙제를 하게 하였습니다. 이 반에 ${s}명의 학생이 있을 때, 학생 수가 가장 많은 모둠에는 적어도 몇 명의 학생이 있는지 구하시오.`;
const make22 = (b, s, steps, change) => V(text22(b, s), biggestGroup(b, s), '명', steps, change, () => biggestGroup(b, s));

/* ───────── 23번: 조별 리그와 토너먼트 ───────── */
const C23 = {
  o: { groups: 5, size: 8, up: 1 },
  a: { groups: 6, size: 8, up: 1 },
  b: { groups: 7, size: 6, up: 1 },
  c: { groups: 4, size: 9, up: 2 }
};
function games(d) {
  let n = 0;
  for (let g = 0; g < d.groups; g++) for (let i = 0; i < d.size; i++) for (let j = i + 1; j < d.size; j++) n++;
  let teams = d.groups * d.up;
  while (teams > 1) { const played = Math.floor(teams / 2); n += played; teams -= played; }
  return String(n);
}
function fig23(d) {
  const names = 'ABCDEFG'.slice(0, d.groups).split('').join(', ');
  const rows = [
    `· ${d.size}개 팀씩 ${d.groups}개의 조 ${names}로 나눈다.`,
    '· 같은 조에 속한 팀끼리 한 번씩 경기를 하여 순위를 정한다.',
    d.up === 1 ? '· 각 조의 1위 팀끼리 하는 경기는 토너먼트 방식으로' : '· 각 조의 1위와 2위 팀끼리 하는 경기는 토너먼트 방식으로',
    '  우승팀을 정한다.'
  ];
  let body = rect(4, 4, 392, 116, { rx: 20, width: 1.2 });
  rows.forEach((s, i) => { body += text(i === 3 ? 30 : 20, 28 + i * 23, s.trim(), { size: 14, anchor: 'start' }); });
  return figure(400, 124, body, '대회의 경기 방법을 적은 상자');
}
const text23 = d => `${d.groups * d.size}개의 팀이 참가하는 축구 대회에서 다음과 같은 방법으로 경기를 하여 우승팀을 정하기로 하였습니다. 경기를 모두 몇 번 해야 하는지 구하시오.`;
const make23 = (d, steps, change) => V(text23(d), games(d), '번', steps, change, () => games(d), { figure: fig23(d) });

/* ───────── 24번: 성냥개비 정육면체 ───────── */
function cubeRow(limit) { // 정육면체를 하나씩 붙이며 서로 다른 모서리를 모은다
  let best = null;
  for (let n = 1; n <= 80; n++) {
    const edges = new Set();
    for (let k = 0; k < n; k++) {
      const v = product([[k, k + 1], [0, 1], [0, 1]]);
      v.forEach(a => v.forEach(b => {
        const diff = [0, 1, 2].filter(i => a[i] !== b[i]);
        if (diff.length === 1 && a[diff[0]] < b[diff[0]]) edges.add(a.join(',') + '|' + diff[0]);
      }));
    }
    if (edges.size <= limit) best = { n, edges: [...edges], used: edges.size };
  }
  return best;
}
function axisCount(limit, axis) {
  const row = cubeRow(limit);
  if (row.used !== limit) throw new Error('성냥개비가 남습니다');
  return String(row.edges.filter(e => e.endsWith('|' + axis)).length);
}
function fig24() {
  const s = 56, dx = 30, dy = -28, x0 = 16, y0 = 40;
  const P = (x, y, z) => [x0 + x * s + y * dx, y0 + (1 - z) * s + y * dy];
  let body = '';
  const match = (a, b) => {
    const p = lerp(a, b, 0.07), q = lerp(a, b, 0.93);
    return line(f2(p[0]), f2(p[1]), f2(q[0]), f2(q[1]), { width: 3.4, stroke: '#8a8a8a' }) + circle(f2(q[0]), f2(q[1]), 3.8, { fill: '#555', stroke: '#333', width: 0.7 });
  };
  for (let x = 0; x <= 2; x++) for (let y = 0; y <= 1; y++) body += match(P(x, y, 0), P(x, y, 1));
  for (let x = 0; x <= 2; x++) for (let z = 0; z <= 1; z++) body += match(P(x, 0, z), P(x, 1, z));
  for (let x = 0; x < 2; x++) for (let y = 0; y <= 1; y++) for (let z = 0; z <= 1; z++) body += match(P(x, y, z), P(x + 1, y, z));
  body += [0, 1, 2].map(i => circle(186 + i * 14, 54, 3.4, { fill: '#111' })).join('');
  return figure(232, 108, body, '성냥개비로 정육면체를 옆으로 이어 만드는 모양');
}

/* ───────── 26번: 직육면체 속 검은 쌓기나무 ───────── */
// front: [가로, 위에서 몇 번째 층], top: [가로, 앞에서 몇 번째], side: [앞에서 몇 번째, 위에서 몇 번째 층] (모두 0부터)
const K26 = {
  o: { w: 6, d: 5, h: 5, front: [[1, 1], [4, 1], [1, 3], [4, 3], [2, 4], [3, 4]], top: [[1, 1], [4, 1], [2, 2], [3, 2], [1, 3], [4, 3]], side: [[1, 2], [2, 1], [2, 2], [2, 3], [3, 2]] },
  a: { w: 6, d: 5, h: 5, front: [[1, 1], [4, 1], [2, 2], [3, 2], [1, 3], [4, 3]], top: [[1, 1], [4, 1], [2, 2], [3, 2], [1, 3], [4, 3]], side: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]] },
  b: { w: 6, d: 5, h: 5, front: [[1, 1], [2, 1], [4, 2], [1, 3], [2, 3], [3, 4]], top: [[1, 1], [2, 1], [4, 2], [3, 3], [4, 3], [0, 2]], side: [[2, 1], [1, 2], [2, 2], [3, 2], [2, 3]] },
  c: { w: 5, d: 5, h: 5, front: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], top: [[2, 1], [1, 2], [3, 2], [2, 3]], side: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]] }
};
function blackLayers(d) {
  const has = (list, a, b) => list.some(p => p[0] === a && p[1] === b);
  return range(0, d.h - 1).map(z => {
    let n = 0;
    for (let x = 0; x < d.w; x++) for (let y = 0; y < d.d; y++) if (has(d.front, x, z) || has(d.top, x, y) || has(d.side, y, z)) n++;
    return n;
  });
}
const solve26 = d => String(sum(blackLayers(d)));
function fig26(d) {
  const c = 32, s = 20, x0 = 10, y0 = 10 + d.d * s;
  const has = (list, a, b) => list.some(p => p[0] === a && p[1] === b);
  const face = (pts, on) => polygon(pts, { fill: on ? '#a8a8a8' : '#fff', width: 1.2 });
  let body = '';
  for (let x = 0; x < d.w; x++) for (let z = 0; z < d.h; z++) {
    const X = x0 + x * c, Y = y0 + z * c;
    body += face([[X, Y], [X + c, Y], [X + c, Y + c], [X, Y + c]], has(d.front, x, z));
  }
  for (let x = 0; x < d.w; x++) for (let y = 0; y < d.d; y++) {
    const X = x0 + x * c + y * s, Y = y0 - y * s;
    body += face([[X, Y], [X + c, Y], [X + c + s, Y - s], [X + s, Y - s]], has(d.top, x, y));
  }
  for (let y = 0; y < d.d; y++) for (let z = 0; z < d.h; z++) {
    const X = x0 + d.w * c + y * s, Y = y0 + z * c - y * s;
    body += face([[X, Y], [X + s, Y - s], [X + s, Y - s + c], [X, Y + c]], has(d.side, y, z));
  }
  return figure(x0 + d.w * c + d.d * s + 10, y0 + d.h * c + 10, body, '일부 칸이 색칠된 직육면체 모양 쌓기나무');
}
const text26 = '아래 그림은 정육면체 모양의 쌓기나무를 쌓아 올려서 만든 직육면체입니다. 색칠된 부분은 검은색 쌓기나무이며, 색칠된 칸에서 맞은편 면까지 곧게 이어지는 한 줄은 모두 검은색 쌓기나무로 쌓았습니다. 직육면체에서 검은색 쌓기나무의 개수를 구하시오.';
const make26 = (d, steps, change) => V(text26, solve26(d), '개', steps, change, () => solve26(d), { figure: fig26(d) });

/* ───────── 25·27·28번 ───────── */
const digitSum = (a, b) => String(sum(range(a, b).map(v => sum(String(v).split('').map(Number)))));
const bigDigitSum = value => String(sum(value.toString().split('').map(Number)));
const rep = (d, n) => BigInt(String(d).repeat(n));
function consecutive(product3, k) {
  const hits = range(1, 400).filter(a => range(a, a + k - 1).reduce((p, v) => p * v, 1) === product3);
  const a = only(hits, '연속하는 수');
  return range(a, a + k - 1);
}
function improper(nums) {
  return nums.flatMap(n => nums.filter(m => m !== n && n >= m).map(m => [n, m]));
}

/* ───────── 29번: 전자시계 ───────── */
function countDigit(from, to, ch) { // from 이상 to 미만(분)
  let n = 0;
  for (let t = from; t < to; t++) {
    const shown = String(Math.floor(t / 60)).padStart(2, '0') + String(t % 60).padStart(2, '0');
    n += shown.split(ch).length - 1;
  }
  return String(n);
}
function fig29(h, m) {
  const shown = String(h).padStart(2, '0') + String(m).padStart(2, '0');
  let body = rect(8, 8, 190, 76, { rx: 8, fill: '#111' }) + rect(72, 84, 62, 10, { fill: '#999', stroke: '#777' });
  [24, 58, 118, 152].forEach((x, i) => { body += digit(x, 27, Number(shown[i]), 20, { stroke: '#fff', width: 4 }); });
  body += circle(101, 39, 3, { fill: '#fff', stroke: '#fff' }) + circle(101, 55, 3, { fill: '#fff', stroke: '#fff' });
  return figure(206, 102, body, `${h}시 ${m}분을 표시한 전자시계`);
}

/* ───────── 30번: 구슬과 철사 ───────── */
function treeShapes(n, filter, marked) { // 모든 연결 방법을 만들어 모양이 같은 것을 하나로 센다
  const seen = new Set();
  const choices = range(1, n - 1).map(i => range(0, i - 1));
  product(choices).forEach(parents => {
    const adj = range(0, n - 1).map(() => []);
    parents.forEach((p, i) => { adj[i + 1].push(p); adj[p].push(i + 1); });
    if (filter && !filter(adj.map(a => a.length))) return;
    const enc = (v, from) => '(' + adj[v].filter(u => u !== from).map(u => enc(u, v)).sort().join('') + ')';
    if (marked) range(0, n - 1).forEach(r => seen.add(enc(r, -1)));
    else seen.add(range(0, n - 1).map(r => enc(r, -1)).sort()[0]);
  });
  return String(seen.size);
}
function fig30() {
  let body = '';
  const bead = (x, y) => circle(x, y, 8, { fill: '#777', stroke: '#222', width: 1 });
  const wire = (a, b) => line(a[0], a[1], b[0], b[1], { stroke: '#777', width: 1.2 });
  const draw = (pts, links) => links.map(([i, j]) => wire(pts[i], pts[j])).join('') + pts.map(p => bead(...p)).join('');
  body += draw([[48, 33], [20, 61], [48, 61], [76, 61]], [[0, 2], [1, 2], [2, 3]]) + text(48, 104, '(방법 1)', { size: 13 });
  const m2 = [[118, 33], [146, 33], [174, 33], [202, 33]];
  body += draw(m2, [[0, 1], [1, 2], [2, 3]]) + m2.map((p, i) => text(p[0], 13, '㉠㉡㉢㉣'[i], { size: 14 })).join('') + text(160, 104, '(방법 2)', { size: 13 });
  const m3 = [[246, 33], [274, 33], [302, 33], [302, 63]];
  body += draw(m3, [[0, 1], [1, 2], [2, 3]]) + m3.slice(0, 3).map((p, i) => text(p[0], 13, '㉠㉡㉢'[i], { size: 14 })).join('') + text(320, 63, '㉣', { size: 14 }) + text(274, 104, '(방법 3)', { size: 13 });
  return figure(336, 118, body, '구슬 4개를 철사 3개로 연결한 세 가지 그림');
}
const intro30 = '(방법 1)과 (방법 2)는 크기와 모양이 같은 구슬 4개를 철사 3개로 연결할 수 있는 방법을 나타낸 것입니다. 이때 (방법 3)은 (방법 2)에서 구슬 ㉢과 구슬 ㉣을 연결한 철사를 구부려서 만든 경우와 같으므로 (방법 2)와 같은 경우로 생각합니다. 이와 같은 방법으로 ';

const questions = [
  Q(1, '입체도형', '위·앞·옆 모양과 쌓는 방법 수', '위에서 본 칸마다 가능한 층수를 정하고 앞·옆의 최고 층 조건을 함께 만족하는 경우를 빠짐없이 세기',
    { hasFigure: true, note: '위: 3×3 중 뒤 두 줄은 왼쪽 2칸, 앞줄은 3칸(7칸). 앞: 열 높이 2,2,3. 오른쪽 옆: 왼쪽부터 3,1,2. 라벨 위/앞/옆.', solve: () => countStacks(V1.o) + '가지' },
    [
      make1(V1.a, ['앞과 옆 그림에서 왼쪽 열은 3층, 가운데 열은 2층, 오른쪽 열은 1층이고, 뒷줄부터 3층, 2층, 1층입니다.', '3층은 뒷줄 왼쪽 칸에만 놓일 수 있고, 오른쪽 열의 칸과 앞줄의 칸은 모두 1층입니다.', '남은 세 칸(뒷줄 가운데, 가운데 줄 왼쪽, 가운데 줄 가운데)은 1층 또는 2층이며, 가운데 줄에 2층이 하나는 있고 가운데 열에도 2층이 하나는 있어야 합니다.', '8가지 중에서 조건에 맞는 것을 세면 5가지입니다.'], '바닥 칸 배치와 층수를 바꿈', ),
      make1(V1.b, ['앞에서 본 열의 높이는 2, 2, 3, 1층이고, 뒷줄부터 줄의 높이는 2, 3, 1층입니다.', '3층은 가운데 줄의 셋째 칸에만 놓입니다. 앞줄의 칸과 가장 오른쪽 칸은 1층입니다.', '뒷줄의 두 칸과 가운데 줄의 왼쪽 두 칸은 1층 또는 2층입니다.', '뒷줄에 2층이 있고, 첫째 열과 둘째 열에도 각각 2층이 있도록 세면 8가지입니다.'], '바닥을 4열로 넓히고 층수를 바꿈'),
      make1(V1.c, ['앞에서 본 열의 높이는 2, 2, 3층이고, 뒷줄부터 줄의 높이는 2, 3, 2층입니다.', '3층은 셋째 열의 가운데 줄 칸에만 놓입니다.', '나머지 다섯 칸은 1층 또는 2층이며, 첫째 열, 둘째 열, 뒷줄, 앞줄에 각각 2층이 하나 이상 있어야 합니다.', '앞줄은 한 칸뿐이므로 그 칸은 2층이고, 이때 둘째 열 조건도 채워집니다. 남은 네 칸을 세면 10가지입니다.'], '십자 모양에 가까운 바닥으로 바꿈')
    ]),
  Q(2, '규칙', '번갈아 놓는 삼각형 바둑돌', '홀수째·짝수째 모양에서 흰 돌과 검은 돌의 차가 어떻게 늘어나는지 찾아 해당 단계를 정하기',
    { hasFigure: true, note: '1~4번째 정삼각형 배열. 맨 윗줄부터 흰·검은 줄이 번갈아 놓이고 뒤에 …. 흰 돌이 검은 돌보다 24개 많은 그림의 흰 돌 수.', solve: () => findStage('w', 24).w + '개' },
    [
      V('다음은 흰 바둑돌과 검은 바둑돌을 한 줄씩 번갈아 가면서 계속 늘어놓은 그림입니다. 흰색이 검은색보다 31개 많게 바둑돌이 놓인 그림에서 흰 바둑돌은 모두 몇 개입니까?', String(findStage('w', 31).w), '개',
        ['줄 수가 홀수일 때 흰 돌이 더 많고, 그 차는 1줄이면 1, 3줄이면 2, 5줄이면 3처럼 늘어납니다.', '차가 31인 것은 (31×2−1)=61줄인 그림입니다.', '흰 돌은 1+3+5+…+61로 31개의 홀수의 합이므로 31×31=961개입니다.'], '두 색의 차를 24에서 31로 바꿈', () => String(findStage('w', 31).w), { figure: fig2() }),
      V('다음은 흰 바둑돌과 검은 바둑돌을 한 줄씩 번갈아 가면서 계속 늘어놓은 그림입니다. 검은색이 흰색보다 17개 많게 바둑돌이 놓인 그림에서 검은 바둑돌은 모두 몇 개입니까?', String(findStage('b', 17).b), '개',
        ['줄 수가 짝수일 때 검은 돌이 더 많고, 두 줄마다 검은 돌이 1개씩 더 많습니다.', '차가 17이므로 17×2=34줄인 그림입니다.', '검은 돌은 2+4+6+…+34=17×18=306개입니다.'], '검은 돌이 더 많은 짝수 줄 경우로 바꾸고 검은 돌 수를 물음', () => String(findStage('b', 17).b), { figure: fig2() }),
      V('다음은 흰 바둑돌과 검은 바둑돌을 한 줄씩 번갈아 가면서 계속 늘어놓은 그림입니다. 흰색이 검은색보다 19개 많게 바둑돌이 놓인 그림에서 바둑돌은 모두 몇 개입니까?', String(findStage('w', 19).w + findStage('w', 19).b), '개',
        ['흰 돌이 더 많으므로 줄 수는 홀수이고, 차가 19이면 19×2−1=37줄입니다.', '전체 돌은 1+2+3+…+37입니다.', '37×38÷2=703개입니다.'], '차를 19로 바꾸고 전체 돌 수를 물음', () => String(sum(Object.values(findStage('w', 19)))), { figure: fig2() })
    ]),
  Q(3, '측정', '양쪽에서 담근 막대의 길이', '양쪽에서 젖은 길이를 더하면 겹친 부분을 두 번 세므로 한 번 빼기',
    { hasFigure: false, note: '그림 없음. 한쪽 2m 69cm 젖음, 반대쪽도 같은 방법, 겹치게 젖은 부분 77cm, 막대 길이.', solve: () => mcm(stickLength(269, 77)) },
    [
      V('연못에 긴 막대를 바닥에 닿게 수직으로 넣었다가 꺼냈더니 물이 1m 87cm만큼 묻었습니다. 같은 방법으로 막대의 반대쪽을 연못에 수직으로 넣었다 꺼냈더니 물이 겹치게 묻은 부분이 46cm였습니다. 이 막대의 길이는 몇 m 몇 cm인지 구하시오.', mcm(stickLength(187, 46)), '',
        ['양쪽에서 1m 87cm씩 젖었습니다.', '두 길이를 더하면 3m 74cm이고, 겹친 46cm를 두 번 센 것입니다.', '3m 74cm−46cm=3m 28cm입니다.'], '물의 깊이와 겹친 길이를 바꿈', () => mcm(stickLength(187, 46)), { answerContract: { kind: 'text', unit: 'm cm' } }),
      V('연못에 긴 막대를 바닥에 닿게 수직으로 넣었다가 꺼냈더니 물이 3m 15cm만큼 묻었습니다. 같은 방법으로 막대의 반대쪽을 연못에 수직으로 넣었다 꺼냈더니 물이 겹치게 묻은 부분이 1m 8cm였습니다. 이 막대의 길이는 몇 m 몇 cm인지 구하시오.', mcm(stickLength(315, 108)), '',
        ['양쪽에서 젖은 길이의 합은 3m 15cm+3m 15cm=6m 30cm입니다.', '겹친 1m 8cm를 한 번 뺍니다.', '6m 30cm−1m 8cm=5m 22cm입니다.'], '겹친 길이도 m 단위가 되도록 바꿈', () => mcm(stickLength(315, 108)), { answerContract: { kind: 'text', unit: 'm cm' } }),
      V('길이가 4m 35cm인 막대를 연못 바닥에 닿게 수직으로 넣었다가 꺼낸 다음, 같은 방법으로 반대쪽도 넣었다 꺼냈더니 물이 겹치게 묻은 부분이 67cm였습니다. 막대를 넣은 곳의 물의 깊이는 몇 m 몇 cm인지 구하시오.', mcm(stickDepth(435, 67)), '',
        ['양쪽에서 젖은 길이를 더하면 막대 길이보다 겹친 부분만큼 깁니다.', '젖은 길이의 합은 4m 35cm+67cm=5m 2cm입니다.', '물의 깊이는 그 절반인 2m 51cm입니다.'], '막대 길이를 주고 물의 깊이를 거꾸로 구함', () => mcm(stickDepth(435, 67)), { answerContract: { kind: 'text', unit: 'm cm' } })
    ]),
  Q(4, '평면도형', '선분으로 나뉜 삼각형 세기', '바깥 삼각형과 안쪽 삼각형의 선분을 나누어 삼각형을 세고 두 번 센 것을 한 번 빼기',
    { hasFigure: true, note: '600dpi 확인: 큰 삼각형의 세 꼭짓점에서 맞은편 변으로 선분 3개(한 점에서 만나지 않음), 가운데 생긴 삼각형의 세 꼭짓점에서 다시 맞은편 변으로 선분 3개(한 점에서 만나지 않음). 회색 채움.', solve: () => countTriangles(segments4('o')) + '개' },
    [
      make4('a', { x: true }, ['큰 삼각형과 긴 선분 3개만 보면, 선 6개 중 3개를 고르는 20가지에서 한 점에서 만나는 3가지를 빼어 삼각형이 17개입니다.', '가운데 삼각형과 그 안의 선분 2개만 보면, 선 5개에서 삼각형이 8개입니다.', '가운데 삼각형은 두 번 세었으므로 17+8−1=24개입니다.'], '안쪽 선분을 2개로 줄이고 좌우를 뒤집음'),
      make4('b', { y: true }, ['큰 삼각형과 긴 선분 3개로 만들어지는 삼각형은 17개입니다.', '가운데 삼각형 안의 선분 3개는 한 점에서 만납니다. 선 6개에서 3개를 고르는 20가지 중 한 점에서 만나는 4가지를 빼면 16개입니다.', '가운데 삼각형을 한 번 빼면 17+16−1=32개입니다.'], '안쪽 선분 3개가 한 점에서 만나게 하고 상하를 뒤집음'),
      make4('c', { x: true, y: true }, ['큰 삼각형과 긴 선분 3개로 만들어지는 삼각형은 17개입니다.', '가운데 삼각형은 한 꼭짓점에서 그은 선분 2개로 3칸이 되어, 1칸짜리 3개, 2칸짜리 2개, 3칸짜리 1개로 6개입니다.', '가운데 삼각형을 한 번 빼면 17+6−1=22개입니다.'], '가운데 삼각형 안의 선분을 한 꼭짓점에서 긋는 2개로 바꿈')
    ]),
  Q(5, '문장제', '양팔 저울의 평형', '두 저울의 같은 구슬을 지워 무게 차를 찾고 다른 저울의 관계와 이어 한 구슬의 무게 구하기',
    { hasFigure: true, note: '저울 4개: (A B C)=190g, (B C D)=158g, (A D)=(B C), (A C)=(B D 44g). B의 무게.', solve: () => solve5(W5.o, 'B') + 'g' },
    [
      V(text5('B'), solve5(W5.a, 'B'), 'g',
        ['첫째와 둘째 저울을 비교하면 A는 D보다 185−145=40g 무겁습니다.', '셋째와 넷째 저울에서 C=D+28, A=B+28입니다. A=D+40이므로 B=D+12입니다.', 'B+C+D=145에서 D가 3개와 40g이므로 D=35g입니다.', 'B=35+12=47g입니다.'], '무게 합과 추의 무게를 바꿈', () => solve5(W5.a, 'B'), { figure: fig5(W5.a) }),
      V(text5('C'), solve5(W5.b, 'C'), 'g',
        ['첫째와 둘째 저울에서 A는 D보다 225−162=63g 무겁습니다.', '셋째와 넷째 저울에서 C=D+25, A=B+25입니다. A=D+63이므로 B=D+38입니다.', 'B+C+D=162에서 D가 3개와 63g이므로 D=33g입니다.', 'C=33+25=58g입니다.'], '무게를 바꾸고 C의 무게를 물음', () => solve5(W5.b, 'C'), { figure: fig5(W5.b) }),
      V(text5('B'), solve5(W5.c, 'B'), 'g',
        ['첫째와 둘째 저울에서 C는 D보다 157−119=38g 무겁습니다.', '셋째와 넷째 저울을 함께 보면 A=D+31, C=B+31입니다.', '따라서 B=D+7이고, A+B+D=119는 D 3개와 38g입니다.', 'D=27g이므로 B=27+7=34g입니다.'], '저울에 올린 구슬 묶음을 바꿈', () => solve5(W5.c, 'B'), { figure: fig5(W5.c) })
    ]),
  Q(6, '시각과 시간', '배차 간격과 막차 도착 시각', '첫차에서 막차까지의 간격 수는 대수보다 1 적다는 것을 이용해 출발 시각을 구하고 걸리는 시간 더하기',
    { hasFigure: false, note: '그림 없음. 오전 6시 25분 첫차, 47분 간격, 2시간 18분 소요, 15번째가 막차, 도착 시각.', solve: () => lastArrival(6, 25, 47, 15, 138) },
    [
      V('버스터미널에서 출발하여 광주로 가는 버스가 있습니다. 이 버스는 오전 5시 40분에 첫차가 출발하여 38분 간격으로 운행합니다. 버스터미널에서 광주까지는 1시간 55분이 걸리고 21번째에 출발하는 버스가 그날의 막차라고 합니다. 막차가 광주에 도착하는 시각을 구하시오.', lastArrival(5, 40, 38, 21, 115), '',
        ['첫차부터 21번째 버스까지 간격은 20번입니다.', '38×20=760분=12시간 40분이므로 막차는 오후 6시 20분에 출발합니다.', '1시간 55분을 더하면 오후 8시 15분입니다.'], '첫차 시각, 간격, 대수, 소요 시간을 바꿈', () => lastArrival(5, 40, 38, 21, 115), clock),
      V('버스터미널에서 출발하여 부산으로 가는 버스가 있습니다. 이 버스는 오전 7시 10분에 첫차가 출발하여 53분 간격으로 운행합니다. 버스터미널에서 부산까지는 3시간 24분이 걸리고 14번째에 출발하는 버스가 그날의 막차라고 합니다. 막차가 부산에 도착하는 시각을 구하시오.', lastArrival(7, 10, 53, 14, 204), '',
        ['첫차부터 14번째 버스까지 간격은 13번입니다.', '53×13=689분=11시간 29분이므로 막차는 오후 6시 39분에 출발합니다.', '3시간 24분을 더하면 오후 10시 3분입니다.'], '첫차 시각, 간격, 대수, 소요 시간을 바꿈', () => lastArrival(7, 10, 53, 14, 204), clock),
      V('버스터미널에서 출발하여 강릉으로 가는 버스가 있습니다. 이 버스는 오전 6시 50분에 첫차가 출발하여 36분 간격으로 운행합니다. 버스터미널에서 강릉까지는 1시간 47분이 걸리고 18번째에 출발하는 버스가 그날의 막차라고 합니다. 막차가 강릉에 도착하는 시각을 구하시오.', lastArrival(6, 50, 36, 18, 107), '',
        ['첫차부터 18번째 버스까지 간격은 17번입니다.', '36×17=612분=10시간 12분이므로 막차는 오후 5시 2분에 출발합니다.', '1시간 47분을 더하면 오후 6시 49분입니다.'], '첫차 시각, 간격, 대수, 소요 시간을 바꿈', () => lastArrival(6, 50, 36, 18, 107), clock)
    ]),
  Q(7, '문장제', '함께 한 날 구하기', '모든 날을 혼자 접었다고 가정한 개수와 실제 개수의 차를 하루의 차로 나누기',
    { hasFigure: false, note: '그림 없음. 한 명만 접은 날 12개, 함께 접은 날 20개, 15일 동안 252개, 함께 접은 날 수.', solve: () => together(12, 20, 15, 252) + '일' },
    [
      V(text7(14, 25, 18, 340), together(14, 25, 18, 340), '일', ['18일 모두 한 명만 접었다면 14×18=252개입니다.', '실제와의 차는 340−252=88개입니다.', '함께 접은 날은 하루에 11개씩 더 접으므로 88÷11=8일입니다.'], '하루 개수, 날수, 합계를 바꿈', () => together(14, 25, 18, 340)),
      V(text7(9, 16, 21, 259), together(9, 16, 21, 259), '일', ['21일 모두 한 명만 접었다면 9×21=189개입니다.', '실제와의 차는 259−189=70개입니다.', '하루에 7개씩 차이 나므로 70÷7=10일입니다.'], '하루 개수, 날수, 합계를 바꿈', () => together(9, 16, 21, 259)),
      V(text7(15, 27, 24, 492), together(15, 27, 24, 492), '일', ['24일 모두 한 명만 접었다면 15×24=360개입니다.', '실제와의 차는 492−360=132개입니다.', '하루에 12개씩 차이 나므로 132÷12=11일입니다.'], '하루 개수, 날수, 합계를 바꿈', () => together(15, 27, 24, 492))
    ]),
  Q(8, '평면도형', '성냥개비 도형의 정삼각형 수 비교', '정삼각형을 크기와 방향(위·아래)별로 나누어 세고 두 도형의 합계를 비교하기',
    { hasFigure: true, note: '27개씩. ㉮: 위 4칸, 아래로 3·2칸 폭의 거꾸로 된 사다리꼴. ㉯: 위 3칸, 둘째 줄 좌우 돌출, 셋째 줄 왼쪽 2칸, 맨 아래 1칸. 성냥 수를 좌표로 재구성해 27개 일치, 정삼각형 22개와 21개.', solve: () => solve8('o') + '개' },
    [
      make8('a', ['㉮는 크기 1이 16개, 크기 2가 7개, 크기 3이 3개, 크기 4가 1개로 모두 27개입니다.', '㉯는 크기 1이 14개, 크기 2가 5개, 크기 3이 1개로 모두 20개입니다.', '차는 27−20=7개입니다.'], '성냥 30개짜리 두 모양으로 배치를 바꿈'),
      make8('b', ['㉮는 크기 1이 12개, 크기 2가 4개, 크기 3이 1개로 모두 17개입니다.', '㉯는 크기 1이 11개, 크기 2가 4개로 모두 15개입니다.', '차는 17−15=2개입니다.'], '성냥 24개짜리 두 모양으로 배치를 바꿈'),
      make8('c', ['㉮는 크기 1이 17개, 크기 2가 7개, 크기 3이 2개로 모두 26개입니다.', '㉯는 크기 1이 16개, 크기 2가 6개로 모두 22개입니다.', '차는 26−22=4개입니다.'], '성냥 33개짜리 두 모양으로 배치를 바꿈')
    ]),
  Q(9, '달력', '일주일 날짜의 합', '연속한 7일의 가운데 날짜는 합을 7로 나눈 값임을 이용해 7일 간격으로 첫 요일 날짜 찾기',
    { hasFigure: false, note: '그림 없음. 10월 일~토 날짜 합 147, 첫 번째 금요일 날짜.', solve: () => firstWeekday(147, 5) + '일', answerNote: '원문 지문 "10월을 첫 번째 금요일"은 "10월의"의 오타로 보임(답에는 영향 없음).' },
    [
      V(text9(3, 126, WEEK[6]), firstWeekday(126, 6), '일', ['가운데 수요일의 날짜는 126÷7=18일입니다.', '그 주 토요일은 21일입니다.', '7일씩 앞으로 가면 21, 14, 7이므로 첫 번째 토요일은 7일입니다.'], '월, 합, 묻는 요일을 바꿈', () => firstWeekday(126, 6)),
      V(text9(5, 154, WEEK[1]), firstWeekday(154, 1), '일', ['가운데 수요일의 날짜는 154÷7=22일입니다.', '그 주 월요일은 20일입니다.', '7일씩 앞으로 가면 20, 13, 6이므로 첫 번째 월요일은 6일입니다.'], '월, 합, 묻는 요일을 바꿈', () => firstWeekday(154, 1)),
      V(text9(8, 91, WEEK[2]), firstWeekday(91, 2), '일', ['가운데 수요일의 날짜는 91÷7=13일입니다.', '그 주 화요일은 12일입니다.', '12−7=5이므로 첫 번째 화요일은 5일입니다.'], '월, 합, 묻는 요일을 바꿈', () => firstWeekday(91, 2))
    ]),
  Q(10, '집합', '세 가지 중 한 가지만 좋아하는 학생', '세 원의 겹침 그림에서 가운데부터 채워 각 영역의 인원을 차례로 구하기',
    { hasFigure: false, note: '그림 없음. 32명, 사과16 배16 포도11, 사과·포도5, 포도만5, 배만8, 셋 다3, 사과만?', solve: () => appleOnly(F10.o) + '명', answerNote: '"사과와 포도를 5명"은 셋 다 좋아하는 3명을 포함한 수로 읽어야 성립함(포함하지 않으면 모순). 조건대로면 세 과일을 모두 좋아하지 않는 학생이 2명 있고 총원 32명은 풀이에 쓰이지 않음. 원문 "합나디" 오타.' },
    [
      make10(F10.a, ['사과와 포도 8명 중 4명은 셋 다이므로 사과·포도만 좋아하는 학생은 4명입니다.', '포도 17명에서 배·포도만은 17−6−4−4=3명입니다.', '배 18명에서 사과·배만은 18−7−3−4=4명입니다.', '사과만은 20−4−4−4=8명입니다.'], '총원과 각 인원을 바꿈'),
      make10(F10.b, ['사과·포도만은 7−2=5명입니다.', '배·포도만은 14−4−5−2=3명입니다.', '사과·배만은 15−5−3−2=5명입니다.', '사과만은 19−5−5−2=7명입니다.'], '총원과 각 인원을 바꿈'),
      make10(F10.c, ['사과·포도만은 9−4=5명입니다.', '배·포도만은 19−7−5−4=3명입니다.', '사과·배만은 21−9−3−4=5명입니다.', '사과만은 24−5−5−4=10명입니다.'], '총원과 각 인원을 바꿈')
    ]),
  Q(11, '소수의 계산', '거리표에서 구간 거리', '표의 거리를 한 직선 위의 구간으로 옮겨 그리고 겹치거나 남는 부분을 빼기',
    { hasFigure: true, note: '계단 모양 표(단위 km): 가·나 2.83, 가·다 ☆, 다·라 3.48, 가·마 10.21, 다·마 6.188, 나머지 빈칸. 나~다 거리.', solve: () => solve11(T11.o) + 'km', answerNote: '다섯 장소가 한 직선 위에 가-나-다-라-마 순서로 있다는 조건이 원문에 없음(유사문제에는 명시). 지문의 "2:83 km"는 2.83 오타. 단위를 붙여 기록 정답 1.192km.' },
    [
      V(road + ' 나에서 다까지의 거리는 몇 km인지 구하시오. (☆는 가에서 다까지의 거리입니다.)', solve11(T11.a), 'km',
        ['가에서 마까지는 12.4km입니다.', '이 중 가~나는 3.75km, 다~마는 5.083km입니다.', '나~다는 12.4−3.75−5.083=3.567km입니다.'], '거리 값을 바꾸고 직선 배치 조건을 명시', () => solve11(T11.a), { figure: fig11(T11.a) }),
      V(road + ' 나에서 다까지의 거리는 몇 km인지 구하시오. (☆는 가에서 다까지의 거리입니다.)', solve11(T11.b), 'km',
        ['가~마 11.05km는 가~나, 나~다, 다~라, 라~마를 이은 길이입니다.', '알려진 세 구간의 합은 2.46+3.7+2.835=8.995km입니다.', '나~다는 11.05−8.995=2.055km입니다.'], '다~마 대신 라~마를 주어 세 구간을 빼도록 배치를 바꿈', () => solve11(T11.b), { figure: fig11(T11.b) }),
      V(road + ' 나에서 다까지의 거리는 몇 km인지 구하시오.', solve11(T11.c), 'km',
        ['가~다와 나~라를 더하면 가~라보다 나~다만큼 더 깁니다.', '5.32+6.145=11.465km입니다.', '나~다는 11.465−8.9=2.565km입니다.'], '겹치는 두 거리를 이용하도록 주어진 칸을 바꿈', () => solve11(T11.c), { figure: fig11(T11.c) })
    ]),
  Q(12, '입체도형', '쌓기나무 개수의 최대와 최소', '앞·옆 조건 때문에 높이가 정해지는 칸과 낮아져도 되는 칸을 구분하기',
    { hasFigure: true, note: '위: 가로 7칸 한 줄 + 넷째 열에서 아래로 3칸(10칸). 앞: 7×3 꽉 참. 옆: 4×3 꽉 참.', solve: () => minMax12(B12.o) },
    [
      make12(B12.a, ['위에서 본 칸은 7칸이고 모두 4층까지 가능합니다. 가장 많을 때는 7×4=28개입니다.', '가로줄과 세로줄이 만나는 한 칸만 1층이어도 앞·옆 모양이 같습니다.', '가장 적을 때는 28−3=25개입니다.', '합은 28+25=53개입니다.'], 'T자 모양의 길이와 층수를 바꿈'),
      make12(B12.b, ['위에서 본 칸은 8칸이고 가장 많을 때는 8×5=40개입니다.', '두 줄이 만나는 가운데 칸만 1층까지 낮출 수 있습니다.', '가장 적을 때는 40−4=36개입니다.', '합은 40+36=76개입니다.'], '십자 모양과 5층으로 바꿈'),
      make12(B12.c, ['위에서 본 칸은 10칸이고 가장 많을 때는 10×4=40개입니다.', '긴 가로줄에서 위아래로 뻗은 칸과 만나는 두 칸은 각각 1층까지 낮출 수 있습니다.', '가장 적을 때는 40−3−3=34개입니다.', '합은 40+34=74개입니다.'], '낮출 수 있는 칸이 두 곳인 모양으로 바꿈')
    ]),
  Q(13, '수 만들기', '같은 숫자가 두 번 이상 쓰인 수', '전체 개수에서 각 자리 숫자가 모두 다른 개수를 빼기',
    { hasFigure: false, note: '그림 없음. 네 자리 수 중 같은 숫자가 적어도 2번 이상 쓰인 수의 개수.', solve: () => repeated(1000, 9999) + '개' },
    [
      V('다섯 자리 수 중 같은 숫자가 적어도 2번 이상 사용되어 이루어진 수는 모두 몇 개입니까?', repeated(10000, 99999), '개', ['다섯 자리 수는 모두 90000개입니다.', '숫자가 모두 다른 다섯 자리 수는 9×9×8×7×6=27216개입니다.', '90000−27216=62784개입니다.'], '네 자리를 다섯 자리로 바꿈', () => repeated(10000, 99999)),
      V('0, 1, 2, 3, 4, 5, 6의 숫자를 여러 번 사용할 수 있을 때, 이 숫자들로 만든 네 자리 수 중 같은 숫자가 적어도 2번 이상 사용되어 이루어진 수는 모두 몇 개입니까?', repeated(1000, 9999, '0123456'), '개', ['만들 수 있는 네 자리 수는 6×7×7×7=2058개입니다.', '숫자가 모두 다른 수는 6×6×5×4=720개입니다.', '2058−720=1338개입니다.'], '사용할 수 있는 숫자를 7개로 제한', () => repeated(1000, 9999, '0123456')),
      V('네 자리 홀수 중 같은 숫자가 적어도 2번 이상 사용되어 이루어진 수는 모두 몇 개입니까?', repeated(1000, 9999, null, true), '개', ['네 자리 홀수는 4500개입니다.', '숫자가 모두 다른 홀수는 일의 자리 5가지, 천의 자리 8가지, 백의 자리 8가지, 십의 자리 7가지로 2240개입니다.', '4500−2240=2260개입니다.'], '홀수 조건을 더함', () => repeated(1000, 9999, null, true))
    ]),
  Q(14, '평면도형', '겹친 원과 정삼각형', '원의 개수를 먼저 정하고 정삼각형을 크기별로 나누어 규칙적으로 세기',
    { hasFigure: true, note: '선분 ㄱㄴ(15cm), ㄱ을 중심으로 반지름 3cm 원부터 3개만 그려 놓음. 교점·선분 위 점을 이은 위·아래 두 줄 삼각형 띠. 양 끝점을 포함해 원 6개로 24개.', solve: () => triangles14(5) + '개', answerNote: '선분의 양 끝 ㄱ, ㄴ도 원의 중심으로 삼아 원 6개를 그린다고 해석해야 24개.' },
    [
      make14(4, 28, ['중심을 4cm 간격으로 잡으면 원은 8개이고, 선분 위 아래에 교점이 7개씩 생깁니다.', '가장 작은 정삼각형은 위쪽 13개, 아래쪽 13개로 26개입니다.', '두 배 크기의 정삼각형은 위로 향한 것 5개, 아래로 향한 것 5개로 10개입니다.', '26+10=36개입니다.'], '반지름과 선분 길이를 바꿈'),
      make14(2, 18, ['원의 중심 간격은 2cm이므로 원은 10개, 선분 위 아래 교점은 9개씩입니다.', '가장 작은 정삼각형은 17+17=34개입니다.', '두 배 크기의 정삼각형은 7+7=14개입니다.', '34+14=48개입니다.'], '반지름과 선분 길이를 바꿈'),
      make14(5, 40, ['원은 9개이고 선분 위 아래 교점은 8개씩입니다.', '가장 작은 정삼각형은 15+15=30개입니다.', '두 배 크기의 정삼각형은 6+6=12개입니다.', '30+12=42개입니다.'], '반지름과 선분 길이를 바꿈')
    ]),
  Q(15, '입체도형', '삼각기둥 쌓기의 위·앞·옆', '위에서 본 네 자리마다 앞·옆 그림의 칸 나뉨을 보고 층수를 하나씩 정하기',
    { hasFigure: true, note: '보기: 직각이등변삼각형 밑면의 삼각기둥. (가) 큰 직각이등변삼각형을 4개로 나눔(직각 표시, 앞은 아래, 옆은 오른쪽 변 방향). (나) 아래부터 [왼|오], [왼|오], [왼2|1/4], [1/4|1/4], [가운데 절반]. (다) 아래 두 층 두 칸, 위 세 층은 오른쪽 칸만. 층수 위5·왼3·가운데4·오른2.', solve: () => solve15([5, 3, 4, 2]) + '개' },
    [
      make15([6, 2, 5, 4], ['앞에서 본 그림의 칸 나뉨을 아래층부터 살피면 왼쪽 자리는 2층, 오른쪽 자리는 4층입니다.', '두 칸으로 나뉘어 보이는 층까지가 가운데 자리이므로 가운데는 5층입니다.', '맨 위의 넓은 한 칸은 뒤쪽 자리이므로 6층이고, 옆에서 본 그림과도 맞습니다.', '6+2+5+4=17개입니다.'], '네 자리의 층수를 바꿈'),
      make15([6, 4, 5, 1], ['앞에서 본 그림에서 오른쪽 자리는 1층, 왼쪽 자리는 4층입니다.', '그 위에서 가운데가 두 칸으로 나뉘어 보이는 층까지가 가운데 자리이므로 5층입니다.', '가장 높은 넓은 칸은 뒤쪽 자리로 6층입니다.', '6+4+5+1=16개입니다.'], '왼쪽이 더 높은 배치로 바꿈'),
      make15([7, 3, 5, 4], ['앞에서 본 그림에서 왼쪽 자리는 3층, 오른쪽 자리는 4층입니다.', '그 위로 두 칸이 나란히 보이는 가운데 자리는 5층입니다.', '넓은 한 칸으로 보이는 뒤쪽 자리는 7층입니다.', '7+3+5+4=19개입니다.'], '전체 층수를 높이고 배치를 바꿈')
    ]),
  Q(16, '규칙', '크고 작은 정사각형 수', '한 변이 n칸이면 1×1부터 n×n까지의 제곱수의 합임을 이용해 목표에 가장 가까운 n 찾기',
    { hasFigure: true, note: '3×3 정사각형 모눈. 크고 작은 정사각형 14개 제시, 300개에 가장 가깝게 만드는 작은 정사각형 수.', solve: () => closestGrid(300) + '개' },
    [
      make16(4, 500, ['정사각형 수는 1×1+2×2+3×3+…으로 늘어납니다.', '한 변이 10칸이면 385개, 11칸이면 506개입니다.', '500에 더 가까운 것은 506개이므로 작은 정사각형은 11×11=121개입니다.'], '예시 모눈과 목표 개수를 바꿈'),
      make16(2, 200, ['한 변이 7칸이면 1+4+9+16+25+36+49=140개입니다.', '8칸이면 140+64=204개입니다.', '200에 더 가까운 204개이므로 작은 정사각형은 64개입니다.'], '예시 모눈과 목표 개수를 바꿈'),
      make16(3, 820, ['제곱수를 차례로 더하면 12칸일 때 650개, 13칸일 때 819개입니다.', '14칸이면 1015개로 더 멉니다.', '작은 정사각형은 13×13=169개입니다.'], '목표 개수를 크게 바꿈')
    ]),
  Q(17, '경우의 수', '조건에 맞게 동전 나누기', '대답에서 세 주머니의 크기 순서를 정하고 합이 같은 서로 다른 세 수를 작은 수부터 빠짐없이 쓰기',
    { hasFigure: true, note: '대화 상자(빈 주머니 없음, B>A, C>B). 12개 동전, A<B<C 경우의 수. 인물 이름은 형·동생으로 바꿈.', solve: () => solve17({ coins: 12, asks: [['B', 'A'], ['C', 'B']] }) + '가지' },
    [
      make17(Q17.a, ['대답에 따라 A<B<C이고 세 수의 합은 15입니다.', '가장 작은 수가 1이면 (2,12)부터 (6,8)까지 5가지, 2이면 (3,10)부터 (6,7)까지 4가지입니다.', '3이면 (4,8), (5,7)의 2가지, 4이면 (5,6)의 1가지입니다.', '5+4+2+1=12가지입니다.'], '동전 수를 바꿈'),
      make17(Q17.b, ['대답에 따라 A>B>C이고 합은 14입니다.', 'C가 1이면 5가지, 2이면 3가지, 3이면 2가지입니다.', '5+3+2=10가지입니다.'], '동전 수와 크기 순서를 바꿈'),
      make17(Q17.c, ['첫 번째 비교에서 C>A, 두 번째 비교에서 B>C이므로 A<C<B입니다.', '합이 13인 서로 다른 세 수를 작은 수부터 쓰면 1로 시작하는 것 4가지, 2로 시작하는 것 3가지, 3으로 시작하는 것 1가지입니다.', '4+3+1=8가지입니다.'], '동전 수와 비교하는 주머니 순서를 바꿈')
    ]),
  Q(18, '시계', '시침과 분침이 직각이 되는 횟수', '시간대별로 직각이 되는 횟수를 세되 3시·9시 부근에서 한 번 줄어드는 것을 확인하기',
    { hasFigure: false, note: '그림 없음. 오후 10시 20분부터 오전 6시 20분까지 직각 횟수.', solve: () => rightAngles(22 * 60 + 20, 6 * 60 + 20) + '번' },
    [
      V('오후 8시 40분부터 다음 날 오전 5시 20분까지 시침과 분침이 직각이 되는 경우는 모두 몇 번일까요?', rightAngles(20 * 60 + 40, 5 * 60 + 20), '번', ['직각은 한 시간에 보통 2번이지만, 2시대와 8시대에는 1번씩입니다(3시와 9시 정각은 각각 3시대, 9시대에 셉니다).', '8시 40분부터 9시 전까지는 직각이 없습니다.', '9, 10, 11, 12, 1시대에 2번씩 10번, 2시대 1번, 3, 4시대에 2번씩 4번입니다.', '5시부터 5시 20분까지 1번(5시 11분쯤)이 있어 모두 10+1+4+1=16번입니다.'], '시작·끝 시각을 바꿈', () => rightAngles(20 * 60 + 40, 5 * 60 + 20)),
      V('오전 9시 15분부터 같은 날 오후 4시 45분까지 시침과 분침이 직각이 되는 경우는 모두 몇 번일까요?', rightAngles(9 * 60 + 15, 16 * 60 + 45), '번', ['오전 9시 15분부터 10시까지는 9시 32분쯤의 1번입니다.', '10시부터 오후 4시까지 6시간에는 11번 있습니다.', '오후 4시부터 4시 45분까지는 2번(4시 5분쯤, 4시 38분쯤)입니다.', '1+11+2=14번입니다.'], '낮 시간대로 바꿈', () => rightAngles(9 * 60 + 15, 16 * 60 + 45)),
      V('오전 1시 45분부터 같은 날 오전 11시 15분까지 시침과 분침이 직각이 되는 경우는 모두 몇 번일까요?', rightAngles(105, 11 * 60 + 15), '번', ['오전 1시 45분부터 2시까지는 1시 55분쯤 1번 있습니다.', '2시대 1번, 3시대부터 7시대까지 2번씩 10번, 8시대 1번, 9시대와 10시대 2번씩 4번입니다.', '11시부터 11시 15분까지는 11시 11분쯤 1번 있습니다.', '모두 1+1+10+1+4+1=18번입니다.'], '새벽부터 오전까지로 바꿈', () => rightAngles(105, 11 * 60 + 15))
    ]),
  Q(19, '조합', '네 변 위의 점으로 삼각형 만들기', '세 점이 놓일 변 세 개를 고른 뒤 각 변의 점 수를 곱해 더하기',
    { hasFigure: true, note: '직사각형 위 ㄱㄴㄷ(3), 오른쪽 ㄹㅁ(2), 아래 ㅂㅅㅇ(3, 오른쪽부터), 왼쪽 ㅈㅊ(2, 아래부터).', solve: () => solve19(P19.o) + '개' },
    [
      make19(P19.a, ['위, 오른쪽, 아래, 왼쪽 변의 점은 4, 2, 3, 1개입니다.', '네 변 중 세 변을 고르는 방법은 4가지입니다.', '각각 4×2×3=24, 4×2×1=8, 4×3×1=12, 2×3×1=6개입니다.', '합하면 50개입니다.'], '변마다 점의 수를 바꿈'),
      make19(P19.b, ['위, 오른쪽, 아래, 왼쪽 변의 점은 3, 3, 4, 2개입니다.', '세 변씩 고르면 3×3×4=36, 3×3×2=18, 3×4×2=24, 3×4×2=24개입니다.', '합하면 102개입니다.'], '변마다 점의 수를 바꿈'),
      make19(P19.c, ['위, 오른쪽, 아래, 왼쪽 변의 점은 4, 2, 2, 3개입니다.', '세 변씩 고르면 4×2×2=16, 4×2×3=24, 4×2×3=24, 2×2×3=12개입니다.', '합하면 76개입니다.'], '변마다 점의 수를 바꿈')
    ]),
  Q(20, '평면도형', '점을 이어 만드는 정사각형', '바로 선 정사각형과 기울어진 정사각형을 크기별로 나누어 세기',
    { hasFigure: true, note: '500dpi 확인: 가로 7칸×세로 6칸 모눈. 위에서 가로선별 점의 세로선 번호: 4,5,6 / 3~6 / 1~5 / 1~5 / 1~3 (20개).', solve: () => solve20(D20.o) + '개' },
    [
      make20(D20.a, ['바로 선 정사각형은 한 변 1칸짜리 9개, 2칸짜리 2개입니다.', '한 칸의 대각선을 변으로 하는 정사각형은 8개입니다.', '1칸·2칸 이동을 변으로 하는 기울어진 정사각형은 4개, 2칸의 대각선을 변으로 하는 것은 1개입니다.', '9+2+8+4+1=24개입니다.'], '점의 배치를 바꿈'),
      make20(D20.b, ['바로 선 정사각형은 한 변 1칸짜리 8개, 2칸짜리 1개입니다.', '한 칸의 대각선을 변으로 하는 정사각형은 5개입니다.', '더 크게 기울어진 정사각형은 1개입니다.', '8+1+5+1=15개입니다.'], '점의 배치를 바꿈'),
      make20(D20.c, ['바로 선 정사각형은 한 변 1칸짜리 7개, 2칸짜리 2개입니다.', '한 칸의 대각선을 변으로 하는 정사각형은 6개입니다.', '더 크게 기울어진 정사각형은 3개입니다.', '7+2+6+3=18개입니다.'], '점의 배치를 바꿈')
    ]),
  Q(21, '경우의 수', '타일 덮기와 뒤집기', '마지막에 놓는 타일에 따라 나누어 짧은 바닥의 방법 수를 차례로 더하기',
    { hasFigure: true, note: '타일 A(1칸), B|C(2칸, 뒤집기 가능), 6×1 바닥.', solve: () => solve21({ tiles: ['A', 'BC'], len: 6 }) + '가지' },
    [
      make21(K21.a, ['2칸 타일은 BC와 CB 두 가지로 놓을 수 있습니다.', '방법 수는 (한 칸 짧은 바닥)+2×(두 칸 짧은 바닥)입니다.', '1칸부터 차례로 1, 3, 5, 11, 21, 43, 85이므로 85가지입니다.'], '바닥을 7칸으로 늘림'),
      make21(K21.b, ['3칸 타일은 BCD와 DCB 두 가지로 놓을 수 있습니다.', '방법 수는 (한 칸 짧은 바닥)+2×(세 칸 짧은 바닥)입니다.', '1칸부터 차례로 1, 1, 3, 5, 7, 13, 23, 37이므로 37가지입니다.'], '2칸 타일을 3칸 타일로 바꾸고 바닥을 8칸으로 함'),
      make21(K21.c, ['2칸 타일과 3칸 타일은 각각 뒤집어 두 가지로 놓을 수 있습니다.', '방법 수는 2×(두 칸 짧은 바닥)+2×(세 칸 짧은 바닥)입니다.', '1칸부터 차례로 0, 2, 2, 4, 8, 12, 24, 40, 72이므로 72가지입니다.'], '2칸과 3칸 타일의 조합으로 바꿈')
    ]),
  Q(22, '경우의 수', '비둘기집 원리', '가능한 책 두 권의 묶음 수를 세고 학생을 고르게 나누어 가장 큰 모둠의 최소 인원 구하기',
    { hasFigure: false, note: '그림 없음. 5권 중 2권, 33명, 가장 많은 모둠의 최소 인원.', solve: () => biggestGroup(5, 33) + '명' },
    [
      make22(6, 50, ['6권 중 2권을 고르는 방법은 15가지입니다.', '모든 모둠이 3명 이하라면 45명뿐입니다.', '50명이므로 가장 많은 모둠은 적어도 4명입니다.'], '책 수와 학생 수를 바꿈'),
      make22(4, 40, ['4권 중 2권을 고르는 방법은 6가지입니다.', '40÷6=6, 나머지 4입니다.', '고르게 나누어도 어떤 모둠은 7명이 됩니다.'], '책 수와 학생 수를 바꿈'),
      make22(7, 90, ['7권 중 2권을 고르는 방법은 21가지입니다.', '90÷21=4, 나머지 6입니다.', '가장 많은 모둠은 적어도 5명입니다.'], '책 수와 학생 수를 바꿈')
    ]),
  Q(23, '조합', '리그와 토너먼트의 경기 수', '조별 리그는 두 팀을 고르는 수, 토너먼트는 팀 수보다 1 적은 경기 수로 나누어 더하기',
    { hasFigure: true, note: '둥근 상자 조건: 8팀씩 5개 조 A~E, 같은 조끼리 한 번씩, 각 조 1위끼리 토너먼트. 40팀. 3·4위전 없음으로 풂.', solve: () => games(C23.o) + '번' },
    [
      make23(C23.a, ['한 조의 경기는 8×7÷2=28번이고 6개 조이므로 168번입니다.', '조 1위 6팀의 토너먼트는 5번입니다.', '168+5=173번입니다.'], '조의 수를 바꿈'),
      make23(C23.b, ['한 조의 경기는 6×5÷2=15번이고 7개 조이므로 105번입니다.', '조 1위 7팀의 토너먼트는 6번입니다.', '105+6=111번입니다.'], '조의 수와 팀 수를 바꿈'),
      make23(C23.c, ['한 조의 경기는 9×8÷2=36번이고 4개 조이므로 144번입니다.', '각 조 1, 2위 8팀의 토너먼트는 7번입니다.', '144+7=151번입니다.'], '조마다 두 팀이 토너먼트에 올라가도록 바꿈')
    ]),
  Q(24, '규칙', '이어 붙인 성냥개비 정육면체', '첫 정육면체 12개 뒤에 8개씩 늘어나는 규칙으로 개수를 구하고 높이 방향만 따로 세기',
    { hasFigure: true, note: '정육면체 2개가 옆으로 붙고 … 표시. 300개 → 37개, 높이(세로) 성냥 76개.', solve: () => axisCount(300, 2) + '개' },
    [
      V('그림과 같이 성냥개비로 정육면체를 만들려고 합니다. 성냥개비 220개로 만들 수 있는 정육면체에서 높이에 사용된 성냥개비의 개수를 구하시오.', axisCount(220, 2), '개', ['첫 정육면체에 12개, 하나를 더 붙일 때마다 8개가 필요합니다.', '(220−12)÷8=26이므로 정육면체는 27개입니다.', '높이 성냥개비는 세로 면 28곳에 2개씩이므로 56개입니다.'], '성냥개비 수를 바꿈', () => axisCount(220, 2), { figure: fig24() }),
      V('그림과 같이 성냥개비로 정육면체를 만들려고 합니다. 성냥개비 396개로 만들 수 있는 정육면체에서 정육면체를 이어 붙이는 방향과 나란히 놓인 성냥개비의 개수를 구하시오.', axisCount(396, 0), '개', ['(396−12)÷8=48이므로 정육면체는 49개입니다.', '이어 붙이는 방향의 성냥개비는 정육면체 하나에 4개씩이고 서로 겹치지 않습니다.', '4×49=196개입니다.'], '성냥개비 수를 바꾸고 이어 붙이는 방향의 개수를 물음', () => axisCount(396, 0), { figure: fig24() }),
      V('그림과 같이 성냥개비로 정육면체를 만들려고 합니다. 성냥개비 260개로 만들 수 있는 정육면체에서 높이에 사용된 성냥개비의 개수를 구하시오.', axisCount(260, 2), '개', ['(260−12)÷8=31이므로 정육면체는 32개입니다.', '정육면체 사이와 양 끝의 세로 면은 33곳입니다.', '높이 성냥개비는 33×2=66개입니다.'], '성냥개비 수를 바꿈', () => axisCount(260, 2), { figure: fig24() })
    ]),
  Q(25, '수의 규칙', '이어지는 수의 각 자리 숫자의 합', '백의 자리 구간으로 나누어 같은 합이 반복되는 규칙을 쓰고 시작 전의 수를 빼기',
    { hasFigure: false, note: '그림 없음. 2부터 313까지 각 숫자의 합.', solve: () => digitSum(2, 313) },
    [
      V('종이 위에 2부터 427까지의 수를 한 번씩 썼습니다. 각 숫자를 모두 더하면 얼마입니까?', digitSum(2, 427), '', ['1~99의 숫자의 합은 900, 100~199는 1000, 200~299는 1100, 300~399는 1200입니다.', '400~427은 백의 자리 4×28=112와 뒤 두 자리의 합 144를 더해 256입니다.', '1~427의 합 4456에서 1을 빼면 4455입니다.'], '끝 수를 바꿈', () => digitSum(2, 427)),
      V('종이 위에 5부터 258까지의 수를 한 번씩 썼습니다. 각 숫자를 모두 더하면 얼마입니까?', digitSum(5, 258), '', ['1~99는 900, 100~199는 1000입니다.', '200~258은 백의 자리 2×59=118과 뒤 두 자리의 합 406을 더해 524입니다.', '1~258의 합 2424에서 1+2+3+4=10을 빼면 2414입니다.'], '시작 수와 끝 수를 바꿈', () => digitSum(5, 258)),
      V('종이 위에 3부터 534까지의 수를 한 번씩 썼습니다. 각 숫자를 모두 더하면 얼마입니까?', digitSum(3, 534), '', ['1~499는 900+1000+1100+1200+1300=5500입니다.', '500~534는 백의 자리 5×35=175와 뒤 두 자리의 합 190을 더해 365입니다.', '1~534의 합 5865에서 1+2=3을 빼면 5862입니다.'], '시작 수와 끝 수를 바꿈', () => digitSum(3, 534))
    ]),
  Q(26, '입체도형', '색칠된 줄의 검은 쌓기나무 세기', '층별로 세 방향의 검은 줄을 표시해 겹치는 쌓기나무를 한 번만 세기',
    { hasFigure: true, note: '500dpi 확인: 가로6·깊이5·높이5. 앞면 색칠(가로,층) 6곳, 윗면 6곳, 오른쪽 면 십자 5곳. 층별 6,14,18,14,14=66.', solve: () => solve26(K26.o) + '개', answerNote: '원문 "색칠된 부분의 행과 열에는"은 뜻이 모호함. 색칠 칸에서 맞은편 면까지의 한 줄로 해석(기록 정답 66과 일치). 유사문제는 이 뜻으로 명시.' },
    [
      make26(K26.a, ['색칠한 칸마다 맞은편 면까지 검은 줄이 생깁니다.', `위층부터 층별로 겹치는 것을 한 번만 세면 ${blackLayers(K26.a).join(', ')}개입니다.`, `모두 더하면 ${solve26(K26.a)}개입니다.`], '세 면의 색칠 위치를 바꿈'),
      make26(K26.b, ['색칠한 칸마다 맞은편 면까지 검은 줄이 생깁니다.', `위층부터 층별로 겹치는 것을 한 번만 세면 ${blackLayers(K26.b).join(', ')}개입니다.`, `모두 더하면 ${solve26(K26.b)}개입니다.`], '대칭이 아닌 색칠 배치로 바꿈'),
      make26(K26.c, ['색칠한 칸마다 맞은편 면까지 검은 줄이 생깁니다.', `위층부터 층별로 겹치는 것을 한 번만 세면 ${blackLayers(K26.c).join(', ')}개입니다.`, `모두 더하면 ${solve26(K26.c)}개입니다.`], '한 모서리가 5개인 정육면체 모양과 새 색칠 배치로 바꿈')
    ]),
  Q(27, '수의 계산', '9가 이어진 수의 곱과 숫자의 합', '999…9를 1000…0−1로 바꾸어 곱과 덧셈의 결과 모양 알아내기',
    { hasFigure: false, note: '식 999…9×999…9+1999…9(9가 각각 2021개)의 각 자리 숫자의 합.', solve: () => bigDigitSum(rep(9, 2021) * rep(9, 2021) + BigInt('1' + '9'.repeat(2021))) },
    [
      V('999…999×999…999+5999…999의 계산 결과에서 각 자리 숫자들의 합을 구하시오. (단, 각 수의 9의 개수는 2024개씩입니다.)', bigDigitSum(rep(9, 2024) * rep(9, 2024) + BigInt('5' + '9'.repeat(2024))), '', ['999…9는 1 뒤에 0이 2024개인 수(□)에서 1을 뺀 수입니다.', '곱은 □×□−2×□+1이고, 5999…9는 6×□−1입니다.', '더하면 □×□+4×□이므로 0이 아닌 숫자는 1과 4뿐입니다.', '숫자의 합은 5입니다.'], '더하는 수의 앞자리와 9의 개수를 바꿈', () => bigDigitSum(rep(9, 2024) * rep(9, 2024) + BigInt('5' + '9'.repeat(2024)))),
      V('999…999×999…999+3999…999의 계산 결과에서 각 자리 숫자들의 합을 구하시오. (단, 각 수의 9의 개수는 150개씩입니다.)', bigDigitSum(rep(9, 150) * rep(9, 150) + BigInt('3' + '9'.repeat(150))), '', ['999…9는 1 뒤에 0이 150개인 수(□)에서 1을 뺀 수입니다.', '곱은 □×□−2×□+1이고, 3999…9는 4×□−1입니다.', '더하면 □×□+2×□이므로 0이 아닌 숫자는 1과 2뿐입니다.', '숫자의 합은 3입니다.'], '더하는 수의 앞자리와 9의 개수를 바꿈', () => bigDigitSum(rep(9, 150) * rep(9, 150) + BigInt('3' + '9'.repeat(150)))),
      V('999…999×999…999−1의 계산 결과에서 각 자리 숫자들의 합을 구하시오. (단, 각 수의 9의 개수는 125개씩입니다.)', bigDigitSum(rep(9, 125) * rep(9, 125) - 1n), '', ['999…9는 1 뒤에 0이 125개인 수(□)에서 1을 뺀 수입니다.', '곱에서 1을 빼면 □×□−2×□이고, 이것은 (□−2) 뒤에 0을 125개 쓴 수입니다.', '□−2는 9가 124개 있고 마지막 숫자가 8인 수입니다.', '9×124+8=1124입니다.'], '더하는 대신 1을 빼서 받아내림을 따지게 함', () => bigDigitSum(rep(9, 125) * rep(9, 125) - 1n))
    ]),
  Q(28, '수와 분수', '연속한 수의 곱과 가분수', '일의 자리와 크기를 어림해 연속한 수를 찾고 분자가 분모보다 크거나 같은 분수를 빠짐없이 만들기',
    { hasFigure: false, note: '그림 없음. 32736=31×32×33, 세 수로 만드는 가분수 개수.', solve: () => improper(consecutive(32736, 3)).length + '개', answerNote: '원문에 "서로 다른 두 수를 골라"라는 말이 없음. 같은 수를 두 번 쓰면 31/31 등이 더해져 6개가 됨. 기록 정답 3은 서로 다른 두 수 해석.' },
    [
      V('93024는 연속하는 네 자연수의 곱입니다. 네 자연수 중 서로 다른 두 수를 골라 만들 수 있는 가분수는 몇 개입니까?', String(improper(consecutive(93024, 4)).length), '개', ['93024=16×17×18×19입니다.', '서로 다른 두 수를 고르면 큰 수를 분자로 해야 가분수입니다.', '두 수를 고르는 방법은 6가지이므로 6개입니다.'], '연속하는 네 수로 바꿈', () => String(improper(consecutive(93024, 4)).length)),
      V('74046은 연속하는 세 자연수의 곱입니다. 세 자연수 중 서로 다른 두 수를 골라 만들 수 있는 가분수를 모두 구할 때, 그 가분수들의 분자의 합은 얼마입니까?', String(sum(improper(consecutive(74046, 3)).map(f => f[0]))), '', ['74046=41×42×43입니다.', '만들 수 있는 가분수는 42/41, 43/41, 43/42입니다.', '분자의 합은 42+43+43=128입니다.'], '곱을 바꾸고 가분수의 분자의 합을 물음', () => String(sum(improper(consecutive(74046, 3)).map(f => f[0])))),
      V('95040은 연속하는 다섯 자연수의 곱입니다. 다섯 자연수 중 서로 다른 두 수를 골라 만들 수 있는 가분수는 몇 개입니까?', String(improper(consecutive(95040, 5)).length), '개', ['95040=8×9×10×11×12입니다.', '두 수를 고를 때마다 큰 수를 분자로 하면 가분수가 하나 생깁니다.', '두 수를 고르는 방법은 10가지이므로 10개입니다.'], '연속하는 다섯 수로 바꿈', () => String(improper(consecutive(95040, 5)).length))
    ]),
  Q(29, '시각과 시간', '전자시계에 나타나는 숫자 세기', '시를 나타내는 자리와 분을 나타내는 자리를 따로 나누어 숫자가 나타나는 횟수 세기',
    { hasFigure: true, note: '전자시계 그림에 08:05. 8시부터 정오 전까지 0이 표시되는 횟수.', solve: () => countDigit(480, 720, '0') + '번' },
    [
      V('전자시계는 7시 4분을 다음과 같이 표시합니다. 아침 7시부터 오후 1시 전까지 여섯 시간 동안 전자시계에 0은 모두 몇 번 표시되는지 구하시오. (단, 모든 숫자는 1분마다 새로 바뀐다고 생각합니다.)', countDigit(420, 780, '0'), '번', ['분 자리의 0은 한 시간에 십의 자리 10번, 일의 자리 6번으로 16번입니다.', '07, 08, 09, 10시는 시 자리에 0이 하나씩 있어 각각 60+16=76번입니다.', '11시와 12시는 각각 16번입니다.', '76×4+16×2=336번입니다.'], '시간 구간을 바꿈', () => countDigit(420, 780, '0'), { figure: fig29(7, 4) }),
      V('전자시계는 9시 7분을 다음과 같이 표시합니다. 아침 9시부터 오후 1시 전까지 네 시간 동안 전자시계에 1은 모두 몇 번 표시되는지 구하시오. (단, 모든 숫자는 1분마다 새로 바뀐다고 생각합니다.)', countDigit(540, 780, '1'), '번', ['분 자리의 1은 한 시간에 16번이므로 네 시간에 64번입니다.', '시 자리의 1은 09시에 없고 10시에 1개, 11시에 2개, 12시에 1개입니다.', '시 자리에서는 60×4=240번입니다.', '240+64=304번입니다.'], '세는 숫자를 1로 바꿈', () => countDigit(540, 780, '1'), { figure: fig29(9, 7) }),
      V('전자시계는 9시 30분을 다음과 같이 표시합니다. 오전 9시 30분부터 정오 전까지 전자시계에 0은 모두 몇 번 표시되는지 구하시오. (단, 모든 숫자는 1분마다 새로 바뀐다고 생각합니다.)', countDigit(570, 720, '0'), '번', ['9시 30분~59분에는 시 자리 0이 30번, 분 자리 0이 30·40·50분의 3번으로 33번입니다.', '10시대에는 시 자리 60번과 분 자리 16번으로 76번입니다.', '11시대에는 16번입니다.', '33+76+16=125번입니다.'], '한 시간의 중간부터 세도록 바꿈', () => countDigit(570, 720, '0'), { figure: fig29(9, 30) })
    ]),
  Q(30, '경우의 수', '구슬을 철사로 잇는 서로 다른 모양', '가장 긴 줄의 구슬 수로 나누어 가지를 붙이고 돌리거나 구부려 같은 모양은 한 번만 세기',
    { hasFigure: true, note: '(방법1) 가운데에서 세 갈래, (방법2) 일렬 ㉠~㉣, (방법3) ㄱ자로 구부린 일렬. 구슬 6개·철사 5개 연결 방법 수.', solve: () => treeShapes(6) + '가지', answerNote: '모든 구슬이 하나로 이어져야 한다는 조건이 원문에 명시되어 있지 않음(유사문제에는 명시).' },
    [
      V(intro30 + '크기와 모양이 같은 구슬 7개를 철사 6개로 모두 하나로 이어지게 연결하려고 합니다. 한 구슬에는 철사를 3개까지만 연결할 수 있을 때, 연결하는 방법은 모두 몇 가지인지 구하시오.', treeShapes(7, d => d.every(k => k <= 3)), '가지', ['가장 긴 줄에 있는 구슬 수로 나눕니다.', '7개가 한 줄이면 1가지, 가장 긴 줄이 6개이면 남은 1개를 붙이는 자리에 따라 2가지입니다.', '가장 긴 줄이 5개이면 남은 2개를 붙이는 방법이 3가지입니다.', '모두 1+2+3=6가지입니다.'], '구슬을 7개로 늘리고 연결 수 제한을 둠', () => treeShapes(7, d => d.every(k => k <= 3)), { figure: fig30() }),
      V(intro30 + '크기와 모양이 같은 구슬 6개를 철사 5개로 모두 하나로 이어지게 연결하려고 합니다. 한 구슬에는 철사를 4개까지만 연결할 수 있을 때, 연결하는 방법은 모두 몇 가지인지 구하시오.', treeShapes(6, d => d.every(k => k <= 4)), '가지', ['가장 긴 줄에 있는 구슬 수로 나눕니다.', '6개가 한 줄이면 1가지, 가장 긴 줄이 5개이면 남은 1개를 붙이는 자리에 따라 2가지입니다.', '가장 긴 줄이 4개이면 남은 2개를 가운데 두 구슬에 하나씩 붙이거나 한 구슬에 모두 붙이는 2가지입니다.', '가장 긴 줄이 3개이면 한 구슬에 철사가 5개가 되어 안 됩니다. 모두 1+2+2=5가지입니다.'], '한 구슬의 연결 수를 4개까지로 제한', () => treeShapes(6, d => d.every(k => k <= 4)), { figure: fig30() }),
      V(intro30 + '크기와 모양이 같은 흰 구슬 4개와 검은 구슬 1개를 철사 4개로 모두 하나로 이어지게 연결하는 방법은 모두 몇 가지인지 구하시오.', treeShapes(5, null, true), '가지', ['색을 생각하지 않으면 모양은 한 줄, 한 갈래가 긴 세 갈래, 네 갈래의 3가지입니다.', '각 모양에서 검은 구슬을 놓는 서로 다른 자리를 셉니다.', '한 줄은 3곳, 세 갈래 모양은 4곳, 네 갈래 모양은 2곳입니다.', '모두 3+4+2=9가지입니다.'], '검은 구슬 1개를 섞어 놓는 자리까지 구분', () => treeShapes(5, null, true), { figure: fig30() })
    ])
];

module.exports = { round: 5, approval: { id: "chat 2026-12-13 middle5-6", approvedAt: "2026-12-13" }, questions };
