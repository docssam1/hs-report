'use strict';
/* 중급 6회 유사문제 원고. 원문 번호를 직접 보고 확인한 구조를 original.note 에 적었다.
   6회는 답안 자료가 없어 원문 30문항을 모두 다시 풀었고, 기록 정답과 다른 번호는 answerNote 에 남겼다.
   approval 은 원장 승인 전이므로 null. */
const L = require('../lib');
const { figure, line, rect, circle, path, text, grid, range, only, permutations, product } = L;

/* ───── 1. 바꾸어 세기 ───── */
/* chain: [큰 것, 작은 것, 몇 개]. 큰 것 1개를 작은 것으로 바꾸어 가며 센다. */
function exchangeCount(chain, start, startCount, target) {
  let bag = Array(startCount).fill(start);
  while (bag.some(x => x !== target)) {
    bag = bag.flatMap(x => {
      if (x === target) return [x];
      const rule = only(chain.filter(c => c[0] === x), '바꾸는 규칙');
      return Array(rule[2]).fill(rule[1]);
    });
  }
  return bag.length;
}
const ex = (chain, start, count, target) => () => String(exchangeCount(chain, start, count, target));

/* ───── 2. 위·앞·오른쪽 옆에서 본 쌓기나무 ───── */
/* views: top = 위에서 본 칸(윗줄이 뒤), front = 앞에서 본 세로줄 높이(왼→오),
   side = 오른쪽 옆에서 본 세로줄 높이(왼쪽이 앞, 오른쪽이 뒤) */
function solveStack(views) {
  const cells = [];
  views.top.forEach((row, r) => row.forEach((on, c) => { if (on) cells.push([r, c]); }));
  const top = Math.max(...views.front);
  const found = product(cells.map(() => range(1, top))).filter(hs => {
    const front = views.front.map((_, c) => Math.max(0, ...cells.map((p, i) => (p[1] === c ? hs[i] : 0))));
    const n = views.top.length;
    const side = views.side.map((_, k) => Math.max(0, ...cells.map((p, i) => (p[0] === n - 1 - k ? hs[i] : 0))));
    return front.join() === views.front.join() && side.join() === views.side.join();
  });
  return only(found, '쌓기나무 배치').reduce((a, b) => a + b, 0);
}
function stackFigure(views) {
  const s = 28, base = 100;
  let out = '';
  views.top.forEach((row, r) => row.forEach((on, c) => { if (on) out += rect(14 + c * s, 16 + r * s, s, s); }));
  const columns = (x, heights) => heights.forEach((h, c) => { for (let k = 0; k < h; k++) out += rect(x + c * s, base - (k + 1) * s, s, s); });
  columns(142, views.front);
  columns(270, views.side);
  out += text(56, 118, '위') + text(184, 118, '앞') + text(312, 118, '오른쪽 옆');
  return figure(368, 132, out, '위, 앞, 오른쪽 옆에서 본 쌓기나무 모양');
}
const STACK = {
  a: { top: [[1, 1, 1], [1, 1, 0], [1, 0, 0]], front: [3, 2, 1], side: [2, 3, 1] },
  b: { top: [[1, 1, 0], [0, 1, 1], [0, 1, 1]], front: [2, 3, 1], side: [3, 1, 3] },
  c: { top: [[1, 0, 0], [1, 1, 1], [0, 1, 1]], front: [2, 2, 3], side: [3, 1, 2] }
};

/* ───── 3. 우기기 ───── */
function quiz(total, base, plus, minus, score) {
  return String(only(range(0, total).filter(x => base + plus * x - minus * (total - x) === score), '맞힌 문제 수'));
}

/* ───── 4. 달력 ───── */
/* 모든 달(28~31일, 그 요일의 첫 날짜 1~7일)을 만들어 조건에 맞는 날짜 합을 모은다. */
function calendarSums(parity, count) {
  const sums = new Set();
  for (let len = 28; len <= 31; len++) for (let s = 1; s <= 7; s++) {
    const days = [];
    for (let d = s; d <= len; d += 7) days.push(d);
    if (days.filter(d => d % 2 === parity).length === count) sums.add(days.reduce((a, b) => a + b, 0));
  }
  return [...sums];
}

/* ───── 5. 숫자 카드 ───── */
function cardNumbers(digits, copies, length) {
  const found = new Set();
  const left = new Map(digits.map(d => [d, copies]));
  (function pick(s) {
    if (s.length === length) { if (s[0] !== '0') found.add(s); return; }
    digits.forEach(d => { if (left.get(d)) { left.set(d, left.get(d) - 1); pick(s + d); left.set(d, left.get(d) + 1); } });
  })('');
  return String(found.size);
}

/* ───── 6. 통나무 자르기 ───── */
function logTime(logs, pieces, cut, rest) {
  let time = 0, done = 0;
  const all = logs * (pieces - 1);
  for (let log = 0; log < logs; log++) for (let k = 1; k < pieces; k++) {
    time += cut; done += 1;
    if (done < all) time += rest;
  }
  return String(time);
}

/* ───── 7. 복면산 ───── */
function alpha(unit, sum) {
  const found = [];
  for (let A = 1; A <= 9; A++) for (let B = 1; B <= 9; B++) for (let C = 1; C <= 9; C++) {
    if (A * B === 10 * C + unit && (10 * B + A) + (10 * A + C) === sum) found.push(`A=${A}, B=${B}, C=${C}`);
  }
  return only(found, '복면산 해');
}
function alphaFigure(unit, sum) {
  const t = (x, y, v) => text(x, y, v, { size: 20 });
  const digits = String(sum).split('');
  const out = t(110, 22, 'A') + t(40, 52, '×') + t(110, 52, 'B') + line(24, 70, 130, 70) + t(76, 90, 'C') + t(110, 90, unit) +
    t(262, 22, 'B') + t(296, 22, 'A') + t(194, 52, '+') + t(262, 52, 'A') + t(296, 52, 'C') + line(178, 70, 316, 70) +
    t(228, 90, digits[0]) + t(262, 90, digits[1]) + t(296, 90, digits[2]);
  return figure(340, 108, out, '두 개의 세로셈');
}
const ALPHA_CONTRACT = { kind: 'named-values', names: ['A', 'B', 'C'] };

/* ───── 8. 크고 작은 삼각형 ───── */
/* inner: 꼭대기에서 밑변으로 그은 선의 수. cuts: [밑변 끝 'L'|'R', 맞은편 변에서의 높이 비율] */
function fanLines(inner, cuts) {
  const T = [150, 12], BL = [24, 230], BR = [276, 230];
  const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const feet = range(0, inner + 1).map(i => lerp(BL, BR, i / (inner + 1)));
  const segs = feet.map(f => [T, f]).concat([[BL, BR]]);
  cuts.forEach(([from, t]) => segs.push(from === 'R' ? [BR, lerp(BL, T, t)] : [BL, lerp(BR, T, t)]));
  return segs;
}
function countTriangles(segs) {
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const onSeg = (p, [a, b]) => Math.abs(cross(a, b, p)) < 1e-6 &&
    p[0] >= Math.min(a[0], b[0]) - 1e-6 && p[0] <= Math.max(a[0], b[0]) + 1e-6 &&
    p[1] >= Math.min(a[1], b[1]) - 1e-6 && p[1] <= Math.max(a[1], b[1]) + 1e-6;
  const points = [];
  const add = p => { if (!points.some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-6)) points.push(p); };
  segs.forEach(s => s.forEach(add));
  segs.forEach(([a, b], i) => segs.slice(i + 1).forEach(([c, d]) => {
    const den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
    if (Math.abs(den) < 1e-9) return;
    const t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den;
    const p = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
    if (onSeg(p, [a, b]) && onSeg(p, [c, d])) add(p);
  }));
  const joined = (p, q) => segs.some(s => onSeg(p, s) && onSeg(q, s));
  let count = 0;
  for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) {
    if (!joined(points[i], points[j])) continue;
    for (let k = j + 1; k < points.length; k++) {
      if (joined(points[i], points[k]) && joined(points[j], points[k]) && Math.abs(cross(points[i], points[j], points[k])) > 1e-3) count++;
    }
  }
  return count;
}
function fanFigure(segs) {
  return figure(300, 242, segs.map(([a, b]) => line(+a[0].toFixed(2), +a[1].toFixed(2), +b[0].toFixed(2), +b[1].toFixed(2))).join(''), '선분으로 나누어진 삼각형');
}
const FAN = {
  a: fanLines(4, [['R', 0.5]]),
  b: fanLines(2, [['R', 0.34], ['R', 0.64]]),
  c: fanLines(5, [['L', 0.5]])
};

/* ───── 9. 눈금 없는 자 ───── */
function measurable(rods) {
  let sums = new Set([0]);
  rods.forEach(r => { sums = new Set([...sums].flatMap(s => [s, s + r, s - r])); });
  return [...sums].filter(s => s > 0).sort((a, b) => a - b);
}
function rodFigure(rods) {
  let x = 6, out = '';
  rods.forEach(r => {
    const w = 42 + r * 12;
    out += rect(x, 8, w, 34) + text(x + w / 2, 25, r + 'cm');
    x += w + 14;
  });
  return figure(x - 2, 50, out, '길이가 적힌 눈금 없는 자 4개');
}
const rodAnswer = rods => measurable(rods).join(', ');
const rodContract = rods => ({ kind: 'all-answers-unordered-set', count: measurable(rods).length, unit: 'cm' });
const ROD = { a: [1, 2, 2, 5], b: [1, 1, 3, 6], c: [1, 2, 4, 5] };

/* ───── 10. 규칙에 따라 빈칸 채우기 ───── */
const LABELS = ['가', '나', '다', '라', '마', '바', '사'];
/* shown: 앞의 두 상자 [왼위, 오른위, 왼아래, 오른아래], third: 셋째 상자의 왼위 수 */
function tableSum(shown, third) {
  const read = shown.flatMap(b => b.slice(0, 3)).concat(third);
  const step = only([...new Set(read.slice(1).map((v, i) => v - read[i]))], '늘어나는 간격');
  shown.forEach(([a, b, c, d]) => { if ((a + b) * c !== d) throw new Error('보기 상자의 규칙이 다릅니다'); });
  const t = [third, third + step, third + 2 * step];
  const f = [third + 3 * step, third + 4 * step, third + 5 * step];
  return String(t[1] + t[2] + (t[0] + t[1]) * t[2] + f[0] + f[1] + f[2] + (f[0] + f[1]) * f[2]);
}
function tableFigure(shown, third) {
  const boxes = shown.concat([[third, '@0', '@1', '@2'], ['@3', '@4', '@5', '@6']]);
  let out = '';
  boxes.forEach((box, i) => {
    const x = 4 + i * 104;
    out += grid(x, 4, 2, 2, 46);
    box.forEach((v, k) => {
      const cx = x + 23 + (k % 2) * 46, cy = 27 + Math.floor(k / 2) * 46;
      if (typeof v === 'string') out += circle(cx, cy, 11, { width: 1.1 }) + text(cx, cy, LABELS[Number(v.slice(1))], { size: 13 });
      else out += text(cx, cy, v, { size: v > 999 ? 14 : 17 });
    });
  });
  return figure(412, 100, out, '네 개의 2×2 수 상자');
}
const TABLE = {
  a: { shown: [[3, 5, 7, 56], [9, 11, 13, 260]], third: 15 },
  b: { shown: [[2, 3, 4, 20], [5, 6, 7, 77]], third: 8 },
  c: { shown: [[1, 4, 7, 35], [10, 13, 16, 368]], third: 19 }
};

/* ───── 11. 점점 길게 자르는 리본 ───── */
function ribbon(total, first, step) {
  let left = total, piece = first, longest = 0;
  while (left >= piece) { left -= piece; longest = piece; piece += step; }
  return String(longest);
}

/* ───── 12. 나눗셈의 몫 연결 ───── */
function chainQuotient(test, ask) {
  const found = new Set();
  for (let c = 1; c <= 12; c++) for (let b = c; b <= 20 * c; b += c) for (let a = b; a <= 100 * c; a += b) {
    if (test(a, b, c)) found.add(ask(a, b, c));
  }
  return String(only([...found], '몫'));
}

/* ───── 13. 시침과 분침 ───── */
/* 1초마다 두 바늘의 각도 차가 한 바퀴를 새로 넘는지 센다. (각도 차 = 11×초/120 도) */
function overlaps(fromHour, toHour) {
  let count = 0;
  const turns = s => Math.floor((11 * s) / 43200);
  for (let s = fromHour * 3600; s <= toHour * 3600; s++) if (s > 0 && turns(s) > turns(s - 1)) count++;
  return String(count);
}

/* ───── 14. 곱의 일의 자리 ───── */
function lastDigit(first, last) {
  let d = 1, terms = 0;
  for (let n = first; n <= last; n += 10) { d = (d * n) % 10; terms++; }
  if ((last - first) % 10 !== 0 || terms < 2) throw new Error('곱의 항이 맞지 않습니다');
  return String(d);
}

/* ───── 15. 과녁 ───── */
function targetWays(rings, shots, atLeast) {
  const found = new Set();
  product(Array(shots).fill(rings)).forEach(hit => {
    if (hit.reduce((a, b) => a + b, 0) >= atLeast) found.add(hit.slice().sort((a, b) => a - b).join(','));
  });
  return String(found.size);
}
function targetFigure(rings) {
  const out = rect(6, 6, 260, 220) + circle(136, 114, 78) + circle(136, 114, 52) + circle(136, 114, 26) +
    text(136, 114, rings[0]) + text(164, 132, rings[1]) + text(183, 154, rings[2]) + text(226, 190, rings[3]);
  return figure(272, 232, out, '점수가 적힌 과녁');
}
const TARGET = { a: [9, 7, 5, 0], b: [10, 7, 4, 0], c: [10, 8, 5, 0] };

/* ───── 16. 이어 쓴 수의 숫자 ───── */
function digitDiff(last, fromRight, fromLeft) {
  const s = range(1, last).join('');
  return String(Math.abs(Number(s[s.length - fromRight]) - Number(s[fromLeft - 1])));
}
function runFigure(last) {
  const tail = [last - 2, last - 1, last].join('').split('').join(' ');
  const out = rect(2, 4, 416, 34) + text(210, 21, '1 2 3 4 5 6 7 8 9 1 0 1 1 1 2 … ' + tail, { size: 16 });
  return figure(420, 42, out, '1부터 차례로 이어 쓴 숫자');
}

