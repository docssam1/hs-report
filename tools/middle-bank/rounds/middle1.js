'use strict';
/* 중급 1회 유사문제 원고. 원문 번호를 직접 보고 확인한 구조를 original.note 에 적었다.
   그림과 solve() 는 같은 데이터 상수에서 만든다. */
const L = require('../lib');
const { figure, line, rect, circle, polygon, path, text, arrow, grid, cards, digit, permutations, product, range, only } = L;

const CIRCLED = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫', '⑬', '⑭'];
const sum = list => list.reduce((a, b) => a + b, 0);
const WEEK = ['일', '월', '화', '수', '목', '금', '토'];
const MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };

/* 7획 숫자. 1은 원문처럼 칸 가운데에 두 획으로 그린다. */
function segDigit(x, y, value, seg, o = {}) {
  if (value === 1) {
    const stroke = { width: o.width || 3 };
    return line(x + seg / 2, y, x + seg / 2, y + seg - 1.5, stroke) + line(x + seg / 2, y + seg + 1.5, x + seg / 2, y + 2 * seg, stroke);
  }
  return digit(x, y, value, seg, o);
}
/* 획 모양을 뒤집었을 때 어떤 숫자가 되는지(검산용). 없으면 null */
function flipDigit(value, kind) {
  const maps = {
    left: { a: 'a', b: 'f', f: 'b', c: 'e', e: 'c', d: 'd', g: 'g' },      /* 옆 거울 */
    below: { a: 'd', d: 'a', b: 'c', c: 'b', f: 'e', e: 'f', g: 'g' },     /* 아래 거울 */
    turn: { a: 'd', d: 'a', b: 'e', e: 'b', c: 'f', f: 'c', g: 'g' }       /* 180도 돌리기 */
  }[kind];
  const key = s => s.split('').sort().join('');
  /* 1 은 가운데 세로획이라 어느 쪽으로 뒤집어도 1 */
  if (value === 1) return 1;
  const turned = key(SEG[value].split('').map(c => maps[c]).join(''));
  const hit = Object.keys(SEG).map(Number).find(d => d !== 1 && key(SEG[d]) === turned);
  return hit === undefined ? null : hit;
}

/* ---------- 1번: 모눈 속 직사각형 ---------- */
function q1(spec) {
  const { cols, rows, dot, spade } = spec, c = 38;
  const body = grid(5, 5, cols, rows, c, { stroke: '#555' }) +
    circle(5 + (dot[0] - 0.5) * c, 5 + (dot[1] - 0.5) * c, 9, { fill: '#d9706a', stroke: '#d9706a' }) +
    text(5 + (spade[0] - 0.5) * c, 5 + (spade[1] - 0.5) * c, '♠', { size: 24, fill: '#a58a4c' });
  return figure(cols * c + 10, rows * c + 10, body, `가로 ${cols}칸, 세로 ${rows}칸 모눈. ●은 왼쪽에서 ${dot[0]}번째, 위에서 ${dot[1]}번째 칸, ♠은 왼쪽에서 ${spade[0]}번째, 위에서 ${spade[1]}번째 칸`);
}
function q1Count({ cols, rows, dot, spade }) {
  let n = 0;
  for (let x1 = 1; x1 <= cols; x1++) for (let x2 = x1; x2 <= cols; x2++)
    for (let y1 = 1; y1 <= rows; y1++) for (let y2 = y1; y2 <= rows; y2++) {
      const has = p => p[0] >= x1 && p[0] <= x2 && p[1] >= y1 && p[1] <= y2;
      if (has(dot) && !has(spade)) n++;
    }
  return String(n);
}
const Q1 = [
  { cols: 5, rows: 3, dot: [3, 2], spade: [4, 1] },
  { cols: 4, rows: 4, dot: [2, 3], spade: [3, 1] },
  { cols: 5, rows: 4, dot: [3, 2], spade: [2, 4] }
];
const q1Variant = (spec, steps, answer, change) => ({
  text: '아래 도형에서 ●은 포함하고 ♠은 포함하지 않는 크고 작은 직사각형은 모두 몇 개입니까?',
  answer, unit: '개', solutionSteps: steps, figure: q1(spec), solve: () => q1Count(spec), change
});

/* ---------- 2번: 숫자를 붙여 만든 수 ---------- */
const q2Solve = (d, gap) => String(only(range(10, 99).filter(n => Number(`${n}${d}`) - Number(`${d}${n}`) === gap)));

/* ---------- 3번: 기호 세 개 ---------- */
function q3Figure(a, b, s) {
  const rows = [`㉠ ÷ ㉡ ÷ ㉢ = ${a}`, `㉠ ÷ ㉡ × ㉢ = ${b}`, `㉡ + ㉢ = ${s}`];
  const body = rect(4, 4, 222, 112, { rx: 10, stroke: '#999' }) + rows.map((r, i) => text(30, 30 + i * 30, r, { anchor: 'start', size: 19 })).join('');
  return figure(230, 120, body, rows.join(', '));
}
function q3Solve(a, b, s) {
  const hits = [];
  for (let y = 1; y < s; y++) {
    const z = s - y;
    for (let x = 1; x <= 3000; x++) if (x / y / z === a && (x / y) * z === b) hits.push([x, y, z]);
  }
  const [x, y, z] = only(hits);
  return `㉠=${x}, ㉡=${y}, ㉢=${z}`;
}
const triple = (a, b, s, answer, steps, change) => ({
  text: '㉠, ㉡, ㉢이 나타내는 수를 각각 구하시오.', answer,
  answerContract: { kind: 'ordered-triple', order: ['㉠', '㉡', '㉢'] },
  solutionSteps: steps, figure: q3Figure(a, b, s), solve: () => q3Solve(a, b, s), change
});

/* ---------- 4번: 삼각형 수 규칙 ---------- */
/* 각 삼각형 [위, 왼쪽 아래, 오른쪽 아래, 가운데] */
function q4Figure(list) {
  let body = '';
  list.forEach(([t, l, r, c], i) => {
    const x = i * 105;
    const P = [[x + 52, 18], [x + 19, 78], [x + 85, 78]];
    body += polygon(P, { stroke: '#777' });
    P.forEach((p, k) => { body += circle(p[0], p[1], 15, { fill: '#f2d3d0', stroke: '#8a6a68' }) + text(p[0], p[1], [t, l, r][k]); });
    body += text(x + 52, 58, c === null ? '㉠' : c, { size: c === null ? 17 : 15 });
  });
  return figure(420, 98, body, '삼각형 네 개. ' + list.map(([t, l, r, c]) => `위 ${t}, 왼쪽 ${l}, 오른쪽 ${r}, 가운데 ${c === null ? '㉠' : c}`).join(' / '));
}
function q4Solve(list) {
  const ops = [(a, b) => a + b, (a, b) => a - b, (a, b) => a * b, (a, b) => a / b];
  const found = new Set();
  const examples = list.filter(v => v[3] !== null), target = list.find(v => v[3] === null);
  permutations([0, 1, 2]).forEach(([i, j, k]) => ops.forEach(f => ops.forEach(g => {
    const rule = v => g(f(v[i], v[j]), v[k]);
    if (examples.every(v => rule(v) === v[3])) found.add(rule(target));
  })));
  return String(only([...found], '규칙으로 정해지는 값'));
}
const q4Variant = (list, answer, steps, change) => ({
  text: '규칙을 찾아 ㉠에 알맞은 수를 구하시오.', answer, solutionSteps: steps, figure: q4Figure(list), solve: () => q4Solve(list), change
});

/* ---------- 5·11번: 수 카드 ---------- */
const cardRow = values => figure(values.length * 44, 52, cards(5, 5, values), '수 카드 ' + values.join(', '));
const threeDigit = (values, test) => range(100, 999).filter(n => {
  const d = String(n).split('').map(Number);
  return new Set(d).size === 3 && d.every(v => values.includes(v)) && test(n);
});
const q5Variant = (values, answer, steps, change) => ({
  text: '다음 수 카드 중에서 3장을 한 번씩만 사용하여 세 자리 수를 만들려고 합니다. 만들 수 있는 수 중에서 4로 나누어떨어지는 수는 몇 개입니까?',
  answer, unit: '개', solutionSteps: steps, figure: cardRow(values),
  solve: () => String(threeDigit(values, n => n % 4 === 0).length), change
});
const q11Variant = (values, d, q, particle, answer, steps, change) => ({
  text: `수 카드를 한 번씩만 사용하여 세 자리 수를 만들었습니다. 이 세 자리 수를 ${d}${particle} 나누었을 때, 몫이 ${q}이고 나머지가 생긴다고 할 때 가능한 수는 몇 개일까요?`,
  answer, unit: '개', solutionSteps: steps, figure: cardRow(values),
  solve: () => String(threeDigit(values, n => Math.floor(n / d) === q && n % d !== 0).length), change
});

/* ---------- 6번: 빠르게 가는 시계 ---------- */
const clockText = minutes => {
  const h = Math.floor(minutes / 60) % 24, m = minutes % 60;
  return `${h < 12 ? '오전' : '오후'} ${h % 12 === 0 ? 12 : h % 12}시${m ? ` ${m}분` : ''}`;
};
function q6Solve(fast, startHour, shownMinutes) {
  const start = startHour * 60, target = shownMinutes - start, hits = [];
  for (let real = 0; real <= 24 * 60; real++) if (real * (60 + fast) === target * 60) hits.push(real);
  return clockText(start + only(hits));
}
const q6Variant = (fast, startHour, shown, shownMinutes, answer, steps, change) => ({
  text: `한 시간에 ${fast}분씩 빠르게 가는 시계를 오늘 오전 ${startHour}시에 정확히 맞추어 놓았습니다. 이 시계가 오늘 ${shown}를 가리키고 있을 때, 실제 시각을 구하시오.`,
  answer, answerContract: { kind: 'clock-time', format: '오전/오후 시 분' }, solutionSteps: steps,
  solve: () => q6Solve(fast, startHour, shownMinutes), change
});

/* ---------- 7번: 달력 ---------- */
function q7Figure(year, first) {
  const w = 38, h = 24, x0 = 5, y0 = 30;
  let body = rect(110, 4, 56, 20, { rx: 4, fill: '#dbe7ee', stroke: '#dbe7ee' }) + text(138, 14, '1월', { size: 14 });
  body += rect(x0, y0, 7 * w, h, { fill: '#cfe2ee', stroke: '#7ea6bd' });
  const rows = Math.ceil((first + 31) / 7);
  for (let c = 0; c <= 7; c++) body += line(x0 + c * w, y0, x0 + c * w, y0 + (rows + 1) * h, { stroke: '#7ea6bd', width: 1 });
  for (let r = 0; r <= rows + 1; r++) body += line(x0, y0 + r * h, x0 + 7 * w, y0 + r * h, { stroke: '#7ea6bd', width: 1 });
  const color = c => (c === 0 ? '#c0392b' : c === 6 ? '#1f5fa8' : '#111');
  WEEK.forEach((d, c) => { body += text(x0 + c * w + w / 2, y0 + h / 2, d, { size: 13, fill: color(c) }); });
  for (let day = 1; day <= 31; day++) {
    const cell = first + day - 1;
    body += text(x0 + (cell % 7) * w + w / 2, y0 + (Math.floor(cell / 7) + 1) * h + h / 2, day, { size: 14, fill: color(cell % 7) });
  }
  return figure(7 * w + 10, y0 + (rows + 1) * h + 5, body, `${year}년 1월 달력. 1일은 ${WEEK[first]}요일, 31일까지`);
}
function q7Solve(year, first, month, day) {
  if (new Date(Date.UTC(year, 0, 1)).getUTCDay() !== first) throw new Error(`${year}년 1월 1일 요일이 달력 그림과 다릅니다`);
  return WEEK[new Date(Date.UTC(year, month - 1, day)).getUTCDay()] + '요일';
}
const q7Variant = (year, first, month, day, label, answer, steps, change) => ({
  text: `${year}년 1월의 달력은 아래와 같습니다. 올해 ${month}월 ${day}일 ${label} 무슨 요일일까요?`,
  answer, answerContract: { kind: 'text' }, solutionSteps: steps, figure: q7Figure(year, first),
  solve: () => q7Solve(year, first, month, day), change
});

/* ---------- 8번: 윗접시 저울과 구슬 ---------- */
/* 저울 = [왼쪽 접시, 오른쪽 접시, 더 무거운 쪽 'L'|'R'] */
function q8Figure(scales) {
  const W = 142;
  let body = '';
  scales.forEach(([left, right, heavy], i) => {
    const cx = i * W + W / 2, cy = 84, dy = heavy === 'L' ? 10 : -10;
    const ends = [[cx - 40, cy + dy], [cx + 40, cy - dy]];
    body += polygon([[cx - 46, 128], [cx - 36, 106], [cx + 36, 106], [cx + 46, 128]], { fill: '#d9e2ea', stroke: '#667' });
    body += rect(cx - 5, cy - 4, 10, 26, { fill: '#c3ccd4', stroke: '#667' });
    body += line(ends[0][0], ends[0][1], ends[1][0], ends[1][1], { width: 4, stroke: '#7d93a8' }) + circle(cx, cy, 3, { fill: '#333' });
    [left, right].forEach((beads, side) => {
      const [x, y] = ends[side], panY = y - 12;
      body += line(x, y, x, panY, { width: 3, stroke: '#667' }) + line(x - 29, panY, x + 29, panY, { width: 3, stroke: '#445' });
      const spots = beads.length === 4
        ? [[-9.5, -30], [9.5, -30], [-9.5, -11], [9.5, -11]]
        : [[-19, -11], [0, -11], [19, -11]];
      beads.forEach((b, k) => {
        const bx = x + spots[k][0], by = panY + spots[k][1];
        body += circle(bx, by, 9.2, { fill: '#cfe0ee', stroke: '#456' }) + text(bx, by, b, { size: 11 });
      });
    });
  });
  return figure(W * 3, 132, body, scales.map(([l, r, h], i) => `${i + 1}번 저울: 왼쪽 ${l.join(',')} / 오른쪽 ${r.join(',')}, ${h === 'L' ? '왼쪽' : '오른쪽'}이 내려감`).join('; '));
}
function q8Heaviest(scales) {
  const hits = new Set();
  for (let big = 1; big <= 10; big++) for (let mid = 1; mid <= 10; mid++) {
    if (big === mid) continue;
    const w = n => (n === big ? 18 : n === mid ? 13 : 8);
    if (scales.every(([l, r, h]) => (h === 'L' ? sum(l.map(w)) > sum(r.map(w)) : sum(l.map(w)) < sum(r.map(w))))) hits.add(big);
  }
  return String(only([...hits], '가장 무거운 구슬'));
}
const q8Variant = (scales, answer, steps, change) => ({
  text: '1부터 10까지의 수가 적힌 구슬이 있습니다. 구슬은 8g짜리 8개, 13g짜리 1개, 18g짜리 1개입니다. 같은 번호의 구슬은 무게가 모두 같을 때, 가장 무거운 구슬에 적힌 수를 쓰시오.',
  answer, solutionSteps: steps, figure: q8Figure(scales), solve: () => q8Heaviest(scales), change
});

/* ---------- 9번: 둘씩 잰 몸무게 ---------- */
const PAIRS = [['A', 'B', 'A와 B'], ['C', 'B', 'C와 B'], ['A', 'C', 'A와 C']];
function q9Figure(totals) {
  let body = '';
  totals.forEach((v, i) => {
    const x = 10 + i * 110;
    body += rect(x, 6, 90, 82, { rx: 12, fill: '#dce6f4', stroke: '#8aa0c4' });
    body += rect(x + 18, 14, 54, 24, { rx: 3, fill: '#fff', stroke: '#8aa0c4' }) + text(x + 45, 26, `${v}kg`, { size: 15 });
    body += text(x + 45, 104, PAIRS[i][2], { size: 14 });
  });
  return figure(330, 116, body, totals.map((v, i) => `${PAIRS[i][2]}: ${v}kg`).join(', '));
}
function q9Solve(totals) {
  const hits = [];
  for (let a = 1; a < 200; a++) for (let b = 1; b < 200; b++) for (let c = 1; c < 200; c++)
    if (a + b === totals[0] && c + b === totals[1] && a + c === totals[2]) hits.push([a, b, c]);
  const [a, b, c] = only(hits);
  return `A=${a}, B=${b}, C=${c}`;
}
const q9Variant = (totals, answer, steps, change) => ({
  text: '세 친구 A, B, C가 둘씩 짝을 지어 몸무게를 재었습니다. 세 사람의 몸무게는 각각 몇 kg일까요?',
  answer, answerContract: { kind: 'ordered-triple', order: ['A', 'B', 'C'], unit: 'kg' },
  solutionSteps: steps, figure: q9Figure(totals), solve: () => q9Solve(totals), change
});

