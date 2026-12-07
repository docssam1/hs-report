'use strict';
/* 중급 2회 유사문제 원고. 원문 쪽(q2.pdf)을 번호별로 직접 보고 작성했다.
 * 각 문항의 그림과 solve() 는 같은 데이터 상수에서 만든다. */
const L = require('../lib.js');
const { figure, line, rect, circle, polygon, path, text, arrow, grid, cards, permutations, product, range, only } = L;

const sum = list => list.reduce((a, b) => a + b, 0);
const uniq = list => [...new Set(list)];
const V = (txt, answer, solutionSteps, solve, change, extra = {}) => Object.assign({ text: txt, answer, solutionSteps, solve, change }, extra);
const combos = (list, k) => (k === 0 ? [[]] : list.flatMap((v, i) => combos(list.slice(i + 1), k - 1).map(rest => [v, ...rest])));

/* ───── 29번: 같은 숫자 8개로 등식 만들기 ─────
   답이 여러 가지라 예시 한 가지를 보여 주고 사람이 맞음·틀림만 판정한다(3회 22번과 같은 원장 결정 방식). */
function evaluateExpression(expr) {
  const tokens = expr.match(/[0-9]+|[＋－×÷()]/g);
  if (!tokens || tokens.join('') !== expr) throw new Error('허용하지 않은 기호: ' + expr);
  let at = 0;
  const atom = () => { const t = tokens[at++]; if (t !== '(') return Number(t); const v = additive(); at++; return v; };
  const multiplicative = () => { let v = atom(); while (tokens[at] === '×' || tokens[at] === '÷') { const op = tokens[at++], w = atom(); v = op === '×' ? v * w : v / w; } return v; };
  const additive = () => { let v = multiplicative(); while (tokens[at] === '＋' || tokens[at] === '－') { const op = tokens[at++], w = multiplicative(); v = op === '＋' ? v + w : v - w; } return v; };
  const value = additive();
  if (at !== tokens.length) throw new Error('식을 읽을 수 없습니다: ' + expr);
  return value;
}
function makeEquations(rows, steps, change) {
  const body = rect(6, 6, 300, 84, { stroke: '#222' }) + rows.map((r, i) => {
    const y = 30 + i * 38;
    return Array.from({ length: 8 }, (_, k) => text(30 + k * 24, y, String(r.digit), { size: 18 })).join('') + text(222, y, '= ' + r.target, { size: 18, anchor: 'start' });
  }).join('');
  const answer = '예) ' + rows.map(r => `${r.expr}=${r.target}`).join(' / ');
  return {
    text: '다음 식의 숫자 사이에 ＋, －, ×, ÷와 괄호를 넣어 등식이 성립하도록 하시오. (단, 모든 숫자 사이에 기호가 반드시 들어갈 필요는 없습니다.)',
    answer, answerContract: { kind: 'text', gradingMode: 'example-answer-right-or-wrong' },
    figure: figure(312, 96, body, '같은 숫자 8개로 된 식 두 개: ' + rows.map(r => `${r.digit} 8개 = ${r.target}`).join(', ')),
    solutionSteps: steps.concat('답은 여러 가지입니다. 숫자 8개를 순서대로 모두 쓰고 계산 결과가 맞으면 맞습니다.'), change,
    solve: () => {
      rows.forEach(r => {
        if (r.expr.replace(/[^0-9]/g, '') !== String(r.digit).repeat(8)) throw new Error('숫자 8개를 모두 쓰지 않았습니다: ' + r.expr);
        if (Math.abs(evaluateExpression(r.expr) - r.target) > 1e-9) throw new Error(r.expr + ' 의 값이 다릅니다: ' + evaluateExpression(r.expr));
      });
      return answer;
    }
  };
}


/* ───── 1번: 가로·세로 합이 같은 표 ───── */
const T1_ORIGINAL = [[13, null, 3, 16], [8, null, null, 5], [9, 6, null, 12], [null, 15, 14, null]];
const T1 = [
  [[11, 16, 5, null], [null, null, 12, 15], [20, null, null, 9], [13, 10, 19, null]],
  [[1, 29, null, 7], [23, null, null, 17], [15, null, 21, 9], [null, 5, 3, null]],
  [[null, 10, 9, null], [12, 17, null, 15], [16, null, null, 19], [11, null, 21, 8]]
];
/* 빈칸과 공통 합 S 를 미지수로 둔 8개의 줄 식을 소거법으로 푼다. 해가 하나가 아니면 오류. */
function solveTable(table) {
  const blanks = [];
  table.forEach((row, r) => row.forEach((v, c) => { if (v === null) blanks.push(r * 4 + c); }));
  const n = blanks.length + 1;
  const lines = [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => r * 4 + c)).concat([0, 1, 2, 3].map(c => [0, 1, 2, 3].map(r => r * 4 + c)));
  const rows = lines.map(cells => {
    const row = new Array(n + 1).fill(0);
    row[n - 1] = -1;
    cells.forEach(i => { const v = table[Math.floor(i / 4)][i % 4]; if (v === null) row[blanks.indexOf(i)] += 1; else row[n] -= v; });
    return row;
  });
  for (let col = 0; col < n; col++) {
    const p = rows.findIndex((row, i) => i >= col && Math.abs(row[col]) > 1e-9);
    if (p < 0) throw new Error('표의 빈칸이 하나로 정해지지 않습니다');
    [rows[col], rows[p]] = [rows[p], rows[col]];
    rows.forEach((row, i) => {
      if (i === col) return;
      const f = row[col] / rows[col][col];
      for (let k = col; k <= n; k++) row[k] -= f * rows[col][k];
    });
  }
  if (rows.slice(n).some(row => Math.abs(row[n]) > 1e-6)) throw new Error('표의 조건이 모순입니다');
  const values = rows.slice(0, n - 1).map((row, i) => Math.round(row[n] / row[i]));
  if (values.some(v => v <= 0)) throw new Error('빈칸이 자연수가 아닙니다');
  return String(sum(values));
}
function tableFigure(table) {
  const s = 46, o = 4;
  let body = '';
  table.forEach((row, r) => row.forEach((v, c) => {
    body += rect(o + c * s, o + r * s, s, s, { fill: v === null ? '#fff' : '#fdf3c4', stroke: '#9b8a5a', width: 1.2 });
    if (v !== null) body += text(o + c * s + s / 2, o + r * s + s / 2, v, { size: 18 });
  }));
  return figure(4 * s + 8, 4 * s + 8, body, '가로 4칸 세로 4칸의 수 표. 몇 칸은 비어 있다');
}
const T1_TEXT = '다음 표에서 가로와 세로의 합이 모두 같도록 빈칸을 채울 때, 빈칸에 알맞은 수의 합을 구하세요.';

/* ───── 3번: 세 방향으로 관통하는 검은 블록 ───── */
// front: [열 x, 위에서 z], top: [열 x, 앞에서 y], side: [앞에서 y, 위에서 z]  (모두 1부터)
const B3_ORIGINAL = { w: 6, d: 5, h: 5, front: [[2, 2], [5, 2], [3, 3], [5, 4]], top: [[2, 2], [4, 2], [4, 4], [5, 3]], side: [[2, 2], [5, 2], [3, 4]] };
const B3 = [
  { w: 6, d: 5, h: 5, front: [[2, 2], [4, 2], [3, 4], [5, 3]], top: [[2, 3], [4, 2], [3, 4], [5, 4]], side: [[3, 2], [4, 3], [2, 4]] },
  { w: 5, d: 5, h: 5, front: [[2, 2], [4, 2], [3, 3], [2, 4]], top: [[2, 4], [3, 2], [4, 3]], side: [[2, 2], [4, 4], [3, 3], [2, 4]] },
  { w: 6, d: 6, h: 4, front: [[2, 2], [5, 2], [3, 3], [4, 3]], top: [[2, 3], [4, 5], [5, 2], [3, 4]], side: [[3, 2], [5, 3], [2, 3]] }
];
function blackCount(m) {
  let n = 0;
  const has = (list, a, b) => list.some(p => p[0] === a && p[1] === b);
  for (let x = 1; x <= m.w; x++) for (let y = 1; y <= m.d; y++) for (let z = 1; z <= m.h; z++) {
    if (has(m.front, x, z) || has(m.top, x, y) || has(m.side, y, z)) n++;
  }
  return n;
}
function blockSteps(m) {
  const a = m.front.length * m.d, b = m.top.length * m.h, c = m.side.length * m.w;
  const cells = [];
  m.front.forEach(([x, z]) => range(1, m.d).forEach(y => cells.push(`${x},${y},${z}`)));
  m.top.forEach(([x, y]) => range(1, m.h).forEach(z => cells.push(`${x},${y},${z}`)));
  m.side.forEach(([y, z]) => range(1, m.w).forEach(x => cells.push(`${x},${y},${z}`)));
  const times = {};
  cells.forEach(k => { times[k] = (times[k] || 0) + 1; });
  const twice = Object.values(times).filter(v => v === 2).length, thrice = Object.values(times).filter(v => v === 3).length;
  return [
    `앞면에서 들어가는 줄은 ${m.front.length}개이고 한 줄에 ${m.d}개씩이므로 ${a}개입니다.`,
    `윗면에서 들어가는 줄은 ${m.top.length}개이고 한 줄에 ${m.h}개씩이므로 ${b}개, 옆면에서 들어가는 줄은 ${m.side.length}개이고 한 줄에 ${m.w}개씩이므로 ${c}개입니다.`,
    `층별로 그려 보면 두 줄이 만나는 블록이 ${twice}개, 세 줄이 만나는 블록이 ${thrice}개입니다.`,
    `겹쳐 센 것을 빼면 ${a}+${b}+${c}-${twice}-${thrice}×2=${a + b + c - twice - 2 * thrice}(개)입니다.`
  ];
}
function blockFigure(m) {
  const s = 30, dx = 15, dy = 13.5, x0 = 6, y0 = 6 + m.d * dy;
  const has = (list, a, b) => list.some(p => p[0] === a && p[1] === b);
  const style = black => ({ fill: black ? '#3f4846' : '#fff', stroke: '#333', width: 1 });
  let body = '';
  for (let x = 1; x <= m.w; x++) for (let z = 1; z <= m.h; z++) body += rect(x0 + (x - 1) * s, y0 + (z - 1) * s, s, s, style(has(m.front, x, z)));
  for (let x = 1; x <= m.w; x++) for (let y = 1; y <= m.d; y++) {
    const px = x0 + (x - 1) * s + (y - 1) * dx, py = y0 - (y - 1) * dy;
    body += polygon([[px, py], [px + s, py], [px + s + dx, py - dy], [px + dx, py - dy]], style(has(m.top, x, y)));
  }
  for (let y = 1; y <= m.d; y++) for (let z = 1; z <= m.h; z++) {
    const px = x0 + m.w * s + (y - 1) * dx, py = y0 + (z - 1) * s - (y - 1) * dy;
    body += polygon([[px, py], [px + dx, py - dy], [px + dx, py - dy + s], [px, py + s]], style(has(m.side, y, z)));
  }
  return figure(x0 * 2 + m.w * s + m.d * dx, 12 + m.h * s + m.d * dy, body, `가로 ${m.w}칸 세로 ${m.d}칸 높이 ${m.h}칸으로 쌓은 블록. 세 겉면의 몇 칸이 검다`);
}

/* ───── 5번: 정사각형이 아닌 직사각형 ───── */
function nonSquares(cols, rows) {
  let n = 0;
  for (let x1 = 0; x1 <= cols; x1++) for (let x2 = x1 + 1; x2 <= cols; x2++)
    for (let y1 = 0; y1 <= rows; y1++) for (let y2 = y1 + 1; y2 <= rows; y2++) if (x2 - x1 !== y2 - y1) n++;
  return String(n);
}
function gridFigure(cols, rows) {
  const s = 32;
  return figure(cols * s + 8, rows * s + 8, rect(4, 4, cols * s, rows * s, { fill: '#fdf6c9', stroke: '#8a8660' }) + grid(4, 4, cols, rows, s, { stroke: '#8a8660' }), `가로 ${cols}칸 세로 ${rows}칸 모눈`);
}
function rectSteps(cols, rows) {
  const a = (cols + 1) * cols / 2, b = (rows + 1) * rows / 2;
  const sq = range(0, Math.min(cols, rows) - 1).map(i => (cols - i) * (rows - i));
  return [
    `직사각형은 세로선 ${cols + 1}개 중 2개, 가로선 ${rows + 1}개 중 2개를 고르면 하나씩 정해지므로 ${a}×${b}=${a * b}(개)입니다.`,
    `정사각형은 한 변이 1칸, 2칸, …인 것을 차례로 세면 ${sq.join('+')}=${sum(sq)}(개)입니다.`,
    `정사각형이 아닌 직사각형은 ${a * b}-${sum(sq)}=${a * b - sum(sq)}(개)입니다.`
  ];
}

/* ───── 7번: 곧게 잘라 만드는 최대 조각 ───── */
/* 서로 평행하지 않고 세 선이 한 점을 지나지 않는 n개의 선을 실제로 놓고 조각 수(1+선+교점)를 센다. */
function maxPieces(n) {
  const lines = range(1, n).map(i => { const t = i * 0.13; return { a: Math.cos(t), b: Math.sin(t), c: 0.001 * i * i + 0.0007 * i * i * i / n }; });
  const points = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const p = lines[i], q = lines[j], det = p.a * q.b - p.b * q.a;
    const x = (p.c * q.b - p.b * q.c) / det, y = (p.a * q.c - p.c * q.a) / det;
    if (Math.hypot(x, y) < 10 && !points.some(r => Math.hypot(r[0] - x, r[1] - y) < 1e-9)) points.push([x, y]);
  }
  return 1 + n + points.length;
}
const minCuts = people => String(only([range(1, 30).find(n => maxPieces(n) >= people)]));
function pizzaFigure(seed) {
  let body = circle(70, 70, 64, { fill: '#e9b768', stroke: '#8a5a22', width: 1.6 }) + circle(70, 70, 55, { fill: '#fbe6a6', stroke: '#c99a4a', width: 1 });
  const spots = [[48, 40], [82, 34], [102, 62], [66, 62], [36, 74], [90, 90], [58, 98], [76, 112], [104, 88], [46, 56]];
  spots.forEach(([x, y], i) => {
    const turn = seed * 1.9, px = 70 + (x - 70) * Math.cos(turn) - (y - 70) * Math.sin(turn), py = 70 + (x - 70) * Math.sin(turn) + (y - 70) * Math.cos(turn);
    body += i % 3 === 2 ? rect(+(px - 4).toFixed(1), +(py - 4).toFixed(1), 8, 8, { fill: '#7da34c', stroke: '#4f6d2c', width: 1 }) : circle(+px.toFixed(1), +py.toFixed(1), 7, { fill: '#c75a3d', stroke: '#8e3622', width: 1 });
  });
  return figure(140, 140, body, '둥근 피자 한 판');
}
const pizzaText = n => `둥근 피자 한 판을 곧게 잘라 ${n}명이 한 조각씩 나누어 먹으려고 합니다. 조각의 크기는 서로 달라도 되고, 자른 조각을 옮기거나 겹치지 않습니다. 최소 몇 번 잘라야 할까요?`;
const pizzaSteps = (n, k) => [
  `자를 때마다 앞의 선과 모두 만나게 자르면 조각이 1개, 2개, 3개, …씩 더 늘어납니다.`,
  `${k - 1}번 자르면 최대 1+(1+2+…+${k - 1})=${1 + k * (k - 1) / 2}(조각)이어서 ${n}명에게 모자랍니다.`,
  `${k}번 자르면 최대 ${1 + k * (k + 1) / 2}조각이 되어 ${n}명이 먹을 수 있으므로 최소 ${k}번입니다.`
];

