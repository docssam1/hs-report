/* LEVEL UP 판서 — 4단원(평면 도형의 이동)에서 함께 쓰는 그리기 도구: 모눈 칸 묶음·원·돌·화살표·점선·시계.
   board.js의 도구(line·text 등)를 그대로 쓰고, 여기서는 도형 그림에 필요한 것만 더한다. 좌표는 원본 그림의 픽셀. */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, line = T.line;
  function r1(v) { return Math.round(v * 10) / 10; }
  function S() { var out = []; (function f(a) { for (var i = 0; i < a.length; i++) { if (Array.isArray(a[i])) f(a[i]); else if (a[i]) out.push(a[i]); } })(arguments); return out; }
  /* 손글씨 글꼴은 작아 보여 크기를 조금 키운다(고딕은 그대로) */
  function text(x, y, s, o) { o = Object.assign({}, o); var z = o.size || 44; if (!o.sans) o.size = Math.min(50, Math.round(z * 1.12)); return T.text(x, y, s, o); }
  function mid(x, y, s, o) { return text(x, y, s, Object.assign({ anchor: 'middle' }, o)); }
  /* 좌우를 뒤집어 쓴 글자(거울에 비친 글자). 가운데 맞춤 한 줄 글에만 쓴다. */
  function mirror(x, y, s, o) { return T.text(x, y, s, Object.assign({ anchor: 'middle', flip: true }, o)); }

  function polyPath(pts) { return 'M' + pts.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L') + 'Z'; }
  /* 다각형: 옅게 칠하고 윤곽을 긋는다(한 단계 안에서 둘이 차례로 나온다) */
  function poly(pts, color, o) {
    var c = color || BLUE;
    return [{ k: 'fill', d: polyPath(pts), color: c, ms: 300 }, Object.assign(line(pts.concat([pts[0]]), c, { w: 3 }), o || {})];
  }
  /* 모눈 칸 묶음(칸마다 네모). ox,oy는 모눈 왼쪽 위, cs는 한 칸의 변, list는 [행, 열] 배열 */
  function cellsPath(ox, oy, cs, list) {
    return list.map(function (rc) { return 'M' + r1(ox + rc[1] * cs) + ' ' + r1(oy + rc[0] * cs) + 'h' + r1(cs) + 'v' + r1(cs) + 'h' + r1(-cs) + 'z'; }).join('');
  }
  function cells(ox, oy, cs, list, color) {
    var c = color || BLUE;
    return [{ k: 'fill', d: cellsPath(ox, oy, cs, list), color: c, ms: 300 + 25 * list.length }, { k: 'path', d: cellsPath(ox, oy, cs, list), color: c, w: 3, ms: 300 + 25 * list.length }];
  }
  /* 모눈 전체 틀(바깥 네모와 안쪽 줄) */
  function grid(ox, oy, cs, nr, nc, color, o) {
    var c = color || BLUE, d = 'M' + r1(ox) + ' ' + r1(oy) + 'h' + r1(cs * nc) + 'v' + r1(cs * nr) + 'h' + r1(-cs * nc) + 'z', i;
    for (i = 1; i < nc; i++) d += 'M' + r1(ox + cs * i) + ' ' + r1(oy) + 'v' + r1(cs * nr);
    for (i = 1; i < nr; i++) d += 'M' + r1(ox) + ' ' + r1(oy + cs * i) + 'h' + r1(cs * nc);
    return Object.assign({ k: 'path', d: d, color: c, w: 2, soft: true, ms: 500 }, o);
  }
  function circlePart(c, r) { return 'M' + r1(c[0] - r) + ' ' + r1(c[1]) + 'a' + r + ' ' + r + ' 0 1 0 ' + r1(2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + r1(-2 * r) + ' 0'; }
  /* 동그라미(바깥 선) 하나 또는 여러 개 */
  function circles(list, r, color, o) { return Object.assign({ k: 'path', d: list.map(function (c) { return circlePart(c, r); }).join(''), color: color || BLUE, w: 3, ms: 350 + 60 * list.length }, o); }
  /* 속이 찬 검은 돌 */
  function stones(list, r, color) { return { k: 'fill', d: list.map(function (c) { return circlePart(c, r) + 'z'; }).join(''), color: color || '#1c1c1c', solid: true, ms: 300 + 50 * list.length }; }
  /* 화살표(끝에 갈고리) */
  function arrow(a, b, color, o) {
    var c = color || RED, ang = Math.atan2(b[1] - a[1], b[0] - a[0]), h = (o && o.h) || 14, f = 0.5, w = (o && o.w) || 4;
    return [line([a, b], c, { w: w }), line([[b[0] - h * Math.cos(ang - f), b[1] - h * Math.sin(ang - f)], b, [b[0] - h * Math.cos(ang + f), b[1] - h * Math.sin(ang + f)]], c, { w: w })];
  }
  function dashed(a, b, color, w) { return line([a, b], color || RED, { dash: true, w: w || 3 }); }
  function cross(x, y, r, color, w) { r = r || 10; return [line([[x - r, y - r], [x + r, y + r]], color || RED, { w: w || 4 }), line([[x - r, y + r], [x + r, y - r]], color || RED, { w: w || 4 })]; }
  /* 위쪽 0°, 시계 방향으로 deg°인 점 */
  function pol(c, r, deg) { var t = deg * Math.PI / 180; return [c[0] + r * Math.sin(t), c[1] - r * Math.cos(t)]; }
  /* 눈금만 있는 시계: 바깥 원, 12개 눈금. hands는 [{deg, len, w, color}] (시침·분침) */
  function clock(c, r, hands, color) {
    var col = color || BLUE, d = circlePart(c, r), i, a, b;
    for (i = 0; i < 12; i++) { a = pol(c, r - 9, i * 30); b = pol(c, r, i * 30); d += 'M' + r1(a[0]) + ' ' + r1(a[1]) + 'L' + r1(b[0]) + ' ' + r1(b[1]); }
    return S([{ k: 'path', d: d, color: col, w: 3, ms: 700 }].concat(hands.map(function (h) { return line([c, pol(c, h.len, h.deg)], h.color || col, { w: h.w || 6 }); })));
  }
  /* 타원(손으로 두른 동그라미) */
  function oval(c, rx, ry, color, o) { return Object.assign({ k: 'path', d: 'M' + r1(c[0] - rx) + ' ' + r1(c[1]) + 'a' + rx + ' ' + ry + ' 0 1 0 ' + r1(2 * rx) + ' 0a' + rx + ' ' + ry + ' 0 1 0 ' + r1(-2 * rx) + ' 0', color: color || RED, w: 3, ms: 500 }, o); }
  /* 정사각형(변 s)의 한 모서리를 중심으로 한 사분원 무늬. corner: NW·NE·SE·SW */
  function quarter(x, y, s, corner, color) {
    var t = { NW: [[x, y], [x + s, y], [x, y + s]], NE: [[x + s, y], [x + s, y + s], [x, y]], SE: [[x + s, y + s], [x, y + s], [x + s, y]], SW: [[x, y + s], [x, y], [x + s, y + s]] }[corner], c = color || BLUE;
    return [{ k: 'fill', d: 'M' + r1(t[0][0]) + ' ' + r1(t[0][1]) + 'L' + r1(t[1][0]) + ' ' + r1(t[1][1]) + 'A' + s + ' ' + s + ' 0 0 1 ' + r1(t[2][0]) + ' ' + r1(t[2][1]) + 'Z', color: c, ms: 300 },
      line([[x, y], [x + s, y], [x + s, y + s], [x, y + s], [x, y]], c, { w: 2 }),
      { k: 'path', d: 'M' + r1(t[1][0]) + ' ' + r1(t[1][1]) + 'A' + s + ' ' + s + ' 0 0 1 ' + r1(t[2][0]) + ' ' + r1(t[2][1]), color: c, w: 3, ms: 300 }];
  }
  L.kit4 = { oval: oval, quarter: quarter, S: S, text: text, mid: mid, mirror: mirror, poly: poly, polyPath: polyPath, cells: cells, cellsPath: cellsPath, grid: grid, circles: circles, stones: stones, arrow: arrow, dashed: dashed, cross: cross, pol: pol, clock: clock, r1: r1 };
})(window.LEVELUP_BOARD);