/* ---------- 10번: 카드 15장 ---------- */
function q10Figure(n, shown, ask) {
  const w = 18, gap = 2.6;
  let body = '';
  for (let i = 1; i <= n; i++) {
    const x = 3 + (i - 1) * (w + gap), label = shown[i] !== undefined ? shown[i] : i === ask ? '?' : null;
    body += rect(x, 4, w, 30, { rx: 2, fill: label === null ? '#b3a58c' : '#f3efe4', stroke: '#8b7f68' });
    if (label !== null) body += text(x + w / 2, 19, label, { size: 13 });
  }
  return figure(Math.ceil(6 + n * (w + gap) - gap), 40, body, `카드 ${n}장. ` + Object.keys(shown).map(k => `왼쪽에서 ${k}번째 ${shown[k]}`).join(', ') + `, 왼쪽에서 ${ask}번째 ?`);
}
function q10Solve(n, total, shown, ask) {
  const found = new Set();
  for (let a = 0; a <= total; a++) for (let b = 0; a + b <= total; b++) {
    const first = [a, b, total - a - b];
    const row = range(1, n).map(i => first[(i - 1) % 3]);
    if (range(0, n - 3).some(i => row[i] + row[i + 1] + row[i + 2] !== total)) continue;
    if (Object.keys(shown).every(k => row[k - 1] === shown[k])) found.add(row[ask - 1]);
  }
  return String(only([...found]));
}
const q10Variant = (n, total, leftNo, leftWord, leftValue, rightNo, rightWord, rightValue, ask, askWord, answer, steps, particle, andWord, change) => {
  const shown = { [leftNo]: leftValue, [n - rightNo + 1]: rightValue };
  return {
    text: `이웃하는 세 카드의 수의 합이 ${total}${particle} 되도록 카드 ${n}장을 한 줄로 늘어놓았습니다. 왼쪽에서 ${leftWord} 번째 카드의 수가 ${leftValue}${andWord}, 오른쪽에서 ${rightWord} 번째 카드의 수가 ${rightValue}${[0, 1, 3, 6, 7, 8].includes(rightValue) ? '이라고' : '라고'} 하면 왼쪽에서 ${askWord} 번째 카드의 수는 얼마입니까?`,
    answer, solutionSteps: steps, figure: q10Figure(n, shown, ask), solve: () => q10Solve(n, total, shown, ask), change
  };
};

/* ---------- 13번: □×□−□+□ ---------- */
function q13Figure() {
  let body = '';
  const ops = ['×', '−', '+'];
  for (let i = 0; i < 4; i++) {
    body += rect(4 + i * 62, 4, 34, 34, { rx: 5, stroke: '#888' });
    if (i < 3) body += text(52 + i * 62, 21, ops[i], { size: 19 });
  }
  return figure(228, 42, body, '빈칸 × 빈칸 − 빈칸 + 빈칸');
}
function q13Solve(values) {
  const results = new Set(permutations(values).map(([a, b, c, d]) => a * b - c + d).filter(v => v % 2 === 0));
  return String(sum([...results]));
}
const q13Variant = (values, particle, answer, steps, change) => ({
  text: `빈칸 안에 ${values.join(', ')}${particle} 한 번씩 모두 써넣어 식을 만들려고 합니다. 계산 결과가 될 수 있는 짝수를 모두 더하시오.`,
  answer, solutionSteps: steps, figure: q13Figure(), solve: () => q13Solve(values), change
});

/* ---------- 14번: 두 주머니 ---------- */
const q14Solve = (total, toB, toA, times) => String(only(range(0, total).filter(a => {
  let A = a, B = total - a;
  if (A < toB) return false;
  A -= toB; B += toB;
  if (B < toA) return false;
  B -= toA; A += toA;
  return A === times * B;
})));
const q14Variant = (total, toB, toA, times, answer, steps, change) => ({
  text: `A, B 주머니에 들어 있는 구슬을 모두 더하면 ${total}개입니다. A주머니에서 ${toB}개를 꺼내어 B주머니에 넣고, 다시 B주머니에서 구슬 ${toA}개를 꺼내 A주머니에 넣었더니 A주머니의 구슬 수는 B주머니의 구슬 수의 ${times}배가 되었습니다. 처음 A주머니에 들어 있던 구슬은 몇 개입니까?`,
  answer, unit: '개', solutionSteps: steps, solve: () => q14Solve(total, toB, toA, times), change
});

/* ---------- 15번: 분수 나열 ---------- */
/* extra: 분자+분모 = 2k+extra, down: 묶음 안에서 분자가 줄어드는지 */
function q15Terms(extra, down, count) {
  const out = [];
  for (let k = 1; out.length < count; k++) for (let j = 1; j <= k && out.length < count; j++) {
    const top = down ? k + 1 - j : j;
    out.push([top, 2 * k + extra - top]);
  }
  return out;
}
function q15Figure(extra, down) {
  const terms = q15Terms(extra, down, 15);
  let body = '';
  terms.forEach(([a, b], i) => {
    const x = 14 + i * 26;
    body += text(x, 13, a, { size: 14 }) + line(x - 8, 23, x + 8, 23, { width: 1.1 }) + text(x, 35, b, { size: 14 });
    if (i < terms.length - 1) body += text(x + 12.5, 30, ',', { size: 15 });
  });
  body += text(14 + 15 * 26 + 6, 24, '……', { size: 14 });
  return figure(430, 48, body, '분수 나열: ' + terms.map(t => t.join('/')).join(', ') + ', …');
}
function q15Solve(extra, down, nth) {
  /* 앞 항에서 다음 항을 하나씩 만들어 간다 */
  let k = 1, top = 1, bottom = 1 + extra;
  for (let i = 1; i < nth; i++) {
    const endOfGroup = down ? top === 1 : top === k;
    if (endOfGroup) { k++; top = down ? k : 1; bottom = 2 * k + extra - top; }
    else if (down) { top--; bottom++; }
    else { top++; bottom--; }
  }
  return `${top}/${bottom}`;
}
const q15Variant = (extra, down, nth, answer, steps, change) => ({
  text: `아래와 같은 규칙으로 분수를 늘어놓았습니다. ${nth}번째에 놓일 분수를 구하시오.`,
  answer, answerContract: { kind: 'fraction' }, solutionSteps: steps, figure: q15Figure(extra, down),
  solve: () => q15Solve(extra, down, nth), change
});

/* ---------- 16번: 계단 ---------- */
function q16Solve(parts, rest) {
  const top = parts[parts.length - 1][1];
  let time = 0;
  for (let floor = 1; floor < top; floor++) {
    time += only(parts.filter(([a, b]) => floor >= a && floor < b))[2];
    if (floor + 1 < top) time += rest;
  }
  return `${Math.floor(time / 60)}분 ${time % 60}초`;
}
const q16Variant = (parts, rest, answer, steps, change) => {
  const [p, q, r] = parts, top = r[1];
  return {
    text: `1층에서 ${top}층까지 계단을 올라가려고 합니다. 1층에서 ${p[1]}층까지는 한 층의 계단을 올라가는 데 ${p[2]}초씩 걸렸고, ${q[0]}층에서 ${q[1]}층까지는 ${q[2]}초씩, ${r[0]}층에서 ${top}층까지는 ${r[2]}초씩 걸렸습니다. 이때 계단을 한 층 올라갈 때마다 ${rest}초씩 쉰다면 1층에서 출발하여 ${top}층까지 도착할 때까지 걸린 시간은 몇 분 몇 초입니까?`,
    answer, answerContract: { kind: 'time-duration', format: '분 초' }, solutionSteps: steps, solve: () => q16Solve(parts, rest), change
  };
};

/* ---------- 17번: 나이 대화 ---------- */
const josaRo = n => ([3, 6].includes(n % 10) ? '으로' : '로');
function q17Figure(g, d) {
  let body = rect(2, 2, 326, 242, { fill: '#c8d6e8', stroke: '#9db0cb' });
  const bubble = (x, y, w, lines, fill) => rect(x, y, w, lines.length * 19 + 10, { rx: 8, fill, stroke: '#9aa' }) +
    lines.map((s, i) => text(x + 10, y + 15 + i * 19, s, { anchor: 'start', size: 13 })).join('');
  body += bubble(70, 12, 196, ['할아버지와 아빠의 나이 차이는', '몇 살이에요?'], '#fff1b8') + text(300, 36, '아이', { size: 13 });
  body += text(36, 100, '할아버지', { size: 13 }) + bubble(72, 68, 248, [
    `할아버지 나이는 ${g.low}살보다 많고,`, `${g.high}살보다 적어.`,
    `작년 나이는 ${g.last}${josaRo(g.last)} 나누어떨어졌는데,`, `올해 나이는 ${g.now}${josaRo(g.now)} 나누어떨어진단다.`], '#fff');
  body += text(36, 195, '아빠', { size: 13 }) + bubble(72, 166, 248, [
    `아빠 나이는 ${d.high}살보다 적어.`,
    `올해 나이는 ${d.now}${josaRo(d.now)} 나누어떨어지고,`, `내년 나이는 ${d.next}${josaRo(d.next)} 나누어떨어진단다.`], '#fff');
  return figure(330, 246, body, `할아버지: ${g.low}살보다 많고 ${g.high}살보다 적음, 작년 나이는 ${g.last}의 배수, 올해 나이는 ${g.now}의 배수. 아빠: ${d.high}살보다 적음, 올해 ${d.now}의 배수, 내년 ${d.next}의 배수`);
}
function q17Solve(g, d) {
  const grand = only(range(g.low + 1, g.high - 1).filter(a => (a - 1) % g.last === 0 && a % g.now === 0), '할아버지 나이');
  const dad = only(range(1, d.high - 1).filter(a => a % d.now === 0 && (a + 1) % d.next === 0), '아빠 나이');
  return String(grand - dad);
}
const q17Variant = (g, d, answer, steps, change) => ({
  text: '다음 대화를 읽고 아이의 물음에 대한 답을 구하시오.', answer, unit: '살', solutionSteps: steps,
  figure: q17Figure(g, d), solve: () => q17Solve(g, d), change
});

/* ---------- 18번: 맞힌 문제 수 ---------- */
function q18Figure({ first3, fifth, more, times }) {
  const rows = ['• 각 회에 맞힌 문제 수는 1문제부터 9문제까지입니다.',
    `• 1회, 2회, 3회에 맞힌 문제 수는 모두 ${first3}문제입니다.`,
    `• 5회에는 ${fifth}문제를 맞혔고, 6회에는 5회보다 ${more}문제 더 맞혔습니다.`,
    `• 1회에 맞힌 문제 수는 2회에 맞힌 문제 수의 ${times}배입니다.`,
    '• 각 회에 맞힌 문제 수는 모두 달랐습니다.'];
  const body = rect(3, 3, 388, 134, { rx: 8, stroke: '#999' }) + rows.map((s, i) => text(14, 22 + i * 24, s, { anchor: 'start', size: 13.5 })).join('');
  return figure(394, 140, body, rows.join(' '));
}
function q18Solve({ total, first3, fifth, more, times }) {
  const one = range(1, 9), found = new Set();
  product([one, one, one, one, one, one]).forEach(v => {
    if (new Set(v).size === 6 && sum(v) === total && v[0] + v[1] + v[2] === first3 && v[4] === fifth && v[5] === v[4] + more && v[0] === times * v[1]) found.add(v[2]);
  });
  return String(only([...found]));
}
const q18Variant = (c, answer, steps, change) => ({
  text: `어느 학생이 수학 문제를 10문제씩 모두 6회 풀었습니다. 맞힌 문제 수가 모두 ${c.total}문제일 때 3회에는 몇 문제를 맞혔는지 구하시오.`,
  answer, unit: '문제', solutionSteps: steps, figure: q18Figure(c), solve: () => q18Solve(c), change
});

/* ---------- 19번: 몫+나머지 최대 ---------- */
function q19Solve(d) {
  const score = n => Math.floor(n / d) + (n % d);
  const best = Math.max(...range(100, 999).map(score));
  return String(only(range(100, 999).filter(n => score(n) === best)));
}
const q19Variant = (d, josa, answer, steps) => ({
  text: `어떤 세 자리 수를 ${d}${josa} 나누려고 합니다. 몫과 나머지의 합이 가장 큰 경우의 세 자리 수를 구하시오.`,
  answer, solutionSteps: steps, solve: () => q19Solve(d), change: `나누는 수를 29에서 ${d}${josa} 바꿔 몫이 가장 큰 경우와 나머지가 가장 큰 경우를 다시 비교`
});

/* ---------- 20번: 계단 모양 색칠 ---------- */
const ROWS = ['가', '나', '다', '라', '마'];
/* rows: 줄 수, flat: 맨 위·맨 아래 가로 구간의 칸 수. (가,1)에서 시작해 count 칸을 만든다 */
function q20Cells(rows, flat, count) {
  const cells = [[1, 0], [2, 0]];
  let dir = 1;
  while (cells.length < count) {
    const [c, r] = cells[cells.length - 1];
    const atEnd = dir === 1 ? r === rows - 1 : r === 0;
    if (!atEnd) { cells.push([c, r + dir], [c + 1, r + dir]); continue; }
    for (let i = 1; i <= flat - 2; i++) cells.push([c + i, r]);
    dir = -dir;
    const x = c + flat - 2;
    cells.push([x, r + dir], [x + 1, r + dir]);
  }
  return cells.slice(0, count);
}
function q20Figure(rows, flat, showCols, arrowCount) {
  const s = 18, x0 = 22, y0 = 5, bottom = y0 + rows * s;
  const all = q20Cells(rows, flat, 80);
  const px = c => x0 + (c - 1) * s, py = r => bottom - (r + 1) * s;
  let body = all.filter(([c]) => c <= showCols).map(([c, r]) => rect(px(c), py(r), s, s, { fill: '#c9dfcd', stroke: '#8cb79a', width: 1 })).join('');
  body += grid(x0, y0, showCols, rows, s, { stroke: '#b9b9b9', width: 0.8, dash: '2 2' });
  for (let i = 0; i + 1 < arrowCount; i++) {
    const [c1, r1] = all[i], [c2, r2] = all[i + 1];
    body += arrow(px(c1) + s / 2, py(r1) + s / 2, px(c2) + s / 2, py(r2) + s / 2, { stroke: '#d05a45', width: 1, head: 4.5 });
  }
  for (let r = 0; r < rows; r++) body += text(10, py(r) + s / 2, ROWS[r], { size: 13 });
  for (let c = 1; c <= showCols; c++) body += text(px(c) + s / 2, bottom + 12, c, { size: 11 });
  body += text(x0 + showCols * s + 14, y0 + (rows * s) / 2, '……', { size: 12 }) + text(x0 + showCols * s + 14, bottom + 12, '……', { size: 11 });
  return figure(x0 + showCols * s + 30, bottom + 22, body, `세로 ${rows}줄(${ROWS.slice(0, rows).join('·')}), 가로 ${showCols}칸까지 보이는 모눈. (가,1)에서 시작해 계단 모양으로 오르내리며 색칠하고 화살표로 순서를 표시`);
}
function q20Solve(rows, flat, nth) {
  /* 한 칸씩 걸어가며 확인: 오른쪽 이동과 위/아래 이동을 상태로 관리 */
  let col = 1, row = 0, dir = 1, nextMove = 'right', extra = 0;
  for (let i = 1; i < nth; i++) {
    if (nextMove === 'right') {
      col++;
      const atEdge = dir === 1 ? row === rows - 1 : row === 0;
      const isStart = col === 2 && row === 0;
      if (isStart) { dir = 1; nextMove = 'vertical'; }
      else if (atEdge && extra < flat - 2) { extra++; nextMove = 'right'; }
      else if (atEdge) { dir = -dir; extra = 0; nextMove = 'vertical'; }
      else nextMove = 'vertical';
    } else {
      row += dir;
      nextMove = 'right';
    }
  }
  return `(${ROWS[row]}, ${col})`;
}
const q20Variant = (rows, flat, showCols, arrowCount, nth, answer, steps, change) => ({
  text: `규칙에 따라 작은 정사각형을 1칸씩 색칠하려고 합니다. 2번째 색칠한 칸을 (가, 2)라고 나타낼 때, 같은 방법으로 ${nth}번째에 색칠한 칸을 나타내시오.`,
  answer, answerContract: { kind: 'ordered-pair', order: ['줄', '칸'] }, solutionSteps: steps,
  figure: q20Figure(rows, flat, showCols, arrowCount), solve: () => q20Solve(rows, flat, nth), change
});