/* ───── 8번: ㄱ자 띠가 번갈아 놓이는 모양 ───── */
const shellShape = (col, fromBottom) => (Math.max(col, fromBottom) % 2 === 0 ? 'circle' : 'square');
function shapeDiff(size) {
  let c = 0, s = 0;
  for (let x = 0; x < size; x++) for (let y = 0; y < size; y++) (shellShape(x, y) === 'circle' ? c++ : s++);
  return Math.abs(c - s);
}
function patternFigure(sizes, names) {
  const u = 17, gap = 22, maxSize = Math.max(...sizes), baseY = 6 + maxSize * u;
  let x = 6, body = '';
  sizes.forEach((size, i) => {
    for (let col = 0; col < size; col++) for (let row = 0; row < size; row++) {
      const px = x + col * u, py = baseY - (row + 1) * u;
      body += shellShape(col, row) === 'circle' ? circle(px + u / 2, py + u / 2, 6.5, { fill: '#ef8fae', stroke: '#9c3f5e', width: 1 }) : rect(px + 2, py + 2, 13, 13, { fill: '#8fd0c8', stroke: '#2d6f68', width: 1 });
    }
    body += text(x + size * u / 2, baseY + 14, names[i], { size: 13 });
    x += size * u + gap;
  });
  body += text(x + 2, baseY - 2 * u, '……', { size: 14 });
  return figure(x + 20, baseY + 28, body, '네모와 동그라미를 규칙에 따라 늘어놓은 모양');
}
const FOUR = ['첫 번째', '두 번째', '세 번째', '네 번째'];

/* ───── 9번: 주고받은 뒤의 배수 관계 ───── */
const candy = ({ give, eatA, eatB, times }) => String(only(range(1, 200).filter(n => {
  const a = n - give - eatA, b = n + give - eatB;
  return a > 0 && give >= eatB && b === times * a;
})));
const candyText = p => `같은 개수의 사탕이 들어 있는 봉지 2개를 형과 동생이 한 봉지씩 나누어 가졌습니다. 형은 동생에게 사탕 ${p.give}개를 준 뒤 ${p.eatA}개를 먹었고, 동생은 형에게 받은 사탕 중 ${p.eatB}개를 먹었더니 동생의 사탕 수가 형의 사탕 수의 ${p.times}배가 되었습니다. 처음 한 봉지에 들어 있던 사탕은 몇 개입니까?`;
const CANDY = [{ give: 4, eatA: 6, eatB: 2, times: 2 }, { give: 5, eatA: 3, eatB: 1, times: 3 }, { give: 6, eatA: 4, eatB: 3, times: 2 }];

/* ───── 10번: 겉면을 걷어낸 뒤 남는 쌓기나무 ───── */
// 뒤쪽 두 벽이 평평한 계단 모양: k층은 a,b 가 모두 k 이상인 칸
const pyramidCubes = ({ p, q }) => {
  const cubes = [];
  for (let h = 0; h < Math.min(p, q); h++) for (let a = h; a < p; a++) for (let b = h; b < q; b++) cubes.push([a, b, h]);
  return cubes;
};
function innerCubes(m) {
  const set = new Set(pyramidCubes(m).map(String));
  const around = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  return String(pyramidCubes(m).filter(c => around.every(d => set.has(String([c[0] + d[0], c[1] + d[1], c[2] + d[2]])))).length);
}
function pyramidFigure({ p, q }) {
  const w = 19, d = 12.6, H = 24, layers = Math.min(p, q);
  const raw = (a, b, h) => [(a - b) * w, -(a + b) * d - h * H];
  const pts = [];
  pyramidCubes({ p, q }).forEach(([a, b, h]) => [0, 1].forEach(i => [0, 1].forEach(j => [0, 1].forEach(k => pts.push(raw(a + i, b + j, h + k))))));
  const minX = Math.min(...pts.map(v => v[0])), maxX = Math.max(...pts.map(v => v[0])), minY = Math.min(...pts.map(v => v[1])), maxY = Math.max(...pts.map(v => v[1]));
  const P = (a, b, h) => { const r = raw(a, b, h); return [+(r[0] - minX + 4).toFixed(2), +(r[1] - minY + 4).toFixed(2)]; };
  const face = { fill: '#fff', stroke: '#222', width: 1.2 };
  const body = pyramidCubes({ p, q }).sort((u, v) => u[2] - v[2] || (v[0] + v[1]) - (u[0] + u[1])).map(([a, b, h]) =>
    polygon([P(a, b, h), P(a + 1, b, h), P(a + 1, b, h + 1), P(a, b, h + 1)], face) +
    polygon([P(a, b, h), P(a, b + 1, h), P(a, b + 1, h + 1), P(a, b, h + 1)], face) +
    polygon([P(a, b, h + 1), P(a + 1, b, h + 1), P(a + 1, b + 1, h + 1), P(a, b + 1, h + 1)], face)).join('');
  return figure(Math.ceil(maxX - minX + 8), Math.ceil(maxY - minY + 8), body, `계단 모양으로 ${layers}층까지 쌓은 쌓기나무`);
}
const PYRAMID_TEXT = '다음 쌓기나무에서 아래면을 포함하여 겉면에 있는 쌓기나무를 모두 걷어내면 몇 개의 쌓기나무가 남을까요?';
function pyramidSteps({ p, q }) {
  const layers = Math.min(p, q), rows = [];
  for (let h = 1; h < layers; h++) { const a = p - 2 - h, b = q - 2 - h; if (a > 0 && b > 0) rows.push([h + 1, a, b]); }
  return [
    `아래에서부터 층마다 놓인 쌓기나무는 ${range(0, layers - 1).map(h => `${p - h}×${q - h}`).join(', ')} 모양입니다.`,
    `1층은 바닥에 닿아 모두 겉면입니다. 위층부터는 둘레와 위가 비어 있는 것을 빼면 ${rows.map(([f, a, b]) => `${f}층 ${a}×${b}=${a * b}개`).join(', ')}가 속에 있습니다.`,
    `남는 쌓기나무는 ${rows.map(([, a, b]) => a * b).join('+')}=${sum(rows.map(([, a, b]) => a * b))}(개)입니다.`
  ];
}
const PYRAMIDS = [{ p: 7, q: 7 }, { p: 8, q: 7 }, { p: 8, q: 6 }];

/* ───── 11번: 주사위 굴리기 ───── */
// 칸 [열, 줄]. 줄 0 이 뒤쪽, 줄 번호가 커질수록 앞쪽
const DIE_ORIGINAL = { top: 2, front: 3, right: 1, start: [0, 0], cells: [[1, 0], [2, 0], [2, 1], [1, 1], [0, 1]] };
const DIE = [
  { top: 1, front: 5, right: 3, start: [2, 0], cells: [[1, 0], [0, 0], [0, 1], [1, 1], [2, 1]] },
  { top: 6, front: 4, right: 2, start: [0, 0], cells: [[1, 0], [2, 0], [3, 0], [3, 1], [2, 1]] },
  { top: 4, front: 1, right: 2, start: [0, 0], cells: [[1, 0], [2, 0], [2, 1], [2, 2], [1, 2]] }
];
const DIR_NAME = { E: '오른쪽', W: '왼쪽', S: '앞쪽', N: '뒤쪽' };
function moves(m) {
  let at = m.start;
  return m.cells.map(c => {
    const dx = c[0] - at[0], dy = c[1] - at[1];
    if (Math.abs(dx) + Math.abs(dy) !== 1) throw new Error('이웃하지 않은 칸으로는 굴릴 수 없습니다');
    at = c;
    return dx === 1 ? 'E' : dx === -1 ? 'W' : dy === 1 ? 'S' : 'N';
  });
}
/* 검산: 각 눈이 향하는 방향 벡터(x 오른쪽, y 앞쪽, z 위)를 90도씩 돌려 바닥 눈을 읽는다. */
function dieBottomSum(m) {
  let faces = [[m.top, [0, 0, 1]], [7 - m.top, [0, 0, -1]], [m.front, [0, 1, 0]], [7 - m.front, [0, -1, 0]], [m.right, [1, 0, 0]], [7 - m.right, [-1, 0, 0]]];
  const turn = { E: ([x, y, z]) => [z, y, -x], W: ([x, y, z]) => [-z, y, x], S: ([x, y, z]) => [x, z, -y], N: ([x, y, z]) => [x, -z, y] };
  let total = 0;
  moves(m).forEach(dir => {
    faces = faces.map(([n, v]) => [n, turn[dir](v)]);
    total += only(faces.filter(([, v]) => v[2] === -1))[0];
  });
  return String(total);
}
function dieSteps(m) {
  let s = { T: m.top, B: 7 - m.top, F: m.front, K: 7 - m.front, R: m.right, L: 7 - m.right };
  const bottoms = moves(m).map(dir => {
    const o = s;
    if (dir === 'E') s = { T: o.L, B: o.R, R: o.T, L: o.B, F: o.F, K: o.K };
    else if (dir === 'W') s = { T: o.R, B: o.L, L: o.T, R: o.B, F: o.F, K: o.K };
    else if (dir === 'S') s = { T: o.K, B: o.F, F: o.T, K: o.B, R: o.R, L: o.L };
    else s = { T: o.F, B: o.K, K: o.T, F: o.B, R: o.R, L: o.L };
    return s.B;
  });
  const path_ = moves(m).map(d => DIR_NAME[d]).join(' → ');
  return [
    `마주 보는 면의 합이 7이므로 처음 바닥의 눈은 ${7 - m.top}, 뒷면은 ${7 - m.front}, 왼쪽 면은 ${7 - m.right}입니다.`,
    `주사위는 ${path_}의 순서로 굴러갑니다.`,
    `한 번 굴릴 때마다 가는 쪽 옆면이 바닥이 되므로 ①부터 ⑤까지 바닥의 눈은 ${bottoms.join(', ')}입니다.`,
    `합은 ${bottoms.join('+')}=${sum(bottoms)}입니다.`
  ];
}
const PIPS = { 1: [[.5, .5]], 2: [[.28, .5], [.72, .5]], 3: [[.22, .8], [.5, .5], [.78, .2]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.28, .2], [.72, .2], [.28, .5], [.72, .5], [.28, .8], [.72, .8]] };
function dieFigure(m) {
  const W = 60, k = 26, D = 34, H = 56, all = [m.start, ...m.cells];
  const rows = Math.max(...all.map(c => c[1])) + 1, cols = Math.max(...all.map(c => c[0])) + 1;
  const X0 = 30 + rows * k, Y0 = 92;
  const P = (i, j) => [X0 + i * W - j * k, Y0 + j * D];
  const marks = ['①', '②', '③', '④', '⑤'];
  let body = '';
  all.forEach(([i, j]) => { body += polygon([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], { fill: '#fff' }); });
  m.cells.forEach(([i, j], n) => { const [x, y] = P(i, j); body += text(x + W / 2 - k / 2, y + D / 2, marks[n], { size: 19 }); });
  const [sx, sy] = m.start;
  const A = P(sx, sy + 1), B = P(sx + 1, sy + 1);
  const up = [k, -D];
  const f = [[A[0], A[1] - H], [B[0], B[1] - H], B, A];
  const topFace = [[f[0][0] + up[0], f[0][1] + up[1]], [f[1][0] + up[0], f[1][1] + up[1]], f[1], f[0]];
  const rightFace = [f[1], [f[1][0] + up[0], f[1][1] + up[1]], [f[2][0] + up[0], f[2][1] + up[1]], f[2]];
  [f, topFace, rightFace].forEach(face => { body += polygon(face, { fill: '#fff' }); });
  const dots = (face, value, r) => PIPS[value].map(([u, v]) => {
    const [p0, p1, , p3] = face;
    return circle(+(p0[0] + u * (p1[0] - p0[0]) + v * (p3[0] - p0[0])).toFixed(1), +(p0[1] + u * (p1[1] - p0[1]) + v * (p3[1] - p0[1])).toFixed(1), r, { fill: '#111', width: 0.5 });
  }).join('');
  body += dots(f, m.front, 3.8) + dots(topFace, m.top, 3.2) + dots(rightFace, m.right, 2.7);
  const centre = ([i, j]) => { const [x, y] = P(i, j); return [x + W / 2 - k / 2, y + D / 2]; };
  const curve = (p, c, q) => {
    const a = Math.atan2(q[1] - c[1], q[0] - c[0]), s = 8;
    const wing = t => [+(q[0] - s * Math.cos(a + t)).toFixed(1), +(q[1] - s * Math.sin(a + t)).toFixed(1)];
    return path(`M ${p[0]} ${p[1]} Q ${c[0]} ${c[1]} ${q[0]} ${q[1]}`) + polygon([q, wing(0.42), wing(-0.42)], { fill: '#222', width: 0.5 });
  };
  let at = m.start;
  m.cells.forEach((c, n) => {
    const dir = moves(m)[n], a = centre(at), b = centre(c);
    if (n === 0) {
      const target = [b[0] + 4, P(c[0], c[1])[1] - 1];
      const from = dir === 'E' ? [B[0] + k * 0.7 + 2, B[1] - H - D * 0.35] : [A[0] + k * 0.5 - 2, A[1] - H - D * 0.5];
      body += curve(from, [target[0], from[1] - (dir === 'E' ? 14 : 4)], target);
    } else if (dir === 'E' || dir === 'W') {
      const edgeY = c[1] === 0 ? P(0, 0)[1] : P(0, c[1] + 1)[1], bend = c[1] === 0 ? -30 : 30;
      const shift = c[1] === 0 ? 0 : -k * 0.5;
      const ax = a[0] + shift, bx = b[0] + shift;
      body += curve([ax + (bx - ax) * 0.2, edgeY], [(ax + bx) / 2, edgeY + bend], [bx - (bx - ax) * 0.2, edgeY]);
    } else {
      // 판의 바깥쪽(왼쪽 또는 오른쪽 가장자리)으로 휘는 화살표
      const east = !all.some(o => o[1] === c[1] && o[0] > c[0]) && !all.some(o => o[1] === at[1] && o[0] > at[0]);
      const edge = (cell, t) => { const [x, y] = P(cell[0] + (east ? 1 : 0), cell[1]); return [x - k * t, y + D * t]; };
      const p = edge(at, 0.45), q = edge(c, 0.55);
      body += curve(p, [east ? Math.max(p[0], q[0]) + 28 : Math.min(p[0], q[0]) - 28, (p[1] + q[1]) / 2], q);
    }
    at = c;
  });
  return figure(X0 + cols * W + 40, Y0 + rows * D + 26, body, '칸을 따라 굴리는 주사위와 이동 방향 화살표');
}
const dieText = '주사위에서 마주 보는 면에 있는 눈의 수의 합은 7입니다. 주사위를 아래 그림과 같이 놓고 화살표 방향으로 굴려 ⑤의 칸까지 움직일 때, ①부터 ⑤까지 주사위의 바닥면에 나오는 눈의 수의 합은 얼마입니까?';

/* ───── 12번: 양팔저울 ───── */
// t 세모, s 네모, c 동그라미
const SCALE_ORIGINAL = { A: [['t', 's'], ['s', 's', 's']], B: [['c', 'c'], ['s', 's', 't', 't']], C: ['c', 'c', 't'] };
const SCALES = [
  { A: [['t', 's'], ['s', 's', 's', 's']], B: [['c', 'c'], ['s', 's', 't', 't']], C: ['c', 'c', 't'] },
  { A: [['t', 't', 's', 's'], ['s', 's', 's', 's', 's', 's', 's', 's']], B: [['c', 'c', 'c'], ['s', 's', 's', 't', 't', 't']], C: ['c', 'c', 't', 's'] },
  { A: [['t', 's', 's'], ['s', 's', 's', 's', 's', 's']], B: [['c', 'c', 's', 's'], ['t', 't']], C: ['c', 'c', 'c', 't'] }
];
function scaleAnswer(m) {
  const answers = [];
  product([range(1, 6), range(1, 40), range(1, 60)]).forEach(([s, t, c]) => {
    const w = list => sum(list.map(k => ({ s, t, c })[k]));
    if (w(m.A[0]) === w(m.A[1]) && w(m.B[0]) === w(m.B[1])) {
      if (w(m.C) % s !== 0) throw new Error('네모 개수가 정수가 아닙니다');
      answers.push(w(m.C) / s);
    }
  });
  return String(only(uniq(answers)));
}
function scaleFigure(m) {
  const shape = (k, x, y) => (k === 's' ? rect(x - 7, y - 7, 14, 14, { fill: '#bdb184', stroke: '#6f6440', width: 1 }) : k === 'c' ? circle(x, y, 8, { fill: '#bdb184', stroke: '#6f6440', width: 1 }) : polygon([[x, y - 8], [x - 9, y + 7], [x + 9, y + 7]], { fill: '#bdb184', stroke: '#6f6440', width: 1 }));
  const load = (items, cx, base) => {
    const per = 4;
    return items.map((k, i) => {
      const row = Math.floor(i / per), inRow = Math.min(per, items.length - row * per);
      return shape(k, cx - (inRow - 1) * 10 + (i % per) * 20, base - 9 - row * 19);
    }).join('');
  };
  const scale = (x, y, left, right, name) => {
    const l = x + 46, r = x + 154;
    return [l, r].map(cx => path(`M ${cx - 42} ${y} Q ${cx} ${y + 16} ${cx + 42} ${y} Z`) + line(cx, y + 8, cx, y + 24)).join('') +
      line(l, y + 24, r, y + 24) + polygon([[x + 100, y + 24], [x + 86, y + 46], [x + 114, y + 46]], { fill: '#ddd' }) +
      text(x + 100, y + 38, name, { size: 12 }) + load(left, l, y) + load(right, r, y);
  };
  const body = scale(2, 54, m.A[0], m.A[1], 'A') + scale(208, 54, m.B[0], m.B[1], 'B') + scale(105, 164, m.C, [], 'C');
  return figure(410, 214, body, '모양 추를 올린 양팔저울 A, B, C. C의 한쪽 접시는 비어 있다');
}
const SCALE_TEXT = '다음 양팔저울이 모두 평형을 이루려면, C의 빈 접시에 ■를 몇 개 놓아야 하는지 구하시오.';

