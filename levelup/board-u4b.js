/* LEVEL UP 판서 — 4단원 개념 이해 4쪽·6쪽(u4-c2-01~03, u4-c3-04~05): 무늬 두 장 붙이기, 원 만들기, 뒤집어 만든 무늬, 수 카드 돌리기 */
(function (L) {
  'use strict';
  var K = L.kit4, T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, line = T.line, ring = T.ring, box = T.box, S = K.S, text = K.text, mid = K.mid;

  /* u4-c2-01: 모양이 있는 종이 두 장을 붙여 만들 수 있는 서로 다른 무늬 */
  (function () {
    var W = [[0, 0], [0.5, 0], [0.5, 0.38], [0.67, 0.5], [0.5, 0.62], [0.5, 1], [0, 1]];
    var F = { W: function (x, y) { return [x, y]; }, N: function (x, y) { return [1 - y, x]; }, E: function (x, y) { return [1 - x, 1 - y]; }, S: function (x, y) { return [y, 1 - x]; } };
    function piece(x, y, s, side, color) {
      var c = color || BLUE, pts = W.map(function (p) { var q = F[side](p[0], p[1]); return [x + q[0] * s, y + q[1] * s]; });
      return [K.poly(pts, c), line([[x, y], [x + s, y], [x + s, y + s], [x, y + s], [x, y]], c, { w: 2 })];
    }
    var reps = [['E', 'W'], ['W', 'E'], ['E', 'E'], ['N', 'N'], ['N', 'S'], ['E', 'N'], ['N', 'E']], cnt = [1, 1, 2, 2, 2, 4, 4];
    var dom = reps.map(function (r, i) { var x = 32 + 96 * i; return piece(x, 336, 40, r[0]).concat(piece(x + 40, 336, 40, r[1])); });
    var nums = cnt.map(function (n, i) { return mid(72 + 96 * i, 408, n + '개', { size: 30, color: RED }); });
    L.add('u4-c2-01', { w: 720, h: 161, more: 340, steps: [
      S(piece(60, 190, 44, 'W'), piece(150, 190, 44, 'N'), piece(240, 190, 44, 'E'), piece(330, 190, 44, 'S'), text(420, 228, '한 장은 4가지', { size: 42 })),
      S(text(20, 300, '4×4=16가지', { size: 44, color: RED })),
      S(dom, nums),
      S(text(20, 474, '서로 다른 무늬 7가지', { size: 48, color: GREEN }), ring('7가지'))
    ] });
  })();

  /* u4-c2-02: 원을 가장 많이 만들기 — 한 점 건너 하나씩 11개 */
  (function () {
    var OX = 242, OY = 75, C = 34.4, R = 17.2;
    var v = function (i, j) { return [OX + C * j, OY + C * i]; };
    var rest = [];
    for (var i = 1; i <= 3; i++) for (var j = 1; j <= 7; j++) if ((i + j) % 2 === 0 && !(i === 1 && j === 1)) rest.push(v(i, j));
    L.add('u4-c2-02', { w: 720, h: 218, more: 320, steps: [
      S(K.circles([v(1, 1)], R, RED, { w: 4 }), text(20, 268, '한 점 둘레 4칸을 맞추면 원 1개', { size: 42 })),
      S(K.cross(v(2, 1)[0], v(2, 1)[1], 9, RED), K.cross(v(1, 2)[0], v(1, 2)[1], 9, RED), text(20, 326, '옆·위·아래 점은 ×  (같이 못 만든다)', { size: 42, color: RED })),
      S(K.circles(rest, R, BLUE, { w: 4 }), text(20, 384, '안쪽 점 3줄×7개=21개', { size: 42 }), text(20, 440, '한 점 건너 하나씩', { size: 42 })),
      S(text(20, 500, '4+3+4=11개', { size: 50, color: GREEN }), ring('11개'))
    ] });
  })();

  /* u4-c2-03: 거울선으로 둘러싸인 가장 작은 직사각형 */
  (function () {
    var VX = [449.8, 509.1, 568.4, 627.7, 687], HY = [17.7, 40.9, 64.1, 87.3, 110.5, 133.7, 156.8];
    var UX = 568.4, UY = 64.1, UW = 59.3, UH = 23.2, K5 = 5, BX = 400, BY = 215, BW = UW * K5, BH = UH * K5;
    var vlines = VX.map(function (x) { return K.dashed([x, 6], [x, 170], RED, 2.5); });
    var hlines = HY.map(function (y) { return K.dashed([439, y], [716, y], BLUE, 2.5); });
    var tr = BH * 0.371, f1 = BW * 0.14, f2 = BW * 0.72;
    var shade = [
      { k: 'fill', d: 'M' + BX + ' ' + BY + 'h' + f1 + 'v' + tr + 'h' + (-f1) + 'z', color: BLUE, ms: 300 },
      { k: 'fill', d: 'M' + (BX + f2) + ' ' + BY + 'h' + (BW - f2) + 'v' + tr + 'h' + (-(BW - f2)) + 'z', color: BLUE, ms: 300 },
      { k: 'fill', d: 'M' + (BX + f1) + ' ' + (BY + tr) + 'h' + (f2 - f1) + 'v' + (BH - tr) + 'h' + (-(f2 - f1)) + 'z', color: BLUE, ms: 300 }
    ];
    L.add('u4-c2-03', { w: 720, h: 174, more: 290, steps: [
      S(vlines, text(20, 226, '세로 거울선', { size: 42, color: RED }), text(20, 274, '= 좌우가 똑같은 곳', { size: 40, color: RED })),
      S(hlines, text(20, 334, '가로 거울선', { size: 42, color: BLUE }), text(20, 382, '= 위아래가 똑같은 곳', { size: 40, color: BLUE })),
      S(box(UX, UY, UW, UH, GREEN), line([[UX, UY + UH], [BX, BY]], GREEN, { w: 2, dash: true }), line([[UX + UW, UY + UH], [BX + BW, BY]], GREEN, { w: 2, dash: true }),
        shade, box(BX, BY, BW, BH, GREEN), line([[BX, BY + tr], [BX + BW, BY + tr]], GREEN, { w: 2 }), mid(BX + BW / 2, BY + BH + 38, '가장 작은 모양', { size: 36, color: GREEN })),
      S(text(20, 440, '거울선마다 뒤집어 붙이면 무늬', { size: 42, color: GREEN }), ring('무늬'))
    ] });
  })();

  /* 수 카드 가운데 180° 돌려도 같은 숫자(0·1·2·5·8) */
  (function () {
    var CX = [125.5, 171.5, 218, 263.5, 309.5, 355, 401, 449, 492.5, 535], SAME = [0, 1, 2, 5, 8];
    var good = SAME.map(function (n) { return box(CX[n] - 19, 96, 38, 44, GREEN); });
    var bad = [3, 4, 6, 7, 9].map(function (n) { return K.cross(CX[n], 118, 12, RED, 3); });
    L.add('u4-c3-04', { w: 720, h: 143, more: 330, steps: [
      S(text(20, 195, '270°×2=540°=360°+180°', { size: 46 }), text(20, 252, '→ 180° 돌린 것과 같다', { size: 44 })),
      S(good, bad, text(20, 314, '돌려도 같은 숫자: 0 1 2 5 8', { size: 44, color: GREEN })),
      S(text(20, 374, '가장 큰 수 852   가장 작은 수 102', { size: 44 })),
      S(text(20, 436, '852−102=750', { size: 52, color: GREEN }), ring('750'))
    ] });
  })();

  /* u4-c3-05: ㉠ − ㉡ 가장 작은 차 */
  (function () {
    var CX = { 0: 205, 5: 263, 6: 321, 8: 377, 9: 437 };
    L.add('u4-c3-05', { w: 720, h: 147, more: 480, steps: [
      S(box(CX[0] - 24, 88, 48, 52, GREEN), box(CX[5] - 24, 88, 48, 52, GREEN), box(CX[8] - 24, 88, 48, 52, GREEN), box(CX[6] - 24, 88, 48, 52, RED), box(CX[9] - 24, 88, 48, 52, RED),
        text(20, 196, '0→0  5→5  8→8  6↔9', { size: 46 }), text(20, 252, '예) ㉠=968 → ㉡=896', { size: 46 })),
      S(text(20, 316, '백의 자리가 같으면 ㉠=㉡', { size: 44 }), text(20, 372, '㉠>㉡ 이니까 백의 자리가 1 차이', { size: 44, color: RED })),
      S(text(20, 436, '908−806=102   958−856=102', { size: 42 }), text(20, 490, '605−509=96   685−589=96', { size: 42 }), text(20, 544, '695−569=126   968−896=72', { size: 42 })),
      S(text(20, 610, '가장 작은 차 72', { size: 52, color: GREEN }), ring('72'))
    ] });
  })();
})(window.LEVELUP_BOARD);
