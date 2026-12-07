'use strict';
/* 중급 모의고사 3회 유사문제 원고. 원문 번호를 직접 보고 구조를 대조했다.
   그림과 solve() 는 같은 데이터에서 만들고, solve() 는 풀이식 대신 전수 탐색·시뮬레이션으로 다시 푼다. */
const L = require('../lib.js');
const { figure, line, rect, circle, polygon, path, text, arrow, only, range } = L;

const dec = t => String(Number((t / 10).toFixed(1)));
const WEEK = '일월화수목금토';
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/* ───── 1번 요금표 ───── */
function fareFigure(d) {
  const x = 4, y = 4, w1 = 96, w2 = 124, h = 30;
  let body = rect(x, y, w1 + w2, h, { fill: '#fdf0a8', stroke: 'none' });
  [['구분', '요금'], ['어른', d.adult + '원'], ['어린이', d.child + '원']].forEach((row, i) => {
    body += text(x + w1 / 2, y + h * i + h / 2, row[0]) + text(x + w1 + w2 / 2, y + h * i + h / 2, row[1]);
  });
  for (let i = 0; i <= 3; i++) body += line(x, y + h * i, x + w1 + w2, y + h * i, { stroke: '#777' });
  body += line(x + w1, y, x + w1, y + 3 * h, { stroke: '#999', width: 1 });
  return figure(228, 98, body, '어른과 어린이의 요금표');
}
function fareVariant(d, o) {
  return {
    text: o.text, answer: o.answer, unit: '명', figure: fareFigure(d), solutionSteps: o.steps, change: o.change,
    solve: () => {
      const child = only(range(0, d.people).filter(c => c * d.child + (d.people - c) * d.adult === d.total), '어린이 수');
      return String(d.ask === 'adult' ? d.people - child : child);
    }
  };
}

/* ───── 2번 세 자리 수 ───── */
function threeDigit(digits, repeat) {
  return range(100, 999).filter(n => {
    const s = String(n).split('').map(Number);
    return s.every(v => digits.includes(v)) && (repeat || new Set(s).size === 3);
  });
}

/* ───── 3번 □□d ÷ m ───── */
function divisionFigure(d) {
  const box = x => rect(x, 8, 24, 28, { stroke: '#222', width: 1.3 });
  const body = box(8) + box(36) + text(74, 22, d.unit, { size: 24 }) + text(106, 22, '÷', { size: 24 }) + text(148, 22, d.divisor, { size: 24 });
  return figure(176, 44, body, `두 칸이 비어 있는 세 자리 수 ÷ ${d.divisor}`);
}
function maxRemainder(d) {
  const nums = range(100, 999).filter(n => n % 10 === d.unit);
  const top = Math.max(...nums.map(n => n % d.divisor));
  return nums.filter(n => n % d.divisor === top).join(', ');
}
const allSet = count => ({ kind: 'all-answers-unordered-set', count, unit: null });

/* ───── 5번 방향 ───── */
const DIRS = ['북', '동', '남', '서'];
function walk(start, turns) {
  const VEC = { 북: [0, 1], 동: [1, 0], 남: [0, -1], 서: [-1, 0] };
  let v = VEC[start];
  turns.forEach(t => { v = t === 'back' ? [-v[0], -v[1]] : t === 'left' ? [-v[1], v[0]] : [v[1], -v[0]]; });
  return only(DIRS.filter(k => VEC[k][0] === v[0] && VEC[k][1] === v[1]), '방향') + '쪽';
}

/* ───── 6번 종이학 ───── */
function aloneHours(d) {
  /* 한 시간에 접는 수를 정해 놓고 이틀 동안 접은 수가 전체가 되는지 확인한다. */
  return String(only(range(1, 200).filter(T => {
    const rate = d.total / T;
    const yesterday = rate * d.alone, mine = rate * d.together, others = mine * d.otherTimes;
    return Math.abs(yesterday + mine + others - d.total) < 1e-9;
  }), '걸린 시간'));
}

/* ───── 7번 조건 상자 ───── */
function ruleFigure(rules) {
  const marks = '㉠㉡㉢㉣';
  let body = rect(4, 14, 372, 82, { stroke: '#999', rx: 3 }) + rect(28, 5, 52, 20, { fill: '#fff', stroke: '#999' }) + text(54, 15, '조건', { size: 13 });
  rules.forEach((r, i) => {
    const x = 24 + (i % 2) * 188, y = 46 + Math.floor(i / 2) * 32;
    const ball = (cx, label) => circle(cx, y, 11, { width: 1.1 }) + text(cx, y, label, { size: 13 });
    body += text(x, y, marks[i], { size: 17 }) + ball(x + 28, r[0]) + text(x + 52, y, r[1], { size: 18 }) +
      ball(x + 76, r[2]) + text(x + 100, y, '＝', { size: 18 }) + ball(x + 124, r[3]);
  });
  return figure(380, 100, body, '가부터 사까지의 수가 만족하는 네 가지 식');
}
function ruleSolve(rules, ask) {
  const names = ['가', '나', '다', '라', '마', '바', '사'];
  const found = new Set();
  for (const p of L.permutations(range(0, 9), 7)) {
    const v = {};
    names.forEach((n, i) => { v[n] = p[i]; });
    if (rules.every(([a, op, b, c]) => (op === '+' ? v[a] + v[b] : v[a] * v[b]) === v[c])) found.add(ask.map(k => `${k}=${v[k]}`).join(', '));
  }
  return only([...found], '두 수');
}
const pairContract = { kind: 'ordered-pair', order: ['가', '마'], unit: null };
function ruleVariant(d) {
  return {
    text: '서로 다른 한 자리 수 가, 나, 다, 라, 마, 바, 사는 다음 조건을 만족합니다. 가와 마를 각각 구하세요.',
    answer: d.answer, answerContract: pairContract, figure: ruleFigure(d.rules), solutionSteps: d.steps, change: d.change,
    solve: () => ruleSolve(d.rules, ['가', '마'])
  };
}

/* ───── 8번 ㄱ자로 늘어나는 모양 ───── */
function stageCells(n, first) {
  /* k번째 ㄱ자 겹(1..n+1)은 2k-1칸. 홀수 겹은 first 모양, 짝수 겹은 다른 모양. u,v 는 시작 칸에서의 거리 */
  const other = first === 'circle' ? 'square' : 'circle';
  const cells = [];
  for (let u = 0; u <= n; u++) for (let v = 0; v <= n; v++) cells.push({ u, v, shape: Math.max(u, v) % 2 === 0 ? first : other });
  return cells;
}
function stageFigure(d) {
  const s = 17, gap = 30, base = 100;
  let body = '', x = 8;
  ['첫 번째', '두 번째', '세 번째', '네 번째'].forEach((label, i) => {
    const n = i + 1, size = (n + 1) * s;
    stageCells(n, d.first).forEach(c => {
      const col = d.corner[1] === 'L' ? c.u : n - c.u;
      const row = d.corner[0] === 'B' ? n - c.v : c.v; /* row 0 = 위 */
      const px = x + col * s + s / 2;
      const py = d.corner[0] === 'B' ? base - size + row * s + s / 2 : base - 5 * s + row * s + s / 2;
      body += c.shape === 'circle'
        ? circle(px, py, 6.6, { fill: '#f3a2b8', stroke: '#8d3b55', width: 1.1 })
        : rect(px - 6.4, py - 6.4, 12.8, 12.8, { fill: '#8fd3cb', stroke: '#1f6e66', width: 1.1 });
    });
    body += text(x + size / 2, base + 16, label, { size: 12 });
    x += size + gap;
  });
  body += text(x - 8, 56, '……', { size: 15 });
  return figure(Math.ceil(x + 10), 126, body, '네모와 동그라미를 ㄱ자 모양으로 한 겹씩 늘려 놓은 네 단계');
}
function stageVariant(d) {
  return {
    text: `그림과 같은 규칙으로 모양을 늘어놓으려고 합니다. ${d.n}번째에 놓이는 □ 모양과 ○ 모양의 수의 차는 몇 개입니까?`,
    answer: d.answer, unit: '개', figure: stageFigure(d), solutionSteps: d.steps, change: d.change,
    solve: () => {
      const cells = stageCells(d.n, d.first);
      const circles = cells.filter(c => c.shape === 'circle').length;
      return String(Math.abs(cells.length - 2 * circles));
    }
  };
}

/* ───── 9번 직각 횟수 ───── */
function rightAngles(from, to) {
  /* 1/11분 단위로 움직이면 두 바늘의 벌어진 각은 u/2 도 */
  let count = 0;
  for (let u = from * 660; u <= to * 660; u++) if (u % 720 === 180 || u % 720 === 540) count++;
  return String(count);
}
function angleVariant(d) {
  return {
    text: `${d.label} 시침과 분침이 직각이 되는 경우는 모두 몇 번입니까?`,
    answer: d.answer, unit: '번', solutionSteps: d.steps, change: d.change,
    solve: () => rightAngles(d.from, d.to)
  };
}

/* ───── 10번 계단 모양 쌓기나무 ───── */
const stairCubes = d => range(0, d.a - 1).flatMap(a => range(0, d.b - 1).flatMap(b => range(0, Math.min(a, b)).map(z => [a, b, z])));
function stairFigure(d) {
  const dx = 20, dy = 12.5, h = 23;
  const x0 = d.b * dx + 6;
  const top = Math.max(...stairCubes(d).map(([a, b, z]) => (a + b + 2) * dy + (z + 1) * h));
  const y0 = top + 6;
  const P = (a, b, z) => [x0 + (a - b) * dx, y0 - (a + b) * dy - z * h];
  let body = '';
  stairCubes(d).sort((p, q) => (q[0] + q[1]) - (p[0] + p[1]) || p[2] - q[2]).forEach(([a, b, z]) => {
    const face = pts => polygon(pts.map(p => P(...p)), { fill: '#fff', stroke: '#222', width: 1.1 });
    body += face([[a, b, z], [a, b + 1, z], [a, b + 1, z + 1], [a, b, z + 1]]);
    body += face([[a, b, z], [a + 1, b, z], [a + 1, b, z + 1], [a, b, z + 1]]);
    body += face([[a, b, z + 1], [a + 1, b, z + 1], [a + 1, b + 1, z + 1], [a, b + 1, z + 1]]);
  });
  return figure((d.a + d.b) * dx + 12, Math.ceil(y0 + 6), body, `바닥이 ${d.a}칸×${d.b}칸인 계단 모양 쌓기나무`);
}
function paintedCount(d, faces) {
  const set = new Set(stairCubes(d).map(String));
  const steps = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  return String(stairCubes(d).filter(([a, b, z]) => steps.filter(([i, j, k]) => !(k === -1 && z === 0) && !set.has(String([a + i, b + j, z + k]))).length === faces).length);
}
function stairVariant(d) {
  return {
    text: '다음 그림과 같이 쌓기나무가 최소로 쌓여 있습니다. 바닥면을 제외하고 겉면에 페인트를 칠했을 때, 3개의 면이 색칠된 쌓기나무는 모두 몇 개입니까?',
    answer: d.answer, unit: '개', figure: stairFigure(d), solutionSteps: d.steps, change: d.change,
    solve: () => paintedCount(d, 3)
  };
}

/* ───── 11번 붙여 놓은 모눈 ───── */
function gridCells(d) {
  /* 아래 띠: 가로 width, 세로 low. 높은 부분: 한쪽 끝 tall 칸 위로 extra 줄 더 */
  const cells = [];
  for (let c = 0; c < d.width; c++) for (let r = 0; r < d.low + d.extra; r++) {
    const inTall = d.side === 'right' ? c >= d.width - d.tall : c < d.tall;
    if (r < d.low || inTall) cells.push([c, r]);
  }
  return cells;
}
function gridFigure(d) {
  const s = 27, H = (d.low + d.extra) * s;
  const body = gridCells(d).map(([c, r]) => rect(5 + c * s, 5 + H - (r + 1) * s, s, s, { fill: '#fdeee9', stroke: '#b5545f', width: 1.2 })).join('');
  return figure(d.width * s + 10, H + 10, body, '작은 정사각형을 이어 붙인 계단 모양 도형');
}
function countRectangles(d) {
  const set = new Set(gridCells(d).map(String)), H = d.low + d.extra;
  let count = 0;
  for (let x1 = 0; x1 < d.width; x1++) for (let x2 = x1; x2 < d.width; x2++)
    for (let y1 = 0; y1 < H; y1++) for (let y2 = y1; y2 < H; y2++)
      if (range(x1, x2).every(x => range(y1, y2).every(y => set.has(String([x, y]))))) count++;
  return String(count);
}
function gridVariant(d) {
  return {
    text: '아래 도형에서 크고 작은 사각형은 모두 몇 개입니까?',
    answer: d.answer, unit: '개', figure: gridFigure(d), solutionSteps: d.steps, change: d.change,
    solve: () => countRectangles(d)
  };
}

/* ───── 12번 틀리게 가는 시계 ───── */
function daysUntilRight(halfMinutesPerHour) {
  /* 30초 단위 정수로 계산: 12시간 = 1440 */
  let hours = 0, off = 0;
  do { hours++; off = (off + halfMinutesPerHour + 1440) % 1440; } while (off !== 0);
  if (hours % 24) throw new Error('날수가 정수가 아닙니다');
  return String(hours / 24);
}
function clockVariant(d) {
  return {
    text: `매시간 ${d.label} 가는 시계가 있습니다. 이 시계를 지금 12시에 정확하게 맞춘 후, 다시 시각이 정확하게 맞게 될 때는 며칠 후입니까?`,
    answer: d.answer, unit: '일', solutionSteps: d.steps, change: d.change,
    solve: () => daysUntilRight(d.half)
  };
}

/* ───── 13번 나눗셈 복면산 ───── */
function longDivisionFigure(d) {
  const s = 30, g = 4, x = i => 100 + i * (s + g);
  const box = (px, py, v) => rect(px, py, s, s, { stroke: '#888', width: 1.1 }) + (v === '' ? '' : text(px + s / 2, py + s / 2, v, { size: 18 }));
  let body = box(x(2), 6, '나') + box(x(3), 6, '가');
  body += box(8, 48, '가') + box(8 + s + g, 48, '나');
  body += line(88, 42, 238, 42) + path('M 88 42 Q 100 62 88 82');
  [d.lead, '', '', ''].forEach((v, i) => { body += box(x(i), 48, v); });
  [0, 1, 2].forEach(i => { body += box(x(i), 84, ''); });
  body += line(88, 121, 238, 121);
  ['', '', d.unit].forEach((v, i) => { body += box(x(i + 1), 127, v); });
  [0, 1, 2].forEach(i => { body += box(x(i + 1), 163, ''); });
  body += line(88, 200, 238, 200) + box(x(3), 206, 0);
  return figure(242, 242, body, '나누는 수가 가나, 몫이 나가인 나눗셈 세로식');
}
function longDivisionSums(d) {
  const sums = new Set();
  for (let g = 1; g <= 9; g++) for (let n = 1; n <= 9; n++) {
    const divisor = 10 * g + n, N = divisor * (10 * n + g);
    if (d.distinct && g === n) continue;
    if (String(N).length !== 4 || (d.lead !== '' && Number(String(N)[0]) !== d.lead)) continue;
    const head = Math.floor(N / 10), p1 = Math.floor(head / divisor) * divisor, r1 = head - p1, second = r1 * 10 + N % 10;
    if (Math.floor(head / divisor) !== n || String(p1).length !== 3 || String(r1).length !== 2 || String(second).length !== 3) continue;
    if (second % 10 !== d.unit || second !== divisor * g) continue;
    sums.add(g + n);
  }
  return String(only([...sums], '가+나'));
}
function longDivisionVariant(d) {
  return {
    text: '아래 나눗셈식에서 가+나의 값을 구하세요.',
    answer: d.answer, figure: longDivisionFigure(d), solutionSteps: d.steps, change: d.change,
    solve: () => longDivisionSums(d)
  };
}