/* ───── 17. 수 배열표 ───── */
/* flipped=false: 첫째 줄에 1, 4, 9, … (원문 방향). flipped=true: 첫째 칸 세로줄에 1, 4, 9, … */
function squareTable(n, flipped) {
  const cell = {};
  let k = 0;
  for (let m = 1; m <= n; m++) {
    for (let c = 1; c <= m; c++) cell[++k] = [m, c];
    for (let r = m - 1; r >= 1; r--) cell[++k] = [r, m];
  }
  if (flipped) Object.keys(cell).forEach(key => { cell[key] = [cell[key][1], cell[key][0]]; });
  return cell;
}
const pairText = p => `(${p[0]}, ${p[1]})`;
const tablePair = (target, flipped) => pairText(squareTable(20, flipped)[target]);
function squareFigure(flipped) {
  const cell = squareTable(5, flipped), s = 38;
  let out = '';
  for (let i = 0; i <= 5; i++) out += line(8 + i * s, 8, 8 + i * s, 8 + 5 * s + 8) + line(8, 8 + i * s, 8 + 5 * s + 8, 8 + i * s);
  Object.keys(cell).forEach(k => { out += text(8 + (cell[k][1] - 0.5) * s, 8 + (cell[k][0] - 0.5) * s, k, { size: 16 }); });
  const edge = 8 + 5 * s + 8;
  let right = `M ${edge} 8`, bottom = `M 8 ${edge}`;
  for (let i = 0; i < 5; i++) {
    const a = 8 + i * (edge - 8) / 5, step = (edge - 8) / 5;
    right += ` Q ${edge + (i % 2 ? -7 : 7)} ${a + step / 2} ${edge} ${a + step}`;
    bottom += ` Q ${a + step / 2} ${edge + (i % 2 ? -7 : 7)} ${a + step} ${edge}`;
  }
  out += path(right) + path(bottom);
  return figure(220, 220, out, '수를 차례로 채운 배열표(오른쪽과 아래로 이어짐)');
}

/* ───── 18. 손가락으로 세기 ───── */
const R = 'R', E = 'L';
const upDown = h => [1, 2, 3, 4, 5, 4, 3, 2, 1].map(f => [h, f]);
/* 한 주기(18번)에 쓰는 손가락 순서 */
const HAND_CYCLE = {
  original: upDown(R).concat(upDown(E)),
  mirrored: upDown(E).concat(upDown(R)),
  sweep: [5, 4, 3, 2, 1].map(f => [R, f]).concat([1, 2, 3, 4, 5].map(f => [E, f]), [4, 3, 2, 1].map(f => [E, f]), [1, 2, 3, 4].map(f => [R, f]))
};
const handName = h => (h === R ? '오른손' : '왼손');
const fingerText = ([h, f]) => `${handName(h)} ${f}번째 손가락`;
/* 한 손씩 왕복: 새끼손가락에서 방향을 돌리고, 첫째 손가락까지 돌아오면 다른 손으로 간다. */
function walkEachHand(firstHand, target) {
  let hand = firstHand, f = 1, dir = 1;
  const seen = [];
  for (let n = 1; n <= target; n++) {
    seen.push([hand, f]);
    if (dir === 1 && f === 5) { dir = -1; f = 4; }
    else if (dir === -1 && f === 1) { dir = 1; hand = hand === R ? E : R; }
    else f += dir;
  }
  return seen;
}
/* 열 손가락을 한 줄로 놓고 왕복: 오른손 ⑤…① 다음 왼손 ①…⑤ */
function walkSweep(target) {
  const row = [5, 4, 3, 2, 1].map(f => [R, f]).concat([1, 2, 3, 4, 5].map(f => [E, f]));
  let i = 0, dir = 1;
  const seen = [];
  for (let n = 1; n <= target; n++) {
    seen.push(row[i]);
    if (i + dir < 0 || i + dir >= row.length) dir = -dir;
    i += dir;
  }
  return seen;
}
function fingerAnswer(cycle, walk, target) {
  const seen = walk(target);
  for (let n = 0; n < Math.min(36, target); n++) {
    if (seen[n].join() !== cycle[n % cycle.length].join()) throw new Error('그림의 수 배치와 세는 규칙이 다릅니다');
  }
  return fingerText(seen[target - 1]);
}
function handsFigure(cycle) {
  const tips = { 1: [-66, 188], 2: [-38, 132], 3: [-4, 114], 4: [28, 128], 5: [58, 162] };
  const roots = { 1: [-24, 232], 2: [-21, 205], 3: [-3, 200], 4: [16, 203], 5: [31, 213] };
  const circled = ['', '①', '②', '③', '④', '⑤'];
  let out = '<g transform="translate(0,-38)">';
  [[E, 104, -1], [R, 316, 1]].forEach(([hand, cx, dir]) => {
    range(1, 5).forEach(f => { out += line(cx + dir * roots[f][0], roots[f][1], cx + dir * tips[f][0], tips[f][1], { stroke: '#d4d4d4', width: f === 1 ? 20 : 17 }); });
    out += path(`M ${cx - dir * 28} 200 Q ${cx} 190 ${cx + dir * 38} 207 Q ${cx + dir * 40} 240 ${cx + dir * 20} 264 L ${cx + dir * 20} 280 L ${cx - dir * 18} 280 L ${cx - dir * 18} 262 Q ${cx - dir * 36} 240 ${cx - dir * 28} 200 Z`, { fill: '#d4d4d4', stroke: '#d4d4d4' });
    range(1, 5).forEach(f => {
      const x = cx + dir * tips[f][0], y = tips[f][1];
      out += circle(x, y, 8, { fill: '#fff', stroke: '#fff' }) + text(x, y, circled[f], { size: 15 });
      const numbers = range(1, 36).filter(n => cycle[(n - 1) % cycle.length][0] === hand && cycle[(n - 1) % cycle.length][1] === f);
      numbers.forEach((n, i) => { out += text(x, y - 19 - i * 14, n, { size: 12.5 }); });
    });
    out += text(cx, 296, handName(hand), { size: 14 });
  });
  return figure(420, 270, out + '</g>', '두 손의 손가락 번호와 1부터 36까지 센 자리');
}

/* ───── 19. 180° 돌려도 같은 디지털 수 ───── */
const TURN = { 0: '0', 1: '1', 2: '2', 5: '5', 6: '9', 8: '8', 9: '6' };
const turned = s => s.split('').reverse().map(c => (TURN[c] === undefined ? '?' : TURN[c])).join('');
const two = n => String(n).padStart(2, '0');
function sameWhenTurned(hours, minutes) {
  let count = 0;
  hours.forEach(h => minutes.forEach(m => { const s = two(h) + two(m); if (turned(s) === s) count++; }));
  return String(count);
}
const MONTH_DAYS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function sameDates() {
  let count = 0;
  MONTH_DAYS.forEach((days, m) => range(1, days).forEach(d => { const s = two(m + 1) + two(d); if (turned(s) === s) count++; }));
  return String(count);
}

/* ───── 20. 빌려준 책 ───── */
/* 사람마다 빌려준 수·빌린 수가 맞는 '누가 누구에게' 표가 실제로 있는지 흐름으로 확인한다.
   마지막 사람은 나머지 모두에게서 k권씩 빌린다. */
function lendingExists(lent, borrowed, k) {
  const n = lent.length;
  const give = lent.map(v => v - k), take = borrowed.slice();
  const last = give.length;
  const x = take.reduce((a, b) => a + b, 0) - give.reduce((a, b) => a + b, 0);
  if (give.some(v => v < 0) || x < 0) return null;
  give.push(x);
  take.push(0);
  const size = 2 * (n + 1) + 2, S = size - 2, T = size - 1;
  const cap = Array.from({ length: size }, () => Array(size).fill(0));
  for (let i = 0; i <= last; i++) {
    cap[S][i] = give[i];
    cap[n + 1 + i][T] = take[i];
    for (let j = 0; j <= last; j++) if (i !== j) cap[i][n + 1 + j] = 999;
  }
  let flow = 0;
  for (;;) {
    const from = Array(size).fill(-1), queue = [S];
    from[S] = S;
    while (queue.length) {
      const u = queue.shift();
      for (let v = 0; v < size; v++) if (from[v] < 0 && cap[u][v] > 0) { from[v] = u; queue.push(v); }
    }
    if (from[T] < 0) break;
    let add = Infinity;
    for (let v = T; v !== S; v = from[v]) add = Math.min(add, cap[from[v]][v]);
    for (let v = T; v !== S; v = from[v]) { cap[from[v]][v] -= add; cap[v][from[v]] += add; }
    flow += add;
  }
  return flow === give.reduce((a, b) => a + b, 0) && flow === take.reduce((a, b) => a + b, 0) ? x : null;
}
function lendAnswer(data) {
  const found = range(1, 40).map(k => lendingExists(data.lent, data.borrowed, k)).filter(x => x !== null);
  return String(only(found, '빌려준 책 수'));
}
function lendFigure(names, data) {
  const w = [84, 130, 130], h = 28;
  const rows = [['', '빌려준 책(권)', '빌린 책(권)']]
    .concat(data.lent.map((v, i) => [names[i], v, data.borrowed[i]]), [[names[data.lent.length], '?', '?']]);
  let out = '';
  rows.forEach((row, r) => {
    let x = 4;
    row.forEach((v, c) => { out += rect(x, 4 + r * h, w[c], h) + text(x + w[c] / 2, 4 + r * h + h / 2, v); x += w[c]; });
  });
  return figure(352, 8 + rows.length * h, out, '빌려준 책과 빌린 책의 수 표');
}
const LEND = {
  a: { lent: [6, 4, 3, 2], borrowed: [2, 3, 2, 2] },
  b: { lent: [7, 6, 3, 5], borrowed: [4, 3, 3, 2] },
  c: { lent: [8, 6, 5, 2], borrowed: [4, 3, 5, 2] }
};
const PEOPLE = ['A', 'B', 'C', 'D', 'E'];

/* ───── 21. 반복되는 수의 합 ───── */
function repeatSum(cycle, count) {
  const list = [];
  while (list.length < count) list.push(...cycle);
  return String(list.slice(0, count).reduce((a, b) => a + b, 0));
}
function cycleFigure(cycle) {
  const shown = cycle.concat(cycle, cycle);
  const body = shown.join(', ') + ', …';
  return figure(420, 34, text(210, 17, body, { size: shown.length > 18 ? 15 : 16 }), '규칙적으로 늘어놓은 수');
}
const CYCLE = { a: [4, 1, 6, 2, 8, 5, 3], b: [2, 7, 1, 8, 4], c: [5, 3, 8, 1, 6, 2] };

/* ───── 22. 토너먼트와 리그전 ───── */
function armWrestling(people, finalists) {
  let players = range(1, people), games = 0;
  while (players.length > finalists) {
    if (players.length % 2) throw new Error('토너먼트 인원이 홀수입니다');
    const next = [];
    for (let i = 0; i < players.length; i += 2) { games++; next.push(players[i]); }
    players = next;
  }
  if (players.length !== finalists) throw new Error('남는 인원이 맞지 않습니다');
  players.forEach((p, i) => players.slice(i + 1).forEach(() => { games++; }));
  return String(games);
}

/* ───── 23. 연속하는 자연수의 합 ───── */
function consecutiveWays(n) {
  let ways = 0;
  for (let start = 1; start < n; start++) {
    let sum = 0;
    for (let k = start; sum < n; k++) { sum += k; if (sum === n && k > start) ways++; }
  }
  return String(ways);
}

