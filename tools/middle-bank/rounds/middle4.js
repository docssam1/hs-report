'use strict';
/* 중급 4회 유사문제 원고. 원문 PDF 6쪽을 번호별로 직접 보고 작성했다. 승인 전이므로 approval 은 null. */
const { figure, line, rect, circle, polygon, path, text, cards, digit, permutations, product, range, only } = require('../lib');

const MINUS = '−';
const sum = list => list.reduce((a, b) => a + b, 0);
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// 숫자를 읽었을 때의 받침에 맞는 조사
const iga = n => n + ([0, 1, 3, 6, 7, 8].includes(n % 10) ? '이' : '가');
const ro = n => n + ([0, 3, 6].includes(n % 10) ? '으로' : '로');
const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

function question(no, label, learningPoint, original, variants) {
  return { no, subarea: label, detailType: label, learningPoint, original, variants };
}

/* ───────── 1. 수 카드로 만든 세 자리 수의 합 ───────── */
function cardSum(values) {
  return sum(permutations(values, 3).map(p => Number(p.join(''))));
}
function cardFigure(values) {
  const w = values.length * 56 + 8;
  return figure(w, 58, cards(10, 7, values, { w: 36, h: 44, gap: 20, size: 21 }), '숫자 카드 ' + values.join(', '));
}
function cardVariant(values, answer) {
  const n = values.length, each = (n - 1) * (n - 2), total = sum(values);
  return {
    text: '다음 수 카드 중 세 장을 한 번씩만 사용하여 세 자리 수를 만들려고 합니다. 만들 수 있는 모든 세 자리 수의 합을 구하시오.',
    answer, figure: cardFigure(values),
    solutionSteps: [
      `만들 수 있는 세 자리 수는 ${n}×${n - 1}×${n - 2}＝${n * each}개입니다.`,
      `백·십·일의 자리마다 각 숫자는 ${each}번씩 나옵니다.`,
      `숫자의 합은 ${values.join('＋')}＝${total}이므로 모든 수의 합은 ${total}×${each}×111＝${answer}입니다.`
    ],
    solve: () => String(cardSum(values)),
    change: `카드를 ${values.join(', ')} (${n}장)로 바꿈`
  };
}

/* ───────── 2. 별을 포함하는 직사각형 ───────── */
function starRectCount(cols, rows, sc, sr) {
  let count = 0;
  for (let x1 = 0; x1 < cols; x1++) for (let x2 = x1 + 1; x2 <= cols; x2++)
    for (let y1 = 0; y1 < rows; y1++) for (let y2 = y1 + 1; y2 <= rows; y2++)
      if (x1 <= sc && sc < x2 && y1 <= sr && sr < y2) count++;
  return count;
}
function starPoints(cx, cy, r) {
  return range(0, 9).map(i => {
    const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * 0.42 : r;
    return [+(cx + k * Math.cos(a)).toFixed(2), +(cy + k * Math.sin(a)).toFixed(2)];
  });
}
function starGridFigure(cols, rows, sc, sr) {
  const c = 34;
  let body = '';
  for (let i = 0; i <= cols; i++) body += line(10 + i * c, 10, 10 + i * c, 10 + rows * c, { width: 1.2 });
  for (let j = 0; j <= rows; j++) body += line(10, 10 + j * c, 10 + cols * c, 10 + j * c, { width: 1.2 });
  body += polygon(starPoints(10 + sc * c + c / 2, 10 + sr * c + c / 2 + 1, 11), { fill: '#222', width: 0.5 });
  return figure(cols * c + 20, rows * c + 20, body, `가로 ${cols}칸, 세로 ${rows}칸의 모눈과 별 한 개`);
}
function starVariant(cols, rows, sc, sr, answer) {
  const left = sc + 1, right = cols - sc, up = sr + 1, down = rows - sr;
  return {
    text: '아래 도형에서 ★을 포함하는 크고 작은 직사각형은 모두 몇 개입니까?',
    answer, unit: '개', figure: starGridFigure(cols, rows, sc, sr),
    solutionSteps: [
      `직사각형의 왼쪽 변은 ★의 왼쪽에 있는 세로선 ${left}개 중에서, 오른쪽 변은 오른쪽에 있는 세로선 ${right}개 중에서 고릅니다.`,
      `위쪽 변은 ${up}가지, 아래쪽 변은 ${down}가지를 고를 수 있습니다.`,
      `따라서 (${left}×${right})×(${up}×${down})＝${answer}개입니다.`
    ],
    solve: () => String(starRectCount(cols, rows, sc, sr)),
    change: `모눈을 가로 ${cols}칸·세로 ${rows}칸으로, ★을 왼쪽에서 ${sc + 1}번째·위에서 ${sr + 1}번째 칸으로 바꿈`
  };
}

/* ───────── 3. 반복되는 색칠 규칙 ───────── */
// 사분면 번호: 0 왼쪽 위, 1 오른쪽 위, 2 왼쪽 아래, 3 오른쪽 아래
function nestedSquares(stage, rule, x, y, size, out = []) {
  const half = size / 2;
  for (let q = 0; q < 4; q++) {
    const qx = x + (q % 2) * half, qy = y + Math.floor(q / 2) * half;
    if (q === rule.next && stage > 1) nestedSquares(stage - 1, rule, qx, qy, half, out);
    else out.push({ x: qx, y: qy, size: half, shaded: rule.shaded.includes(q) });
  }
  return out;
}
function nestedDiff(rule, from, to) {
  const full = 2 ** to;
  const area = stage => sum(nestedSquares(stage, rule, 0, 0, full).filter(s => s.shaded).map(s => s.size * s.size));
  const top = area(to) - area(from), bottom = full * full, g = gcd(top, bottom);
  return `${top / g}/${bottom / g}`;
}
function nestedFigure(rule) {
  const size = 88, names = ['첫 번째', '두 번째', '세 번째'];
  let body = '';
  names.forEach((name, i) => {
    const x = 8 + i * 122;
    nestedSquares(i + 1, rule, x, 8, size).forEach(s => { body += rect(s.x, s.y, s.size, s.size, { fill: s.shaded ? '#c9d6a8' : '#fff', width: 0.9 }); });
    body += text(x + size / 2, 112, name, { size: 13 });
  });
  body += text(384, 52, '……', { size: 15 });
  return figure(404, 126, body, '일정한 규칙으로 색칠한 첫 번째부터 세 번째까지의 정사각형');
}
const ORDINAL = { 3: '세', 4: '네', 5: '다섯' };
function nestedVariant(rule, to, answer, steps, change) {
  return {
    text: `정사각형을 일정한 규칙으로 색칠했습니다. ${ORDINAL[to]} 번째 도형에서 ${ORDINAL[to - 1]} 번째 도형보다 더 색칠한 부분은 전체의 얼마인지 분수로 나타내시오.`,
    answer, answerContract: { kind: 'fraction' }, figure: nestedFigure(rule), solutionSteps: steps,
    solve: () => nestedDiff(rule, to - 1, to), change
  };
}

/* ───────── 4. 일주일 날짜의 합과 요일 ───────── */
function weekdayFromWeekSum(weekSum, day, days) {
  const found = [];
  for (let first = 0; first < 7; first++) {
    const weekday = d => (first + d - 1) % 7;
    for (let d = 1; d + 6 <= days; d++) {
      if (weekday(d) === 0 && sum(range(d, d + 6)) === weekSum) found.push(WEEK[weekday(day)] + '요일');
    }
  }
  return only(found, '요일');
}
function calendarVariant(month, weekSum, day, answer) {
  const mid = weekSum / 7, diff = day - mid, rest = ((diff % 7) + 7) % 7;
  return {
    text: `어느 해의 ${month}월 중 일요일부터 토요일까지 일주일 동안의 날짜를 나타내는 수를 모두 더하면 ${weekSum}입니다. 이 해의 ${month}월 ${day}일은 무슨 요일입니까?`,
    answer, answerContract: { kind: 'text', format: '요일' },
    solutionSteps: [
      `연속하는 7일의 날짜 합은 가운데 날짜의 7배이므로 가운데 날인 수요일은 ${weekSum}÷7＝${mid}일입니다.`,
      diff >= 0 ? `${day}일은 ${mid}일에서 ${diff}일 뒤이고, 7일마다 같은 요일이 되므로 ${rest ? `수요일에서 ${rest}일 뒤와 같습니다` : '수요일과 같은 요일입니다'}.`
        : `${day}일은 ${mid}일에서 ${-diff}일 앞이고, 7일마다 같은 요일이 되므로 수요일에서 ${rest}일 뒤와 같습니다.`,
      `따라서 ${month}월 ${day}일은 ${answer}입니다.`
    ],
    solve: () => weekdayFromWeekSum(weekSum, day, 31),
    change: `달·일주일 날짜 합(${weekSum})·묻는 날짜(${day}일)를 바꿈`
  };
}

/* ───────── 5. 보라색 조각의 최대 개수 ───────── */
// h[i][j]: i는 오른쪽 아래(옆) 방향, j는 왼쪽 아래(앞) 방향의 위치. colored: 보라색이 보이는 기둥.
const heightAt = (h, i, j) => (h[i] && h[i][j]) || 0;
function pieceFigure(model) {
  const { h, len, colored } = model, e = 30, a = e * Math.sqrt(3) / 2, b = e / 2;
  const rows = h.length, cols = h[0].length, top = Math.max(...h.flat());
  const width = (rows + cols) * a + 96 + 90, oy = top * e + 30, ox = cols * a + 40;
  const P = (i, j, k) => [+(ox + (i - j) * a).toFixed(2), +(oy + (i + j) * b - k * e).toFixed(2)];
  const WOOD = ['#fdfbd8', '#fbcb9a', '#b8916f'], PURPLE = ['#a54aa6', '#8d3b8f', '#732f78'];
  let body = '';
  const corner = P(0, 0, heightAt(h, 0, 0));
  body += line(corner[0], corner[1], corner[0], corner[1] - 24, { width: 1 }) + text(corner[0] + 18, corner[1] - 16, '↓위', { size: 12 });
  const leftEnd = P(0, cols, 0), rightEnd = P(rows, 0, 0);
  body += line(leftEnd[0], leftEnd[1], leftEnd[0] - 32, leftEnd[1] + 18, { width: 1 }) + text(leftEnd[0] + 2, leftEnd[1] + 24, '앞↗', { size: 12 });
  body += line(rightEnd[0], rightEnd[1], rightEnd[0] + 32, rightEnd[1] + 18, { width: 1 }) + text(rightEnd[0] - 2, rightEnd[1] + 24, '↖옆', { size: 12 });
  const cells = [];
  h.forEach((row, i) => row.forEach((value, j) => range(1, value).forEach(k => value && cells.push([i, j, k]))));
  cells.sort((p, q) => (p[0] + p[1] + p[2]) - (q[0] + q[1] + q[2]));
  cells.forEach(([i, j, k]) => {
    const isPurple = k <= len && colored.some(c => c[0] === i && c[1] === j), tone = isPurple ? PURPLE : WOOD;
    const face = (pts, fill) => polygon(pts, { fill, width: 0.9 });
    if (heightAt(h, i, j) === k) body += face([P(i, j, k), P(i + 1, j, k), P(i + 1, j + 1, k), P(i, j + 1, k)], tone[0]);
    if (heightAt(h, i, j + 1) < k) body += face([P(i, j + 1, k), P(i + 1, j + 1, k), P(i + 1, j + 1, k - 1), P(i, j + 1, k - 1)], tone[1]);
    if (heightAt(h, i + 1, j) < k) body += face([P(i + 1, j, k), P(i + 1, j + 1, k), P(i + 1, j + 1, k - 1), P(i + 1, j, k - 1)], tone[2]);
  });
  // 오른쪽 위: 보라색 조각 한 개
  const s = 22, sa = s * Math.sqrt(3) / 2, sb = s / 2, bx = width - 84, px = bx + 37, py = 10 + 12 + len * s;
  const Q = (i, j, k) => [+(px + (i - j) * sa).toFixed(2), +(py + (i + j) * sb - k * s).toFixed(2)];
  body += rect(bx, 8, 74, len * s + s + 26, { stroke: '#999', width: 1 });
  range(1, len).forEach(k => {
    body += polygon([Q(0, 1, k), Q(1, 1, k), Q(1, 1, k - 1), Q(0, 1, k - 1)], { fill: PURPLE[1], width: 0.9 });
    body += polygon([Q(1, 0, k), Q(1, 1, k), Q(1, 1, k - 1), Q(1, 0, k - 1)], { fill: PURPLE[2], width: 0.9 });
  });
  body += polygon([Q(0, 0, len), Q(1, 0, len), Q(1, 1, len), Q(0, 1, len)], { fill: PURPLE[0], width: 0.9 });
  const height = Math.max(oy + (rows + cols) * b + 16, len * s + s + 44);
  return figure(Math.ceil(width), Math.ceil(height), body, `쌓기나무 ${len}개 높이의 보라색 조각과, 보라색 조각 위에 쌓기나무를 쌓은 입체도형`);
}
// 시선 방향(1,1,1)으로 면 위의 점에서 광선을 쏘아 보이는 쌓기나무를 직접 판정한 뒤, 기둥마다 가능한 조각 수를 시험한다.
function maxPieces({ h, len, colored }) {
  const filled = (x, y, z) => x >= 0 && y >= 0 && z >= 0 && z < heightAt(h, Math.floor(x), Math.floor(y));
  const seen = (i, j, k) => {
    const faces = [[i + 1, j + 0.47, k - 0.53], [i + 0.47, j + 1, k - 0.51], [i + 0.47, j + 0.53, k]];
    return faces.some(([x, y, z]) => {
      for (let t = 0.01; t < 12; t += 0.01) if (filled(x + t, y + t, z + t)) return false;
      return true;
    });
  };
  let total = 0;
  h.forEach((row, i) => row.forEach((value, j) => {
    const purpleTop = colored.some(c => c[0] === i && c[1] === j) ? len : 0;
    const visible = range(1, value).filter(k => value > 0 && seen(i, j, k));
    // 조각 m개가 1층부터 m×len층까지 찬다고 놓으면, 보이는 칸의 색(보라/살색)이 모두 맞아야 한다.
    const possible = range(0, Math.floor(value / len)).filter(m => visible.every(k => (k <= m * len) === (k <= purpleTop)));
    if (!possible.length) throw new Error('보이는 색과 맞는 배치가 없습니다');
    total += Math.max(...possible);
  }));
  return total;
}
function pieceVariant(model, answer, hiddenText, change) {
  return {
    text: '다음은 오른쪽 위 그림과 같은 보라색 조각을 여러 개 쌓고, 그 위에 쌓기나무를 쌓아 만든 입체도형입니다. 보라색 조각의 최대 개수를 구하시오. (단, 보라색 조각은 보기처럼 세워서 쌓습니다.)',
    answer, unit: '개', figure: pieceFigure(model),
    solutionSteps: [
      `보라색 조각은 쌓기나무 ${model.len}개 높이이고 바닥에서부터 놓입니다. 아래쪽 ${model.len}층에 살색 쌓기나무가 보이는 자리에는 놓을 수 없습니다.`,
      `보라색이 직접 보이는 자리는 ${model.colored.length}곳입니다.`,
      `아래 ${model.len}층이 모두 가려져 보라색을 넣을 수 있는 자리는 ${hiddenText}입니다.`,
      `따라서 보라색 조각은 최대 ${model.colored.length}＋${Number(answer) - model.colored.length}＝${answer}개입니다.`
    ],
    solve: () => String(maxPieces(model)), change
  };
}