/* ───── 14번 숫자 카드 곱셈 ───── */
const cardFigure = digits => figure(digits.length * 44 + 4, 52, L.cards(5, 5, digits, { w: 34, h: 42, gap: 10, size: 22 }), `숫자 카드 ${digits.join(', ')}`);
function bestProduct(digits) {
  let best = 0, pairs = [];
  for (const p of L.permutations(digits)) {
    const a = Number(p.slice(0, 3).join('')), b = Number(p.slice(3).join(''));
    if (a * b > best) { best = a * b; pairs = [[a, b]]; } else if (a * b === best) pairs.push([a, b]);
  }
  return only(pairs, '가장 큰 곱');
}
function cardVariant(d) {
  return {
    text: `다음과 같은 7장의 숫자 카드를 한 번씩만 사용하여 (세 자리 수)×(네 자리 수)의 곱셈식을 만들려고 합니다. 곱이 가장 큰 경우의 ${d.ask === 0 ? '세' : '네'} 자리 수는 얼마입니까?`,
    answer: d.answer, figure: cardFigure(d.digits), solutionSteps: d.steps, change: d.change,
    solve: () => String(bestProduct(d.digits)[d.ask])
  };
}

/* ───── 15번 누름 못과 색종이 ───── */
const stageSize = (d, k) => ({ cols: k + d.extraCols, rows: k });
function tackFigure(d) {
  const sheet = 40, step = 30, inset = 5;
  let body = '', x = 6;
  const H = 3 * step + (sheet - step) + 6;
  ['첫째', '둘째', '셋째'].forEach((label, i) => {
    const { cols, rows } = stageSize(d, i + 1);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) body += rect(x + c * step, 6 + r * step, sheet, sheet, { fill: '#f9cdc6', stroke: '#222', width: 1.1 });
    /* 아래에 깔린 색종이의 가려진 변은 점선 */
    for (let c = 0; c < cols - 1; c++) body += line(x + c * step + sheet, 6, x + c * step + sheet, 6 + (rows - 1) * step + sheet, { dash: '2 2', width: 0.9, stroke: '#444' });
    for (let r = 0; r < rows - 1; r++) body += line(x, 6 + r * step + sheet, x + (cols - 1) * step + sheet, 6 + r * step + sheet, { dash: '2 2', width: 0.9, stroke: '#444' });
    for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) {
      const px = c === cols ? x + (cols - 1) * step + sheet - inset : x + c * step + inset;
      const py = r === rows ? 6 + (rows - 1) * step + sheet - inset : 6 + r * step + inset;
      body += circle(px, py, 2.8, { fill: '#cfd2d6', stroke: '#333', width: 1 });
    }
    const w = (cols - 1) * step + sheet;
    body += text(x + w / 2, H + 16, label, { size: 13 });
    x += w + 30;
  });
  return figure(Math.ceil(x - 18), H + 30, body, '색종이를 겹쳐 놓고 누름 못으로 연결한 세 단계');
}
function sheetsFor(d) {
  const found = [];
  for (let k = 1; k <= 60; k++) {
    const { cols, rows } = stageSize(d, k), tacks = new Set();
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j]) => tacks.add(`${c + i},${r + j}`));
    if (tacks.size === d.tacks) found.push(rows * cols);
  }
  return String(only(found, '색종이 수'));
}
function tackVariant(d) {
  return {
    text: `그림과 같이 누름 못을 박아 같은 크기의 색종이를 연결해 가고 있습니다. 누름 못이 ${d.tacks}개 박힐 때 연결된 색종이는 몇 장입니까?`,
    answer: d.answer, unit: '장', figure: tackFigure(d), solutionSteps: d.steps, change: d.change,
    solve: () => sheetsFor(d)
  };
}

/* ───── 16번 거리표 ───── */
function distanceFigure(d) {
  const cw = 62, ch = 30, x = 4, y = 4;
  let body = '';
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col <= row; col++) {
      const px = x + col * cw, py = y + row * ch;
      body += rect(px, py, cw, ch, { fill: col === row ? '#e4e0f2' : '#fff', stroke: '#77709a', width: 1 });
      const given = d.given.find(([i, j]) => i === row && j === col);
      if (col === row) body += text(px + cw / 2, py + ch / 2, d.names[row], { size: 13 });
      else if (given) body += text(px + cw / 2, py + ch / 2, (given[2] / 10).toFixed(1), { size: 15 });
    }
  }
  body += text(x + 5 * cw - 40, y + 5 * ch + 14, '(단위 : km)', { size: 13 });
  return figure(5 * cw + 8, 5 * ch + 30, body, `${d.names[0]}부터 ${d.names[4]}까지의 거리표`);
}
function lineDistance(d) {
  /* 역은 표의 순서대로 한 줄에 있다. 주어진 칸만으로 첫 역에서 이어지는 위치를 모두 채운다. */
  const pos = [0, null, null, null, null];
  for (let round = 0; round < 6; round++) for (const [i, j, v] of d.given) {
    if (pos[j] !== null && pos[i] === null) pos[i] = pos[j] + v;
    else if (pos[i] !== null && pos[j] === null) pos[j] = pos[i] - v;
    else if (pos[i] !== null && pos[i] - pos[j] !== v) throw new Error('거리표가 서로 맞지 않습니다');
  }
  if (pos[4] === null || pos.some((p, k) => k && p !== null && pos.slice(0, k).some(q => q !== null && q >= p))) throw new Error('거리를 정할 수 없습니다');
  return dec(pos[4]);
}
function distanceVariant(d) {
  return {
    text: `다음 표는 지하철 ${d.names[0]}에서 ${d.names[4]}까지 차례로 있는 역 사이의 거리를 나타낸 표입니다. ${d.names[0]}에서 ${d.names[4]}까지의 거리는 몇 km입니까?`,
    answer: d.answer, unit: 'km', figure: distanceFigure(d), solutionSteps: d.steps, change: d.change,
    solve: () => lineDistance(d)
  };
}

/* ───── 17번 고리 연결 (길이는 mm 정수) ───── */
function ringFigure(d) {
  const R = 29, r = R * d.inner / d.outer;
  const ring = cx => circle(cx, 40, (R + r) / 2, { stroke: '#222', width: R - r + 1.2 }) + circle(cx, 40, (R + r) / 2, { stroke: '#fff', width: R - r - 1.2 });
  let body = ring(36);
  const dim = (half, yy, label) => arrow(36, yy, 36 - half, yy, { width: 0.9, head: 5 }) + arrow(36, yy, 36 + half, yy, { width: 0.9, head: 5 }) +
    text(36, yy + 10, label, { size: 12 });
  body += line(36 - r, 40, 36 - r, 82, { dash: '2 2', width: 0.8 }) + line(36 + r, 40, 36 + r, 82, { dash: '2 2', width: 0.8 });
  body += line(36 - R, 40, 36 - R, 106, { dash: '2 2', width: 0.8 }) + line(36 + R, 40, 36 + R, 106, { dash: '2 2', width: 0.8 });
  body += dim(r, 78, `${d.inner / 10} cm`) + dim(R, 102, `${d.outer / 10} cm`);
  const first = 112, step = 2 * r, centers = range(0, 6).map(i => first + i * step);
  centers.forEach((cx, i) => {
    body += ring(cx);
    if (i) {
      /* 앞 고리의 위쪽 겹침 부분을 다시 올려 서로 끼운 모양으로 */
      const prev = centers[i - 1], m = (R + r) / 2, a0 = -64 * Math.PI / 180, a1 = 0;
      const arc = `M ${prev + m * Math.cos(a0)} ${40 + m * Math.sin(a0)} A ${m} ${m} 0 0 1 ${prev + m * Math.cos(a1)} ${40 + m * Math.sin(a1)}`;
      body += `<path d="${arc}" fill="none" stroke="#222" stroke-width="${R - r + 1.2}"/><path d="${arc}" fill="none" stroke="#fff" stroke-width="${R - r - 1.2}"/>`;
    }
  });
  const end = centers[6] + R;
  body += text(end + 20, 40, '……', { size: 15 });
  return figure(Math.ceil(end + 40), 122, body, `안쪽 지름 ${d.inner / 10}cm, 바깥쪽 지름 ${d.outer / 10}cm인 고리를 이어 놓은 모양`);
}
function chainLength(d) {
  /* 팽팽하면 앞 고리 안쪽 오른쪽 끝에 다음 고리의 바깥 왼쪽 부분이 걸린다. 각 고리의 위치를 하나씩 놓는다. */
  const thick = (d.outer - d.inner) / 2;
  let left = 0, end = d.outer;
  for (let i = 1; i < d.count; i++) { left = left + thick + d.inner - thick; end = left + d.outer; }
  return dec(end);
}
function ringVariant(d) {
  return {
    text: `안쪽 지름이 ${d.inner / 10}cm, 바깥쪽 지름이 ${d.outer / 10}cm인 고리가 여러 개 있습니다. 이러한 고리 ${d.count}개를 그림과 같이 팽팽하게 연결하였을 때, 총 길이는 몇 cm입니까?`,
    answer: d.answer, unit: 'cm', figure: ringFigure(d), solutionSteps: d.steps, change: d.change,
    solve: () => chainLength(d)
  };
}

/* ───── 18번 정육면체 굴리기 ───── */
function dieFigure(d) {
  const die = d.die;
  let body = '';
  /* 겨냥도 */
  const x = 44, y = 62, s = 62, o = 26;
  body += polygon([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], { fill: '#dcd3ea' });
  body += polygon([[x, y], [x + o, y - o], [x + s + o, y - o], [x + s, y]], { fill: '#ece7f4' });
  body += polygon([[x + s, y], [x + s + o, y - o], [x + s + o, y + s - o], [x + s, y + s]], { fill: '#c3b5da' });
  body += line(x + o, y - o, x + o, y + s - o, { dash: '4 3', width: 1 }) + line(x, y + s, x + o, y + s - o, { dash: '4 3', width: 1 }) + line(x + o, y + s - o, x + s + o, y + s - o, { dash: '4 3', width: 1 });
  body += text(x + (s + o) / 2, y - o / 2, die.T, { size: 18 }) + text(x + s * 0.52, y + s * 0.62, die.S, { size: 18 }) + text(x + s + o / 2, y + s / 2 - o / 2, die.E, { size: 18 });
  const red = { stroke: '#c2185b', width: 1.3, head: 6 };
  body += text(14, y + s / 2, die.W, { size: 18 }) + arrow(23, y + s / 2, x - 1, y + s / 2, red);
  body += text(x + s + o + 4, 10, die.N, { size: 18 }) + path(`M ${x + s + o - 6} 11 Q ${x + s} 12 ${x + s - 4} 24`, { stroke: '#c2185b' }) + arrow(x + s - 4, 23, x + s - 5, y - o - 1, red);
  body += text(x + s + 8, y + s + 24, die.B, { size: 18 }) + path(`M ${x + s - 2} ${y + s + 25} Q ${x + s - 24} ${y + s + 24} ${x + s - 26} ${y + s + 10}`, { stroke: '#c2185b' }) + arrow(x + s - 26, y + s + 11, x + s - 26, y + s + 1, red);
  /* 판자 */
  const gx = 180, gy = 12, c = 32;
  const center = ([col, row]) => [gx + col * c + c / 2, gy + row * c + c / 2];
  body += rect(gx, gy, 5 * c, 5 * c, { fill: '#d6cde6', stroke: 'none' });
  const start = d.way[0];
  body += rect(gx + start[0] * c, gy + start[1] * c, c, c, { fill: '#b7d06a', stroke: 'none' });
  body += L.grid(gx, gy, 5, 5, c, { width: 1 });
  /* 출발 칸의 숫자는 처음 구르는 방향의 반대쪽에 둔다. */
  const heading = (p, q) => [Math.sign(q[0] - p[0]), Math.sign(q[1] - p[1])];
  const [sx, sy] = center(start), [fx, fy] = heading(start, d.way[1]);
  body += text(sx - fx * 6, sy - fy * 6, die.B, { size: 17 });
  const last = d.way.length - 2, [lx, ly] = heading(d.way[last], d.way[last + 1]);
  const [ex, ey] = center(d.way[last + 1]);
  const mark = [ex + lx * 5, ey + ly * 5];
  d.way.slice(1).forEach((to, i) => {
    const a = center(d.way[i]);
    const from = i === 0 ? [a[0] + fx * 4, a[1] + fy * 4] : a;
    const end = i === last ? [mark[0] - lx * 10, mark[1] - ly * 10] : center(to);
    body += arrow(from[0], from[1], end[0], end[1], red);
  });
  const second = center(d.second.cell);
  body += text(second[0] + d.second.dx, second[1] + d.second.dy, firstValue(d), { size: 17 });
  body += circle(mark[0], mark[1], 9, { fill: '#fff', width: 1 }) + text(mark[0], mark[1], '가', { size: 12 });
  return figure(gx + 5 * c + 8, 5 * c + 24, body, '숫자가 쓰인 정육면체와 화살표 길이 그려진 판자');
}
function rollMoves(way) {
  const moves = [];
  for (let i = 1; i < way.length; i++) {
    let [x, y] = way[i - 1];
    const [X, Y] = way[i];
    while (x !== X || y !== Y) { moves.push(X > x ? 'E' : X < x ? 'W' : Y > y ? 'S' : 'N'); x += Math.sign(X - x); y += Math.sign(Y - y); }
  }
  return moves;
}
function rollBottoms(d) {
  /* 여섯 면의 방향 벡터를 90도씩 돌려 바닥에 오는 숫자를 추적한다. x 동, y 북, z 위 */
  const VEC = { T: [0, 0, 1], B: [0, 0, -1], N: [0, 1, 0], S: [0, -1, 0], E: [1, 0, 0], W: [-1, 0, 0] };
  const turn = { E: ([x, y, z]) => [z, y, -x], W: ([x, y, z]) => [-z, y, x], N: ([x, y, z]) => [x, z, -y], S: ([x, y, z]) => [x, -z, y] };
  let faces = Object.keys(VEC).map(k => ({ value: d.die[k], v: VEC[k] }));
  return rollMoves(d.way).map(m => {
    faces = faces.map(f => ({ value: f.value, v: turn[m](f.v) }));
    return only(faces.filter(f => f.v[2] === -1), '바닥면').value;
  });
}
function firstValue(d) { return rollBottoms(d)[0]; }
function dieVariant(d) {
  return {
    text: `바둑판 모양으로 선이 그어진 판자의 한 칸 위에, 왼쪽 그림과 같이 숫자가 쓰인 정육면체를 바닥에 닿는 면의 숫자가 ${d.die.B}이 되도록 놓고 화살표 방향으로 미끄럼 없이 굴렸습니다. 정육면체가 ㉮ 부분에 도착했을 때, 바닥에 닿는 면의 숫자를 구하세요.`
      .replace(`숫자가 ${d.die.B}이 되도록`, `숫자가 ${d.die.B}${[2, 4, 5].includes(d.die.B) ? '가' : '이'} 되도록`),
    answer: d.answer, figure: dieFigure(d), solutionSteps: d.steps, change: d.change,
    solve: () => { const b = rollBottoms(d); return String(b[b.length - 1]); }
  };
}