/* ───── 24. 연못이 있는 길의 최단 경로 ───── */
/* (x, y): 왼쪽 위가 (0,0). ponds 안의 교차점에 닿는 길은 모두 연못에 잠겨 끊긴다. */
function roads(map) {
  const wet = new Set(map.ponds.flat().map(p => p.join()));
  const open = [];
  for (let y = 0; y <= map.h; y++) for (let x = 0; x <= map.w; x++) {
    [[x + 1, y], [x, y + 1]].forEach(([a, b]) => {
      if (a <= map.w && b <= map.h && !wet.has([x, y].join()) && !wet.has([a, b].join())) open.push([[x, y].join(), [a, b].join()]);
    });
  }
  return open;
}
/* (나) 오른쪽 위에서 (가) 왼쪽 아래까지: 거리를 넓혀 가며 구한 뒤 최단 길을 하나씩 모두 따라간다. */
function shortestRoutes(map) {
  const next = {};
  roads(map).forEach(([a, b]) => { (next[a] = next[a] || []).push(b); (next[b] = next[b] || []).push(a); });
  const start = [map.w, 0].join(), goal = [0, map.h].join();
  const dist = { [goal]: 0 }, queue = [goal];
  while (queue.length) {
    const u = queue.shift();
    (next[u] || []).forEach(v => { if (dist[v] === undefined) { dist[v] = dist[u] + 1; queue.push(v); } });
  }
  if (dist[start] !== map.w + map.h) throw new Error('돌아가는 길만 있습니다');
  let count = 0;
  (function go(u) { if (u === goal) { count++; return; } next[u].forEach(v => { if (dist[v] === dist[u] - 1) go(v); }); })(start);
  return String(count);
}
/* 풀이 글에 쓰는 줄별 경우의 수(검산용 shortestRoutes 와 따로 더해 간다). */
function rowSums(map) {
  const wet = new Set(map.ponds.flat().map(p => p.join()));
  let above = null;
  return range(0, map.h).map(y => {
    const row = Array(map.w + 1).fill(0);
    for (let x = map.w; x >= 0; x--) {
      if (wet.has([x, y].join())) continue;
      row[x] = x === map.w && y === 0 ? 1 : (x < map.w ? row[x + 1] : 0) + (above ? above[x] : 0);
    }
    above = row;
    return row;
  });
}
const rowText = (map, row, y) => row.map((v, x) => (map.ponds.flat().some(p => p[0] === x && p[1] === y) ? '×' : v)).join(', ');
function pondFigure(map) {
  const s = 38, ox = 40, oy = 22, r = 13;
  let out = grid(ox, oy, map.w, map.h, s);
  map.ponds.forEach(pond => {
    const has = (x, y) => pond.some(p => p[0] === x && p[1] === y);
    const boxes = [];
    pond.forEach(([x, y]) => {
      boxes.push([x, y, x, y]);
      if (has(x + 1, y)) boxes.push([x, y, x + 1, y]);
      if (has(x, y + 1)) boxes.push([x, y, x, y + 1]);
      if (has(x + 1, y) && has(x, y + 1) && has(x + 1, y + 1)) boxes.push([x, y, x + 1, y + 1]);
    });
    const draw = stroked => boxes.map(([a, b, c, d]) => rect(ox + a * s - r, oy + b * s - r, (c - a) * s + 2 * r, (d - b) * s + 2 * r,
      { rx: 11, fill: '#fff', stroke: stroked ? '#222' : 'none', width: stroked ? 3.2 : 0 })).join('');
    out += draw(true) + draw(false);
  });
  out += text(ox + map.w * s + 22, oy, '(나)') + text(ox - 22, oy + map.h * s, '(가)');
  return figure(ox * 2 + map.w * s + 8, oy * 2 + map.h * s, out, '길과 연못 지도');
}
const POND_SOURCE = { w: 8, h: 5, ponds: [[[1, 1], [2, 1], [1, 2], [1, 3]], [[4, 2], [5, 2], [4, 3], [5, 3], [6, 3], [4, 4], [5, 4], [6, 4], [7, 4]]] };
const POND = {
  a: { w: 8, h: 5, ponds: [[[1, 1], [2, 1], [3, 1], [1, 2]], [[5, 2], [6, 2], [3, 3], [4, 3], [5, 3], [6, 3], [4, 4], [5, 4], [6, 4]]] },
  b: { w: 7, h: 5, ponds: [[[1, 1], [2, 1], [3, 1], [1, 2]], [[5, 2], [4, 3], [5, 3], [3, 4], [4, 4], [5, 4]]] },
  c: { w: 9, h: 5, ponds: [[[1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [1, 3]], [[5, 2], [6, 2], [5, 3], [6, 3], [7, 3], [4, 4], [5, 4], [6, 4], [7, 4]]] }
};

/* ───── 25. 직사각형의 개수 ───── */
/* 가운데 기둥(mid 칸)은 모든 줄에 있고, 가운데 띠 줄에는 왼쪽 left 칸·오른쪽 right 칸이 더 있다. */
function crossCells(shape) {
  const cells = new Set();
  const rows = shape.top + shape.band + shape.bottom;
  for (let y = 0; y < rows; y++) {
    const wide = y >= shape.top && y < shape.top + shape.band;
    for (let x = wide ? 0 : shape.left; x < shape.left + shape.mid + (wide ? shape.right : 0); x++) cells.add(x + ',' + y);
  }
  return cells;
}
function countRects(shape) {
  const cells = crossCells(shape), W = shape.left + shape.mid + shape.right, H = shape.top + shape.band + shape.bottom;
  let count = 0;
  for (let x1 = 0; x1 < W; x1++) for (let x2 = x1 + 1; x2 <= W; x2++) for (let y1 = 0; y1 < H; y1++) for (let y2 = y1 + 1; y2 <= H; y2++) {
    if (range(x1, x2 - 1).every(x => range(y1, y2 - 1).every(y => cells.has(x + ',' + y)))) count++;
  }
  return String(count);
}
function crossFigure(shape) {
  const s = 30;
  const W = shape.left + shape.mid + shape.right, H = shape.top + shape.band + shape.bottom;
  const out = [...crossCells(shape)].map(k => { const [x, y] = k.split(',').map(Number); return rect(6 + x * s, 6 + y * s, s, s); }).join('');
  return figure(12 + W * s, 12 + H * s, out, '정사각형 칸을 이어 붙인 도형');
}
const CROSS = {
  a: { left: 2, mid: 4, right: 2, top: 2, band: 2, bottom: 2 },
  b: { left: 1, mid: 4, right: 3, top: 1, band: 3, bottom: 2 },
  c: { left: 2, mid: 6, right: 2, top: 2, band: 2, bottom: 1 }
};

/* ───── 26. 점판의 직사각형 ───── */
function rectangleShapes(cols, rows) {
  const pts = [];
  for (let x = 0; x < cols; x++) for (let y = 0; y < rows; y++) pts.push([x, y]);
  const d = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
  const shapes = new Set();
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) for (let k = j + 1; k < pts.length; k++) for (let m = k + 1; m < pts.length; m++) {
    const q = [pts[i], pts[j], pts[k], pts[m]], six = [];
    for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) six.push(d(q[a], q[b]));
    six.sort((a, b) => a - b);
    const [s1, s2, s3, s4, g1, g2] = six;
    /* 직사각형: 같은 길이의 변 두 쌍과 같은 대각선 두 개, 대각선 = 두 변의 제곱의 합 */
    if (s1 === s2 && s3 === s4 && g1 === g2 && g1 === s1 + s3 && s1 !== s3) {
      const centre = [0, 1].map(c => q.reduce((v, p) => v + p[c], 0) / 4);
      if (q.every(p => Math.abs(d(p, centre) - g1 / 4) < 1e-9)) shapes.add(s1 + 'x' + s3);
    }
  }
  return String(shapes.size);
}
function dotFigure(cols, rows) {
  let out = '';
  for (let x = 0; x < cols; x++) for (let y = 0; y < rows; y++) out += circle(16 + x * 38, 16 + y * 38, 5, { fill: '#555', stroke: '#555' });
  return figure(32 + (cols - 1) * 38, 32 + (rows - 1) * 38, out, `가로 ${cols}개, 세로 ${rows}개의 점이 같은 간격으로 놓인 점판`);
}
const DOTS = { a: [4, 6], b: [5, 5], c: [4, 7] };

/* ───── 27. 특정 숫자가 쓰인 횟수 ───── */
function countNumbers(from, to, digit, most, odd) {
  let count = 0;
  for (let n = from; n <= to; n++) {
    if (odd && n % 2 === 0) continue;
    if (String(n).split(digit).length - 1 <= most) count++;
  }
  return String(count);
}

/* ───── 28. 일의 양과 인원 ───── */
/* 한 시간씩 일을 쌓아 가며 끝나는 날을 센다. 일의 양은 '한 사람이 한 시간 하는 일' 단위. */
function lateDays(plan, hours, days, first, part, second) {
  const total = plan * hours * days;
  let done = 0, t = 0, workers = first;
  while (done < total) {
    done += workers; t++;
    if (workers === first && done * part[1] >= total * part[0]) {
      if (done * part[1] !== total * part[0]) throw new Error('인원을 바꾸는 때가 정각이 아닙니다');
      workers = second;
    }
  }
  if (done !== total || t % hours !== 0) throw new Error('일이 하루의 끝에 딱 끝나지 않습니다');
  return String(t / hours - days);
}

/* ───── 29. 곱이 홀수·짝수인 곱셈식 ───── */
function productCases(digits, lenA, parity) {
  const found = new Set();
  permutations(digits).forEach(p => {
    const a = Number(p.slice(0, lenA).join('')), b = Number(p.slice(lenA).join(''));
    if ((a * b) % 2 === parity) found.add([a, b].sort((x, y) => x - y).join('×'));
  });
  return String(found.size);
}

/* ───── 30. 곱이 제곱수 ───── */
function starValue(diff, factor, limit) {
  const found = [];
  for (let A = 1; A + 2 * diff < limit; A++) {
    const v = A * (A + diff) * (A + 2 * diff) * factor, root = Math.round(Math.sqrt(v));
    if (root * root === v) found.push(root);
  }
  return String(only(found, '★'));
}

const q = (no, subarea, detailType, learningPoint, original, variants) => ({ no, subarea, detailType, learningPoint, original, variants });