/* ---------- 21번: +, − 넣기 ---------- */
function q21Figure(base, n, target) {
  let body = text(20, 18, base, { size: 16 }), x = 40;
  for (let i = 1; i <= n; i++) {
    body += circle(x + 12, 18, 11, { stroke: '#888' }) + text(x + 33, 18, i, { size: 16 });
    x += 43;
  }
  body += text(x + 18, 18, `= ${target}`, { size: 16 });
  return figure(x + 44, 36, body, `${base} ○ 1 ○ 2 … ○ ${n} = ${target}`);
}
const q21Solve = (base, n, target) => String(product(Array.from({ length: n }, () => [1, -1]))
  .filter(signs => base + sum(signs.map((s, i) => s * (i + 1))) === target).length);
const q21Variant = (base, n, target, answer, steps, change) => ({
  text: '등식이 성립하도록 ○ 안에 +, −를 넣는 방법은 모두 몇 가지일까요?',
  answer, unit: '가지', solutionSteps: steps, figure: q21Figure(base, n, target), solve: () => q21Solve(base, n, target), change
});

/* ---------- 22번: 주사위 굴리기 ---------- */
const PIPS = {
  1: [[0.5, 0.5]], 2: [[0.28, 0.28], [0.72, 0.72]], 3: [[0.22, 0.22], [0.5, 0.5], [0.78, 0.78]],
  4: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]], 5: [[0.24, 0.24], [0.76, 0.24], [0.5, 0.5], [0.24, 0.76], [0.76, 0.76]],
  6: [[0.28, 0.2], [0.72, 0.2], [0.28, 0.5], [0.72, 0.5], [0.28, 0.8], [0.72, 0.8]]
};
/* 평행사변형 면: 기준점 o, 가로 벡터 u, 세로 벡터 v */
function face(o, u, v, value, r) {
  const at = (a, b) => [o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b];
  return polygon([at(0, 0), at(1, 0), at(1, 1), at(0, 1)], { fill: '#fff', stroke: '#555', width: 1.1 }) +
    PIPS[value].map(([a, b]) => { const p = at(a, b); return circle(p[0], p[1], r, { fill: '#222', stroke: '#222', width: 0.5 }); }).join('');
}
function q22Cells(moves) {
  let x = 0, z = 0;
  return moves.split('').map(m => { if (m === 'E') x++; else if (m === 'N') z++; else z--; return [x, z]; });
}
function q22Figure({ top, front, right, moves }) {
  const a = 34, s = 19, h = 19, X = 6, cells = q22Cells(moves);
  const maxZ = Math.max(...cells.map(c => c[1])), maxX = Math.max(...cells.map(c => c[0] * a + c[1] * s));
  const Y = Math.max(maxZ * h + h, a + h + 24) + 4;
  const seen = new Set(cells.map(String));
  if (seen.size !== cells.length || seen.has('0,0') || cells.some(c => c[1] < 0)) throw new Error('길이 겹칩니다');
  let body = '';
  cells.forEach(([cx, cz], i) => {
    const x = X + cx * a + cz * s, y = Y - cz * h;
    body += polygon([[x, y], [x + a, y], [x + a + s, y - h], [x + s, y - h]], { stroke: '#666', width: 1.1 });
    body += text(x + (a + s) / 2, y - h / 2, CIRCLED[i], { size: 14 });
  });
  body += face([X, Y - a], [a, 0], [0, a], front, 2.6);
  body += face([X + s, Y - a - h], [a, 0], [-s, h], top, 2.4);
  body += face([X + a, Y - a], [s, -h], [0, a], right, 2.2);
  body += text(X + 14, Y - a - h - 13, '출발', { size: 13 }) + arrow(X + 32, Y - a - h - 13, X + 54, Y - a - h - 13, { stroke: '#d05a45', width: 1.2, head: 5 });
  const dirs = { E: '오른쪽', N: '뒤', S: '앞' };
  return figure(X + maxX + a + s + 6, Y + 6, body, `주사위(윗면 ${top}, 앞면 ${front}, 오른쪽 면 ${right}). 출발 칸에서 ${moves.split('').map((m, i) => `${CIRCLED[i]}${dirs[m]}`).join(' ')} 순서로 이어진 칸`);
}
function q22Solve({ top, front, right, moves }) {
  /* 면의 방향 벡터를 3차원에서 90도씩 회전시킨다. x: 오른쪽, y: 뒤, z: 위 */
  let faces = [[[0, 0, 1], top], [[0, 0, -1], 7 - top], [[0, -1, 0], front], [[0, 1, 0], 7 - front], [[1, 0, 0], right], [[-1, 0, 0], 7 - right]];
  if (new Set(faces.map(f => f[1])).size !== 6) throw new Error('보이는 세 면이 서로 이웃할 수 없습니다');
  const turn = { E: ([x, y, z]) => [z, y, -x], N: ([x, y, z]) => [x, z, -y], S: ([x, y, z]) => [x, -z, y] };
  const hits = [];
  moves.split('').forEach((m, i) => {
    faces = faces.map(([v, n]) => [turn[m](v), n]);
    if (only(faces.filter(f => f[0][2] === 1))[1] === top) hits.push(i + 1);
  });
  return hits.join(', ');
}
const q22Variant = (spec, answer, steps, change) => ({
  text: '마주 보는 면에 있는 눈의 수의 합이 7인 주사위를 1번 칸부터 한 칸씩 차례대로 굴려 14번 칸까지 옮겼습니다. 주사위의 윗면이 처음과 같은 칸을 모두 찾아 번호를 쓰시오.',
  answer, answerContract: { kind: 'all-answers-unordered-set' }, solutionSteps: steps,
  figure: q22Figure(spec), solve: () => q22Solve(spec), change
});

/* ---------- 23번: 성냥개비 숫자와 거울 ---------- */
function q23Figure() {
  let body = '';
  for (let d = 0; d <= 9; d++) {
    const x = 4 + d * 41;
    body += rect(x, 4, 33, 44, { rx: 5, stroke: '#aaa' }) + segDigit(x + 10, 13, d, 13, { width: 2.6 });
  }
  return figure(414, 52, body, '성냥개비 모양의 디지털 수 카드 0부터 9까지');
}
function q23Solve(sticks, mirror) {
  const digits = range(0, 9), found = new Set();
  for (let k = 1; k <= 5; k++) permutations(digits, k).forEach(p => {
    if (sum(p.map(d => SEG[d].length)) !== sticks) return;
    const turned = p.map(d => flipDigit(d, mirror));
    if (turned.some(d => d === null)) return;
    const seen = mirror === 'left' ? turned.slice().reverse() : turned;
    if (p.length > 1 && (p[0] === 0 || seen[0] === 0)) {
      if (p[0] !== 0) throw new Error('거울 속 수가 0으로 시작해 해석이 갈립니다');
      return;
    }
    found.add(p.join(''));
  });
  return String(found.size);
}
const q23Variant = (sticks, mirror, answer, steps, change) => ({
  text: `0부터 9까지의 성냥개비로 만든 디지털 수 카드가 한 장씩 있습니다. 이 중에서 성냥개비의 개수가 ${sticks}개가 되도록 몇 장을 골라 만든 수를 ${mirror === 'left' ? '오른쪽에서' : '아래쪽에서'} 거울을 비추었을 때, 수가 되는 것은 모두 몇 개입니까?`,
  answer, unit: '개', solutionSteps: steps, figure: q23Figure(), solve: () => q23Solve(sticks, mirror), change
});

/* ---------- 24번: 곱셈 복면산 ---------- */
/* layout: 곱해지는 네 자리 수. g=㉠, n=㉡, b=빈칸. 곱하는 수는 ㉠㉡ */
function q24Figure({ layout, second, total }) {
  const w = 27, step = 31, right = 190;
  const X = i => right - (i + 1) * step;   /* i: 일의 자리부터 */
  const mark = { g: '㉠', n: '㉡' };
  const cell = (i, y, k) => (k === 'b' || k === null
    ? rect(X(i) + 2, y, w, w, { stroke: '#333', width: 1.2 })
    : text(X(i) + 2 + w / 2, y + w / 2, mark[k] || k, { size: mark[k] ? 22 : 21 }));
  let body = layout.split('').reverse().map((k, i) => cell(i, 4, k)).join('');
  body += text(24, 50, '×', { size: 22 }) + ['n', 'g'].map((k, i) => cell(i, 36, k)).join('');
  body += line(12, 71, right + 2, 71);
  for (let i = 0; i < 5; i++) body += cell(i, 77, null);                  /* 첫째 부분곱 5칸 */
  body += cell(1, 108, String(second));
  for (let i = 2; i <= 5; i++) body += cell(i, 108, null);                /* 둘째 부분곱 5자리 */
  body += line(12, 141, right + 2, 141);
  body += cell(0, 147, String(total));
  for (let i = 1; i <= 5; i++) body += cell(i, 147, null);                /* 곱 6자리 */
  const read = layout.split('').map(k => mark[k] || '□').join('');
  return figure(196, 180, body, `세로 곱셈식 ${read} × ㉠㉡. 첫째 부분곱 5칸, 둘째 부분곱 끝자리 ${second}인 5자리, 곱 끝자리 ${total}인 6자리`);
}
function q24Solve({ layout, second, total }) {
  const pairs = new Set();
  for (let g = 1; g <= 9; g++) for (let n = 0; n <= 9; n++) for (let b = 0; b <= 9; b++) {
    if (g === n) continue;
    const M = Number(layout.split('').map(k => ({ g, n, b }[k])).join(''));
    if (M < 1000) continue;
    const first = M * n, tens = M * g, all = M * (10 * g + n);
    if (String(first).length === 5 && String(tens).length === 5 && String(all).length === 6 && tens % 10 === second && all % 10 === total) pairs.add(`${g},${n}`);
  }
  const [g, n] = only([...pairs], '(㉠,㉡)').split(',').map(Number);
  return String(g + n);
}
const q24Variant = (spec, answer, steps, change) => ({
  text: '㉠과 ㉡은 서로 다른 숫자입니다. 곱셈식에 알맞은 ㉠과 ㉡의 합을 구하시오.',
  answer, solutionSteps: steps, figure: q24Figure(spec), solve: () => q24Solve(spec), change
});

/* ---------- 25번: 두 방향 덧셈식 ---------- */
/* 두 자리 수 네 개. 'x'=●, 'y'=■ */
function q25Figure(terms) {
  const s = 13;
  let body = rect(4, 40, 330, 46, { rx: 10, fill: '#f2e9d8', stroke: '#f2e9d8' });
  let x = 22;
  terms.forEach((t, i) => {
    t.split('').forEach(c => {
      if (c === 'x') body += circle(x + s / 2, 63, 7.5, { fill: '#c9535f', stroke: '#c9535f' });
      else if (c === 'y') body += rect(x - 0.5, 56, 14, 14, { fill: '#5f9f7f', stroke: '#5f9f7f' });
      else body += segDigit(x, 50, Number(c), s, { width: 2.8 });
      x += s + 9;
    });
    if (i < 3) { body += line(x + 2, 63, x + 16, 63, { width: 2.8 }) + line(x + 9, 56, x + 9, 70, { width: 2.8 }); x += 28; }
  });
  body += text(169, 11, '㉡', { size: 17 }) + arrow(169, 22, 169, 37, { stroke: '#d05a45' });
  body += text(169, 115, '㉠', { size: 17 }) + arrow(169, 104, 169, 89, { stroke: '#d05a45' });
  return figure(338, 128, body, '디지털 덧셈식 ' + terms.join(' + ').replace(/x/g, '●').replace(/y/g, '■') + '. 아래에서 ㉠방향, 위에서 ㉡방향');
}
function q25Solve(terms, bigger) {
  const hits = [];
  for (let x = 0; x <= 9; x++) for (let y = 0; y <= 9; y++) {
    if (bigger ? !(x > y) : !(x < y)) continue;
    const near = terms.map(t => t.replace('x', x).replace('y', y));
    if (near.some(t => t[0] === '0')) continue;
    const far = near.slice().reverse().map(t => t.split('').reverse().map(c => flipDigit(Number(c), 'turn')));
    if (far.some(t => t.includes(null))) continue;
    if (sum(near.map(Number)) === sum(far.map(t => Number(t.join(''))))) hits.push(near.join('+'));
  }
  return only(hits);
}
const q25Variant = (terms, bigger, answer, steps, change) => ({
  text: `다음과 같은 덧셈식이 적혀 있습니다. ㉠방향과 ㉡방향에서 각각 계산했더니 답이 같았을 때, ㉠방향에서 본 식을 쓰시오. (단, ●는 ■보다 ${bigger ? '큽니다' : '작습니다'}.)`,
  answer, answerContract: { kind: 'text' }, solutionSteps: steps, figure: q25Figure(terms), solve: () => q25Solve(terms, bigger), change
});

/* ---------- 26번: 직선 도로의 세 사람 ---------- */
function q26Figure(ab, bc) {
  const left = 16, right = 404, mid = left + (right - left) * ab / (ab + bc), y = 36;
  let body = line(left, y, right, y, { stroke: '#a88a5a', width: 2 });
  [[left, 'A'], [mid, 'B'], [right, 'C']].forEach(([x, name]) => { body += circle(x, y, 2.5, { fill: '#222' }) + text(x, y + 16, name); });
  [[left, mid, ab], [mid, right, bc]].forEach(([a, b, d]) => {
    const c = (a + b) / 2;
    body += `<path d="M ${a} ${y} Q ${c} ${y - 36} ${b} ${y}" fill="none" stroke="#777" stroke-width="1" stroke-dasharray="3 3"/>`;
    body += rect(c - 24, 9, 48, 18, { fill: '#fff', stroke: '#fff' }) + text(c, 18, `${d}m`, { size: 14 });
  });
  return figure(420, 62, body, `직선 위에 A, B, C 순서. A와 B 사이 ${ab}m, B와 C 사이 ${bc}m`);
}
function q26Solve({ ab, bc, va, vb, cSec, cDist }) {
  const vc = cDist / cSec;
  let first = null;
  for (let t = 0; t <= 5000; t++) {
    const a = va * t, b = ab + vb * t, c = ab + bc - vc * t;
    if (first === null && b === c) first = t;
    if (first !== null && a === c) return String(t - first);
  }
  throw new Error('만나는 때를 찾지 못했습니다');
}
const q26Variant = (c, answer, steps, change) => ({
  text: `직선 도로에 A, B, C 세 사람이 다음과 같이 서 있습니다. A는 C를 향해 1초에 ${c.va}m를 걷는 빠르기로 가고, B는 C를 향해 1초에 ${c.vb}m를 걷는 빠르기로 갑니다. 또 C는 A를 향해 ${c.cSec}초에 ${c.cDist}m를 걷는 빠르기로 갑니다. 세 사람이 동시에 출발하였을 때, C는 B를 만나고 몇 초 후에 A를 만나게 되는지 구하시오.`,
  answer, unit: '초', solutionSteps: steps, figure: q26Figure(c.ab, c.bc), solve: () => q26Solve(c), change
});