/* ───── 19번 요일 ───── */
function weekdayAfter(d) {
  let w = WEEK.indexOf(d.weekday), month = d.from, day = 1;
  while (month !== d.month || day !== d.day) {
    day++; w = (w + 1) % 7;
    if (day > MONTH_DAYS[month - 1]) { month++; day = 1; }
    if (month > 12) throw new Error('날짜 범위를 벗어났습니다');
  }
  return WEEK[w] + '요일';
}
function dateVariant(d) {
  return {
    text: d.text, answer: d.answer, answerContract: { kind: 'text' }, solutionSteps: d.steps, change: d.change,
    solve: () => weekdayAfter(d)
  };
}

/* ───── 20번 세 자리 수의 합 ───── */
function sumVariant(d) {
  return {
    text: `${d.digits.join(', ')}의 숫자로 만들 수 있는 세 자리 수의 합을 구하세요. (단, 같은 숫자를 여러 번 사용할 수 있습니다.)`,
    answer: d.answer, solutionSteps: d.steps, change: d.change,
    solve: () => String(threeDigit(d.digits, true).reduce((s, n) => s + n, 0))
  };
}

/* ───── 21번 막힌 곳이 있는 길 ───── */
function roadGraph(d) {
  const edges = new Map();
  const blocked = (x, y) => d.blockX.includes(x) && d.blockY.includes(y);
  const link = (a, b) => {
    if (blocked(...a) || blocked(...b)) return;
    for (const [p, q] of [[a, b], [b, a]]) { const k = String(p); if (!edges.has(k)) edges.set(k, new Set()); edges.get(k).add(String(q)); }
  };
  d.widths.forEach((w, r) => {
    for (let c = 0; c < w; c++) {
      link([c, r], [c + 1, r]); link([c, r + 1], [c + 1, r + 1]); link([c, r], [c, r + 1]); link([c + 1, r], [c + 1, r + 1]);
    }
  });
  return edges;
}
const roadEnd = d => [d.widths[3], 4];
function shortestPaths(d) {
  const edges = roadGraph(d), start = '0,0', dist = new Map([[start, 0]]), ways = new Map([[start, 1]]), queue = [start];
  for (let i = 0; i < queue.length; i++) {
    const u = queue[i];
    for (const v of edges.get(u) || []) {
      if (!dist.has(v)) { dist.set(v, dist.get(u) + 1); ways.set(v, 0); queue.push(v); }
      if (dist.get(v) === dist.get(u) + 1) ways.set(v, ways.get(v) + ways.get(u));
    }
  }
  const end = String(roadEnd(d));
  if (dist.get(end) !== roadEnd(d)[0] + roadEnd(d)[1]) throw new Error('돌아가는 길만 있습니다');
  return String(ways.get(end));
}
function roadFigure(d) {
  const cw = 48, ch = 34, x = 34, y = 20;
  let body = '';
  d.widths.forEach((w, r) => { for (let c = 0; c < w; c++) body += rect(x + c * cw, y + r * ch, cw, ch, { stroke: '#444', width: 1.3 }); });
  const mid = a => (a[0] + a[a.length - 1]) / 2;
  const rx = d.blockX.length === 2 ? 0.93 * cw : 0.5 * cw, ry = d.blockY.length === 3 ? 1.42 * ch : 0.9 * ch;
  body += `<ellipse cx="${x + mid(d.blockX) * cw}" cy="${y + mid(d.blockY) * ch}" rx="${rx}" ry="${ry}" fill="#111"/>`;
  const end = roadEnd(d), ex = x + end[0] * cw, ey = y + end[1] * ch;
  body += circle(x, y, 3.8, { fill: '#e0527a', stroke: 'none' }) + text(x - 16, y - 4, '가', { size: 17 });
  body += circle(ex, ey, 3.8, { fill: '#e0527a', stroke: 'none' }) + text(ex + 17, ey + 3, '나', { size: 17 });
  const W = x + Math.max(...d.widths) * cw + 36;
  return figure(W, y + d.widths.length * ch + 10, body, '가에서 나까지의 길과 검게 칠한 곳');
}
function roadVariant(d) {
  return {
    text: '가에서 나까지 가는 가장 짧은 길은 모두 몇 가지입니까? (단, 검게 칠한 곳은 지나갈 수 없습니다.)',
    answer: d.answer, unit: '가지', figure: roadFigure(d), solutionSteps: d.steps, change: d.change,
    solve: () => shortestPaths(d)
  };
}

/* ───── 23번 같은 숫자로 된 수의 합 ───── */
const repunits = d => range(1, d.count).map(k => String(d.digit).repeat(k));
function sumBoxFigure(parts, description) {
  const label = parts.join('');
  return figure(392, 48, rect(3, 3, 386, 42, { rx: 6, stroke: '#a8963c' }) + text(196, 24, label, { size: label.length > 40 ? 15 : 17 }), description);
}
const repdigitFigure = d => {
  const r = repunits(d);
  return sumBoxFigure([r.slice(0, 4).join('＋'), '＋……＋', r[r.length - 1]], `${d.digit}만으로 된 수를 한 자리부터 ${d.count}자리까지 더하는 식`);
};
function placeDigit(d) {
  const s = String(repunits(d).reduce((acc, t) => acc + BigInt(t), 0n));
  return s[s.length - 1 - d.place];
}
function repdigitVariant(d) {
  return {
    text: `다음 식의 값에서 ${d.placeName}의 자리 숫자는 무엇입니까?`,
    answer: d.answer, figure: repdigitFigure(d), solutionSteps: d.steps, change: d.change,
    solve: () => placeDigit(d)
  };
}

/* ───── 24번 2배씩 커지는 수의 합 ───── */
const doubles = d => range(0, d.count - 1).map(i => d.first * 2 ** i);
const doubleFigure = d => {
  const t = doubles(d);
  return sumBoxFigure([t.slice(0, 5).join('＋'), '＋……＋', t.slice(-2).join('＋')], `${d.first}부터 2배씩 커지는 수의 덧셈식`);
};
function doubleVariant(d) {
  const t = doubles(d), last = t[t.length - 1];
  return {
    text: `다음과 같이 수를 어떤 규칙에 따라 늘어놓았습니다. ${last}${[0, 1, 3, 6, 7, 8].includes(last % 10) ? '이' : '가'} ${d.count}번째 수라고 할 때, 처음부터 ${d.count}번째 수까지의 합을 구하세요.`,
    answer: d.answer, figure: doubleFigure(d), solutionSteps: d.steps, change: d.change,
    solve: () => { let sum = 0, term = d.first; for (let i = 0; i < d.count; i++) { sum += term; term += term; } return String(sum); }
  };
}

/* ───── 25번 계단식 쌓기나무의 직육면체 ───── */
function layerCubes(layers) {
  const [W, D] = layers[0];
  return layers.flatMap(([w, d], z) => range(0, w - 1).flatMap(i => range(0, d - 1).map(j => [(W - w) / 2 + i, (D - d) / 2 + j, z])));
}
function pyramidFigure(layers) {
  const dx = 25, dy = 15.5, h = 22;
  const [W, D] = layers[0];
  const raw = (a, b, z) => [(a - b) * dx, -(a + b) * dy - z * h];
  const pts = layerCubes(layers).flatMap(([a, b, z]) => [0, 1].flatMap(i => [0, 1].flatMap(j => [0, 1].map(k => raw(a + i, b + j, z + k)))));
  const minX = Math.min(...pts.map(p => p[0])), maxX = Math.max(...pts.map(p => p[0]));
  const minY = Math.min(...pts.map(p => p[1])), maxY = Math.max(...pts.map(p => p[1]));
  const P = (a, b, z) => { const p = raw(a, b, z); return [p[0] - minX + 6, p[1] - minY + 6]; };
  let body = '';
  layerCubes(layers).sort((p, q) => (q[0] + q[1]) - (p[0] + p[1]) || p[2] - q[2]).forEach(([a, b, z]) => {
    const face = (v, fill) => polygon(v.map(p => P(...p)), { fill, stroke: '#7a5a2c', width: 1.1 });
    body += face([[a, b, z], [a, b + 1, z], [a, b + 1, z + 1], [a, b, z + 1]], '#f0cf93');
    body += face([[a, b, z], [a + 1, b, z], [a + 1, b, z + 1], [a, b, z + 1]], '#e2b974');
    body += face([[a, b, z + 1], [a + 1, b, z + 1], [a + 1, b + 1, z + 1], [a, b + 1, z + 1]], '#fbe7bf');
  });
  return figure(Math.ceil(maxX - minX + 12), Math.ceil(maxY - minY + 12), body, `${W}×${D}에서 층마다 줄어드는 ${layers.length}층 쌓기나무`);
}
function countCuboids(layers) {
  const set = new Set(layerCubes(layers).map(String)), [W, D] = layers[0], H = layers.length;
  let count = 0;
  for (let x1 = 0; x1 < W; x1++) for (let x2 = x1; x2 < W; x2++)
    for (let y1 = 0; y1 < D; y1++) for (let y2 = y1; y2 < D; y2++)
      for (let z1 = 0; z1 < H; z1++) for (let z2 = z1; z2 < H; z2++)
        if (range(x1, x2).every(x => range(y1, y2).every(y => range(z1, z2).every(z => set.has(String([x, y, z])))))) count++;
  return String(count);
}
function pyramidVariant(d) {
  return {
    text: '아래 그림에서 크고 작은 직육면체는 모두 몇 개입니까?',
    answer: d.answer, unit: '개', figure: pyramidFigure(d.layers), solutionSteps: d.steps, change: d.change,
    solve: () => countCuboids(d.layers)
  };
}

/* ───── 26번 숫자가 들어간 수 지우기 ───── */
function eraseVariant(d) {
  const [a, b, c] = d.erase;
  const subj = n => ([2, 4, 5, 9].includes(n) ? '가' : '이');
  return {
    text: `1에서 ${d.last}까지의 자연수가 있습니다. 우선 ${a}${subj(a)} 있는 자연수를 모두 지운 후, 남은 자연수 중에서 ${b}${subj(b)} 있는 자연수를 모두 지우고, 다시 남은 자연수 중에서 ${c}${subj(c)} 있는 자연수를 모두 지우면 몇 개의 자연수가 남습니까?`,
    answer: d.answer, unit: '개', solutionSteps: d.steps, change: d.change,
    solve: () => {
      let list = range(1, d.last);
      d.erase.forEach(digit => { list = list.filter(n => !String(n).split('').includes(String(digit))); });
      return String(list.length);
    }
  };
}

/* ───── 27번 세 형제의 나이 ───── */
function youngestLater(d) {
  /* 막내의 지금 나이와 두 형이 태어난 때의 차(막내와의 나이 차)를 모두 탐색 */
  const found = new Set();
  for (let first = 1; first <= 40; first++) for (let second = 1; second < first; second++) {
    /* 막내가 태어날 때 큰형 first, 둘째 second */
    if (first !== d.times * second) continue;
    const then = d.bigAge - first; /* 큰형이 bigAge 살일 때 막내 나이 */
    if (then < 0 || then * d.part !== second + then) continue;
    for (let now = 0; now <= 60; now++) if (first + second + 3 * now === d.sum) found.add(now + d.after);
  }
  return String(only([...found], '막내의 나이'));
}
function ageVariant(d) {
  return {
    text: `큰형이 ${d.bigAge}살일 때 막내의 나이는 둘째 형의 나이의 ${d.partName}이었고, 막내가 태어날 때 큰형의 나이는 둘째 형의 나이의 ${d.times}배였다고 합니다. 지금 세 형제의 나이의 합이 ${d.sum}살이라면, ${d.after}년 후 막내의 나이는 몇 살입니까? (단, 태어난 해의 나이는 0살입니다.)`,
    answer: d.answer, unit: '살', solutionSteps: d.steps, change: d.change,
    solve: () => youngestLater(d)
  };
}

/* ───── 28번 바둑돌 놓기 ───── */
function boardFigure(d) {
  const s = 40;
  let body = rect(6, 6, d.cols * s, d.rows * s, { fill: '#f3ddb4', stroke: 'none' });
  d.closed.forEach(([c, r]) => { body += rect(6 + c * s, 6 + r * s, s, s, { fill: '#777', stroke: 'none' }); });
  body += L.grid(6, 6, d.cols, d.rows, s, { stroke: '#8a6d3b', width: 1.3 });
  return figure(d.cols * s + 12, d.rows * s + 12, body, `${d.rows}줄 ${d.cols}칸의 네모칸 판`);
}
function placeStones(d) {
  const cells = range(0, d.rows - 1).flatMap(r => range(0, d.cols - 1).map(c => [c, r])).filter(([c, r]) => !d.closed.some(([x, y]) => x === c && y === r));
  const seen = new Set();
  const go = (chosen) => {
    if (chosen.length === d.stones.length) {
      if (new Set(chosen.map(p => p[1])).size !== d.stones.length || new Set(chosen.map(p => p[0])).size !== d.stones.length) return;
      seen.add(chosen.map((p, i) => `${p}:${d.stones[i]}`).sort().join('|'));
      return;
    }
    cells.forEach(p => { if (!chosen.includes(p)) go(chosen.concat([p])); });
  };
  go([]);
  return String(seen.size);
}
function boardVariant(d) {
  return {
    text: d.text, answer: d.answer, unit: '가지', figure: boardFigure(d), solutionSteps: d.steps, change: d.change,
    solve: () => placeStones(d)
  };
}

/* ───── 29번 추 ───── */
const weightContract = ws => ({ kind: 'named-weight-counts', names: ws.map(w => w + 'g').reverse(), unit: '개' });
function fewestWeights(d) {
  /* 음수는 물건 쪽 접시에 올린 추 */
  const all = L.product(d.weights.map(() => range(-d.each, d.each))).filter(c => c.reduce((s, n, i) => s + n * d.weights[i], 0) === d.target);
  const size = c => c.reduce((s, n) => s + Math.abs(n), 0);
  const least = Math.min(...all.map(size));
  const best = only(all.filter(c => size(c) === least), '가장 적게 쓰는 방법');
  if (best.some(n => n < 0)) throw new Error('물건 쪽에 추를 올려야 하는 경우입니다');
  return d.weights.map((w, i) => `${w}g ${best[i]}개`).reverse().join(', ');
}
function weightVariant(d) {
  return {
    text: `${d.weights.join(', ')}g짜리 추가 각각 ${d.each}개씩 있습니다. 양팔 저울을 사용하여 ${d.target}g의 무게를 재려고 합니다. 추를 가장 적게 사용한다면 각각의 추는 몇 개씩 사용해야 합니까?`,
    answer: d.answer, answerContract: weightContract(d.weights), solutionSteps: d.steps, change: d.change,
    solve: () => fewestWeights(d)
  };
}

