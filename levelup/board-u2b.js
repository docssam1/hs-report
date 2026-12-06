/* LEVEL UP 판서 — 2단원 각도 MISSION 14~16쪽 (u2-m1, u2-m2, u2-m3) */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, at = T.at, dir = T.dir, line = T.line, arc = T.arc, wedge = T.wedge, dot = T.dot, ring = T.ring, text = T.text, box = T.box;

  /* 점 c에서 나가는 반직선마다 짧은 굵은 선 */
  function rays(c, dirs, color, len) { return dirs.map(function (d) { return line([c, at(c, len || 26, d)], color, { w: 6, soft: true }); }); }
  /* 화살촉: p가 끝, d 방향 */
  function head(p, d, color, s) { return line([at(p, s || 13, d + 150), p, at(p, s || 13, d - 150)], color); }
  /* 직각 표시: 꼭짓점 p에서 (sx, sy) 쪽 */
  function sq(p, sx, sy, color) { var s = 12; return line([[p[0] + sx * s, p[1]], [p[0] + sx * s, p[1] + sy * s], [p[0], p[1] + sy * s]], color, { w: 4 }); }
  /* 여러 바퀴 도는 선(시계 방향이 cw=1) */
  function spiral(c, r0, r1, turns, cw, color) {
    var pts = [], n = turns * 36, i, r;
    for (i = 0; i <= n; i++) { r = r0 + (r1 - r0) * i / n; pts.push(at(c, r, cw * i * 10)); }
    return line(pts, color);
  }
  /* 선을 따라가는 화살표: 변마다 가운데에 화살촉 */
  function way(p, color, f) { return p.map(function (a, i) { var b = p[(i + 1) % p.length], k = f || 0.5; return head([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], dir(a, b), color); }); }
  /* 꺾이는 각: i번째 꼭짓점을 지나 그대로 간 길(점선)과 실제로 꺾인 길 사이 */
  function bend(p, i, cw, len, r, color) {
    var n = p.length, a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], e = dir(a, b), g = dir(b, c);
    return [line([b, at(b, len, e)], BLUE, { dash: true, w: 3 }), cw > 0 ? arc(b, r, e, g, color || RED, { w: 3 }) : arc(b, r, g, e, color || RED, { w: 3 })];
  }
  function cat() { return [].concat.apply([], arguments); }
  function mid(x, y, s, color, size) { return text(x, y, s, { color: color, size: size || 32, anchor: 'middle' }); }

  /* u2-m1-1: 점마다 반직선 수와 각의 수 */
  (function () {
    var a = [284, 186], b = [183, 343], c = [438, 354], d = [361, 270], e = [316, 349], f = [307, 303], g = [[250, 238], [296, 250], [338, 315], [238, 345]], h = [229, 272];
    function row(x, y, n, k, s, color) { return [text(x, y, n, { size: 38, color: color }), text(x + 42, y, k, { size: 38, color: color }), text(x + 112, y, s, { size: 38, color: color })]; }
    L.add('u2-m1-1', { w: 648, h: 600, more: 115, steps: [
      cat(rays(a, [dir(a, [274, 143]), dir(a, b), dir(a, e), dir(a, c)], RED, 34), [dot(a, RED), text(296, 180, '가', { size: 32, color: RED }), text(30, 455, '반직선 수 → 각의 수 (180° 빼기)', { size: 36 })], row(30, 508, '가', '4개', '6−1=5', RED)),
      cat([dot(b), mid(155, 350, '나', BLUE), dot(c), text(448, 372, '다', { size: 32 })], rays(b, [dir(b, a), dir(b, c)], BLUE), rays(c, [dir(c, a), dir(c, b), dir(c, h)], BLUE, 40), row(30, 558, '나', '2개', '1', BLUE), row(30, 608, '다', '3개', '2+1=3', BLUE)),
      cat(rays(d, [dir(d, a), dir(d, c), dir(d, [166, 214]), dir(d, [500, 309]), dir(d, [166, 388]), dir(d, [458, 213]), dir(d, [319, 349])], RED, 34), [dot(d, RED), text(415, 273, '라', { size: 32, color: RED })], row(30, 658, '라', '7개', '21−3=18', RED)),
      cat(rays(e, [dir(e, b), dir(e, c), dir(e, a), dir(e, [328, 409]), dir([319, 349], d)], BLUE), [dot(e), text(332, 386, '마', { size: 32 })], row(340, 508, '마', '5개', '10−2=8', BLUE)),
      cat(rays(f, [dir(f, a), dir(f, [328, 409]), dir(f, h), dir(f, c), dir(f, d), dir(f, [166, 388])], RED), [dot(f, RED), mid(272, 279, '바', RED)], row(340, 558, '바', '6개', '15−3=12', RED)),
      cat(g.map(function (p) { return dot(p, GREEN); }), [mid(234, 222, '사', GREEN), text(304, 246, '사', { size: 32, color: GREEN }), text(350, 309, '사', { size: 32, color: GREEN }), text(244, 378, '사', { size: 32, color: GREEN })], row(340, 608, '사', '4개', '(6−2)×4=16', GREEN), [dot(h), mid(204, 280, '아', BLUE)], row(340, 658, '아', '3개', '3−1=2', BLUE)),
      [text(30, 688 + 3, '5+1+3+18+8+12+16+2=65개', { color: GREEN, size: 46 }), ring('65개')]
    ] });
  })();

  /* u2-m1-2: 작은 각 18°가 몇 개 모였는지 표로 센다 */
  (function () {
    var c = [316, 381], X = function (i) { return 138 + i * 55; };
    function cells(list, from, y, color) { return list.map(function (s, i) { return mid(X(from + i), y, s, color, 34); }); }
    L.add('u2-m1-2', { w: 648, h: 600, more: 105, steps: [
      [wedge(c, 150, 270, 288, RED), mid(118, 362, '18°', RED, 38), text(30, 448, '작은 각  180°÷10=18°')],
      cat([arc(c, 62, 270, 342, GREEN), text(20, 505, '18°가', { size: 34 })], cells(['1', '2', '3', '4'], 0, 505, BLUE), [line([[20, 518], [628, 518]], BLUE, { w: 2 }), text(20, 555, '각도', { size: 34 })], cells(['18', '36', '54', '72'], 0, 555, GREEN), [text(20, 605, '개수', { size: 34 })], cells(['10', '9', '8', '7'], 0, 605, GREEN)),
      [line([[331, 480], [331, 618]], RED, { w: 2 }), mid(X(4), 505, '5', BLUE, 34), mid(X(4), 555, '90', RED, 34), mid(X(4), 605, '직각', RED, 32), line([[385, 480], [385, 618]], RED, { w: 2 }), text(30, 672, '예각 34개', { color: GREEN, size: 46 }), ring('34개')],
      cat([arc(c, 84, 270, 378, RED)], cells(['6', '7', '8', '9'], 5, 505, BLUE), cells(['108', '126', '144', '162'], 5, 555, RED), cells(['5', '4', '3', '2'], 5, 605, RED)),
      [text(360, 672, '둔각 14개', { color: GREEN, size: 46 }), ring('14개')]
    ] });
  })();

  /* u2-m1-3: 강의 판서 — 선 12개에서 두 개 고르기, 직각 1개 빼기 */
  (function () {
    var o = [427, 375];
    L.add('u2-m1-3', { w: 648, h: 650, more: 20, steps: [
      [line([[598, 184], [638, 184]], RED, { w: 4 }), line([[386, 230], [430, 230]], RED, { w: 4 }), line([[o[0], 258], o, [o[0] + 115, o[1] + 1]], BLUE, { soft: true, w: 7 }), text(30, 455, '직선 10개+직각의 두 변', { size: 40 }), text(30, 510, '=12개', { size: 42, color: RED })],
      [text(30, 570, '두 선 고르기  12×11÷2=66', { size: 42 })],
      [wedge(o, 60, 0, 90, RED), text(470, 455, '직각 1개', { size: 36, color: RED }), text(30, 632, '12×11÷2−1=65개', { color: GREEN, size: 48 }), ring('65개')]
    ] });
  })();

  /* u2-m1-4: 강의 판서 — a, b로 식 두 개를 세워 더한다 */
  (function () {
    var o = [301, 448], c = dir(o, [212, 278]), r = dir(o, [351, 266]), m = dir(o, [433, 312]);
    L.add('u2-m1-4', { w: 720, h: 600, more: 165, steps: [
      [wedge(o, 86, r, m, RED), mid(350, 388, 'a', RED, 38), arc(o, 48, 270, c, RED), text(170, 418, '3a', { size: 40, color: RED }), arc(o, 64, c, r, BLUE), mid(283, 352, 'b', BLUE, 38), arc(o, 64, m, 90, BLUE), mid(392, 432, 'b', BLUE, 38)],
      [text(30, 525, '3a+b+a+b=180°  →  4a+2b=180°', { size: 40 })],
      [arc(o, 108, c, 90, GREEN), text(470, 330, 'a+2b', { size: 40, color: GREEN }), text(30, 578, 'a+2b=9a−12°  →  8a−2b=12°', { size: 40, color: GREEN })],
      [line([[30, 596], [520, 596]], BLUE, { w: 3 }), text(30, 640, '12a=192°'), text(300, 640, 'a=16°', { color: RED })],
      [text(30, 695, '2b=180°−64°=116°', { size: 42 }), text(420, 695, 'b=58°', { color: RED, size: 42 }), text(30, 752, '각 ㄷㅇ', { color: GREEN, size: 48 }), text(165, 752, 'ㅁ', { color: GREEN, size: 40, sans: true }), text(208, 752, '=58°+16°=74°', { color: GREEN, size: 48 }), ring('74°')]
    ] });
  })();

  /* u2-m1-5: 직각 자리마다 직각 표시 */
  (function () {
    var hy = [[220, 242], [304, 284], [391, 327], [454, 358]], v = [[220, 284], [304, 327], [391, 358]], b = [[220, 385], [304, 385], [391, 385], [454, 385]];
    L.add('u2-m1-5', { w: 720, h: 600, more: 70, steps: [
      [sq([122, 385], 1, -1, RED), mid(100, 400, '1', RED, 38), text(30, 465, '큰 직각삼각형', { color: RED, size: 40 }), text(290, 465, '1개', { color: RED, size: 40 })],
      [sq([122, 242], 1, -1, BLUE), sq([122, 242], 1, 1, BLUE), mid(100, 255, '2', BLUE, 38), text(30, 518, '첫 세로 변', { size: 40 }), text(290, 518, '2개', { size: 40 })],
      cat(hy.map(function (p) { return sq(p, -1, 1, GREEN); }), hy.map(function (p) { return text(p[0] + 8, p[1] - 12, '1', { size: 36, color: GREEN }); }), [text(30, 571, '빗변 위', { color: GREEN, size: 40 }), text(290, 571, '1×4=4개', { color: GREEN, size: 40 })]),
      cat(v.map(function (p) { return sq(p, 1, -1, RED); }), v.map(function (p) { return sq(p, 1, 1, RED); }), [text(450, 465, '세로 변 3곳', { color: RED, size: 40 }), text(450, 510, '2×3=6개', { color: RED, size: 40 })]),
      cat(b.map(function (p) { return sq(p, -1, -1, BLUE); }), b.map(function (p) { return sq(p, 1, -1, BLUE); }), b.map(function (p) { return mid(p[0], 418, '2', BLUE, 36); }), [text(450, 563, '밑변 4곳', { size: 40 }), text(450, 608, '2×4=8개', { size: 40 })]),
      [text(30, 640, '1+2+4+6+8=21개', { color: GREEN, size: 48 }), ring('21개')]
    ] });
  })();

  /* u2-m1-6: 작은 각 4칸을 품는 각 10개를 막대로 */
  (function () {
    var x0 = 60, W = 84, rows = [[[0, 1], [1, 2], [2, 3], [3, 4]], [[0, 2], [2, 4]], [[1, 3]], [[0, 3]], [[1, 4]], [[0, 4]]], bars = [];
    rows.forEach(function (r, i) { r.forEach(function (s) { bars.push(line([[x0 + s[0] * W + 5, 512 + i * 15], [x0 + s[1] * W - 5, 512 + i * 15]], i < 1 ? BLUE : i < 3 ? GREEN : i < 5 ? RED : BLUE, { w: 6 })); }); });
    function col(i) { return x0 + W * (i + 0.5); }
    L.add('u2-m1-6', { w: 720, h: 650, more: 175, steps: [
      [text(428, 432, '□', { size: 34, color: RED }), text(380, 367, '□×2', { size: 36 }), mid(330, 320, '□×3', BLUE, 36), mid(222, 330, '□×4', BLUE, 36)],
      cat(['㉣', '㉢', '㉡', '㉠'].map(function (s, i) { return mid(col(i), 494, s, BLUE, 38); }), bars, ['4번', '6번', '6번', '4번'].map(function (s, i) { return mid(col(i), 628, s, RED, 38); }), [text(425, 540, '각의 수', { size: 38 }), text(425, 588, '4+3+2+1=10개', { size: 38 })]),
      [text(30, 688, '□×4+□×12+□×18+□×16=□×50')],
      [text(30, 741, '□×50=600°'), text(330, 741, '□=12°', { color: RED })],
      [text(30, 798, '㉣=12°×4=48°', { color: GREEN, size: 50 }), ring('48°')]
    ] });
  })();

  /* u2-m2-1: 오각형 안쪽 각으로 바꾸기 */
  (function () {
    var a = [298, 347], b = [243, 291], c = [314, 249], d = [359, 157], e = [470, 346];
    L.add('u2-m2-1', { w: 698, h: 390, more: 295, steps: [
      [line([a, b, c, d, e, a], BLUE, { w: 6, soft: true }), text(30, 437, '오각형  180°×3=540°')],
      [arc(a, 24, dir(a, b), 90, BLUE), text(312, 325, '135°', { size: 34 }), text(30, 490, '180°−45°=135°')],
      [arc(d, 34, dir(d, e), dir(d, c), BLUE), mid(362, 228, '55°', BLUE, 34), text(370, 490, '180°−125°=55°')],
      [arc(c, 20, dir(c, d), dir(c, b), RED), text(332, 273, '□', { size: 34, color: RED }), text(30, 543, '135°+75°+□+55°+60°=540°'), text(30, 596, '□=540°−325°=215°', { color: RED })],
      [wedge(c, 46, dir(c, b), dir(c, d), GREEN), text(30, 653, '㉠=360°−215°=145°', { color: GREEN, size: 50 }), ring('145°')]
    ] });
  })();

  /* u2-m2-2: 강의 판서 — 바깥각 ×, ●을 구해 일직선에서 뺀다 */
  (function () {
    var p = [363, 376], c = [196, 210], b = [457, 116], l = dir(p, c), rr = dir(p, b);
    L.add('u2-m2-2', { w: 698, h: 476, more: 190, steps: [
      [arc(p, 34, 270, l, RED, { w: 5 }), mid(318, 420, '×', RED, 40), text(30, 520, '×=15°+30°=45°', { color: RED })],
      [arc(p, 34, rr, 90, BLUE, { w: 5 }), mid(410, 420, '●', BLUE, 34), text(330, 520, '●=45°+25°=70°')],
      [wedge(p, 62, l, rr, GREEN), text(30, 590, '㉠=180°−(45°+70°)'), text(30, 643, '=180°−115°=65°', { color: GREEN, size: 50 }), ring('65°')]
    ] });
  })();

  /* u2-m2-3: 강의 판서 — 밑각 20°, 바깥각 35°=20°+□ */
  (function () {
    var a = [82, 387], v = [366, 387], x = [204, 431], b = [93, 461], c = [582, 569];
    L.add('u2-m2-3', { w: 698, h: 601, more: 180, steps: [
      [arc(a, 62, 90, dir(a, x), BLUE), mid(158, 377, '20°', BLUE, 36), arc(c, 62, dir(c, a), dir(c, v), BLUE), text(590, 590, '20°', { size: 36 }), text(30, 652, '(180°−140°)÷2=20°', { size: 42 })],
      [dot(v, RED), line([a, v, b], RED, { w: 6, soft: true }), arc(v, 92, dir(v, b), 270, RED), mid(253, 411, '□', RED, 32)],
      [line([a, v, x, a], GREEN, { w: 5 }), text(30, 708, '35°=20°+□', { size: 44, color: GREEN }), text(300, 708, '(바깥각)', { size: 36 })],
      [text(30, 768, '□=35°−20°=15°', { color: GREEN, size: 50 }), ring('15°')]
    ] });
  })();

  /* u2-m2-4: 팔각형 */
  (function () {
    var p = [[217, 425], [149, 305], [276, 305], [259, 196], [359, 267], [415, 158], [484, 253], [484, 425]], n = 8;
    function inw(i, r, color) { return wedge(p[i], r, dir(p[i], p[(i + 1) % n]), dir(p[i], p[(i + n - 1) % n]), color); }
    L.add('u2-m2-4', { w: 698, h: 448, more: 190, steps: [
      [line(p.concat([p[0]]), BLUE, { w: 6, soft: true }), text(30, 500, '팔각형  180°×6=1080°')],
      [inw(0, 32, BLUE), inw(1, 34, BLUE), inw(2, 26, BLUE), inw(4, 26, BLUE), inw(5, 34, BLUE), inw(6, 30, BLUE), inw(3, 38, RED), inw(7, 30, RED), mid(428, 408, '90°', RED, 38), text(30, 553, '가+나+다+라+마+바+45°+90°=1080°')],
      [text(30, 610, '1080°−45°−90°=945°', { color: GREEN, size: 50 }), ring('945°')]
    ] });
  })();

  /* u2-m2-5: 네 각을 □ 막대로 */
  (function () {
    function bar(y, n, add, t) { var o = [text(30, y + 32, n, { size: 40 }), box(85, y, 190, 38, BLUE), mid(180, y + 31, '□', BLUE, 34)]; if (add) o.push(box(275, y, add * 2.75, 38, RED), text(283 + add * 2.75, y + 31, t, { size: 36, color: RED })); return o; }
    L.add('u2-m2-5', { w: 698, h: 430, more: 330, steps: [
      cat([text(205, 195, '□', { size: 38 }), text(88, 400, '□+15°', { size: 38, color: RED })], bar(440, '㉠'), bar(488, '㉡', 15, '15°')),
      cat([text(372, 424, '□+56°', { size: 38, color: RED })], bar(536, '㉢', 56, '15°+41°=56°')),
      cat([text(485, 310, '□+13°', { size: 38, color: RED })], bar(584, '㉣', 13, '56°−43°=13°')),
      [text(30, 672, '□×4+84°=360°'), text(330, 672, '□=276°÷4=69°', { color: RED })],
      [text(30, 730, '㉢=69°+56°=125°', { color: GREEN, size: 50 }), ring('125°')]
    ] });
  })();

  /* u2-m2-6: 세 각을 반씩 */
  (function () {
    var g = [359, 284], n = [175, 509], d = [442, 507], o = [334, 433];
    L.add('u2-m2-6', { w: 698, h: 548, more: 135, steps: [
      [arc(g, 62, dir(g, d), dir(g, o), BLUE), arc(g, 62, dir(g, o), dir(g, n), BLUE), text(30, 260, '×=60°÷2=30°', { size: 42 }), mid(317, 378, '30°', BLUE, 32), mid(371, 402, '30°', BLUE, 32)],
      [text(30, 313, 'ㄴ+ㄷ=120°', { size: 42 }), text(30, 595, 'ㄴ=(120°−20°)÷2=50°'), text(430, 595, 'ㄷ=70°'), mid(115, 505, '50°', BLUE, 40), text(482, 510, '70°', { size: 40 })],
      [text(440, 260, '○=50°÷2=25°', { size: 42, color: GREEN }), text(440, 313, '△=70°÷2=35°', { size: 42, color: GREEN }), mid(256, 455, '25°', GREEN, 32), mid(292, 498, '25°', GREEN, 32), mid(389, 453, '35°', GREEN, 32), mid(368, 500, '35°', GREEN, 32)],
      [line([g, o, d, g], RED, { w: 6, soft: true }), wedge(o, 44, dir(o, g), dir(o, d), RED), text(30, 652, '180°−30°−35°=115°', { color: GREEN, size: 50 }), ring('115°')]
    ] });
  })();

  /* u2-m3-1: 강의 판서 — 선 하나를 이어 나비각, 삼각형 하나 */
  (function () {
    var A = [189, 174], B = [460, 361], C = [288, 315], D = [430, 184], E = [288, 425], Q = [364, 295];
    L.add('u2-m3-1', { w: 698, h: 447, more: 193, steps: [
      [line([D, B], RED, { w: 5 }), dot(D, RED), dot(B, RED), text(520, 230, '나비각', { color: RED, size: 42 })],
      [line([Q, A, E, Q], RED, { w: 7, soft: true }), line([Q, D, B, Q], RED, { w: 7, soft: true }), arc(A, 34, dir(A, B), dir(A, E), RED, { w: 5 }), arc(E, 30, dir(E, A), dir(E, D), RED, { w: 5 }), arc(D, 40, dir(D, B), dir(D, E), RED, { w: 5 }), arc(B, 40, dir(B, A), dir(B, D), RED, { w: 5 }), text(30, 505, '왼쪽 두 각의 합=새로 생긴 두 각의 합', { size: 36, color: RED })],
      [line([C, D, B, C], BLUE, { w: 8, soft: true }), text(30, 562, '다섯 각 → 파란 삼각형의 세 각', { size: 38 })],
      [text(30, 625, '삼각형  180°', { color: GREEN, size: 50 }), ring('180°')]
    ] });
  })();

  /* u2-m3-2: 강의 판서 — 두 선을 이어 사각형+삼각형 */
  (function () {
    var Top = [246, 135], T = [537, 263], BL = [180, 401], TL = [180, 177], TR = [405, 158], BR = [377, 385], Lf = [143, 351];
    L.add('u2-m3-2', { w: 698, h: 419, more: 181, steps: [
      [line([Lf, T], RED, { w: 5 }), line([BL, BR], RED, { w: 5 }), dot(Lf, RED), dot(T, RED), dot(BL, RED), dot(BR, RED)],
      [line([Top, T, Lf, Top], RED, { w: 8, soft: true }), line([TL, TR, BR, BL, TL], BLUE, { w: 8, soft: true }), text(570, 160, '나비각', { color: RED, size: 38 })],
      [text(30, 472, '사각형 360°+삼각형 180°=540°', { size: 42 })],
      [text(30, 527, '93°+95°+78°+89°+69°+72°=496°', { size: 42 })],
      [wedge(T, 60, dir(T, BL), dir(T, Top), GREEN), text(30, 585, '㉠=540°−496°=44°', { color: GREEN, size: 50 }), ring('44°')]
    ] });
  })();

  /* u2-m3-3: 강의 판서 — 이등변으로 보고 70°, 180°×4−70°×4 */
  (function () {
    var a = [274, 331], b = [318, 381], o = [369, 302], t = [397, 260], r = [418, 287], l1 = [190, 235], l2 = [168, 363], b1 = [272, 451], b2 = [377, 447], t1 = [344, 197], t2 = [459, 164], r1 = [495, 264], r2 = [481, 360];
    function tri(x, y, z) { return line([x, y, z, x], BLUE, { w: 7, soft: true }); }
    L.add('u2-m3-3', { w: 698, h: 469, more: 181, steps: [
      [tri(l1, l2, a), tri(b, b1, b2), tri(t, t1, t2), tri(r, r1, r2), mid(120, 310, '180°', BLUE, 36), mid(225, 430, '180°', BLUE, 36), mid(500, 205, '180°', BLUE, 36), mid(545, 320, '180°', BLUE, 36), text(30, 520, '180°×4', { size: 42 })],
      [line([a, o, b, a], GREEN, { w: 5 }), line([o, t, r, o], GREEN, { w: 5 }), text(260, 520, '180°−40°=140° → 70°, 70°', { size: 38, color: GREEN })],
      [wedge(a, 28, dir(a, l2), dir(a, l1), RED), mid(228, 330, '70°', RED, 32), wedge(b, 26, dir(b, b2), dir(b, b1), RED), mid(320, 432, '70°', RED, 32), wedge(t, 26, dir(t, t1), dir(t, t2), RED), mid(397, 224, '70°', RED, 32), wedge(r, 26, dir(r, r1), dir(r, r2), RED), mid(462, 312, '70°', RED, 32), text(30, 575, '엇갈린 곳의 각 4개=70°씩', { size: 38, color: RED })],
      [text(30, 635, '180°×4−70°×4=110°×4=440°', { color: GREEN, size: 44 }), ring('440°')]
    ] });
  })();

  /* u2-m3-4: 강의 판서 — 팔각형, 360°−㉤ … 차이 360° */
  (function () {
    var t = [333, 249], l = [255, 296], b = [333, 343], r = [412, 296], g = [218, 180], n = [218, 411], d = [449, 411], e = [449, 180];
    L.add('u2-m3-4', { w: 698, h: 441, more: 294, steps: [
      [line([g, t, e, r, d, b, n, l, g], BLUE, { w: 7, soft: true }), text(520, 250, '팔각형', { size: 40 }), text(30, 495, '180°×6=360°×3')],
      [arc(t, 22, dir(t, e), dir(t, g), BLUE, { w: 5 }), arc(l, 22, dir(l, g), dir(l, n), BLUE, { w: 5 }), arc(b, 22, dir(b, n), dir(b, d), BLUE, { w: 5 }), arc(r, 22, dir(r, d), dir(r, e), BLUE, { w: 5 }), text(30, 548, '360°−㉤, 360°−㉥, 360°−㉦, 360°−㉧', { size: 38 })],
      [text(30, 604, '360°×4−(㉤+㉥+㉦+㉧)', { size: 42 }), text(90, 657, '+(㉠+㉡+㉢+㉣)=360°×3', { size: 42 })],
      [text(30, 718, '차이=360°×4−360°×3=360°', { color: GREEN, size: 46 }), ring('360°')]
    ] });
  })();

  /* u2-m3-5: 강의 판서 — 두 선을 이어 오각형+삼각형 */
  (function () {
    var p0 = [226, 151], p1 = [516, 370], p2 = [231, 441], p3 = [164, 245], p4 = [356, 174], p5 = [491, 210], p6 = [463, 401], p7 = [164, 401];
    L.add('u2-m3-5', { w: 698, h: 459, more: 136, steps: [
      [line([p7, p1], RED, { w: 5 }), line([p6, p2], BLUE, { w: 5 }), dot(p7, RED), dot(p1, RED), dot(p6), dot(p2), text(560, 300, '나비각', { color: RED, size: 38 })],
      [line([p3, p4, p5, p6, p2, p3], BLUE, { w: 8, soft: true }), line([p0, p1, p7, p0], RED, { w: 8, soft: true }), text(30, 515, '오각형 540°', { size: 42 }), text(330, 515, '삼각형 180°', { size: 42, color: RED })],
      [text(30, 575, '540°+180°=720°', { color: GREEN, size: 50 }), ring('720°')]
    ] });
  })();

  /* u2-m3-6: 강의 판서 — a, b, c, d와 ㄹㅊ을 이어 팔각형+삼각형 */
  (function () {
    var G = [263, 203], N = [193, 303], D = [236, 448], R = [350, 448], M = [270, 328], B = [260, 391], S = [393, 308], O = [378, 267], J = [302, 288], C = [401, 395], K = [444, 358], TT = [430, 227], P = [343, 180], X = [297, 368], Y = [347, 337];
    L.add('u2-m3-6', { w: 698, h: 491, more: 239, steps: [
      [arc(M, 24, dir(M, R), dir(M, B), RED, { w: 5 }), arc(B, 24, dir(B, M), dir(B, S), RED, { w: 5 }), text(232, 352, 'a', { color: RED, size: 34 }), text(222, 380, 'b', { color: RED, size: 34 }), arc(X, 16, dir(X, R), dir(X, S), RED, { w: 5 }), text(30, 545, '엇갈린 곳  180°−(a+b)', { size: 40, color: RED })],
      [line([J, O, S, J], GREEN, { w: 8, soft: true }), arc(S, 26, dir(S, B), dir(S, J), GREEN, { w: 5 }), arc(J, 26, dir(J, S), dir(J, C), GREEN, { w: 5 }), text(30, 598, '엇갈린 곳  180°−(c+d)', { size: 40, color: GREEN })],
      [line([R, C], BLUE, { w: 5 }), text(430, 470, 'a+b+c+d', { size: 34 })],
      [line([G, N, D, R, C, K, TT, P, G], BLUE, { w: 8, soft: true }), text(30, 655, '팔각형 180°×6', { size: 42 }), text(330, 655, '삼각형 180°', { size: 42, color: GREEN })],
      [text(30, 715, '180°×6+180°=180°×7=1260°', { color: GREEN, size: 44 }), ring('1260°')]
    ] });
  })();
})(window.LEVELUP_BOARD);