/* ---------- 27번: 쌓은 주사위 ---------- */
function q27Figure({ w, h, d, front, top, right }) {
  const c = 40, dx = 25, dy = 22, X = 6, Y = 6 + d * dy;
  let body = '';
  for (let i = 0; i < w; i++) for (let k = d - 1; k >= 0; k--) body += face([X + i * c + (k + 1) * dx, Y - (k + 1) * dy], [c, 0], [-dx, dy], top, 2.4);
  for (let k = d - 1; k >= 0; k--) for (let j = 0; j < h; j++) body += face([X + w * c + k * dx, Y + j * c - k * dy], [dx, -dy], [0, c], right, 2.3);
  for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) body += face([X + i * c, Y + j * c], [c, 0], [0, c], front, 3.2);
  return figure(w * c + d * dx + 12, h * c + d * dy + 12, body, `가로 ${w}개, 세로 높이 ${h}층, 앞뒤 ${d}줄로 쌓은 주사위. 모든 주사위의 앞면 ${front}, 윗면 ${top}, 오른쪽 면 ${right}`);
}
function q27Solve({ w, h, d, front, top, right }) {
  if (new Set([front, top, right, 7 - front, 7 - top, 7 - right]).size !== 6) throw new Error('보이는 세 면이 서로 이웃할 수 없습니다');
  const die = { '1,0,0': right, '-1,0,0': 7 - right, '0,1,0': top, '0,-1,0': 7 - top, '0,0,1': front, '0,0,-1': 7 - front };
  const inside = (x, y, z) => x >= 0 && x < w && y >= 0 && y < h && z >= 0 && z < d;
  let total = 0;
  product([range(0, w - 1), range(0, h - 1), range(0, d - 1)]).forEach(([x, y, z]) => {
    Object.keys(die).forEach(key => {
      const [a, b, c] = key.split(',').map(Number);
      if (inside(x + a, y + b, z + c)) total += die[key];
    });
  });
  return String(total);
}
const q27Variant = (spec, answer, steps, change) => ({
  text: `마주 보는 면에 있는 눈의 수의 합이 7인 주사위 ${spec.w * spec.h * spec.d}개를 다음과 같은 규칙대로 쌓았습니다. 주사위끼리 붙어 있는 면의 눈의 합은 얼마입니까?`,
  answer, solutionSteps: steps, figure: q27Figure(spec), solve: () => q27Solve(spec), change
});

/* ---------- 28번: 화살표 길 ---------- */
const NODE = { TL: [0, 0], TM: [1, 0], TR: [2, 0], ML: [0, 1], C: [1, 1], MR: [2, 1], BL: [0, 2], BM: [1, 2], BR: [2, 2] };
const edges = s => s.split(' ').map(e => e.split('>'));
function q28Figure(list, from, to) {
  const g = 110, X = 36, Y = 30, P = k => [X + NODE[k][0] * g, Y + NODE[k][1] * g];
  let body = '';
  list.forEach(([a, b]) => {
    const p = P(a), q = P(b), at = t => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    body += line(p[0], p[1], q[0], q[1], { width: 1.3 });
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]), tip = at(0.5 + 8 / len), u = [(q[0] - p[0]) / len, (q[1] - p[1]) / len], n = [-u[1], u[0]];
    const back = (k, side) => [tip[0] - u[0] * k + n[0] * side, tip[1] - u[1] * k + n[1] * side];
    body += polygon([tip, back(17, 8), back(10, 0), back(17, -8)], { fill: '#777', stroke: '#777', width: 0.8 });
  });
  const place = k => {
    const [x, y] = P(k), [c, r] = NODE[k];
    return [x + (c === 0 ? -16 : c === 2 ? 16 : 0), y + (r === 0 ? -16 : r === 2 ? 16 : 0)];
  };
  body += text(...place(from), 'A', { size: 18 }) + text(...place(to), 'B', { size: 18 });
  const ko = { TL: '왼쪽 위', TM: '위 가운데', TR: '오른쪽 위', ML: '왼쪽 가운데', C: '중앙', MR: '오른쪽 가운데', BL: '왼쪽 아래', BM: '아래 가운데', BR: '오른쪽 아래' };
  return figure(2 * g + 2 * X, 2 * g + 2 * Y, body, `A=${ko[from]}, B=${ko[to]}. 화살표: ` + list.map(([a, b]) => `${ko[a]}→${ko[b]}`).join(', '));
}
function q28Solve(list, from, to) {
  let count = 0;
  const walk = (at, visited) => {
    if (at === to) { count++; return; }
    list.filter(e => e[0] === at).forEach(([, next]) => {
      if (visited.has(next)) throw new Error('화살표 길에 되돌아오는 길이 있습니다');
      walk(next, new Set([...visited, next]));
    });
  };
  walk(from, new Set([from]));
  return String(count);
}
const q28Variant = (list, from, to, answer, steps, change) => ({
  text: 'A도시에서 B도시까지 움직인다고 할 때 가는 방법은 모두 몇 가지 있을까요?',
  answer, unit: '가지', solutionSteps: steps, figure: q28Figure(list, from, to), solve: () => q28Solve(list, from, to), change
});
const Q28_ORIGINAL = edges('TM>TL TM>TR TL>ML ML>BL TR>MR MR>BR BL>BM BR>BM TM>C C>BM ML>C MR>C TL>C TR>C C>BL C>BR');

/* ---------- 29번: 큰 수의 곱 ---------- */
const digitSum = v => sum(String(v).split('').map(Number));
const q29Solve = (a, b, n) => String(digitSum(BigInt(String(a).repeat(n)) * BigInt(String(b).repeat(n))));
const q29Variant = (a, b, n, answer, steps, change) => ({
  text: `두 개의 ${n}자리 수의 곱 ${String(a).repeat(n)} × ${String(b).repeat(n)}${b === 9 ? '를' : '을'} 계산한 값의 각 자리 숫자를 모두 더하면 얼마입니까?`,
  answer, solutionSteps: steps, solve: () => q29Solve(a, b, n), change
});

/* ---------- 30번: 시침과 분침 ---------- */
/* 1/11분 단위의 정수로 계산한다. 각도는 22배(한 바퀴 7920)로 나타낸다. */
function timeText(units) {
  const total = Math.floor(units / 11), rest = units % 11;
  const h = Math.floor(total / 60), m = total % 60;
  return `${h}시 ${rest ? `${m} ${rest}/11` : m}분`;
}
function q30Times(hour, angle) {
  const gap = t => { const d = (((12 * t - t) % 7920) + 7920) % 7920; return Math.min(d, 7920 - d); };
  const from = hour * 660, to = (hour + 1) * 660;
  const start = only(range(from + 1, to - 1).filter(t => gap(t) === 90 * 22), '직각인 시각');
  let end = start + 1;
  while (gap(end) !== angle * 22) { end++; if (end > start + 7920) throw new Error('끝나는 시각이 없습니다'); }
  return [timeText(start), timeText(end)];
}
const q30Solve = (hour, angle) => { const [a, b] = q30Times(hour, angle); return `시작 ${a}, 마침 ${b}`; };
const q30Variant = (hour, angle, intro, answer, steps, change) => ({
  text: `${intro} 시계를 보니 ${hour}시와 ${hour + 1}시 사이에 시침과 분침이 직각을 이루고 있었습니다. 그 뒤로 시침과 분침이 이루는 각이 처음으로 ${angle}°가 될 때 그만하였습니다. 시작한 시각과 마친 시각을 모두 구하시오.`,
  answer, answerContract: { kind: 'ordered-pair', order: ['시작한 시각', '마친 시각'] }, solutionSteps: steps,
  solve: () => q30Solve(hour, angle), change
});

/* ---------- 12번 원문 확인용 ---------- */
function cubeSolutions() {
  /* [좌우, 위아래, 앞뒤] 꼭짓점. 원문: 앞면 왼쪽 위 1, 앞면 오른쪽 아래 2 */
  const names = ['앞왼위', '앞오위', '앞왼아', '앞오아', '뒤왼위', '뒤오위', '뒤왼아', '뒤오아'];
  const pos = n => [n[1] === '왼' ? 0 : 1, n[2] === '위' ? 0 : 1, n[0] === '앞' ? 0 : 1];
  const faces = product([[0, 1, 2], [0, 1]]).map(([axis, side]) => names.filter(n => pos(n)[axis] === side));
  return permutations([3, 4, 5, 6, 7, 8]).map(p => ({ 앞왼위: 1, 앞오아: 2, 앞오위: p[0], 앞왼아: p[1], 뒤왼위: p[2], 뒤오위: p[3], 뒤왼아: p[4], 뒤오아: p[5] }))
    .filter(g => faces.every(f => sum(f.map(n => g[n])) === 18));
}

/* 12번 유사문제: 답이 여러 가지라 예시 한 가지를 보여 주고 사람이 맞음·틀림만 판정한다(3회 22번과 같은 원장 결정 방식).
   꼭짓점 번호 = 4×(뒤면 1) + 2×(아래 1) + (오른쪽 1) */
const CUBE_FACES = [0, 1, 2].flatMap(bit => [0, 1].map(side => range(0, 7).filter(i => ((i >> bit) & 1) === side)));
const CUBE_NAMES = ['앞면 왼쪽 위', '앞면 오른쪽 위', '앞면 왼쪽 아래', '앞면 오른쪽 아래', '뒷면 왼쪽 위', '뒷면 오른쪽 위', '뒷면 왼쪽 아래', '뒷면 오른쪽 아래'];
function cubeFigure(values, description) {
  const s = 120, d = 50, r = 17, ox = 24, oy = 24 + d;
  const at = i => [ox + (i & 1) * s + ((i >> 2) & 1) * d, oy + ((i >> 1) & 1) * s - ((i >> 2) & 1) * d];
  let body = '';
  range(0, 7).forEach(i => [1, 2, 4].forEach(bit => {
    if (i & bit) return;
    const [x1, y1] = at(i), [x2, y2] = at(i | bit), hidden = i === 6 || (i | bit) === 6;
    body += line(x1, y1, x2, y2, hidden ? { stroke: '#777', dash: '4 4' } : { stroke: '#555' });
  }));
  range(0, 7).forEach(i => {
    const [x, y] = at(i);
    body += circle(x, y, r, { fill: '#fff', stroke: '#4c8a7c', width: 1.8 }) + (values[i] === undefined ? '' : text(x, y, String(values[i]), { size: 17 }));
  });
  return figure(ox + s + d + 24, oy + s + 24, body, description);
}
function cubeFillVariant({ numbers, given, example, intro, steps, change }) {
  const total = sum(numbers) / 2;
  const answer = `예) 앞면 왼위 ${example[0]}, 오른위 ${example[1]}, 왼아래 ${example[2]}, 오른아래 ${example[3]} / 뒷면 왼위 ${example[4]}, 오른위 ${example[5]}, 왼아래 ${example[6]}, 오른아래 ${example[7]}`;
  return {
    text: `빈 칸 안에 ${intro} 한 번씩만 써넣어 정육면체의 각 면에 있는 네 수의 합이 모두 같도록 만들려고 합니다. 빈 칸에 알맞은 수를 써넣으시오.`,
    answer, answerContract: { kind: 'text', gradingMode: 'example-answer-right-or-wrong' },
    figure: cubeFigure(given, '두 꼭짓점에만 수가 적힌 정육면체. ' + Object.keys(given).map(i => `${CUBE_NAMES[i]} ${given[i]}`).join(', ')),
    solutionFigure: cubeFigure(example, '예시 답을 써넣은 정육면체'),
    solutionSteps: steps, change,
    solve: () => {
      if (!Object.keys(given).every(i => example[i] === given[i])) throw new Error('예시가 주어진 수와 다릅니다');
      if ([...example].sort((a, b) => a - b).join() !== numbers.join()) throw new Error('수를 한 번씩 쓰지 않았습니다');
      if (!CUBE_FACES.every(f => sum(f.map(i => example[i])) === total)) throw new Error('면의 합이 다릅니다');
      const free = range(0, 7).filter(i => given[i] === undefined), rest = numbers.filter(n => !Object.values(given).includes(n));
      const all = permutations(rest).filter(p => {
        const v = Object.assign({}, given); free.forEach((i, k) => { v[i] = p[k]; });
        return CUBE_FACES.every(f => sum(f.map(i => v[i])) === total);
      });
      if (all.length < 2) throw new Error('원문처럼 답이 여러 가지여야 합니다: ' + all.length);
      return answer;
    }
  };
}
const faceSumSteps = (numbers, total) => [
  `수를 모두 더하면 ${sum(numbers)}이고, 꼭짓점 하나는 세 면에 들어 있으므로 여섯 면의 합을 모두 더하면 ${sum(numbers) * 3}입니다.`,
  `따라서 한 면의 네 수의 합은 ${sum(numbers) * 3}÷6=${total}입니다.`,
  `주어진 두 수가 있는 면부터 합이 ${total}${[2, 4, 5, 9].includes(total % 10) ? '가' : '이'} 되도록 채웁니다. 답은 여러 가지이며, 여섯 면의 합이 모두 ${total}이고 수를 한 번씩 썼으면 맞습니다.`
];

const Q8_ORIGINAL = [[[1, 2, 5, 8], [2, 3, 6, 4], 'L'], [[2, 6, 9, 10], [1, 2, 5], 'R'], [[5, 6, 7], [1, 2, 3], 'R']];
const Q22_ORIGINAL = { top: 2, front: 4, right: 6, moves: 'EENENEEEENEESS' };