module.exports = {
  round: 6,
  approval: { id: "chat 2026-12-13 middle5-6", approvedAt: "2026-12-13" },
  questions: [
    q(1, '단위 바꾸기', '바꾸어 세기', '가장 가벼운 것을 기준으로 관계를 차례로 바꾸어 곱하기', {
      hasFigure: false,
      note: '코끼리1=소4, 소1=말3, 말1=돼지4. 코끼리 1마리가 돼지 몇 마리인지 묻는다. 그림 없음.',
      solve: ex([['코끼리', '소', 4], ['소', '말', 3], ['말', '돼지', 4]], '코끼리', 1, '돼지')
    }, [
      {
        text: '하마 1마리의 무게는 말 5마리의 무게와 같고, 말 1마리의 무게는 양 6마리의 무게와 같습니다. 양 1마리의 무게가 개 3마리의 무게와 같다면, 하마 1마리의 무게는 개 몇 마리의 무게와 같을까요?',
        answer: '90', unit: '마리',
        solutionSteps: ['양 1마리는 개 3마리이므로, 말 1마리는 양 6마리 = 개 6 × 3 = 18마리입니다.', '하마 1마리는 말 5마리이므로 개 5 × 18 = 90마리입니다.'],
        solve: ex([['하마', '말', 5], ['말', '양', 6], ['양', '개', 3]], '하마', 1, '개'),
        change: '동물과 교환 비율을 4·3·4에서 5·6·3으로 바꿈.'
      },
      {
        text: '코뿔소 1마리의 무게는 소 3마리의 무게와 같고, 소 1마리의 무게는 돼지 5마리의 무게와 같습니다. 돼지 1마리의 무게가 염소 2마리의 무게와 같다면, 코뿔소 2마리의 무게는 염소 몇 마리의 무게와 같을까요?',
        answer: '60', unit: '마리',
        solutionSteps: ['소 1마리는 돼지 5마리 = 염소 5 × 2 = 10마리입니다.', '코뿔소 1마리는 소 3마리 = 염소 30마리입니다.', '코뿔소 2마리는 염소 30 × 2 = 60마리입니다.'],
        solve: ex([['코뿔소', '소', 3], ['소', '돼지', 5], ['돼지', '염소', 2]], '코뿔소', 2, '염소'),
        change: '비율을 3·5·2로 바꾸고 큰 동물 2마리를 묻도록 변경.'
      },
      {
        text: '멜론 1개의 무게는 사과 4개의 무게와 같고, 수박 1개의 무게는 멜론 3개의 무게와 같습니다. 사과 1개의 무게가 귤 5개의 무게와 같다면, 수박 1개의 무게는 귤 몇 개의 무게와 같을까요?',
        answer: '60', unit: '개',
        solutionSteps: ['사과 1개는 귤 5개이므로 멜론 1개는 사과 4개 = 귤 20개입니다.', '수박 1개는 멜론 3개이므로 귤 20 × 3 = 60개입니다.'],
        solve: ex([['수박', '멜론', 3], ['멜론', '사과', 4], ['사과', '귤', 5]], '수박', 1, '귤'),
        change: '관계를 제시하는 순서를 섞고 과일 무게로 바꿈(3·4·5).'
      }
    ]),

    q(2, '쌓기나무', '위·앞·옆에서 본 쌓기나무', '위에서 본 칸마다 앞·옆의 높이를 맞추어 개수를 확정하기', {
      hasFigure: true,
      note: '위: 뒷줄 3칸, 가운데 줄 오른쪽 2칸, 앞줄 오른쪽 1칸. 앞: 높이 1·3·2. 오른쪽 옆: 높이 1·1·3(왼쪽이 앞). 배치가 하나로 정해지고 총 9개.',
      solve: () => String(solveStack({ top: [[1, 1, 1], [0, 1, 1], [0, 0, 1]], front: [1, 3, 2], side: [1, 1, 3] }))
    }, [
      ['a', '10', [
        '위에서 본 칸을 뒷줄·가운데 줄·앞줄로 나누어 높이를 써넣습니다. 오른쪽 옆 모양에서 최고 층은 앞줄 2, 가운데 줄 3, 뒷줄 1이므로 뒷줄 세 칸은 모두 1입니다.',
        '앞줄은 칸이 하나뿐이므로 2입니다.',
        '앞 모양에 맞추면 가운데 줄은 왼쪽 칸 3, 가운데 칸 2입니다.',
        '1 + 1 + 1 + 3 + 2 + 2 = 10개입니다.'
      ], '위에서 본 모양의 좌우를 바꾸고 칸별 높이를 새로 정함(합 10).'],
      ['b', '11', [
        '오른쪽 옆 모양에서 최고 층은 앞줄 3, 가운데 줄 1, 뒷줄 3입니다. 가운데 줄 두 칸은 모두 1입니다.',
        '앞 모양에서 왼쪽 세로줄의 칸은 뒷줄 하나뿐이므로 2이고, 뒷줄의 다른 칸이 3입니다.',
        '오른쪽 세로줄은 1층이므로 앞줄 오른쪽 칸은 1이고, 앞줄의 다른 칸이 3입니다.',
        '2 + 3 + 1 + 1 + 3 + 1 = 11개입니다.'
      ], '위에서 본 모양을 두 칸씩 엇갈린 6칸으로 바꿈.'],
      ['c', '10', [
        '오른쪽 옆 모양에서 최고 층은 앞줄 3, 가운데 줄 1, 뒷줄 2입니다. 가운데 줄 세 칸은 모두 1입니다.',
        '뒷줄은 칸이 하나뿐이므로 2입니다.',
        '앞 모양의 오른쪽 세로줄이 3층이므로 앞줄 오른쪽 칸은 3, 가운데 세로줄이 2층이므로 앞줄 가운데 칸은 2입니다.',
        '2 + 1 + 1 + 1 + 2 + 3 = 10개입니다.'
      ], '위에서 본 모양의 뒷줄을 한 칸으로, 가운데 줄을 세 칸으로 바꿈.']
    ].map(([key, answer, solutionSteps, change]) => ({
      text: '다음 그림은 쌓기나무로 쌓은 것을 위, 앞, 오른쪽에서 본 모양입니다. 쌓기나무는 모두 몇 개인지 구하세요.',
      answer, unit: '개', figure: stackFigure(STACK[key]), solutionSteps,
      solve: () => String(solveStack(STACK[key])),
      change
    }))),

    q(3, '가정하여 풀기', '우기기(경시대회 점수)', '모두 맞혔다고 가정한 점수와의 차를 한 문제당 점수 차로 나누기', {
      hasFigure: false,
      note: '15문제, 기본 50점, 맞히면 +5, 틀리거나 못 풀면 -4, 89점. 맞힌 문제 수를 묻는다.',
      solve: () => quiz(15, 50, 5, 4, 89)
    }, [
      {
        text: '수학 경시대회에서 20문제를 풀었습니다. 기본 점수는 40점이고, 한 문제를 맞히면 6점을 얻고, 틀리거나 풀지 못하면 3점을 잃습니다. 106점을 받았다면 맞힌 문제는 몇 문제일까요?',
        answer: '14', unit: '문제',
        solutionSteps: ['20문제를 모두 맞혔다면 40 + 6 × 20 = 160점입니다.', '실제 점수와의 차는 160 - 106 = 54점입니다.', '한 문제를 틀릴 때마다 6 + 3 = 9점씩 줄어드므로 틀린 문제는 54 ÷ 9 = 6문제입니다.', '맞힌 문제는 20 - 6 = 14문제입니다.'],
        solve: () => quiz(20, 40, 6, 3, 106),
        change: '문제 수 20, 기본 40점, +6/-3, 득점 106으로 바꿈.'
      },
      {
        text: '퀴즈 대회에서 25문제를 풀었습니다. 기본 점수는 30점이고, 한 문제를 맞히면 4점을 얻고, 틀리거나 풀지 못하면 2점을 잃습니다. 94점을 받았다면 맞힌 문제는 몇 문제일까요?',
        answer: '19', unit: '문제',
        solutionSteps: ['25문제를 모두 맞혔다면 30 + 4 × 25 = 130점입니다.', '실제 점수와의 차는 130 - 94 = 36점입니다.', '틀린 문제 하나마다 4 + 2 = 6점 차이가 나므로 틀린 문제는 36 ÷ 6 = 6문제입니다.', '맞힌 문제는 25 - 6 = 19문제입니다.'],
        solve: () => quiz(25, 30, 4, 2, 94),
        change: '문제 수 25, 기본 30점, +4/-2, 득점 94로 바꿈.'
      },
      {
        text: '수학 경시대회에서 18문제를 풀었습니다. 기본 점수는 60점이고, 한 문제를 맞히면 5점을 얻고, 틀리거나 풀지 못하면 3점을 잃습니다. 102점을 받았다면 맞힌 문제는 몇 문제일까요?',
        answer: '12', unit: '문제',
        solutionSteps: ['18문제를 모두 맞혔다면 60 + 5 × 18 = 150점입니다.', '실제 점수와의 차는 150 - 102 = 48점입니다.', '틀린 문제 하나마다 5 + 3 = 8점 차이가 나므로 틀린 문제는 48 ÷ 8 = 6문제입니다.', '맞힌 문제는 18 - 6 = 12문제입니다.'],
        solve: () => quiz(18, 60, 5, 3, 102),
        change: '문제 수 18, 기본 60점, +5/-3, 득점 102로 바꿈.'
      }
    ]),

    q(4, '달력', '달력(요일 날짜의 합)', '같은 요일 날짜가 5번 있는 달을 홀짝 조건에 맞게 찾아 합하기', {
      hasFigure: false,
      note: '토요일 날짜 중 홀수가 3개인 달에서 토요일 날짜 합의 최댓값. 3·10·17·24·31일이 최대이며 합 85.',
      solve: () => String(Math.max(...calendarSums(1, 3))),
      answerNote: '【2026-12-07 기록 정답을 85(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 124는 오답. 31+24+17+10+3 = 85이므로 정답은 85(기록 해설의 날짜는 맞고 덧셈이 틀림).'
    }, [
      {
        text: '어느 달력에서 일요일의 날짜 중 짝수가 3개인 달이 있습니다. 이 달의 일요일 날짜를 모두 더한 합은 얼마일까요?',
        answer: '80',
        solutionSteps: ['같은 요일의 날짜는 7씩 커져 홀수와 짝수가 번갈아 나옵니다. 짝수가 3개이려면 일요일이 5번이고 첫 일요일이 짝수여야 합니다.', '5번이 되려면 첫 일요일은 1, 2, 3일 중 하나이므로 2일입니다.', '2 + 9 + 16 + 23 + 30 = 80입니다.'],
        solve: () => String(only(calendarSums(0, 3), '날짜 합')),
        change: '토요일·홀수를 일요일·짝수로 바꿈(경우가 하나로 정해짐).'
      },
      {
        text: '어느 달력에서 수요일의 날짜 중 홀수가 3개인 달이 있습니다. 이 달의 수요일 날짜를 모두 더한 합이 가장 작은 것은 얼마일까요?',
        answer: '75',
        solutionSteps: ['홀수가 3개이려면 수요일이 5번이고 첫 수요일이 홀수여야 합니다.', '첫 수요일은 1일 또는 3일입니다.', '합이 가장 작은 것은 1일부터일 때이므로 1 + 8 + 15 + 22 + 29 = 75입니다.'],
        solve: () => String(Math.min(...calendarSums(1, 3))),
        change: '요일을 바꾸고 최댓값 대신 최솟값을 묻도록 변경.'
      },
      {
        text: '어느 달력에서 목요일의 날짜 중 홀수가 3개인 달이 있습니다. 이런 달의 목요일 날짜의 합 중에서 가장 큰 것과 가장 작은 것의 차는 얼마일까요?',
        answer: '10',
        solutionSteps: ['홀수가 3개이려면 목요일이 5번이고 첫 목요일이 1일 또는 3일이어야 합니다.', '가장 작은 합은 1 + 8 + 15 + 22 + 29 = 75입니다.', '가장 큰 합은 3 + 10 + 17 + 24 + 31 = 85입니다.', '차는 85 - 75 = 10입니다.'],
        solve: () => { const s = calendarSums(1, 3); return String(Math.max(...s) - Math.min(...s)); },
        change: '가능한 두 달의 합의 차를 묻도록 변경.'
      }
    ]),

    q(5, '순열', '숫자 카드로 만드는 수의 개수', '각 자리에 놓을 수 있는 숫자의 수를 차례로 곱하기', {
      hasFigure: false,
      note: '1·2·3 카드가 4장씩, 4장을 골라 만드는 네 자리 수의 개수. 3×3×3×3=81.',
      solve: () => cardNumbers(['1', '2', '3'], 4, 4)
    }, [
      {
        text: '1, 2, 3, 4 숫자 카드가 3장씩 있을 때, 이 중에서 3장을 골라 만들 수 있는 세 자리 수는 모두 몇 개일까요?',
        answer: '64', unit: '개',
        solutionSteps: ['같은 숫자 카드가 3장씩 있으므로 세 자리 모두 같은 숫자를 써도 됩니다.', '백, 십, 일의 자리에 각각 4가지씩 놓을 수 있습니다.', '4 × 4 × 4 = 64개입니다.'],
        solve: () => cardNumbers(['1', '2', '3', '4'], 3, 3),
        change: '숫자 4종류, 3장씩, 세 자리 수로 변경.'
      },
      {
        text: '0, 1, 2 숫자 카드가 4장씩 있을 때, 이 중에서 4장을 골라 만들 수 있는 네 자리 수는 모두 몇 개일까요?',
        answer: '54', unit: '개',
        solutionSteps: ['천의 자리에는 0을 놓을 수 없으므로 1, 2의 2가지입니다.', '나머지 세 자리에는 각각 0, 1, 2의 3가지를 놓을 수 있습니다.', '2 × 3 × 3 × 3 = 54개입니다.'],
        solve: () => cardNumbers(['0', '1', '2'], 4, 4),
        change: '숫자에 0을 넣어 천의 자리 제한이 생기게 함.'
      },
      {
        text: '1, 2, 3, 4, 5 숫자 카드가 3장씩 있을 때, 이 중에서 3장을 골라 만들 수 있는 세 자리 수는 모두 몇 개일까요?',
        answer: '125', unit: '개',
        solutionSteps: ['카드가 3장씩이므로 각 자리에 같은 숫자를 다시 쓸 수 있습니다.', '세 자리에 각각 5가지씩이므로 5 × 5 × 5 = 125개입니다.'],
        solve: () => cardNumbers(['1', '2', '3', '4', '5'], 3, 3),
        change: '숫자 5종류, 세 자리 수로 변경.'
      }
    ]),

    q(6, '간격과 횟수', '통나무 자르기(쉬는 시간)', '자르는 횟수와 그 사이의 쉬는 횟수를 따로 세기', {
      hasFigure: false,
      note: '통나무 6개를 각각 5도막. 한 번에 5분, 자를 때마다 2분 휴식. 24번 자르고 사이 휴식 23번 → 166분.',
      solve: () => logTime(6, 5, 5, 2),
      answerNote: '【2026-12-07 기록 정답을 166분(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 "150분(마지막에 쉬지 않으면 146분)"은 오답. 24번×5분=120분, 휴식 23번×2분=46분으로 166분(마지막 휴식까지 넣으면 168분). 기록 해설의 26분×6도 156이라 150과 맞지 않음. 원문은 마지막 휴식 포함 여부를 명시하지 않음.'
    }, [
      [4, 6, 4, 3, '137'], [5, 4, 6, 2, '118'], [3, 8, 3, 1, '83']
    ].map(([logs, pieces, cut, rest, answer]) => ({
      text: `통나무 ${logs}개를 각각 ${pieces}도막으로 자르려고 합니다. 통나무를 한 번 자르는 데는 ${cut}분이 걸리고, 한 번 자를 때마다 ${rest}분씩 쉬기로 하였습니다. 처음 자르기 시작해서 마지막 자르기를 마칠 때까지 걸리는 시간은 몇 분일까요?`,
      answer, unit: '분',
      solutionSteps: [
        `통나무 1개를 ${pieces}도막으로 자르려면 ${pieces - 1}번 잘라야 하므로 모두 ${logs} × ${pieces - 1} = ${logs * (pieces - 1)}번 자릅니다.`,
        `쉬는 것은 자르기와 자르기 사이에만 있으므로 ${logs * (pieces - 1) - 1}번입니다.`,
        `${logs * (pieces - 1)} × ${cut} + ${logs * (pieces - 1) - 1} × ${rest} = ${answer}분입니다.`
      ],
      solve: () => logTime(logs, pieces, cut, rest),
      change: `통나무 ${logs}개, ${pieces}도막, 자르기 ${cut}분, 휴식 ${rest}분으로 바꿈. 끝나는 시점을 문장에 밝힘.`
    }))),

    q(7, '복면산', '곱셈·덧셈 조건의 복면산', '곱의 일의 자리가 맞는 쌍을 먼저 찾고 덧셈식으로 확인하기', {
      hasFigure: true,
      note: '세로셈 두 개: A×B=C4(두 자리), BA+AC=161. 해는 A=6, B=9, C=5 하나.',
      solve: () => alpha(4, 161)
    }, [[2, 141, 'A=7, B=6, C=4'], [6, 162, 'A=7, B=8, C=5'], [8, 152, 'A=8, B=6, C=4']].map(([unit, sum, answer], i) => ({
      text: '다음 식을 만족하는 A, B, C의 값을 구하세요.',
      answer,
      answerContract: ALPHA_CONTRACT,
      figure: alphaFigure(unit, sum),
      solutionSteps: [
        [
          'A × B가 일의 자리 2인 두 자리 수가 되는 짝은 2×6, 3×4, 4×8, 6×7, 8×9와 순서를 바꾼 것입니다. C는 곱의 십의 자리입니다.',
          '덧셈식의 일의 자리에서 A + C의 일의 자리는 1이어야 하므로 (A, B, C) = (8, 4, 3), (7, 6, 4)만 남습니다.',
          '48 + 83 = 131은 틀리고 67 + 74 = 141은 맞으므로 A=7, B=6, C=4입니다.'
        ],
        [
          'A × B가 일의 자리 6인 두 자리 수가 되는 짝은 2×8, 4×4, 4×9, 6×6, 7×8과 순서를 바꾼 것입니다. C는 곱의 십의 자리입니다.',
          '덧셈식의 일의 자리에서 A + C의 일의 자리는 2여야 하므로 (A, B, C) = (9, 4, 3), (7, 8, 5)만 남습니다.',
          '49 + 93 = 142는 틀리고 87 + 75 = 162는 맞으므로 A=7, B=8, C=5입니다.'
        ],
        [
          'A × B가 일의 자리 8인 두 자리 수가 되는 짝은 2×9, 3×6, 4×7, 6×8과 순서를 바꾼 것입니다. C는 곱의 십의 자리입니다.',
          '덧셈식의 일의 자리에서 A + C의 일의 자리는 2여야 하므로 (A, B, C) = (8, 6, 4)만 남습니다.',
          '68 + 84 = 152로 맞으므로 A=8, B=6, C=4입니다.'
        ]
      ][i],
      solve: () => alpha(unit, sum),
      change: `곱의 일의 자리를 ${unit}, 덧셈 결과를 ${sum}로 바꿈.`
    }))),

    q(8, '도형 세기', '크고 작은 삼각형의 개수', '꼭대기를 쓰는 삼각형과 쓰지 않는 삼각형으로 나누어 세기', {
      hasFigure: true,
      note: '큰 삼각형 꼭대기에서 밑변으로 선 3개(밑변 4등분), 오른쪽 아래 꼭짓점에서 왼쪽 변 중간 점으로 선 1개. 24개.',
      solve: () => String(countTriangles(fanLines(3, [['R', 0.5]])))
    }, [
      ['a', '35', ['꼭대기에서 내려온 선은 양쪽 변까지 6개이고, 그중 2개를 고르는 방법은 15가지입니다.', '고른 두 선을 밑변으로 닫는 삼각형 15개, 비스듬한 선으로 닫는 삼각형 15개가 있습니다.', '꼭대기를 쓰지 않는 삼각형은 밑변과 비스듬한 선, 내려온 선 하나로 만들어지며 5개입니다.', '15 + 15 + 5 = 35개입니다.'], '내려온 선을 4개로 늘림.'],
      ['b', '27', ['꼭대기에서 내려온 선은 양쪽 변까지 4개이고, 그중 2개를 고르는 방법은 6가지입니다.', '두 선을 닫을 수 있는 가로 방향 선은 밑변과 비스듬한 선 2개로 3개이므로 6 × 3 = 18개입니다.', '꼭대기를 쓰지 않는 삼각형은 오른쪽 아래에서 만나는 선 3개 중 2개(3가지)와 오른쪽 변이 아닌 내려온 선 하나(3가지)로 3 × 3 = 9개입니다.', '18 + 9 = 27개입니다.'], '내려온 선 2개, 오른쪽 아래에서 그은 비스듬한 선 2개로 바꿈.'],
      ['c', '48', ['꼭대기에서 내려온 선은 양쪽 변까지 7개이고, 그중 2개를 고르는 방법은 21가지입니다.', '고른 두 선을 밑변으로 닫는 삼각형 21개, 비스듬한 선으로 닫는 삼각형 21개가 있습니다.', '꼭대기를 쓰지 않는 삼각형은 밑변과 비스듬한 선, 내려온 선 하나로 만들어지며 6개입니다.', '21 + 21 + 6 = 48개입니다.'], '내려온 선 5개로 늘리고 비스듬한 선을 왼쪽 아래 꼭짓점에서 긋도록 방향을 바꿈.']
    ].map(([key, answer, solutionSteps, change]) => ({
      text: '아래 도형에서 찾을 수 있는 크고 작은 삼각형의 개수를 구하세요.',
      answer, unit: '개', figure: fanFigure(FAN[key]), solutionSteps,
      solve: () => String(countTriangles(FAN[key])),
      change
    }))),

    q(9, '길이 만들기', '눈금 없는 자로 잴 수 있는 길이', '자를 하나 또는 여러 개 이어 만드는 길이를 작은 것부터 빠짐없이 확인하기', {
      hasFigure: true,
      note: '떨어져 있는 자 4개: 1cm, 1cm, 3cm, 4cm. 1~9cm 모두 가능.',
      solve: () => rodAnswer([1, 1, 3, 4])
    }, [
      ['a', '1, 2, 3, 4, 5, 6, 7, 8, 9, 10', ['1, 2, 5cm는 자 한 개로 잴 수 있고, 3 = 1 + 2, 4 = 2 + 2입니다.', '5 + 1 = 6, 5 + 2 = 7, 5 + 2 + 1 = 8, 5 + 2 + 2 = 9, 5 + 2 + 2 + 1 = 10입니다.', '위에서 1cm부터 10cm까지 모두 만들었고, 네 자를 모두 이어도 10cm이므로 더 긴 길이는 없습니다.']],
      ['b', '1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11', ['1, 3, 6cm는 자 한 개로 잴 수 있고, 2 = 1 + 1, 4 = 3 + 1, 5 = 3 + 1 + 1입니다.', '6 + 1 = 7, 6 + 1 + 1 = 8, 6 + 3 = 9, 6 + 3 + 1 = 10, 6 + 3 + 1 + 1 = 11입니다.', '위에서 1cm부터 11cm까지 모두 만들었고, 네 자를 모두 이어도 11cm이므로 더 긴 길이는 없습니다.']],
      ['c', '1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12', ['1, 2, 4, 5cm는 자 한 개로 잴 수 있고, 3 = 1 + 2, 6 = 5 + 1, 7 = 5 + 2입니다.', '8 = 5 + 2 + 1, 9 = 5 + 4, 10 = 5 + 4 + 1, 11 = 5 + 4 + 2, 12 = 5 + 4 + 2 + 1입니다.', '위에서 1cm부터 12cm까지 모두 만들었고, 네 자를 모두 이어도 12cm이므로 더 긴 길이는 없습니다.']]
    ].map(([key, answer, solutionSteps]) => ({
      text: '다음 눈금 없는 자로 잴 수 있는 길이를 모두 구하세요.',
      answer, unit: 'cm', answerContract: rodContract(ROD[key]),
      figure: rodFigure(ROD[key]), solutionSteps,
      solve: () => rodAnswer(ROD[key]),
      change: `자의 길이를 ${ROD[key].join('·')}cm로 바꿈.`
    }))),

    q(10, '수 배열 규칙', '규칙 찾아 빈칸 채우기', '상자 안과 상자 사이의 수가 늘어나는 간격, 마지막 칸의 계산 규칙 찾기', {
      hasFigure: true,
      note: '2×2 상자 4개: [4,6/7,70], [8,10/11,198], [12,㉮/㉯,㉰], [㉱,㉲/㉳,㉴]. (왼위+오른위)×왼아래=오른아래. ㉮~㉴=14,15,390,16,18,19,646, 합 1118.',
      solve: () => {
        /* 원문은 상자 안에서 +2, +1 뒤 다음 상자로 +1 이므로 상자마다 4씩 커진다. */
        const box = n => { const a = 4 + 4 * n; return [a, a + 2, a + 3, (2 * a + 2) * (a + 3)]; };
        if (box(0).join() !== '4,6,7,70' || box(1).join() !== '8,10,11,198' || box(2)[0] !== 12) throw new Error('원문 상자 불일치');
        return String(box(2).slice(1).concat(box(3)).reduce((a, b) => a + b, 0));
      },
      answerNote: '【2026-12-07 기록 정답을 1118(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 1110은 오답. 14+15+390+16+18+19+646 = 1118.'
    }, [
      ['a', '1813', ['앞의 두 상자에서 (왼쪽 위 + 오른쪽 위) × 왼쪽 아래 = 오른쪽 아래입니다.', '수는 왼위, 오른위, 왼아래 순서로 읽으면 3, 5, 7, 9, 11, 13처럼 2씩 커집니다.', '가=17, 나=19, 다=(15+17)×19=608이고, 라=21, 마=23, 바=25, 사=(21+23)×25=1100입니다.', '17 + 19 + 608 + 21 + 23 + 25 + 1100 = 1813입니다.']],
      ['b', '524', ['앞의 두 상자에서 (왼쪽 위 + 오른쪽 위) × 왼쪽 아래 = 오른쪽 아래입니다.', '수는 2, 3, 4, 5, 6, 7처럼 1씩 커집니다.', '가=9, 나=10, 다=(8+9)×10=170이고, 라=11, 마=12, 바=13, 사=(11+12)×13=299입니다.', '9 + 10 + 170 + 11 + 12 + 13 + 299 = 524입니다.']],
      ['c', '3171', ['앞의 두 상자에서 (왼쪽 위 + 오른쪽 위) × 왼쪽 아래 = 오른쪽 아래입니다.', '수는 1, 4, 7, 10, 13, 16처럼 3씩 커집니다.', '가=22, 나=25, 다=(19+22)×25=1025이고, 라=28, 마=31, 바=34, 사=(28+31)×34=2006입니다.', '22 + 25 + 1025 + 28 + 31 + 34 + 2006 = 3171입니다.']]
    ].map(([key, answer, solutionSteps]) => ({
      text: '일정한 규칙에 따라 아래 빈칸을 채웠습니다. 가부터 사까지의 합을 구하세요.',
      answer,
      figure: tableFigure(TABLE[key].shown, TABLE[key].third), solutionSteps,
      solve: () => tableSum(TABLE[key].shown, TABLE[key].third),
      change: `수가 커지는 시작값과 간격을 바꿈(${TABLE[key].shown[0].slice(0, 3).join(', ')}부터).`
    }))),

    q(11, '등차수열의 합', '점점 길어지는 리본 자르기', '길이를 차례로 더하며 전체 길이를 넘지 않는 마지막 도막 찾기', {
      hasFigure: false,
      note: '2m 15cm에서 10, 13, 16, … cm를 차례로 자른다. 9개까지 198cm, 10번째 37cm는 불가 → 가장 긴 34cm.',
      solve: () => ribbon(215, 10, 3)
    }, [
      {
        text: '길이가 3m 20cm인 리본끈에서 12cm, 16cm, 20cm, …와 같이 12cm부터 4cm씩 길어지는 리본끈을 계속 자르려고 합니다. 자른 리본끈 중에서 가장 긴 것은 몇 cm일까요?',
        answer: '48', unit: 'cm',
        solutionSteps: ['3m 20cm = 320cm입니다.', '12 + 16 + … + 48은 10개이고 합은 (12 + 48) × 10 ÷ 2 = 300cm입니다.', '남은 20cm로는 다음 길이 52cm를 자를 수 없으므로 가장 긴 것은 48cm입니다.'],
        solve: () => ribbon(320, 12, 4),
        change: '전체 320cm, 12cm부터 4cm씩으로 바꿈.'
      },
      {
        text: '길이가 2m 40cm인 리본끈에서 8cm, 13cm, 18cm, …와 같이 8cm부터 5cm씩 길어지는 리본끈을 계속 자르려고 합니다. 자른 리본끈 중에서 가장 긴 것은 몇 cm일까요?',
        answer: '43', unit: 'cm',
        solutionSteps: ['2m 40cm = 240cm입니다.', '8 + 13 + … + 43은 8개이고 합은 (8 + 43) × 8 ÷ 2 = 204cm입니다.', '남은 36cm로는 다음 길이 48cm를 자를 수 없으므로 가장 긴 것은 43cm입니다.'],
        solve: () => ribbon(240, 8, 5),
        change: '전체 240cm, 8cm부터 5cm씩으로 바꿈.'
      },
      {
        text: '길이가 1m 90cm인 리본끈에서 7cm, 9cm, 11cm, …와 같이 7cm부터 2cm씩 길어지는 리본끈을 계속 자르려고 합니다. 자른 리본끈 중에서 가장 긴 것은 몇 cm일까요?',
        answer: '27', unit: 'cm',
        solutionSteps: ['1m 90cm = 190cm입니다.', '7 + 9 + … + 27은 11개이고 합은 (7 + 27) × 11 ÷ 2 = 187cm입니다.', '남은 3cm로는 다음 길이 29cm를 자를 수 없으므로 가장 긴 것은 27cm입니다.'],
        solve: () => ribbon(190, 7, 2),
        change: '전체 190cm, 7cm부터 2cm씩으로 바꿈.'
      }
    ]),

    q(12, '나눗셈 관계', '나눗셈의 몫 연결', '두 나눗셈 관계를 곱셈으로 바꾸어 연결하기', {
      hasFigure: false,
      note: '가÷나의 몫 12, 나÷다의 몫 3 → 가÷다의 몫. 36.',
      solve: () => chainQuotient((a, b, c) => a / b === 12 && b / c === 3, (a, b, c) => a / c),
      answerNote: '원문에 "나누어떨어진다"는 조건이 없다. 나머지를 허용하면 몫이 하나로 정해지지 않으므로 나누어떨어지는 경우로 본 36(기록과 같음). 유사문제에는 조건을 넣음.'
    }, [
      {
        text: '가, 나, 다 세 수가 있습니다. 가를 나로 나누면 몫이 15이고, 나를 다로 나누면 몫이 4이며, 두 나눗셈은 모두 나누어떨어집니다. 가를 다로 나누면 몫은 얼마일까요?',
        answer: '60',
        solutionSteps: ['가 = 나 × 15, 나 = 다 × 4입니다.', '가 = 다 × 4 × 15 = 다 × 60이므로 몫은 60입니다.'],
        solve: () => chainQuotient((a, b, c) => a === b * 15 && b === c * 4, (a, b, c) => a / c),
        change: '몫을 15와 4로 바꾸고 나누어떨어짐을 밝힘.'
      },
      {
        text: '가, 나, 다 세 수가 있습니다. 가를 다로 나누면 몫이 72이고, 가를 나로 나누면 몫이 8이며, 두 나눗셈은 모두 나누어떨어집니다. 나를 다로 나누면 몫은 얼마일까요?',
        answer: '9',
        solutionSteps: ['가 = 다 × 72이고 가 = 나 × 8입니다.', '나 × 8 = 다 × 72이므로 나 = 다 × 9입니다.', '나를 다로 나눈 몫은 9입니다.'],
        solve: () => chainQuotient((a, b, c) => a === c * 72 && a === b * 8, (a, b, c) => b / c),
        change: '전체 몫을 주고 중간 몫을 거꾸로 묻도록 변경.'
      },
      {
        text: '가, 나, 다 세 수가 있습니다. 가를 나로 나누면 몫이 14이고, 나를 다로 나누면 몫이 6이며, 두 나눗셈은 모두 나누어떨어집니다. 가를 다로 나누면 몫은 얼마일까요?',
        answer: '84',
        solutionSteps: ['가 = 나 × 14, 나 = 다 × 6입니다.', '가 = 다 × 6 × 14 = 다 × 84이므로 몫은 84입니다.'],
        solve: () => chainQuotient((a, b, c) => a === b * 14 && b === c * 6, (a, b, c) => a / c),
        change: '몫을 14와 6으로 바꿈.'
      }
    ]),

    q(13, '시계', '시침과 분침이 겹치는 횟수', '12시간에 11번 겹치는 규칙을 쓰고 구간의 앞뒤를 직접 확인하기', {
      hasFigure: false,
      note: '오전 2시부터 같은 날 오후 10시까지(20시간) 겹치는 횟수. 19번.',
      solve: () => overlaps(2, 22),
      answerNote: '【2026-12-07 기록 정답을 19번(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 11번은 오답. 20시간 구간이라 12시간의 11번보다 많다. 겹치는 시각 12k/11시(k=2~20)로 19번.'
    }, [
      [4, 20, '오전 4시', '오후 8시', '15', ['겹치는 것은 12시간에 11번이고, 약 1시간 5분마다 한 번입니다.', '오전 4시부터 낮 12시 전까지: 4시대부터 10시대까지 7번(11시대에는 겹치지 않고, 그다음은 낮 12시입니다)입니다.', '낮 12시부터 오후 8시까지: 12시, 1시대, …, 7시대의 8번입니다.', '7 + 8 = 15번입니다.']],
      [1, 23, '오전 1시', '오후 11시', '21', ['약 1시간 5분마다 한 번 겹치고, 11시대에는 겹치지 않습니다.', '오전 1시부터 낮 12시 전까지: 1시대부터 10시대까지 10번입니다.', '낮 12시부터 오후 11시까지: 12시, 1시대, …, 10시대의 11번입니다.', '10 + 11 = 21번입니다.']],
      [3, 18, '오전 3시', '오후 6시', '14', ['약 1시간 5분마다 한 번 겹치고, 11시대에는 겹치지 않습니다.', '오전 3시부터 낮 12시 전까지: 3시대부터 10시대까지 8번입니다.', '낮 12시부터 오후 6시까지: 12시, 1시대, …, 5시대의 6번입니다. 6시대에 겹치는 때는 6시가 지난 뒤라 넣지 않습니다.', '8 + 6 = 14번입니다.']]
    ].map(([from, to, a, b, answer, solutionSteps]) => ({
      text: `${a}부터 같은 날 ${b}까지 시침과 분침이 겹치는 횟수를 구하세요.`,
      answer, unit: '번', solutionSteps,
      solve: () => overlaps(from, to),
      change: `구간을 ${a}~${b}로 바꿈.`
    }))),

    q(14, '일의 자리 규칙', '곱의 일의 자리', '곱하는 수의 개수를 세고 일의 자리 4개 주기를 적용하기', {
      hasFigure: false,
      note: '7×17×27×…×2037의 일의 자리. 항 204개 → 7을 204번 곱한 일의 자리 1.',
      solve: () => lastDigit(7, 2037)
    }, [
      {
        text: '3×13×23×33×…×2003×2013×2023을 계산할 때, 일의 자리 수는 얼마입니까?',
        answer: '7',
        solutionSteps: ['곱하는 수는 3부터 2023까지 10씩 커지므로 (2023 - 3) ÷ 10 + 1 = 203개입니다.', '3을 곱할 때 일의 자리는 3, 9, 7, 1이 4개씩 반복됩니다.', '203 ÷ 4 = 50 … 3이므로 세 번째인 7입니다.'],
        solve: () => lastDigit(3, 2023),
        change: '일의 자리 3, 항 203개로 바꿈.'
      },
      {
        text: '8×18×28×38×…×1998×2008×2018을 계산할 때, 일의 자리 수는 얼마입니까?',
        answer: '4',
        solutionSteps: ['곱하는 수는 (2018 - 8) ÷ 10 + 1 = 202개입니다.', '8을 곱할 때 일의 자리는 8, 4, 2, 6이 반복됩니다.', '202 ÷ 4 = 50 … 2이므로 두 번째인 4입니다.'],
        solve: () => lastDigit(8, 2018),
        change: '일의 자리 8, 항 202개로 바꿈.'
      },
      {
        text: '2×12×22×32×…×2012×2022×2032를 계산할 때, 일의 자리 수는 얼마입니까?',
        answer: '6',
        solutionSteps: ['곱하는 수는 (2032 - 2) ÷ 10 + 1 = 204개입니다.', '2를 곱할 때 일의 자리는 2, 4, 8, 6이 반복됩니다.', '204는 4로 나누어떨어지므로 네 번째인 6입니다.'],
        solve: () => lastDigit(2, 2032),
        change: '일의 자리 2, 항 204개로 바꿈.'
      }
    ]),

    q(15, '조합', '과녁 점수의 경우의 수', '가장 높은 점수를 맞힌 화살 수를 기준으로 빠짐없이 나누기', {
      hasFigure: true,
      note: '사각 판 안의 동심원 3개(10, 8, 6점)와 바깥 0점. 화살 5번, 합계 40점 이상, 순서 무시. 13가지.',
      solve: () => targetWays([10, 8, 6, 0], 5, 40)
    }, [
      ['a', 35, '13', ['9점을 맞힌 화살 수로 나눕니다. 5번이면 1가지, 4번이면 남은 1발이 7, 5, 0인 3가지입니다.', '3번이면 남은 2발이 8점 이상: (7,7), (7,5), (5,5)의 3가지입니다.', '2번이면 남은 3발이 17점 이상: (7,7,7), (7,7,5), (7,5,5)의 3가지입니다.', '1번이면 (7,7,7,7), (7,7,7,5)의 2가지, 0번이면 (7,7,7,7,7)의 1가지입니다.', '1 + 3 + 3 + 3 + 2 + 1 = 13가지입니다.']],
      ['b', 35, '14', ['10점을 맞힌 화살 수로 나눕니다. 5번이면 1가지, 4번이면 남은 1발이 7, 4, 0인 3가지입니다.', '3번이면 남은 2발이 5점 이상: (7,7), (7,4), (7,0), (4,4)의 4가지입니다.', '2번이면 남은 3발이 15점 이상: (7,7,7), (7,7,4), (7,4,4)의 3가지입니다.', '1번이면 (7,7,7,7), (7,7,7,4)의 2가지, 0번이면 (7,7,7,7,7)의 1가지입니다.', '1 + 3 + 4 + 3 + 2 + 1 = 14가지입니다.']],
      ['c', 40, '11', ['10점을 맞힌 화살 수로 나눕니다. 5번이면 1가지, 4번이면 남은 1발이 8, 5, 0인 3가지입니다.', '3번이면 남은 2발이 10점 이상: (8,8), (8,5), (5,5)의 3가지입니다.', '2번이면 남은 3발이 20점 이상: (8,8,8), (8,8,5)의 2가지입니다.', '1번이면 (8,8,8,8)의 1가지, 0번이면 (8,8,8,8,8)의 1가지입니다.', '1 + 3 + 3 + 2 + 1 + 1 = 11가지입니다.']]
    ].map(([key, atLeast, answer, solutionSteps]) => ({
      text: `아래와 같은 과녁에 화살을 5번 쏘아 점수의 합계가 ${atLeast}점 이상이 되는 경우는 모두 몇 가지인지 구하세요. (단, 화살을 쏜 순서는 생각하지 않습니다.)`,
      answer, unit: '가지', figure: targetFigure(TARGET[key]), solutionSteps,
      solve: () => targetWays(TARGET[key], 5, atLeast),
      change: `과녁 점수를 ${TARGET[key].join('·')}로, 기준을 ${atLeast}점으로 바꿈.`
    }))),

    q(16, '숫자 나열', '이어 쓴 수의 n번째 숫자', '한 자리·두 자리·세 자리 구간의 숫자 수를 나누어 위치 찾기', {
      hasFigure: true,
      note: '1~999를 이어 쓴 상자. 오른쪽에서 201번째(933의 9)와 왼쪽에서 400번째(170의 1)의 차 8.',
      solve: () => digitDiff(999, 201, 400),
      answerNote: '【2026-12-07 기록 정답을 8(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 1은 오답. 왼쪽 400번째는 1, 오른쪽 201번째는 9이므로 차는 8(1은 한쪽 숫자만 적은 것으로 보임).'
    }, [
      [999, 300, 500, '9', ['1~9는 9개, 10~99는 180개로 모두 189개입니다.', '왼쪽 500번째: 500 - 189 = 311 = 3 × 103 + 2이므로 100부터 103개 수(202까지)를 지나 203의 둘째 숫자 0입니다.', '오른쪽 300번째: 300 = 3 × 100이므로 999부터 거꾸로 100번째 수 900의 첫째 숫자 9입니다.', '차는 9 - 0 = 9입니다.']],
      [800, 152, 349, '4', ['1~99까지의 숫자는 모두 189개입니다.', '왼쪽 349번째: 349 - 189 = 160 = 3 × 53 + 1이므로 100~152를 지나 153의 첫째 숫자 1입니다.', '오른쪽 152번째: 152 = 3 × 50 + 2이므로 800부터 거꾸로 50개 수를 지난 750에서, 뒤에서 둘째 숫자 5입니다.', '차는 5 - 1 = 4입니다.']],
      [600, 100, 445, '6', ['1~99까지의 숫자는 모두 189개입니다.', '왼쪽 445번째: 445 - 189 = 256 = 3 × 85 + 1이므로 100~184를 지나 185의 첫째 숫자 1입니다.', '오른쪽 100번째: 100 = 3 × 33 + 1이므로 600부터 거꾸로 33개 수를 지난 567에서, 맨 뒤 숫자 7입니다.', '차는 7 - 1 = 6입니다.']]
    ].map(([last, right, left, answer, solutionSteps]) => ({
      text: `1부터 ${last}까지의 자연수를 아래와 같이 차례로 적을 때, 오른쪽에서 ${right}번째의 숫자와 왼쪽에서 ${left}번째의 숫자의 차를 구하세요.`,
      answer, figure: runFigure(last), solutionSteps,
      solve: () => digitDiff(last, right, left),
      change: `마지막 수 ${last}, 오른쪽 ${right}번째·왼쪽 ${left}번째로 바꿈.`
    }))),

    q(17, '수 배열표', '수 배열표의 순서쌍', '제곱수가 놓이는 줄을 기준으로 꺾이는 위치를 거슬러 찾기', {
      hasFigure: true,
      note: '5×5까지 보이고 오른쪽·아래로 이어지는 표. 첫째 줄 1,4,9,16,25. (줄, 칸) 순서: 2=(2,1), 7=(3,3), 23=(3,5). 78=(4,9).',
      solve: () => tablePair(78, false),
      answerNote: '【2026-12-07 기록 정답을 (4, 9)(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 (4, 2)는 오답. 81이 (1,9)이고 80·79·78이 아래로 놓이므로 78=(4,9).'
    }, [
      [90, false, '(10, 9)', ['첫째 줄의 n번째 칸에는 n × n이 있고, 거기서 아래로 1씩 작아지다가 n번째 줄에서 왼쪽으로 꺾입니다.', '81 = 9 × 9 다음 수 82는 10번째 줄 첫째 칸에서 시작합니다.', '82부터 오른쪽으로 가면 10번째 줄 9번째 칸이 90입니다.', '따라서 (10, 9)입니다.'], '2는 (2, 1), 7은 (3, 3), 23은 (3, 5)로', '같은 배열에서 찾는 수를 90으로 바꿔 꺾이기 전의 가로 줄에 놓이게 함.'],
      [140, false, '(5, 12)', ['첫째 줄 12번째 칸은 12 × 12 = 144입니다.', '12번째 칸에서 아래로 내려가며 144, 143, 142, 141, 140으로 1씩 작아집니다.', '140은 5번째 줄이므로 (5, 12)입니다.'], '2는 (2, 1), 7은 (3, 3), 23은 (3, 5)로', '찾는 수를 140으로 바꿈.'],
      [110, true, '(10, 11)', ['이 표는 첫째 칸 세로줄의 n번째 줄에 n × n이 있습니다.', '101은 11번째 칸의 첫째 줄에서 시작해 아래로 1씩 커집니다.', '101부터 아래로 10번째가 110이므로 10번째 줄 11번째 칸, (10, 11)입니다.'], '2는 (1, 2), 7은 (3, 3), 23은 (5, 3)으로', '표의 가로·세로 방향을 뒤집고 찾는 수를 110으로 바꿈.']
    ].map(([target, flipped, answer, solutionSteps, examples, change]) => ({
      text: `아래 수 배열표에서 ${examples} 나타낼 때, ${target}이 나타내는 순서쌍을 구하세요.`,
      answer, answerContract: { kind: 'ordered-pair', unit: null },
      figure: squareFigure(flipped), solutionSteps,
      solve: () => tablePair(target, flipped),
      change
    }))),

    q(18, '주기', '손가락으로 세기', '왕복하며 세는 한 주기의 길이를 구해 나머지로 손가락 찾기', {
      hasFigure: true,
      note: '두 손 그림(왼손 왼쪽·오른손 오른쪽, 엄지가 안쪽, 손가락 번호 ①~⑤)에 1~36 표기. 오른손 ①→⑤→①(1~9), 왼손 ①→⑤→①(10~18), 주기 18. 300은 나머지 12 → 왼손 3번째.',
      solve: () => fingerAnswer(HAND_CYCLE.original, n => walkEachHand(R, n), 300),
      answerNote: '【2026-12-07 기록 정답을 왼손 3번 손가락(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 "특정 손가락"은 답이 아니며 해설의 주기 8도 틀림. 주기는 18이고 정답은 왼손 3번째 손가락(가운뎃손가락).'
    }, [
      [HAND_CYCLE.original, n => walkEachHand(R, n), 500, '왼손 5번째 손가락', ['1부터 9까지는 오른손, 10부터 18까지는 왼손에서 세고 19부터 다시 반복되므로 주기는 18입니다.', '500 ÷ 18 = 27 … 14입니다.', '14는 왼손의 5번째 손가락이므로 500도 왼손 5번째 손가락입니다.'], '같은 배열에서 수를 500으로 바꿈.'],
      [HAND_CYCLE.mirrored, n => walkEachHand(E, n), 250, '오른손 3번째 손가락', ['1부터 9까지는 왼손, 10부터 18까지는 오른손에서 세고 반복되므로 주기는 18입니다.', '250 ÷ 18 = 13 … 16입니다.', '16은 오른손의 3번째 손가락이므로 250도 오른손 3번째 손가락입니다.'], '왼손부터 세도록 배치를 바꾸고 수를 250으로 바꿈.'],
      [HAND_CYCLE.sweep, walkSweep, 400, '오른손 2번째 손가락', ['1부터 10까지 한 방향으로 간 뒤 되돌아와 18까지 세고, 19부터 같은 순서가 반복되므로 주기는 18입니다.', '400 ÷ 18 = 22 … 4입니다.', '4는 오른손의 2번째 손가락이므로 400도 오른손 2번째 손가락입니다.'], '열 손가락을 한쪽 끝에서 다른 쪽 끝까지 왕복하며 세는 배치로 바꾸고 수를 400으로 바꿈.']
    ].map(([cycle, walk, target, answer, solutionSteps, change]) => ({
      text: `다음 그림과 같이 손가락으로 수를 세고 있습니다. ${target}은 어느 손 몇 번째 손가락으로 세는지 구하시오.`,
      answer, answerContract: { kind: 'text' },
      figure: handsFigure(cycle), solutionSteps,
      solve: () => fingerAnswer(cycle, walk, target),
      change
    }))),

    q(19, '디지털 숫자', '180° 돌려도 같은 디지털 수', '돌렸을 때 바뀌는 숫자를 정하고 앞 두 자리에서 뒤 두 자리를 결정하기', {
      hasFigure: false,
      note: '1월~12월의 월일을 네 자리 디지털 수(0101, 1001)로 표시, 180° 돌려 같은 수의 개수. 0110, 0220, 1001, 1111, 1221의 5개.',
      solve: () => sameDates(),
      answerNote: '기록 정답 5개는 맞음. 다만 기록 해설의 "0·1·8·6·9만 가능"은 틀림(디지털 숫자 2·5도 돌려서 같고, 0220·1221이 포함되어야 5개).'
    }, [
      {
        text: '0시 0분부터 23시 59분까지의 시각을 네 자리 디지털 수로 만들었습니다. 이 수를 180°만큼 돌렸을 때 원래의 수와 똑같은 수가 되는 수의 개수를 구하시오. (단, 0시 5분은 0005, 13시 20분은 1320으로 나타냅니다.)',
        answer: '11', unit: '개',
        solutionSteps: ['디지털 숫자를 180° 돌리면 0, 1, 2, 5, 8은 그대로이고 6과 9는 서로 바뀝니다.', '뒤 두 자리는 앞 두 자리를 돌려 순서를 바꾼 것이므로, 분의 십의 자리가 5 이하가 되는 시를 고릅니다.', '가능한 시는 00, 01, 02, 05, 10, 11, 12, 15, 20, 21, 22입니다.', '모두 11개입니다.'],
        solve: () => sameWhenTurned(range(0, 23), range(0, 59)),
        change: '월·일을 24시간 시각으로 바꿈.'
      },
      {
        text: '1시 0분부터 12시 59분까지의 시각을 네 자리 디지털 수로 만들었습니다. 이 수를 180°만큼 돌렸을 때 원래의 수와 똑같은 수가 되는 수의 개수를 구하시오. (단, 1시 5분은 0105, 12시 20분은 1220으로 나타냅니다.)',
        answer: '6', unit: '개',
        solutionSteps: ['180° 돌리면 0, 1, 2, 5, 8은 그대로이고 6과 9는 서로 바뀝니다.', '시가 01~09일 때: 0110, 0220, 0550의 3개입니다.', '시가 10~12일 때: 1001, 1111, 1221의 3개입니다.', '모두 6개입니다.'],
        solve: () => sameWhenTurned(range(1, 12), range(0, 59)),
        change: '12시간 표시 시각으로 바꿈.'
      },
      {
        text: '타이머에 0분 0초부터 59분 59초까지를 네 자리 디지털 수로 나타냅니다. 이 수를 180°만큼 돌렸을 때 원래의 수와 똑같은 수가 되는 수의 개수를 구하시오. (단, 3분 7초는 0307로 나타냅니다.)',
        answer: '16', unit: '개',
        solutionSteps: ['180° 돌리면 0, 1, 2, 5, 8은 그대로이고 6과 9는 서로 바뀝니다.', '분의 십의 자리 숫자는 돌려서 초의 일의 자리가 되므로 0, 1, 2, 5의 4가지입니다.', '분의 일의 자리 숫자를 돌린 수가 초의 십의 자리(5 이하)여야 하므로 0, 1, 2, 5의 4가지입니다.', '4 × 4 = 16개입니다.'],
        solve: () => sameWhenTurned(range(0, 59), range(0, 59)),
        change: '분·초 타이머로 바꿈.'
      }
    ]),

    q(20, '표와 총합', '빌려준 책 수 구하기', '빌려준 책의 합과 빌린 책의 합이 같음을 이용하고 가능한 값을 확인하기', {
      hasFigure: true,
      note: '표(빌려준/빌린): 5/2, 5/3, 2/3, 1/2, 다섯째 ?/?. 다섯째는 네 친구에게서 같은 수만큼 빌림. 한 친구가 1권만 빌려줬으므로 1권씩, 빌린 4권, 빌려준 1권.',
      solve: () => lendAnswer({ lent: [5, 5, 2, 1], borrowed: [2, 3, 3, 2] }),
      answerNote: '【2026-12-07 기록 정답을 1권(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 3권은 불가능. 빌려준 합 13+x = 빌린 합 10+4k 이므로 x=3이면 k가 자연수가 아니다. 넷째 친구가 1권만 빌려줬으므로 k=1, 정답 1권.'
    }, [
      ['a', '2', ['E가 친구마다 □권씩 빌렸다면 빌린 책은 □ × 4권입니다.', 'D는 모두 2권만 빌려주었으므로 □는 1 또는 2입니다.', '빌려준 책의 합과 빌린 책의 합은 같습니다. 15 + (E가 빌려준 수) = 9 + □ × 4입니다.', '□ = 1이면 E가 빌려준 수가 0보다 작아지므로 □ = 2이고, E가 빌려준 책은 17 - 15 = 2권입니다.']],
      ['b', '3', ['E가 친구마다 □권씩 빌렸다면 빌린 책은 □ × 4권입니다.', 'C는 모두 3권만 빌려주었으므로 □는 3 이하입니다.', '21 + (E가 빌려준 수) = 12 + □ × 4이고, E가 빌려준 수가 0 이상이려면 □ = 3입니다.', 'E가 빌려준 책은 24 - 21 = 3권입니다.']],
      ['c', '1', ['E가 친구마다 □권씩 빌렸다면 빌린 책은 □ × 4권입니다.', 'D는 모두 2권만 빌려주었으므로 □는 2 이하입니다.', '21 + (E가 빌려준 수) = 14 + □ × 4이고, E가 빌려준 수가 0 이상이려면 □ = 2입니다.', 'E가 빌려준 책은 22 - 21 = 1권입니다.']]
    ].map(([key, answer, solutionSteps]) => ({
      text: 'A, B, C, D, E 5명은 책을 서로 빌려 가면서 읽었습니다. 5명이 서로 빌려준 책과 빌린 책의 수는 표와 같습니다. E가 나머지 4명의 친구로부터 모두 같은 수만큼 책을 빌렸다면, E가 빌려준 책은 몇 권입니까?',
      answer, unit: '권', figure: lendFigure(PEOPLE, LEND[key]), solutionSteps,
      solve: () => lendAnswer(LEND[key]),
      change: `표의 수를 바꿈(빌려준 ${LEND[key].lent.join('·')}, 빌린 ${LEND[key].borrowed.join('·')}).`
    }))),

    q(21, '반복 주기', '반복되는 수의 합', '한 묶음의 합과 묶음 수, 남는 수를 나누어 더하기', {
      hasFigure: true,
      note: '3,5,2,1,9,7이 반복(3묶음 제시). 200번째까지의 합 = 33×27+3+5 = 899.',
      solve: () => repeatSum([3, 5, 2, 1, 9, 7], 200)
    }, [
      ['a', 200, '825', ['4, 1, 6, 2, 8, 5, 3의 7개가 반복되고 한 묶음의 합은 29입니다.', '200 ÷ 7 = 28 … 4이므로 28묶음과 4개입니다.', '29 × 28 + (4 + 1 + 6 + 2) = 812 + 13 = 825입니다.']],
      ['b', 123, '538', ['2, 7, 1, 8, 4의 5개가 반복되고 한 묶음의 합은 22입니다.', '123 ÷ 5 = 24 … 3이므로 24묶음과 3개입니다.', '22 × 24 + (2 + 7 + 1) = 528 + 10 = 538입니다.']],
      ['c', 250, '1042', ['5, 3, 8, 1, 6, 2의 6개가 반복되고 한 묶음의 합은 25입니다.', '250 ÷ 6 = 41 … 4이므로 41묶음과 4개입니다.', '25 × 41 + (5 + 3 + 8 + 1) = 1025 + 17 = 1042입니다.']]
    ].map(([key, count, answer, solutionSteps]) => ({
      text: `다음과 같이 수를 규칙적으로 늘어놓았습니다. 첫 번째부터 ${count}번째까지의 숫자를 모두 더하면 얼마입니까?`,
      answer, figure: cycleFigure(CYCLE[key]), solutionSteps,
      solve: () => repeatSum(CYCLE[key], count),
      change: `반복 묶음을 ${CYCLE[key].join('·')}로, 항 수를 ${count}로 바꿈.`
    }))),

    q(22, '경기 수', '토너먼트와 리그전의 경기 수', '탈락한 사람 수로 토너먼트를 세고 남은 사람의 짝을 더하기', {
      hasFigure: false,
      note: '32명 토너먼트를 4명 남을 때까지(28경기) + 4명 리그(6경기) = 34.',
      solve: () => armWrestling(32, 4)
    }, [
      [64, 8, '84', ['토너먼트는 한 경기에 1명이 탈락하므로 8명이 남을 때까지 64 - 8 = 56번입니다.', '8명의 리그전은 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28번입니다.', '56 + 28 = 84번입니다.']],
      [48, 6, '57', ['6명이 남을 때까지 48 - 6 = 42번 경기합니다.', '6명의 리그전은 5 + 4 + 3 + 2 + 1 = 15번입니다.', '42 + 15 = 57번입니다.']],
      [40, 5, '45', ['5명이 남을 때까지 40 - 5 = 35번 경기합니다.', '5명의 리그전은 4 + 3 + 2 + 1 = 10번입니다.', '35 + 10 = 45번입니다.']]
    ].map(([people, rest, answer, solutionSteps]) => ({
      text: `${people}명이 2명씩 토너먼트 방식으로 팔씨름을 합니다. 마지막 ${rest}명이 남을 때까지 경기를 하고, ${rest}명이 남은 후에는 리그전으로 우승자를 정합니다. 팔씨름은 모두 몇 번을 할까요?`,
      answer, unit: '번', solutionSteps,
      solve: () => armWrestling(people, rest),
      change: `참가 ${people}명, 남는 인원 ${rest}명으로 바꿈.`
    }))),

    q(23, '연속수의 합', '연속하는 자연수의 합으로 나타내기', '연속수의 개수가 홀수·짝수인 경우를 가운데 수로 나누어 찾기', {
      hasFigure: false,
      note: '예시 15=4+5+6. 90을 연속하는 수의 합으로 나타내는 방법 수. 29~31, 21~24, 16~20, 6~14, 2~13의 5가지.',
      solve: () => consecutiveWays(90)
    }, [
      [81, '12는 3+4+5와', '81을', '4', ['연속수의 합은 개수가 홀수이면 가운데 수 × 개수, 짝수이면 가운데 두 수의 합 × (개수 ÷ 2)입니다.', '개수가 3, 9개: 26+27+28, 5+6+…+13입니다.', '개수가 2, 6개: 40+41, 11+12+…+16입니다.', '그 밖의 개수는 자연수만으로 만들 수 없으므로 4가지입니다.']],
      [105, '18은 5+6+7과', '105를', '7', ['개수가 홀수인 경우: 3개(34~36), 5개(19~23), 7개(12~18)입니다.', '개수가 짝수인 경우: 2개(52~53), 6개(15~20), 10개(6~15), 14개(1~14)입니다.', '15개 이상은 합이 105를 넘으므로 모두 7가지입니다.']],
      [150, '24는 7+8+9와', '150을', '5', ['개수가 홀수인 경우: 3개(49~51), 5개(28~32), 15개(3~17)입니다.', '개수가 짝수인 경우: 4개(36~39), 12개(7~18)입니다.', '그 밖의 개수는 자연수로 만들 수 없으므로 5가지입니다.']]
    ].map(([n, example, object, answer, solutionSteps]) => ({
      text: `${example} 같이 연속되는 자연수의 합으로 나타낼 수 있습니다. ${object} 연속하는 자연수의 합으로 나타내는 방법은 모두 몇 가지일까요?`,
      answer, unit: '가지', solutionSteps,
      solve: () => consecutiveWays(n),
      change: `나타낼 수를 ${n}으로 바꾸고 보기 식을 바꿈.`
    }))),

    q(24, '최단 경로', '연못이 있는 길의 최단 경로', '연못에 끊긴 길을 빼고 각 교차점까지의 경우의 수를 더해 가기', {
      hasFigure: true,
      note: '가로 8칸 × 세로 5칸 격자, (나) 오른쪽 위, (가) 왼쪽 아래. ㄱ자 연못이 안쪽 교차점 4곳, 큰 연못이 9곳을 덮는다(220/600dpi 확대와 선분 화소 판독으로 확인). 62가지.',
      solve: () => shortestRoutes(POND_SOURCE),
      answerNote: '【2026-12-07 기록 정답을 62가지(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 60가지는 오답으로 판단. 원본 그림의 선분을 화소 단위로 읽어 다시 세어도 62가지(위·왼쪽 테두리 길과 오른쪽·아래 테두리 길 모두 열려 있음).'
    }, [['a', '37'], ['b', '55'], ['c', '91']].map(([key, answer]) => ({
      text: '다음 그림과 같이 길과 연못이 있습니다. (나)에서 (가)까지 가는 길 중 가장 짧은 길이 몇 가지인지 구하시오.',
      answer, unit: '가지', figure: pondFigure(POND[key]),
      solutionSteps: (map => {
        const rows = rowSums(map);
        return [
          '가장 짧은 길은 (나)에서 왼쪽 또는 아래쪽으로만 갑니다. 각 교차점에는 오른쪽 교차점의 수와 위쪽 교차점의 수를 더해 쓰고, 연못에 잠긴 교차점은 ×로 둡니다.',
          `위에서부터 각 가로길의 수를 왼쪽부터 쓰면, 첫째 줄 ${rowText(map, rows[0], 0)} / 둘째 줄 ${rowText(map, rows[1], 1)} / 셋째 줄 ${rowText(map, rows[2], 2)}입니다.`,
          `넷째 줄 ${rowText(map, rows[3], 3)} / 다섯째 줄 ${rowText(map, rows[4], 4)} / 여섯째 줄 ${rowText(map, rows[5], 5)}입니다.`,
          `(가)는 여섯째 줄의 맨 왼쪽이므로 가장 짧은 길은 ${rows[map.h][0]}가지입니다.`
        ];
      })(POND[key]),
      solve: () => shortestRoutes(POND[key]),
      change: `격자 ${POND[key].w}×${POND[key].h}에서 두 연못의 모양과 위치를 바꿈.`
    }))),

    q(25, '도형 세기', '직사각형의 개수', '세로 기둥과 가로 띠로 나누어 센 뒤 겹친 부분을 빼기', {
      hasFigure: true,
      note: '6줄. 가운데 5칸 폭은 6줄 모두, 셋째·넷째 줄은 왼쪽 3칸과 오른쪽 1칸이 더 있어 9칸. 315+135-45 = 405.',
      solve: () => countRects({ left: 3, mid: 5, right: 1, top: 2, band: 2, bottom: 2 })
    }, [['a', '288'], ['b', '366'], ['c', '417']].map(([key, answer]) => {
      const s = CROSS[key], H = s.top + s.band + s.bottom, W = s.left + s.mid + s.right;
      const pick = n => (n * (n + 1)) / 2;
      const tall = pick(s.mid) * pick(H), flat = pick(W) * pick(s.band), both = pick(s.mid) * pick(s.band);
      return {
        text: '아래 도형에서 찾을 수 있는 직사각형은 모두 몇 개일까요?',
        answer, unit: '개', figure: crossFigure(s),
        solutionSteps: [
          `가로 ${s.mid}칸, 세로 ${H}칸인 가운데 기둥에서 ${pick(s.mid)} × ${pick(H)} = ${tall}개입니다.`,
          `가로 ${W}칸, 세로 ${s.band}칸인 가로 띠에서 ${pick(W)} × ${pick(s.band)} = ${flat}개입니다.`,
          `두 곳에 모두 들어간 가로 ${s.mid}칸, 세로 ${s.band}칸 부분의 ${both}개를 한 번 뺍니다.`,
          `${tall} + ${flat} - ${both} = ${tall + flat - both}개입니다.`
        ],
        solve: () => countRects(s),
        change: `팔 길이를 왼쪽 ${s.left}·가운데 ${s.mid}·오른쪽 ${s.right}칸, 줄 수를 ${s.top}·${s.band}·${s.bottom}로 바꿈.`
      };
    })),

    q(26, '점판 도형', '점판에서 모양이 다른 직사각형', '가로·세로 방향 직사각형과 기울어진 직사각형을 나누어 찾기', {
      hasFigure: true,
      note: '가로 4개 × 세로 5개 점판(원본 인쇄는 가로 간격이 약간 넓으나 정사각 점판으로 봄). 축 방향 6가지 + 기울어진 √2×2√2 1가지 = 7가지.',
      solve: () => rectangleShapes(4, 5),
      answerNote: '【2026-12-07 기록 정답을 7가지(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 8가지는 오답. 기록 해설의 "대각선의 3배" 직사각형은 가로 4칸(점 5개)이 필요해 4×5 점판에 들어가지 않는다. 정답 7가지. 원본 그림의 점 간격이 가로·세로 다르게 인쇄된 점은 원장 확인 필요.'
    }, [
      ['a', '10', ['가로·세로 방향으로 놓인 직사각형은 (1,2), (1,3), (1,4), (1,5), (2,3), (2,4), (2,5), (3,4), (3,5)의 9가지입니다. (괄호는 두 변의 칸 수)', '기울어진 직사각형은 두 변이 각각 한 칸 대각선 1개, 2개 길이인 것 1가지가 더 있습니다.', '9 + 1 = 10가지입니다.']],
      ['b', '8', ['가로·세로 방향으로 놓인 직사각형은 (1,2), (1,3), (1,4), (2,3), (2,4), (3,4)의 6가지입니다.', '기울어진 직사각형은 두 변의 길이가 한 칸 대각선 1개와 2개, 1개와 3개인 2가지입니다.', '6 + 2 = 8가지입니다.']],
      ['c', '13', ['짧은 변이 1칸인 직사각형은 긴 변이 2~6칸으로 5가지입니다.', '짧은 변이 2칸이면 긴 변 3~6칸으로 4가지, 3칸이면 긴 변 4~6칸으로 3가지입니다.', '기울어진 직사각형은 두 변이 각각 한 칸 대각선 1개, 2개 길이인 것 1가지입니다.', '5 + 4 + 3 + 1 = 13가지입니다.']]
    ].map(([key, answer, solutionSteps]) => ({
      text: '점판에서 네 점을 꼭짓점으로 하는 직사각형 중 정사각형이 아닌 것은 모양이 다른 것이 모두 몇 가지입니까?',
      answer, unit: '가지', figure: dotFigure(...DOTS[key]), solutionSteps,
      solve: () => rectangleShapes(...DOTS[key]),
      change: `점판 크기를 가로 ${DOTS[key][0]}개 × 세로 ${DOTS[key][1]}개로 바꿈.`
    }))),

    q(27, '자리별 세기', '특정 숫자가 정해진 횟수 이하로 쓰인 수', '전체에서 조건을 벗어나는 경우를 천의 자리에 주의해 빼기', {
      hasFigure: false,
      note: '네 자리 수 중 숫자 3이 2번 이하(0번 포함). 9000 - 36 = 8964.',
      solve: () => countNumbers(1000, 9999, '3', 2),
      answerNote: '【2026-12-07 기록 정답을 8964개(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 8916은 오답. 3이 0번 5832 + 1번 2673 + 2번 459 = 8964.'
    }, [
      {
        text: '다섯 자리 수 중에서 숫자 5가 3번 이하 쓰인 수는 모두 몇 개일까요?',
        answer: '89955', unit: '개',
        solutionSteps: ['다섯 자리 수는 모두 90000개입니다. 5가 4번 이상인 수를 뺍니다.', '5가 5번인 수는 55555의 1개입니다.', '5가 4번인 수: 만의 자리가 5가 아니면 8개, 만의 자리가 5이면 나머지 네 자리 중 한 곳에 다른 숫자 9가지로 4 × 9 = 36개입니다.', '90000 - (1 + 8 + 36) = 89955개입니다.'],
        solve: () => countNumbers(10000, 99999, '5', 3),
        change: '다섯 자리 수, 숫자 5, 3번 이하로 바꿈.'
      },
      {
        text: '네 자리 수 중에서 숫자 0이 1번 이하 쓰인 수는 모두 몇 개일까요?',
        answer: '8748', unit: '개',
        solutionSteps: ['네 자리 수는 9000개입니다. 0이 2번 이상인 수를 뺍니다.', '천의 자리에는 0이 올 수 없습니다. 0이 2번인 수는 천의 자리 9가지, 0의 위치 3가지, 남은 자리 9가지로 243개입니다.', '0이 3번인 수는 9개입니다.', '9000 - 243 - 9 = 8748개입니다.'],
        solve: () => countNumbers(1000, 9999, '0', 1),
        change: '숫자 0, 1번 이하로 바꿔 천의 자리 제한의 위치를 달리함.'
      },
      {
        text: '네 자리 홀수 중에서 숫자 3이 2번 이하 쓰인 수는 모두 몇 개일까요?',
        answer: '4469', unit: '개',
        solutionSteps: ['네 자리 홀수는 4500개입니다.', '3이 4번인 수는 3333의 1개입니다.', '3이 3번인 홀수: 3이 아닌 자리가 천의 자리면 8개, 백의 자리면 9개, 십의 자리면 9개, 일의 자리면 1, 5, 7, 9의 4개로 모두 30개입니다.', '4500 - 31 = 4469개입니다.'],
        solve: () => countNumbers(1000, 9999, '3', 2, true),
        change: '대상을 네 자리 홀수로 바꿈.'
      }
    ]),

    q(28, '일의 양', '인원이 바뀌는 일의 날수', '전체 일의 양을 사람·시간으로 나타내고 구간별 날수 구하기', {
      hasFigure: false,
      note: '400명×하루 3시간×10일 계획. 300명이 시작해 1/5 완성 후 150명으로 줄임. 8/3일 + 64/3일 = 24일 → 14일 늦음.',
      solve: () => lateDays(400, 3, 10, 300, [1, 5], 150),
      answerNote: '【2026-12-07 기록 정답을 14일(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 5일은 오답으로 판단. 전체 12000(사람·시간), 300명으로 2400 → 8시간, 150명으로 9600 → 64시간, 합 72시간 = 24일이므로 14일 늦음. 원문 문장("300명이 … 150명으로 인원을 줄여")이 압축되어 있어 원장 해석 확인 필요.'
    }, [
      [200, 4, 15, 150, [1, 5], 100, '13', 4, 24],
      [120, 5, 20, 100, [1, 4], 60, '16', 6, 30],
      [300, 4, 12, 240, [1, 3], 150, '9', 5, 16]
    ].map(([plan, hours, days, first, part, second, answer, d1, d2]) => {
      const total = plan * hours * days, doneFirst = (total * part[0]) / part[1];
      return {
        text: `${plan}명이 하루에 ${hours}시간씩 ${days}일 걸리는 일을 계획하였습니다. 그런데 ${first}명이 일을 시작하였고, 일이 ${part[0]}/${part[1]} 완성되었을 때 ${second}명으로 인원을 줄였더니 예정보다 늦게 끝났습니다. 처음 계획대로 일한 것보다 며칠 늦어졌습니까? (단, 한 사람이 한 시간 동안 하는 일의 양은 일정하고, 하루에 일하는 시간은 계획과 같습니다.)`,
        answer, unit: '일',
        solutionSteps: [
          `한 사람이 한 시간에 하는 일을 1이라 하면 전체 일은 ${plan} × ${hours} × ${days} = ${total}입니다.`,
          `${first}명은 하루에 ${first * hours}만큼 하므로 처음 ${doneFirst}을 하는 데 ${d1}일 걸립니다.`,
          `남은 ${total - doneFirst}을 ${second}명이 하루에 ${second * hours}씩 하면 ${d2}일 걸립니다.`,
          `모두 ${d1 + d2}일이 걸려 ${days}일보다 ${answer}일 늦어졌습니다.`
        ],
        solve: () => lateDays(plan, hours, days, first, part, second),
        change: `계획 ${plan}명·${hours}시간·${days}일, 시작 ${first}명, ${part[0]}/${part[1]} 뒤 ${second}명으로 바꿈.`
      };
    })),

    q(29, '곱셈식 경우의 수', '곱이 홀수·짝수가 되는 곱셈식', '일의 자리에 놓을 홀수를 먼저 정하고 같은 식의 중복을 없애기', {
      hasFigure: false,
      note: '1~6 카드 한 장씩, 세 자리×세 자리, 곱이 홀수인 경우의 수. 순서를 바꾼 식을 같게 보면 6×24÷2 = 72.',
      solve: () => productCases([1, 2, 3, 4, 5, 6], 3, 1),
      answerNote: '기록 정답 72는 곱하는 두 수의 순서를 바꾼 식을 하나로 셀 때의 값. 원문에 이 조건이 없어 구분하면 144가 된다. 원장 확인 필요(유사문제에는 조건을 명시).'
    }, [
      {
        text: '1부터 6까지의 숫자 카드가 한 장씩 있습니다. 모두 사용하여 세 자리 수와 세 자리 수의 곱셈식을 만들려고 합니다. 식의 값이 짝수가 되는 경우는 모두 몇 가지인지 구하세요. (단, 곱하는 두 수의 순서만 바꾼 식은 한 가지로 셉니다.)',
        answer: '288', unit: '가지',
        solutionSteps: ['6장을 한 줄로 놓는 방법은 720가지이고, 앞 3장과 뒤 3장을 두 수로 보면 순서만 바뀐 식이 두 번씩 있으므로 곱셈식은 360가지입니다.', '곱이 홀수이려면 두 일의 자리가 모두 홀수여야 합니다. 일의 자리에 놓는 방법 3 × 2 = 6, 나머지 4장 배열 24가지이므로 6 × 24 ÷ 2 = 72가지입니다.', '짝수가 되는 경우는 360 - 72 = 288가지입니다.'],
        solve: () => productCases([1, 2, 3, 4, 5, 6], 3, 0),
        change: '홀수 대신 짝수가 되는 경우를 묻도록 변경.'
      },
      {
        text: '1부터 5까지의 숫자 카드가 한 장씩 있습니다. 모두 사용하여 세 자리 수와 두 자리 수의 곱셈식을 만들려고 합니다. 식의 값이 홀수가 되는 경우는 모두 몇 가지인지 구하세요. (단, 곱하는 두 수의 순서만 바꾼 식은 한 가지로 셉니다.)',
        answer: '36', unit: '가지',
        solutionSteps: ['곱이 홀수이려면 두 수의 일의 자리가 모두 홀수(1, 3, 5)여야 합니다.', '세 자리 수와 두 자리 수의 일의 자리를 정하는 방법은 3 × 2 = 6가지입니다.', '남은 3장을 나머지 세 자리에 놓는 방법은 3 × 2 × 1 = 6가지입니다.', '6 × 6 = 36가지입니다.'],
        solve: () => productCases([1, 2, 3, 4, 5], 3, 1),
        change: '카드 5장, 세 자리×두 자리로 바꿈.'
      },
      {
        text: '1, 2, 3, 4, 5, 7의 숫자 카드가 한 장씩 있습니다. 모두 사용하여 세 자리 수와 세 자리 수의 곱셈식을 만들려고 합니다. 식의 값이 홀수가 되는 경우는 모두 몇 가지인지 구하세요. (단, 곱하는 두 수의 순서만 바꾼 식은 한 가지로 셉니다.)',
        answer: '144', unit: '가지',
        solutionSteps: ['두 수의 일의 자리에는 홀수 1, 3, 5, 7 중 두 장을 놓아야 합니다: 4 × 3 = 12가지입니다.', '남은 4장을 나머지 네 자리에 놓는 방법은 24가지입니다.', '두 수의 순서만 바뀐 것이 두 번씩 세어졌으므로 12 × 24 ÷ 2 = 144가지입니다.'],
        solve: () => productCases([1, 2, 3, 4, 5, 7], 3, 1),
        change: '홀수 카드가 4장이 되도록 카드 구성을 바꿈.'
      }
    ]),

    q(30, '수의 곱과 제곱', '연속 간격의 세 수와 제곱수', '곱해지는 수 하나가 상수와 같아야 함을 찾아 남은 곱을 제곱으로 만들기', {
      hasFigure: false,
      note: 'B=A+5, C=B+5, A×B×C×13=★×★, A·B·C<20. A=8, B=13, C=18 → ★=156.',
      solve: () => starValue(5, 13, 20),
      answerNote: '【2026-12-07 기록 정답을 156(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 26은 오답. 8×13×18×13 = 24336 = 156×156이므로 ★=156(기록 해설의 식은 성립하지 않음). 원문에 "자연수" 조건이 없어 A=0을 배제해야 함.'
    }, [
      [7, 23, 25, '276', ['★ × ★가 되려면 곱해진 소수가 둘씩 짝지어져야 합니다. 23이 하나 곱해져 있으므로 A, B, C 중 하나는 23의 배수입니다.', '모두 25보다 작으므로 23이어야 합니다. A나 B가 23이면 C가 25를 넘으므로 C = 23이고, A = 9, B = 16입니다.', '9 × 16 × 23 × 23 = (3 × 4 × 23) × (3 × 4 × 23)이므로 ★ = 276입니다.']],
      [15, 17, 35, '136', ['17이 하나 곱해져 있으므로 A, B, C 중 하나는 17의 배수입니다.', '35보다 작은 17의 배수는 17과 34입니다. A = 17이나 B = 34이면 C가 35 이상이고, C = 17이면 A가 자연수가 아닙니다. C = 34이면 A = 4, B = 19인데 19는 짝이 될 수가 없습니다.', 'B = 17이면 A = 2, C = 32이고 모두 35보다 작습니다.', '2 × 32 = 64 = 8 × 8이므로 곱은 (8 × 17) × (8 × 17)이고 ★ = 136입니다.']],
      [9, 7, 26, '140', ['7이 하나 곱해져 있으므로 A, B, C 중 하나는 7의 배수이고, 26보다 작은 7의 배수는 7, 14, 21입니다.', 'B나 C가 7이거나 C가 14이면 A가 자연수가 아니고, A가 14나 21이거나 B가 21이면 C가 26 이상입니다.', 'B = 14이면 (5, 14, 23), C = 21이면 (3, 12, 21)인데 곱이 같은 수를 두 번 곱한 모양이 되지 않습니다.', 'A = 7이면 B = 16, C = 25이고 7 × 16 × 25 × 7 = (7 × 4 × 5) × (7 × 4 × 5)이므로 ★ = 140입니다.']]
    ].map(([diff, factor, limit, answer, solutionSteps]) => ({
      text: `세 자연수 A, B, C가 있습니다. B는 A보다 ${diff} 큰 수이고, C는 B보다 ${diff} 큰 수이며, A×B×C×${factor}=★×★입니다. A, B, C가 모두 ${limit}보다 작을 때, ★을 구하시오.`,
      answer, solutionSteps,
      solve: () => starValue(diff, factor, limit),
      change: `차를 ${diff}, 곱하는 수를 ${factor}, 범위를 ${limit} 미만으로 바꿈.`
    })))
  ]
};