/* ───── 30번 같은 달력 ───── */
function sameCalendarAfter(startMonth) {
  /* 올해와 내년이 평년일 때, 1일의 요일(시작을 0으로)과 날수가 모두 같은 첫 달 */
  let shift = 0;
  for (let k = 1; startMonth - 1 + k < 24; k++) {
    shift = (shift + MONTH_DAYS[(startMonth - 2 + k) % 12]) % 7;
    const month = (startMonth - 1 + k) % 12;
    if (shift === 0 && MONTH_DAYS[month] === MONTH_DAYS[startMonth - 1]) return String(k);
  }
  throw new Error('올해와 내년 안에 없습니다');
}
function calendarVariant(d) {
  return {
    text: `올해 ${d.month}월 1일은 ${d.weekday}요일입니다. ${d.month}월 달력과 날짜 수, 날짜별 요일이 모두 똑같은 달이 처음으로 다시 오는 때는 몇 개월 후입니까? (단, 올해와 내년의 2월은 모두 28일까지입니다.)`,
    answer: d.answer, unit: '개월', solutionSteps: d.steps, change: d.change,
    solve: () => sameCalendarAfter(d.month)
  };
}

/* ═════════ 원문 데이터 ═════════ */
const O7 = [['나', '+', '다', '라'], ['가', '×', '다', '마'], ['나', '×', '나', '바'], ['나', '×', '다', '사']];
const O18 = { die: { T: 1, B: 6, S: 2, N: 5, E: 3, W: 4 }, way: [[0, 1], [1, 1], [1, 0], [4, 0], [4, 2], [1, 2], [1, 3], [3, 3], [3, 4]] };

/* ───── 22번 숫자 사이에 부호 넣기(열린 답: 예시 답 제시, 맞음·틀림 판정) ───── */
function evaluateSigns(expr) {
  /* 예시 식을 곱셈 먼저 계산하는 독립 계산기 */
  const terms = expr.split(/(?=[+−])/);
  return terms.reduce((sum, term) => {
    const sign = term[0] === '−' ? -1 : 1;
    return sum + sign * term.replace(/^[+−]/, '').split('×').reduce((p, n) => p * Number(n), 1);
  }, 0);
}
function signVariant(d) {
  const row = Array(d.count).fill(String(d.digit)), step = 22, width = 24 + d.count * step + 70;
  const body = row.map((v, i) => text(16 + i * step, 24, v, { size: 18 })).join('') + text(24 + d.count * step, 24, '= ' + d.target, { size: 18, anchor: 'start' });
  const answer = `예) ${d.expr} = ${d.target}`;
  const attached = String(d.digit).repeat(2) + ', ' + String(d.digit).repeat(3);
  return {
    text: `다음 ${d.digit} 사이에 ＋, －, ×를 알맞게 넣어 등식을 완성하세요. 숫자를 붙여 ${attached}처럼 써도 됩니다.`,
    answer, answerContract: { kind: 'text', gradingMode: 'example-answer-right-or-wrong' },
    figure: figure(width, 48, body, `숫자 ${d.digit} ${d.count}개와 계산 결과`),
    solutionSteps: d.steps, change: d.change,
    solve: () => {
      if (!/^[0-9]+([+−×][0-9]+)*$/.test(d.expr)) throw new Error('허용하지 않은 기호');
      if (d.expr.replace(/[^0-9]/g, '') !== row.join('')) throw new Error('숫자 개수나 종류가 다릅니다');
      if (evaluateSigns(d.expr) !== d.target) throw new Error('예시 식의 값 ' + evaluateSigns(d.expr));
      return `예) ${d.expr} = ${evaluateSigns(d.expr)}`;
    }
  };
}