/* ───── 13번: 지불할 수 있는 금액 ───── */
const payable = counts => String(uniq(product(counts.map(([, n]) => range(0, n))).map(pick => sum(pick.map((k, i) => k * counts[i][0]))).filter(v => v > 0)).length);
const moneyText = ([a, b, c]) => `1000원짜리 지폐 ${a}장, 500원짜리 동전 ${b}개, 100원짜리 동전 ${c}개가 있습니다. 이 돈으로 거스름돈 없이 지불할 수 있는 금액은 모두 몇 가지일까요?`;
const moneySteps = ([a, b, c]) => {
  const big = (a * 1000 + b * 500) / 500;
  return [
    `1000원짜리와 500원짜리로 만들 수 있는 금액은 0원부터 ${a * 1000 + b * 500}원까지 500원 간격으로 ${big + 1}가지입니다.`,
    `100원짜리로는 0원부터 ${c * 100}원까지 ${c + 1}가지를 더할 수 있고, ${c * 100}원은 500원보다 작아 같은 금액이 겹치지 않습니다.`,
    `0원을 빼면 ${big + 1}×${c + 1}-1=${(big + 1) * (c + 1) - 1}(가지)입니다.`
  ];
};
const MONEY = [[2, 5, 3], [1, 4, 4], [4, 3, 3]];
const money = ([a, b, c]) => [[1000, a], [500, b], [100, c]];

/* ───── 14번: 시침과 분침의 직각 ───── */
/* 1/11분 간격으로 시계를 돌리면 두 바늘 사이 각(반 도 단위)이 1씩 늘어난다. */
function rightAngles(fromHour, toHour) {
  let n = 0;
  for (let s = fromHour * 660; s <= toHour * 660; s++) if (s % 720 === 180 || s % 720 === 540) n++;
  return String(n);
}

/* ───── 16번: 카드 곱의 최솟값 ───── */
function smallestProduct(digits) {
  let best = Infinity, found = [];
  permutations(digits).forEach(p => {
    const a = Number(p.slice(0, 3).join('')), v = a * Number(p.slice(3).join(''));
    if (v < best) { best = v; found = [a]; } else if (v === best) found.push(a);
  });
  return String(only(uniq(found)));
}
const cardFigure = digits => figure(digits.length * 42 - 8 + 12, 54, cards(6, 6, digits), `숫자 카드 ${digits.join(', ')}`);
const cardText = '다음 7장의 숫자 카드를 한 번씩만 사용하여 (세 자리 수)×(네 자리 수)의 곱셈식을 만들 때, 곱이 가장 작은 경우의 세 자리 수는 얼마입니까?';
const hasFinal = n => [0, 1, 3, 6, 7, 8].includes(n % 10);
const eul = n => n + (hasFinal(n) ? '을' : '를');
const eun = n => n + (hasFinal(n) ? '은' : '는');
const cardSteps = d => [
  `곱을 작게 하려면 두 수의 높은 자리에 작은 숫자를 놓아야 하므로, 두 수의 가장 높은 자리에는 ${d[0]}, ${eul(d[1])} 놓습니다.`,
  `다음 자리에는 ${d[2]}, ${d[3]}, 그다음 자리에는 ${d[4]}, ${eul(d[5])} 놓고 남은 ${eun(d[6])} 네 자리 수의 일의 자리에 놓습니다.`,
  `같은 자리의 두 숫자는 어느 쪽에 놓을지 곱을 비교하면, 세 자리 수 ${d[0]}${d[2]}${d[4]}, 네 자리 수 ${d[1]}${d[3]}${d[5]}${d[6]}일 때 곱이 가장 작습니다.`,
  `따라서 세 자리 수는 ${d[0]}${d[2]}${d[4]}입니다.`
];
const CARDS = [[2, 3, 4, 5, 6, 7, 8], [1, 2, 4, 5, 7, 8, 9], [2, 3, 5, 6, 7, 8, 9]];

/* ───── 17번 ───── */
const distinctSums = (total, parts) => String(combos(range(1, total), parts).filter(c => sum(c) === total).length);

/* ───── 18번: 이어 쓴 수 ───── */
function digitDiff(last, fromLeft, fromRight) {
  const s = range(1, last).join('');
  return String(Math.abs(Number(s[fromLeft - 1]) - Number(s[s.length - fromRight])));
}
function sequenceFigure(last) {
  const tail = [last - 2, last - 1, last].join('').split('');
  const shown = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '1', '0', '1', '1', '1', '2', '…', ...tail];
  const body = rect(4, 4, 392, 34, {}) + shown.map((v, i) => text(16 + i * 15.35, 21, v, { size: 15 })).join('');
  return figure(400, 42, body, `1부터 ${last}까지의 자연수를 이어 쓴 숫자열`);
}
const seqText = (last, a, b) => `1부터 ${last}까지의 자연수를 아래와 같이 차례로 이어 적을 때, 왼쪽에서 ${a}번째 숫자와 오른쪽에서 ${b}번째 숫자의 차를 구하세요.`;

/* ───── 19번 ───── */
const digitSumCount = total => String(range(1, 999).filter(n => sum(String(n).split('').map(Number)) === total).length);

/* ───── 20번: 대각선 지그재그 배열 ───── */
/* 표를 한 칸씩 따라 걸으며 만든다. mirror 면 가로·세로를 바꾼 배열. */
function zigzag(upto, mirror) {
  const pos = {};
  let r = 1, c = 1, goingDownLeft = true;
  for (let n = 1; n <= upto; n++) {
    pos[n] = mirror ? [c, r] : [r, c];
    const d = r + c - 1;
    if (d === 1) { c = 2; goingDownLeft = true; continue; }
    if (goingDownLeft) { if (c === 1) { r += 1; goingDownLeft = false; } else { r += 1; c -= 1; } }
    else if (r === 1) { c += 1; goingDownLeft = true; } else { r -= 1; c += 1; }
  }
  return pos;
}
function zigzagFigure(mirror) {
  const pos = zigzag(18, mirror);
  const at = (r, c) => Object.keys(pos).find(n => pos[n][0] === r && pos[n][1] === c);
  // [행, 열]. 원문 상자에 보이는 18개의 수와 말줄임표 자리 (mirror 는 행과 열을 바꿈)
  const flip = ([r, c]) => (mirror ? [c, r] : [r, c]);
  const shown = [6, 5, 4, 2, 1].flatMap((n, i) => range(1, n).map(c => flip([i + 1, c])));
  const dots = [[1, 7], [2, 6], [3, 5], [4, 3], [5, 2], [6, 1]].map(flip).concat(mirror ? [[4, 4]] : []);
  const X = c => 34 + (c - 1) * 48, Y = r => 26 + (r - 1) * 28;
  const width = X(Math.max(...dots.map(d => d[1]))) + 36, height = Y(Math.max(...dots.map(d => d[0]))) + 26;
  const body = rect(4, 4, width - 8, height - 8, { rx: 12, stroke: '#999' }) +
    shown.map(([r, c]) => text(X(c), Y(r), at(r, c))).join('') + dots.map(([r, c]) => text(X(c), Y(r), '…')).join('');
  return figure(width, height, body, '자연수를 대각선 방향으로 오가며 배열한 표');
}
const zigText = (example, n) => `1부터 시작하여 자연수를 다음과 같이 배열하였습니다. 8은 ${example[0]}행 ${example[1]}번째 수라고 할 때, ${eun(n)} 몇 행 몇 번째 수일까요?`;
const zigSolve = (n, mirror) => { const p = zigzag(n, mirror)[n]; return `${p[0]}행 ${p[1]}번째`; };
const zigContract = (r, c) => ({ answerContract: { kind: 'ordered-pair', order: ['행', '번째'], units: ['행', '번째'], values: [r, c] } });

/* ───── 21번 ───── */
const bigDigitSum = (a, b, n) => String(sum(String(BigInt(String(a).repeat(n)) * BigInt(String(b).repeat(n))).split('').map(Number)));
const bigText = (a, b, n) => `두 ${n}자리 수의 곱 ${String(a).repeat(n)}×${String(b).repeat(n)}${hasFinal(b) ? '을' : '를'} 계산한 결과에서 각 자리의 숫자를 모두 더하면 얼마입니까?`;

/* ───── 22번: 이어진 세 원 ───── */
function ringSums(numbers) {
  const found = permutations(numbers).filter(([ga, na, da, ra, ma]) => ga + na === na + da + ra && na + da + ra === ra + ma && na < ra);
  return uniq(found.map(p => p[1] + p[3])).sort((a, b) => a - b);
}
const ringText = numbers => `가, 나, 다, 라, 마에 ${numbers.join(', ')}의 5개의 수를 한 번씩 써서 한 원 안에 있는 수의 합이 서로 같아지도록 만들려고 합니다. 나가 라보다 작을 때, 나+라가 될 수 있는 수를 모두 구하시오.`;
function ringFigure() {
  const body = [75, 158, 241].map(x => circle(x, 74, 64, { stroke: '#3f8f3f', width: 1.6 })).join('') +
    [['가', 44], ['나', 116], ['다', 158], ['라', 200], ['마', 272]].map(([v, x]) => text(x, 74, v, { size: 16 })).join('');
  return figure(316, 148, body, '옆으로 이어져 겹친 원 3개와 다섯 영역 가, 나, 다, 라, 마');
}
const ringAnswer = values => ({ answerContract: { kind: 'all-answers-unordered-set', values } });

/* ───── 23번: 직선으로 만드는 정삼각형 ───── */
/* 방향 6가지(0°,30°,…,150°)에 직선을 나누어 놓는 모든 경우를 센다.
   세 방향이 서로 60° 간격이고 세 선이 한 점에서 만나지 않으면 정삼각형 하나다. */
function maxTriangles(n) {
  let best = 0;
  const walk = (dir, left, counts) => {
    if (dir === 5) { const c = counts.concat(left); best = Math.max(best, c[0] * c[2] * c[4] + c[1] * c[3] * c[5]); return; }
    for (let k = 0; k <= left; k++) walk(dir + 1, left - k, counts.concat(k));
  };
  walk(0, n, []);
  // 실제 선을 놓아 보아 세 선이 겹치는 점 없이 위 개수가 가능한지 확인
  const parts = [Math.floor(n / 3), Math.floor((n + 1) / 3), Math.floor((n + 2) / 3)];
  const u = range(1, parts[0]), v = range(1, parts[1]).map(i => i * 10), w = range(1, parts[2]).map(i => 1000 + i);
  const real = product([u, v, w]).filter(([x, y, z]) => z !== x + y).length;
  if (real !== best) throw new Error('최대 개수를 실제 배치로 만들지 못했습니다');
  return String(best);
}
function lineFigure(style) {
  const flip = style === 1;
  const [one, two] = style === 2 ? [[84], [66, 100]] : [[96], [78, 98]];
  const picture = (ox, ys) => {
    const Y = y => (flip ? 120 - y : y);
    return line(ox + 30, Y(8), ox + 90, Y(112)) + line(ox + 70, Y(8), ox + 10, Y(112)) + ys.map(y => line(ox + 2, Y(y), ox + 98, Y(y))).join('');
  };
  const body = picture(30, one) + text(80, 136, '1개') + picture(200, two) + text(250, 136, '2개');
  return figure(330, 150, body, '직선 3개로 만든 정삼각형 1개와 직선 4개로 만든 정삼각형 2개의 예');
}
const lineText = n => `직선을 3개, 4개 그려서 만들 수 있는 정삼각형은 다음과 같이 1개, 2개입니다. 이와 같은 방법으로 직선 ${n}개를 그려서 크고 작은 정삼각형을 최대 몇 개까지 만들 수 있습니까?`;
const lineSteps = parts => [
  '정삼각형의 세 변은 서로 60°를 이루는 세 방향의 직선 위에 있으므로 직선을 이 세 방향으로 나누어 그립니다.',
  '세 직선이 한 점에서 만나지 않게 그리면 방향마다 직선을 하나씩 고를 때마다 정삼각형이 하나 생깁니다.',
  `곱이 가장 크려면 세 방향의 직선 수를 될수록 똑같이 ${parts.join('개, ')}개로 나눕니다.`,
  `최대 ${parts.join('×')}=${parts.reduce((a, b) => a * b, 1)}(개)입니다.`
];