const questions = [
  {
    no: 1, subarea: '도형 개수 세기', detailType: '조건이 있는 직사각형의 개수',
    learningPoint: '●을 포함하는 직사각형 수에서 ♠까지 함께 포함하는 직사각형 수를 빼기',
    original: { hasFigure: true, note: '가로 4칸, 세로 3칸 모눈. ●은 왼쪽에서 3번째·위에서 2번째 칸, ♠은 왼쪽에서 2번째·맨 아래 칸.', solve: () => q1Count({ cols: 4, rows: 3, dot: [3, 2], spade: [2, 3] }) },
    variants: [
      q1Variant(Q1[0], ['●이 있는 칸을 포함하려면 왼쪽 세로선 3가지, 오른쪽 세로선 3가지, 위 가로선 2가지, 아래 가로선 2가지를 고를 수 있어 3×3×2×2=36개입니다.', '이 가운데 ♠도 함께 들어가는 직사각형은 왼쪽 3가지, 오른쪽 2가지, 위 1가지, 아래 2가지로 3×2×1×2=12개입니다.', '따라서 36-12=24개입니다.'], '24', '모눈을 5×3칸으로 바꾸고 ♠을 ●의 오른쪽 위 칸으로 옮김'),
      q1Variant(Q1[1], ['●을 포함하는 직사각형은 세로선을 고르는 방법 2×3가지, 가로선을 고르는 방법 3×2가지이므로 6×6=36개입니다.', '●과 ♠을 모두 포함하는 직사각형은 가로 방향 2×2=4가지, 세로 방향 1×2=2가지이므로 8개입니다.', '따라서 36-8=28개입니다.'], '28', '모눈을 4×4칸으로 바꾸고 ●과 ♠이 두 줄 떨어지게 배치'),
      q1Variant(Q1[2], ['●을 포함하는 직사각형은 가로 방향 3×3=9가지, 세로 방향 2×3=6가지이므로 9×6=54개입니다.', '●과 ♠을 모두 포함하는 직사각형은 가로 방향 2×3=6가지, 세로 방향 2×1=2가지이므로 12개입니다.', '따라서 54-12=42개입니다.'], '42', '모눈을 5×4칸으로 바꾸고 ♠을 ●의 왼쪽 두 줄 아래에 배치')
    ]
  },
  {
    no: 2, subarea: '자리값', detailType: '숫자를 붙여 만든 수의 차',
    learningPoint: '숫자를 왼쪽·오른쪽에 붙인 세 자리 수를 자리값으로 나타내어 차를 맞추기',
    original: { hasFigure: false, note: '두 자리 수의 왼쪽에 7을 붙인 세 자리 수가 오른쪽에 7을 붙인 수보다 189 작다.', solve: () => q2Solve(7, 189) },
    variants: [
      { text: '어떤 두 자리 수의 왼쪽에 4를 붙여 만든 세 자리 수는 오른쪽에 4를 붙여 만든 세 자리 수보다 351만큼 작습니다. 어떤 두 자리 수는 얼마입니까?', answer: '83', solutionSteps: ['어떤 두 자리 수를 □라고 하면 왼쪽에 4를 붙인 수는 400+□, 오른쪽에 4를 붙인 수는 □×10+4입니다.', '400+□+351=□×10+4이므로 □×9=747입니다.', '□=83입니다. 483과 834의 차는 351입니다.'], solve: () => q2Solve(4, 351), change: '붙이는 숫자를 4, 차를 351로 변경' },
      { text: '어떤 두 자리 수의 왼쪽에 6을 붙여 만든 세 자리 수는 오른쪽에 6을 붙여 만든 세 자리 수보다 252만큼 작습니다. 어떤 두 자리 수는 얼마입니까?', answer: '94', solutionSteps: ['어떤 두 자리 수를 □라고 하면 두 수는 600+□와 □×10+6입니다.', '600+□+252=□×10+6이므로 □×9=846입니다.', '□=94입니다. 694와 946의 차는 252입니다.'], solve: () => q2Solve(6, 252), change: '붙이는 숫자를 6, 차를 252로 변경' },
      { text: '어떤 두 자리 수의 왼쪽에 5를 붙여 만든 세 자리 수는 오른쪽에 5를 붙여 만든 세 자리 수보다 234만큼 큽니다. 어떤 두 자리 수는 얼마입니까?', answer: '29', solutionSteps: ['어떤 두 자리 수를 □라고 하면 왼쪽에 5를 붙인 수는 500+□, 오른쪽에 5를 붙인 수는 □×10+5입니다.', '500+□=□×10+5+234이므로 500+□=□×10+239입니다.', '□×9=261이므로 □=29입니다.'], solve: () => q2Solve(5, -234), change: '붙이는 숫자를 5로 바꾸고 왼쪽에 붙인 수가 더 큰 관계로 변경' }
    ]
  },
  {
    no: 3, subarea: '곱셈과 나눗셈의 관계', detailType: '세 기호가 나타내는 수',
    learningPoint: '두 식에 똑같이 들어 있는 ㉠÷㉡을 비교해 ㉢부터 차례로 정하기',
    original: { hasFigure: true, note: '둥근 상자 안 세 식: ㉠÷㉡÷㉢=3, ㉠÷㉡×㉢=27, ㉡+㉢=7.', solve: () => q3Solve(3, 27, 7) },
    variants: [
      triple(2, 50, 11, '㉠=60, ㉡=6, ㉢=5', ['첫째 식과 둘째 식에서 ㉠÷㉡이 같습니다. 둘째 식은 첫째 식에 ㉢을 두 번 곱한 값이므로 ㉢×㉢=50÷2=25, ㉢=5입니다.', '㉡+5=11이므로 ㉡=6입니다.', '㉠÷6=2×5=10이므로 ㉠=60입니다.'], '두 식의 값과 합을 2, 50, 11로 변경'),
      triple(4, 64, 9, '㉠=80, ㉡=5, ㉢=4', ['둘째 식의 값은 첫째 식의 값에 ㉢×㉢을 곱한 것이므로 ㉢×㉢=64÷4=16, ㉢=4입니다.', '㉡+4=9이므로 ㉡=5입니다.', '㉠÷5=4×4=16이므로 ㉠=80입니다.'], '두 식의 값과 합을 4, 64, 9로 변경'),
      triple(3, 108, 13, '㉠=126, ㉡=7, ㉢=6', ['㉢×㉢=108÷3=36이므로 ㉢=6입니다.', '㉡+6=13이므로 ㉡=7입니다.', '㉠÷7=3×6=18이므로 ㉠=126입니다.'], '두 식의 값과 합을 3, 108, 13으로 변경')
    ]
  },
  {
    no: 4, subarea: '수 배열 규칙', detailType: '삼각형 속 수의 규칙',
    learningPoint: '세 꼭짓점 수와 가운데 수의 관계를 모든 보기에서 확인한 뒤 적용하기',
    original: { hasFigure: true, note: '삼각형 4개(위·왼쪽 아래·오른쪽 아래·가운데): (2,4,6,3), (4,6,9,6), (8,4,2,4), (6,8,12,㉠).', solve: () => q4Solve([[2, 4, 6, 3], [4, 6, 9, 6], [8, 4, 2, 4], [6, 8, 12, null]]) },
    variants: [
      q4Variant([[3, 6, 8, 4], [5, 10, 12, 6], [9, 6, 4, 6], [8, 7, 14, null]], '16', ['위의 수와 오른쪽 아래 수를 곱한 뒤 왼쪽 아래 수로 나누면 가운데 수가 됩니다. 3×8÷6=4, 5×12÷10=6, 9×4÷6=6입니다.', '넷째 삼각형에 적용하면 ㉠=8×14÷7=16입니다.'], '원문과 같은 위치 관계에 새 수 네 묶음을 사용'),
      q4Variant([[4, 9, 6, 6], [8, 5, 10, 4], [6, 8, 3, 16], [9, 8, 12, null]], '6', ['위의 수와 왼쪽 아래 수를 곱한 뒤 오른쪽 아래 수로 나누면 가운데 수가 됩니다. 4×9÷6=6, 8×5÷10=4, 6×8÷3=16입니다.', '따라서 ㉠=9×8÷12=6입니다.'], '곱하는 두 수와 나누는 수의 위치를 바꿈'),
      q4Variant([[3, 6, 5, 10], [4, 8, 7, 14], [6, 9, 4, 6], [5, 15, 7, null]], '21', ['아래의 두 수를 곱한 뒤 위의 수로 나누면 가운데 수가 됩니다. 6×5÷3=10, 8×7÷4=14, 9×4÷6=6입니다.', '따라서 ㉠=15×7÷5=21입니다.'], '아래 두 수를 곱해 위의 수로 나누는 배치로 변경')
    ]
  },
  {
    no: 5, subarea: '배수 판정과 경우의 수', detailType: '수 카드로 만든 4의 배수',
    learningPoint: '끝 두 자리가 4의 배수인 경우를 먼저 정하고 0이 백의 자리에 오지 않게 세기',
    original: { hasFigure: true, note: '수 카드 0, 1, 2, 3, 4 다섯 장. 3장을 한 번씩 사용한 세 자리 수 중 4의 배수 개수.', solve: () => String(threeDigit([0, 1, 2, 3, 4], n => n % 4 === 0).length), answerNote: '원문 지문의 "만들여고"는 "만들려고"의 오타입니다. 답에는 영향이 없습니다.' },
    variants: [
      q5Variant([0, 2, 3, 5, 6], '14', ['4로 나누어떨어지려면 끝 두 자리가 4의 배수여야 합니다. 가능한 끝 두 자리는 20, 32, 36, 52, 56, 60입니다.', '0이 끝 두 자리에 있는 20, 60은 백의 자리에 남은 3장을 쓸 수 있어 3개씩, 모두 6개입니다.', '32, 36, 52, 56은 백의 자리에 0을 쓸 수 없어 2개씩, 모두 8개입니다.', '따라서 6+8=14개입니다.'], '카드를 0, 2, 3, 5, 6으로 변경'),
      q5Variant([0, 1, 4, 6, 8], '25', ['끝 두 자리가 될 수 있는 4의 배수는 04, 08, 16, 40, 48, 60, 64, 68, 80, 84입니다.', '0이 들어 있는 04, 08, 40, 60, 80은 백의 자리가 3가지씩이므로 15개입니다.', '16, 48, 64, 68, 84는 백의 자리에 0을 쓸 수 없어 2가지씩이므로 10개입니다.', '따라서 15+10=25개입니다.'], '카드를 0, 1, 4, 6, 8로 바꿔 가능한 끝 두 자리를 늘림'),
      q5Variant([0, 2, 4, 5, 7], '15', ['끝 두 자리가 될 수 있는 4의 배수는 04, 20, 24, 40, 52, 72입니다.', '04, 20, 40은 백의 자리가 3가지씩이므로 9개입니다.', '24, 52, 72는 백의 자리에 0을 쓸 수 없어 2가지씩이므로 6개입니다.', '따라서 9+6=15개입니다.'], '카드를 0, 2, 4, 5, 7로 변경')
    ]
  },
  {
    no: 6, subarea: '시각과 시간', detailType: '빠르게 가는 시계',
    learningPoint: '고장 난 시계가 간 시간과 실제 시간의 비를 구해 실제 시각으로 바꾸기',
    original: { hasFigure: false, note: '1시간에 15분 빠른 시계를 오전 1시에 맞춤. 시계가 같은 날 오후 10시일 때 실제 시각.', solve: () => q6Solve(15, 1, 22 * 60) },
    variants: [
      q6Variant(12, 2, '오후 9시', 21 * 60, '오후 5시 50분', ['실제로 60분이 지날 때 이 시계는 72분을 갑니다.', '오전 2시부터 오후 9시까지 시계는 19시간, 즉 1140분을 갔습니다.', '실제 시간은 1140×60÷72=950분, 즉 15시간 50분입니다.', '오전 2시에서 15시간 50분 후는 오후 5시 50분입니다.'], '빠른 정도를 12분, 맞춘 시각과 가리키는 시각을 변경'),
      q6Variant(20, 3, '오후 10시', 22 * 60, '오후 5시 15분', ['실제 60분 동안 시계는 80분을 갑니다.', '오전 3시부터 오후 10시까지 시계는 19시간, 즉 1140분을 갔습니다.', '실제 시간은 1140×60÷80=855분, 즉 14시간 15분입니다.', '따라서 실제 시각은 오후 5시 15분입니다.'], '빠른 정도를 20분, 맞춘 시각과 가리키는 시각을 변경'),
      q6Variant(6, 1, '오후 11시', 23 * 60, '오후 9시', ['실제 60분 동안 시계는 66분을 갑니다.', '오전 1시부터 오후 11시까지 시계는 22시간, 즉 1320분을 갔습니다.', '실제 시간은 1320×60÷66=1200분, 즉 20시간입니다.', '따라서 실제 시각은 오후 9시입니다.'], '빠른 정도를 6분(실제:시계=10:11)으로 변경')
    ]
  },
  {
    no: 7, subarea: '달력 규칙', detailType: '몇 달 뒤 날짜의 요일',
    learningPoint: '달마다 날수를 더해 지난 날수를 7로 나눈 나머지로 요일 찾기',
    original: {
      hasFigure: true, note: '1월 달력(일~토 7열). 1일이 화요일, 31일이 목요일. 5월 5일의 요일을 묻는다.',
      solve: () => WEEK[(2 + MONTH[0] + MONTH[1] + MONTH[2] + MONTH[3] + 5 - 1) % 7] + '요일',
      answerNote: '원문은 "2021년 1월"이라고 썼지만 그림은 1일이 화요일인 달력입니다. 실제 2021년 1월 1일은 금요일이고 2021년 5월 5일은 수요일입니다. 기록된 정답 "일요일"은 그림의 달력을 따른 값입니다. 연도 표기 수정이 필요합니다. 유사문제는 실제 연도와 달력이 맞게 만들었습니다.'
    },
    variants: [
      q7Variant(2025, 3, 5, 8, '어버이날은', '목요일', ['1월 1일은 수요일입니다. 1월 1일부터 5월 8일까지의 날수는 31+28+31+30+8=128일입니다.', '1월 1일 다음 날부터 세면 127일 뒤이고, 127÷7의 나머지는 1입니다.', '수요일에서 하루 뒤이므로 목요일입니다.'], '2025년의 실제 달력과 5월 8일로 변경'),
      q7Variant(2026, 4, 6, 6, '현충일은', '토요일', ['1월 1일은 목요일입니다. 6월 6일까지의 날수는 31+28+31+30+31+6=157일입니다.', '1월 1일부터 156일 뒤이고, 156÷7의 나머지는 2입니다.', '목요일에서 이틀 뒤이므로 토요일입니다.'], '2026년의 실제 달력과 6월 6일로 변경'),
      q7Variant(2027, 5, 7, 17, '제헌절은', '토요일', ['1월 1일은 금요일입니다. 7월 17일까지의 날수는 31+28+31+30+31+30+17=198일입니다.', '1월 1일부터 197일 뒤이고, 197÷7의 나머지는 1입니다.', '금요일에서 하루 뒤이므로 토요일입니다.'], '2027년의 실제 달력과 7월 17일로 변경')
    ]
  },
  {
    no: 8, subarea: '저울 추리', detailType: '저울로 가장 무거운 구슬 찾기',
    learningPoint: '양쪽에 함께 있는 구슬을 지우고, 개수가 적은데 더 무거운 쪽에서 후보 좁히기',
    original: { hasFigure: true, note: '윗접시 저울 3개. ① 왼쪽 {1,2,5,8}이 내려감, 오른쪽 {2,3,6,4}. ② 왼쪽 {2,6,9,10}, 오른쪽 {1,2,5}가 내려감. ③ 왼쪽 {5,6,7}, 오른쪽 {1,2,3}이 내려감.', solve: () => q8Heaviest(Q8_ORIGINAL) },
    variants: [
      q8Variant([[[1, 5, 7, 9], [1, 2, 4, 8], 'L'], [[3, 4, 7], [4, 1, 9, 10], 'L'], [[3, 5, 8], [7, 2, 6], 'R']], '7', ['둘째 저울에서 양쪽의 4번 구슬을 지우면 3, 7번 두 개가 1, 9, 10번 세 개보다 무겁습니다. 모두 8g이면 16g과 24g이므로 3번이나 7번이 18g이어야 합니다.', '셋째 저울에서 3번이 있는 쪽이 올라갔으므로 3번은 18g이 아닙니다.', '따라서 가장 무거운 구슬은 7번이고, 첫째 저울에서도 7번 쪽이 내려가 맞습니다.'], '구슬 번호와 접시 구성을 새로 짜고 답을 7번으로 변경'),
      q8Variant([[[2, 3, 7, 9], [2, 4, 6, 10], 'R'], [[4, 8, 5], [5, 1, 2, 3], 'L'], [[8, 6, 9], [1, 7, 10], 'R']], '4', ['둘째 저울에서 5번을 지우면 4, 8번 두 개가 1, 2, 3번 세 개보다 무거우므로 4번이나 8번이 18g입니다.', '셋째 저울에서 8번이 있는 쪽이 올라갔으므로 8번은 18g이 아닙니다.', '따라서 18g 구슬은 4번이고, 첫째 저울에서도 4번 쪽이 내려가 맞습니다.'], '내려가는 방향과 겹치는 구슬을 바꾸고 답을 4번으로 변경'),
      q8Variant([[[9, 1, 3, 4], [1, 5, 7, 8], 'L'], [[6, 2, 3, 8], [9, 6, 10], 'R'], [[1, 5, 10], [2, 6, 7], 'R']], '9', ['둘째 저울에서 6번을 지우면 9, 10번 두 개가 2, 3, 8번 세 개보다 무거우므로 9번이나 10번이 18g입니다.', '셋째 저울에서 10번이 있는 쪽이 올라갔으므로 10번은 18g이 아닙니다.', '따라서 18g 구슬은 9번이고, 첫째 저울에서도 9번 쪽이 내려가 맞습니다.'], '네 개짜리 접시를 왼쪽에 두고 답을 9번으로 변경')
    ]
  },
  {
    no: 9, subarea: '합 관계', detailType: '둘씩 잰 몸무게',
    learningPoint: '둘씩 잰 무게를 모두 더해 세 사람 몸무게의 합을 먼저 구하기',
    original: { hasFigure: true, note: '체중계 3개: 첫째·둘째 사람 98kg, 셋째·둘째 사람 91kg, 첫째·셋째 사람 105kg. 원문 이름은 A, B, C로 바꿔 적음(A=첫째, B=둘째, C=셋째).', solve: () => q9Solve([98, 91, 105]) },
    variants: [
      q9Variant([87, 84, 93], 'A=48, B=39, C=45', ['세 번 잰 무게를 모두 더하면 87+84+93=264kg이고, 세 사람 몸무게가 두 번씩 들어 있습니다.', '세 사람의 합은 264÷2=132kg입니다.', 'C=132-87=45, A=132-84=48, B=132-93=39입니다.'], '세 체중계의 눈금을 87, 84, 93으로 변경'),
      q9Variant([100, 108, 114], 'A=53, B=47, C=61', ['세 눈금의 합 100+108+114=322kg은 세 사람 몸무게 합의 2배입니다.', '세 사람의 합은 161kg입니다.', 'C=161-100=61, A=161-108=53, B=161-114=47입니다.'], '세 체중계의 눈금을 100, 108, 114로 변경'),
      q9Variant([82, 79, 73], 'A=38, B=44, C=35', ['세 눈금의 합 82+79+73=234kg은 세 사람 몸무게 합의 2배입니다.', '세 사람의 합은 117kg입니다.', 'C=117-82=35, A=117-79=38, B=117-73=44입니다.'], '눈금을 82, 79, 73으로 바꿔 가장 무거운 사람이 달라지게 함')
    ]
  },
  {
    no: 10, subarea: '반복 규칙', detailType: '이웃한 세 수의 합이 일정한 카드',
    learningPoint: '이웃한 세 수의 합이 같으면 수가 3칸마다 반복됨을 이용하기',
    original: { hasFigure: true, note: '카드 15장 한 줄. 왼쪽 5번째에 2, 13번째(오른쪽 3번째)에 8, 9번째에 ?. 나머지는 뒤집힌 카드.', solve: () => q10Solve(15, 14, { 5: 2, 13: 8 }, 9) },
    variants: [
      q10Variant(17, 16, 4, '네', 3, 3, '세', 7, 11, '열한', '6', ['이웃한 세 수의 합이 같으므로 카드의 수는 3칸마다 반복됩니다.', '4번째 카드 3은 1번째와 같은 자리, 오른쪽에서 3번째는 왼쪽에서 15번째로 3번째와 같은 자리입니다. 11번째는 2번째와 같은 자리입니다.', '따라서 16-3-7=6입니다.'], '이', '이고', '카드 17장, 합 16과 알려진 위치를 변경'),
      q10Variant(16, 15, 2, '두', 6, 4, '네', 4, 12, '열두', '5', ['카드의 수는 3칸마다 반복됩니다.', '2번째의 6은 2번째 자리 수, 오른쪽에서 4번째는 왼쪽에서 13번째이므로 1번째 자리 수 4입니다. 12번째는 3번째 자리 수입니다.', '따라서 15-6-4=5입니다.'], '가', '이고', '카드 16장, 합 15와 알려진 위치를 변경'),
      q10Variant(20, 18, 6, '여섯', 5, 5, '다섯', 9, 14, '열네', '4', ['카드의 수는 3칸마다 반복됩니다.', '6번째의 5는 3번째 자리 수, 오른쪽에서 5번째는 왼쪽에서 16번째이므로 1번째 자리 수 9입니다. 14번째는 2번째 자리 수입니다.', '따라서 18-5-9=4입니다.'], '이', '이고', '카드 20장, 합 18과 알려진 위치를 변경')
    ]
  },
  {
    no: 11, subarea: '나눗셈 조건', detailType: '몫과 나머지 조건에 맞는 카드 수',
    learningPoint: '몫과 나머지 조건으로 수의 범위를 정한 뒤 카드로 만들 수 있는 수 세기',
    original: { hasFigure: true, note: '수 카드 5, 2, 4, 8, 6. 세 자리 수를 26으로 나눈 몫 32, 나머지 있음.', solve: () => String(threeDigit([5, 2, 4, 8, 6], n => Math.floor(n / 26) === 32 && n % 26 !== 0).length) },
    variants: [
      q11Variant([1, 3, 5, 7, 9], 28, 26, '로', '5', ['28×26=728이고 나머지는 1부터 27까지이므로 수의 범위는 729부터 755까지입니다.', '카드로 만들 수 있는 수는 731, 735, 739, 751, 753입니다.', '따라서 5개입니다.'], '카드, 나누는 수 28, 몫 26으로 변경'),
      q11Variant([2, 3, 5, 6, 7], 31, 20, '로', '6', ['31×20=620이고 나머지는 1부터 30까지이므로 수의 범위는 621부터 650까지입니다.', '백의 자리가 6인 수 중에서 623, 625, 627, 632, 635, 637이 만들어집니다.', '따라서 6개입니다.'], '카드, 나누는 수 31, 몫 20으로 변경'),
      q11Variant([1, 2, 3, 7, 8], 29, 25, '로', '4', ['29×25=725이고 나머지는 1부터 28까지이므로 수의 범위는 726부터 753까지입니다.', '카드로 만들 수 있는 수는 728, 731, 732, 738입니다.', '따라서 4개입니다.'], '카드, 나누는 수 29, 몫 25로 변경')
    ]
  },
  {
    no: 12, subarea: '입체도형과 수 배치', detailType: '정육면체 면의 합',
    learningPoint: '각 꼭짓점이 세 면에 겹치는 것을 이용해 한 면의 네 수 합 구하기',
    original: {
      hasFigure: true, note: '정육면체 겨냥도의 꼭짓점 원 8개. 앞면 왼쪽 위에 1, 앞면 오른쪽 아래에 2만 적혀 있고 나머지 6개는 빈칸. 뒤쪽 모서리 3개는 점선.',
      solve: () => cubeSolutions().map(g => ['앞오위', '앞왼아', '뒤왼위', '뒤오위', '뒤왼아', '뒤오아'].map(k => g[k]).join('')).join(' / '),
      answerNote: '원문 조건(1과 2만 제시)으로는 빈칸 채우기가 4가지입니다. 기록된 정답 "4, 5, 8"은 6칸 중 일부 값만 적혀 있어 채점 기준이 될 수 없습니다. 유사문제는 원장 결정(3회 22번)과 같이 예시 답 하나를 보여 주고 맞음·틀림만 판정합니다.'
    },
    variants: [
      cubeFillVariant({ numbers: range(1, 8), given: { 0: 3, 3: 1 }, example: [3, 6, 8, 1, 2, 7, 5, 4], intro: '1부터 8까지의 수를', steps: faceSumSteps(range(1, 8), 18), change: '주어진 두 수를 바꿈' }),
      cubeFillVariant({ numbers: range(2, 9), given: { 1: 4, 7: 2 }, example: [3, 4, 6, 9, 8, 7, 5, 2], intro: '2부터 9까지의 수를', steps: faceSumSteps(range(2, 9), 22), change: '수의 범위와 주어진 칸의 위치(오른쪽 면의 대각선)를 바꿈' }),
      cubeFillVariant({ numbers: range(1, 8).map(n => n * 2), given: { 0: 6, 5: 2 }, example: [6, 12, 4, 14, 16, 2, 10, 8], intro: '2, 4, 6, 8, 10, 12, 14, 16을', steps: faceSumSteps(range(1, 8).map(n => n * 2), 36), change: '짝수 8개로 바꾸고 주어진 칸을 윗면의 대각선으로 옮김' })
    ]
  },
  {
    no: 13, subarea: '홀수와 짝수', detailType: '짝수가 되는 식의 값',
    learningPoint: '곱의 홀짝과 빼고 더하는 두 수의 홀짝을 함께 따져 짝수인 식 찾기',
    original: { hasFigure: true, note: '빈칸 × 빈칸 − 빈칸 + 빈칸. 5, 6, 7, 8을 한 번씩 넣어 짝수 결과를 만들고 결과를 모두 더함.', solve: () => q13Solve([5, 6, 7, 8]), answerNote: '"식을 모두 만들었습니다. 계산 결과를 모두 더하시오"는 6×8과 8×6을 다른 식으로 보면 192가 될 수 있습니다. 기록된 96은 서로 다른 계산 결과(50, 46)의 합입니다. 유사문제는 "계산 결과가 될 수 있는 짝수를 모두 더하시오"로 분명히 했습니다.' },
    variants: [
      q13Variant([3, 4, 5, 6], '을', '48', ['결과가 짝수가 되는 것은 곱하는 두 수가 4와 6, 빼고 더하는 두 수가 3과 5인 경우뿐입니다. 다른 경우는 결과가 홀수입니다.', '4×6-3+5=26, 4×6-5+3=22입니다.', '따라서 26+22=48입니다.'], '숫자를 3, 4, 5, 6으로 변경'),
      q13Variant([6, 7, 10, 11], '을', '120', ['짝수가 되려면 곱하는 두 수가 6과 10, 빼고 더하는 두 수가 7과 11이어야 합니다.', '6×10-7+11=64, 6×10-11+7=56입니다.', '따라서 64+56=120입니다.'], '이어진 수가 아닌 6, 7, 10, 11로 변경'),
      q13Variant([4, 7, 8, 9], '를', '64', ['짝수가 되려면 곱하는 두 수가 짝수 4와 8, 빼고 더하는 두 수가 홀수 7과 9여야 합니다.', '4×8-7+9=34, 4×8-9+7=30입니다.', '따라서 34+30=64입니다.'], '짝수 두 개가 떨어져 있는 4, 7, 8, 9로 변경')
    ]
  },
  {
    no: 14, subarea: '거꾸로 풀기', detailType: '옮긴 뒤 배수 관계에서 처음 수 찾기',
    learningPoint: '옮긴 뒤의 배수 관계로 마지막 개수를 구하고 거꾸로 되돌려 처음 개수 찾기',
    original: { hasFigure: false, note: '합 100개. A→B 36개, B→A 45개 후 A가 B의 4배. 처음 A.', solve: () => q14Solve(100, 36, 45, 4) },
    variants: [
      q14Variant(120, 28, 40, 3, '78', ['마지막에 A는 B의 3배이고 합은 120개이므로 B는 120÷4=30개, A는 90개입니다.', 'A에서는 28개가 나가고 40개가 들어왔으므로 12개가 늘었습니다.', '처음 A는 90-12=78개입니다.'], '합 120, 이동 28·40, 3배로 변경'),
      q14Variant(90, 27, 15, 2, '72', ['마지막에 A는 B의 2배이므로 B는 90÷3=30개, A는 60개입니다.', 'A에서는 27개가 나가고 15개가 들어왔으므로 12개가 줄었습니다.', '처음 A는 60+12=72개입니다.'], '들어온 수가 더 적어 A가 줄어드는 상황으로 변경'),
      q14Variant(150, 40, 55, 4, '105', ['마지막에 B는 150÷5=30개, A는 120개입니다.', 'A는 40개를 주고 55개를 받아 15개 늘었습니다.', '처음 A는 120-15=105개입니다.'], '합 150, 이동 40·55, 4배로 변경')
    ]
  },
  {
    no: 15, subarea: '분수 규칙', detailType: '묶음으로 보는 분수 나열',
    learningPoint: '분수를 1개, 2개, 3개씩 묶어 몇 번째 묶음의 몇 번째인지 찾기',
    original: { hasFigure: true, note: '1/2, 1/4, 2/3, 1/6, 2/5, 3/4, 1/8, 2/7, 3/6, 4/5, 1/10, 2/9, 3/8, 4/7, 5/6 … (15개 표시). 50번째를 묻는다.', solve: () => q15Solve(1, false, 50) },
    variants: [
      q15Variant(1, false, 70, '4/21', ['분수를 1개, 2개, 3개, …씩 묶으면 11번째 묶음까지 모두 66개입니다.', '70번째는 12번째 묶음의 4번째 분수입니다.', '12번째 묶음은 분자와 분모의 합이 25이고 분자가 1부터 커지므로 4번째는 4/21입니다.'], '같은 배열에서 70번째로 변경'),
      q15Variant(2, false, 60, '5/19', ['1개, 2개, 3개, …씩 묶으면 10번째 묶음까지 55개이므로 60번째는 11번째 묶음의 5번째입니다.', '각 묶음에서 분자와 분모의 합은 4, 6, 8, …로 커지므로 11번째 묶음은 24입니다.', '분자가 5이므로 분모는 19이고, 답은 5/19입니다.'], '분자와 분모의 합이 4, 6, 8인 새 배열과 60번째로 변경'),
      q15Variant(1, true, 48, '8/13', ['1개, 2개, 3개, …씩 묶으면 9번째 묶음까지 45개이므로 48번째는 10번째 묶음의 3번째입니다.', '10번째 묶음은 분자가 10, 9, 8, …로 작아지고 분자와 분모의 합이 21입니다.', '3번째 분자는 8이므로 8/13입니다.'], '묶음 안에서 분자가 작아지는 순서로 바꾸고 48번째로 변경')
    ]
  },
  {
    no: 16, subarea: '시간 계산', detailType: '계단 오르는 시간과 쉬는 시간',
    learningPoint: '구간별로 올라간 층 수와 쉰 횟수를 각각 세어 걸린 시간 더하기',
    original: { hasFigure: false, note: '1~6층 한 층 5초, 6~15층 8초, 15~20층 10초, 한 층마다 10초 휴식, 20층 도착까지. 몇 분 몇 초.', solve: () => q16Solve([[1, 6, 5], [6, 15, 8], [15, 20, 10]], 10), answerNote: '마지막 20층에 도착한 뒤의 휴식은 세지 않는 해석(쉬는 횟수 18번)입니다. 기록된 정답과 같습니다.' },
    variants: [
      q16Variant([[1, 5, 6], [5, 12, 9], [12, 18, 12]], 8, '4분 47초', ['올라가는 시간은 4×6+7×9+6×12=159초입니다.', '모두 17층을 올라가고, 마지막에는 쉬지 않으므로 16번 쉽니다. 쉬는 시간은 16×8=128초입니다.', '159+128=287초이므로 4분 47초입니다.'], '층 구간, 층당 시간과 휴식 시간을 변경'),
      q16Variant([[1, 9, 4], [9, 16, 7], [16, 25, 11]], 12, '7분 36초', ['올라가는 시간은 8×4+7×7+9×11=180초입니다.', '24층을 올라가므로 쉬는 횟수는 23번이고 쉬는 시간은 23×12=276초입니다.', '180+276=456초이므로 7분 36초입니다.'], '25층까지의 구간과 휴식 12초로 변경'),
      q16Variant([[1, 8, 6], [8, 14, 7], [14, 22, 9]], 9, '5분 36초', ['올라가는 시간은 7×6+6×7+8×9=156초입니다.', '21층을 올라가므로 20번 쉽니다. 쉬는 시간은 20×9=180초입니다.', '156+180=336초이므로 5분 36초입니다.'], '22층까지의 구간과 휴식 9초로 변경')
    ]
  },
  {
    no: 17, subarea: '배수 조건', detailType: '나누어떨어지는 조건으로 나이 찾기',
    learningPoint: '나누어떨어지는 조건을 차례로 적용해 두 사람의 나이를 좁히기',
    original: { hasFigure: true, note: '대화창 3개. 질문: 두 어른의 나이 차. 할아버지: 70살보다 많고 100살보다 적음, 작년 8의 배수, 올해 3의 배수. 아빠: 60살보다 적음, 올해 7의 배수, 내년 6의 배수.', solve: () => q17Solve({ low: 70, high: 100, last: 8, now: 3 }, { high: 60, now: 7, next: 6 }) },
    variants: [
      q17Variant({ low: 60, high: 90, last: 9, now: 4 }, { high: 45, now: 5, next: 9 }, '29', ['할아버지의 작년 나이는 9의 배수 63, 72, 81 중 하나이므로 올해는 64, 73, 82살입니다. 4로 나누어떨어지는 것은 64살입니다.', '아빠 나이는 5의 배수 중에서 1을 더하면 9의 배수가 되는 35살입니다.', '나이 차이는 64-35=29살입니다.'], '나이 범위와 나누는 수를 모두 변경'),
      q17Variant({ low: 70, high: 100, last: 7, now: 5 }, { high: 60, now: 8, next: 7 }, '37', ['할아버지의 작년 나이는 70, 77, 84, 91, 98 중 하나이므로 올해는 71, 78, 85, 92, 99살입니다. 5로 나누어떨어지는 것은 85살입니다.', '아빠 나이는 8의 배수 중에서 1을 더하면 7의 배수가 되는 48살입니다.', '나이 차이는 85-48=37살입니다.'], '작년·올해 조건과 내년 조건의 수를 변경'),
      q17Variant({ low: 60, high: 90, last: 7, now: 6 }, { high: 60, now: 11, next: 9 }, '34', ['할아버지의 작년 나이는 63, 70, 77, 84 중 하나이므로 올해는 64, 71, 78, 85살입니다. 6으로 나누어떨어지는 것은 78살입니다.', '아빠 나이는 11, 22, 33, 44, 55 중에서 1을 더하면 9의 배수가 되는 44살입니다.', '나이 차이는 78-44=34살입니다.'], '아빠 조건을 11과 9의 배수로 변경')
    ]
  },
  {
    no: 18, subarea: '조건 추리', detailType: '조건에 맞는 회차별 점수',
    learningPoint: '합으로 바로 알 수 있는 수를 먼저 구하고 배수·서로 다름 조건으로 경우 지우기',
    original: {
      hasFigure: true, note: '상자 속 조건 5개: 최대 9·최소 1, 1~3회 합 12, 5회 5문제·6회는 2문제 더, 1회는 2회의 3배, 모두 다름. 총 32문제, 3회를 묻는다.',
      solve: () => q18Solve({ total: 32, first3: 12, fifth: 5, more: 2, times: 3 }),
      answerNote: '첫 조건을 "최대 9문제, 최소 1문제를 맞힌 회가 있다"로 읽으면 해가 없습니다(해는 6,2,4,8,5,7로 최대 8, 최소 2). "각 회 1문제 이상 9문제 이하"의 뜻으로 읽어야 4가 됩니다. 원문 문구 수정이 필요합니다. 유사문제는 "1문제부터 9문제까지"로 썼습니다.'
    },
    variants: [
      q18Variant({ total: 31, first3: 11, fifth: 5, more: 2, times: 3 }, '3', ['6회는 5+2=7문제이므로 4회는 31-11-5-7=8문제입니다.', '1회는 2회의 3배입니다. 2회가 1문제면 1, 2, 3회가 3, 1, 7이 되어 7이 6회와 겹칩니다.', '2회가 2문제면 6, 2, 3이 되고 모두 다릅니다. 2회가 3문제 이상이면 3회가 남지 않습니다.', '따라서 3회는 3문제입니다.'], '총점, 1~3회 합과 5회 점수를 변경'),
      q18Variant({ total: 31, first3: 12, fifth: 7, more: 2, times: 2 }, '6', ['6회는 9문제이므로 4회는 31-12-7-9=3문제입니다.', '1회가 2회의 2배인 경우를 (1회, 2회, 3회)로 쓰면 (2,1,9), (4,2,6), (6,3,3)입니다. (8,4,0)은 안 됩니다.', '(2,1,9)는 9가 6회와, (6,3,3)은 3이 겹칩니다.', '남는 것은 (4,2,6)이므로 3회는 6문제입니다.'], '배수 관계를 2배로 바꾸고 후보가 더 많아지게 함'),
      q18Variant({ total: 30, first3: 13, fifth: 6, more: 2, times: 2 }, '7', ['6회는 8문제이므로 4회는 30-13-6-8=3문제입니다.', '1회가 2회의 2배인 경우를 (1회, 2회, 3회)로 쓰면 (4,2,7), (6,3,4), (8,4,1)입니다. (2,1,10)은 안 됩니다.', '(6,3,4)는 6, 3이 5회·4회와 겹치고, (8,4,1)은 8이 6회와 겹칩니다.', '따라서 3회는 7문제입니다.'], '총점 30, 1~3회 합 13, 2배 관계로 변경')
    ]
  },
  {
    no: 19, subarea: '몫과 나머지', detailType: '몫과 나머지의 합이 가장 큰 수',
    learningPoint: '몫이 가장 클 때와 나머지가 가장 클 때를 비교해 합의 최댓값 찾기',
    original: { hasFigure: false, note: '세 자리 수를 29로 나눌 때 몫+나머지가 가장 큰 수.', solve: () => q19Solve(29) },
    variants: [
      q19Variant(23, '으로', '988', ['999÷23=43…10이므로 몫이 43이면 몫과 나머지의 합은 53입니다.', '몫을 42로 줄이고 나머지를 가장 큰 22로 하면 합은 64입니다.', '이때의 수는 23×42+22=988입니다.']),
      q19Variant(31, '로', '991', ['999÷31=32…7이므로 몫이 32이면 합은 39입니다.', '몫이 31이고 나머지가 30이면 합은 61로 가장 큽니다.', '이때의 수는 31×31+30=991입니다.']),
      q19Variant(41, '로', '983', ['999÷41=24…15이므로 몫이 24이면 합은 39입니다.', '몫이 23이고 나머지가 40이면 합은 63으로 가장 큽니다.', '이때의 수는 41×23+40=983입니다.'])
    ]
  },
  {
    no: 20, subarea: '반복 규칙', detailType: '계단 모양 색칠의 위치',
    learningPoint: '색칠 순서의 한 주기 칸 수와 옆으로 나아간 칸 수를 함께 구하기',
    original: {
      hasFigure: true, note: '가~라 4줄, 1~17칸 모눈. (가1)(가2)(나2)(나3)(다3)(다4)(라4)(라5)(라6)(다6)(다7)(나7)(나8)(가8)(가9)(가10)(나10)(나11) 순서의 화살표. 130번째 칸.',
      solve: () => q20Solve(4, 3, 130),
      answerNote: '(2026-12-07 기록을 (나, 75)로 고쳤습니다.) 예전 기록 "(라, 75)"는 틀렸습니다. 한 주기 14칸, 130=14×9+4이므로 4번째 칸 (나,3)에서 8×9=72칸 이동한 (나, 75)입니다. 손풀이 필기의 "나"가 잘못 옮겨진 것으로 보입니다.'
    },
    variants: [
      q20Variant(3, 3, 17, 14, 125, '(다, 75)', ['(가, 1)부터 10칸을 색칠하면 같은 모양이 되풀이되고, 그때마다 오른쪽으로 6칸 옮겨 갑니다.', '125=10×12+5이므로 13번째 묶음의 5번째 칸입니다.', '첫 묶음의 5번째 칸은 (다, 3)이고, 6×12=72칸 옮기면 (다, 75)입니다.'], '줄 수를 3줄로 줄이고 125번째로 변경'),
      q20Variant(5, 3, 21, 22, 140, '(다, 78)', ['(가, 1)부터 18칸이 한 묶음이고, 묶음마다 오른쪽으로 10칸 옮겨 갑니다.', '140=18×7+14이므로 8번째 묶음의 14번째 칸입니다.', '첫 묶음의 14번째 칸은 (다, 8)입니다.', '10×7=70칸 옮기면 (다, 78)입니다.'], '줄 수를 5줄로 늘리고 140번째로 변경'),
      q20Variant(3, 4, 17, 16, 160, '(나, 107)', ['(가, 1)부터 12칸이 한 묶음이고, 묶음마다 오른쪽으로 8칸 옮겨 갑니다.', '160=12×13+4이므로 14번째 묶음의 4번째 칸입니다.', '첫 묶음의 4번째 칸은 (나, 3)이고, 8×13=104칸 옮기면 (나, 107)입니다.'], '맨 위·아래의 가로 구간을 4칸으로 늘리고 160번째로 변경')
    ]
  },
  {
    no: 21, subarea: '합과 차', detailType: '+, − 를 넣는 방법의 수',
    learningPoint: '모두 더한 값과 목표의 차의 절반이 되도록 빼는 수의 묶음을 빠짐없이 찾기',
    original: { hasFigure: true, note: '100 ○1○2○3○4○5○6○7○8 = 108. 빈 원 8개.', solve: () => q21Solve(100, 8, 108) },
    variants: [
      q21Variant(50, 8, 60, '11', ['모두 +를 넣으면 50+36=86이고 60보다 26 큽니다. 수 하나를 -로 바꾸면 그 수의 2배가 줄어드므로 -를 붙이는 수의 합은 13입니다.', '두 수: (5,8), (6,7). 세 수: (1,4,8), (1,5,7), (2,3,8), (2,4,7), (2,5,6), (3,4,6).', '네 수: (1,2,3,7), (1,2,4,6), (1,3,4,5). 모두 11가지입니다.'], '시작 수 50과 결과 60으로 바꿔 빼는 수의 합이 13이 되게 함'),
      q21Variant(90, 8, 96, '13', ['모두 더하면 126이고 96보다 30 크므로 -를 붙이는 수의 합은 15입니다.', '두 수: (7,8). 세 수: (1,6,8), (2,5,8), (2,6,7), (3,4,8), (3,5,7), (4,5,6).', '네 수: (1,2,4,8), (1,2,5,7), (1,3,4,7), (1,3,5,6), (2,3,4,6). 다섯 수: (1,2,3,4,5).', '모두 13가지입니다.'], '빼는 수의 합이 15가 되게 변경'),
      q21Variant(80, 8, 92, '10', ['모두 더하면 116이고 92보다 24 크므로 -를 붙이는 수의 합은 12입니다.', '두 수: (4,8), (5,7). 세 수: (1,3,8), (1,4,7), (1,5,6), (2,3,7), (2,4,6), (3,4,5).', '네 수: (1,2,3,6), (1,2,4,5). 모두 10가지입니다.'], '빼는 수의 합이 12가 되게 변경')
    ]
  },
  {
    no: 22, subarea: '주사위 굴리기', detailType: '굴린 주사위의 윗면 추적',
    learningPoint: '한 칸 구를 때마다 윗면과 옆면이 바뀌는 방향을 차례로 추적하기',
    original: { hasFigure: true, note: '주사위 윗면 2, 앞면 4, 오른쪽 면 6. 길(출발에서): 오른쪽 ①②, 뒤 ③, 오른쪽 ④, 뒤 ⑤, 오른쪽 ⑥⑦⑧⑨, 뒤 ⑩, 오른쪽 ⑪⑫, 앞 ⑬⑭. 14칸.', solve: () => q22Solve(Q22_ORIGINAL), answerNote: '원문 지문의 "누의 수"는 "눈의 수"의 오타입니다. 답에는 영향이 없습니다.' },
    variants: [
      q22Variant({ top: 1, front: 2, right: 3, moves: 'EEENEESENNEESE' }, '', [], '주사위 눈 배치와 길 모양을 변경(14칸 유지)'),
      q22Variant({ top: 3, front: 5, right: 1, moves: 'EENNEEESEENNEE' }, '', [], '주사위 눈 배치와 길 모양을 변경(뒤로 가는 칸을 늘림)'),
      q22Variant({ top: 4, front: 1, right: 5, moves: 'EEEENENEESSENE' }, '', [], '주사위 눈 배치와 길 모양을 변경(앞으로 되돌아오는 구간 포함)')
    ]
  },
  {
    no: 23, subarea: '경우의 수', detailType: '성냥개비 숫자와 거울',
    learningPoint: '거울에 비쳐도 숫자가 되는 카드를 고른 뒤 성냥개비 수에 맞게 나열하기',
    original: { hasFigure: true, note: '디지털 숫자 카드 0~9(획 수 6,2,5,5,4,5,6,3,7,6). 성냥개비 12개, 오른쪽에 거울.', solve: () => q23Solve(12, 'left') },
    variants: [
      q23Variant(14, 'left', '12', ['오른쪽 거울에 비쳐도 숫자가 되는 것은 0, 1, 2(5로 보임), 5(2로 보임), 8입니다. 성냥개비 수는 차례로 6, 2, 5, 5, 7개입니다.', '합이 14개인 묶음은 (1, 2, 8)과 (1, 5, 8)뿐입니다.', '세 장을 놓는 방법은 각각 6가지이므로 모두 12개입니다.'], '성냥개비 수를 14개로 변경'),
      q23Variant(12, 'below', '24', ['아래쪽 거울에 비쳐도 숫자가 되는 것은 0, 1, 2(5로 보임), 3, 5(2로 보임), 8입니다.', '합이 12개인 두 장 묶음은 (2, 8), (3, 8), (5, 8)이고 각각 2가지씩 6개입니다.', '세 장 묶음은 (1, 2, 3), (1, 2, 5), (1, 3, 5)이고 각각 6가지씩 18개입니다.', '따라서 6+18=24개입니다.'], '거울을 아래쪽으로 옮겨 살아남는 숫자가 달라지게 함'),
      q23Variant(19, 'left', '24', ['오른쪽 거울에 비쳐도 숫자가 되는 0, 1, 2, 5, 8의 성냥개비 수는 6, 2, 5, 5, 7개입니다.', '합이 19개인 묶음은 (1, 2, 5, 8) 하나뿐입니다.', '네 장을 한 줄로 놓는 방법은 4×3×2×1=24가지이므로 24개입니다.'], '성냥개비 수를 19개로 바꿔 네 장을 써야 하게 함')
    ]
  },
  {
    no: 24, subarea: '복면산', detailType: '곱셈식 복면산',
    learningPoint: '부분곱의 일의 자리와 자릿수를 이용해 ㉠, ㉡의 후보 좁히기',
    original: { hasFigure: true, note: '㉠□㉡㉠ × ㉠㉡. 첫째 부분곱 □ 5칸, 둘째 부분곱 □□□□4, 곱 □□□□□4.', solve: () => q24Solve({ layout: 'gbng', second: 4, total: 4 }) },
    variants: [
      q24Variant({ layout: 'gbng', second: 9, total: 3 }, '16', ['둘째 부분곱의 일의 자리 9는 ㉠×㉠에서 나오므로 ㉠은 3 또는 7입니다.', '곱의 일의 자리 3은 ㉠×㉡에서 나옵니다. ㉠=3이면 ㉡=1, ㉠=7이면 ㉡=9입니다.', '㉠=3, ㉡=1이면 첫째 부분곱이 4자리여서 맞지 않습니다.', '㉠=7, ㉡=9이므로 합은 16입니다.'], '주어진 끝자리를 9와 3으로 변경'),
      q24Variant({ layout: 'gbgn', second: 6, total: 9 }, '15', ['곱해지는 수의 일의 자리가 ㉡이므로 둘째 부분곱 끝자리 6은 ㉡×㉠, 곱의 끝자리 9는 ㉡×㉡에서 나옵니다. ㉡은 3 또는 7입니다.', '㉡=3이면 ㉠=2이고 둘째 부분곱이 4자리가 되어 맞지 않습니다.', '㉡=7이면 ㉠=8이고 8□87×87에서 모든 자릿수가 맞습니다.', '따라서 ㉠+㉡=15입니다.'], '곱해지는 수의 배열을 ㉠□㉠㉡으로 바꾸고 끝자리를 6, 9로 변경'),
      q24Variant({ layout: 'gbng', second: 6, total: 6 }, '13', ['㉠×㉠의 일의 자리가 6이므로 ㉠은 4 또는 6입니다.', '㉠×㉡의 일의 자리가 6이고 두 숫자가 다르므로 (㉠, ㉡)은 (4, 9) 또는 (6, 1)입니다.', '(6, 1)이면 첫째 부분곱이 4자리여서 맞지 않습니다.', '㉠=4, ㉡=9이므로 합은 13입니다.'], '주어진 끝자리를 6과 6으로 변경')
    ]
  },
  {
    no: 25, subarea: '도형 돌리기와 식', detailType: '두 방향에서 보는 덧셈식',
    learningPoint: '180° 돌려 볼 때 숫자의 순서와 모양이 함께 바뀌는 것을 식으로 비교하기',
    original: { hasFigure: true, note: '디지털 숫자 61 + 18 + 8● + ■9. 아래에서 ㉠방향, 위에서 ㉡방향 화살표. ●>■.', solve: () => q25Solve(['61', '18', '8x', 'y9'], true), answerNote: '지문은 "ㄱ방향/ㄴ방향", 그림은 "㉠/㉡"로 표기가 다릅니다. 유사문제는 ㉠/㉡로 통일했습니다.' },
    variants: [
      q25Variant(['91', 'x8', '8y', '16'], true, '91+98+86+16', ['위에서 보면 식 전체가 180° 돌아가 순서가 거꾸로 되고, 6은 9로, 9는 6으로 보입니다. 1과 8은 그대로입니다.', '두 방향의 합이 같으려면 ●를 돌린 숫자가 ■, ■를 돌린 숫자가 ●여야 합니다.', '●가 ■보다 크므로 ●=9, ■=6입니다.', '㉠방향의 식은 91+98+86+16입니다.'], '고정된 숫자와 ●, ■의 위치를 변경'),
      q25Variant(['6x', '85', 'y5', '29'], false, '66+85+95+29', ['위에서 보면 식 전체가 180° 돌아가 순서가 거꾸로 되고, 6은 9로, 9는 6으로 보입니다. 2, 5, 8은 그대로입니다.', '㉠방향의 합은 179+■×10+●이고, ㉡방향의 합은 179+(●를 돌린 숫자)×10+(■를 돌린 숫자)입니다.', '두 합이 같으려면 ●를 돌린 숫자가 ■여야 하고, ●가 ■보다 작으므로 ●=6, ■=9입니다.', '㉠방향의 식은 66+85+95+29입니다.'], '●를 일의 자리, ■를 십의 자리에 두고 ●<■ 조건으로 변경'),
      q25Variant(['y1', '96', '18', '8x'], true, '61+96+18+89', ['위에서 보면 식 전체가 180° 돌아가 순서가 거꾸로 되고, 6은 9로, 9는 6으로 보입니다. 1과 8은 그대로입니다.', '㉠방향의 합은 195+■×10+●이고, ㉡방향의 합은 195+(●를 돌린 숫자)×10+(■를 돌린 숫자)입니다.', '두 합이 같으려면 ●를 돌린 숫자가 ■여야 하고, ●가 ■보다 크므로 ●=9, ■=6입니다.', '㉠방향의 식은 61+96+18+89입니다.'], '●와 ■를 식의 양 끝 항에 두고 고정된 숫자를 변경')
    ]
  },
  {
    no: 26, subarea: '거리와 속력', detailType: '세 사람이 만나는 시간',
    learningPoint: '마주 보고 걸을 때 속력의 합으로 만나는 시각을 구하고 남은 거리를 이어서 계산하기',
    original: { hasFigure: true, note: '직선 위 세 사람: 첫째-215m-둘째-420m-셋째. 첫째 3m/s, 둘째 4m/s(셋째 쪽), 셋째 3초에 6m(첫째 쪽). 셋째가 둘째를 만난 뒤 첫째를 만나는 데 걸리는 시간.', solve: () => q26Solve({ ab: 215, bc: 420, va: 3, vb: 4, cSec: 3, cDist: 6 }), answerNote: '첫째 사람의 걷는 방향이 지문에 없습니다. 만나려면 셋째 쪽이어야 하므로 그렇게 풀었고, 유사문제에는 방향을 적었습니다.' },
    variants: [
      q26Variant({ ab: 180, bc: 480, va: 2, vb: 5, cSec: 4, cDist: 12 }, '72', ['C는 1초에 3m를 갑니다. B와 C는 1초에 5+3=8m씩 가까워지므로 480÷8=60초 후에 만납니다.', '60초 동안 A는 120m, C는 180m를 갔으므로 A와 C 사이는 660-120-180=360m입니다.', 'A와 C는 1초에 2+3=5m씩 가까워지므로 360÷5=72초 후에 만납니다.'], '거리와 세 사람의 빠르기를 변경'),
      q26Variant({ ab: 240, bc: 540, va: 2, vb: 5, cSec: 3, cDist: 12 }, '70', ['C는 1초에 4m를 갑니다. B와 C는 540÷(5+4)=60초 후에 만납니다.', '이때 A와 C 사이는 780-2×60-4×60=420m입니다.', '420÷(2+4)=70초 후에 만납니다.'], '거리와 세 사람의 빠르기를 변경'),
      q26Variant({ ab: 165, bc: 360, va: 3, vb: 7, cSec: 5, cDist: 10 }, '65', ['C는 1초에 2m를 갑니다. B와 C는 360÷(7+2)=40초 후에 만납니다.', '이때 A와 C 사이는 525-3×40-2×40=325m입니다.', '325÷(3+2)=65초 후에 만납니다.'], '거리와 세 사람의 빠르기를 변경')
    ]
  },
  {
    no: 27, subarea: '쌓은 주사위', detailType: '붙어 있는 면의 눈의 합',
    learningPoint: '붙어 있는 두 면의 눈의 합이 일정함을 알고 붙은 곳의 수 세기',
    original: { hasFigure: true, note: '3×3×3 주사위 27개. 보이는 앞면은 모두 3, 윗면 모두 1, 오른쪽 면 모두 2.', solve: () => q27Solve({ w: 3, h: 3, d: 3, front: 3, top: 1, right: 2 }), answerNote: '원문 지문·그림에 "마주 보는 면의 눈의 합이 7"인 주사위라는 조건이 없습니다. 유사문제에는 이 조건을 넣었습니다.' },
    variants: [
      q27Variant({ w: 4, h: 4, d: 4, front: 2, top: 1, right: 3 }, '1008', ['모든 주사위가 같은 방향이므로 붙은 두 면은 서로 마주 보는 면의 눈이고 합이 7입니다.', '붙은 곳은 좌우, 위아래, 앞뒤 방향으로 각각 3×4×4=48곳이므로 모두 144곳입니다.', '눈의 합은 144×7=1008입니다.'], '4×4×4로 키우고 눈의 방향을 변경'),
      q27Variant({ w: 4, h: 3, d: 3, front: 5, top: 4, right: 6 }, '525', ['붙은 두 면의 눈의 합은 항상 7입니다.', '붙은 곳은 좌우 3×3×3=27곳, 위아래 4×2×3=24곳, 앞뒤 4×3×2=24곳으로 모두 75곳입니다.', '눈의 합은 75×7=525입니다.'], '가로 4개인 직육면체 모양과 다른 눈 방향으로 변경'),
      q27Variant({ w: 5, h: 2, d: 3, front: 1, top: 5, right: 4 }, '413', ['붙은 두 면의 눈의 합은 항상 7입니다.', '붙은 곳은 좌우 4×2×3=24곳, 위아래 5×1×3=15곳, 앞뒤 5×2×2=20곳으로 모두 59곳입니다.', '눈의 합은 59×7=413입니다.'], '5×2×3 모양과 다른 눈 방향으로 변경')
    ]
  },
  {
    no: 28, subarea: '길의 경우의 수', detailType: '화살표를 따라가는 길',
    learningPoint: '화살표를 따라 각 점까지 오는 방법의 수를 앞에서부터 더하기',
    original: { hasFigure: true, note: '정사각형의 3×3 점 9개와 선분 16개(둘레 8, 가운데 가로·세로 4, 대각선 4). A는 위 가운데, B는 아래 가운데. 위·가운데에서 바깥과 아래로, 좌우 가운데에서 중앙으로, 중앙에서 아래 두 꼭짓점과 B로, 아래 꼭짓점에서 B로.', solve: () => q28Solve(Q28_ORIGINAL, 'TM', 'BM') },
    variants: [
      q28Variant(edges('TL>TM TM>TR TL>ML ML>BL TR>MR MR>BR BL>BM BM>BR TM>C C>BM ML>C C>MR TL>C TR>C C>BL C>BR'), 'TL', 'BR', '18', ['A에서 가까운 점부터 오는 방법의 수를 적습니다. 위 가운데 1, 오른쪽 위 1, 왼쪽 가운데 1입니다.', '중앙에는 A, 위 가운데, 오른쪽 위, 왼쪽 가운데에서 올 수 있으므로 4입니다.', '오른쪽 가운데는 1+4=5, 왼쪽 아래는 1+4=5, 아래 가운데는 4+5=9입니다.', 'B는 중앙, 오른쪽 가운데, 아래 가운데에서 오므로 4+5+9=18가지입니다.'], 'A를 왼쪽 위, B를 오른쪽 아래 꼭짓점으로 옮기고 화살표 방향을 다시 구성'),
      q28Variant(edges('TL>TM TM>TR ML>TL ML>BL TR>MR BR>MR BL>BM BM>BR C>TM C>BM ML>C C>MR TL>C C>TR C>BL C>BR'), 'ML', 'MR', '14', ['A에서 왼쪽 위로 1가지, 중앙은 A와 왼쪽 위에서 오므로 2가지입니다.', '위 가운데는 1+2=3, 오른쪽 위는 3+2=5입니다.', '왼쪽 아래는 1+2=3, 아래 가운데는 3+2=5, 오른쪽 아래는 5+2=7입니다.', 'B는 중앙, 오른쪽 위, 오른쪽 아래에서 오므로 2+5+7=14가지입니다.'], 'A와 B를 좌우 가운데로 옮기고 중앙에서 나가는 화살표를 늘림'),
      q28Variant(edges('TM>TL TM>TR TL>ML ML>BL TR>MR MR>BR BL>BM BM>BR TM>C C>BM C>ML C>MR TL>C TR>C C>BL C>BR'), 'TM', 'BR', '17', ['왼쪽 위와 오른쪽 위는 1가지씩이고, 중앙은 A와 두 꼭짓점에서 오므로 3가지입니다.', '왼쪽 가운데와 오른쪽 가운데는 1+3=4가지씩입니다.', '왼쪽 아래는 4+3=7, 아래 가운데는 3+7=10입니다.', 'B는 중앙, 오른쪽 가운데, 아래 가운데에서 오므로 3+4+10=17가지입니다.'], 'B를 오른쪽 아래로 옮기고 가운데 가로 화살표를 중앙에서 바깥으로 바꿈')
    ]
  },
  {
    no: 29, subarea: '큰 수의 곱 규칙', detailType: '곱의 각 자리 숫자의 합',
    learningPoint: '자릿수가 적은 곱셈에서 숫자 배열의 규칙을 찾아 큰 수로 넓히기',
    original: { hasFigure: false, note: '3333333333 × 3333333333(3이 10개)의 각 자리 숫자의 합.', solve: () => q29Solve(3, 3, 10) },
    variants: [
      q29Variant(6, 6, 8, '72', ['6×6=36, 66×66=4356, 666×666=443556처럼 4와 5가 하나씩 늘어납니다.', '6이 8개이면 4가 7개, 3이 1개, 5가 7개, 6이 1개입니다.', '숫자의 합은 4×7+3+5×7+6=72입니다.'], '3 대신 6이 8개인 수의 곱으로 변경'),
      q29Variant(9, 9, 12, '108', ['9×9=81, 99×99=9801, 999×999=998001처럼 9와 0이 하나씩 늘어납니다.', '9가 12개이면 9가 11개, 8이 1개, 0이 11개, 1이 1개입니다.', '숫자의 합은 9×11+8+1=108입니다.'], '9가 12개인 수의 곱으로 변경'),
      q29Variant(3, 6, 9, '81', ['3×6=18, 33×66=2178, 333×666=221778처럼 2와 7이 하나씩 늘어납니다.', '9자리 수이면 2가 8개, 1이 1개, 7이 8개, 8이 1개입니다.', '숫자의 합은 2×8+1+7×8+8=81입니다.'], '3이 반복되는 수와 6이 반복되는 수의 곱으로 변경')
    ]
  },
  {
    no: 30, subarea: '시계의 각', detailType: '시침과 분침이 이루는 각과 시각',
    learningPoint: '분침과 시침이 1분에 움직이는 각의 차로 직각과 주어진 각이 되는 시각 구하기',
    original: {
      hasFigure: false, note: '9시와 10시 사이 직각일 때 시작, 그 뒤 처음 174°가 될 때 마침. 두 시각을 모두 묻는다.',
      solve: () => q30Solve(9, 174),
      answerNote: '(2026-12-07 기록을 고쳤습니다.) 예전 기록 "10시 32 8/11분, 10시 48분"은 틀렸습니다. 시작은 9시 32 8/11분(9시대에 직각), 마침은 10시 20 8/11분입니다. 10시 48분의 두 바늘 각은 36°입니다.'
    },
    variants: [
      q30Variant(8, 174, '어느 학생이 아침에 축구를 시작할 때', '시작 8시 27 3/11분, 마침 9시 15 3/11분', ['8시에 시침은 분침보다 240° 앞서 있고, 분침은 1분에 5.5°씩 따라갑니다.', '8시대에 직각이 되는 때는 시침이 90° 앞설 때이므로 (240-90)÷5.5=27 3/11분입니다.', '그 뒤 겹친 다음 분침이 앞서며 174°가 될 때까지는 시작부터 90+174=264°를 더 따라가야 하므로 264÷5.5=48분이 걸립니다.', '따라서 시작은 8시 27 3/11분, 마침은 9시 15 3/11분입니다.'], '시작 시간대를 8시대로 변경'),
      q30Variant(9, 152, '어느 학생이 아침에 책 읽기를 시작할 때', '시작 9시 32 8/11분, 마침 10시 16 8/11분', ['9시에 시침은 분침보다 270° 앞서 있고, 분침은 1분에 5.5°씩 따라갑니다.', '직각은 (270-90)÷5.5=32 8/11분입니다.', '그 뒤 처음 152°가 될 때까지 90+152=242°를 더 따라가야 하므로 44분이 걸립니다.', '따라서 시작은 9시 32 8/11분, 마침은 10시 16 8/11분입니다.'], '마칠 때의 각을 152°로 변경'),
      q30Variant(8, 141, '어느 학생이 아침에 청소를 시작할 때', '시작 8시 27 3/11분, 마침 9시 9 3/11분', ['8시에 시침은 분침보다 240° 앞서 있고, 분침은 1분에 5.5°씩 따라갑니다.', '직각은 (240-90)÷5.5=27 3/11분입니다.', '그 뒤 처음 141°가 될 때까지 90+141=231°를 더 따라가야 하므로 42분이 걸립니다.', '따라서 시작은 8시 27 3/11분, 마침은 9시 9 3/11분입니다.'], '8시대, 마칠 때의 각 141°로 변경')
    ]
  }
];