module.exports = {
  round: 3,
  approval: { id: "chat 2026-12-07 middle1-4", approvedAt: "2026-12-07" },
  questions: [
    {
      no: 1, subarea: '우기기(전부 한 종류로 가정)', detailType: '두 가지 요금의 인원 구하기',
      learningPoint: '모두 한 종류라고 가정한 금액과 실제 금액의 차를 한 명당 차액으로 나누기',
      original: {
        hasFigure: true,
        note: '구분/요금 2열 표(어른 1000원, 어린이 450원). 승객 12명, 합 9800원, 어린이 수를 묻는다.',
        solve: () => String(only(range(0, 12).filter(c => c * 450 + (12 - c) * 1000 === 9800)))
      },
      variants: [
        fareVariant({ adult: 1200, child: 700, people: 15, total: 14000 }, {
          text: '입장 요금이 아래와 같은 전시관에 15명이 들어가면서 낸 입장 요금의 합이 14000원이었습니다. 이 중 어린이는 몇 명입니까?', answer: '8',
          steps: ['15명이 모두 어른이라면 요금은 1200×15=18000원입니다.', '실제보다 18000-14000=4000원이 많습니다. 어른 1명을 어린이 1명으로 바꿀 때마다 1200-700=500원씩 줄어듭니다.', '따라서 어린이는 4000÷500=8명입니다.'],
          change: '인원 15명, 요금 1200원/700원, 합계 14000원, 상황을 전시관 입장으로 변경'
        }),
        fareVariant({ adult: 1400, child: 650, people: 20, total: 20500 }, {
          text: '배 요금이 아래와 같은 선착장에서 승객 20명이 타면서 낸 요금의 합이 20500원이었습니다. 승객 중 어린이는 몇 명입니까?', answer: '10',
          steps: ['20명이 모두 어른이라면 요금은 1400×20=28000원입니다.', '실제와의 차는 28000-20500=7500원이고, 한 명을 어린이로 바꿀 때마다 1400-650=750원이 줄어듭니다.', '따라서 어린이는 7500÷750=10명입니다.'],
          change: '인원 20명, 요금 1400원/650원, 합계 20500원'
        }),
        fareVariant({ adult: 1500, child: 800, people: 14, total: 15400, ask: 'adult' }, {
          text: '케이블카 요금이 아래와 같습니다. 승객 14명이 타면서 낸 요금의 합이 15400원이었습니다. 승객 중 어른은 몇 명입니까?', answer: '6',
          steps: ['14명이 모두 어른이라면 요금은 1500×14=21000원입니다.', '실제와의 차는 21000-15400=5600원이므로 어린이는 5600÷(1500-800)=8명입니다.', '따라서 어른은 14-8=6명입니다.'],
          change: '인원 14명, 요금 1500원/800원, 합계 15400원, 마지막에 어른 수를 묻기'
        })
      ]
    },
    {
      no: 2, subarea: '수 만들기', detailType: '숫자를 골라 만드는 세 자리 짝수·홀수의 개수',
      learningPoint: '일의 자리를 먼저 정하고 0이 백의 자리에 올 수 없는 경우를 나누어 세기',
      original: {
        hasFigure: false,
        note: '0,2,3,5,6,7로 만드는 세 자리 짝수의 개수. 숫자를 한 번만 쓰는지 원문에 적혀 있지 않다.',
        solve: () => String(threeDigit([0, 2, 3, 5, 6, 7], false).filter(n => n % 2 === 0).length),
        answerNote: '원문에 "같은 숫자를 여러 번 쓸 수 있는지"가 없어 52개(중복 불가)와 90개(중복 허용) 두 가지로 읽힌다. 기록도 둘 다 인정. 유사문제는 "서로 다른 숫자 3개"로 명시했다.'
      },
      variants: [
        {
          text: '0, 1, 2, 3, 4, 5, 7 중에서 서로 다른 숫자 3개를 골라 만들 수 있는 세 자리 짝수는 모두 몇 개입니까?', answer: '80', unit: '개',
          solutionSteps: ['짝수이므로 일의 자리는 0, 2, 4 중 하나입니다.', '일의 자리가 0이면 백의 자리 6가지, 십의 자리 5가지로 30개입니다.', '일의 자리가 2이면 백의 자리는 0과 2를 뺀 5가지, 십의 자리 5가지로 25개이고, 4일 때도 25개입니다.', '따라서 30+25+25=80개입니다.'],
          solve: () => String(threeDigit([0, 1, 2, 3, 4, 5, 7], false).filter(n => n % 2 === 0).length),
          change: '숫자 7개(0,1,2,3,4,5,7)로 변경, 중복 불가 명시'
        },
        {
          text: '0, 2, 3, 4, 6, 7 중에서 서로 다른 숫자 3개를 골라 만들 수 있는 세 자리 짝수는 모두 몇 개입니까?', answer: '68', unit: '개',
          solutionSteps: ['짝수이므로 일의 자리는 0, 2, 4, 6 중 하나입니다.', '일의 자리가 0이면 백의 자리 5가지, 십의 자리 4가지로 20개입니다.', '일의 자리가 2, 4, 6이면 백의 자리에 0이 올 수 없어 각각 4×4=16개입니다.', '따라서 20+16×3=68개입니다.'],
          solve: () => String(threeDigit([0, 2, 3, 4, 6, 7], false).filter(n => n % 2 === 0).length),
          change: '짝수 숫자가 4개인 숫자 묶음으로 변경'
        },
        {
          text: '0, 1, 2, 5, 7, 8 중에서 서로 다른 숫자 3개를 골라 만들 수 있는 세 자리 홀수는 모두 몇 개입니까?', answer: '48', unit: '개',
          solutionSteps: ['홀수이므로 일의 자리는 1, 5, 7 중 하나입니다.', '일의 자리를 정하면 백의 자리는 0과 이미 쓴 숫자를 뺀 4가지입니다.', '십의 자리는 남은 4가지이므로 한 경우마다 4×4=16개입니다.', '따라서 16×3=48개입니다.'],
          solve: () => String(threeDigit([0, 1, 2, 5, 7, 8], false).filter(n => n % 2 === 1).length),
          change: '짝수 대신 홀수, 숫자 묶음 변경'
        }
      ]
    },
    {
      no: 3, subarea: '나눗셈과 나머지', detailType: '나머지가 가장 큰 세 자리 수 모두 찾기',
      learningPoint: '가장 큰 나머지(나누는 수−1)를 정하고 일의 자리가 맞는 몫을 빠짐없이 찾기',
      original: {
        hasFigure: true,
        note: '식 △△3 ÷ 32 가 별도 줄에 제시. △ 두 칸은 임의의 숫자, "모두 구하시오".',
        solve: () => maxRemainder({ unit: 3, divisor: 32 }),
        answerNote: '【2026-12-07 기록 정답을 223, 383, 543, 703, 863(으)로 고침. 아래는 고치기 전 검토 메모】 기록 정답 213, 533, 853 은 틀림(세 수 모두 나머지가 21). 나머지 31이 되는 수는 223, 383, 543, 703, 863 이다. 손풀이의 32×□+31 계산 오류로 보인다. △△를 같은 숫자로 읽어도 답은 223 하나뿐이라 기록값과 맞지 않는다.'
      },
      variants: [
        { d: { unit: 7, divisor: 36 }, answer: '107, 287, 467, 647, 827', steps: ['36으로 나눌 때 가장 큰 나머지는 35입니다.', '36×(몫)+35의 일의 자리가 7이려면 36×(몫)의 일의 자리가 2이므로 몫의 일의 자리는 2 또는 7입니다.', '세 자리 수가 되는 몫은 2, 7, 12, 17, 22입니다.', '따라서 107, 287, 467, 647, 827입니다.'], change: '□□7÷36 으로 변경' },
        { d: { unit: 1, divisor: 48 }, answer: '191, 431, 671, 911', steps: ['48로 나눌 때 가장 큰 나머지는 47입니다.', '48×(몫)+47의 일의 자리가 1이려면 48×(몫)의 일의 자리가 4이므로 몫의 일의 자리는 3 또는 8입니다.', '세 자리 수가 되는 몫은 3, 8, 13, 18입니다.', '따라서 191, 431, 671, 911입니다.'], change: '□□1÷48 로 변경' },
        { d: { unit: 5, divisor: 42 }, answer: '125, 335, 545, 755, 965', steps: ['42로 나눌 때 가장 큰 나머지는 41입니다.', '42×(몫)+41의 일의 자리가 5이려면 42×(몫)의 일의 자리가 4이므로 몫의 일의 자리는 2 또는 7입니다.', '세 자리 수가 되는 몫은 2, 7, 12, 17, 22입니다.', '따라서 125, 335, 545, 755, 965입니다.'], change: '□□5÷42 로 변경' }
      ].map(v => ({
        text: '다음 나눗셈에서 나머지가 가장 크게 나오는 세 자리 수를 모두 구하세요.', answer: v.answer,
        answerContract: allSet(v.answer.split(', ').length), figure: divisionFigure(v.d), solutionSteps: v.steps, change: v.change + '(빈칸은 □ 로 표시)',
        solve: () => maxRemainder(v.d)
      }))
    },
    {
      no: 4, subarea: '배수 판정', detailType: '자리 조건이 있는 배수 중 가장 작은(큰) 네 자리 수',
      learningPoint: '배수를 두 가지 배수 판정으로 나누고 높은 자리부터 가장 작은(큰) 숫자를 넣기',
      original: {
        hasFigure: false,
        note: '18의 배수 중 백의 자리가 2인 가장 작은 네 자리 수.',
        solve: () => String(range(1000, 9999).find(n => n % 18 === 0 && Math.floor(n / 100) % 10 === 2))
      },
      variants: [
        {
          text: '36으로 나누어떨어지는 수 중에서 백의 자리 숫자가 5인 가장 작은 네 자리 수를 구하세요.', answer: '1512',
          solutionSteps: ['36으로 나누어떨어지려면 4의 배수이면서 9의 배수여야 합니다.', '가장 작게 하려면 천의 자리는 1이고, 백의 자리는 5입니다.', '15□□ 중 각 자리 합이 9의 배수이고 끝 두 자리가 4의 배수인 가장 작은 수는 1512입니다.'],
          solve: () => String(range(1000, 9999).find(n => n % 36 === 0 && String(n)[1] === '5')),
          change: '나누는 수 36, 백의 자리 5'
        },
        {
          text: '45로 나누어떨어지는 수 중에서 백의 자리 숫자가 7인 가장 작은 네 자리 수를 구하세요.', answer: '1710',
          solutionSteps: ['45로 나누어떨어지려면 5의 배수이면서 9의 배수여야 합니다.', '17□□에서 일의 자리는 0 또는 5이고, 각 자리 숫자의 합은 9의 배수입니다.', '일의 자리가 0이면 1710, 5이면 1755이므로 가장 작은 수는 1710입니다.'],
          solve: () => String(range(1000, 9999).find(n => n % 45 === 0 && String(n)[1] === '7')),
          change: '나누는 수 45, 백의 자리 7'
        },
        {
          text: '18로 나누어떨어지는 수 중에서 백의 자리 숫자가 4인 가장 큰 네 자리 수를 구하세요.', answer: '9486',
          solutionSteps: ['18로 나누어떨어지려면 짝수이면서 9의 배수여야 합니다.', '가장 크게 하려면 천의 자리는 9이고, 백의 자리는 4입니다.', '94□□에서 남은 두 자리의 합은 5 또는 14입니다. 십의 자리를 가장 크게 하면서 짝수가 되는 것은 86이므로 9486입니다.'],
          solve: () => String(range(1000, 9999).reverse().find(n => n % 18 === 0 && String(n)[1] === '4')),
          change: '백의 자리 4, 가장 큰 수를 묻기'
        }
      ]
    },
    {
      no: 5, subarea: '방향', detailType: '뒤로 돌기와 반의반 바퀴 돌기 후의 방향',
      learningPoint: '돌 때마다 지금 보는 방향을 기준으로 왼쪽·오른쪽을 차례로 바꾸어 적기',
      original: {
        hasFigure: false,
        note: '서쪽→뒤로 돌기→왼쪽→오른쪽→오른쪽(각 "반의 반바퀴"). 첫 골목 문장에 "반의 바바퀴" 오타가 있다.',
        solve: () => walk('서', ['back', 'left', 'right', 'right']),
        answerNote: '답(남)은 맞음. 원문에 "반의 바바퀴" 오타와 문장 띄어쓰기 오류가 있다.'
      },
      variants: [
        ['북', ['back', 'right', 'right', 'left'], '서쪽', ['오른쪽', '오른쪽', '왼쪽'], ['처음 북쪽에서 뒤로 돌면 남쪽입니다.', '남쪽을 보고 오른쪽으로 돌면 서쪽, 다시 오른쪽으로 돌면 북쪽입니다.', '북쪽을 보고 왼쪽으로 돌면 서쪽입니다.']],
        ['남', ['back', 'right', 'left', 'right'], '동쪽', ['오른쪽', '왼쪽', '오른쪽'], ['처음 남쪽에서 뒤로 돌면 북쪽입니다.', '북쪽을 보고 오른쪽으로 돌면 동쪽, 다시 왼쪽으로 돌면 북쪽입니다.', '북쪽을 보고 오른쪽으로 돌면 동쪽입니다.']],
        ['동', ['back', 'right', 'left', 'right'], '북쪽', ['오른쪽', '왼쪽', '오른쪽'], ['처음 동쪽에서 뒤로 돌면 서쪽입니다.', '서쪽을 보고 오른쪽으로 돌면 북쪽, 다시 왼쪽으로 돌면 서쪽입니다.', '서쪽을 보고 오른쪽으로 돌면 북쪽입니다.']]
      ].map(([start, turns, answer, words, steps]) => ({
        text: `${start}쪽으로 걷던 A가 도서관에 가기 위해 뒤로 돌아서 걸었습니다. 첫 번째 골목에서 ${words[0]}으로 반의반 바퀴 돌아 걷다가, 두 번째 골목에서 ${words[1]}으로 반의반 바퀴 돌아 걸었습니다. 또 세 번째 골목에서 ${words[2]}으로 반의반 바퀴 돌아 걸었습니다. A는 동서남북 중 어느 방향으로 걷고 있습니까?`,
        answer, answerContract: { kind: 'text' }, solutionSteps: steps, change: `출발 방향 ${start}쪽, 회전 순서 ${words.join('-')}`,
        solve: () => walk(start, turns)
      }))
    },
    {
      no: 6, subarea: '일의 양', detailType: '함께 한 시간을 혼자 하는 시간으로 바꾸기',
      learningPoint: '함께 일한 시간 동안 다른 사람이 한 양을 혼자 일하는 시간으로 바꾸어 더하기',
      original: {
        hasFigure: false,
        note: '종이학 500마리, 어제 혼자 6시간, 오늘 친구와 4시간, 오늘 두 사람이 접은 수는 같음, 혼자면 몇 시간.',
        solve: () => aloneHours({ total: 500, alone: 6, together: 4, otherTimes: 1 })
      },
      variants: [
        {
          text: 'A는 종이학 680마리를 접으려고 합니다. 어제는 혼자서 7시간 동안 접고, 오늘은 친구와 함께 5시간 동안 접어서 680마리를 모두 접었습니다. 오늘 A와 친구가 접은 종이학의 수가 같다면, 680마리를 A 혼자 모두 접으면 몇 시간이 걸립니까? (단, 한 시간에 접는 종이학의 수는 일정합니다.)', answer: '17', unit: '시간',
          solutionSteps: ['오늘 5시간 동안 친구가 접은 수는 A가 접은 수와 같으므로, A가 5시간 동안 접는 수와 같습니다.', '따라서 A 혼자서는 7+5+5=17시간이 걸립니다.'],
          solve: () => aloneHours({ total: 680, alone: 7, together: 5, otherTimes: 1 }), change: '680마리, 어제 7시간, 함께 5시간'
        },
        {
          text: 'A는 종이꽃 420송이를 만들려고 합니다. 어제는 혼자서 5시간 동안 만들고, 오늘은 친구 B, C와 함께 3시간 동안 만들어서 420송이를 모두 만들었습니다. 오늘 세 사람이 만든 종이꽃의 수가 각각 같다면, 420송이를 A 혼자 모두 만들면 몇 시간이 걸립니까? (단, 한 시간에 만드는 종이꽃의 수는 일정합니다.)', answer: '14', unit: '시간',
          solutionSteps: ['B와 C가 오늘 만든 수는 각각 A가 3시간 동안 만드는 수와 같습니다.', '따라서 A 혼자서는 어제 5시간에 오늘 몫 3+3+3=9시간을 더해 5+9=14시간이 걸립니다.'],
          solve: () => aloneHours({ total: 420, alone: 5, together: 3, otherTimes: 2 }), change: '함께한 사람을 2명으로, 420송이, 5시간+3시간'
        },
        {
          text: 'A는 종이별 690개를 접으려고 합니다. 어제는 혼자서 8시간 동안 접고, 오늘은 친구와 함께 5시간 동안 접어서 690개를 모두 접었습니다. 오늘 친구가 접은 종이별의 수가 A가 접은 수의 2배라면, 690개를 A 혼자 모두 접으면 몇 시간이 걸립니까? (단, 한 시간에 접는 종이별의 수는 일정합니다.)', answer: '23', unit: '시간',
          solutionSteps: ['오늘 A가 5시간 동안 접은 수의 2배를 친구가 접었으므로, 친구 몫은 A가 10시간 동안 접는 수입니다.', '따라서 A 혼자서는 8+5+10=23시간이 걸립니다.'],
          solve: () => aloneHours({ total: 690, alone: 8, together: 5, otherTimes: 2 }), change: '친구가 접은 수를 2배로 변경, 8시간+5시간'
        }
      ]
    },
    {
      no: 7, subarea: '복면산', detailType: '식 조건을 만족하는 서로 다른 한 자리 수',
      learningPoint: '같은 수를 두 번 곱한 식처럼 가능한 수가 적은 조건부터 정해 나가기',
      original: {
        hasFigure: true,
        note: '조건 상자: ㉠ ㉯+㉰=㉱, ㉡ ㉮×㉰=㉲, ㉢ ㉯×㉯=㉳, ㉣ ㉯×㉰=㉴. 가와 마를 묻는다.',
        solve: () => ruleSolve(O7, ['가', '마'])
      },
      variants: [
        ruleVariant({
          rules: [['가', '+', '나', '라'], ['가', '×', '다', '마'], ['다', '×', '다', '바'], ['가', '+', '바', '사']], answer: '가=3, 마=6',
          steps: ['㉢에서 다×다가 다른 한 자리 수가 되려면 다는 2 또는 3입니다.', '다=3이면 바=9이고 ㉣의 사가 서로 다른 한 자리 수가 될 수 없으므로 다=2, 바=4입니다.', '마=가×2, 사=가+4가 서로 다른 한 자리 수가 되는지 살피면 가=3일 때 마=6, 사=7입니다.', '남은 수로 나=5, 라=8이 되어 모든 조건이 맞으므로 가=3, 마=6입니다.'],
          change: '㉢을 다×다, ㉣을 가+바로 변경'
        }),
        ruleVariant({
          rules: [['가', '+', '나', '라'], ['나', '×', '다', '마'], ['나', '×', '나', '바'], ['가', '+', '바', '사']], answer: '가=5, 마=6',
          steps: ['㉢에서 나는 2 또는 3입니다. 나=3이면 바=9이고 ㉣의 사가 서로 다른 한 자리 수가 될 수 없으므로 나=2, 바=4입니다.', '㉡에서 마=2×다이므로 서로 다른 수가 되려면 다=3, 마=6입니다.', '라=가+2, 사=가+4가 남은 수가 되려면 가=5이고 라=7, 사=9입니다.', '따라서 가=5, 마=6입니다.'],
          change: '㉡을 나×다, ㉣을 가+바로 변경'
        }),
        ruleVariant({
          rules: [['가', '+', '나', '라'], ['가', '×', '다', '마'], ['나', '×', '나', '바'], ['가', '×', '나', '사']], answer: '가=2, 마=8',
          steps: ['㉢에서 나는 2 또는 3입니다.', '나=2이면 바=4이고 ㉣에서 가=3, 사=6, ㉠에서 라=5인데, 이때 ㉡을 만족하는 다가 없습니다.', '나=3이면 바=9이고 가=2, 사=6, 라=5입니다.', '㉡에서 마=2×다가 남은 수가 되려면 다=4, 마=8이므로 가=2, 마=8입니다.'],
          change: '㉣을 가×나로 변경'
        })
      ]
    },
    {
      no: 8, subarea: '도형 배열 규칙', detailType: 'ㄱ자로 늘어나는 두 모양의 개수 차',
      learningPoint: '한 겹씩 늘어나는 ㄱ자 모양을 두 겹씩 묶어 두 모양의 개수 차 찾기',
      original: {
        hasFigure: true,
        note: '2×2, 3×3, 4×4, 5×5 네 단계 + "……". 왼쪽 아래 한 칸이 ○, 바깥 ㄱ자 겹이 □, ○ 순으로 번갈아 놓임. 25번째의 □와 ○ 개수 차.',
        solve: () => { const c = stageCells(25, 'circle'); return String(Math.abs(c.length - 2 * c.filter(x => x.shape === 'circle').length)); }
      },
      variants: [
        stageVariant({
          n: 36, first: 'square', corner: 'BL', answer: '37',
          steps: ['왼쪽 아래 칸부터 한 겹의 칸 수는 1, 3, 5, 7, …이고 겹마다 □와 ○가 번갈아 놓입니다.', '36번째 모양은 37겹입니다. 이웃한 두 겹씩 묶으면 개수 차가 2개씩입니다.', '18묶음의 차 36개에 맨 첫 겹 □ 1개가 더 있으므로 차는 37개입니다.'],
          change: '시작 칸의 모양을 □로 바꾸고 36번째를 묻기'
        }),
        stageVariant({
          n: 47, first: 'circle', corner: 'BR', answer: '48',
          steps: ['오른쪽 아래 칸부터 한 겹의 칸 수는 1, 3, 5, 7, …이고 겹마다 ○와 □가 번갈아 놓입니다.', '47번째 모양은 48겹입니다. 두 겹씩 묶으면 묶음마다 □가 2개 더 많습니다.', '48÷2=24묶음이므로 차는 2×24=48개입니다.'],
          change: 'ㄱ자가 왼쪽 위로 늘어나게 배치를 뒤집고 47번째를 묻기'
        }),
        stageVariant({
          n: 53, first: 'square', corner: 'TL', answer: '54',
          steps: ['왼쪽 위 칸부터 한 겹의 칸 수는 1, 3, 5, 7, …이고 겹마다 □와 ○가 번갈아 놓입니다.', '53번째 모양은 54겹입니다. 두 겹씩 묶으면 묶음마다 ○가 2개 더 많습니다.', '54÷2=27묶음이므로 차는 2×27=54개입니다.'],
          change: '시작 칸을 왼쪽 위로, 첫 모양을 □로 바꾸고 53번째를 묻기'
        })
      ]
    },
    {
      no: 9, subarea: '시계', detailType: '주어진 시간 동안 두 바늘이 직각인 횟수',
      learningPoint: '한 시간에 두 번을 기준으로 3시·9시 앞뒤에서 겹쳐 세지 않게 확인하기',
      original: {
        hasFigure: false,
        note: '오전 3시부터 같은 날 오후 2시까지 직각 횟수(11시간). 시작 3시 정각이 직각.',
        solve: () => rightAngles(3, 14)
      },
      variants: [
        angleVariant({
          label: '오전 1시부터 같은 날 오후 4시까지', from: 1, to: 16, answer: '27',
          steps: ['오전 1시부터 오후 4시까지는 15시간이고, 보통 한 시간에 2번 직각이 됩니다.', '2시대, 8시대에는 직각이 1번뿐입니다(3시, 9시 정각은 다음 시간대에 셉니다). 이 기간에는 오전 2시대, 오전 8시대, 오후 2시대가 있습니다.', '15×2-3=27번입니다.'],
          change: '시간 범위를 오전 1시~오후 4시로 변경'
        }),
        angleVariant({
          label: '오전 5시부터 같은 날 오후 9시까지', from: 5, to: 21, answer: '30',
          steps: ['오전 5시부터 오후 9시까지는 16시간이므로 우선 16×2=32번입니다.', '이 중 오전 8시대, 오후 2시대, 오후 8시대는 1번씩이므로 3번을 뺍니다(3시, 9시 정각은 다음 시간대에 셉니다).', '마지막 오후 9시 정각은 직각이므로 1번을 더해 32-3+1=30번입니다.'],
          change: '끝 시각이 직각인 오전 5시~오후 9시로 변경'
        }),
        angleVariant({
          label: '오전 9시부터 같은 날 오후 10시까지', from: 9, to: 22, answer: '24',
          steps: ['오전 9시부터 오후 10시까지는 13시간이고, 9시 정각도 직각이므로 셉니다.', '2시대와 8시대에는 직각이 1번뿐인데, 이 기간에는 오후 2시대와 오후 8시대가 있습니다.', '13×2-2=24번입니다.'],
          change: '시작 시각이 직각인 오전 9시~오후 10시로 변경'
        })
      ]
    },
    {
      no: 10, subarea: '쌓기나무 색칠', detailType: '계단 모양에서 세 면이 칠해진 쌓기나무',
      learningPoint: '층마다 같은 위치에 있는 쌓기나무의 칠해진 면을 확인해 세 면인 것만 세기',
      original: {
        hasFigure: true,
        note: '바닥 6×6, 뒤쪽 모서리로 모이며 6×6·5×5·…·1×1 층이 쌓인 계단 모양(앞 가장자리 높이 1, 윗면 36개 모두 보임). 바닥 제외, 뒤쪽 보이지 않는 면도 겉면.',
        solve: () => paintedCount({ a: 6, b: 6 }, 3)
      },
      variants: [
        stairVariant({
          a: 7, b: 7, answer: '18',
          steps: ['윗면과 옆면 두 개가 드러나 세 면이 칠해지는 것은 각 층의 앞 모서리, 왼쪽 끝, 오른쪽 끝 쌓기나무입니다.', '맨 위의 1개짜리 층은 다섯 면이 칠해지므로 제외합니다.', '한 층에 3개씩 아래 6개 층이 있으므로 3×6=18개입니다.'],
          change: '바닥 7×7, 7층'
        }),
        stairVariant({
          a: 8, b: 6, answer: '16',
          steps: ['아래 5개 층은 각 층의 앞 모서리, 왼쪽 끝, 오른쪽 끝 쌓기나무가 세 면씩 칠해져 3×5=15개입니다.', '맨 위층은 쌓기나무 3개가 한 줄이며, 양 끝은 네 면, 가운데 1개는 세 면이 칠해집니다.', '따라서 15+1=16개입니다.'],
          change: '바닥을 직사각형 8×6 으로 변경(맨 위층이 3개 한 줄)'
        }),
        stairVariant({
          a: 8, b: 8, answer: '21',
          steps: ['윗면과 옆면 두 개가 드러나는 것은 각 층의 앞 모서리, 왼쪽 끝, 오른쪽 끝 쌓기나무입니다.', '맨 위의 1개짜리 층은 다섯 면이 칠해지므로 제외합니다.', '아래 7개 층에 3개씩 있으므로 3×7=21개입니다.'],
          change: '바닥 8×8, 8층'
        })
      ]
    },
    {
      no: 11, subarea: '도형 세기', detailType: '두 직사각형을 붙인 모눈의 사각형 수',
      learningPoint: '두 직사각형 부분의 사각형을 각각 세고 겹쳐 센 부분을 한 번 빼기',
      original: {
        hasFigure: true,
        note: '아래 2줄은 가로 12칸, 그 위 2줄은 오른쪽 7칸. 전체 4줄.',
        solve: () => countRectangles({ width: 12, low: 2, tall: 7, extra: 2, side: 'right' })
      },
      variants: [
        gridVariant({
          width: 11, low: 2, tall: 6, extra: 2, side: 'right', answer: '345',
          steps: ['아래 2줄 11칸의 직사각형에는 사각형이 66×3=198개 있습니다.', '오른쪽 6칸×4줄의 직사각형에는 21×10=210개 있습니다.', '두 번 센 오른쪽 아래 6칸×2줄의 사각형은 21×3=63개입니다.', '따라서 198+210-63=345개입니다.'],
          change: '아래 11칸, 높은 부분 6칸'
        }),
        gridVariant({
          width: 10, low: 2, tall: 6, extra: 3, side: 'right', answer: '417',
          steps: ['아래 2줄 10칸의 직사각형에는 55×3=165개 있습니다.', '오른쪽 6칸×5줄의 직사각형에는 21×15=315개 있습니다.', '겹쳐 센 6칸×2줄에는 21×3=63개 있습니다.', '따라서 165+315-63=417개입니다.'],
          change: '아래 10칸, 높은 부분 6칸에 3줄 추가'
        }),
        gridVariant({
          width: 9, low: 3, tall: 5, extra: 2, side: 'left', answer: '405',
          steps: ['아래 3줄 9칸의 직사각형에는 45×6=270개 있습니다.', '왼쪽 5칸×5줄의 직사각형에는 15×15=225개 있습니다.', '겹쳐 센 5칸×3줄에는 15×6=90개 있습니다.', '따라서 270+225-90=405개입니다.'],
          change: '높은 부분을 왼쪽으로 옮기고 아래 3줄 9칸'
        })
      ]
    },
    {
      no: 12, subarea: '시계', detailType: '빠르거나 느린 시계가 다시 맞는 때',
      learningPoint: '틀린 시간이 12시간만큼 쌓여야 다시 맞는다는 점을 이용해 걸리는 날수 구하기',
      original: {
        hasFigure: false,
        note: '매시간 2분 빨리 가는 시계, 12시에 맞춤, 다시 맞는 것은 며칠 후("몇 칠" 표기).',
        solve: () => daysUntilRight(4)
      },
      variants: [
        clockVariant({ label: '3분씩 빨리', half: 6, answer: '10', steps: ['시계가 12시간(720분)만큼 더 가면 다시 정확한 시각을 가리킵니다.', '720÷3=240시간이 걸립니다.', '240÷24=10일 후입니다.'], change: '매시간 3분 빠름' }),
        clockVariant({ label: '5분씩 늦게', half: -10, answer: '6', steps: ['시계가 12시간(720분)만큼 늦어지면 다시 정확한 시각을 가리킵니다.', '720÷5=144시간이 걸립니다.', '144÷24=6일 후입니다.'], change: '매시간 5분 늦음' }),
        clockVariant({ label: '1분 30초씩 빨리', half: 3, answer: '20', steps: ['12시간(720분)만큼 더 가야 다시 맞습니다.', '2시간에 3분씩 빨라지므로 720÷3=240번, 즉 480시간이 걸립니다.', '480÷24=20일 후입니다.'], change: '매시간 1분 30초 빠름' })
      ]
    },
    {
      no: 13, subarea: '복면산', detailType: '나눗셈 세로식 복면산',
      learningPoint: '나누는 수와 몫의 곱에서 일의 자리를 먼저 맞추고 세로식 칸 수로 확인하기',
      original: {
        hasFigure: true,
        note: '나누는 수 가나(2칸), 몫 나가(3·4열 위), 나뉠 수 4칸, 첫 곱 3칸(1~3열), 다음 줄 □□1(2~4열), 둘째 곱 3칸, 나머지 0.',
        solve: () => longDivisionSums({ lead: '', unit: 1, distinct: true }),
        answerNote: '가와 나가 서로 다르다는 말이 없다. (가,나)=(7,3) 또는 (3,7)이면 합 10(기록과 일치)이지만, 가=나=9(9801÷99=99)도 칸 모양을 모두 만족해 합 18이 가능하다. 원문 검산 값 10 은 가≠나로 놓은 것이다.'
      },
      variants: [
        longDivisionVariant({
          lead: 3, unit: 4, answer: '11',
          steps: ['나뉠 수는 (가나)×(나가)이고 일의 자리가 4이므로 가×나의 일의 자리는 4입니다.', '이 조건에 맞는 두 숫자 중 곱이 3000대인 것은 38×83=3154입니다.', '3154÷38=83을 세로식으로 확인하면 304, 114, 나머지 0으로 모든 칸이 맞습니다.', '따라서 가+나=3+8=11입니다.'],
          change: '주어진 숫자를 4로 바꾸고 나뉠 수의 천의 자리 3을 제시'
        }),
        longDivisionVariant({
          lead: 5, unit: 8, answer: '14',
          steps: ['나뉠 수의 일의 자리가 8이므로 가×나의 일의 자리는 8입니다.', '이 조건에 맞는 곱 (가나)×(나가) 중 5000대인 것은 68×86=5848입니다.', '5848÷68=86의 세로식은 544, 408, 나머지 0으로 모든 칸이 맞습니다.', '따라서 가+나=6+8=14입니다.'],
          change: '주어진 숫자 8, 나뉠 수의 천의 자리 5'
        }),
        longDivisionVariant({
          lead: 4, unit: 5, answer: '12',
          steps: ['나뉠 수의 일의 자리가 5이므로 가×나의 일의 자리는 5입니다.', '한 숫자는 5, 다른 숫자는 홀수이며, 곱이 4000대인 것은 57×75=4275입니다.', '4275÷57=75의 세로식은 399, 285, 나머지 0으로 모든 칸이 맞습니다.', '따라서 가+나=5+7=12입니다.'],
          change: '주어진 숫자 5, 나뉠 수의 천의 자리 4'
        })
      ]
    },
    {
      no: 14, subarea: '곱이 가장 큰 식', detailType: '(세 자리 수)×(네 자리 수)의 곱 최대',
      learningPoint: '큰 숫자를 높은 자리에 놓고 두 수의 차가 작아지도록 번갈아 배치하기',
      original: {
        hasFigure: true,
        note: '숫자 카드 3,4,5,6,7,8,9 한 줄. 곱이 가장 클 때의 세 자리 수.',
        solve: () => String(bestProduct([3, 4, 5, 6, 7, 8, 9])[0])
      },
      variants: [
        cardVariant({ digits: [1, 2, 3, 4, 5, 6, 7], ask: 0, answer: '742', steps: ['가장 높은 자리에 7과 6을 나누어 놓습니다.', '두 수의 차가 작아지도록 7 쪽에 4, 6 쪽에 5를 놓고, 이어서 2와 3을 같은 방법으로 놓습니다.', '남은 1은 네 자리 수의 일의 자리에 놓으면 742×6531이므로 세 자리 수는 742입니다.'], change: '카드를 1~7로 변경' }),
        cardVariant({ digits: [2, 3, 4, 5, 6, 8, 9], ask: 0, answer: '953', steps: ['가장 높은 자리에 9와 8을 놓습니다.', '차가 작아지도록 9 쪽에 5, 8 쪽에 6을 놓고, 다음은 9 쪽에 3, 8 쪽에 4를 놓습니다.', '남은 2를 네 자리 수 끝에 놓으면 953×8642이므로 세 자리 수는 953입니다.'], change: '카드를 2,3,4,5,6,8,9로 변경' }),
        cardVariant({ digits: [1, 2, 4, 5, 6, 7, 8], ask: 1, answer: '7641', steps: ['가장 높은 자리에 8과 7을 놓습니다.', '차가 작아지도록 8 쪽에 5, 7 쪽에 6을 놓고, 다음은 8 쪽에 2, 7 쪽에 4를 놓습니다.', '남은 1을 뒤에 놓으면 852×7641이므로 네 자리 수는 7641입니다.'], change: '카드를 1,2,4,5,6,7,8로 바꾸고 네 자리 수를 묻기' })
      ]
    },
    {
      no: 15, subarea: '배열 규칙', detailType: '누름 못 수로 색종이 수 구하기',
      learningPoint: '가로·세로 누름 못 수가 색종이 수보다 하나씩 많다는 규칙 이용하기',
      original: {
        hasFigure: true,
        note: '첫째 1장(못 4), 둘째 2×2(못 9), 셋째 3×3(못 16). 겹친 가려진 변은 점선. 못 225개일 때 색종이 수.',
        solve: () => sheetsFor({ extraCols: 0, tacks: 225 })
      },
      variants: [
        tackVariant({ extraCols: 0, tacks: 121, answer: '100', steps: ['누름 못은 4=2×2, 9=3×3, 16=4×4개로 늘어납니다.', '121=11×11이므로 한 줄에 못이 11개입니다.', '색종이는 한 줄에 10장씩 10줄이므로 100장입니다.'], change: '못 121개' }),
        tackVariant({ extraCols: 0, tacks: 289, answer: '256', steps: ['누름 못의 수는 (한 줄의 색종이 수+1)을 두 번 곱한 값입니다.', '289=17×17이므로 한 줄에 색종이가 16장입니다.', '16×16=256장입니다.'], change: '못 289개' }),
        tackVariant({ extraCols: 1, tacks: 240, answer: '210', steps: ['누름 못은 3×2=6, 4×3=12, 5×4=20개로, 한 가로줄의 못이 한 세로줄의 못보다 1개 많습니다.', '240=16×15이므로 한 가로줄에 16개, 한 세로줄에 15개입니다.', '색종이는 가로 15장, 세로 14장이므로 15×14=210장입니다.'], change: '가로가 1장 더 긴 직사각형으로 늘어나는 배열, 못 240개' })
      ]
    },
    {
      no: 16, subarea: '표 읽기', detailType: '삼각형 거리표에서 끝 역까지의 거리',
      learningPoint: '표의 각 칸이 어느 두 역 사이인지 읽어 수직선에 이어 붙이기',
      original: {
        hasFigure: true,
        note: '서울역·종각·동대문·청량리·석계 5역 계단형 표. 서울-종각 2.1, 서울-동대문 ♥, 종각-동대문 2.5, 서울-청량리 7.8, 동대문-석계 7.6. ♥와 7.8은 답에 필요 없다.',
        solve: () => lineDistance({ given: [[1, 0, 21], [2, 1, 25], [3, 0, 78], [4, 2, 76]] }),
        answerNote: '답 12.2는 맞음. 표의 ♥ 표시는 질문에서 쓰이지 않아 유사문제 표에는 빈칸으로 두었다.'
      },
      variants: [
        distanceVariant({ names: ['햇살역', '구름역', '바람역', '단비역', '노을역'], given: [[1, 0, 18], [2, 1, 27], [3, 0, 69], [4, 2, 88]], answer: '13.3', steps: ['햇살역-구름역 1.8km, 구름역-바람역 2.7km, 바람역-노을역 8.8km는 겹치지 않고 이어집니다.', '1.8+2.7+8.8=13.3km입니다.'], change: '역 이름과 거리 변경' }),
        distanceVariant({ names: ['솔숲역', '호수역', '언덕역', '들꽃역', '바다역'], given: [[2, 0, 50], [3, 1, 57], [3, 2, 23], [4, 3, 52]], answer: '12.5', steps: ['솔숲역-언덕역 5.0km, 언덕역-들꽃역 2.3km, 들꽃역-바다역 5.2km를 차례로 잇습니다.', '5.0+2.3+5.2=12.5km입니다.'], change: '주어지는 칸의 위치를 바꿈' }),
        distanceVariant({ names: ['새싹역', '단풍역', '눈꽃역', '별빛역', '은하역'], given: [[2, 0, 51], [2, 1, 27], [3, 0, 87], [4, 1, 118]], answer: '14.2', steps: ['단풍역-은하역은 11.8km이므로 새싹역-단풍역의 거리를 알면 됩니다.', '새싹역-단풍역은 5.1-2.7=2.4km입니다.', '따라서 2.4+11.8=14.2km입니다.'], change: '겹치는 구간을 한 번 빼야 하는 배치로 변경' })
      ]
    },
    {
      no: 17, subarea: '길이', detailType: '팽팽하게 연결한 고리의 전체 길이',
      learningPoint: '전체 길이를 안쪽 지름의 개수와 양 끝의 고리 두께로 나누어 계산하기',
      original: {
        hasFigure: true,
        note: '고리 1개 치수 그림(안 5.6cm, 바깥 7.2cm)과 이어진 고리 7개 + "……". 32개 연결.',
        solve: () => chainLength({ inner: 56, outer: 72, count: 32 })
      },
      variants: [
        ringVariant({ inner: 48, outer: 64, count: 25, answer: '121.6', steps: ['고리의 두께는 (6.4-4.8)÷2=0.8cm입니다.', '길이는 안쪽 지름 25개에 양 끝 두께 2개를 더한 것입니다.', '4.8×25+0.8×2=120+1.6=121.6cm입니다.'], change: '지름 4.8/6.4cm, 25개' }),
        ringVariant({ inner: 35, outer: 45, count: 48, answer: '169', steps: ['고리의 두께는 (4.5-3.5)÷2=0.5cm입니다.', '안쪽 지름 48개와 양 끝 두께를 더합니다.', '3.5×48+0.5×2=168+1=169cm입니다.'], change: '지름 3.5/4.5cm, 48개' }),
        ringVariant({ inner: 62, outer: 78, count: 40, answer: '249.6', steps: ['고리의 두께는 (7.8-6.2)÷2=0.8cm입니다.', '안쪽 지름 40개와 양 끝 두께를 더합니다.', '6.2×40+0.8×2=248+1.6=249.6cm입니다.'], change: '지름 6.2/7.8cm, 40개' })
      ]
    },
    {
      no: 18, subarea: '주사위 굴리기', detailType: '정해진 길로 굴린 정육면체의 바닥면',
      learningPoint: '한 번 굴릴 때마다 바닥으로 오는 면을 마주 보는 면 관계로 차례로 적기',
      original: {
        hasFigure: true,
        note: '윗면1·앞면2·오른쪽3·왼쪽4·뒤5·바닥6. 5×5 판, 시작 (1열,2행) 초록칸 6, 다음 칸에 3 표시. 경로: 오1, 위1, 오3, 아래2, 왼3, 아래1, 오2, 아래1(총 14번).',
        solve: () => { const b = rollBottoms(O18); return String(b[b.length - 1]); }
      },
      variants: [
        dieVariant({
          die: { T: 2, B: 5, S: 3, N: 4, E: 1, W: 6 }, way: [[0, 3], [1, 3], [1, 4], [4, 4], [4, 2], [1, 2], [1, 1], [3, 1], [3, 0]], second: { cell: [1, 3], dx: 9, dy: -5 }, answer: '4',
          steps: ['마주 보는 면은 2와 5, 3과 4, 1과 6입니다.', '화살표를 따라 한 칸씩 굴리며 바닥면을 적으면 1, 3, 2, 4, 5, 1, 2, 4, 5, 3, 6, 5, 1, 4입니다.', '마지막 ㉮ 칸에서 바닥에 닿는 숫자는 4입니다.'],
          change: '정육면체의 숫자 방향, 출발 칸, 경로 변경'
        }),
        dieVariant({
          die: { T: 4, B: 3, S: 5, N: 2, E: 6, W: 1 }, way: [[4, 1], [3, 1], [3, 0], [0, 0], [0, 2], [3, 2], [3, 3], [1, 3], [1, 4]], second: { cell: [3, 1], dx: -9, dy: -5 }, answer: '5',
          steps: ['마주 보는 면은 4와 3, 5와 2, 6과 1입니다.', '화살표를 따라 바닥면을 적으면 1, 2, 4, 5, 3, 1, 4, 5, 3, 2, 6, 3, 1, 5입니다.', '따라서 ㉮에서 바닥에 닿는 숫자는 5입니다.'],
          change: '오른쪽에서 출발해 왼쪽으로 먼저 구르는 경로, 숫자 방향 변경'
        }),
        dieVariant({
          die: { T: 3, B: 4, S: 1, N: 6, E: 2, W: 5 }, way: [[0, 1], [1, 1], [1, 0], [3, 0], [3, 2], [0, 2], [0, 4], [3, 4]], second: { cell: [1, 1], dx: 9, dy: 5 }, answer: '6',
          steps: ['마주 보는 면은 3과 4, 1과 6, 2와 5입니다.', '화살표를 따라 바닥면을 적으면 2, 6, 3, 1, 2, 6, 3, 1, 4, 5, 3, 1, 4, 6입니다.', '따라서 ㉮에서 바닥에 닿는 숫자는 6입니다.'],
          change: '정육면체의 숫자 방향과 경로 변경'
        })
      ]
    },
    {
      no: 19, subarea: '달력', detailType: '여러 달 뒤 날짜의 요일',
      learningPoint: '달마다 날수를 7로 나눈 나머지를 더해 요일 이동하기',
      original: {
        hasFigure: false,
        note: '3월 1일 화요일, 8월 26일의 요일. "8월 27일까지 1031 공부"는 답에 필요 없는 설명.',
        solve: () => weekdayAfter({ from: 3, weekday: '화', month: 8, day: 26 })
      },
      variants: [
        dateVariant({ from: 4, weekday: '목', month: 9, day: 27, answer: '월요일', text: 'A는 4월 1일부터 9월 28일까지 줄넘기를 하였습니다. 4월 1일이 목요일이라면 9월 27일은 무슨 요일입니까?', steps: ['4월부터 8월까지의 날수는 30, 31, 30, 31, 31일입니다.', '4월 1일에서 9월 27일까지는 153+26=179일 뒤입니다.', '179를 7로 나눈 나머지는 4이므로 목요일에서 4일 뒤인 월요일입니다.'], change: '4월 1일 목요일 → 9월 27일' }),
        dateVariant({ from: 5, weekday: '수', month: 10, day: 20, answer: '일요일', text: 'A는 5월 1일부터 10월 21일까지 일기를 썼습니다. 5월 1일이 수요일이라면 10월 20일은 무슨 요일입니까?', steps: ['5월부터 9월까지의 날수는 31+30+31+31+30=153일입니다.', '5월 1일에서 10월 20일까지는 153+19=172일 뒤입니다.', '172를 7로 나눈 나머지는 4이므로 수요일에서 4일 뒤인 일요일입니다.'], change: '5월 1일 수요일 → 10월 20일' }),
        dateVariant({ from: 3, weekday: '월', month: 12, day: 11, answer: '토요일', text: 'A는 3월 1일부터 12월 12일까지 화분에 물 주기 당번을 맡았습니다. 3월 1일이 월요일이라면 12월 11일은 무슨 요일입니까?', steps: ['3월부터 11월까지의 날수를 더하면 275일입니다.', '3월 1일에서 12월 11일까지는 275+10=285일 뒤입니다.', '285를 7로 나눈 나머지는 5이므로 월요일에서 5일 뒤인 토요일입니다.'], change: '3월 1일 월요일 → 12월 11일' })
      ]
    },
    {
      no: 20, subarea: '수의 합', detailType: '숫자로 만든 모든 세 자리 수의 합',
      learningPoint: '각 자리에 숫자가 몇 번씩 나오는지 세어 자릿값별로 합하기',
      original: {
        hasFigure: false,
        note: '0,1,3,5,7,9로 만드는 세 자리 수의 합. 중복 사용 여부가 원문에 없다.',
        solve: () => String(threeDigit([0, 1, 3, 5, 7, 9], true).reduce((s, n) => s + n, 0)),
        answerNote: '기록 98250은 같은 숫자를 여러 번 쓰는 경우의 값. 원문에 그 말이 없으며, 서로 다른 숫자만 쓰면 54400이다(2번은 반대로 중복 불가를 기본 답으로 기록). 유사문제는 중복 허용을 명시했다.'
      },
      variants: [
        sumVariant({ digits: [0, 2, 4, 6, 8], answer: '54400', steps: ['백의 자리에는 0이 올 수 없으므로 2, 4, 6, 8이 각각 5×5=25번씩 나옵니다.', '십의 자리와 일의 자리에는 2, 4, 6, 8이 각각 4×5=20번씩 나옵니다.', '합은 20×25×100+20×20×10+20×20=54400입니다.'], change: '숫자 0,2,4,6,8, 중복 허용 명시' }),
        sumVariant({ digits: [0, 1, 2, 3, 4, 5], answer: '58950', steps: ['백의 자리에는 1~5가 각각 6×6=36번씩 나옵니다.', '십의 자리와 일의 자리에는 1~5가 각각 5×6=30번씩 나옵니다.', '합은 15×36×100+15×30×10+15×30=58950입니다.'], change: '숫자 0~5' }),
        sumVariant({ digits: [0, 3, 4, 7, 8, 9], answer: '121830', steps: ['백의 자리에는 3, 4, 7, 8, 9가 각각 36번씩 나옵니다.', '십의 자리와 일의 자리에는 각각 30번씩 나옵니다.', '3+4+7+8+9=31이므로 31×36×100+31×30×10+31×30=121830입니다.'], change: '숫자 0,3,4,7,8,9' })
      ]
    },
    {
      no: 21, subarea: '최단 경로', detailType: '막힌 곳이 있는 모눈길의 최단 경로',
      learningPoint: '막힌 교차점을 빼고 각 교차점까지 오는 길의 수를 차례로 더하기',
      original: {
        hasFigure: true,
        note: '칸 수가 위에서부터 3,3,5,6,3인 모눈. 가는 왼쪽 위, 나는 넷째 줄 아래 오른쪽 끝. 왼쪽 1·2번째 세로선의 3~5번째 가로선 교차점이 검은 타원에 가려짐.',
        solve: () => shortestPaths({ widths: [3, 3, 5, 6, 3], blockX: [0, 1], blockY: [2, 3, 4] }),
        answerNote: '검은 타원의 뜻이 지문에 없다(지나갈 수 없는 곳으로 보고 78, 기록과 일치). 인쇄 손상처럼 보일 수 있어 원문 확인 권장. 유사문제는 "검게 칠한 곳은 지나갈 수 없다"를 명시했다.'
      },
      variants: [
        roadVariant({ widths: [4, 4, 5, 6, 3], blockX: [0, 1], blockY: [2, 3, 4], answer: '103', steps: ['검게 칠한 곳의 교차점은 지나갈 수 없습니다.', '가에서부터 각 교차점에 왼쪽과 위에서 오는 길의 수를 더해 적습니다.', '나의 바로 왼쪽까지 69가지, 바로 위까지 34가지이므로 69+34=103가지입니다.'], change: '위쪽 두 줄과 셋째 줄의 칸 수 변경' }),
        roadVariant({ widths: [3, 5, 5, 6, 4], blockX: [1, 2], blockY: [2, 3], answer: '65', steps: ['막힌 교차점을 제외하면 왼쪽 가장자리와 오른쪽으로 돌아가는 두 갈래 길이 생깁니다.', '각 교차점에 왼쪽과 위에서 오는 길의 수를 더해 적습니다.', '나의 바로 왼쪽까지 41가지, 바로 위까지 24가지이므로 41+24=65가지입니다.'], change: '막힌 곳을 안쪽으로 옮겨 양쪽으로 돌아가게 하고 칸 수 변경' }),
        roadVariant({ widths: [4, 4, 6, 6, 3], blockX: [2, 3], blockY: [1, 2], answer: '31', steps: ['막힌 교차점에는 0을 두고 길을 셉니다.', '각 교차점에 왼쪽과 위에서 오는 길의 수를 차례로 더합니다.', '나의 바로 왼쪽까지 24가지, 바로 위까지 7가지이므로 24+7=31가지입니다.'], change: '막힌 곳을 위쪽 가운데로 옮기고 칸 수 변경' })
      ]
    },
    {
      no: 22, subarea: '식 만들기', detailType: '4 사이에 부호를 넣어 등식 만들기',
      learningPoint: '목표에 가까운 큰 수를 붙여 만든 뒤 남은 값을 4의 묶음으로 채우기',
      original: {
        hasFigure: true,
        note: '4가 14개 나열되고 "=1996". +, −, × 를 넣으며, 붙여서 444, 44 처럼 쓰는 풀이가 전제된다.',
        answerNote: '답이 여러 개인 열린 문제다(기록 444×4+44×4+4×4+4×4+4+4+4 = 1996 은 성립, 4가 14개). 원문에 숫자를 붙여 써도 된다는 말이 없어 유사문제 지문에는 넣었다. 원장 결정: 예시 답을 보여 주고 맞음·틀림만 판정한다.'
      },
      variants: [
        signVariant({ digit: 4, count: 14, target: 2004, expr: '444×4+44×4+4×4+4×4+4×4+4', steps: ['2004에 가까운 큰 곱을 먼저 만듭니다. 444×4=1776이고 남는 값은 228입니다.', '44×4=176을 만들면 남는 값은 52이고, 남은 4는 7개입니다.', '4×4+4×4+4×4+4=52이므로 444×4+44×4+4×4+4×4+4×4+4=2004입니다. 다른 바른 식도 맞습니다.'], change: '목표를 2004로 변경' }),
        signVariant({ digit: 5, count: 13, target: 2560, expr: '555×5−55×5+5×5+5×5+5+5', steps: ['555×5=2775는 2560보다 215 큽니다.', '55×5=275를 빼면 2500이고, 남는 값은 60, 남은 5는 6개입니다.', '5×5+5×5+5+5=60이므로 555×5−55×5+5×5+5×5+5+5=2560입니다. 다른 바른 식도 맞습니다.'], change: '숫자 5를 13개, 목표 2560' }),
        signVariant({ digit: 3, count: 15, target: 1500, expr: '333×3+333+33×3+33+33+3', steps: ['333×3=999와 333을 더하면 1332이고 남는 값은 168입니다.', '33×3=99를 더하면 남는 값은 69이고, 남은 3은 5개입니다.', '33+33+3=69이므로 333×3+333+33×3+33+33+3=1500입니다. 다른 바른 식도 맞습니다.'], change: '숫자 3을 15개, 목표 1500' })
      ]
    },
    {
      no: 23, subarea: '큰 수의 덧셈', detailType: '같은 숫자로 된 수의 합에서 한 자리 숫자',
      learningPoint: '일의 자리부터 숫자의 개수와 받아올림을 차례로 계산하기',
      original: {
        hasFigure: true,
        note: '상자 안 식 8+88+888+8888+……+888888888888(8이 12개). 만의 자리.',
        solve: () => placeDigit({ digit: 8, count: 12, place: 4 })
      },
      variants: [
        repdigitVariant({ digit: 7, count: 11, place: 4, placeName: '만', answer: '5', steps: ['일의 자리는 7이 11개이므로 77, 7을 쓰고 7을 올립니다.', '십의 자리는 7×10+7=77, 백의 자리는 7×9+7=70, 천의 자리는 7×8+7=63입니다.', '만의 자리는 7×7+6=55이므로 만의 자리 숫자는 5입니다.'], change: '7로 된 수 11개' }),
        repdigitVariant({ digit: 6, count: 13, place: 5, placeName: '십만', answer: '4', steps: ['일의 자리는 6×13=78, 십의 자리는 6×12+7=79, 백의 자리는 6×11+7=73입니다.', '천의 자리는 6×10+7=67, 만의 자리는 6×9+6=60입니다.', '십만의 자리는 6×8+6=54이므로 숫자는 4입니다.'], change: '6으로 된 수 13개, 십만의 자리' }),
        repdigitVariant({ digit: 5, count: 13, place: 6, placeName: '백만', answer: '9', steps: ['일의 자리부터 65, 66, 61, 56으로 받아올림을 계산합니다.', '만의 자리는 5×9+5=50, 십만의 자리는 5×8+5=45입니다.', '백만의 자리는 5×7+4=39이므로 숫자는 9입니다.'], change: '5로 된 수 13개, 백만의 자리' })
      ]
    },
    {
      no: 24, subarea: '수열의 합', detailType: '2배씩 커지는 수의 합',
      learningPoint: '작은 개수의 합을 해 보고 마지막 수의 2배에서 첫 수를 뺀 규칙 찾기',
      original: {
        hasFigure: true,
        note: '상자 안 식 2+4+8+16+32+……+524288+1048576, 1048576이 20번째 수.',
        solve: () => { let s = 0; for (let i = 1; i <= 20; i++) s += 2 ** i; return String(s); }
      },
      variants: [
        doubleVariant({ first: 3, count: 18, answer: '786429', steps: ['3+6=12-3, 3+6+12=24-3처럼 합은 마지막 수의 2배에서 3을 뺀 값입니다.', '18번째 수는 393216입니다.', '393216×2-3=786429입니다.'], change: '3부터 시작, 18번째까지' }),
        doubleVariant({ first: 5, count: 16, answer: '327675', steps: ['5+10=20-5, 5+10+20=40-5처럼 합은 마지막 수의 2배에서 5를 뺀 값입니다.', '16번째 수는 163840입니다.', '163840×2-5=327675입니다.'], change: '5부터 시작, 16번째까지' }),
        doubleVariant({ first: 4, count: 18, answer: '1048572', steps: ['4+8=16-4, 4+8+16=32-4처럼 합은 마지막 수의 2배에서 4를 뺀 값입니다.', '18번째 수는 524288입니다.', '524288×2-4=1048572입니다.'], change: '4부터 시작, 18번째까지' })
      ]
    },
    {
      no: 25, subarea: '도형 세기', detailType: '층 쌓기 모양의 크고 작은 직육면체 수',
      learningPoint: '직육면체의 맨 위층이 어디인지에 따라 나누고 바닥 사각형 수를 곱하기',
      original: {
        hasFigure: true,
        note: '아래 5×5, 가운데 3×3, 위 1개로 층마다 가운데에 맞춘 3층.',
        solve: () => countCuboids([[5, 5], [3, 3], [1, 1]])
      },
      variants: [
        pyramidVariant({ layers: [[6, 6], [4, 4], [2, 2]], answer: '668', steps: ['직육면체를 맨 위가 몇 층인지에 따라 나눕니다. 바닥 모양은 그 맨 위층의 사각형 중 하나입니다.', '6×6의 사각형은 441개, 4×4는 100개, 2×2는 9개입니다.', '맨 위가 1층, 2층, 3층일 때 높이를 고르는 방법은 각각 1, 2, 3가지입니다.', '441+100×2+9×3=668개입니다.'], change: '층을 6×6, 4×4, 2×2 로 변경' }),
        pyramidVariant({ layers: [[5, 6], [3, 4], [1, 2]], answer: '444', steps: ['5×6 층의 사각형은 15×21=315개, 3×4 층은 6×10=60개, 1×2 층은 3개입니다.', '2층까지 닿는 것은 높이가 2가지, 3층까지 닿는 것은 3가지입니다.', '315+60×2+3×3=444개입니다.'], change: '바닥을 5×6 직사각형으로 변경' }),
        pyramidVariant({ layers: [[7, 5], [5, 3], [3, 1]], answer: '618', steps: ['7×5 층의 사각형은 28×15=420개, 5×3 층은 15×6=90개, 3×1 층은 6개입니다.', '2층까지 닿는 것은 높이가 2가지, 3층까지 닿는 것은 3가지입니다.', '420+90×2+6×3=618개입니다.'], change: '바닥을 7×5 직사각형으로 변경' })
      ]
    },
    {
      no: 26, subarea: '조건에 맞는 수 세기', detailType: '특정 숫자가 들어간 수를 지우고 남는 개수',
      learningPoint: '지우지 않고 남는 숫자만으로 만들 수 있는 수를 자리 수별로 세기',
      original: {
        hasFigure: false,
        note: '1~200에서 2, 6, 0이 들어간 수를 차례로 지움.',
        solve: () => String(range(1, 200).filter(n => !/[260]/.test(String(n))).length)
      },
      variants: [
        eraseVariant({ last: 300, erase: [3, 7, 0], answer: '154', steps: ['3, 7, 0이 없는 수에는 1, 2, 4, 5, 6, 8, 9의 7개 숫자만 쓸 수 있습니다.', '한 자리 수 7개, 두 자리 수 7×7=49개입니다.', '세 자리 수는 백의 자리가 1 또는 2이므로 2×49=98개입니다.', '7+49+98=154개입니다.'], change: '1~300, 지우는 숫자 3,7,0' }),
        eraseVariant({ last: 500, erase: [4, 8, 0], answer: '203', steps: ['남길 수에 쓸 수 있는 숫자는 1, 2, 3, 5, 6, 7, 9의 7개입니다.', '한 자리 수 7개, 두 자리 수 49개입니다.', '세 자리 수는 백의 자리가 1, 2, 3이고 500은 지워지므로 3×49=147개입니다.', '7+49+147=203개입니다.'], change: '1~500, 지우는 숫자 4,8,0' }),
        eraseVariant({ last: 400, erase: [4, 7, 2], answer: '146', steps: ['4, 7, 2를 뺀 숫자는 0, 1, 3, 5, 6, 8, 9입니다.', '한 자리 수는 0을 뺀 6개, 두 자리 수는 6×7=42개입니다.', '세 자리 수는 백의 자리가 1 또는 3이므로 2×7×7=98개이고, 400은 지워집니다.', '6+42+98=146개입니다.'], change: '1~400, 0은 남는 숫자가 되도록 4,7,2를 지움' })
      ]
    },
    {
      no: 27, subarea: '나이', detailType: '태어난 때의 나이를 기준으로 한 세 형제 나이',
      learningPoint: '막내가 태어난 때의 나이를 ①로 놓고 모두 같은 햇수만큼 늘어나는 관계 쓰기',
      original: {
        hasFigure: false,
        note: '큰형 12살 때 막내=둘째의 절반, 막내가 태어날 때 큰형=둘째의 3배, 지금 합 45, 6년 후 막내.',
        solve: () => youngestLater({ bigAge: 12, part: 2, times: 3, sum: 45, after: 6 })
      },
      variants: [
        ageVariant({ bigAge: 15, part: 2, partName: '절반', times: 4, sum: 48, after: 5, answer: '16', steps: ['막내가 태어날 때 둘째를 ①살, 큰형을 ④살이라 합니다.', '큰형이 15살일 때 막내는 15-④살, 둘째는 15-③살이고 둘째가 막내의 2배이므로 ①=3입니다.', '그때 나이는 15, 6, 3살로 합이 24살입니다. 지금 합 48살까지 (48-24)÷3=8년이 지났습니다.', '지금 막내는 11살이므로 5년 후에는 16살입니다.'], change: '큰형 15살, 4배, 합 48, 5년 후' }),
        ageVariant({ bigAge: 20, part: 2, partName: '절반', times: 3, sum: 62, after: 4, answer: '18', steps: ['막내가 태어날 때 둘째를 ①살, 큰형을 ③살이라 합니다.', '큰형이 20살일 때 막내는 20-③살, 둘째는 20-②살이므로 ①=5입니다.', '그때 나이는 20, 10, 5살로 합이 35살입니다. (62-35)÷3=9년이 지났습니다.', '지금 막내는 14살이므로 4년 후에는 18살입니다.'], change: '큰형 20살, 합 62, 4년 후' }),
        ageVariant({ bigAge: 15, part: 3, partName: '1/3', times: 2, sum: 51, after: 9, answer: '20', steps: ['막내가 태어날 때 둘째를 ①살, 큰형을 ②살이라 합니다.', '큰형이 15살일 때 막내는 15-②살, 둘째는 15-①살이고 둘째가 막내의 3배이므로 ①=6입니다.', '그때 나이는 15, 9, 3살로 합이 27살입니다. (51-27)÷3=8년이 지났습니다.', '지금 막내는 11살이므로 9년 후에는 20살입니다.'], change: '절반을 1/3로, 2배, 합 51, 9년 후' })
      ]
    },
    {
      no: 28, subarea: '자리 배치', detailType: '가로·세로줄이 겹치지 않게 서로 다른 돌 놓기',
      learningPoint: '돌을 하나씩 놓으며 같은 가로줄·세로줄을 지우고 남는 칸 수를 곱하기',
      original: {
        hasFigure: true,
        note: '3×3 빈 네모칸, 서로 다른 바둑돌 A, B, C, 각 가로줄·세로줄에 하나씩.',
        solve: () => placeStones({ rows: 3, cols: 3, closed: [], stones: ['A', 'B', 'C'] }),
        answerNote: '【2026-12-07 기록 정답을 36가지(으)로 고침. 아래는 고치기 전 검토 메모】 기록 정답 18가지는 틀림. 자리 모양 6가지 × 돌의 순서 6가지 = 36가지다(A 9칸 × B 4칸 × C 1칸 = 36). 손풀이 6+6+6 은 누락이 있다.'
      },
      variants: [
        boardVariant({
          rows: 3, cols: 4, closed: [], stones: ['A', 'B', 'C'], answer: '144',
          text: '아래 그림과 같이 12개의 네모칸이 있습니다. A, B, C 3개의 서로 다른 바둑돌을 네모칸에 넣는데, 각 가로줄에는 바둑돌이 하나씩 있고 같은 세로줄에는 바둑돌이 2개 이상 있지 않게 하려고 합니다. 모두 몇 가지 방법으로 넣을 수 있습니까?',
          steps: ['A를 넣을 칸은 12가지입니다.', 'B는 A와 다른 가로줄, 다른 세로줄이어야 하므로 2×3=6가지입니다.', 'C는 남은 가로줄 1개와 세로줄 2개 중에서 2가지입니다.', '12×6×2=144가지입니다.'],
          change: '3×4 판으로 변경'
        }),
        boardVariant({
          rows: 3, cols: 3, closed: [], stones: ['흰', '검', '검'], answer: '18',
          text: '아래 그림과 같이 9개의 네모칸이 있습니다. 흰 바둑돌 1개와 똑같은 검은 바둑돌 2개를 네모칸에 넣는데, 각 가로줄과 세로줄에 바둑돌이 하나씩만 있게 하려고 합니다. 모두 몇 가지 방법으로 넣을 수 있습니까?',
          steps: ['흰 바둑돌을 넣을 칸은 9가지입니다.', '흰 바둑돌의 가로줄과 세로줄을 지우면 네 칸이 남고, 검은 돌 2개를 서로 다른 줄에 놓는 방법은 2가지입니다.', '검은 돌끼리는 구별하지 않으므로 9×2=18가지입니다.'],
          change: '서로 다른 돌 3개를 흰 1개·같은 검은 2개로 변경'
        }),
        boardVariant({
          rows: 3, cols: 3, closed: [[0, 0]], stones: ['A', 'B', 'C'], answer: '24',
          text: '아래 그림과 같은 네모칸에 A, B, C 3개의 서로 다른 바둑돌을 넣으려고 합니다. 색칠한 칸에는 넣을 수 없고, 각 가로줄과 세로줄에 바둑돌이 하나씩만 있게 넣는 방법은 모두 몇 가지입니까?',
          steps: ['돌의 종류를 생각하지 않으면 각 줄에 하나씩인 자리 모양은 6가지입니다.', '이 중 색칠한 모서리 칸을 쓰는 2가지를 빼면 4가지입니다.', '각 자리에 A, B, C를 넣는 순서는 6가지이므로 4×6=24가지입니다.'],
          change: '넣을 수 없는 칸 1개 추가'
        })
      ]
    },
    {
      no: 29, subarea: '추와 저울', detailType: '가장 적은 추로 무게 만들기',
      learningPoint: '큰 추부터 쓰는 방법과 반대쪽 접시에 올려 빼는 방법을 비교하기',
      original: {
        hasFigure: false,
        note: '1,5,25,100g 추 각 3개, 양팔 저울로 257g, 가장 적게 쓸 때 추별 개수.',
        solve: () => fewestWeights({ weights: [1, 5, 25, 100], each: 3, target: 257 })
      },
      variants: [
        weightVariant({ weights: [1, 5, 25, 100], each: 3, target: 162, answer: '100g 1개, 25g 2개, 5g 2개, 1g 2개', steps: ['큰 추부터 쓰면 162=100+25×2+5×2+1×2입니다.', '이때 추는 7개입니다.', '양쪽 접시에 나누어 올려 빼는 방법을 살펴도 7개보다 적게 만들 수 없으므로 100g 1개, 25g 2개, 5g 2개, 1g 2개입니다.'], change: '무게 162g' }),
        weightVariant({ weights: [1, 10, 50, 100], each: 3, target: 273, answer: '100g 2개, 50g 1개, 10g 2개, 1g 3개', steps: ['큰 추부터 쓰면 273=100×2+50+10×2+1×3입니다.', '이때 추는 8개입니다.', '300g에서 빼는 방법 등을 살펴도 더 적게 만들 수 없으므로 100g 2개, 50g 1개, 10g 2개, 1g 3개입니다.'], change: '추 종류 1,10,50,100g, 무게 273g' }),
        weightVariant({ weights: [1, 4, 16, 64], each: 3, target: 233, answer: '64g 3개, 16g 2개, 4g 2개, 1g 1개', steps: ['큰 추부터 쓰면 233=64×3+16×2+4×2+1입니다.', '이때 추는 8개입니다.', '반대쪽 접시에 올려 빼는 방법을 살펴도 더 적게 만들 수 없으므로 64g 3개, 16g 2개, 4g 2개, 1g 1개입니다.'], change: '추 종류 1,4,16,64g, 무게 233g' })
      ]
    },
    {
      no: 30, subarea: '달력', detailType: '달력 모양이 다시 같아지는 달',
      learningPoint: '1일의 요일 이동과 그 달의 날수가 모두 같은 달을 차례로 찾기',
      original: {
        hasFigure: false,
        note: '올해 3월 1일 월요일, 3월 달력과 날짜·요일이 일치하는 때는 몇 개월 후.',
        solve: () => sameCalendarAfter(3),
        answerNote: '기록 17은 "31일까지 있는 달"이고 "내년이 평년"일 때만 성립(손풀이 전제). 원문에 연도·윤년 정보가 없어 내년이 윤년이면 14개월, 날수를 따지지 않고 1~30일의 요일만 보면 8개월로도 읽힌다. 유사문제는 날수 조건과 평년 조건을 명시했다.'
      },
      variants: [
        calendarVariant({ month: 4, weekday: '일', answer: '17', steps: ['4월은 30일이므로 1일이 일요일이면서 30일까지인 달을 찾습니다.', '달의 날수를 7로 나눈 나머지만큼 1일의 요일이 밀립니다. 3개월 뒤 7월 1일도 일요일이지만 31일까지 있어 다릅니다.', '차례로 계산하면 다음 해 9월 1일이 일요일이고 30일까지입니다.', '따라서 17개월 후입니다.'], change: '4월(30일) 기준' }),
        calendarVariant({ month: 5, weekday: '토', answer: '8', steps: ['5월은 31일이므로 1일이 토요일이면서 31일까지인 달을 찾습니다.', '6월부터 다음 해 1월까지 날수의 나머지만큼 1일의 요일을 옮깁니다.', '다음 해 1월 1일이 토요일이고 31일까지이므로 8개월 후입니다.'], change: '5월 1일 토요일 기준' }),
        calendarVariant({ month: 10, weekday: '금', answer: '9', steps: ['10월은 31일이므로 1일이 금요일이면서 31일까지인 달을 찾습니다.', '6개월 뒤인 다음 해 4월 1일도 금요일이지만 30일까지라 다릅니다.', '다음 해 7월 1일이 금요일이고 31일까지이므로 9개월 후입니다.'], change: '10월 1일 금요일 기준, 해를 넘겨 2월을 지남' })
      ]
    }
  ]
};