/* ───────── 6. 두 숫자의 자리를 바꾸어 바른 식 만들기 ───────── */
function evaluate(numbers, ops) {
  return numbers.slice(1).reduce((v, n, i) => (ops[i] === '+' ? v + n : v - n), numbers[0]);
}
function equationString(numbers, ops, result) {
  return numbers.map((n, i) => (i ? (ops[i - 1] === '+' ? '+' : MINUS) : '') + n).join('') + '=' + result;
}
function swapFixes({ numbers, ops, result }) {
  const digits = (numbers.join('') + result).split(''), found = new Set();
  for (let i = 0; i < digits.length; i++) for (let j = i + 1; j < digits.length; j++) {
    if (digits[i] === digits[j]) continue;
    const d = digits.slice();
    [d[i], d[j]] = [d[j], d[i]];
    if ([0, 2, 4, 6, 8].some(k => d[k] === '0')) continue;
    const next = range(0, 4).map(k => Number(d[2 * k] + d[2 * k + 1]));
    if (evaluate(next.slice(0, 4), ops) === next[4]) found.add(equationString(next.slice(0, 4), ops, next[4]));
  }
  return [...found];
}
function equationFigure({ numbers, ops, result }) {
  const shown = numbers.map((n, i) => (i ? (ops[i - 1] === '+' ? ' ＋ ' : ' － ') : '') + n).join('') + ' ＝ ' + result;
  return figure(340, 52, text(170, 27, shown, { size: 26 }), '잘못된 식 ' + shown);
}
function equationVariant(model, answer, pair) {
  const wrong = evaluate(model.numbers, model.ops), gap = wrong - model.result;
  return {
    text: '아래 잘못된 식에서 두 숫자의 위치를 바꾸어 올바른 식이 되도록 고쳐 쓰시오.',
    answer, answerContract: { kind: 'text', format: '고친 식' }, figure: equationFigure(model),
    solutionSteps: [
      `왼쪽을 그대로 계산한 값은 ${wrong}입니다. ${iga(model.result)} 되려면 ${Math.abs(gap)}만큼 ${gap > 0 ? '작아져야' : '커져야'} 합니다.`,
      `더하는 수와 빼는 수에서 숫자를 하나씩 골라 서로 바꾸어 차이가 ${iga(Math.abs(gap))} 되는 경우를 찾으면 ${pair}입니다.`,
      `바꾼 식은 ${answer}이고, 계산 결과가 맞습니다.`
    ],
    solve: () => only(swapFixes(model), '고친 식'),
    change: `수와 계산 순서를 바꾸고 답이 하나뿐인 식으로 구성함(원문은 차 66, 이 문항은 차 ${Math.abs(gap)})`
  };
}

/* ───────── 7. 약속한 기호의 규칙 ───────── */
function ruleValue({ examples, ask }) {
  const tens = n => (n >= 10 ? Math.floor(n / 10) % 10 : null);
  const digitSum = n => String(n).split('').reduce((s, c) => s + Number(c), 0);
  const rules = [];
  [(a, b) => a * b, (a, b) => a + b, (a, b) => Math.abs(a - b)].forEach(op => {
    rules.push((a, b) => op(a, b), (a, b) => tens(op(a, b)), (a, b) => op(a, b) % 10, (a, b) => digitSum(op(a, b)));
  });
  const answers = rules.filter(f => examples.every(([a, b, r]) => f(a, b) === r)).map(f => f(ask[0], ask[1]));
  return String(only([...new Set(answers)], '규칙의 값'));
}
function ruleFigure({ examples, ask }) {
  const rows = examples.map(e => [e[0], e[1], e[2]]).concat([[ask[0], ask[1], null]]);
  let body = '';
  rows.forEach(([a, b, r], i) => {
    const y = 20 + i * 30;
    body += text(40, y, a, { size: 18, anchor: 'end' }) + polygon([[58, y - 7], [72, y], [58, y + 7]], { fill: '#111', width: 0.5 });
    body += text(102, y, b, { size: 18, anchor: 'end' }) + text(122, y, '＝', { size: 18 });
    body += r === null ? rect(139, y - 10, 21, 21, { width: 1.2 }) : text(150, y, r, { size: 18 });
  });
  return figure(190, rows.length * 30 + 10, body, '기호 ▶를 사용한 식 ' + rows.length + '개');
}
function ruleVariant(model, answer, steps, change) {
  return {
    text: '아래와 같은 규칙에서 빈칸에 알맞은 수를 구하시오.',
    answer, figure: ruleFigure(model), solutionSteps: steps, solve: () => ruleValue(model), change
  };
}

/* ───────── 8. 방의 표시대로 미로 따라가기 ───────── */
// o: 오른쪽으로 꺾기, ^: 왼쪽으로 꺾기, *: 똑바로. entry: 아래에서 들어가는 열(0부터).
function mazeExit({ grid, entry }) {
  let row = grid.length - 1, col = entry, dr = -1, dc = 0;
  const visited = new Set();
  while (row >= 0) {
    if (row >= grid.length || col < 0 || col >= grid[0].length) throw new Error('옆이나 아래로 나갑니다');
    const key = row + ',' + col;
    if (visited.has(key)) throw new Error('같은 방을 다시 지납니다');
    visited.add(key);
    if (grid[row][col] === 'o') [dr, dc] = [dc, -dr];
    else if (grid[row][col] === '^') [dr, dc] = [-dc, dr];
    row += dr; col += dc;
  }
  return col + 1;
}
function mazeFigure({ grid, entry }) {
  const c = 38, x0 = 12, y0 = 10, cols = grid[0].length, rows = grid.length + 1, bottom = y0 + rows * c;
  let body = '';
  for (let i = 1; i < cols; i++) body += line(x0 + i * c, y0, x0 + i * c, bottom, { width: 0.8, dash: '3 2', stroke: '#555' });
  for (let r = 1; r < rows; r++) body += line(x0, y0 + r * c, x0 + cols * c, y0 + r * c, { width: 0.8, dash: '3 2', stroke: '#555' });
  body += line(x0, y0, x0 + cols * c, y0) + line(x0, y0, x0, bottom) + line(x0 + cols * c, y0, x0 + cols * c, bottom);
  body += line(x0, bottom, x0 + entry * c, bottom) + line(x0 + (entry + 1) * c, bottom, x0 + cols * c, bottom);
  range(0, cols - 1).forEach(i => {
    const cx = x0 + i * c + c / 2, cy = y0 + c / 2;
    body += circle(cx, cy, 11, { width: 1.1 }) + text(cx, cy + 0.5, i + 1, { size: 14 });
  });
  grid.forEach((line_, r) => line_.split('').forEach((s, i) => {
    const cx = x0 + i * c + c / 2, cy = y0 + (r + 1) * c + c / 2;
    if (s === 'o') body += circle(cx, cy, 9, { width: 1.3 });
    else if (s === '^') body += polygon([[cx, cy - 9], [cx + 10, cy + 8], [cx - 10, cy + 8]], { width: 1.3 });
    else body += polygon(starPoints(cx, cy + 1, 10), { width: 1.1 });
  }));
  const ax = x0 + entry * c + c / 2;
  body += polygon([[ax, bottom + 8], [ax + 7, bottom + 17], [ax + 2.5, bottom + 17], [ax + 2.5, bottom + 27], [ax - 2.5, bottom + 27], [ax - 2.5, bottom + 17], [ax - 7, bottom + 17]], { fill: '#111', width: 0.5 });
  body += text(ax + 14, bottom + 19, '입구', { size: 14, anchor: 'start' });
  return figure(Math.max(cols * c + 24, ax + 56), bottom + 36, body, `방 표시가 있는 가로 ${cols}칸 미로와 번호가 적힌 방, 입구`);
}
function mazeVariant(model, answer, route, change) {
  return {
    text: '미로 안의 방 중에서 ☆이 그려진 방은 똑바로 지나가고, ○가 그려진 방에서는 오른쪽으로 꺾어서 가고, △가 그려진 방에서는 왼쪽으로 꺾어서 가면 보물이 숨겨진 방에 도착합니다. 입구로 들어갈 때 보물이 숨겨진 방은 몇 번입니까?',
    answer, unit: '번', figure: mazeFigure(model),
    solutionSteps: [
      '입구에서는 위쪽을 보고 들어갑니다. 방에 들어갈 때마다 지금 가던 방향을 기준으로 오른쪽·왼쪽을 정합니다.',
      `들어간 방부터 차례로 움직이는 방향을 쓰면 ${route}입니다.`,
      `마지막에 위로 올라가 ${answer}번 방에 도착합니다.`
    ],
    solve: () => String(mazeExit(model)), change
  };
}

/* ───────── 9. 색칠한 두 면을 잇는 쌓기나무 ───────── */
// 좌표: x 오른쪽, y 위, z 뒤. 원문과 같은 ㄷ자 모양과 색칠 면 두 개(앞면, 윗면).
function cShape({ bottom, height, topDepth, topRight, arm }) {
  const cubes = [];
  range(0, bottom - 1).forEach(x => cubes.push([x, 0, 0]));
  range(1, height - 1).forEach(y => cubes.push([0, y, 0]));
  range(1, topDepth - 1).forEach(z => cubes.push([0, height - 1, z]));
  range(1, topRight).forEach(x => cubes.push([x, height - 1, topDepth - 1]));
  const front = [topRight, height - 1, topDepth - 2];
  cubes.push(front);
  range(1, arm - 1).forEach(z => cubes.push([bottom - 1, 0, z]));
  const side = [bottom, 0, arm - 1];
  cubes.push(side);
  return { cubes, front, side };
}
function cubeFigure(model) {
  const { cubes, front, side } = cShape(model), s = 28, dx = 15, dy = 14;
  const maxX = Math.max(...cubes.map(c => (c[0] + 1) * s + (c[2] + 1) * dx));
  const maxY = Math.max(...cubes.map(c => (c[1] + 1) * s + (c[2] + 1) * dy));
  const ox = 10, oy = maxY + 10;
  const same = (a, b) => a.join() === b.join();
  let body = '';
  cubes.slice().sort((a, b) => (b[2] - a[2]) || (a[1] - b[1]) || (a[0] - b[0])).forEach(cube => {
    const [x, y, z] = cube, X = ox + x * s + z * dx, Y = oy - y * s - z * dy;
    body += polygon([[X, Y - s], [X + dx, Y - s - dy], [X + s + dx, Y - s - dy], [X + s, Y - s]], { fill: same(cube, side) ? '#d9912f' : '#f4f4f5', width: 0.9 });
    body += polygon([[X + s, Y - s], [X + s + dx, Y - s - dy], [X + s + dx, Y - dy], [X + s, Y]], { fill: '#c4c5c9', width: 0.9 });
    body += rect(X, Y - s, s, s, { fill: same(cube, front) ? '#d9912f' : '#dedfe3', width: 0.9 });
  });
  return figure(maxX + 20, maxY + 20, body, '크기가 같은 쌓기나무를 면끼리 붙인 ㄷ자 모양과 색칠된 두 면');
}
function cubeBridge(model) {
  const { cubes, front, side } = cShape(model);
  const used = new Set(cubes.map(String));
  const start = [front[0], front[1], front[2] - 1], goal = [side[0], side[1] + 1, side[2]];
  if (used.has(String(start)) || used.has(String(goal))) throw new Error('색칠 면이 막혀 있습니다');
  let layer = [start], count = 1;
  const seen = new Set([String(start)]);
  while (!seen.has(String(goal))) {
    const next = [];
    layer.forEach(p => [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(d => {
      const q = p.map((v, i) => v + d[i]), key = String(q);
      if (q.some(v => v < -3 || v > 20) || used.has(key) || seen.has(key)) return;
      seen.add(key); next.push(q);
    }));
    layer = next; count++;
  }
  return count;
}
function cubeVariant(model, answer, gaps, change) {
  return {
    text: '다음 그림은 크기가 같은 정육면체 모양의 쌓기나무를 면끼리 맞붙여서 만든 입체도형입니다. 색칠된 두 면에 쌓기나무를 계속 이어 붙여서 이들을 연결하려고 합니다. 가장 적은 개수로 연결하려면 필요한 쌓기나무는 몇 개입니까?',
    answer, unit: '개', figure: cubeFigure(model),
    solutionSteps: [
      '색칠된 면에 맞닿는 첫 쌓기나무의 자리를 각각 정합니다. 앞면에는 바로 앞자리, 윗면에는 바로 윗자리입니다.',
      `두 자리는 ${gaps} 떨어져 있습니다.`,
      `한 번 붙일 때 한 칸씩만 움직이므로 처음 자리까지 세어 (칸 수의 합)＋1＝${answer}개가 필요합니다.`
    ],
    solve: () => String(cubeBridge(model)), change
  };
}

/* ───────── 10. 각 자리 숫자의 합 ───────── */
const digitSumOf = n => String(n).split('').reduce((s, c) => s + Number(c), 0);
function digitSumVariant(target, answer, steps) {
  return {
    text: `1부터 1000까지의 자연수 중 각 자리의 숫자의 합이 ${target}인 수는 모두 몇 개입니까?`,
    answer, unit: '개', solutionSteps: steps,
    solve: () => String(range(1, 1000).filter(n => digitSumOf(n) === target).length),
    change: `숫자의 합을 12에서 ${target}로 바꿈`
  };
}

/* ───────── 11. 숫자를 한 번씩 써서 만드는 식의 최댓값 ───────── */
function maxExpression(digits, headLength) {
  return Math.max(...permutations(digits).map(p => Number(p.slice(0, headLength).join('')) -
    Number(p.slice(headLength, headLength + 2).join('')) * Number(p.slice(headLength + 2).join(''))));
}
function boxFigure(headLength) {
  const s = 26;
  let body = '', x = 8;
  const boxes = n => range(1, n).forEach(() => { body += rect(x, 10, s, s, { width: 1.3 }); x += s + 2; });
  boxes(headLength); body += text(x + 10, 23, '－', { size: 18 }); x += 22;
  boxes(2); body += text(x + 10, 23, '×', { size: 18 }); x += 22;
  boxes(2);
  return figure(x + 8, 46, body, `${headLength}자리 수에서 두 자리 수끼리의 곱을 빼는 빈칸 식`);
}
function maxVariant(digits, headLength, answer, head, pairA, pairB, intro, change) {
  return {
    text: `${intro} 한 번씩만 사용하여 다음과 같은 식을 만들 때, 계산 결과 중 가장 큰 값을 구하시오.`,
    answer, figure: boxFigure(headLength),
    solutionSteps: [
      `앞의 수는 가장 크게, 빼는 곱은 가장 작게 만들어야 하므로 큰 숫자로 ${head}${[0, 1, 3, 6, 7, 8].includes(Number(head) % 10) ? '을' : '를'} 만듭니다.`,
      `남은 숫자로 곱을 가장 작게 하려면 작은 두 숫자를 십의 자리에 놓습니다. ${pairA}×${pairB}가 가장 작습니다.`,
      `따라서 ${head}－${pairA}×${pairB}＝${answer}입니다.`
    ],
    solve: () => String(maxExpression(digits, headLength)), change
  };
}

/* ───────── 12. 수 배열표 전체의 합 ───────── */
function tableSum({ rows, cols, start }) {
  let total = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) total += start + r + c;
  return total;
}
function tableFigure({ rows, cols, start }) {
  const at = (r, c) => start + r + c;
  const xs = [30, 66, 102, 138, 174, 210], tail = [284, 330, 378];
  let body = rect(4, 4, 412, 134, { rx: 12, stroke: '#aaa', width: 1.3 });
  const row = (r, y) => {
    xs.forEach((x, c) => { body += text(x, y, at(r, c) + ',', { size: 13 }); });
    body += text(246, y, '…,', { size: 13 });
    tail.forEach((x, k) => { body += text(x, y, at(r, cols - 3 + k) + (k < 2 ? ',' : ''), { size: 13 }); });
  };
  row(0, 28); row(1, 52); row(2, 76);
  body += text(210, 97, '⋮', { size: 15 });
  row(rows - 1, 120);
  return figure(420, 142, body, `${start}부터 시작하여 가로와 세로로 1씩 커지는 수 배열표`);
}
function tableVariant(model, answer, change) {
  const first = sum(range(model.start, model.start + model.cols - 1));
  const last = first + (model.rows - 1) * model.cols;
  return {
    text: '다음 수 배열표에서 모든 수의 합을 구하시오.',
    answer, figure: tableFigure(model),
    solutionSteps: [
      `첫째 줄은 ${model.start}부터 ${model.start + model.cols - 1}까지 ${model.cols}개이므로 합은 ${first}입니다.`,
      `한 줄 내려갈 때마다 ${model.cols}개의 수가 각각 1씩 커지고, 각 줄의 첫 수는 ${model.start}부터 ${model.start + model.rows - 1}까지이므로 모두 ${model.rows}줄입니다. 마지막 줄의 합은 ${last}입니다.`,
      `줄의 합이 일정하게 커지므로 (${first}＋${last})×${model.rows}÷2＝${answer}입니다.`
    ],
    solve: () => String(tableSum(model)), change
  };
}