/* 22번 유사문제의 정답·풀이는 윗면·앞면·오른쪽 면을 칸마다 갱신해 채운다. */
function q22Fill(variant, spec) {
  let t = spec.top, f = spec.front, r = spec.right;
  const tops = [], hits = [];
  spec.moves.split('').forEach((m, i) => {
    if (m === 'E') [t, r] = [7 - r, t];
    else if (m === 'N') [t, f] = [f, 7 - t];
    else [t, f] = [7 - f, t];
    tops.push(`${CIRCLED[i]}${t}`);
    if (t === spec.top) hits.push(i + 1);
  });
  variant.answer = hits.join(', ');
  variant.solutionSteps = [
    `처음 윗면은 ${spec.top}, 앞면은 ${spec.front}, 오른쪽 면은 ${spec.right}이고, 보이지 않는 면은 마주 보는 면과의 합이 7이 되는 수입니다.`,
    '오른쪽으로 구르면 왼쪽 면이, 뒤로 구르면 앞면이, 앞으로 구르면 뒷면이 새 윗면이 됩니다.',
    `칸마다 윗면을 적으면 ${tops.join(', ')}입니다.`,
    `윗면이 ${spec.top}인 칸은 ${hits.join(', ')}번입니다.`
  ];
}
[{ top: 1, front: 2, right: 3, moves: 'EEENEESENNEESE' }, { top: 3, front: 5, right: 1, moves: 'EENNEEESEENNEE' }, { top: 4, front: 1, right: 5, moves: 'EEEENENEESSENE' }]
  .forEach((spec, i) => q22Fill(questions[21].variants[i], spec));

module.exports = { round: 1, approval: { id: "chat 2026-12-07 middle1-4", approvedAt: "2026-12-07" }, questions };
