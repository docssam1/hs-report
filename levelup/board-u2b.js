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

  /* u2-m1-3: 그림 아래로 반직선 수와 예각 수를 맞춰 쓴다 */
  (function () {
    var o = [[61, 375], [244, 376], [427, 375]], X = [115, 300, 480, 594];
    L.add('u2-m1-3', { w: 648, h: 650, more: 20, steps: [
      cat([line([[514, 184], [632, 184]], RED, { soft: true, w: 6 })], o.map(function (p, i) { return line([[p[0] - 1, 258], p, [p[0] + 115, p[1] + 1]], BLUE, { soft: true, w: 7 }); }), [mid(X[0], 425, '1+2=3', BLUE, 38), mid(X[1], 425, '2+2=4', BLUE, 38), mid(X[2], 425, '3+2=5', BLUE, 38), text(30, 475, '반직선 수 = 그은 선 + 직각의 두 변', { size: 36 })]),
      [wedge(o[0], 60, 0, 90, RED), wedge(o[1], 60, 0, 90, RED), wedge(o[2], 60, 0, 90, RED), text(30, 525, '예각 = 모든 각 − 직각 1개', { color: RED, size: 40 })],
      [],
      [],
      []
    ] });
    var s = L.data['u2-m1-3'].steps;
    s[2] = [text(30, 577, '2+1−1=2개', { size: 40 }), text(330, 577, '3+2+1−1=5개', { size: 40 })];
    s[3] = [mid(X[3], 425, '10+2', RED, 38), mid(X[3], 468 - 90, '12개', RED, 38), text(30, 629, '11+10+…+1=66', { size: 42 })];
    s[4] = [text(330, 631, '66−1=65개', { color: GREEN, size: 48 }), ring('65개')];
  })();

  /* u2-m1-4: □를 그림에 적고 일직선 180° */
  (function () {
    var o = [301, 448], c = dir(o, [212, 278]), r = dir(o, [351, 266]), m = dir(o, [433, 312]);
    L.add('u2-m1-4', { w: 720, h: 600, more: 165, steps: [
      [wedge(o, 86, r, m, RED), mid(347, 385, '□', RED, 34), arc(o, 48, 270, c, BLUE), text(162, 415, '□×3', { size: 38 })],
      [arc(o, 68, c, 90, GREEN), text(410, 392, '□×9−12°', { size: 38, color: GREEN })],
      [text(30, 525, '□×3+□×9−12°=180°'), text(30, 578, '□×12=192°'), text(330, 578, '□=16°', { color: RED })],
      [mid(374, 340, '16°', RED, 34), text(30, 631, '각 ㄴㅇㄷ=16°×9−12°=132°', { color: GREEN }), text(30, 684, '(132°−16°)÷2=58°'), mid(284, 345, '58°', BLUE, 38), mid(410, 436, '58°', BLUE, 38)],
      [wedge(o, 120, c, m, GREEN), text(30, 741, '각 ㄷㅇ', { color: GREEN, size: 50 }), text(168, 741, 'ㅁ', { color: GREEN, size: 42, sans: true }), text(212, 741, '=58°+16°=74°', { color: GREEN, size: 50 }), ring('74°')]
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

  /* u2-m2-2: 두 각이 겹친 만큼 */
  (function () {
    var p = [363, 376], a = [199, 377], b = [457, 116], c = [196, 210], d = [488, 376], l = dir(p, b), r = dir(p, c);
    L.add('u2-m2-2', { w: 698, h: 476, more: 240, steps: [
      [dot(p), mid(363, 415, 'P', BLUE, 38), line([a, b, p, a], BLUE, { w: 6, soft: true }), arc(p, 42, 270, l, BLUE), mid(300, 412, '110°', BLUE, 38), text(30, 470, '180°−45°−25°=110°', { size: 42 })],
      [line([c, d, p, c], RED, { w: 6, soft: true }), arc(p, 56, r, 90, RED), mid(430, 412, '135°', RED, 38), text(370, 470, '180°−15°−30°=135°', { size: 42, color: RED })],
      [wedge(p, 92, r, l, GREEN), line([[150, 565], [510, 565]], BLUE, { w: 3 }), line([[150, 553], [150, 577]], BLUE, { w: 3 }), line([[510, 553], [510, 577]], BLUE, { w: 3 }), mid(555, 577, '180°', BLUE, 38), line([[150, 545], [370, 545]], BLUE, { w: 7 }), mid(205, 532, '110°', BLUE, 36), line([[240, 585], [510, 585]], RED, { w: 7 }), mid(450, 620, '135°', RED, 36), box(240, 536, 130, 58, GREEN), mid(305, 625, '㉠', GREEN, 38)],
      [text(30, 688, '㉠=110°+135°−180°=65°', { color: GREEN, size: 48 }), ring('65°')]
    ] });
  })();

  /* u2-m2-3: 두 왼쪽 변이 벌어진 각 */
  (function () {
    var a = [82, 387], v = [366, 387], x = [204, 431], b = [93, 461], c = [582, 569];
    L.add('u2-m2-3', { w: 698, h: 601, more: 85, steps: [
      [arc(a, 62, 90, dir(a, x), BLUE), mid(158, 377, '20°', BLUE, 36), arc(c, 62, dir(c, a), dir(c, v), BLUE), text(590, 590, '20°', { size: 36 }), text(30, 545, '(180°−140°)÷2=20°', { size: 42 })],
      [dot(v, RED), text(374, 377, 'V', { color: RED, size: 38 }), line([a, v, b], RED, { w: 6, soft: true }), arc(v, 92, dir(v, b), 270, RED), mid(253, 411, '□', RED, 32)],
      [line([a, v, x, a], BLUE, { w: 5 })],
      [arc(x, 18, dir(x, a), dir(x, v), GREEN), mid(195, 412, '145°', GREEN, 32), text(30, 598, '180°−35°=145°', { size: 42, color: GREEN })],
      [arc(v, 298, dir(v, b) , 270, RED), head(at(v, 298, dir(v, b)), dir(v, b) - 90, RED), text(30, 655, '□=180°−20°−145°=15°', { color: GREEN, size: 48 }), ring('15°')]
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

  /* u2-m3-1: 선을 따라가며 꺾이는 각의 합 = 두 바퀴 */
  (function () {
    var p = [[189, 174], [460, 361], [288, 315], [430, 184], [288, 425]], c = [600, 225];
    L.add('u2-m3-1', { w: 698, h: 447, more: 180, steps: [
      cat([line(p.concat([p[0]]), BLUE, { w: 6, soft: true })], way(p, BLUE, 0.32), bend(p, 1, 1, 60, 24), [text(500, 425, '180°−각', { color: RED, size: 40 })]),
      cat(bend(p, 2, 1, 40, 20), bend(p, 3, 1, 40, 20), bend(p, 4, 1, 40, 20), bend(p, 0, 1, 40, 20), [spiral(c, 28, 56, 2, 1, RED), head(at(c, 56, 0), 88, RED), mid(c[0], 325, '두 바퀴 720°', RED, 38)]),
      [text(30, 525, '180°×5−(다섯 각의 합)=720°')],
      [text(30, 585, '900°−720°=180°', { color: GREEN, size: 50 }), ring('180°')]
    ] });
  })();

  /* u2-m3-2: 꼭짓점 7개, 두 바퀴 */
  (function () {
    var p = [[246, 135], [537, 263], [180, 401], [180, 177], [405, 158], [377, 385], [143, 351]], c = [610, 135], num = [[222, 128], [552, 248], [192, 440], [155, 188], [400, 146], [398, 412], [128, 388]];
    L.add('u2-m3-2', { w: 698, h: 419, more: 285, steps: [
      cat([line(p.concat([p[0]]), BLUE, { w: 6, soft: true })], way(p, BLUE, 0.6), num.map(function (q, i) { return mid(q[0], q[1], String(i + 1), BLUE, 34); })),
      cat.apply(null, p.map(function (q, i) { return bend(p, i, 1, 34, 18); }).concat([[spiral(c, 24, 48, 2, 1, RED), head(at(c, 48, 0), 88, RED), mid(600, 222, '두 바퀴 720°', RED, 36), text(30, 497, '180°×7−(일곱 각의 합)=720°')]])),
      [text(30, 550, '1260°−720°=540°')],
      [text(30, 603, '93°+95°+78°+89°+69°+72°=496°')],
      [wedge(p[1], 60, dir(p[1], p[2]), dir(p[1], p[0]), GREEN), text(30, 661, '㉠=540°−496°=44°', { color: GREEN, size: 50 }), ring('44°')]
    ] });
  })();

  /* u2-m3-3: 작은 삼각형 4개에서 엇갈린 곳의 각 빼기 */
  (function () {
    var a = [274, 331], b = [318, 381], o = [369, 302], t = [397, 260], r = [418, 287], l1 = [190, 235], l2 = [168, 363], b1 = [272, 451], b2 = [377, 447], t1 = [344, 197], t2 = [459, 164], r1 = [495, 264], r2 = [481, 360];
    function tri(x, y, z) { return line([x, y, z, x], BLUE, { w: 6, soft: true }); }
    L.add('u2-m3-3', { w: 698, h: 469, more: 235, steps: [
      [tri(l1, l2, a), tri(b, b1, b2), tri(t, t1, t2), tri(r, r1, r2), mid(120, 310, '180°', BLUE, 36), mid(225, 430, '180°', BLUE, 36), mid(500, 205, '180°', BLUE, 36), mid(545, 320, '180°', BLUE, 36), text(30, 520, '180°×4=720°')],
      [wedge(a, 28, dir(a, l2), dir(a, l1), RED), mid(228, 330, '가', RED, 32), wedge(b, 26, dir(b, b2), dir(b, b1), RED), mid(320, 432, '나', RED, 32), wedge(t, 26, dir(t, t1), dir(t, t2), RED), mid(397, 224, '다', RED, 32), wedge(r, 26, dir(r, r1), dir(r, r2), RED), mid(462, 312, '라', RED, 32), text(330, 520, '가, 나, 다, 라를 뺀다', { color: RED, size: 40 })],
      [line([a, o, b, a], GREEN, { w: 5 }), wedge(a, 24, dir(a, o), dir(a, b), RED), wedge(b, 24, dir(b, a), dir(b, o), RED), text(30, 573, '가+나=180°−40°=140°', { color: GREEN })],
      [line([o, t, r, o], GREEN, { w: 5 }), wedge(o, 18, dir(o, t), dir(o, r), GREEN), wedge(t, 16, dir(t, r), dir(t, o), RED), wedge(r, 16, dir(r, o), dir(r, t), RED), text(30, 626, '다+라=180°−40°=140°', { color: GREEN })],
      [text(30, 680, '720°−280°=440°', { color: GREEN, size: 50 }), ring('440°')]
    ] });
  })();

  /* u2-m3-4: 가운데 사각형과 왼쪽·오른쪽 점의 한 바퀴 */
  (function () {
    var t = [333, 249], l = [255, 296], b = [333, 343], r = [412, 296], g = [218, 180], n = [218, 411], d = [449, 411], e = [449, 180];
    L.add('u2-m3-4', { w: 698, h: 441, more: 345, steps: [
      [line([t, r, b, l, t], BLUE, { w: 6, soft: true }), arc(t, 18, dir(t, r), dir(t, l), BLUE), arc(b, 18, dir(b, l), dir(b, r), BLUE), mid(333, 290, '㉤', BLUE, 32), mid(333, 320, '㉦', BLUE, 32), mid(289, 306, '□', RED, 32), mid(378, 306, '△', RED, 32), text(30, 490, '□+△+㉤+㉦=360°', { color: RED })],
      [arc(l, 34, dir(l, g), dir(l, t), GREEN), arc(l, 34, dir(l, b), dir(l, n), GREEN), arc(r, 34, dir(r, t), dir(r, e), GREEN), arc(r, 34, dir(r, d), dir(r, b), GREEN), text(40, 250, '㉤−㉠', { size: 38, color: GREEN }), line([[150, 240], [250, 256]], GREEN, { w: 2 }), text(40, 366, '㉦−㉡', { size: 38, color: GREEN }), line([[150, 353], [250, 337]], GREEN, { w: 2 }), text(530, 250, '㉤−㉣', { size: 38, color: GREEN }), line([[522, 240], [417, 256]], GREEN, { w: 2 }), text(530, 366, '㉦−㉢', { size: 38, color: GREEN }), line([[522, 353], [417, 337]], GREEN, { w: 2 })],
      [arc(l, 12, 0, 360, BLUE), arc(r, 12, 0, 360, BLUE), text(30, 543, '㉥+(㉤−㉠)+□+(㉦−㉡)=360°', { size: 42 }), text(30, 593, '㉧+(㉤−㉣)+△+(㉦−㉢)=360°', { size: 42 })],
      [line([[30, 608], [660, 608]], BLUE, { w: 3 }), text(30, 652, '㉤+㉥+㉦+㉧−(㉠+㉡+㉢+㉣)', { size: 42 }), text(90, 702, '+(□+△+㉤+㉦)=720°', { size: 42 }), mid(540, 702, '↑ 360°', RED, 38)],
      [text(30, 760, '720°−360°=360°', { color: GREEN, size: 50 }), ring('360°')]
    ] });
  })();

  /* u2-m3-5: 꼭짓점 8개, 두 바퀴 */
  (function () {
    var p = [[226, 151], [516, 370], [231, 441], [164, 245], [356, 174], [491, 210], [463, 401], [164, 401]], c = [610, 190], num = [[203, 148], [535, 358], [250, 478], [140, 258], [352, 160], [510, 208], [482, 428], [150, 438]];
    L.add('u2-m3-5', { w: 698, h: 459, more: 160, steps: [
      cat([line(p.concat([p[0]]), BLUE, { w: 6, soft: true })], way(p, BLUE, 0.55), num.map(function (q, i) { return mid(q[0], q[1], String(i + 1), BLUE, 34); })),
      cat.apply(null, p.map(function (q, i) { return bend(p, i, 1, 34, 18); }).concat([[spiral(c, 24, 48, 2, 1, RED), head(at(c, 48, 0), 88, RED), mid(600, 280, '두 바퀴 720°', RED, 36)]])),
      [text(30, 535, '180°×8−(색칠된 각)=720°'), text(30, 593, '1440°−720°=720°', { color: GREEN, size: 50 }), ring('720°')]
    ] });
  })();

  /* u2-m3-6: 꼭짓점 13개, 세 바퀴 */
  (function () {
    var p = [[263, 203], [193, 303], [236, 448], [350, 448], [270, 328], [260, 391], [393, 308], [378, 267], [302, 288], [401, 395], [444, 358], [430, 227], [343, 180]], c = [590, 220];
    L.add('u2-m3-6', { w: 698, h: 491, more: 180, steps: [
      cat([line(p.concat([p[0]]), BLUE, { w: 6, soft: true })], way(p, BLUE, 0.6), [text(30, 160, '꼭짓점 13개', { size: 42 })]),
      [line(p.slice(3, 10), RED, { w: 6, soft: true }), spiral(c, 20, 62, 3, -1, RED), head(at(c, 62, 0), 272, RED), mid(c[0], 330, '세 바퀴', RED, 38), mid(c[0], 378, '360°×3=1080°', RED, 38)],
      [text(30, 550, '180°×13−(13개 각의 합)=1080°')],
      [text(30, 610, '2340°−1080°=1260°', { color: GREEN, size: 50 }), ring('1260°')]
    ] });
  })();
})(window.LEVELUP_BOARD);