/* ───── 24번: 입체의 선을 전개도에 나타내기 ───── */
const ORDER = 'ㄱㄴㄷㄹㅁㅂㅅㅇ';
const XYZ = { ㄱ: [0, 1, 1], ㄴ: [0, 0, 1], ㄷ: [1, 0, 1], ㄹ: [1, 1, 1], ㅁ: [0, 1, 0], ㅂ: [0, 0, 0], ㅅ: [1, 0, 0], ㅇ: [1, 1, 0] };
const FACES = [['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'], ['ㄴ', 'ㄷ', 'ㅅ', 'ㅂ'], ['ㄷ', 'ㄹ', 'ㅇ', 'ㅅ'], ['ㄹ', 'ㄱ', 'ㅁ', 'ㅇ'], ['ㄱ', 'ㄴ', 'ㅂ', 'ㅁ'], ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ']];
const edgeName = e => e.split('').sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)).join('');
const isEdge = (a, b) => sum(XYZ[a].map((v, i) => Math.abs(v - XYZ[b][i]))) === 1;
const nameAt = p => only(Object.keys(XYZ).filter(k => XYZ[k].every((v, i) => v === p[i])), '꼭짓점');
/* loop: 가운데 점을 차례로 이은 모서리 6개(닫힌 선). net: 칸 [열,줄]. start: 첫 칸의 [왼쪽 위, 오른쪽 위, 왼쪽 아래] 꼭짓점 */
const NET_ORIGINAL = { loop: ['ㄱㄹ', 'ㄷㄹ', 'ㅅㅇ', 'ㅂㅅ', 'ㄴㅂ', 'ㄱㅁ'], net: [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]], start: ['ㄱ', 'ㄹ', 'ㄴ'] };
const NETS = [
  { loop: ['ㄱㄴ', 'ㄱㄹ', 'ㄹㅇ', 'ㅅㅇ', 'ㅂㅅ', 'ㄴㅂ'], net: [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], start: ['ㄱ', 'ㄹ', 'ㄴ'] },
  { loop: ['ㄱㄴ', 'ㄷㄹ', 'ㄷㅅ', 'ㅂㅅ', 'ㅁㅇ', 'ㄱㅁ'], net: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]], start: ['ㄱ', 'ㄹ', 'ㄴ'], depth: [58, 32] },
  { loop: ['ㄱㄹ', 'ㄴㄷ', 'ㄴㅂ', 'ㅁㅂ', 'ㅅㅇ', 'ㄹㅇ'], net: [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], start: ['ㄱ', 'ㄹ', 'ㄴ'] }
];
const faceOfPair = (e1, e2) => only(FACES.filter(f => (e1 + e2).split('').every(v => f.includes(v))), '선분이 놓인 면');
const loopSegments = loop => {
  const segs = loop.map((e, i) => [e, loop[(i + 1) % loop.length]]);
  if (uniq(segs.map(([a, b]) => faceOfPair(a, b).join(''))).length !== 6) throw new Error('여섯 면에 한 줄씩이어야 합니다');
  loop.forEach(e => { if (!isEdge(e[0], e[1])) throw new Error('모서리가 아닙니다: ' + e); });
  return segs;
};
/* 방법 1(그림·정답): 벡터로 접어 칸마다 네 꼭짓점 이름을 정한다. */
function foldByVectors(m) {
  const add = (a, b, k = 1) => a.map((v, i) => v + k * b[i]);
  const O = XYZ[m.start[0]], u = add(XYZ[m.start[1]], O, -1), v = add(XYZ[m.start[2]], O, -1);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const n = cross(v, u), neg = a => a.map(x => -x);
  const frames = new Map([[String(m.net[0]), { O, u, v, n }]]);
  const queue = [m.net[0]];
  while (queue.length) {
    const cell = queue.shift(), f = frames.get(String(cell));
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
      const next = [cell[0] + dx, cell[1] + dy];
      if (frames.has(String(next)) || !m.net.some(c => String(c) === String(next))) return;
      let g;
      if (dx === 1) g = { O: add(f.O, f.u), u: neg(f.n), v: f.v, n: f.u };
      else if (dx === -1) g = { O: add(f.O, f.n, -1), u: f.n, v: f.v, n: neg(f.u) };
      else if (dy === 1) g = { O: add(f.O, f.v), u: f.u, v: neg(f.n), n: f.v };
      else g = { O: add(f.O, f.n, -1), u: f.u, v: f.n, n: neg(f.v) };
      frames.set(String(next), g);
      queue.push(next);
    });
  }
  return m.net.map(cell => {
    const f = frames.get(String(cell));
    return { cell, corners: { '0,0': nameAt(f.O), '1,0': nameAt(add(f.O, f.u)), '0,1': nameAt(add(f.O, f.v)), '1,1': nameAt(add(add(f.O, f.u), f.v)) } };
  });
}
/* 방법 2(검산): 이웃한 두 면은 공유 모서리를 갖는다는 성질만으로 이름을 옮긴다. */
function foldByNames(m) {
  const [tl, tr, bl] = m.start;
  const first = only(FACES.filter(f => [tl, tr, bl].every(v => f.includes(v))));
  const done = new Map([[String(m.net[0]), { '0,0': tl, '1,0': tr, '0,1': bl, '1,1': only(first.filter(v => ![tl, tr, bl].includes(v))) }]]);
  const queue = [m.net[0]];
  const SIDE = { '1,0': [['1,0', '0,0'], ['1,1', '0,1']], '-1,0': [['0,0', '1,0'], ['0,1', '1,1']], '0,1': [['0,1', '0,0'], ['1,1', '1,0']], '0,-1': [['0,0', '0,1'], ['1,0', '1,1']] };
  while (queue.length) {
    const cell = queue.shift(), corners = done.get(String(cell)), face = Object.values(corners);
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(d => {
      const next = [cell[0] + d[0], cell[1] + d[1]];
      if (done.has(String(next)) || !m.net.some(c => String(c) === String(next))) return;
      const pairs = SIDE[String(d)], shared = pairs.map(([mine]) => corners[mine]);
      const other = only(FACES.filter(f => shared.every(v => f.includes(v)) && !face.every(v => f.includes(v))), '이웃 면');
      const g = {};
      pairs.forEach(([mine, theirs]) => {
        const p = corners[mine];
        g[theirs] = p;
        const far = d[0] !== 0 ? [String(1 - Number(theirs[0])), theirs[2]].join(',') : [theirs[0], String(1 - Number(theirs[2]))].join(',');
        g[far] = only(other.filter(v => isEdge(p, v) && !shared.includes(v)), '이웃 꼭짓점');
      });
      done.set(String(next), g);
      queue.push(next);
    });
  }
  return m.net.map(cell => ({ cell, corners: done.get(String(cell)) }));
}
function netSegments(m, fold) {
  const squares = fold(m);
  return loopSegments(m.loop).map(([e1, e2]) => {
    const face = faceOfPair(e1, e2);
    const sq = only(squares.filter(s => Object.values(s.corners).every(v => face.includes(v))), '면의 칸');
    const mid = e => {
      const pts = e.split('').map(name => only(Object.keys(sq.corners).filter(k => sq.corners[k] === name)).split(',').map(Number));
      return [sq.cell[0] + (pts[0][0] + pts[1][0]) / 2, sq.cell[1] + (pts[0][1] + pts[1][1]) / 2];
    };
    return [mid(e1), mid(e2)];
  });
}
/* 정답 표기: 가운데 점을 이은 두 모서리를 면마다 적는다. */
const netAnswer = (m, fold) => {
  const squares = fold(m);
  const parts = loopSegments(m.loop).map(([e1, e2]) => {
    const face = faceOfPair(e1, e2);
    only(squares.filter(s => Object.values(s.corners).every(v => face.includes(v))), '면의 칸');
    return [edgeName(e1), edgeName(e2)].sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0]) || ORDER.indexOf(a[1]) - ORDER.indexOf(b[1])).join('–');
  });
  const where = netSegments(m, fold).map(seg => seg.map(p => p.join(':')).sort().join('~')).sort().join(' ');
  return `전개도에 선 6개 긋기(각 모서리의 가운데끼리): ${parts.sort().join(', ')} [위치 ${where}]`;
};
const netAnswerShort = (m, fold) => netAnswer(m, fold).replace(/ \[위치 .*\]$/, '');
/* 검산용: 두 접기 방법이 같은 위치에 선을 긋는지 확인한 뒤 답을 돌려준다. */
function netSolve(m) {
  if (netAnswer(m, foldByNames) !== netAnswer(m, foldByVectors)) throw new Error('두 접기 방법의 선 위치가 다릅니다');
  return netAnswerShort(m, foldByNames);
}
function netDrawing(m, ox, oy, s, withLines) {
  const squares = foldByVectors(m);
  const filled = (x, y) => m.net.some(c => c[0] === x && c[1] === y);
  let out = m.net.map(([x, y]) => rect(ox + x * s, oy + y * s, s, s, { width: 1.2 })).join('');
  const corners = [];
  squares.forEach(sq => Object.keys(sq.corners).forEach(k => {
    const [i, j] = k.split(',').map(Number);
    corners.push({ x: sq.cell[0] + i, y: sq.cell[1] + j, name: sq.corners[k] });
  }));
  ORDER.split('').forEach(name => {
    const options = [];
    corners.filter(c => c.name === name).forEach(c => {
      [[-1, -1], [0, -1], [-1, 0], [0, 0]].forEach(([qx, qy]) => {
        if (!filled(c.x + qx, c.y + qy)) options.push({ x: ox + c.x * s + (qx < 0 ? -9 : 9), y: oy + c.y * s + (qy < 0 ? -9 : 9) });
      });
    });
    const pick = options.sort((a, b) => a.y - b.y || a.x - b.x)[0];
    if (!pick) throw new Error('라벨 자리가 없습니다: ' + name);
    out += text(pick.x, pick.y, name, { size: 14 });
  });
  if (withLines) netSegments(m, foldByVectors).forEach(([p, q]) => { out += line(ox + p[0] * s, oy + p[1] * s, ox + q[0] * s, oy + q[1] * s, { stroke: '#c2255c', width: 2.2 }); });
  return out;
}
function cubeDrawing(m, ox, oy) {
  const s = 84, [dx, dy] = m.depth || [40, 30];
  const P = ([x, y, z]) => [ox + x * s + y * dx, oy + (1 - z) * s - y * dy];
  const hidden = name => name === 'ㅁ';
  let out = '';
  const names = Object.keys(XYZ);
  names.forEach((a, i) => names.slice(i + 1).forEach(b => {
    if (!isEdge(a, b)) return;
    const p = P(XYZ[a]), q = P(XYZ[b]);
    out += line(p[0], p[1], q[0], q[1], hidden(a) || hidden(b) ? { dash: '4 4', stroke: '#555' } : {});
  }));
  const mid = e => { const a = P(XYZ[e[0]]), b = P(XYZ[e[1]]); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  loopSegments(m.loop).forEach(([e1, e2]) => {
    const face = faceOfPair(e1, e2).join('');
    const visible = [FACES[0], FACES[1], FACES[2]].some(f => f.join('') === face);
    const p = mid(e1), q = mid(e2);
    out += line(p[0], p[1], q[0], q[1], Object.assign({ stroke: '#c2255c', width: 2 }, visible ? {} : { dash: '5 4' }));
  });
  /* 두 선이 거의 일직선으로 보이는 겨냥도는 모서리의 가운데 점을 찍어 꺾이는 곳을 알 수 있게 한다. */
  if (m.depth) m.loop.forEach(e => { const p = mid(e); out += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#222"/>`; });
  const offset = { ㄱ: [-6, -11], ㄴ: [-12, -3], ㄷ: [6, 8], ㄹ: [8, -11], ㅁ: [10, -9], ㅂ: [-8, 12], ㅅ: [6, 13], ㅇ: [12, 4] };
  names.forEach(name => { const p = P(XYZ[name]); out += text(p[0] + offset[name][0], p[1] + offset[name][1], name, { size: 14 }); });
  return out;
}
function netFigure(m, withLines) {
  const cols = Math.max(...m.net.map(c => c[0])) + 1, rows = Math.max(...m.net.map(c => c[1])) + 1, s = cols > 4 ? 38 : 44;
  const height = Math.max(rows * s + 40, 176);
  const cube = cubeDrawing(m, 18, Math.max(48, (height - 114) / 2 + 36));
  const netX = 204 + (m.depth ? m.depth[0] - 40 : 0), netY = Math.max(20, (height - rows * s) / 2);
  const body = cube + arrow(netX - 42, height / 2, netX - 18, height / 2, { width: 4, head: 9 }) + netDrawing(m, netX, netY, s, withLines);
  return figure(netX + cols * s + 20, height, body, withLines ? '선을 그려 넣은 전개도' : '선이 그려진 정육면체 모양의 사각기둥과 빈 전개도');
}
const NET_TEXT = '사각기둥에서 모서리의 가운데 점을 이은 선을 그렸습니다. 이 선을 오른쪽 전개도에 나타내어 보시오.';
const netVariant = (i, steps, change) => V(NET_TEXT, netAnswerShort(NETS[i], foldByVectors), steps, () => netSolve(NETS[i]), change, {
  figure: netFigure(NETS[i], false), solutionFigure: netFigure(NETS[i], true), answerContract: { kind: 'text', gradingMode: 'teacher-check-drawing' }
});

/* ───── 25번: 시침과 분침이 겹칠 때 ───── */
function overlapMinutes(hour) {
  // 1분 안에서 각의 차가 부호를 바꾸는 순간을 이분법으로 좁힌 뒤 1/11분 단위 분수로 바꾼다.
  const gap = t => { const d = ((6 * t - (30 * hour + t / 2)) % 360 + 360) % 360; return d > 180 ? d - 360 : d; };
  const roots = [];
  for (let t = 0; t < 60; t++) {
    if (gap(t) < 0 && gap(t + 1) >= 0) {
      let lo = t, hi = t + 1;
      for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (gap(m) < 0) lo = m; else hi = m; }
      roots.push(Math.round(lo * 11));
    }
  }
  const k = only(roots, '겹치는 시각');
  return `${Math.floor(k / 11)} ${k % 11}/11`;
}
const overlapText = h => `심부름을 다녀왔습니다. 집에서 출발할 때 시계는 ${h}시 정각을 가리키고 있었고, 집에 도착하였을 때는 긴바늘과 짧은바늘이 겹쳐 있었습니다. 심부름을 다녀오는 데 걸린 시간은 몇 분입니까? (단, 걸린 시간은 1시간을 넘지 않습니다.)`;
const overlapSteps = (h, whole, num) => [
  `${h}시 정각에 분침이 시침을 따라잡으려면 ${h * 30}°를 더 가야 합니다.`,
  '분침은 1분에 6°, 시침은 1분에 0.5° 움직이므로 1분마다 5.5°씩 가까워집니다.',
  `걸린 시간은 ${h * 30}÷5.5=${h * 60}/11=${whole} ${num}/11(분)입니다.`
];
const mixed = (w, n) => ({ unit: '분', answerContract: { kind: 'mixed-number', whole: w, numerator: n, denominator: 11, unit: '분', allowUnitOmission: true } });

/* ───── 26번: 거스름돈으로 산 물건 찾기 ───── */
const SHOP = ['연필 1자루', '색연필 1자루', '공책 1권', '지우개 1개', '자 1개', '볼펜 1자루'];
const SHOPS = [{ prices: [160, 430, 370, 210, 250, 520], change: 40 }, { prices: [180, 460, 320, 230, 270, 540], change: 10 }, { prices: [150, 390, 280, 240, 460, 570], change: 20 }];
const boughtSets = ({ prices, change }) => combos(prices, 3).filter(c => range(1, 10).some(k => k * 500 - sum(c) === change));
const shopRun = m => { const c = only(boughtSets(m), '산 물건'); return String(Math.max(...c) - Math.min(...c)); };
function shopFigure(prices) {
  const body = rect(4, 4, 392, 64, {}) + SHOP.map((name, i) => text(16 + (i % 3) * 132, i < 3 ? 25 : 49, `${name} : ${prices[i]}원`, { size: 12.5, anchor: 'start' })).join('');
  return figure(400, 72, body, '여섯 가지 물품의 가격표');
}
const shopText = coins => `500원짜리 동전만 몇 개를 가지고 문구점에 갔습니다. 다음 가격이 제시된 물품 중 3가지를 각각 1개씩 사고 받은 거스름돈은 10원짜리 동전 ${coins}개였습니다. 산 물품 중 가장 비싼 것과 가장 싼 것의 가격의 차는 얼마입니까?`;
const shopSteps = (coins, total, picked, residue) => [
  `거스름돈이 ${coins * 10}원이므로 물건값의 합은 500원의 몇 배에서 ${coins * 10}원을 뺀 ${residue}이어야 합니다.`,
  `서로 다른 세 가지 값을 더해 이 조건에 맞는 것을 찾으면 ${picked.join('+')}=${total}(원) 하나뿐입니다.`,
  `가장 비싼 것과 싼 것의 차는 ${Math.max(...picked)}-${Math.min(...picked)}=${Math.max(...picked) - Math.min(...picked)}(원)입니다.`
];
const won = { unit: '원' };

/* ───── 27번: 180° 돌려도 같은 수 ───── */
const ROT = { 0: '0', 1: '1', 8: '8', 6: '9', 9: '6' };
function sameRotated(digits, min = 0) {
  let count = 0, total = 0;
  for (let n = Math.max(10 ** (digits - 1), min + 1); n < 10 ** digits; n++) {
    const s = String(n).split('');
    if (s.every(c => ROT[c] !== undefined) && s.reverse().map(c => ROT[c]).join('') === String(n)) { count++; total += n; }
  }
  return `${count}개, 합 ${total}`;
}
const pairContract = (count, total) => ({ answerContract: { kind: 'ordered-pair', order: ['개수', '합'], units: ['개', ''], values: [count, total] } });
const ROT_INTRO = '숫자가 적혀 있는 종이를 180° 회전하면 0, 1, 8은 그대로 0, 1, 8이 되고, 6은 9로, 9는 6으로 변합니다.';

/* ───── 28번: 방과후 교실 ───── */
// perDay: 월요일 [창, 영], 수요일 [컴, 바]. k: 월요일 배수, m: 창의수학반의 컴×m1=바×m2, e: 영어회화반의 컴×e1=바×e2
const CLUBS = [
  { total: 360, k: 3, m: [3, 2], e: [5, 4], ask: 'main' },
  { total: 240, k: 2, m: [3, 5], e: [5, 3], ask: 'main' },
  { total: 350, k: 4, m: [4, 3], e: [2, 5], ask: 'cross' }
];
function clubSolve({ total, k, m, e, ask }) {
  const found = [];
  for (let eng = 1; eng < total; eng++) {
    const math = k * eng;
    if (math + eng !== total) continue;
    for (let mc = 0; mc <= math; mc++) {
      if (mc * m[0] !== (math - mc) * m[1]) continue;
      for (let ec = 0; ec <= eng; ec++) {
        if (ec * e[0] !== (eng - ec) * e[1]) continue;
        found.push(ask === 'cross' ? (math - mc) + ec : mc + (eng - ec));
      }
    }
  }
  return String(only(found));
}
function clubText({ total, k, m, e, ask }) {
  const q = ask === 'cross' ? '창의수학반이면서 바둑반인 학생과 영어회화반이면서 컴퓨터반인 학생을 더하면' : '창의수학반이면서 컴퓨터반인 학생과 영어회화반이면서 바둑반인 학생을 더하면';
  return `어느 초등학교 3학년 방과후 교실은 월요일에 창의수학반과 영어회화반이 같은 시간에 열리고, 수요일에 컴퓨터반과 바둑반이 같은 시간에 열립니다. 이 학교 3학년 학생 ${total}명은 모두 4개의 방과후 교실 중에서 2개에 들어 있습니다. (1) 창의수학반의 학생 수는 영어회화반 학생 수의 ${k}배와 같습니다. (2) 창의수학반인 학생 중에서 컴퓨터반인 학생 수의 ${m[0]}배는 바둑반인 학생 수의 ${m[1]}배와 같습니다. (3) 영어회화반인 학생 중에서 컴퓨터반인 학생 수의 ${e[0]}배는 바둑반인 학생 수의 ${e[1]}배와 같습니다. ${q} 몇 명입니까?`;
}
function clubSteps({ total, k, m, e, ask }) {
  const eng = total / (k + 1), math = total - eng, mc = math * m[1] / (m[0] + m[1]), mb = math - mc, ec = eng * e[1] / (e[0] + e[1]), eb = eng - ec;
  return [
    `학생마다 월요일 반 하나와 수요일 반 하나에 들어 있으므로 창의수학반과 영어회화반을 더하면 ${total}명이고, 창의수학반 ${math}명, 영어회화반 ${eng}명입니다.`,
    `창의수학반 ${math}명은 컴퓨터반과 바둑반이 ${m[1]}:${m[0]}이므로 ${mc}명과 ${mb}명입니다.`,
    `영어회화반 ${eng}명은 컴퓨터반과 바둑반이 ${e[1]}:${e[0]}이므로 ${ec}명과 ${eb}명입니다.`,
    ask === 'cross' ? `구하는 수는 ${mb}+${ec}=${mb + ec}(명)입니다.` : `구하는 수는 ${mc}+${eb}=${mc + eb}(명)입니다.`
  ];
}

/* ───── 30번: 호수와 일방통행로가 있는 길 ───── */
// low[y]: 가로줄 y(아래가 0)에서 길이 시작하는 x. lake: 호수에 덮인 교차점. loop: 일방통행 칸의 왼쪽 아래 점, ccw: 시계 반대 방향
const LAKE_ORIGINAL = { w: 6, h: 4, low: [0, 0, 1, 2, 3], lake: [[4, 1], [5, 1], [6, 1], [4, 2], [5, 2], [6, 2], [5, 3], [6, 3]], loop: [2, 1], ccw: true };
const LAKES = [
  { w: 6, h: 4, low: [0, 0, 1, 2, 3], lake: [[4, 1], [5, 1], [6, 1], [4, 2], [5, 2], [6, 2], [5, 3], [6, 3]], loop: [2, 0], ccw: true },
  { w: 6, h: 4, low: [0, 0, 1, 2, 3], lake: [[4, 1], [5, 1], [6, 1], [5, 2], [6, 2], [5, 3], [6, 3]], loop: [2, 2], ccw: false },
  { w: 7, h: 4, low: [0, 0, 1, 2, 3], lake: [[4, 1], [5, 1], [6, 1], [7, 1], [5, 2], [6, 2], [7, 2], [6, 3], [7, 3]], loop: [2, 2], ccw: true }
];
const hasNode = (m, x, y) => x >= m.low[y] && x <= m.w && y >= 0 && y <= m.h && !m.lake.some(p => p[0] === x && p[1] === y);
function loopArrows(m) {
  const [x, y] = m.loop, ring = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]];
  if (!ring.every(([a, b]) => hasNode(m, a, b))) throw new Error('일방통행 칸이 길 밖에 있습니다');
  return ring.map((p, i) => (m.ccw ? [p, ring[(i + 1) % 4]] : [ring[(i + 1) % 4], p]));
}
const canStep = (m, a, b) => hasNode(m, b[0], b[1]) && !loopArrows(m).some(([from, to]) => String(from) === String(b) && String(to) === String(a));
const STEPS4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
function shortestCount(m, from, to) {
  const dist = new Map([[String(from), 0]]), queue = [from];
  while (queue.length) {
    const p = queue.shift();
    STEPS4.forEach(([dx, dy]) => {
      const q = [p[0] + dx, p[1] + dy];
      if (q[1] < 0 || q[1] > m.h || dist.has(String(q)) || !canStep(m, p, q)) return;
      dist.set(String(q), dist.get(String(p)) + 1);
      queue.push(q);
    });
  }
  const best = dist.get(String(to));
  if (best !== m.w + m.h) throw new Error('가장 짧은 길의 길이가 달라집니다');
  let count = 0;
  const walk = (p, used) => {
    if (used === best) { if (String(p) === String(to)) count++; return; }
    STEPS4.forEach(([dx, dy]) => {
      const q = [p[0] + dx, p[1] + dy];
      if (q[1] < 0 || q[1] > m.h || !canStep(m, p, q)) return;
      if (Math.abs(to[0] - q[0]) + Math.abs(to[1] - q[1]) <= best - used - 1) walk(q, used + 1);
    });
  };
  walk(from, 0);
  return count;
}
const roundTrips = m => String(shortestCount(m, [0, 0], [m.w, m.h]) * shortestCount(m, [m.w, m.h], [0, 0]));
function lakeSteps(m) {
  const count = back => {
    const ways = {};
    for (let y = 0; y <= m.h; y++) for (let x = 0; x <= m.w; x++) {
      if (!hasNode(m, x, y)) continue;
      let n = x === 0 && y === 0 ? 1 : 0;
      [[x - 1, y], [x, y - 1]].forEach(p => {
        if (p[1] < 0 || !hasNode(m, p[0], p[1])) return;
        if (back ? canStep(m, [x, y], p) : canStep(m, p, [x, y])) n += ways[p];
      });
      ways[[x, y]] = n;
    }
    return ways[[m.w, m.h]];
  };
  const go = count(false), come = count(true);
  return [
    '가장 짧은 길은 갈 때에는 오른쪽과 위로만, 올 때에는 왼쪽과 아래로만 갑니다. 호수에 막힌 길은 지날 수 없습니다.',
    `갈 때 화살표와 반대인 길을 빼고 각 교차점까지의 방법 수를 차례로 더하면 (가)에서 (나)까지 ${go}가지입니다.`,
    `올 때에는 막히는 일방통행 변이 달라집니다. 같은 방법으로 세면 (나)에서 (가)까지 ${come}가지입니다.`,
    `왕복하는 방법은 ${go}×${come}=${go * come}(가지)입니다.`
  ];
}
function lakePath(m, X, Y) {
  const half = 0.64;
  const boxes = m.lake.map(([x, y]) => [x - half, x + half, y - half, y + half]);
  const xs = uniq(boxes.flatMap(b => [b[0], b[1]]).map(v => +v.toFixed(3))).sort((a, b) => a - b);
  const ys = uniq(boxes.flatMap(b => [b[2], b[3]]).map(v => +v.toFixed(3))).sort((a, b) => a - b);
  const inside = (i, j) => {
    if (i < 0 || j < 0 || i >= xs.length - 1 || j >= ys.length - 1) return false;
    const cx = (xs[i] + xs[i + 1]) / 2, cy = (ys[j] + ys[j + 1]) / 2;
    return boxes.some(b => cx > b[0] && cx < b[1] && cy > b[2] && cy < b[3]);
  };
  const next = new Map();
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) {
    if (!inside(i, j)) continue;
    if (!inside(i, j - 1)) next.set(`${i},${j}`, [i + 1, j]);
    if (!inside(i + 1, j)) next.set(`${i + 1},${j}`, [i + 1, j + 1]);
    if (!inside(i, j + 1)) next.set(`${i + 1},${j + 1}`, [i, j + 1]);
    if (!inside(i - 1, j)) next.set(`${i},${j + 1}`, [i, j]);
  }
  const start = [...next.keys()][0];
  const loop = [start.split(',').map(Number)];
  for (;;) {
    const p = next.get(String(loop[loop.length - 1]));
    if (String(p) === start) break;
    loop.push(p);
  }
  if (loop.length !== next.size) throw new Error('호수 모양이 한 덩어리가 아닙니다');
  let pts = loop.map(([i, j]) => [X(xs[i]), Y(ys[j])]);
  pts = pts.filter((p, k) => {
    const a = pts[(k + pts.length - 1) % pts.length], b = pts[(k + 1) % pts.length];
    return Math.abs((p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0])) > 0.01;
  });
  const toward = (p, q, r) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.min(r, d / 2) / d; return [+(p[0] + (q[0] - p[0]) * t).toFixed(1), +(p[1] + (q[1] - p[1]) * t).toFixed(1)]; };
  const corner = k => {
    const p = pts[k], a = pts[(k + pts.length - 1) % pts.length], b = pts[(k + 1) % pts.length];
    return { p, in: toward(p, a, 12), out: toward(p, b, 12) };
  };
  let d = `M ${corner(0).in[0]} ${corner(0).in[1]}`;
  pts.forEach((_, k) => {
    const c = corner(k), n = corner((k + 1) % pts.length);
    d += ` Q ${c.p[0].toFixed(1)} ${c.p[1].toFixed(1)} ${c.out[0]} ${c.out[1]}`;
    const dx = n.in[0] - c.out[0], dy = n.in[1] - c.out[1], len = Math.hypot(dx, dy) || 1, wave = Math.min(5, len / 8);
    const at = (t, side) => `${(c.out[0] + dx * t - side * wave * dy / len).toFixed(1)} ${(c.out[1] + dy * t + side * wave * dx / len).toFixed(1)}`;
    d += ` C ${at(0.33, 1)} ${at(0.66, -1)} ${n.in[0]} ${n.in[1]}`;
  });
  return d + ' Z';
}
function lakeFigure(m) {
  const s = 44, x0 = 36, y0 = 22;
  const X = v => x0 + v * s, Y = v => y0 + (m.h - v) * s;
  let body = '';
  for (let y = 0; y <= m.h; y++) body += line(X(m.low[y]), Y(y), X(m.w), Y(y));
  for (let x = 0; x <= m.w; x++) {
    const ys = range(0, m.h).filter(y => x >= m.low[y]);
    if (ys.length > 1) body += line(X(x), Y(Math.min(...ys)), X(x), Y(Math.max(...ys)));
  }
  body += path(lakePath(m, X, Y), { fill: '#fff' });
  loopArrows(m).forEach(([a, b]) => {
    const [cx, cy] = [m.loop[0] + 0.5, m.loop[1] + 0.5];
    const shift = p => [p[0] + (cx - p[0]) * 0.16, p[1] + (cy - p[1]) * 0.16];
    const p = shift(a), q = shift(b);
    const along = t => [X(p[0] + (q[0] - p[0]) * t), Y(p[1] + (q[1] - p[1]) * t)];
    const u = along(0.06), v = along(0.94);
    body += arrow(u[0], u[1], v[0], v[1], { width: 1.8, head: 8 });
  });
  body += text(X(0) - 18, Y(0) + 4, '(가)', { size: 14 }) + text(X(m.w) + 18, Y(m.h), '(나)', { size: 14 });
  return figure(X(m.w) + 40, Y(0) + 20, body, '호수 둘레의 계단 모양 길과 한 칸을 도는 일방통행 화살표');
}
const LAKE_TEXT = '그림과 같이 호수 주위에 길이 있고, 화살표가 있는 길은 일방통행로입니다. 일방통행로에서는 화살표 방향으로만 갈 수 있습니다. (가) 지점에서 (나) 지점까지 가장 짧은 길로 왕복하는 방법은 모두 몇 가지입니까?';