/* ───────── 13. 막대 조각으로 계단 모양 만들기 ───────── */
function stairCells(rows) {
  return rows.flatMap(([offset, length], r) => range(offset, offset + length - 1).map(c => [r, c]));
}
function stairTilings(rows, pieces) {
  const cells = stairCells(rows), inside = new Set(cells.map(String)), used = new Set(), left = pieces.slice();
  let count = 0;
  (function place() {
    const free = cells.find(c => !used.has(String(c)));
    if (!free) { if (!left.length) count++; return; }
    for (let i = 0; i < left.length; i++) {
      const length = left[i];
      (length === 1 ? [[0, 1]] : [[0, 1], [1, 0]]).forEach(([dr, dc]) => {
        const cover = range(0, length - 1).map(k => String([free[0] + dr * k, free[1] + dc * k]));
        if (!cover.every(c => inside.has(c) && !used.has(c))) return;
        cover.forEach(c => used.add(c)); left.splice(i, 1);
        place();
        left.splice(i, 0, length); cover.forEach(c => used.delete(c));
      });
    }
  })();
  return count;
}
function stairRows(n, shape) {
  if (shape === 'right') return range(1, n).map(k => [n - k, k]);
  if (shape === 'down') return range(1, n).map(k => [0, n - k + 1]);
  return range(1, n).map(k => [0, k]);
}
function stairFigure(n, shape) {
  const p = 15, rows = stairRows(n, shape), columns = n > 4 ? 2 : 1, perColumn = Math.ceil(n / columns);
  const boxH = perColumn * (p + 10) + 18, leftW = 18 + Math.min(perColumn, n) * p + 16 + n * p + 14;
  let body = rect(4, 16, leftW, boxH, { rx: 6, stroke: '#999', width: 1 });
  body += rect(4 + leftW / 2 - 22, 8, 44, 17, { rx: 3, fill: '#888', stroke: '#888' }) + text(4 + leftW / 2, 17, '보기', { size: 12, fill: '#fff' });
  range(1, n).forEach(k => {
    const col = k <= perColumn ? 0 : 1, row = (k - 1) % perColumn;
    const x = 18 + col * (perColumn * p + 16), y = 34 + row * (p + 10);
    range(0, k - 1).forEach(c => { body += rect(x + c * p, y, p, p, { width: 1 }); });
  });
  const sx = leftW + 22, cell = 17;
  stairCells(rows).forEach(([r, c]) => { body += rect(sx + c * cell, 16 + r * cell, cell, cell, { width: 1.1 }); });
  return figure(sx + n * cell + 8, Math.max(boxH + 22, n * cell + 24), body, `1칸부터 ${n}칸까지의 막대 조각과 ${n}층 계단 모양`);
}
function stairVariant(n, shape, answer, change) {
  const rows = stairRows(n, shape);
  return {
    text: `보기의 종이 조각 ${n}개를 모두 이어 붙여 오른쪽 모양을 만드는 방법은 모두 몇 가지입니까?`,
    answer, unit: '가지', figure: stairFigure(n, shape),
    solutionSteps: [
      `가장 긴 ${n}칸 조각은 가장 긴 가로줄이나 가장 긴 세로줄에만 놓을 수 있으므로 2가지입니다.`,
      `놓고 남은 부분은 다시 ${n - 1}층 계단 모양이 되어 ${n - 1}칸 조각도 2가지입니다.`,
      `이렇게 2칸 조각까지 각각 2가지이고 마지막 1칸은 1가지이므로 ${range(1, n - 1).map(() => 2).join('×')}＝${answer}가지입니다.`
    ],
    solve: () => String(stairTilings(rows, range(1, n))), change
  };
}

/* ───────── 14. 거듭 곱해지는 수열의 합의 나머지 ───────── */
function sequenceRemainder({ first, ratio, count, divisor }) {
  let term = BigInt(first), total = 0n;
  for (let i = 0; i < count; i++) { total += term; term *= BigInt(ratio); }
  return String(total % BigInt(divisor));
}
function sequenceFigure({ first, ratio }) {
  const terms = range(0, 5).map(i => first * ratio ** i).join(', ') + ', ⋯';
  return figure(340, 56, rect(10, 8, 320, 40, { rx: 20, stroke: '#d9a9cc', width: 3 }) + text(170, 28, terms, { size: 17 }), '수열 ' + terms);
}
const ORDER = n => `${n}번째`;
function sequenceVariant(model, answer, steps, change) {
  return {
    text: `다음과 같은 규칙으로 수가 나열되어 있습니다. 이 수열의 첫 번째 수부터 ${ORDER(model.count)} 수까지의 합을 ${ro(model.divisor)} 나눈 나머지는 얼마인지 구하시오.`,
    answer, figure: sequenceFigure(model), solutionSteps: steps, solve: () => sequenceRemainder(model), change
  };
}

/* ───────── 15. 연못을 피한 가장 짧은 길 ───────── */
// 점 좌표 [가로, 세로]: (가)가 [0,0], (나)가 [width,height]. ponds: 연못이 덮은 교차점 묶음.
function pondPaths({ width, height, ponds }) {
  const blocked = new Set(ponds.flat().map(String));
  let count = 0;
  (function walk(x, y) {
    if (blocked.has(String([x, y]))) return;
    if (x === 0 && y === 0) { count++; return; }
    if (x > 0) walk(x - 1, y);
    if (y > 0) walk(x, y - 1);
  })(width, height);
  return count;
}
function pondFigure({ width, height, ponds }) {
  const c = 36, x0 = 42, y0 = 18, X = x => x0 + x * c, Y = y => y0 + (height - y) * c, r = c * 0.34;
  let body = '';
  range(0, width).forEach(x => { body += line(X(x), Y(0), X(x), Y(height), { width: 1.6 }); });
  range(0, height).forEach(y => { body += line(X(0), Y(y), X(width), Y(y), { width: 1.6 }); });
  ponds.forEach(points => {
    const has = new Set(points.map(String));
    const shapes = [];
    points.forEach(([x, y]) => {
      const cx = X(x), cy = Y(y);
      shapes.push(o => circle(cx, cy, r, o));
      if (has.has(String([x + 1, y]))) shapes.push(o => rect(cx, cy - r, c, 2 * r, o));
      if (has.has(String([x, y + 1]))) shapes.push(o => rect(cx - r, cy - c, 2 * r, c, o));
      if ([[x + 1, y], [x, y + 1], [x + 1, y + 1]].every(p => has.has(String(p)))) shapes.push(o => rect(cx, cy - c, c, c, o));
    });
    body += shapes.map(s => s({ fill: '#fff', stroke: '#222', width: 3.6 })).join('') + shapes.map(s => s({ fill: '#fff', stroke: 'none', width: 0 })).join('');
  });
  body += text(X(0) - 20, Y(0), '(가)', { size: 14 }) + text(X(width) + 20, Y(height), '(나)', { size: 14 });
  return figure(X(width) + 44, Y(0) + 18, body, `가로 ${width}칸, 세로 ${height}칸의 길과 두 연못, (가)와 (나)`);
}
function pondVariant(model, answer, change) {
  return {
    text: '다음 그림과 같이 길과 연못이 있습니다. (나)에서 (가)까지 가는 길 중 가장 짧은 길은 몇 가지인지 구하시오.',
    answer, unit: '가지', figure: pondFigure(model),
    solutionSteps: [
      '가장 짧게 가려면 (가)에서 거꾸로 볼 때 오른쪽과 위쪽으로만 움직입니다.',
      '(가)에서 시작해 맨 아랫줄과 맨 왼쪽 줄에는 1을 쓰고, 각 갈림길에는 왼쪽 점의 수와 아래쪽 점의 수를 더해 씁니다. 연못에 덮인 점은 0으로 합니다.',
      `(나)까지 차례로 더하면 ${answer}가지입니다.`
    ],
    solve: () => String(pondPaths(model)), change
  };
}

/* ───────── 16. 전자시계에 0이 표시되는 횟수 ───────── */
function zeroCount(fromMinute, toMinute) {
  let count = 0;
  for (let t = fromMinute; t <= toMinute; t++) {
    const shown = String(Math.floor(t / 60)).padStart(2, '0') + String(t % 60).padStart(2, '0');
    count += shown.split('').filter(ch => ch === '0').length;
  }
  return String(count);
}
function digitalFigure(label) {
  const seg = 20, d = label.replace(':', '').split('').map(Number);
  let body = rect(8, 8, 184, 76, { rx: 8, fill: '#1d1d1f', stroke: '#777', width: 4 });
  [30, 62, 118, 150].forEach((x, i) => { body += digit(x, 26, d[i], seg, { stroke: '#fff', width: 3.5 }); });
  body += circle(100, 38, 2.5, { fill: '#fff', stroke: '#fff' }) + circle(100, 54, 2.5, { fill: '#fff', stroke: '#fff' });
  return figure(200, 92, body, '전자시계 화면 ' + label);
}
function digitalVariant(model, answer, textBody, steps, change) {
  return { text: textBody, answer, unit: '번', figure: digitalFigure(model.label), solutionSteps: steps, solve: () => zeroCount(model.from, model.to), change };
}

/* ───────── 17. 한 줄 바닥을 타일로 덮기 ───────── */
function tilingCount(length, tiles) {
  const list = [];
  (function fill(used, picked) {
    if (used === length) { list.push(picked); return; }
    tiles.forEach(t => { if (used + t.size <= length) fill(used + t.size, picked + t.name + '/'); });
  })(0, '');
  return String(new Set(list).size);
}
function tileFigure(length, tiles) {
  const c = 30, colors = { A: '#d7a9d6', B: '#f9a35f', C: '#b4c6f2', D: '#bfe3b0' };
  let body = '', x = 24;
  tiles.forEach(t => {
    range(0, t.size - 1).forEach(i => { body += rect(x + i * c, 8, c, c, { fill: colors[t.name], width: 1.3 }) + text(x + i * c + c / 2, 8 + c / 2, t.name, { size: 16 }); });
    x += t.size * c + 30;
  });
  const width = Math.max(x, length * c + 24), x0 = (width - length * c) / 2;
  range(0, length - 1).forEach(i => { body += rect(x0 + i * c, 62, c, c, { width: 1.3 }); });
  return figure(width, 102, body, `세 종류의 타일과 가로 ${length}칸, 세로 1칸의 바닥`);
}
function tileVariant(length, tiles, answer, steps, change) {
  return {
    text: `다음 그림과 같이 세 종류의 타일을 사용하여 바닥을 덮으려고 합니다. ${length}×1 크기의 바닥을 덮을 수 있는 방법은 모두 몇 가지인지 구하시오.`,
    answer, unit: '가지', figure: tileFigure(length, tiles), solutionSteps: steps, solve: () => tilingCount(length, tiles), change
  };
}

