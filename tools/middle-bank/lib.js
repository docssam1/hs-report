'use strict';
/* 중급 1~6회 유사문제 원고(rounds/middleN.js)가 쓰는 SVG 그림 도우미.
   그림은 build.js 가 흰 바탕 PNG 로 바꿔 문제은행 데이터에 넣는다. */
const esc = v => String(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const FONT = "'Apple SD Gothic Neo','Noto Sans KR','Malgun Gothic',sans-serif";

/* figure(너비, 높이, 내용, 설명) : 너비는 학습지 표시 폭(px). 420 이하 권장. */
function figure(width, height, body, description) {
  return {
    width, height, description: description || '문제 그림',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="${FONT}" font-size="15" fill="none" stroke="none">${body}</svg>`
  };
}
function line(x1, y1, x2, y2, o = {}) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.stroke || '#222'}" stroke-width="${o.width || 1.4}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linecap="round"/>`;
}
function rect(x, y, w, h, o = {}) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || 0}" fill="${o.fill || 'none'}" stroke="${o.stroke || '#222'}" stroke-width="${o.width || 1.4}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
}
function circle(cx, cy, r, o = {}) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.fill || 'none'}" stroke="${o.stroke || '#222'}" stroke-width="${o.width || 1.4}"/>`;
}
function polygon(points, o = {}) {
  return `<polygon points="${points.map(p => p.join(',')).join(' ')}" fill="${o.fill || 'none'}" stroke="${o.stroke || '#222'}" stroke-width="${o.width || 1.4}" stroke-linejoin="round"/>`;
}
function path(d, o = {}) {
  return `<path d="${d}" fill="${o.fill || 'none'}" stroke="${o.stroke || '#222'}" stroke-width="${o.width || 1.4}" stroke-linejoin="round" stroke-linecap="round"/>`;
}
function text(x, y, value, o = {}) {
  return `<text x="${x}" y="${y}" fill="${o.fill || '#111'}" font-size="${o.size || 15}" text-anchor="${o.anchor || 'middle'}" dominant-baseline="central"${o.weight ? ` font-weight="${o.weight}"` : ''}>${esc(value)}</text>`;
}
/* 화살표(끝점에 삼각형 머리) */
function arrow(x1, y1, x2, y2, o = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1), s = o.head || 7;
  const p = d => [x2 - s * Math.cos(a + d), y2 - s * Math.sin(a + d)];
  return line(x1, y1, x2, y2, o) + polygon([[x2, y2], p(0.42), p(-0.42)], { fill: o.stroke || '#222', stroke: o.stroke || '#222', width: 0.5 });
}
/* cols×rows 모눈. cell 은 한 칸 크기. */
function grid(x, y, cols, rows, cell, o = {}) {
  let out = '';
  for (let c = 0; c <= cols; c++) out += line(x + c * cell, y, x + c * cell, y + rows * cell, o);
  for (let r = 0; r <= rows; r++) out += line(x, y + r * cell, x + cols * cell, y + r * cell, o);
  return out;
}
/* 숫자 카드 한 줄 */
function cards(x, y, values, o = {}) {
  const w = o.w || 34, h = o.h || 42, gap = o.gap === undefined ? 8 : o.gap;
  return values.map((v, i) => rect(x + i * (w + gap), y, w, h, { rx: 3, fill: '#fff', stroke: '#777' }) +
    (v === '' || v == null ? '' : text(x + i * (w + gap) + w / 2, y + h / 2, v, { size: o.size || 18 }))).join('');
}
/* 막대(7획) 숫자. seg 는 한 획 길이. */
const SEGMENTS = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
function digit(x, y, value, seg = 18, o = {}) {
  const s = seg, P = { a: [0, 0, s, 0], b: [s, 0, s, s], c: [s, s, s, 2 * s], d: [0, 2 * s, s, 2 * s], e: [0, s, 0, 2 * s], f: [0, 0, 0, s], g: [0, s, s, s] };
  return SEGMENTS[value].split('').map(k => line(x + P[k][0], y + P[k][1], x + P[k][2], y + P[k][3], { width: o.width || 3, stroke: o.stroke || '#222' })).join('');
}

/* 순열·조합 전수 확인용 */
function permutations(list, k = list.length) {
  if (k === 0) return [[]];
  return list.flatMap((v, i) => permutations(list.slice(0, i).concat(list.slice(i + 1)), k - 1).map(rest => [v, ...rest]));
}
function product(choices) { return choices.reduce((acc, values) => acc.flatMap(a => values.map(v => a.concat(v))), [[]]); }
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
/* 풀이 결과가 하나뿐인지 확인하고 돌려준다. */
function only(list, label = '정답') {
  if (list.length !== 1) throw new Error(`${label}이 하나가 아닙니다: ${list.length}개 ${JSON.stringify(list.slice(0, 5))}`);
  return list[0];
}

module.exports = { esc, FONT, figure, line, rect, circle, polygon, path, text, arrow, grid, cards, digit, permutations, product, range, only };