/* ───────────────────────── 문항 ───────────────────────── */
const questions = [
  {
    no: 1, subarea: '합이 같은 표', detailType: '가로·세로의 합이 같은 4×4 표의 빈칸', learningPoint: '빈칸이 하나인 두 줄을 공통 합으로 나타낸 뒤 두 줄이 만나는 줄에서 합 찾기',
    original: { hasFigure: true, note: '4×4 표. 1행 13,빈,3,16 / 2행 8,빈,빈,5 / 3행 9,6,빈,12 / 4행 빈,15,14,빈. 4칸이 모두 채워진 줄은 없고 빈칸 6개.', solve: () => solveTable(T1_ORIGINAL) },
    variants: [
      V(T1_TEXT, '70', ['가로 첫 줄의 빈칸은 (합-32), 가로 넷째 줄의 빈칸은 (합-42)입니다.', '세로 넷째 줄은 (합-32)+15+9+(합-42)=합이므로 합은 50입니다.', '한 줄에 빈칸이 하나인 곳부터 채우면 빈칸은 차례로 18, 6, 17, 7, 14, 8입니다.', '18+6+17+7+14+8=70입니다.'], () => solveTable(T1[0]), '다른 합(50)의 수 배열로 바꾸고 빈칸 위치를 대각선 방향으로 뒤집음', { figure: tableFigure(T1[0]) }),
      V(T1_TEXT, '126', ['가로 넷째 줄의 두 빈칸을 세로줄로 나타내면 첫째 칸은 (합-39), 넷째 칸은 (합-33)입니다.', '(합-39)+5+3+(합-33)=합이므로 합은 64입니다.', '나머지 빈칸을 한 줄씩 채우면 빈칸은 27, 11, 13, 19, 25, 31입니다.', '27+11+13+19+25+31=126입니다.'], () => solveTable(T1[1]), '홀수로 된 배열(합 64)로 바꾸고 빈칸 위치를 좌우로 뒤집음', { figure: tableFigure(T1[1]) }),
      V(T1_TEXT, '110', ['가로 첫 줄의 두 빈칸을 세로줄로 나타내면 첫째 칸은 (합-39), 넷째 칸은 (합-42)입니다.', '(합-39)+10+9+(합-42)=합이므로 합은 62입니다.', '나머지 빈칸을 한 줄씩 채우면 빈칸은 23, 20, 18, 13, 14, 22입니다.', '23+20+18+13+14+22=110입니다.'], () => solveTable(T1[2]), '합 62의 배열로 바꾸고 빈칸 위치를 위아래로 뒤집음', { figure: tableFigure(T1[2]) })
    ]
  },
  {
    no: 2, subarea: '자리 숫자 조건', detailType: '두 자리 숫자의 배수 관계를 만족하는 수의 개수', learningPoint: '관계가 있는 두 자리의 숫자 짝을 먼저 모두 찾고 나머지 자리의 경우를 곱하기',
    original: { hasFigure: false, note: '그림 없음. 세 자리 수 중 백의 자리 숫자가 일의 자리 숫자의 2배인 수의 개수.', solve: () => String(range(100, 999).filter(n => Math.floor(n / 100) === 2 * (n % 10)).length), answerNote: '원문 첫 낱말이 "다세 자리 수"로 인쇄되어 있다("세 자리 수"의 오타로 보임). 정답 40은 맞다.' },
    variants: [
      V('세 자리 수 중에서 백의 자리 숫자가 일의 자리 숫자의 3배인 수는 모두 몇 개입니까?', '30', ['(백의 자리, 일의 자리)는 (3, 1), (6, 2), (9, 3)의 3가지입니다.', '십의 자리에는 0부터 9까지 10가지를 놓을 수 있습니다.', '3×10=30(개)입니다.'], () => String(range(100, 999).filter(n => Math.floor(n / 100) === 3 * (n % 10)).length), '2배를 3배로 바꿔 가능한 짝의 수가 달라짐', { unit: '개' }),
      V('네 자리 수 중에서 천의 자리 숫자가 일의 자리 숫자의 2배인 수는 모두 몇 개입니까?', '400', ['(천의 자리, 일의 자리)는 (2, 1), (4, 2), (6, 3), (8, 4)의 4가지입니다.', '백의 자리와 십의 자리는 각각 10가지입니다.', '4×10×10=400(개)입니다.'], () => String(range(1000, 9999).filter(n => Math.floor(n / 1000) === 2 * (n % 10)).length), '네 자리 수로 바꿔 자유로운 자리가 두 개가 됨', { unit: '개' }),
      V('세 자리 수 중에서 백의 자리 숫자가 일의 자리 숫자의 2배이고, 각 자리의 숫자가 모두 다른 수는 몇 개입니까?', '32', ['(백의 자리, 일의 자리)는 (2, 1), (4, 2), (6, 3), (8, 4)의 4가지입니다.', '십의 자리에는 이미 쓴 두 숫자를 뺀 8가지를 놓을 수 있습니다.', '4×8=32(개)입니다.'], () => String(range(100, 999).filter(n => Math.floor(n / 100) === 2 * (n % 10) && new Set(String(n)).size === 3).length), '숫자가 모두 다르다는 조건을 더해 십의 자리 경우가 8가지가 됨', { unit: '개' })
    ]
  },
  {
    no: 3, subarea: '쌓은 블록', detailType: '세 방향으로 관통한 검은 블록의 개수', learningPoint: '세 방향의 검은 줄을 층별로 옮겨 그리고 겹치는 블록은 한 번만 세기',
    original: { hasFigure: true, note: '가로 6·세로(깊이) 5·높이 5의 150개. 앞면 검은 칸(왼쪽부터 열, 위부터 행): (2,2)(5,2)(3,3)(5,4). 윗면(열, 앞부터 줄): (2,2)(4,2)(4,4)(5,3). 오른쪽 면(앞부터 줄, 위부터 행): (2,2)(5,2)(3,4). 900dpi 확대로 확인.', solve: () => String(blackCount(B3_ORIGINAL)) },
    variants: B3.map((m, i) => V(`아래 그림은 ${m.w * m.d * m.h}개의 블록을 쌓아 놓은 것입니다. 검은 블록은 표면에 보이는 면에서 반대 면까지 한 줄로 이어져 있습니다. 검은 블록의 개수를 구하시오.`,
      ['48', '43', '47'][i], blockSteps(m), () => String(blackCount(m)),
      ['같은 6×5×5 크기에서 세 면의 검은 칸 위치를 모두 바꿈', '5×5×5(125개)로 바꾸고 옆면 검은 줄을 4개로 늘림', '6×6×4(144개)로 바꿔 방향마다 줄의 길이가 달라지게 함'][i], { unit: '개', figure: blockFigure(m) }))
  },
  {
    no: 4, subarea: '곱과 합', detailType: '곱이 정해진 두 수의 합이 가장 작은 경우', learningPoint: '수를 작은 수의 곱으로 나눈 뒤 두 수의 차가 가장 작은 짝 찾기',
    original: { hasFigure: false, note: '그림 없음. 두 수의 곱 3204, 합이 가장 작은 경우의 합.', solve: () => String(Math.min(...range(1, 3204).filter(a => 3204 % a === 0).map(a => a + 3204 / a))) },
    variants: [[2988, '119', 36, 83, '2×2×3×3×83'], [4284, '131', 63, 68, '2×2×3×3×7×17'], [4104, '129', 57, 72, '2×2×2×3×3×3×19']].map(([n, ans, a, b, f]) => V(`어떤 두 자연수의 곱이 ${n}일 때, 두 수의 합이 가장 작은 경우의 합을 구하시오.`, ans,
      [`${n}=${f}입니다.`, `곱이 같을 때에는 두 수의 차가 작을수록 합이 작으므로 가장 가까운 두 수를 찾으면 ${a}과 ${b}입니다.`, `합은 ${a}+${b}=${ans}입니다.`],
      () => String(Math.min(...range(1, n).filter(k => n % k === 0).map(k => k + n / k))), `곱을 ${n}으로 바꿈`))
  },
  {
    no: 5, subarea: '도형 세기', detailType: '모눈에서 정사각형이 아닌 직사각형 세기', learningPoint: '전체 직사각형 수에서 크기별 정사각형 수를 빼기',
    original: { hasFigure: true, note: '가로 5칸, 세로 5칸의 정사각형 모눈(연노랑).', solve: () => nonSquares(5, 5) },
    variants: [[6, 6, '350', '6×6 모눈으로 확대'], [6, 4, '160', '가로 6칸, 세로 4칸의 직사각형 모눈으로 바꿈'], [7, 5, '335', '가로 7칸, 세로 5칸의 직사각형 모눈으로 바꿈']].map(([c, r, ans, change]) => V('아래 그림에서 찾을 수 있는 크고 작은 직사각형 중에서 정사각형이 아닌 것의 개수를 구하세요.', ans, rectSteps(c, r), () => nonSquares(c, r), change, { unit: '개', figure: gridFigure(c, r) }))
  },
  {
    no: 6, subarea: '일의 자리의 주기', detailType: '여러 번 곱한 수의 일의 자리', learningPoint: '일의 자리만 곱하며 반복 주기를 찾고 곱한 횟수의 나머지로 위치 정하기',
    original: { hasFigure: false, note: '그림 없음. 13을 2021번 곱한 곱의 일의 자리.', solve: () => String(range(1, 2021).reduce(a => (a * 13) % 10, 1)) },
    variants: [[17, '을', 2023, '3', '7, 9, 3, 1', 3], [12, '를', 2030, '4', '2, 4, 8, 6', 2], [28, '을', 2027, '2', '8, 4, 2, 6', 3]].map(([base, josa, times, ans, cycle, rest]) => V(`${base}${josa} ${times}번 곱했을 때, 그 곱의 일의 자리 숫자를 구하시오.`, ans,
      [`곱의 일의 자리는 일의 자리 숫자 ${base % 10}만 계속 곱한 것과 같고 ${cycle}의 4개가 반복됩니다.`, `${times}÷4의 나머지는 ${rest}입니다.`, `반복되는 수의 ${rest}번째이므로 ${ans}입니다.`],
      () => String(Number(BigInt(base) ** BigInt(times) % 10n)), `곱하는 수와 횟수를 ${base}, ${times}번으로 바꿔 주기와 나머지가 달라짐`))
  },
  {
    no: 7, subarea: '자르기의 규칙', detailType: '곧게 잘라 원을 가장 많은 조각으로 나누기', learningPoint: '한 번 더 자를 때 늘어나는 조각 수가 1씩 커지는 규칙으로 최소 횟수 찾기',
    original: { hasFigure: true, note: '둥근 피자 그림 한 장(자른 선 없음). "52명의 학생들과 나눠 먹으려고 한다. 최소 몇 번 잘라야 할까요?"', solve: () => minCuts(52), answerNote: '원문에는 "곧게 자른다, 조각 크기는 달라도 된다, 조각을 옮기거나 겹치지 않는다"는 조건이 없다. 기록 정답 10번은 이 조건을 전제한 값이다. 유사문제에는 조건을 지문에 밝혔다.' },
    variants: [[38, '9', 0.4], [68, '12', 1.5], [93, '14', 2.6]].map(([n, ans, seed]) => V(pizzaText(n), ans, pizzaSteps(n, Number(ans)), () => minCuts(n), `사람 수를 ${n}명으로 바꿈`, { unit: '번', figure: pizzaFigure(seed) }))
  },
  {
    no: 8, subarea: '규칙 배열', detailType: 'ㄱ자 띠가 번갈아 놓이는 배열의 두 모양 개수 차', learningPoint: '새로 붙는 ㄱ자 띠를 두 개씩 묶어 두 모양의 개수 차 찾기',
    original: { hasFigure: true, note: '2×2, 3×3, 4×4, 5×5 정사각 배열 네 개와 "첫 번째~네 번째". 왼쪽 아래 한 칸이 ○, 그 바깥 ㄱ자 띠(위·오른쪽)가 □, ○, □, ○ 로 번갈아 붙음.', solve: () => String(shapeDiff(22)) },
    variants: [
      V('그림과 같은 규칙으로 모양을 늘어놓으려고 합니다. 34번째에 놓이는 □ 모양과 ○ 모양의 수의 차는 몇 개입니까?', '35', ['34번째는 한 줄에 35개씩인 정사각형 모양입니다.', '안쪽부터 ㄱ자 띠의 개수는 1, 3, 5, 7, …이고 ○와 □가 번갈아 놓입니다.', '띠를 두 개씩 묶으면 묶음마다 차가 2개씩이고, 17묶음 뒤에 띠 1개(69개의 ○)가 남습니다.', '차는 69-17×2=35(개)입니다.'], () => String(shapeDiff(35)), '구하는 순서를 짝수 번째(34번째)로 바꿔 마지막 띠가 남는 경우를 묻기', { unit: '개', figure: patternFigure([2, 3, 4, 5], FOUR) }),
      V('그림과 같은 규칙으로 모양을 늘어놓으려고 합니다. 27번째에 놓이는 □ 모양과 ○ 모양의 수의 차는 몇 개입니까?', '29', ['27번째는 한 줄에 29개씩인 정사각형 모양입니다.', '안쪽부터 ㄱ자 띠의 개수는 1, 3, 5, 7, …이고 ○와 □가 번갈아 놓입니다.', '띠를 두 개씩 묶으면 묶음마다 차가 2개씩이고, 14묶음 뒤에 띠 1개(57개의 ○)가 남습니다.', '차는 57-14×2=29(개)입니다.'], () => String(shapeDiff(29)), '첫 번째 모양을 한 줄 3개부터 시작하게 바꿈', { unit: '개', figure: patternFigure([3, 4, 5], FOUR.slice(0, 3)) }),
      V('그림과 같은 규칙으로 모양을 늘어놓으려고 합니다. □ 모양과 ○ 모양의 수의 차가 50개가 되는 것은 몇 번째입니까?', '49', ['첫 번째부터 두 모양의 차를 세면 2개, 3개, 4개, 5개입니다.', '띠를 두 개씩 묶어 보면 차는 한 줄에 놓인 개수와 같습니다.', '차가 50개이면 한 줄에 50개인 모양이므로 50-1=49(번째)입니다.'], () => String(only(range(1, 100).filter(n => shapeDiff(n + 1) === 50))), '개수 차를 알려 주고 몇 번째인지 거꾸로 묻기', { unit: '번째', figure: patternFigure([2, 3, 4, 5], FOUR) })
    ]
  },
  {
    no: 9, subarea: '주고받기와 배수', detailType: '주고받고 먹은 뒤의 배수 관계에서 처음 수 찾기', learningPoint: '같은 처음 수에서 각자 늘고 준 양을 따로 정리한 뒤 배수 관계 세우기',
    original: { hasFigure: false, note: '그림 없음. 같은 개수 사탕 2봉지. 한 사람이 3개를 주고 5개를 먹음, 받은 사람은 받은 것 중 1개를 먹음, 받은 사람 수가 준 사람의 2배.', solve: () => candy({ give: 3, eatA: 5, eatB: 1, times: 2 }) },
    variants: CANDY.map((p, i) => {
      const down = p.give + p.eatA, up = p.give - p.eatB, n = (p.times * down + up) / (p.times - 1);
      return V(candyText(p), String(n), [`처음 한 봉지의 수를 □라 하면 형은 □-${p.give}-${p.eatA}=□-${down}개가 남습니다.`, `동생은 □+${p.give}-${p.eatB}=□+${up}개가 남습니다.`, `□+${up}=(□-${down})×${p.times}이므로 □=${n}입니다.`], () => candy(p), ['주고 먹은 개수를 바꿈', '배수를 3배로 바꿈', '주고 먹은 개수를 더 큰 수로 바꿈'][i], { unit: '개' });
    })
  },
  {
    no: 10, subarea: '쌓기나무', detailType: '겉면의 쌓기나무를 걷어낸 뒤 남는 개수', learningPoint: '층마다 둘레·위·바닥이 드러나는 것을 빼고 속에 남는 개수 세기',
    original: { hasFigure: true, note: '꼭짓점 쪽에서 본 6층 계단. 앞 두 모서리에 6개씩, 위층은 뒤 모서리에 맞춰 5×5, 4×4, …, 1×1.', solve: () => innerCubes({ p: 6, q: 6 }), answerNote: '그림은 앞쪽만 보인다. 기록 정답 14개는 뒤쪽 두 면이 평평하게 맞춰진 모양(층이 6×6부터 1×1)으로 본 값이다.' },
    variants: PYRAMIDS.map((m, i) => V(PYRAMID_TEXT, ['30', '40', '26'][i], pyramidSteps(m), () => innerCubes(m), ['7층으로 한 층 더 높임', '바닥을 8×7 직사각형으로 바꿈(7층)', '바닥을 8×6 직사각형으로 바꿈(6층)'][i], { unit: '개', figure: pyramidFigure(m) }))
  },
  {
    no: 11, subarea: '주사위', detailType: '주사위를 굴렸을 때 바닥면 눈의 합', learningPoint: '마주 보는 면의 합이 7임을 이용해 굴릴 때마다 바닥면 바꾸어 적기',
    original: { hasFigure: true, note: '뒤쪽 줄 [주사위][①][②], 앞쪽 줄 [⑤][④][③]. 윗면 2, 앞면 3, 오른쪽 면 1. 오른쪽→오른쪽→앞쪽→왼쪽→왼쪽으로 굴리는 화살표.', solve: () => dieBottomSum(DIE_ORIGINAL), answerNote: '원문 지문의 "(5)끗지"는 "(5)까지"의 인쇄 오류로 보인다.' },
    variants: DIE.map((m, i) => V(dieText, ['16', '23', '12'][i], dieSteps(m), () => dieBottomSum(m), ['처음 눈을 바꾸고 오른쪽 끝에서 출발해 왼쪽으로 먼저 굴림', '처음 눈을 바꾸고 가로 4칸 길로 바꿈', '처음 눈을 바꾸고 앞쪽으로 두 번 내려오는 길로 바꿈'][i], { figure: dieFigure(m) }))
  },
  {
    no: 12, subarea: '양팔저울', detailType: '평형 관계를 한 종류의 모양으로 바꾸기', learningPoint: '양쪽의 같은 모양을 지워 관계를 단순히 하고 네모 한 종류로 바꿔 넣기',
    original: { hasFigure: true, note: 'A: △□ = □□□. B: ○○ = □□△△. C: ○○△ = (빈 접시).', solve: () => scaleAnswer(SCALE_ORIGINAL) },
    variants: [
      V(SCALE_TEXT, '11', ['A에서 □를 하나씩 지우면 △ 1개는 □ 3개와 같습니다.', 'B에서 ○ 2개는 □ 2개와 △ 2개이므로 ○ 1개는 □ 1개와 △ 1개, 즉 □ 4개입니다.', 'C의 왼쪽은 □ 4+4+3=11(개)입니다.'], () => scaleAnswer(SCALES[0]), 'A의 네모 수를 늘려 세모의 값이 달라짐', { unit: '개', figure: scaleFigure(SCALES[0]) }),
      V(SCALE_TEXT, '12', ['A에서 □를 2개씩 지우면 △ 2개는 □ 6개이므로 △ 1개는 □ 3개입니다.', 'B에서 ○ 3개는 □ 3개와 △ 3개이므로 ○ 1개는 □ 4개입니다.', 'C의 왼쪽은 □ 4+4+3+1=12(개)입니다.'], () => scaleAnswer(SCALES[1]), '묶음 단위가 2개, 3개인 평형으로 바꾸고 C에 네모를 하나 더함', { unit: '개', figure: scaleFigure(SCALES[1]) }),
      V(SCALE_TEXT, '13', ['A에서 □를 2개씩 지우면 △ 1개는 □ 4개입니다.', 'B는 ○ 2개와 □ 2개가 △ 2개와 같으므로 ○ 1개와 □ 1개가 △ 1개, 즉 ○ 1개는 □ 3개입니다.', 'C의 왼쪽은 □ 3+3+3+4=13(개)입니다.'], () => scaleAnswer(SCALES[2]), 'B에서 네모가 동그라미 쪽에 놓이도록 바꾸고 C의 구성을 바꿈', { unit: '개', figure: scaleFigure(SCALES[2]) })
    ]
  },
  {
    no: 13, subarea: '금액 만들기', detailType: '거스름돈 없이 지불할 수 있는 금액의 가짓수', learningPoint: '큰 돈끼리 겹치는 금액을 하나로 묶고 100원 경우를 곱한 뒤 0원 빼기',
    original: { hasFigure: false, note: '그림 없음. 1000원 2장, 500원 3개, 100원 2개.', solve: () => payable(money([2, 3, 2])) },
    variants: MONEY.map((m, i) => V(moneyText(m), ['39', '34', '47'][i], moneySteps(m), () => payable(money(m)), ['500원과 100원의 개수를 늘림', '1000원을 1장으로 줄이고 500원·100원을 4개로 바꿈', '1000원 지폐를 4장으로 늘림'][i], { unit: '가지' }))
  },
  {
    no: 14, subarea: '시계', detailType: '정해진 시간 동안 두 바늘이 직각인 횟수', learningPoint: '12시간에 22번 직각이 되는 규칙에 남은 시간대의 횟수를 더하기',
    original: { hasFigure: false, note: '그림 없음. 오전 1시부터 같은 날 오후 7시까지 시침과 분침이 직각인 횟수.', solve: () => rightAngles(1, 19) },
    variants: [
      V('오전 2시부터 같은 날 오후 4시까지 시계의 시침과 분침이 직각인 횟수를 구하세요.', '25', ['오전 2시부터 오후 2시까지 12시간 동안 직각은 22번입니다.', '남은 오후 2시부터 4시까지는 2시대에 1번, 3시대에 2번으로 모두 3번입니다.', '22+3=25(번)입니다.'], () => rightAngles(2, 16), '시작과 끝 시각을 바꿈(모두 14시간)', { unit: '번' }),
      V('오전 4시부터 같은 날 오후 11시까지 시계의 시침과 분침이 직각인 횟수를 구하세요.', '35', ['오전 4시부터 오후 4시까지 12시간 동안 직각은 22번입니다.', '오후 4시부터 11시까지 4~7시대는 2번씩 8번, 8시대는 1번, 9시대(9시 정각 포함)는 2번, 10시대는 2번입니다.', '22+8+1+2+2=35(번)입니다.'], () => rightAngles(4, 23), '19시간 구간으로 늘려 8시대·9시대 경계를 지나게 함', { unit: '번' }),
      V('오전 7시부터 같은 날 오후 10시까지 시계의 시침과 분침이 직각인 횟수를 구하세요.', '27', ['오전 7시부터 오후 7시까지 12시간 동안 직각은 22번입니다.', '오후 7시대는 2번, 8시대는 1번, 9시대는 9시 정각을 포함해 2번입니다.', '22+2+1+2=27(번)입니다.'], () => rightAngles(7, 22), '아침 7시부터 밤 10시까지로 바꿈', { unit: '번' })
    ]
  },
  {
    no: 15, subarea: '자리 숫자 조건', detailType: '두 자리 숫자의 합이 정해진 짝수의 개수', learningPoint: '짝수가 되는 일의 자리를 기준으로 숫자 짝을 찾고 높은 자리 경우를 곱하기',
    original: { hasFigure: false, note: '그림 없음. 예 246, 328, 182, 864. 십의 자리와 일의 자리의 합이 10인 세 자리 짝수.', solve: () => String(range(100, 999).filter(n => n % 2 === 0 && Math.floor(n / 10) % 10 + n % 10 === 10).length) },
    variants: [
      V('세 자리 수 중에서 348, 584, 166과 같이 십의 자리 숫자와 일의 자리 숫자의 합이 12가 되는 짝수는 모두 몇 개일까요?', '27', ['(십의 자리, 일의 자리)에서 일의 자리가 짝수인 것은 (8, 4), (6, 6), (4, 8)입니다. 일의 자리가 0, 2이면 십의 자리가 12, 10이 되어 안 됩니다.', '백의 자리는 1부터 9까지 9가지입니다.', '3×9=27(개)입니다.'], () => String(range(100, 999).filter(n => n % 2 === 0 && Math.floor(n / 10) % 10 + n % 10 === 12).length), '합을 12로 바꿔 안 되는 짝을 걸러야 함', { unit: '개' }),
      V('네 자리 수 중에서 1246, 3028, 5182와 같이 십의 자리 숫자와 일의 자리 숫자의 합이 10이 되는 짝수는 모두 몇 개일까요?', '360', ['(십의 자리, 일의 자리)는 (8, 2), (6, 4), (4, 6), (2, 8)의 4가지입니다.', '천의 자리는 9가지, 백의 자리는 10가지입니다.', '9×10×4=360(개)입니다.'], () => String(range(1000, 9999).filter(n => n % 2 === 0 && Math.floor(n / 10) % 10 + n % 10 === 10).length), '네 자리 수로 바꿔 천·백의 자리 경우를 함께 곱함', { unit: '개' }),
      V('세 자리 수 중에서 126, 344, 508과 같이 십의 자리 숫자와 일의 자리 숫자의 합이 8이 되는 짝수는 모두 몇 개일까요?', '45', ['(십의 자리, 일의 자리)는 (8, 0), (6, 2), (4, 4), (2, 6), (0, 8)의 5가지입니다.', '백의 자리는 1부터 9까지 9가지입니다.', '5×9=45(개)입니다.'], () => String(range(100, 999).filter(n => n % 2 === 0 && Math.floor(n / 10) % 10 + n % 10 === 8).length), '합을 8로 바꿔 0이 들어간 짝까지 세게 함', { unit: '개' })
    ]
  },
  {
    no: 16, subarea: '숫자 카드', detailType: '곱이 가장 작은 (세 자리)×(네 자리) 만들기', learningPoint: '높은 자리부터 작은 숫자를 번갈아 놓고 두 수의 균형을 비교하기',
    original: { hasFigure: true, note: '숫자 카드 3,4,5,6,7,8,9 한 줄. 곱이 가장 작은 경우의 세 자리 수.', solve: () => smallestProduct([3, 4, 5, 6, 7, 8, 9]) },
    variants: CARDS.map((d, i) => V(cardText, ['246', '147', '257'][i], cardSteps(d), () => smallestProduct(d), ['카드를 2~8로 바꿈', '이어지지 않는 숫자 1,2,4,5,7,8,9로 바꿈', '카드를 2,3,5,6,7,8,9로 바꿈'][i], { figure: cardFigure(d) }))
  },
  {
    no: 17, subarea: '수의 분해', detailType: '서로 다른 자연수의 합으로 나타내기', learningPoint: '작은 수부터 점점 커지게 나열해 빠짐과 중복 없이 세기',
    original: { hasFigure: false, note: '그림 없음. 15를 서로 다른 4개의 자연수의 합으로 나타내는 방법 수.', solve: () => distinctSums(15, 4) },
    variants: [
      V('16을 서로 다른 4개의 자연수의 합으로 나타내는 방법은 모두 몇 가지인지 구하시오. (단, 더하는 순서만 다른 것은 같은 방법으로 봅니다.)', '9', ['작은 수부터 커지게 나열합니다.', '(1,2,3,10), (1,2,4,9), (1,2,5,8), (1,2,6,7), (1,3,4,8), (1,3,5,7), (1,4,5,6), (2,3,4,7), (2,3,5,6)입니다.', '모두 9가지입니다.'], () => distinctSums(16, 4), '합을 16으로 바꿈', { unit: '가지' }),
      V('17을 서로 다른 4개의 자연수의 합으로 나타내는 방법은 모두 몇 가지인지 구하시오. (단, 더하는 순서만 다른 것은 같은 방법으로 봅니다.)', '11', ['작은 수부터 커지게 나열합니다.', '1,2로 시작: (3,11), (4,10), (5,9), (6,8)의 4가지, 1,3으로 시작: (4,9), (5,8), (6,7)의 3가지, 1,4로 시작: (5,7)의 1가지입니다.', '2,3으로 시작: (4,8), (5,7)의 2가지, 2,4로 시작: (5,6)의 1가지입니다.', '4+3+1+2+1=11(가지)입니다.'], () => distinctSums(17, 4), '합을 17로 바꿈', { unit: '가지' }),
      V('15를 서로 다른 3개의 자연수의 합으로 나타내는 방법은 모두 몇 가지인지 구하시오. (단, 더하는 순서만 다른 것은 같은 방법으로 봅니다.)', '12', ['작은 수부터 커지게 나열합니다.', '가장 작은 수가 1이면 남은 두 수는 (2,12), (3,11), (4,10), (5,9), (6,8)의 5가지입니다.', '2이면 (3,10), (4,9), (5,8), (6,7)의 4가지, 3이면 (4,8), (5,7)의 2가지, 4이면 (5,6)의 1가지입니다.', '5+4+2+1=12(가지)입니다.'], () => distinctSums(15, 3), '더하는 수의 개수를 3개로 바꿈', { unit: '가지' })
    ]
  },
  {
    no: 18, subarea: '이어 쓴 수', detailType: '수를 이어 쓴 나열에서 두 위치의 숫자 차', learningPoint: '자리 수별 구간의 숫자 개수를 빼고 세 개씩 묶어 위치 찾기',
    original: { hasFigure: true, note: '상자 안에 "1 2 3 4 5 6 7 8 9 1 0 1 1 1 2 … 9 9 7 9 9 8 9 9 9". 왼쪽에서 2021번째와 오른쪽에서 200번째 숫자의 차.', solve: () => digitDiff(999, 2021, 200) },
    variants: [
      V(seqText(999, 1500, 300), '3', ['1~99까지 숫자는 9+180=189개입니다.', '1500-189=1311=3×437이므로 왼쪽 1500번째는 437번째 세 자리 수 536의 마지막 숫자 6입니다.', '오른쪽 300=3×100이므로 뒤에서 100번째 수 900의 첫 숫자 9입니다.', '차는 9-6=3입니다.'], () => digitDiff(999, 1500, 300), '두 위치를 1500번째, 300번째로 바꿈', { figure: sequenceFigure(999) }),
      V(seqText(999, 1234, 150), '5', ['1~99까지 숫자는 189개입니다.', '1234-189=1045=3×348+1이므로 왼쪽 1234번째는 448의 첫 숫자 4입니다.', '오른쪽 150=3×50이므로 뒤에서 50번째 수 950의 첫 숫자 9입니다.', '차는 9-4=5입니다.'], () => digitDiff(999, 1234, 150), '두 위치를 1234번째, 150번째로 바꿈', { figure: sequenceFigure(999) }),
      V(seqText(750, 1600, 250), '2', ['1~99까지 숫자는 189개입니다.', '1600-189=1411=3×470+1이므로 왼쪽 1600번째는 570의 첫 숫자 5입니다.', '오른쪽 250=3×83+1이므로 750부터 668까지 83개를 지난 다음 수 667의 마지막 숫자 7입니다.', '차는 7-5=2입니다.'], () => digitDiff(750, 1600, 250), '마지막 수를 750으로 바꿔 뒤쪽 위치도 새로 계산하게 함', { figure: sequenceFigure(750) })
    ]
  },
  {
    no: 19, subarea: '자리 숫자의 합', detailType: '각 자리 숫자의 합이 정해진 세 자리 이하의 수', learningPoint: '백의 자리를 0부터 9까지 정해 남은 두 자리의 합으로 나누어 세기',
    original: { hasFigure: false, note: '그림 없음. 각 자리 숫자의 합이 15인 "세 자리 수 이하의 수".', solve: () => digitSumCount(15), answerNote: '기록 정답 73개는 다시 풀어도 맞다. 기록 해설에 따르면 인쇄 답안지의 71은 오답.' },
    variants: [[14, '75'], [17, '63'], [11, '69']].map(([s, ans]) => [s, ans, range(0, 9).map(h => { const rest = s - h; return rest < 0 || rest > 18 ? 0 : rest <= 9 ? rest + 1 : 19 - rest; })]).map(([s, ans, list]) => V(`각 자리 숫자의 합이 ${s}인 세 자리 수 이하의 자연수는 몇 개일까요?`, ans,
      [`백의 자리를 0부터 9까지 정하고(0이면 두 자리 이하의 수), 남은 두 자리의 합이 ${s}에서 백의 자리를 뺀 값이 되는 경우를 셉니다.`, `백의 자리 0, 1, 2, …, 9일 때 차례로 ${list.join(', ')}개입니다.`, `모두 더하면 ${sum(list)}개입니다.`],
      () => digitSumCount(s), `자리 숫자의 합을 ${s}로 바꿈`, { unit: '개' }))
  },
  {
    no: 20, subarea: '수 배열표', detailType: '대각선을 오가는 수 배열에서 위치 찾기', learningPoint: '대각선 한 줄의 끝 수를 1+2+…로 찾고 줄의 방향에 따라 위치 거슬러 가기',
    original: { hasFigure: true, note: '둥근 상자. 1행 1,2,6,7,15,16,… / 2행 3,5,8,14,17,… / 3행 4,9,13,18,… / 4행 10,12,… / 5행 11,… / 6행 …. 8은 2행 3번째. 61의 위치.', solve: () => zigSolve(61, false) },
    variants: [
      V(zigText([2, 3], 81), '11행 3번째', ['대각선 한 줄에 놓인 수는 1개, 2개, 3개, …이고 12번째 줄의 마지막 수는 78입니다.', '13번째 줄은 아래에서 위로 올라가므로 79가 13행 1번째입니다.', '79→80→81로 두 칸 올라가면 11행 3번째입니다.'], () => zigSolve(81, false), '찾는 수를 81로 바꿈', Object.assign({ figure: zigzagFigure(false) }, zigContract(11, 3))),
      V(zigText([2, 3], 100), '9행 6번째', ['13번째 대각선 줄의 마지막 수는 1+2+…+13=91입니다.', '14번째 줄은 위에서 아래로 내려가므로 92가 1행 14번째입니다.', '100은 92에서 8칸 내려간 9행 6번째입니다.'], () => zigSolve(100, false), '찾는 수를 100으로 바꿔 내려가는 방향의 줄을 보게 함', Object.assign({ figure: zigzagFigure(false) }, zigContract(9, 6))),
      V(zigText([3, 2], 74), '5행 8번째', ['11번째 대각선 줄의 마지막 수는 1+2+…+11=66입니다.', '12번째 줄은 이 배열에서 아래에서 위로 올라가므로 67이 12행 1번째입니다.', '74는 67에서 7칸 올라간 5행 8번째입니다.'], () => zigSolve(74, true), '가로와 세로 방향을 바꾼 배열로 바꿈', Object.assign({ figure: zigzagFigure(true) }, zigContract(5, 8)))
    ]
  },
  {
    no: 21, subarea: '큰 수의 곱', detailType: '같은 숫자로 된 큰 수의 곱의 자리 숫자 합', learningPoint: '자릿수가 작은 곱을 먼저 계산해 결과의 숫자 규칙 찾기',
    original: { hasFigure: false, note: '그림 없음. 3333333333×9999999999(각 10자리)의 곱의 각 자리 숫자 합.', solve: () => bigDigitSum(3, 9, 10) },
    variants: [
      V(bigText(6, 9, 12), '108', ['6×9=54, 66×99=6534, 666×999=665334처럼 자릿수를 늘려 가며 봅니다.', '12자리끼리의 곱은 6이 11개, 5, 3이 11개, 4가 차례로 놓입니다.', '6×11+5+3×11+4=108입니다.'], () => bigDigitSum(6, 9, 12), '3을 6으로, 자릿수를 12자리로 바꿈'),
      V(bigText(4, 9, 15), '135', ['4×9=36, 44×99=4356, 444×999=443556처럼 규칙을 찾습니다.', '15자리끼리의 곱은 4가 14개, 3, 5가 14개, 6이 차례로 놓입니다.', '4×14+3+5×14+6=135입니다.'], () => bigDigitSum(4, 9, 15), '4와 9, 15자리로 바꿈'),
      V(bigText(3, 3, 14), '126', ['3×3=9, 33×33=1089, 333×333=110889처럼 규칙을 찾습니다.', '14자리끼리의 곱은 1이 13개, 0, 8이 13개, 9가 차례로 놓입니다.', '13+0+8×13+9=126입니다.'], () => bigDigitSum(3, 3, 14), '곱하는 두 수를 모두 3으로 된 14자리 수로 바꿔 규칙을 새로 찾게 함')
    ]
  },
  {
    no: 22, subarea: '원과 수 배치', detailType: '겹친 원의 합이 같도록 수 넣기', learningPoint: '이웃한 원의 합이 같다는 식에서 겹친 칸을 지워 가=다+라, 마=나+다로 따지기',
    original: { hasFigure: true, note: '옆으로 겹친 원 3개. 왼쪽 원 가·나, 가운데 원 나·다·라, 오른쪽 원 라·마. 수 2,4,5,8,10, 나<라일 때 나+라.', solve: () => (ringSums([2, 4, 5, 8, 10]).length ? ringSums([2, 4, 5, 8, 10]).join(', ') : '없다'), answerNote: '인쇄된 수 2,4,5,8,10으로는 조건을 만족하는 배치가 하나도 없다(기록 정답 "없다"와 일치). "모두 구하시오" 문항의 답이 없으므로 5가 6의 오타일 가능성이 높다(2,4,6,8,10이면 6, 12). 원장 확인 필요. 유사문제는 답이 있는 수 묶음으로 만들었다.' },
    variants: [
      V(ringText([1, 2, 3, 4, 5]), '3, 6', ['이웃한 원의 합이 같으므로 가=다+라, 마=나+다입니다.', '다=1이면 (나, 라)=(2, 4)일 때 가=5, 마=3이 되어 나+라=6입니다.', '다=3이면 (나, 라)=(1, 2)일 때 가=5, 마=4가 되어 나+라=3입니다.', '다른 수를 다에 넣으면 맞지 않으므로 3, 6입니다.'], () => ringSums([1, 2, 3, 4, 5]).join(', '), '수를 1~5로 바꿔 답이 두 가지가 되게 함', Object.assign({ figure: ringFigure() }, ringAnswer([3, 6]))),
      V(ringText([3, 6, 9, 12, 15]), '9, 18', ['이웃한 원의 합이 같으므로 가=다+라, 마=나+다입니다.', '다=3이면 (나, 라)=(6, 12)일 때 가=15, 마=9가 되어 나+라=18입니다.', '다=9이면 (나, 라)=(3, 6)일 때 가=15, 마=12가 되어 나+라=9입니다.', '다른 수를 다에 넣으면 맞지 않으므로 9, 18입니다.'], () => ringSums([3, 6, 9, 12, 15]).join(', '), '3씩 커지는 수로 바꿔 답이 두 가지가 되게 함', Object.assign({ figure: ringFigure() }, ringAnswer([9, 18]))),
      V(ringText([3, 4, 7, 10, 11]), '7', ['이웃한 원의 합이 같으므로 가=다+라, 마=나+다입니다.', '다에 수를 하나씩 넣으면 다=7일 때만 (나, 라)=(3, 4), 가=11, 마=10으로 맞습니다.', '따라서 나+라=7입니다.'], () => ringSums([3, 4, 7, 10, 11]).join(', '), '더 큰 수 3,4,7,10,11로 바꿈', Object.assign({ figure: ringFigure() }, ringAnswer([7])))
    ]
  },
  {
    no: 23, subarea: '직선과 정삼각형', detailType: '직선을 그어 만드는 정삼각형의 최대 개수', learningPoint: '직선을 서로 60°인 세 방향에 고르게 나누고 방향마다 하나씩 고르는 경우 세기',
    original: { hasFigure: true, note: '예시 두 개: 직선 3개(비스듬한 선 2개+가로선 1개) 1개, 직선 4개(가로선 2개) 2개. 직선 6개로 만드는 크고 작은 정삼각형의 최대 개수.', solve: () => maxTriangles(6), answerNote: '【2026-12-07 기록 정답을 8개(으)로 고침. 아래는 고치기 전 검토 메모】 기록 정답 "6개"는 틀린 것으로 판단한다. 직선 6개를 세 방향에 2개씩 놓고 세 선이 한 점에서 만나지 않게 하면 2×2×2=8개의 정삼각형이 생긴다(예: 별 모양 배치는 작은 것 6개+큰 것 2개=8개). 정답 8개로 원장 확인 필요.' },
    variants: [[7, '12', [2, 2, 3], 0], [8, '18', [2, 3, 3], 1], [9, '27', [3, 3, 3], 2]].map(([n, ans, parts, style]) => V(lineText(n), ans, lineSteps(parts), () => maxTriangles(n), `직선 수를 ${n}개로 바꿈`, { unit: '개', figure: lineFigure(style) }))
  },
  {
    no: 24, subarea: '전개도', detailType: '입체의 겉면에 그은 선을 전개도에 나타내기', learningPoint: '전개도의 모든 꼭짓점에 기호를 먼저 쓰고 면마다 이은 모서리의 가운데 찾기',
    original: { hasFigure: true, note: '정육면체 모양 사각기둥(윗면 ㄱㄴㄷㄹ, 아랫면 ㅁㅂㅅㅇ)에 모서리 가운데를 이은 닫힌 선 6개: ㄱㄹ–ㄷㄹ, ㄷㄹ–ㅅㅇ, ㅅㅇ–ㅂㅅ, ㅂㅅ–ㄴㅂ, ㄴㅂ–ㄱㅁ, ㄱㅁ–ㄱㄹ(보이지 않는 면은 흐린 점선). 전개도 칸(열,줄): (0,0)(0,1)(1,1)(2,1)(2,2)(3,2), 꼭짓점 기호 8개가 한 번씩.', solve: () => netSolve(NET_ORIGINAL), answerNote: '답이 그림(전개도에 선 긋기)이다. 기록 정답도 "그림 답". 점선 부분은 원문이 작고 흐려 1200dpi 확대로 판독했으며, 왼쪽 면과 뒷면의 두 점선은 투영에서 한 직선처럼 겹쳐 보인다.' },
    variants: [
      netVariant(0, ['전개도의 각 꼭짓점에 맞닿는 기호를 먼저 모두 써넣습니다.', '겨냥도의 여섯 면에서 어느 두 모서리의 가운데를 이었는지 확인합니다.', 'ㄱㄴ–ㄱㄹ, ㄱㄹ–ㄹㅇ, ㄹㅇ–ㅅㅇ, ㅅㅇ–ㅂㅅ, ㅂㅅ–ㄴㅂ, ㄴㅂ–ㄱㄴ을 면마다 하나씩 긋습니다.'], '여섯 선이 모두 꼭짓점을 비스듬히 자르는 모양으로 바꾸고 전개도를 십자 모양으로 바꿈'),
      netVariant(1, ['전개도의 각 꼭짓점에 맞닿는 기호를 먼저 모두 써넣습니다.', '윗면과 아랫면에는 마주 보는 모서리의 가운데를 곧게 잇는 선이 있습니다.', 'ㄱㄴ–ㄷㄹ, ㄷㄹ–ㄷㅅ, ㄷㅅ–ㅂㅅ, ㅂㅅ–ㅁㅇ, ㅁㅇ–ㄱㅁ, ㄱㅁ–ㄱㄴ을 면마다 하나씩 긋습니다.'], '선의 모양과 방향을 바꾸고 전개도를 계단 모양으로 바꿈'),
      netVariant(2, ['전개도의 각 꼭짓점에 맞닿는 기호를 먼저 모두 써넣습니다.', '윗면과 아랫면에는 마주 보는 모서리의 가운데를 곧게 잇는 선이 있습니다.', 'ㄱㄹ–ㄴㄷ, ㄴㄷ–ㄴㅂ, ㄴㅂ–ㅁㅂ, ㅁㅂ–ㅅㅇ, ㅅㅇ–ㄹㅇ, ㄹㅇ–ㄱㄹ을 면마다 하나씩 긋습니다.'], '선의 위치를 바꾸고 전개도를 세 칸씩 두 줄 모양으로 바꿈')
    ]
  },
  {
    no: 25, subarea: '시계', detailType: '정각에서 두 바늘이 겹칠 때까지의 시간', learningPoint: '두 바늘이 벌어진 각을 1분에 줄어드는 5.5°로 나누기',
    original: { hasFigure: false, note: '그림 없음. 9시에 출발, 도착 때 긴바늘과 짧은바늘이 겹침, 1시간 이내.', solve: () => overlapMinutes(9) },
    variants: [
      V(overlapText(7), '38 2/11', overlapSteps(7, 38, 2), () => overlapMinutes(7), '출발 시각을 7시로 바꿈', mixed(38, 2)),
      V(overlapText(4), '21 9/11', overlapSteps(4, 21, 9), () => overlapMinutes(4), '출발 시각을 4시로 바꿈', mixed(21, 9)),
      V(overlapText(10), '54 6/11', overlapSteps(10, 54, 6), () => overlapMinutes(10), '출발 시각을 10시로 바꿈', mixed(54, 6))
    ]
  },
  {
    no: 26, subarea: '거스름돈 추리', detailType: '거스름돈 조건으로 산 물건 세 가지 찾기', learningPoint: '낸 돈이 500원의 배수임을 이용해 십의 자리가 맞는 세 가격의 합 찾기',
    original: { hasFigure: true, note: '가격표 상자: 연필 170, 색연필 440, 공책 350 / 지우개 180, 자 220, 볼펜 530원. 3가지 1개씩, 거스름돈 10원짜리 3개.', solve: () => shopRun({ prices: [170, 440, 350, 180, 220, 530], change: 30 }), answerNote: '원문은 첫 문장의 주인공과 뒤 문장의 이름이 서로 다르게 인쇄되어 있다(오타). 정답 260원은 맞다.' },
    variants: [
      V(shopText(4), '270', shopSteps(4, 960, [160, 430, 370], '460원 또는 960원'), () => shopRun(SHOPS[0]), '가격표와 거스름돈(40원)을 바꿈', Object.assign({ figure: shopFigure(SHOPS[0].prices) }, won)),
      V(shopText(1), '360', shopSteps(1, 990, [180, 270, 540], '490원 또는 990원'), () => shopRun(SHOPS[1]), '가격표와 거스름돈(10원)을 바꿈', Object.assign({ figure: shopFigure(SHOPS[1].prices) }, won)),
      V(shopText(2), '220', shopSteps(2, 980, [280, 240, 460], '480원 또는 980원'), () => shopRun(SHOPS[2]), '가격표와 거스름돈(20원)을 바꿈', Object.assign({ figure: shopFigure(SHOPS[2].prices) }, won))
    ]
  },
  {
    no: 27, subarea: '회전해도 같은 수', detailType: '180° 돌려도 같은 수의 개수와 합', learningPoint: '짝이 되는 자리를 함께 정해 개수를 곱하고 자리별 숫자를 모아 더하기',
    original: { hasFigure: false, note: '그림 없음. 0,1,8은 그대로, 6↔9. 180° 돌려도 같은 네 자리 수의 개수와 합.', solve: () => sameRotated(4) },
    variants: [
      V(`${ROT_INTRO} 종이 위에 다섯 자리 수를 적은 뒤 180° 회전시켰더니 처음과 같은 수가 되었습니다. 이러한 다섯 자리 수는 모두 몇 개인지, 또 그 수들을 모두 더하면 얼마인지 구하시오.`, '60개, 합 3909240', ['만의 자리는 1, 6, 8, 9의 4가지, 천의 자리는 0, 1, 6, 8, 9의 5가지, 가운데는 0, 1, 8의 3가지이고 나머지는 저절로 정해집니다.', '개수는 4×5×3=60(개)입니다.', '자리별 합은 만 360×10000, 천 288×1000, 백 180×100, 십 288×10, 일 360입니다.', '모두 더하면 3909240입니다.'], () => sameRotated(5), '다섯 자리 수로 바꿔 가운데 자리 조건이 생김', pairContract(60, 3909240)),
      V(`${ROT_INTRO} 종이 위에 여섯 자리 수를 적은 뒤 180° 회전시켰더니 처음과 같은 수가 되었습니다. 이러한 여섯 자리 수는 모두 몇 개인지, 또 그 수들을 모두 더하면 얼마인지 구하시오.`, '100개, 합 65333400', ['앞의 세 자리를 정하면 뒤의 세 자리가 정해집니다. 4×5×5=100(개)입니다.', '첫째·여섯째 자리 숫자의 합은 각각 24×25=600입니다.', '둘째~다섯째 자리 숫자의 합은 각각 24×20=480입니다.', '600×100001+480×11110=65333400입니다.'], () => sameRotated(6), '여섯 자리 수로 바꿔 짝이 세 쌍이 됨', pairContract(100, 65333400)),
      V(`${ROT_INTRO} 종이 위에 5000보다 큰 네 자리 수를 적은 뒤 180° 회전시켰더니 처음과 같은 수가 되었습니다. 이러한 네 자리 수는 모두 몇 개인지, 또 그 수들을 모두 더하면 얼마인지 구하시오.`, '15개, 합 123035', ['천의 자리는 6, 8, 9의 3가지, 백의 자리는 5가지이므로 15개입니다.', '천의 자리 합은 (6+8+9)×5=115, 일의 자리 합은 (9+8+6)×5=115입니다.', '백의 자리와 십의 자리 합은 각각 24×3=72입니다.', '115×1000+72×100+72×10+115=123035입니다.'], () => sameRotated(4, 5000), '5000보다 크다는 조건을 더해 첫 자리를 제한함', pairContract(15, 123035))
    ]
  },
  {
    no: 28, subarea: '조건에 맞는 인원', detailType: '두 요일에 하나씩 고른 반의 인원 나누기', learningPoint: '전체를 월요일 두 반으로 먼저 나눈 뒤 각 반을 수요일 두 반의 비로 나누기',
    original: { hasFigure: false, note: '그림·상자 없음. 270명, 월(창의수학·영어회화)·수(컴퓨터·바둑), 2개씩 수강, 조건 (1)창=영×2 (2)창 중 컴×4=바×5 (3)영 중 컴×2=바×3.', solve: () => clubSolve({ total: 270, k: 2, m: [4, 5], e: [2, 3], ask: 'main' }) },
    variants: CLUBS.map((c, i) => V(clubText(c), ['158', '150', '210'][i], clubSteps(c), () => clubSolve(c), ['전체 인원과 세 가지 배수 관계를 바꿈', '전체 240명과 다른 비로 바꿈', '전체와 비를 바꾸고 반대쪽 두 묶음의 합을 묻기'][i], { unit: '명' }))
  },
  {
    no: 29, subarea: '식 만들기', detailType: '같은 숫자 8개와 연산 기호로 등식 만들기', learningPoint: '숫자를 붙여 큰 수를 만든 뒤 나눗셈과 뺄셈으로 목표 수 맞추기',
    original: { hasFigure: true, note: '상자 안에 "6 6 6 6 6 6 6 6 = 100"과 "8 8 8 8 8 8 8 8 = 1000". ＋,－,×,÷와 괄호를 넣고, 모든 숫자 사이에 기호가 필요하지는 않음.', answerNote: '정답이 여러 가지인 서술형(식 완성). 기록 예 (666−66)÷6+6−6=100, (8888−888)÷8=1000 은 등식이 성립함을 확인했다.' },
    variants: [
      makeEquations([{ digit: 4, target: 500, expr: '4＋4＋4＋44＋444' }, { digit: 9, target: 1100, expr: '9999÷9－99÷9' }],
        ['500은 444에 가까우므로 44와 4 세 개를 더해 모자라는 56을 만듭니다.', '1100은 9999÷9=1111에서 99÷9=11을 빼서 만듭니다.'], '숫자와 목표 수를 바꿈'),
      makeEquations([{ digit: 5, target: 120, expr: '5＋5＋5＋55＋55－5' }, { digit: 7, target: 1001, expr: '7×77＋7×77－77' }],
        ['120은 55를 두 번 더한 110에 5를 세 번 더하고 한 번 빼서 맞춥니다.', '1001은 7×77=539를 두 번 더한 1078에서 77을 뺍니다.'], '숫자와 목표 수를 바꿈'),
      makeEquations([{ digit: 7, target: 200, expr: '(7＋7÷7)×(7＋7＋77÷7)' }, { digit: 4, target: 999, expr: '444×(4＋4＋4÷4)÷4' }],
        ['200=8×25이므로 7＋7÷7=8과 7＋7＋77÷7=25를 만들어 곱합니다.', '999=111×9이므로 444÷4=111과 4＋4＋4÷4=9를 곱합니다.'], '목표 수를 곱으로 나누어 만드는 수로 바꿈')
    ]
  },
  {
    no: 30, subarea: '길 찾기', detailType: '일방통행로가 있는 길의 왕복 최단 경로', learningPoint: '갈 때와 올 때 막히는 화살표를 따로 표시해 교차점마다 방법 수를 더한 뒤 곱하기',
    original: { hasFigure: true, note: '같은 그림 2개(갈 때·올 때 풀이용). 가로 6칸·세로 4칸 계단 모양 길, 아래에서 k번째 줄은 왼쪽에서 k-1칸 들어가 시작. (가) 왼쪽 아래, (나) 오른쪽 위. 호수가 교차점 (4,1)(5,1)(6,1)(4,2)(5,2)(6,2)(5,3)(6,3)을 덮음. 왼쪽에서 3번째·아래에서 2번째 칸 둘레가 시계 반대 방향 일방통행.', solve: () => roundTrips(LAKE_ORIGINAL) },
    variants: LAKES.map((m, i) => V(LAKE_TEXT, ['468', '378', '1035'][i], lakeSteps(m), () => roundTrips(m), ['일방통행 칸을 맨 아래 줄로 옮김', '호수가 덮는 곳을 줄이고 일방통행 칸을 위로 옮겨 시계 방향으로 바꿈', '가로를 7칸으로 늘리고 호수 모양과 일방통행 칸 위치를 바꿈'][i], { unit: '가지', figure: lakeFigure(m) }))
  }
];

module.exports = { round: 2, approval: { id: "chat 2026-12-07 middle1-4", approvedAt: "2026-12-07" }, questions };