/* ───────── 18. 단서로 네 부부 짝짓기 ───────── */
const WIVES = ['가', '나', '다', '라'], HUSBANDS = ['A', 'B', 'C', 'D'];
const CIRCLED = ['①', '②', '③', '④'];
function matchCouples(clues) {
  const answers = permutations(HUSBANDS).filter(order => {
    const husband = Object.fromEntries(WIVES.map((w, i) => [w, order[i]]));
    const brothers = clues.filter(c => c.type === 'sibling').map(c => c.man);
    return clues.every(c => {
      if (c.type === 'sibling') return husband[c.woman] !== c.man;
      if (c.type === 'only') return !brothers.includes(husband[c.woman]);
      if (c.type === 'not') return husband[c.woman] !== c.man;
      return husband[c.woman] === c.man;
    });
  });
  const order = only(answers, '부부 짝');
  return WIVES.map((w, i) => `${w}-${order[i]}`).join(', ');
}
function clueFigure(clues) {
  let body = rect(4, 4, 392, 128, { width: 1.1 }) + text(16, 20, '[단서]', { size: 14, anchor: 'start' });
  clues.forEach((c, i) => { body += text(16, 45 + i * 23, `${CIRCLED[i]} ${c.say}`, { size: 14, anchor: 'start' }); });
  return figure(400, 136, body, '단서 네 가지가 적힌 상자');
}
/* 화면에는 ㉮~㉱로 적는다. "나"라는 이름이 "저"라는 뜻으로 읽히지 않게 하기 위해서다. */
const WIFE_MARK = { 가: '㉮', 나: '㉯', 다: '㉰', 라: '㉱' };
const markWives = s => s.replace(/(^|[\s'(])([가나다라])(?=는|의|와|-|입니다)/g, (m, before, name) => before + WIFE_MARK[name]);
function coupleVariant(clues, answer, steps, change) {
  return {
    text: '여자 ㉮, ㉯, ㉰, ㉱와 남자 A, B, C, D는 네 쌍의 부부입니다. 다음 [단서]를 읽고 네 부부를 짝지으시오.',
    answer: markWives(answer), answerContract: { kind: 'text', format: '여자-남자 네 쌍' }, figure: clueFigure(clues.map(c => Object.assign({}, c, { say: markWives(c.say) }))), solutionSteps: steps.map(markWives),
    solve: () => markWives(matchCouples(clues)), change
  };
}

/* ───────── 19. 두 묶음의 나머지 ───────── */
function leftover(counts, pack) {
  let rest = sum(counts);
  while (rest >= pack) rest -= pack;
  return rest;
}
function packVariant({ item, first, firstPack, second, secondPack }, answer, change) {
  const a = sum(first), b = sum(second), [ra, rb] = answer.split(', ').map(Number);
  return {
    text: `어느 공장에서 다섯 개의 기계가 ${item}을 생산하고 있습니다. 어느 날 A, B 두 기계에서 생산한 ${item}은 각각 ${first[0]}개, ${first[1]}개이고, C, D, E 세 기계에서 생산한 ${item}은 각각 ${second[0]}개, ${second[1]}개, ${second[2]}개입니다. A, B 기계에서 생산한 ${item}을 모두 모아 ${firstPack}개씩 포장하고, C, D, E 기계에서 생산한 ${item}을 모두 모아 ${secondPack}개씩 포장할 때, 남는 ${item}의 수를 차례로 구하시오.`,
    answer, answerContract: { kind: 'ordered-pair', order: ['A, B 묶음의 남는 수', 'C, D, E 묶음의 남는 수'], unit: '개' },
    solutionSteps: [
      `A, B의 합은 ${first.join('＋')}＝${a}개이고, ${a}÷${firstPack}＝${Math.floor(a / firstPack)} … ${ra}입니다.`,
      `C, D, E의 합은 ${second.join('＋')}＝${b}개이고, ${b}÷${secondPack}＝${Math.floor(b / secondPack)} … ${rb}입니다.`,
      `따라서 남는 수는 차례로 ${ra}개, ${rb}개입니다.`
    ],
    solve: () => `${leftover(first, firstPack)}, ${leftover(second, secondPack)}`, change
  };
}

/* ───────── 20. 두 종류의 숫자로 된 비밀번호 ───────── */
function twoKindCount(symbols, length) {
  return String(product(range(1, length).map(() => symbols)).filter(p => new Set(p).size === 2).length);
}

/* ───────── 21. 가족이 잡은 물고기 ───────── */
function familyFish({ mom, dad, extra, total }) {
  const found = range(1, 100).filter(x => {
    const second = mom * x, third = dad * second, fourth = x + second + third + extra;
    return fourth > 0 && x + second + third + fourth === total;
  });
  return String(only(found, '마릿수'));
}

/* ───────── 22. 1부터 N까지의 곱의 끝자리 0 ───────── */
function trailingZeros(n) {
  let value = 1n, count = 0;
  for (let i = 2n; i <= BigInt(n); i++) value *= i;
  while (value % 10n === 0n) { value /= 10n; count++; }
  return String(count);
}
function zeroVariant(n, sample, answer) {
  const fives = Math.floor(n / 5), twentyFives = Math.floor(n / 25), more = Math.floor(n / 125);
  return {
    text: `자연수 ${sample}은 끝자리에 0이 3개 있습니다. 1부터 ${n}까지의 수를 모두 곱한 값의 끝자리에 있는 0의 개수를 구하시오.`,
    answer, unit: '개',
    solutionSteps: [
      '끝자리의 0 한 개는 2×5 한 묶음에서 생기고, 2는 5보다 훨씬 많으므로 곱해진 5의 개수를 셉니다.',
      `5의 배수는 ${fives}개, 5가 한 번 더 들어 있는 25의 배수는 ${twentyFives}개${more ? `, 한 번 더 들어 있는 125의 배수는 ${more}개` : ''}입니다.`,
      `따라서 ${[fives, twentyFives, more].filter(Boolean).join('＋')}＝${answer}개입니다.`
    ],
    solve: () => trailingZeros(n),
    change: `곱하는 범위를 50에서 ${n}까지로 바꿈`
  };
}

/* ───────── 23. 커지는 정육각형 넓이의 합 ───────── */
// 한 변이 n인 정육각형 안의 넓이 1인 정삼각형 수를 삼각 격자에서 직접 센다.
function hexTriangles(n) {
  const inside = (q, r) => Math.abs(q) <= n && Math.abs(r) <= n && Math.abs(q + r) <= n;
  let count = 0;
  for (let q = -n - 1; q <= n; q++) for (let r = -n - 1; r <= n; r++) {
    if (inside(q, r) && inside(q + 1, r) && inside(q, r + 1)) count++;
    if (inside(q + 1, r) && inside(q, r + 1) && inside(q + 1, r + 1)) count++;
  }
  return count;
}
function hexRemainder(stages, divisor) {
  return String(range(1, stages).reduce((acc, n) => (acc + hexTriangles(n)) % divisor, 0));
}
function hexFigure() {
  const u = 17, w = u * Math.sqrt(3) / 2, centers = [34, 128, 268];
  let body = '';
  centers.forEach((cx, index) => {
    const n = index + 1, cy = 60, P = (q, r) => [+(cx + q * w).toFixed(2), +(cy + (r + q / 2) * u).toFixed(2)];
    const inside = (q, r) => Math.abs(q) <= n && Math.abs(r) <= n && Math.abs(q + r) <= n;
    const points = [];
    for (let q = -n; q <= n; q++) for (let r = -n; r <= n; r++) if (inside(q, r)) points.push([q, r]);
    points.forEach(([q, r]) => [[1, 0], [0, 1], [1, -1]].forEach(([dq, dr]) => {
      if (inside(q + dq, r + dr)) { const a = P(q, r), b = P(q + dq, r + dr); body += line(a[0], a[1], b[0], b[1], { width: 1 }); }
    }));
    points.forEach(([q, r]) => { const a = P(q, r); body += circle(a[0], a[1], 2.1, { fill: '#111' }); });
    body += text(cx, 128, `${n}단계`, { size: 13 });
  });
  body += text(344, 60, '…', { size: 18 });
  return figure(364, 140, body, '넓이가 1인 정삼각형으로 만든 1, 2, 3단계 정육각형');
}
function hexVariant(stages, divisor, answer, reduce, change) {
  return {
    text: `다음 그림과 같은 규칙으로 넓이가 1인 정삼각형을 이용하여 정육각형을 만들어 나갑니다. 1단계부터 ${stages}단계까지의 도형의 넓이의 합을 ${ro(divisor)} 나눈 나머지를 구하시오.`,
    answer, figure: hexFigure(),
    solutionSteps: [
      '□단계 정육각형은 한 변이 □인 큰 정삼각형 6개로 나눌 수 있고, 큰 정삼각형 하나의 넓이는 □×□이므로 전체 넓이는 6×□×□입니다.',
      `합은 6×(1×1＋2×2＋…＋${stages}×${stages})이고, ${divisor}＝6×${divisor / 6}이므로 괄호 안의 합을 ${ro(divisor / 6)} 나눈 나머지만 알면 됩니다.`,
      reduce,
      `따라서 나머지는 6×${Number(answer) / 6}＝${answer}입니다.`
    ],
    solve: () => hexRemainder(stages, divisor), change
  };
}

/* ───────── 24. 네 변 위의 점으로 만드는 삼각형 ───────── */
function sidePoints([top, right, bottom, left]) {
  const W = 12, H = 8;
  const points = [];
  range(1, top).forEach(i => points.push({ side: 0, x: W * i / (top + 1), y: 0 }));
  range(1, right).forEach(i => points.push({ side: 1, x: W, y: H * i / (right + 1) }));
  range(1, bottom).forEach(i => points.push({ side: 2, x: W - W * i / (bottom + 1), y: H }));
  range(1, left).forEach(i => points.push({ side: 3, x: 0, y: H - H * i / (left + 1) }));
  return points;
}
function sideTriangles(counts) {
  const p = sidePoints(counts);
  let total = 0;
  for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) for (let k = j + 1; k < p.length; k++) {
    const a = p[i], b = p[j], c = p[k];
    if (new Set([a.side, b.side, c.side]).size !== 3) continue;
    if (Math.abs((b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y)) > 1e-9) total++;
  }
  return String(total);
}
function sideFigure(counts) {
  const k = 20, x0 = 40, y0 = 34, labels = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ';
  let body = rect(x0, y0, 12 * k, 8 * k, { stroke: '#8f9e54', width: 1.6 });
  sidePoints(counts).forEach((p, i) => {
    const x = x0 + p.x * k, y = y0 + p.y * k, off = [[0, -15], [15, 0], [0, 15], [-15, 0]][p.side];
    body += circle(x, y, 3, { fill: '#111' }) + text(x + off[0], y + off[1], labels[i], { size: 15 });
  });
  return figure(12 * k + 80, 8 * k + 68, body, `직사각형의 위 ${counts[0]}개, 오른쪽 ${counts[1]}개, 아래 ${counts[2]}개, 왼쪽 ${counts[3]}개의 점`);
}
function sideVariant(counts, answer) {
  const names = ['위', '오른쪽', '아래', '왼쪽'], total = sum(counts);
  const terms = [0, 1, 2, 3].map(skip => counts.filter((_, i) => i !== skip));
  return {
    text: `다음 그림과 같이 직사각형의 네 변 위에 ${total}개의 점이 있습니다. 서로 다른 세 변에서 점을 하나씩 골라 꼭짓점으로 하여 만들 수 있는 삼각형은 모두 몇 개인지 구하시오.`,
    answer, unit: '개', figure: sideFigure(counts),
    solutionSteps: [
      `각 변의 점은 ${names.map((n, i) => `${n} ${counts[i]}개`).join(', ')}입니다. 네 변 중 세 변을 고르는 방법은 4가지입니다.`,
      `고른 세 변에서 점을 하나씩 뽑는 방법은 ${terms.map(t => t.join('×') + '＝' + t.reduce((a, b) => a * b, 1)).join(', ')}입니다.`,
      `서로 다른 세 변의 점은 한 직선에 놓이지 않으므로 모두 더하면 ${answer}개입니다.`
    ],
    solve: () => sideTriangles(counts),
    change: `네 변의 점 개수를 ${counts.join(', ')}개(위·오른쪽·아래·왼쪽)로 바꿈. 원문 지문의 "서로 다른 변" 뜻이 분명하도록 문장을 다듬음`
  };
}

/* ───────── 25. 전자시계 모양 숫자의 블록 수 ───────── */
const BLOCKS = [6, 2, 5, 5, 4, 5, 6, 4, 7, 6];
function blockCount(limit, wanted) {
  let total = 0;
  for (let n = 1; n <= limit; n++) {
    const ds = String(n).split('').map(Number);
    if (ds.some(d => wanted.includes(d))) total += sum(ds.map(d => BLOCKS[d]));
  }
  return String(total);
}

function blockVariant(wanted, answer, solutionSteps, change) {
  return {
    text: `블록을 이용하여 전자시계 숫자처럼 수를 만들려고 합니다. 숫자 1은 블록 2개, 6은 6개, 7은 4개, 9는 6개가 필요합니다. 1부터 100까지의 수 중 ${wanted.join(', ')} 중 적어도 하나가 포함된 수는 노란 블록으로 만들고, 나머지 수는 파란 블록으로 만들려고 합니다. 필요한 노란 블록의 수를 구하시오.`,
    answer, unit: '개', solutionSteps, solve: () => blockCount(100, wanted), change
  };
}

/* ───────── 26. 삼각 격자의 최단 경로 ───────── */
// rows: 줄마다 [왼쪽 들여쓰기(반 칸), 점의 수]. 점 좌표는 [가로 반 칸, 줄].
function latticePoints(rows) {
  return rows.flatMap(([offset, count], r) => range(0, count - 1).map(i => [offset + 2 * i, r]));
}
function latticeEdges(rows) {
  const has = new Set(latticePoints(rows).map(String));
  return latticePoints(rows).flatMap(([x, r]) => [[x + 2, r], [x + 1, r + 1], [x - 1, r + 1]].filter(q => has.has(String(q))).map(q => [[x, r], q]));
}
function latticePaths({ rows, shop }) {
  const graph = new Map();
  latticeEdges(rows).forEach(([a, b]) => [[a, b], [b, a]].forEach(([p, q]) => {
    if (!graph.has(String(p))) graph.set(String(p), []);
    graph.get(String(p)).push(String(q));
  }));
  const shortest = (from, to) => {
    const dist = new Map([[from, 0]]), ways = new Map([[from, 1]]), queue = [from];
    while (queue.length) {
      const p = queue.shift();
      graph.get(p).forEach(q => {
        if (!dist.has(q)) { dist.set(q, dist.get(p) + 1); ways.set(q, 0); queue.push(q); }
        if (dist.get(q) === dist.get(p) + 1) ways.set(q, ways.get(q) + ways.get(p));
      });
    }
    return ways.get(to);
  };
  const home = String([rows[0][0], 0]), last = rows[rows.length - 1];
  const school = String([last[0] + 2 * (last[1] - 1), rows.length - 1]);
  return String(shortest(home, String(shop)) * shortest(String(shop), school));
}
function latticeFigure({ rows, shop }) {
  const e = 34, rise = e * Math.sqrt(3) / 2, x0 = 30, y0 = 18;
  const P = ([x, r]) => [+(x0 + x * e / 2).toFixed(2), +(y0 + r * rise).toFixed(2)];
  let body = '';
  latticeEdges(rows).forEach(([a, b]) => { const p = P(a), q = P(b); body += line(p[0], p[1], q[0], q[1], { stroke: '#a8a8a8', width: 2.4 }); });
  const home = P([rows[0][0], 0]), last = rows[rows.length - 1], school = P([last[0] + 2 * (last[1] - 1), rows.length - 1]), s = P(shop);
  body += text(home[0] - 15, home[1], '집', { size: 13 }) + text(school[0] + 20, school[1], '학교', { size: 13 });
  body += circle(s[0], s[1], 5, { fill: '#111' }) + text(s[0], s[1] + 16, '문구점', { size: 14 });
  const width = Math.max(...latticePoints(rows).map(p => P(p)[0])) + 38;
  return figure(Math.ceil(width), Math.ceil(y0 * 2 + (rows.length - 1) * rise), body, '집, 문구점, 학교가 표시된 삼각형 모양의 길');
}
function latticeVariant(model, answer, first, second, change) {
  return {
    text: '다음 그림은 집에서 학교까지 이동할 수 있는 길을 나타낸 것입니다. 집에서 문구점을 거쳐 학교까지 갈 때 최단거리로 가는 방법은 모두 몇 가지입니까?',
    answer, unit: '가지', figure: latticeFigure(model),
    solutionSteps: [
      '최단거리로 가려면 오른쪽, 오른쪽 아래 방향으로만 움직여야 합니다.',
      `집에서 문구점까지 각 갈림길에 오는 방법의 수를 차례로 더해 쓰면 ${first}가지입니다.`,
      `문구점에서 학교까지는 ${second}가지입니다.`,
      `따라서 ${first}×${second}＝${answer}가지입니다.`
    ],
    solve: () => latticePaths(model), change
  };
}

/* ───────── 27. 배수구가 열린 수영장 ───────── */
// 1분에 들어오는 물을 1로 두고, 배수구 하나의 양을 찾아 처음부터 다 열었을 때를 다시 계산한다.
function drainTime({ fill, wait, total, all, open }) {
  const SCALE = 600, found = [];
  for (let drain = 1; drain < SCALE; drain++) {
    let water = 0;
    for (let minute = 0; minute < total; minute++) water += SCALE - (minute < wait ? open * drain : 0);
    if (water === fill * SCALE) found.push(drain);
  }
  const drain = only(found, '배수량');
  let water = 0, minutes = 0;
  while (water < fill * SCALE) { water += SCALE - all * drain; minutes++; if (minutes > 5000) throw new Error('채워지지 않습니다'); }
  if (water !== fill * SCALE) throw new Error('분 단위로 끝나지 않습니다');
  return minutes;
}
const hourText = m => `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}`;
function poolVariant(model, answer, change) {
  const { fill, wait, total, all, open } = model, late = total - fill;
  const g = gcd(late, open * wait), top = late / g, bottom = open * wait / g, minutes = drainTime(model);
  const netTop = bottom - all * top, g2 = gcd(netTop, bottom);
  return {
    text: `실내 수영장에 물을 채우고 있습니다. 수심 150cm를 만들려면 ${hourText(fill)} 걸립니다. 이 수영장에는 똑같은 배수구가 ${all}개 있습니다. 물을 채우기 시작한 지 ${wait}분 후, 배수구 ${all}개 중 ${open}개가 열려 있음을 발견하여 곧바로 배수구를 닫았습니다. 그래서 ${hourText(total)} 만에 물을 채울 수 있었습니다. 만약 처음부터 배수구 전체가 열려 있었다면 물을 채우는 데 걸린 시간은 얼마입니까?`,
    answer, answerContract: { kind: 'text', format: '몇 시간 몇 분' },
    solutionSteps: [
      `${late}분이 더 걸렸으므로 배수구 ${open}개가 ${wait}분 동안 뺀 물은 ${late}분 동안 채우는 물과 같습니다.`,
      `배수구 1개가 1분에 빼는 물은 1분에 채우는 물의 ${late}÷${open * wait}＝${top}/${bottom}입니다.`,
      `${all}개를 모두 열면 1분에 실제로 채워지는 양은 평소의 ${netTop / g2}/${bottom / g2}입니다.`,
      `따라서 걸리는 시간은 ${fill}×${bottom / g2}÷${netTop / g2}＝${minutes}분, 즉 ${answer}입니다.`
    ],
    solve: () => hourText(drainTime(model)), change
  };
}

/* ───────── 28. 자동차가 기차에 완전히 가려지는 시간 ───────── */
function hiddenMinutes({ car, train, carLen, trainLen }) {
  const STEP = 1000;
  let count = 0;
  for (let k = 0; k < 20 * STEP; k++) {
    const t = (k + 0.5) / STEP;
    const carLeft = car * t - carLen, carRight = car * t;
    const trainLeft = trainLen + 100 - train * t, trainRight = trainLeft + trainLen;
    if (trainLeft <= carLeft && carRight <= trainRight) count++;
  }
  return count / STEP;
}
function trainFigure() {
  let body = line(6, 54, 366, 54, { stroke: '#999', width: 4 }) + line(6, 68, 366, 68, { width: 2.4 });
  body += path('M18 50 L18 38 Q20 34 28 33 L34 22 L54 22 L62 33 Q72 34 72 40 L72 50 Z', { fill: '#d92f2f', width: 1.4 });
  body += rect(36, 25, 9, 8, { fill: '#fff', width: 1 }) + rect(47, 25, 8, 8, { fill: '#fff', width: 1 });
  body += circle(31, 50, 5, { fill: '#222' }) + circle(60, 50, 5, { fill: '#222' });
  body += path('M184 64 L186 42 Q190 34 202 34 L240 34 L244 64 Z', { fill: '#4f86cf', width: 1.4 });
  [248, 306].forEach(x => {
    body += path(`M${x} 34 L${x + 52} 34 L${x + 55} 64 L${x + 3} 64 Z`, { fill: '#4f86cf', width: 1.4 });
    range(0, 3).forEach(i => { body += rect(x + 8 + i * 11, 40, 7, 8, { fill: '#fff', width: 0.8 }); });
  });
  [196, 232, 260, 300, 320, 350].forEach(x => { body += circle(x, 64, 3.5, { fill: '#222' }); });
  return figure(372, 76, body, '왼쪽의 빨간 자동차와 오른쪽의 파란 기차');
}
function trainVariant(model, answer, change) {
  const { car, train, carLen, trainLen } = model;
  return {
    text: `어떤 어린이가 기찻길과 기찻길 뒤 도로에 지나가는 자동차를 구경하고 있었습니다. 1분에 ${car}m씩 오고 있는 빨간 자동차를 보았고, 1분에 ${train}m씩 빨간 자동차와 반대 방향으로 오고 있는 기차를 보았습니다. 빨간 자동차가 기차에 완전히 가려져 이 어린이가 자동차를 볼 수 없었던 시간은 몇 분인지 구하시오. (단, 빨간 자동차의 길이는 ${carLen}m이고, 기차의 길이는 ${trainLen}m입니다.)`,
    answer, unit: '분', figure: trainFigure(),
    solutionSteps: [
      `완전히 가려져 있는 동안 자동차와 기차는 서로 ${trainLen}－${carLen}＝${trainLen - carLen}m만큼 엇갈려 움직입니다.`,
      `반대 방향이므로 두 속력을 더해 1분에 ${car}＋${train}＝${car + train}m씩 엇갈립니다.`,
      `따라서 ${trainLen - carLen}÷${car + train}＝${answer}분입니다.`
    ],
    solve: () => String(hiddenMinutes(model)), change
  };
}

/* ───────── 29. 하루의 길이가 다른 시계 ───────── */
// numbers: 문자판의 숫자 개수(하루는 그 2배의 시간), minutes: 1시간의 분 수, start: 시작 시각.
function strangeClockTime({ numbers, minutes, start }) {
  const turn = 100 * numbers * minutes;
  for (let t = 1; t < 100 * minutes * numbers; t++) {
    const diff = (((100 * start * minutes + t - numbers * t) % turn) + turn) % turn;
    if (diff * 4 === turn || diff * 4 === 3 * turn) {
      const hour = start + Math.floor(t / (100 * minutes));
      return `${hour}시 ${(t % (100 * minutes)) / 100}분`;
    }
  }
  throw new Error('직각이 없습니다');
}
function strangeClockFigure({ numbers, minutes, start }) {
  const c = 90, R = 76;
  const P = (deg, r) => [+(c + r * Math.sin(deg * Math.PI / 180)).toFixed(2), +(c - r * Math.cos(deg * Math.PI / 180)).toFixed(2)];
  let body = circle(c, c, R + 8, { stroke: '#bbb', width: 5 }) + circle(c, c, R, { width: 1 });
  range(0, minutes - 1).forEach(i => { const a = P(i * 360 / minutes, R), b = P(i * 360 / minutes, R - 6); body += line(a[0], a[1], b[0], b[1], { width: 1 }); });
  range(1, numbers).forEach(k => { const p = P(k * 360 / numbers, R - 17); body += text(p[0], p[1], k, { size: 15 }); });
  const hand = (deg, length, width) => {
    const tip = P(deg, length), a = P(deg - 6, length - 9), b = P(deg + 6, length - 9);
    return line(c, c, tip[0], tip[1], { stroke: '#1a9fd0', width }) + polygon([tip, a, b], { fill: '#1a9fd0', stroke: '#1a9fd0', width: 0.5 });
  };
  body += hand(0, R - 29, 2.6) + hand(start * 360 / numbers, R * 0.46, 3.4) + circle(c, c, 5, { fill: '#aaa', stroke: '#aaa' });
  return figure(180, 180, body, `숫자 1부터 ${numbers}까지가 있고 눈금이 ${minutes}칸인 시계. ${start}시 정각`);
}
function strangeClockVariant(model, answer, change) {
  const { numbers, minutes, start } = model;
  const hourStep = 360 / numbers, hourSpeed = hourStep / minutes, minuteSpeed = 360 / minutes, relative = minuteSpeed - hourSpeed;
  const gap = start * hourStep, t = Number(answer.match(/ ([\d.]+)분/)[1]);
  const show = v => String(Math.round(v * 1000) / 1000);
  return {
    text: `다음과 같이 하루를 ${numbers * 2}시간, 1시간을 ${minutes}분으로 하는 이상한 시계를 만들었습니다. 이 시계로 정각 ${start}시에 숙제를 시작하여 처음으로 시침과 분침이 이루는 각이 90°가 될 때 끝마쳤습니다. 숙제를 끝마친 시각을 구하시오.`,
    answer, answerContract: { kind: 'clock-time', format: '시 분' }, figure: strangeClockFigure(model),
    solutionSteps: [
      `문자판 한 바퀴는 ${numbers}시간이므로 1분에 시침은 ${show(hourSpeed)}°, 분침은 ${show(minuteSpeed)}° 움직입니다. 분침이 1분에 ${show(relative)}°씩 따라잡습니다.`,
      `${start}시 정각에 분침에서 시침까지 시계 방향으로 ${show(gap)}° 벌어져 있습니다.`,
      `벌어진 각이 처음으로 90°가 되려면 ${show(gap)}－90＝${show(gap - 90)}°를 좁혀야 하므로 ${show(gap - 90)}÷${show(relative)}＝${t}분이 걸립니다.`,
      `따라서 끝마친 시각은 ${answer}입니다.`
    ],
    solve: () => strangeClockTime(model), change
  };
}

/* ───────── 30. 끝자리를 앞으로 옮기면 몇 배가 되는 수 ───────── */
// 마지막 숫자 d를 맨 앞으로 옮기면 times 배가 되는 가장 작은 수
function smallestRotation(d, times) {
  const found = [];
  for (let n = 2; n <= 40 && !found.length; n++) {
    const top = BigInt(d) * (10n ** BigInt(n - 1) - BigInt(times)), bottom = BigInt(10 * times - 1);
    if (top % bottom !== 0n) continue;
    const value = String((top / bottom) * 10n + BigInt(d));
    if (value.length === n && BigInt(value.slice(-1) + value.slice(0, -1)) === BigInt(value) * BigInt(times)) found.push(value);
  }
  return only(found, '가장 작은 수');
}
// 맨 앞 숫자 d를 일의 자리로 옮기면 절반이 되는 가장 작은 수
function smallestHalf(d) {
  for (let n = 2; n <= 40; n++) {
    const top = BigInt(d) * 10n ** BigInt(n - 1) - 2n * BigInt(d);
    if (top % 19n !== 0n) continue;
    const value = String(d) + String(top / 19n).padStart(n - 1, '0');
    if (value.length === n && BigInt(value.slice(1) + value[0]) * 2n === BigInt(value)) return value;
  }
  throw new Error('수를 찾지 못했습니다');
}

/* ───────── 원문 데이터(번호별 원본을 보고 옮긴 구조) ───────── */
const SOURCE = {
  q5: { h: [[3, 3, 2], [3, 2, 1], [2, 1, 0]], len: 2, colored: [[1, 1]] },
  q6: { numbers: [82, 31, 78, 29], ops: ['-', '+', '-'], result: 34 },
  q7: { examples: [[2, 9, 1], [12, 7, 8], [6, 8, 4], [5, 4, 2]], ask: [8, 9] },
  q8: { grid: ['^*o^o', 'o^o*^', 'o**o^', 'o^o^*'], entry: 2 },
  q9: { bottom: 9, height: 7, topDepth: 5, topRight: 5, arm: 3 },
  q15: { width: 8, height: 5, ponds: [[[1, 2], [1, 3], [1, 4], [2, 4]], [[4, 1], [5, 1], [6, 1], [7, 1], [4, 2], [5, 2], [6, 2], [4, 3], [5, 3]]] },
  q26: { rows: [[0, 9], [1, 8], [2, 7], [1, 8], [0, 9]], shop: [10, 2] }
};
const SOURCE_CLUES = [
  { type: 'sibling', woman: '가', man: 'A' }, { type: 'not', woman: '가', man: 'D' },
  { type: 'only', woman: '다' }, { type: 'is', woman: '나', man: 'C' }
];
const TILES = [{ name: 'A', size: 1 }, { name: 'B', size: 2 }, { name: 'C', size: 2 }];

const questions = [
  question(1, '수 카드로 만든 세 자리 수의 합', '각 자리에 같은 숫자가 몇 번씩 나오는지 세어 세 자리 수의 합 구하기',
    { hasFigure: true, note: '수 카드 1, 2, 3, 4 네 장. 세 장을 한 번씩 써서 만든 모든 세 자리 수의 합.', solve: () => String(cardSum([1, 2, 3, 4])) },
    [cardVariant([2, 3, 5, 7], '11322'), cardVariant([1, 2, 4, 5, 7], '25308'), cardVariant([3, 4, 6, 8], '13986')]),

  question(2, '★을 포함하는 크고 작은 직사각형', '★의 왼쪽·오른쪽·위·아래에서 고를 수 있는 변의 수를 곱해 직사각형 세기',
    { hasFigure: true, note: '4×4 모눈. ★은 왼쪽에서 2번째, 위에서 2번째 칸.', solve: () => String(starRectCount(4, 4, 1, 1)) },
    [starVariant(5, 4, 2, 1, '54'), starVariant(5, 5, 1, 2, '72'), starVariant(4, 5, 1, 3, '48')]),

  question(3, '규칙적으로 색칠한 부분의 분수', '단계마다 새로 색칠되는 넓이가 4분의 1씩 줄어드는 규칙 찾기',
    {
      hasFigure: true, note: '정사각형 4등분 후 오른쪽 위·왼쪽 아래를 색칠하고, 오른쪽 아래 칸에 같은 모양을 반복. 첫 번째~세 번째 그림과 말줄임표.',
      solve: () => nestedDiff({ shaded: [1, 2], next: 3 }, 3, 4),
      answerNote: '원문 지문의 "더 새길한"은 "더 색칠한"의 오타로 보입니다.'
    },
    [
      nestedVariant({ shaded: [0, 3], next: 1 }, 5, '1/512', [
        '첫 번째에 색칠한 부분은 전체의 1/2이고, 다음 단계부터는 한 칸을 4등분한 곳에 같은 모양이 새로 생깁니다.',
        '새로 색칠되는 부분은 1/8, 1/32, 1/128, 1/512로 앞의 것의 4분의 1이 됩니다.',
        '다섯 번째에서 네 번째보다 더 색칠한 부분은 전체의 1/512입니다.'
      ], '색칠 칸과 반복 위치를 바꾸고, 다섯 번째와 네 번째의 차를 물음'),
      nestedVariant({ shaded: [0], next: 2 }, 4, '1/256', [
        '첫 번째에 색칠한 부분은 전체의 1/4입니다.',
        '왼쪽 아래 칸 안에 같은 모양이 반복되므로 새로 색칠되는 부분은 1/16, 1/64, 1/256입니다.',
        '네 번째에서 세 번째보다 더 색칠한 부분은 전체의 1/256입니다.'
      ], '한 번에 한 칸만 색칠하고 왼쪽 아래에서 반복하도록 바꿈'),
      nestedVariant({ shaded: [0, 1, 2], next: 3 }, 4, '3/256', [
        '첫 번째에 색칠한 부분은 전체의 3/4입니다.',
        '남은 한 칸 안에 같은 모양이 반복되므로 새로 색칠되는 부분은 3/16, 3/64, 3/256입니다.',
        '네 번째에서 세 번째보다 더 색칠한 부분은 전체의 3/256입니다.'
      ], '한 번에 세 칸을 색칠하고 오른쪽 아래에서 반복하도록 바꿈')
    ]),

  question(4, '달력의 요일(일주일 날짜의 합)', '일주일 날짜의 합에서 가운데 날을 찾고 7일 주기로 요일 구하기',
    { hasFigure: false, note: '5월 중 일~토 일주일 날짜 합 91, 5월 28일의 요일. 그림 없음.', solve: () => weekdayFromWeekSum(91, 28, 31) },
    [calendarVariant(7, 77, 29, '일요일'), calendarVariant(10, 126, 3, '화요일'), calendarVariant(3, 63, 30, '수요일')]),

  question(5, '보라색 조각의 최대 개수', '겉에서 보이는 색으로 불가능한 자리를 지우고 가려진 자리까지 조각을 채워 세기',
    {
      hasFigure: true,
      note: '세로 2칸짜리 보라색 조각(오른쪽 보기 그림). 위에서 본 3×3 자리의 높이는 뒤에서부터 3,3,2 / 3,2,1 / 2,1,0. 보라색은 가운데 자리 2층 한 곳만 보임. 위·앞·옆 방향 표시.',
      solve: () => String(maxPieces(SOURCE.q5))
    },
    [
      pieceVariant({ h: [[4, 3, 3, 2], [3, 3, 2, 1], [3, 2, 1, 0], [2, 1, 0, 0]], len: 2, colored: [[2, 1]] }, '7', '맨 뒤 모서리와 그 주변의 6곳',
        '바닥 자리를 4×4 계단 모양으로 넓히고 보라색이 보이는 위치를 바꿈'),
      pieceVariant({ h: [[4, 4, 3, 2], [4, 3, 2, 1], [2, 2, 1, 0]], len: 2, colored: [[2, 0]] }, '6', '뒤쪽의 5곳',
        '바닥 자리를 3×4로, 높이를 4층까지 바꾸고 보라색을 앞쪽 끝에 보이게 함'),
      pieceVariant({ h: [[5, 4, 4], [4, 4, 3], [4, 3, 1]], len: 3, colored: [[1, 2]] }, '5', '뒤쪽의 4곳',
        '보라색 조각을 세로 3칸짜리로 바꾸고 높이를 5층까지 바꿈')
    ]),

  question(6, '두 숫자를 바꾸어 바른 식 만들기', '계산 결과와 목표의 차를 구해 서로 바꿀 두 숫자의 자리값 따지기',
    {
      hasFigure: true, note: '크게 적힌 식 82－31＋78－29＝34. 두 숫자의 위치를 바꾸어 바른 식 만들기.',
      solve: () => swapFixes(SOURCE.q6).join(' 또는 '),
      answerNote: '원문은 답이 두 가지입니다. 1과 7을 바꾼 82−37+18−29=34(기록된 답)뿐 아니라 8과 2를 바꾼 82−31+72−89=34도 성립합니다. 유사문제 3개는 답이 하나뿐인 식으로 만들었습니다.'
    },
    [
      equationVariant({ numbers: [64, 24, 93, 39], ops: ['-', '+', '-'], result: 39 }, '64−29+43−39=39', '24의 4와 93의 9'),
      equationVariant({ numbers: [25, 84, 52, 59], ops: ['+', '-', '+'], result: 72 }, '25+84−92+55=72', '52의 5와 59의 9'),
      equationVariant({ numbers: [97, 68, 49, 51], ops: ['+', '-', '-'], result: 21 }, '97+64−89−51=21', '68의 8과 49의 4')
    ]),

  question(7, '약속한 기호의 규칙', '두 수의 곱을 먼저 구하고 결과가 곱의 어느 자리 숫자인지 예시로 확인하기',
    {
      hasFigure: true, note: '식 다섯 줄: 2▶9＝1, 12▶7＝8, 6▶8＝4, 5▶4＝2, 8▶9＝□. 오른쪽 값은 모두 한 자리.',
      solve: () => ruleValue(SOURCE.q7),
      answerNote: '【2026-12-07 기록 정답을 7(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 72는 잘못입니다. 인쇄된 예시는 곱(18, 84, 48, 20)의 십의 자리만 적혀 있으므로 □는 7입니다(해설 사본의 □ 안 필기도 7). 원래 문제를 "곱 전체"로 의도했다면 시험지 예시가 잘린 것이니 원장 확인이 필요합니다.'
    },
    [
      ruleVariant({ examples: [[3, 6, 1], [7, 8, 5], [9, 4, 3], [13, 5, 6]], ask: [6, 7] }, '4', [
        '두 수의 곱을 구하면 18, 56, 36, 65입니다.',
        '오른쪽 값 1, 5, 3, 6은 각 곱의 십의 자리 숫자입니다.',
        '6×7＝42이므로 □＝4입니다.'
      ], '예시와 묻는 식의 수를 바꿈(곱의 십의 자리)'),
      ruleVariant({ examples: [[4, 7, 8], [6, 9, 4], [13, 3, 9], [7, 7, 9]], ask: [9, 8] }, '2', [
        '두 수의 곱을 구하면 28, 54, 39, 49입니다.',
        '오른쪽 값 8, 4, 9, 9는 각 곱의 일의 자리 숫자입니다.',
        '9×8＝72이므로 □＝2입니다.'
      ], '수를 바꾸고 규칙을 곱의 일의 자리로 바꿈'),
      ruleVariant({ examples: [[4, 7, 10], [6, 6, 9], [9, 3, 9], [5, 5, 7]], ask: [8, 7] }, '11', [
        '두 수의 곱을 구하면 28, 36, 27, 25입니다.',
        '오른쪽 값 10, 9, 9, 7은 각 곱의 두 숫자를 더한 값입니다.',
        '8×7＝56이므로 □＝5＋6＝11입니다.'
      ], '수를 바꾸고 규칙을 곱의 각 자리 숫자의 합으로 바꿈')
    ]),

  question(8, '표시대로 미로 따라가기', '지금 가는 방향을 기준으로 오른쪽·왼쪽을 정하며 방을 차례로 따라가기',
    {
      hasFigure: true,
      note: '번호 방 ①~⑤ 아래에 5×4 기호 방. 위 줄부터 △☆○△○ / ○△○☆△ / ○☆☆○△ / ○△○△☆. 입구는 가운데(3번째) 열 아래.',
      solve: () => String(mazeExit(SOURCE.q8)),
      answerNote: '원문 지문은 ★, 그림은 ☆로 표기가 다릅니다. 유사문제는 ☆로 통일했습니다.'
    },
    [
      mazeVariant({ grid: ['oo**^', '^*^o^', 'oo^o^', '^o^o^'], entry: 1 }, '5', '오른쪽 → 위 → 왼쪽 → 위 → 위 → 오른쪽 → 오른쪽 → 오른쪽 → 위', '기호 배치와 입구(2번째 열)를 바꿈'),
      mazeVariant({ grid: ['*o^oo', 'ooo^*', '^o*^o', 'oo*^^'], entry: 3 }, '2', '왼쪽 → 왼쪽 → 위 → 오른쪽 → 오른쪽 → 위 → 왼쪽 → 위 → 왼쪽 → 위', '기호 배치와 입구(4번째 열)를 바꿈'),
      mazeVariant({ grid: ['^o*oo*', 'ooo^^^', 'oo^oo*', '^o^oo^'], entry: 2 }, '6', '왼쪽 → 위 → 오른쪽 → 위 → 오른쪽 → 위 → 오른쪽 → 아래 → 오른쪽 → 위 → 위', '가로 6칸, 번호 방 6개로 넓히고 입구를 3번째 열로 바꿈')
    ]),

  question(9, '쌓기나무를 이어 붙이는 최소 개수', '색칠한 면 바로 옆자리를 정하고 가로·세로·앞뒤 칸 수를 더해 최소 개수 구하기',
    {
      hasFigure: true,
      note: 'ㄷ자 모양: 앞쪽 아래 가로 9개, 왼쪽 세로 7개, 위에서 뒤로 5개째까지 간 뒤 오른쪽으로 5개, 그 끝에서 앞으로 1개(앞면 색칠). 아래 오른쪽 끝에서 뒤로 2개, 다시 오른쪽으로 1개(윗면 색칠).',
      solve: () => String(cubeBridge(SOURCE.q9))
    },
    [
      cubeVariant({ bottom: 10, height: 8, topDepth: 5, topRight: 4, arm: 3 }, '13', '가로로 6칸, 위아래로 6칸(앞뒤는 0칸)', '아래 가로·세로 높이·위 가로 길이를 바꿈'),
      cubeVariant({ bottom: 9, height: 6, topDepth: 5, topRight: 6, arm: 2 }, '9', '가로로 3칸, 위아래로 4칸, 앞뒤로 1칸', '높이와 위 가로 길이, 아래쪽 뒤로 뻗은 길이를 바꿔 앞뒤 차이가 생기게 함'),
      cubeVariant({ bottom: 11, height: 6, topDepth: 5, topRight: 5, arm: 4 }, '12', '가로로 6칸, 위아래로 4칸, 앞뒤로 1칸', '아래 가로를 늘리고 뒤로 뻗은 길이를 4개로 바꿈')
    ]),

  question(10, '각 자리 숫자의 합이 같은 수의 개수', '자릿수를 나누고 맨 앞자리마다 나머지 합이 되는 경우를 차례로 세기',
    { hasFigure: false, note: '1~1000 중 각 자리 숫자의 합이 12인 수의 개수. 그림 없음.', solve: () => String(range(1, 1000).filter(n => digitSumOf(n) === 12).length) },
    [
      digitSumVariant(11, '69', [
        '두 자리 수는 29, 38, …, 92로 8개입니다.',
        '세 자리 수는 백의 자리가 1부터 9일 때 차례로 9, 10, 9, 8, 7, 6, 5, 4, 3개로 모두 61개입니다.',
        '1000은 합이 1이므로 모두 8＋61＝69개입니다.'
      ]),
      digitSumVariant(14, '75', [
        '두 자리 수는 59, 68, 77, 86, 95로 5개입니다.',
        '세 자리 수는 백의 자리가 1부터 9일 때 차례로 6, 7, 8, 9, 10, 9, 8, 7, 6개로 모두 70개입니다.',
        '따라서 5＋70＝75개입니다.'
      ]),
      digitSumVariant(9, '55', [
        '한 자리 수는 9 한 개, 두 자리 수는 18, 27, …, 90으로 9개입니다.',
        '세 자리 수는 백의 자리가 1부터 9일 때 차례로 9, 8, 7, …, 1개로 모두 45개입니다.',
        '따라서 1＋9＋45＝55개입니다.'
      ])
    ]),

  question(11, '숫자를 한 번씩 써서 만드는 식의 최댓값', '앞의 수는 가장 크게, 빼는 곱은 가장 작게 숫자를 나누어 배치하기',
    { hasFigure: true, note: '빈칸 식 □□□□－□□×□□. 1부터 8까지를 한 번씩 사용.', solve: () => String(maxExpression(range(1, 8), 4)) },
    [
      maxVariant(range(2, 9), 4, '9036', '9876', '24', '35', '2부터 9까지의 수를', '사용하는 수를 2~9로 바꿈'),
      maxVariant([1, 3, 4, 5, 6, 7, 8, 9], 4, '9386', '9876', '14', '35', '1, 3, 4, 5, 6, 7, 8, 9를', '사용하는 수 8개를 건너뛰는 숫자로 바꿈'),
      maxVariant(range(1, 7), 3, '453', '765', '13', '24', '1부터 7까지의 수를', '앞의 수를 세 자리로 줄이고 1~7을 사용')
    ]),

  question(12, '수 배열표 전체의 합', '한 줄의 합과 줄마다 늘어나는 양을 이용해 배열표 전체의 합 구하기',
    { hasFigure: true, note: '둥근 상자 안 배열표. 1~100, 2~101, 3~102, …, 100~199의 100줄 100칸.', solve: () => String(tableSum({ rows: 100, cols: 100, start: 1 })) },
    [
      tableVariant({ rows: 80, cols: 80, start: 1 }, '512000', '80줄 80칸으로 바꿈'),
      tableVariant({ rows: 50, cols: 50, start: 11 }, '150000', '50줄 50칸, 시작 수 11로 바꿈'),
      tableVariant({ rows: 40, cols: 60, start: 1 }, '120000', '줄 수 40과 한 줄의 칸 수 60이 다른 배열로 바꿈')
    ]),

  question(13, '막대 조각으로 계단 모양 만들기', '가장 긴 조각부터 놓을 자리를 정하고 남은 계단 모양에서 반복하기',
    { hasFigure: true, note: '보기: 1~5칸 막대 조각 5개. 목표: 왼쪽을 맞춘 5층 계단(위에서부터 1,2,3,4,5칸).', solve: () => String(stairTilings(stairRows(5, 'left'), range(1, 5))) },
    [
      stairVariant(6, 'right', '32', '1~6칸 조각과 오른쪽을 맞춘 6층 계단으로 바꿈'),
      stairVariant(7, 'down', '64', '1~7칸 조각과 위가 가장 긴 7층 계단으로 바꿈'),
      stairVariant(8, 'left', '128', '1~8칸 조각과 8층 계단으로 바꿈')
    ]),

  question(14, '배로 커지는 수의 합의 나머지', '합에 곱한 식에서 원래 식을 빼 합을 간단히 구한 뒤 나머지 계산하기',
    { hasFigure: true, note: '둥근 상자 안 수열 1, 2, 4, 8, 16, 32, …. 10번째까지의 합을 9로 나눈 나머지.', solve: () => sequenceRemainder({ first: 1, ratio: 2, count: 10, divisor: 9 }) },
    [
      sequenceVariant({ first: 1, ratio: 2, count: 11, divisor: 9 }, '4', [
        '수는 2배씩 커집니다. 합의 2배에서 합을 빼면 합은 (11번째 수의 2배)－1입니다.',
        '11번째 수는 1024이므로 합은 2048－1＝2047입니다.',
        '2047÷9＝227 … 4이므로 나머지는 4입니다.'
      ], '항의 수를 11개로 바꿈'),
      sequenceVariant({ first: 3, ratio: 2, count: 8, divisor: 11 }, '6', [
        '3, 6, 12, …는 1, 2, 4, …의 3배입니다.',
        '1, 2, 4, …, 128의 합은 256－1＝255이므로 구하는 합은 255×3＝765입니다.',
        '765÷11＝69 … 6이므로 나머지는 6입니다.'
      ], '첫 수 3, 항 8개, 나누는 수 11로 바꿈'),
      sequenceVariant({ first: 1, ratio: 3, count: 7, divisor: 8 }, '5', [
        '수는 3배씩 커지며 1, 3, 9, 27, 81, 243, 729입니다.',
        '합의 3배에서 합을 빼면 합의 2배는 2187－1＝2186이므로 합은 1093입니다.',
        '1093÷8＝136 … 5이므로 나머지는 5입니다.'
      ], '3배씩 커지는 수열, 항 7개, 나누는 수 8로 바꿈')
    ]),

  question(15, '연못을 피한 최단 경로', '연못에 막힌 갈림길을 0으로 두고 각 점까지 오는 길의 수 더하기',
    {
      hasFigure: true,
      note: '가로 8칸·세로 5칸 길. (가) 왼쪽 아래, (나) 오른쪽 위. (가)를 (0,0)으로 볼 때 작은 연못은 (1,2),(1,3),(1,4),(2,4), 큰 연못은 (4,1)~(7,1), (4,2)~(6,2), (4,3),(5,3)의 교차점을 덮음.',
      solve: () => String(pondPaths(SOURCE.q15))
    },
    [
      pondVariant({ width: 8, height: 5, ponds: [[[1, 1], [2, 1], [3, 1], [1, 2], [2, 2]], [[4, 3], [5, 3], [5, 4], [6, 3], [6, 2]]] }, '35', '두 연못의 위치와 모양을 바꿈'),
      pondVariant({ width: 7, height: 5, ponds: [[[1, 3], [1, 4], [2, 4]], [[3, 1], [4, 1], [4, 2], [5, 2], [3, 2], [5, 3]]] }, '66', '가로 7칸 길로 바꾸고 연못 위치를 바꿈'),
      pondVariant({ width: 7, height: 6, ponds: [[[1, 3], [1, 4], [1, 5], [2, 5], [2, 4]], [[3, 2], [4, 2], [4, 1], [4, 3], [5, 3], [5, 4]]] }, '73', '가로 7칸·세로 6칸 길과 다른 연못 모양으로 바꿈')
    ]),

  question(16, '전자시계에 0이 표시되는 횟수', '시를 나누어 시 부분과 분 부분의 0을 따로 세고 마지막 화면까지 더하기',
    {
      hasFigure: true, note: '08:05를 표시한 전자시계 그림. 아침 8시부터 정오까지 0이 표시되는 횟수.',
      solve: () => zeroCount(8 * 60, 12 * 60),
      answerNote: '기록된 246은 12:00 화면까지 포함한 값입니다. 유사문제는 처음·끝 화면을 모두 포함한다는 뜻이 드러나게 "정각 화면부터 정각 화면까지"로 썼습니다.'
    },
    [
      digitalVariant({ label: '07:05', from: 7 * 60, to: 11 * 60 }, '306',
        '전자 시계는 7시 5분을 다음과 같이 표시합니다. 아침 7시 정각 화면부터 11시 정각 화면까지 전자 시계에 0은 모두 몇 번 표시되는지 구하시오. (단, 모든 숫자는 1분마다 새로 바뀐다고 생각합니다.)',
        ['7시대는 시의 0이 60번, 분의 0이 16번이라 76번입니다. 8시대, 9시대도 76번입니다.', '10시대도 시 10의 0이 60번, 분의 0이 16번이라 76번입니다.', '11:00에는 0이 2번 있으므로 76×4＋2＝306번입니다.'],
        '시간 범위를 7시~11시로 바꿈'),
      digitalVariant({ label: '06:05', from: 6 * 60, to: 9 * 60 + 30 }, '273',
        '전자 시계는 6시 5분을 다음과 같이 표시합니다. 아침 6시 정각 화면부터 9시 30분 화면까지 전자 시계에 0은 모두 몇 번 표시되는지 구하시오. (단, 모든 숫자는 1분마다 새로 바뀐다고 생각합니다.)',
        ['6시대, 7시대, 8시대는 각각 시의 0 60번과 분의 0 16번으로 76번입니다.', '09:00부터 09:30까지는 시의 0이 31번이고, 분의 0은 00~09의 십의 자리 10번과 00, 10, 20, 30의 일의 자리 4번입니다.', '따라서 76×3＋31＋14＝273번입니다.'],
        '시간 범위를 6시~9시 30분으로 바꿔 한 시간이 다 차지 않게 함'),
      digitalVariant({ label: '09:05', from: 9 * 60, to: 13 * 60 }, '186',
        '24시간제로 표시하는 전자 시계는 오전 9시 5분을 다음과 같이 표시합니다. 오전 9시 정각 화면부터 오후 1시 정각 화면까지 전자 시계에 0은 모두 몇 번 표시되는지 구하시오. (단, 모든 숫자는 1분마다 새로 바뀐다고 생각합니다.)',
        ['9시대는 76번, 10시대도 76번입니다.', '11시대와 12시대는 분의 0만 있으므로 각각 16번입니다.', '오후 1시는 13:00으로 0이 2번이므로 76×2＋16×2＋2＝186번입니다.'],
        '24시간제 화면으로 9시부터 13시까지를 세게 함')
    ]),

  question(17, '한 줄 바닥을 타일로 덮기', '마지막에 놓는 타일에 따라 나누어 짧은 바닥의 방법 수를 차례로 더하기',
    {
      hasFigure: true, note: '타일 A(1칸), BB(2칸), CC(2칸)와 8칸×1칸 바닥 그림.',
      solve: () => tilingCount(8, TILES)
    },
    [
      tileVariant(7, TILES, '85', [
        '바닥의 마지막이 A이면 앞부분은 1칸 짧고, BB나 CC이면 2칸 짧습니다.',
        '따라서 (□칸의 방법)＝(□－1칸의 방법)＋(□－2칸의 방법)×2입니다.',
        '1칸부터 차례로 1, 3, 5, 11, 21, 43, 85이므로 85가지입니다.'
      ], '바닥 길이를 7칸으로 바꿈'),
      tileVariant(9, TILES, '341', [
        '마지막 타일이 A인지, BB 또는 CC인지로 나눕니다.',
        '(□칸의 방법)＝(□－1칸의 방법)＋(□－2칸의 방법)×2입니다.',
        '1칸부터 차례로 1, 3, 5, 11, 21, 43, 85, 171, 341이므로 341가지입니다.'
      ], '바닥 길이를 9칸으로 바꿈'),
      tileVariant(6, [{ name: 'A', size: 1 }, { name: 'D', size: 1 }, { name: 'B', size: 2 }], '169', [
        '마지막 타일이 A 또는 D이면 앞부분은 1칸 짧고, BB이면 2칸 짧습니다.',
        '(□칸의 방법)＝(□－1칸의 방법)×2＋(□－2칸의 방법)입니다.',
        '1칸부터 차례로 2, 5, 12, 29, 70, 169이므로 169가지입니다.'
      ], '1칸 타일 두 종류와 2칸 타일 한 종류, 바닥 6칸으로 바꿈')
    ]),

  question(18, '논리 추리(부부 짝짓기)', '단서에서 될 수 없는 짝을 지우고 하나만 남는 칸부터 확정하기',
    {
      hasFigure: true,
      note: '여자 4명·남자 4명. [단서] 상자: ① 한 여자는 한 남자의 누나 ② 그 여자와 또 다른 남자는 부부가 아님 ③ 한 여자의 남편은 외동아들 ④ 한 쌍은 부부. (원문 이름은 옮기지 않고 가~라, A~D로 바꿔 검산: 가=①②의 여자, 다=③의 여자, 나-C=④의 부부)',
      solve: () => matchCouples(SOURCE_CLUES),
      answerNote: '원문 이름 대신 기호로 검산한 결과(가-B, 나-C, 다-D, 라-A)는 기록된 네 쌍의 관계와 일치합니다.'
    },
    [
      coupleVariant([
        { type: 'sibling', woman: '라', man: 'D', say: '라는 D의 누나입니다.' },
        { type: 'not', woman: '라', man: 'B', say: 'B와 라는 부부가 아닙니다.' },
        { type: 'only', woman: '가', say: '가의 남편은 외동아들입니다.' },
        { type: 'is', woman: '다', man: 'A', say: 'A와 다는 부부입니다.' }
      ], '가-B, 나-D, 다-A, 라-C', [
        '④에서 다와 A가 부부입니다.',
        '라는 D의 누나이므로 D와 부부가 아니고, B도 아니므로 라의 남편은 C입니다.',
        '가의 남편은 외동아들이므로 누나가 있는 D가 아닙니다. 남은 B와 D 중 B입니다.',
        '따라서 나의 남편은 D이고, 가-B, 나-D, 다-A, 라-C입니다.'
      ], '단서의 대상과 정해지는 순서를 바꿈'),
      coupleVariant([
        { type: 'sibling', woman: '가', man: 'A', say: '가는 A의 누나입니다.' },
        { type: 'sibling', woman: '나', man: 'C', say: '나는 C의 여동생입니다.' },
        { type: 'only', woman: '다', say: '다의 남편은 외동아들입니다.' },
        { type: 'is', woman: '라', man: 'B', say: 'B와 라는 부부입니다.' }
      ], '가-C, 나-A, 다-D, 라-B', [
        '④에서 라와 B가 부부입니다.',
        'A와 C는 누나 또는 여동생이 있으므로 외동아들이 아닙니다. 따라서 다의 남편은 D입니다.',
        '가는 동생인 A와 부부가 아니므로 남은 A, C 중 C가 남편입니다.',
        '나의 남편은 A이고, 가-C, 나-A, 다-D, 라-B입니다.'
      ], '남매 단서를 두 개로 하여 외동아들 조건을 두 번 이용하게 함'),
      coupleVariant([
        { type: 'sibling', woman: '가', man: 'C', say: '가는 C의 누나입니다.' },
        { type: 'only', woman: '나', say: '나의 남편은 외동아들입니다.' },
        { type: 'is', woman: '라', man: 'A', say: 'A의 아내는 라입니다.' },
        { type: 'not', woman: '나', man: 'B', say: '나와 B는 부부가 아닙니다.' }
      ], '가-B, 나-D, 다-C, 라-A', [
        '③에서 라의 남편은 A입니다.',
        '나의 남편은 외동아들이므로 C가 아니고, B도 아니므로 D입니다.',
        '가는 C의 누나이므로 C가 아닌 B가 남편입니다.',
        '다의 남편은 C이고, 가-B, 나-D, 다-C, 라-A입니다.'
      ], '제외 단서의 대상을 바꿔 확정 순서를 다르게 함')
    ]),

  question(19, '두 묶음의 합과 나머지', '묶음별 생산량을 먼저 더한 뒤 포장 개수로 나눈 나머지 구하기',
    { hasFigure: false, note: 'A, B: 541, 755개를 7개씩 / C, D, E: 497, 348, 799개를 9개씩. 남는 수를 각각 구함. 그림 없음.', solve: () => `${leftover([541, 755], 7)}, ${leftover([497, 348, 799], 9)}` },
    [
      packVariant({ item: '물병', first: [638, 557], firstPack: 7, second: [416, 589, 274], secondPack: 9 }, '5, 1', '생산량과 물건을 바꿈'),
      packVariant({ item: '연필', first: [764, 489], firstPack: 8, second: [385, 647, 568], secondPack: 9 }, '5, 7', '생산량과 첫 묶음 포장 개수(8개)를 바꿈'),
      packVariant({ item: '수첩', first: [843, 659], firstPack: 9, second: [527, 376, 498], secondPack: 11 }, '8, 4', '생산량과 포장 개수(9개, 11개)를 바꿈')
    ]),

  question(20, '두 종류의 숫자로 된 비밀번호', '쓸 숫자 두 개를 고른 뒤 한 숫자만 쓰는 경우를 빼고 배열 세기',
    { hasFigure: false, note: '1~5 숫자, 4자리, 두 종류의 숫자로만 된 비밀번호 수(반복 사용 가능). 그림 없음.', solve: () => twoKindCount(range(1, 5), 4), answerNote: '원문 예시 8878의 8, 7은 사용하는 숫자(1~5) 밖입니다. 유사문제의 예시는 사용 범위 안의 숫자로 썼습니다.' },
    [
      {
        text: '1부터 6까지의 숫자를 사용하여 4자리로 된 비밀번호를 만들려고 합니다. 4자리 비밀번호 중에서 3313과 같이 두 종류의 숫자로만 된 비밀번호는 모두 몇 가지인지 구하시오. (단, 각 자리에 쓰인 숫자는 여러 번 사용 가능합니다.)',
        answer: '210', unit: '가지',
        solutionSteps: ['사용할 숫자 두 개를 고르는 방법은 6×5÷2＝15가지입니다.', '고른 두 숫자로 4자리를 채우면 2×2×2×2＝16가지이고, 한 숫자만 쓴 2가지를 빼면 14가지입니다.', '따라서 15×14＝210가지입니다.'],
        solve: () => twoKindCount(range(1, 6), 4), change: '사용하는 숫자를 1~6으로 바꿈'
      },
      {
        text: '1부터 5까지의 숫자를 사용하여 5자리로 된 비밀번호를 만들려고 합니다. 5자리 비밀번호 중에서 22522와 같이 두 종류의 숫자로만 된 비밀번호는 모두 몇 가지인지 구하시오. (단, 각 자리에 쓰인 숫자는 여러 번 사용 가능합니다.)',
        answer: '300', unit: '가지',
        solutionSteps: ['사용할 숫자 두 개를 고르는 방법은 5×4÷2＝10가지입니다.', '고른 두 숫자로 5자리를 채우면 32가지이고, 한 숫자만 쓴 2가지를 빼면 30가지입니다.', '따라서 10×30＝300가지입니다.'],
        solve: () => twoKindCount(range(1, 5), 5), change: '비밀번호를 5자리로 바꿈'
      },
      {
        text: '1부터 4까지의 숫자를 사용하여 6자리로 된 비밀번호를 만들려고 합니다. 6자리 비밀번호 중에서 331313과 같이 두 종류의 숫자로만 된 비밀번호는 모두 몇 가지인지 구하시오. (단, 각 자리에 쓰인 숫자는 여러 번 사용 가능합니다.)',
        answer: '372', unit: '가지',
        solutionSteps: ['사용할 숫자 두 개를 고르는 방법은 4×3÷2＝6가지입니다.', '고른 두 숫자로 6자리를 채우면 2×2×2×2×2×2＝64가지이고, 한 숫자만 쓴 2가지를 빼면 62가지입니다.', '따라서 6×62＝372가지입니다.'],
        solve: () => twoKindCount(range(1, 4), 6), change: '사용하는 숫자를 1~4로 줄이고 비밀번호를 6자리로 바꿈'
      }
    ]),

  question(21, '배수 관계와 합으로 마릿수 구하기', '가장 적게 잡은 사람을 한 묶음으로 놓고 모두의 마릿수를 묶음으로 나타내기',
    { hasFigure: false, note: '어머니＝아이의 2배, 아버지＝어머니의 2배, 할아버지＝세 명의 합＋15, 모두 57마리. 아이가 잡은 수. 그림 없음.', solve: () => familyFish({ mom: 2, dad: 2, extra: 15, total: 57 }) },
    [
      {
        text: '동생, 형, 아버지, 할아버지가 낚시를 가서 물고기를 잡았습니다. 형은 동생이 잡은 물고기의 2배를 잡았고, 아버지는 형이 잡은 물고기의 3배를 잡았습니다. 할아버지가 잡은 물고기의 수는 나머지 3명이 잡은 물고기를 합친 것보다 12마리 많았습니다. 네 사람이 잡은 물고기가 모두 84마리일 때, 동생이 잡은 물고기는 몇 마리인지 구하시오.',
        answer: '4', unit: '마리',
        solutionSteps: ['동생이 잡은 수를 □라 하면 형은 □의 2배, 아버지는 □의 6배입니다.', '세 사람의 합은 □의 9배이고, 할아버지는 □의 9배보다 12마리 많습니다.', '모두 □의 18배＋12＝84이므로 □의 18배는 72, □＝4마리입니다.'],
        solve: () => familyFish({ mom: 2, dad: 3, extra: 12, total: 84 }), change: '배수(2배, 3배), 차(12), 총합(84)을 바꿈'
      },
      {
        text: '아이, 어머니, 아버지, 할머니가 밤을 주웠습니다. 어머니는 아이가 주운 밤의 3배를 주웠고, 아버지는 어머니가 주운 밤의 2배를 주웠습니다. 할머니가 주운 밤의 수는 나머지 3명이 주운 밤을 합친 것보다 8개 많았습니다. 네 사람이 주운 밤이 모두 208개일 때, 아이가 주운 밤은 몇 개인지 구하시오.',
        answer: '10', unit: '개',
        solutionSteps: ['아이가 주운 수를 □라 하면 어머니는 □의 3배, 아버지는 □의 6배입니다.', '세 사람의 합은 □의 10배이고, 할머니는 □의 10배보다 8개 많습니다.', '모두 □의 20배＋8＝208이므로 □의 20배는 200, □＝10개입니다.'],
        solve: () => familyFish({ mom: 3, dad: 2, extra: 8, total: 208 }), change: '소재를 밤 줍기로, 배수(3배, 2배), 차(8), 총합(208)을 바꿈'
      },
      {
        text: '동생, 누나, 어머니, 할아버지가 낚시를 가서 물고기를 잡았습니다. 누나는 동생이 잡은 물고기의 2배를 잡았고, 어머니는 누나가 잡은 물고기의 2배를 잡았습니다. 할아버지가 잡은 물고기의 수는 나머지 3명이 잡은 물고기를 합친 것보다 5마리 적었습니다. 네 사람이 잡은 물고기가 모두 79마리일 때, 동생이 잡은 물고기는 몇 마리인지 구하시오.',
        answer: '6', unit: '마리',
        solutionSteps: ['동생이 잡은 수를 □라 하면 누나는 □의 2배, 어머니는 □의 4배입니다.', '세 사람의 합은 □의 7배이고, 할아버지는 □의 7배보다 5마리 적습니다.', '모두 □의 14배－5＝79이므로 □의 14배는 84, □＝6마리입니다.'],
        solve: () => familyFish({ mom: 2, dad: 2, extra: -5, total: 79 }), change: '"많았다"를 "적었다"로 바꾸고 총합을 바꿈'
      }
    ]),

  question(22, '1부터 곱한 값의 끝자리 0', '곱에 들어 있는 5의 개수를 5의 배수와 25의 배수로 나누어 세기',
    { hasFigure: false, note: '예 405000(끝 0이 3개). 1~50의 곱의 끝자리 0의 개수. 그림 없음.', solve: () => trailingZeros(50) },
    [zeroVariant(80, '307000', '19'), zeroVariant(130, '916000', '32'), zeroVariant(105, '208000', '25')]),

  question(23, '커지는 정육각형 넓이 합의 나머지', '단계별 넓이를 6×(단계)×(단계)로 나타내고 합의 나머지를 규칙으로 구하기',
    {
      hasFigure: true, note: '점과 선으로 그린 삼각 격자 정육각형 1단계(한 변 1), 2단계(한 변 2), 3단계(한 변 3)와 말줄임표. 꼭짓점이 위아래에 있는 방향.',
      solve: () => hexRemainder(77, 6),
      answerNote: '원문은 모든 단계 넓이가 6의 배수라서 답이 바로 0이 됩니다. 유사문제가 모두 0이 되지 않도록 나누는 수를 12, 18, 30으로 바꿨습니다. 원문보다 한 단계(괄호 안 합의 나머지)가 더 필요하니 난이도를 확인해 주세요.'
    },
    [
      hexVariant(45, 12, '6', '1×1부터 45×45까지를 2로 나눈 나머지는 홀수의 개수로 정해집니다. 홀수는 23개로 홀수 개이므로 합을 2로 나눈 나머지는 1입니다.', '단계 수 45, 나누는 수 12'),
      hexVariant(47, 18, '12', '같은 수를 두 번 곱한 값을 3으로 나눈 나머지는 1, 1, 0이 반복됩니다. 3의 배수가 아닌 수는 47－15＝32개이고 32÷3의 나머지는 2입니다.', '단계 수 47, 나누는 수 18'),
      hexVariant(63, 30, '24', '같은 수를 두 번 곱한 값을 5로 나눈 나머지는 1, 4, 4, 1, 0이 반복되고 한 묶음의 합 10은 5로 나누어집니다. 남는 61~63번째의 합 1＋4＋4＝9를 5로 나눈 나머지는 4입니다.', '단계 수 63, 나누는 수 30')
    ]),

  question(24, '네 변 위의 점으로 만드는 삼각형', '꼭짓점을 고를 세 변을 먼저 정하고 변마다 점의 수를 곱해 더하기',
    {
      hasFigure: true, note: '직사각형 네 변 위 점 10개. 위 ㄱㄴㄷ(3), 오른쪽 ㄹㅁ(2), 아래 ㅂㅅㅇ(3, 오른쪽부터), 왼쪽 ㅈㅊ(2, 아래부터). 지문: "서로 다른 변 위의 세 개의 점".',
      solve: () => sideTriangles([3, 2, 3, 2]),
      answerNote: '원장 승인(2026-12-07)으로 기록 정답을 60개로 고쳤습니다. 지문 "서로 다른 변 위의 세 개의 점"대로 세면 18+12+18+12=60개이고, 이전 기록 118개는 "서로 다른 변" 조건 없이 센 값입니다.'
    },
    [sideVariant([4, 2, 3, 2], '76'), sideVariant([3, 3, 3, 2], '81'), sideVariant([4, 1, 2, 3], '50')]),

  question(25, '전자시계 모양 숫자의 블록 수', '조건에 맞는 수를 자리별로 나누어 숫자마다 나온 횟수와 블록 수를 곱하기',
    {
      hasFigure: false, note: '숫자 1은 2개, 2는 5개, 7은 4개. 1~100 중 7, 8, 9가 하나라도 있는 수(노란 블록)의 블록 합. 그림 없음.',
      solve: () => blockCount(100, [7, 8, 9]),
      answerNote: '【2026-12-07 기록 정답을 520개(으)로 고침. 아래는 고치기 전 검토 메모】 기록된 정답 534는 잘못으로 보입니다. 7·8·9가 들어간 수만 더하면 520개이고(6과 9를 각각 6개로 셀 때), 534는 해당되지 않는 100의 블록 14개를 더한 값과 같습니다. 원문은 6·9의 블록 수를 정해 주지 않아, 유사문제에는 6·7·9의 블록 수를 지문에 밝혔습니다.'
    },
    [
      blockVariant([2, 3, 4], '478', [
        '숫자 2, 3, 4는 블록 5개, 5개, 4개이고, 숫자 0부터 9까지의 블록 수를 모두 더하면 50개입니다.',
        '한 자리 수 2, 3, 4는 14개, 20부터 49까지 30개의 수는 십의 자리 14×10＝140개와 일의 자리 50×3＝150개입니다.',
        '십의 자리가 1, 5, 6, 7, 8, 9이고 일의 자리가 2, 3, 4인 수는 십의 자리 30×3＝90개와 일의 자리 14×6＝84개입니다.',
        '100은 해당되지 않으므로 14＋140＋150＋90＋84＝478개입니다.'
      ], '노란 블록 조건 숫자를 2, 3, 4로 바꿈'),
      blockVariant([5, 8], '380', [
        '숫자 5와 8은 블록 5개, 7개이고, 숫자 0부터 9까지의 블록 수를 모두 더하면 50개입니다.',
        '한 자리 수 5, 8은 12개, 50번대와 80번대 20개의 수는 십의 자리 12×10＝120개와 일의 자리 50×2＝100개입니다.',
        '십의 자리가 5, 8이 아니고 일의 자리가 5, 8인 수는 십의 자리 32×2＝64개와 일의 자리 12×7＝84개입니다.',
        '100은 해당되지 않으므로 12＋120＋100＋64＋84＝380개입니다.'
      ], '노란 블록 조건 숫자를 5, 8 두 개로 바꿈'),
      blockVariant([0, 7], '268', [
        '숫자 0은 블록 6개, 7은 블록 4개입니다. 한 자리 수 7은 4개입니다.',
        '70부터 79까지는 십의 자리 4×10＝40개와 일의 자리 50개입니다.',
        '그 밖의 10, 20, …, 90(70 제외)과 17, 27, …, 97(77 제외)은 십의 자리 40×2＝80개와 일의 자리 (6＋4)×8＝80개입니다.',
        '100은 2＋6＋6＝14개이므로 4＋40＋50＋80＋80＋14＝268개입니다.'
      ], '노란 블록 조건 숫자를 0, 7로 바꿔 100도 해당되게 함')
    ]),

  question(26, '문구점을 지나는 최단 경로', '문구점을 기준으로 두 구간의 길의 수를 각각 구해 곱하기',
    {
      hasFigure: true,
      note: '정삼각형 격자 길. 5개 가로줄의 점이 위에서부터 9, 8, 7, 8, 9개(가운데가 오목). 집은 왼쪽 위, 학교는 오른쪽 아래, 문구점은 가운데 줄의 왼쪽에서 5번째 점.',
      solve: () => latticePaths(SOURCE.q26)
    },
    [
      latticeVariant({ rows: [[0, 8], [1, 7], [2, 6], [1, 7], [0, 8]], shop: [8, 2] }, '60', '10', '6', '가로 길이를 7칸으로 줄이고 문구점 위치를 바꿈'),
      latticeVariant({ rows: [[0, 9], [1, 8], [2, 7], [3, 6], [2, 7], [1, 8], [0, 9]], shop: [11, 3] }, '140', '35', '4', '가로줄을 7개로 늘리고 문구점을 가운데 줄로 옮김'),
      latticeVariant({ rows: [[0, 10], [1, 9], [2, 8], [1, 9], [0, 10]], shop: [12, 2] }, '126', '21', '6', '가로 길이를 9칸으로 늘리고 문구점 위치를 바꿈')
    ]),

  question(27, '배수구가 열린 수영장 채우기', '늦어진 시간으로 배수구 한 개의 양을 구한 뒤 전부 열렸을 때의 시간 계산하기',
    {
      hasFigure: false, note: '정상 1시간 30분. 5분 후 배수구 3개 중 2개가 열린 것을 닫아 1시간 32분. 처음부터 3개 모두 열렸을 때의 시간. 그림 없음.',
      solve: () => hourText(drainTime({ fill: 90, wait: 5, total: 92, all: 3, open: 2 })),
      answerNote: '원문 "수심 150m"는 150cm의 오타로 보입니다. 배수구가 모두 같다는 조건도 원문에는 없어 유사문제에는 "똑같은 배수구"를 넣었습니다.'
    },
    [
      poolVariant({ fill: 80, wait: 10, total: 84, all: 3, open: 2 }, '3시간 20분', '채우는 시간·발견 시각·늦어진 시간을 바꿈'),
      poolVariant({ fill: 90, wait: 10, total: 96, all: 4, open: 3 }, '7시간 30분', '배수구 4개 중 3개가 열린 상황으로 바꿈'),
      poolVariant({ fill: 72, wait: 6, total: 74, all: 4, open: 2 }, '3시간 36분', '배수구 4개 중 2개, 채우는 시간 72분으로 바꿈')
    ]),

  question(28, '마주 달릴 때 완전히 가려지는 시간', '길이의 차만큼 두 속력의 합으로 엇갈리는 동안 완전히 가려짐을 이용하기',
    { hasFigure: true, note: '빨간 자동차(왼쪽)와 파란 기차 3량(오른쪽) 삽화. 자동차 80m/분·2m, 기차 200m/분·282m, 반대 방향.', solve: () => String(hiddenMinutes({ car: 80, train: 200, carLen: 2, trainLen: 282 })) },
    [
      trainVariant({ car: 90, train: 210, carLen: 4, trainLen: 604 }, '2', '속력과 길이를 바꿈'),
      trainVariant({ car: 60, train: 140, carLen: 3, trainLen: 603 }, '3', '속력과 길이를 바꿈'),
      trainVariant({ car: 60, train: 90, carLen: 2, trainLen: 602 }, '4', '속력과 길이를 바꿈')
    ]),

  question(29, '하루의 길이가 다른 시계의 직각', '시침과 분침이 1분에 움직이는 각을 새로 구해 각도 차이를 따라잡는 시간 계산하기',
    {
      hasFigure: true, note: '문자판 위 3, 오른쪽 아래 1, 왼쪽 아래 2, 눈금 24칸. 시침은 2, 분침은 3(맨 위)을 가리켜 2시 정각. 하루 6시간, 1시간 24분.',
      solve: () => strangeClockTime({ numbers: 3, minutes: 24, start: 2 })
    },
    [
      strangeClockVariant({ numbers: 4, minutes: 30, start: 2 }, '2시 10분', '하루 8시간·1시간 30분으로 바꿈'),
      strangeClockVariant({ numbers: 5, minutes: 32, start: 3 }, '3시 14분', '하루 10시간·1시간 32분, 3시 시작으로 바꿈'),
      strangeClockVariant({ numbers: 6, minutes: 24, start: 4 }, '4시 12분', '하루 12시간(문자판 1~6), 4시 시작으로 바꿈')
    ]),

  question(30, '끝자리를 앞으로 옮기면 배가 되는 수', '일의 자리부터 곱셈을 이어 가며 처음 숫자가 다시 나올 때까지 자리를 채우기',
    { hasFigure: false, note: '일의 자리 2를 맨 앞으로 옮기면 2배가 되는 가장 작은 수. 그림 없음.', solve: () => smallestRotation(2, 2) },
    [
      {
        text: '한 수의 일의 자리 수는 3입니다. 만일 3을 이 수의 첫 자리로 옮겨 가면 이 수는 2배가 됩니다. 이러한 수 중 가장 작은 수는 무엇입니까?',
        answer: '157894736842105263', answerContract: { kind: 'text', format: '자연수' },
        solutionSteps: ['처음 수의 일의 자리가 3이면 2배 한 수의 일의 자리는 6이고, 이 6이 처음 수의 십의 자리입니다.', '이렇게 2배 하여 올림을 더하며 오른쪽부터 숫자를 하나씩 정합니다.', '2배 한 결과의 맨 앞이 3이 되고 올림이 없을 때 멈추면 157894736842105263입니다.'],
        solve: () => smallestRotation(3, 2), change: '옮기는 일의 자리 숫자를 3으로 바꿈'
      },
      {
        text: '한 수의 일의 자리 수는 8입니다. 만일 8을 이 수의 첫 자리로 옮겨 가면 이 수는 8배가 됩니다. 이러한 수 중 가장 작은 수는 무엇입니까?',
        answer: '1012658227848', answerContract: { kind: 'text', format: '자연수' },
        solutionSteps: ['8×8＝64이므로 처음 수의 십의 자리는 4이고 6을 올립니다.', '새로 정한 숫자에 8을 곱하고 올림을 더해 다음 자리를 차례로 정합니다.', '8배 한 결과의 맨 앞이 8이 되고 올림이 없을 때 멈추면 1012658227848입니다.'],
        solve: () => smallestRotation(8, 8), change: '일의 자리 8, 8배로 바꿈'
      },
      {
        text: '한 수의 맨 앞자리 수는 4입니다. 만일 4를 이 수의 일의 자리로 옮겨 가면 이 수는 처음 수의 절반이 됩니다. 이러한 수 중 가장 작은 수는 무엇입니까?',
        answer: '421052631578947368', answerContract: { kind: 'text', format: '자연수' },
        solutionSteps: ['옮긴 수의 일의 자리는 4이고, 옮긴 수를 2배 하면 처음 수가 됩니다.', '4×2＝8이므로 처음 수의 일의 자리는 8이고, 이 8이 옮긴 수의 십의 자리입니다. 같은 방법으로 오른쪽부터 이어 갑니다.', '처음 수의 맨 앞이 4가 되고 올림이 없을 때 멈추면 421052631578947368입니다.'],
        solve: () => smallestHalf(4), change: '앞자리를 뒤로 옮기면 절반이 되는 거꾸로 된 상황으로 바꿈'
      }
    ])
];

module.exports = { round: 4, approval: { id: "chat 2026-12-07 middle1-4", approvedAt: "2026-12-07" }, questions };
