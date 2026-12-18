/* LEVEL UP 판서 — 4단원 개념 이해 2쪽(u4-c1-01~04): 밀기·뒤집기·돌리기 그리기, 규칙 뒤집기, 되풀이 줄이기, 바둑돌 */
(function (L) {
  'use strict';
  var K = L.kit4, T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, line = T.line, ring = T.ring, S = K.S, text = K.text, mid = K.mid;

  /* u4-c1-01: 한 모양을 밀기·뒤집기·돌리기로 빈 칸 6개에 그리기 */
  (function () {
    var P0 = [[0, 0], [1, 0], [0.5, 0.5], [0.36, 0.39], [0, 1]];
    var F = [function (x, y) { return [x, y]; }, function (x, y) { return [1 - x, y]; }, function (x, y) { return [x, 1 - y]; },
      function (x, y) { return [1 - y, x]; }, function (x, y) { return [1 - x, 1 - y]; }, function (x, y) { return [y, 1 - x]; }];
    var XS = [171, 265, 361, 456, 552, 646], Y0 = 74, SZ = 65, NM = ['밀기', '좌우', '위아래', '90°', '180°', '270°'];
    function sq(i, color) {
      var pts = P0.map(function (p) { var q = F[i](p[0], p[1]); return [XS[i] + q[0] * SZ, Y0 + q[1] * SZ]; });
      return [K.poly(pts, color || BLUE), mid(XS[i] + SZ / 2, 176, NM[i], { size: 30, color: color || BLUE })];
    }
    L.add('u4-c1-01', { w: 720, h: 149, more: 100, steps: [
      S(sq(0)),
      S(sq(1)),
      S(sq(2)),
      S(sq(3), sq(4), sq(5), text(171, 238, '1+2+3=6개', { color: GREEN, size: 46 }), ring('6개'))
    ] });
  })();

  /* u4-c1-02: 좌우·위아래를 번갈아 뒤집는 규칙 */
  (function () {
    var X = function (i) { return 15.5 + 120.8 * i; }, Y0 = 50, C = 23;
    var gap = function (i) { return X(i) + 92 + 14.4; };
    function lab(i, s, color) { return S(K.arrow([gap(i) - 11, 96], [gap(i) + 11, 96], color, { h: 8, w: 3 }), mid(gap(i), 176, s, { size: 30, color: color })); }
    var S6 = [[0, 2], [1, 2], [2, 0], [2, 1], [2, 2], [2, 3], [3, 1]];
    L.add('u4-c1-02', { w: 720, h: 150, more: 190, steps: [
      lab(0, '좌우', RED),
      lab(1, '위아래', BLUE),
      S(lab(2, '좌우', RED), lab(3, '위아래', BLUE), text(20, 250, '좌우, 위아래, 좌우, 위아래 …  ⑤=①', { size: 40 })),
      S(lab(4, '좌우', RED), K.cells(X(5), Y0, C, S6, GREEN), text(20, 310, '⑥은 ②와 같은 모양', { color: GREEN, size: 46 }), ring('②와 같은 모양'))
    ] });
  })();

  /* u4-c1-03: 뒤집기 횟수와 90°×50 → 처음과 같은 그림 */
  (function () {
    var OX = 330, OY = 94, C = 18.6;
    var g = function (x, y) { return [OX + C * x, OY + C * y]; };
    var fish = [[1, 3], [2, 2], [4, 2], [5, 3], [6, 2], [6, 4], [5, 3], [4, 4], [2, 4], [1, 3]].map(function (p) { return g(p[0], p[1]); });
    function diamond(cx, cy) { return [g(cx - 0.5, cy), g(cx, cy - 0.5), g(cx + 0.5, cy), g(cx, cy + 0.5), g(cx - 0.5, cy)]; }
    L.add('u4-c1-03', { w: 720, h: 213, more: 330, steps: [
      S(text(20, 262, '좌우: 왼·오른·왼 → 3번 → 1번', { size: 42 })),
      S(text(20, 322, '위아래: 위·아래·아래 → 3번 → 1번', { size: 42 })),
      S(text(20, 382, '좌우 1번 + 위아래 1번 = 180°', { size: 42, color: RED })),
      S(text(20, 442, '90°×50=4500°=360°×12+180°', { size: 42 })),
      S(text(20, 502, '180°+180°=360°  처음과 같다', { size: 46, color: GREEN }), ring('처음과 같다'),
        line(fish, BLUE, { w: 4 }), line(diamond(4.5, 0.5), BLUE, { w: 4 }), line(diamond(0.5, 5.5), BLUE, { w: 4 }))
    ] });
  })();

  /* u4-c1-04: 270° 돌리고 오른쪽 뒤집기 = 대각선(／)으로 한 번 뒤집기 → 흰 돌 7, 검은 돌 4 */
  (function () {
    var LX = 445, LY = 6.7, RX = 606, RY = 6.5, C = 26.6;
    var G = ['BWBW', 'WWWW', 'WBBB', 'BBWW'], MASK = [[1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 1, 1], [0, 1, 0, 1]];
    var lc = function (r, c) { return [LX + C * (c + 0.5), LY + C * (r + 0.5)]; }, rc = function (r, c) { return [RX + C * (c + 0.5), RY + C * (r + 0.5)]; };
    var blacks = [], whites = [];
    for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) if (MASK[r][c]) { var v = G[3 - c][3 - r]; (v === 'B' ? blacks : whites).push(rc(r, c)); }
    L.add('u4-c1-04', { w: 720, h: 121, more: 400, steps: [
      S(text(20, 170, '270°(시계) = 90°(반시계)', { size: 42 }), K.circles([lc(0, 3), lc(3, 0)], 13, GREEN), text(20, 228, '오른쪽 위·왼쪽 아래 칸은 제자리', { size: 40, color: GREEN })),
      S(K.arrow(lc(0, 0), lc(3, 3), RED, { h: 10, w: 3 }), K.arrow(lc(3, 3), lc(0, 0), RED, { h: 10, w: 3 }), text(20, 290, '왼쪽 위 ↔ 오른쪽 아래', { size: 42, color: RED })),
      S(K.dashed([LX - 4, LY + C * 4 + 4], [LX + C * 4 + 4, LY - 4], GREEN, 4), text(20, 352, '／ 선으로 접어 뒤집은 것과 같다', { size: 42, color: GREEN })),
      S(K.stones(blacks, 9, '#1c1c1c'), K.circles(whites, 9, BLUE), text(20, 414, '흰색 7개   검은색 4개', { size: 44 })),
      S(text(20, 474, '7−4=3(개)', { size: 50, color: GREEN }), ring('3(개)'))
    ] });
  })();
})(window.LEVELUP_BOARD);
