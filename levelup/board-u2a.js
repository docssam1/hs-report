/* LEVEL UP 판서 — 4-1 2단원 각도: 개념 이해 1~6 (u2-c3-03·u2-c5-01은 board.js에 있음) */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, at = T.at, dir = T.dir, line = T.line, arc = T.arc, wedge = T.wedge, dot = T.dot, ring = T.ring, text = T.text, hop = T.hop;
  /* p를 한가운데로 하는 글(그림 위의 각도·이름) */
  function mid(p, s, color, size, o) { size = size || 34; return text(p[0], p[1] + size * 0.3, s, Object.assign({ color: color || BLUE, size: size, anchor: 'middle' }, o)); }
  /* 꼭짓점 v에서 p를 보는 쪽부터 시계 방향으로 q를 보는 쪽까지 */
  function ang(v, r, p, q, color, o) { return arc(v, r, dir(v, p), dir(v, q), color, o); }
  function fan(v, r, p, q, color) { return wedge(v, r, dir(v, p), dir(v, q), color); }
  /* 직각 표시 */
  function sq(v, p, q, color, s) { s = s || 18; var a = at(v, s, dir(v, p)), b = at(v, s, dir(v, q)); return line([a, [a[0] + b[0] - v[0], a[1] + b[1] - v[1]], b], color || RED, { w: 3 }); }
  function trace(pts, color, w) { return line(pts.concat([pts[0]]), color || BLUE, { w: w || 7, soft: true }); }
  function bar(x, y, n, w, h, color) { var p = [[x, y]], i; for (i = 0; i < n; i++) p.push([x + w * (i + 1), y], [x + w * (i + 1), y + h], [x + w * (i + 1), y]); p.push([x + w * n, y], [x + w * n, y + h], [x, y + h], [x, y]); return line(p, color || BLUE, { w: 3 }); }
  /* 손으로 그린 시계판(눈금 n개) */
  function face(c, r, n) { var p = [], i, s = 360 / (n || 12); for (i = 0; i <= 360; i += 6) { p.push(at(c, r, i)); if (i % s === 0) p.push(at(c, r - 10, i), at(c, r, i)); } return line(p, BLUE, { w: 3 }); }
  function hand(c, r, deg, color, w) { return line([c, at(c, r, deg)], color || BLUE, { w: w || 5 }); }

  /* 개념 1-1: 180°보다 작은 각의 개수 */
  (function () {
    var p = [259.5, 263], q = [303, 339], a = [216, 385], b = [237, 327], c = [352, 314.5];
    L.add('u2-c1-01', { w: 698, h: 515, more: 265, steps: [
      [dot(a), dot(b), dot(c), dot(p, RED), dot(q, GREEN), text(30, 560, '만나는 점 5곳')],
      [mid([178, 366], '4', BLUE, 36), mid([264, 309], '4', BLUE, 36), mid([402, 315], '4', BLUE, 36), dot([44, 600]), text(65, 613, '반직선 4개  6−2=4'), text(430, 613, '4×3=12')],
      [mid([212, 266], '12', RED, 36), dot([44, 653], RED), text(65, 666, '반직선 6개  15−3=12', { color: RED })],
      [mid([296, 384], '8', GREEN, 36), dot([44, 706], GREEN), text(65, 719, '반직선 5개  10−2=8', { color: GREEN })],
      [text(430, 752, '12+12+8=32개', { color: GREEN, size: 44 }), ring('32개')]
    ] });
  })();

  /* 개념 1-2: 평각을 여섯으로 나눈 각 */
  (function () {
    var o = [302, 412.6], X = [190, 290, 390, 490, 590];
    function col(i, n, deg, cnt, color) { return [mid([X[i], 515], n, color, 42), mid([X[i], 567], deg, color, 42), mid([X[i], 619], cnt, color, 42)]; }
    L.add('u2-c1-02', { w: 698, h: 478, more: 297, steps: [
      [wedge(o, 100, 270, 300, RED), mid([178, 379], '30°', RED), text(470, 220, '180°÷6=30°', { color: RED, size: 40 }), text(30, 528, '칸'), text(30, 580, '각도'), text(30, 632, '개수'), line([[30, 543], [640, 543]], BLUE, { w: 3 }), line([[125, 485], [125, 650]], BLUE, { w: 3 })],
      col(0, '1', '30°', '6', BLUE).concat([arc(o, 125, 300, 360, BLUE)], col(1, '2', '60°', '5', BLUE), [line([[170, 650], [310, 650]], BLUE, { w: 3 }), mid([240, 678], '예각 6+5', BLUE, 40)]),
      [sq(o, [304, 231], [484, 414], GREEN, 45)].concat(col(2, '3', '90°', '4', GREEN), [mid([390, 678], '직각', GREEN, 40)]),
      col(3, '4', '120°', '3', RED).concat(col(4, '5', '150°', '2', RED), [line([[470, 650], [610, 650]], RED, { w: 3 }), mid([540, 678], '둔각 3+2', RED, 40)]),
      [text(120, 747, '예각 11개', { color: GREEN, size: 48 }), ring('11개'), text(430, 747, '둔각 5개', { color: GREEN, size: 48 }), ring('5개')]
    ] });
  })();

  /* 개념 1-3: 직선 6개의 맞꼭지각 */
  (function () {
    var a = [230, 165], a2 = [441, 482], d = [508, 207], d2 = [119, 435], o = [326.5, 313.5];
    L.add('u2-c1-03', { w: 698, h: 551, more: 170, steps: [
      [line([a, a2], BLUE, { w: 8, soft: true }), line([d, d2], BLUE, { w: 8, soft: true }), fan(o, 80, a, d, RED), fan(o, 80, a2, d2, RED), fan(o, 60, d, a2, BLUE), fan(o, 60, d2, a, BLUE), text(30, 580, '직선 2개 → 맞꼭지각 2쌍', { color: RED })],
      [mid([215, 152], '1'), mid([325, 157], '2'), mid([410, 172], '3'), mid([526, 198], '4'), mid([531, 326], '5'), mid([483, 398], '6'), text(30, 634, '직선 2개 고르기  6×5÷2=15(가지)')],
      [text(30, 692, '15×2=30쌍', { color: GREEN, size: 50 }), ring('30쌍')]
    ] });
  })();

  /* 개념 1-4: 가·나가 ㉠·㉡의 몇 배 */
  (function () {
    var v = [383, 525], u = [383, 236], p = [473, 252], q = [527, 276], x = 78, w = 34, Y = [172, 220, 268, 316];
    L.add('u2-c1-04', { w: 698, h: 551, more: 240, steps: [
      [wedge(v, 180, 0, dir(v, p), RED), fan(v, 180, p, q, BLUE), mid([50, Y[2] + 17], '㉡', BLUE, 38), bar(x, Y[2], 1, w, w), mid([50, Y[1] + 17], '㉠', RED, 38), bar(x, Y[1], 1, w, w), text(x + w + 8, Y[1] + 29, '+9°', { color: RED, size: 38 })],
      [mid([50, Y[0] + 17], '가', BLUE, 38), bar(x, Y[0], 4, w, w), text(x + 4 * w + 8, Y[0] + 29, '+36°', { color: RED, size: 38 }), mid([50, Y[3] + 17], '나', BLUE, 38), bar(x, Y[3], 3, w, w)],
      [arc(v, 60, 270, 90, GREEN), text(30, 602, '9칸+45°=180°')],
      [text(330, 602, '9칸=135°'), text(30, 655, '1칸=135°÷9=15°'), mid([489, 296], '15°', BLUE, 32)],
      [text(30, 712, '㉠=15°+9°=24°', { color: GREEN, size: 50 }), ring('24°'), mid([416, 300], '24°', RED, 32)],
      [mid([262, 490], '96°', BLUE, 36), mid([510, 490], '45°', BLUE, 36), text(30, 765, '96°+24°+15°+45°=180°', { size: 40 })]
    ] });
  })();

  /* 개념 1-5: 직선 4개가 한 점에서 */
  (function () {
    var o = [255.7, 362.2], a = [115, 179], a2 = [400, 547], b = [316, 142], b2 = [194, 586], c = [434, 215], c2 = [77, 512], h = [490, 362];
    L.add('u2-c1-05', { w: 551, h: 625, more: 178, steps: [
      [fan(o, 100, c, h, BLUE), mid([415, 305], '40°', BLUE, 36), text(30, 662, '180°−140°=40°', { size: 42 })],
      [fan(o, 100, c2, b2, RED), fan(o, 100, b, c, RED), mid([304, 286], '35°', RED, 32), text(300, 662, '40°+35°=75°', { size: 42 })],
      [line([a, o], BLUE, { w: 8, soft: true }), ang(o, 134, a, h, BLUE), text(30, 713, '127°', { size: 42 })],
      [fan(o, 134, a, b, GREEN), mid([222, 200], '52°', GREEN, 36), text(102, 713, '−75°=52°', { size: 42 })],
      [fan(o, 112, a2, b2, GREEN), text(30, 770, '가=52°', { color: GREEN, size: 50 }), ring('52°')]
    ] });
  })();

  /* 개념 2-1: 17각형 */
  (function () {
    var P = [[293, 119], [420, 205], [293, 205], [293, 376], [365, 422], [365, 375], [333, 375], [333, 312], [429, 312], [515, 374], [453, 374], [453, 508], [365, 567], [362, 517], [234, 515], [108, 430], [108, 248]];
    var N = [[293, 98], [442, 206], [272, 222], [272, 384], [362, 446], [388, 366], [314, 386], [314, 300], [434, 292], [534, 374], [476, 394], [474, 514], [390, 576], [340, 540], [228, 540], [86, 436], [88, 240]];
    L.add('u2-c2-01', { w: 698, h: 588, more: 130, steps: [
      P.map(function (p) { return dot(p, RED); }).concat(N.map(function (p, i) { return mid(p, String(i + 1), BLUE, 32); })),
      [trace(P, BLUE, 6), text(500, 120, '17각형', { size: 46 })],
      [line([[500, 160], [560, 150], [575, 205], [495, 210], [500, 160], [575, 205]], BLUE, { w: 3 }), text(595, 195, '4−2'), line([[535, 235], [575, 265], [560, 310], [508, 310], [495, 265], [535, 235], [508, 310]], BLUE, { w: 3 }), line([[535, 235], [560, 310]], BLUE, { w: 3 }), text(595, 290, '5−2'), text(30, 635, '삼각형  17−2=15(개)', { color: RED })],
      [text(30, 692, '180°×15=2700°', { color: GREEN, size: 50 }), ring('2700°')]
    ] });
  })();

  /* 개념 2-2: 돌려놓은 삼각형 */
  (function () {
    var g = [68, 352.5], d = [631, 314], n = [358, 446.7], G = [52, 446.5], D = [577, 236], p = [189, 392];
    L.add('u2-c2-02', { w: 698, h: 496, more: 160, steps: [
      [trace([g, n, d], BLUE, 6), text(30, 545, '180°−136°=44°')],
      [ang(g, 70, d, n, RED), ang(d, 70, n, g, RED), mid([178, 366], '22°', RED, 32), mid([514, 345], '22°', RED, 32), text(370, 545, '44°÷2=22°', { color: RED })],
      [ang(G, 70, D, n, RED), mid([167, 428], '22°', RED, 32)],
      [trace([p, n, G], GREEN, 7), fan(n, 105, G, g, GREEN), text(205, 482, '돌린 각 □', { color: GREEN, size: 34 }), text(30, 600, '22°+□=40°')],
      [mid([278, 433], '18°', GREEN, 32), text(290, 600, '□=40°−22°=18°', { color: GREEN, size: 50 }), ring('18°')]
    ] });
  })();

  /* 개념 2-3: 직사각형 4개 */
  (function () {
    var a = [217, 236], b = [217.5, 350], c = [352.5, 450], d = [558.5, 238.5];
    L.add('u2-c2-03', { w: 698, h: 634, more: 135, steps: [
      [sq(a, [217, 162], d), sq(a, [142, 237], b), mid([250, 264], '88°', BLUE, 36), text(30, 578, '360°−90°−90°−92°=88°', { size: 42 })],
      [sq(c, b, [305, 508]), sq(c, d, [408, 502]), mid([354, 412], '96°', BLUE, 36), text(30, 630, '360°−90°−90°−84°=96°', { size: 42 })],
      [trace([a, b, c, d], BLUE, 8), fan(b, 40, a, c, BLUE), mid([375, 310], '네 각의 합 360°', BLUE, 34)],
      [ang(d, 45, c, a, RED), mid([470, 264], '46°', RED, 36), text(30, 682, '360°−88°−96°−130°=46°', { color: RED, size: 42 })],
      [sq(d, [559, 163], a), sq(d, c, [612, 290]), mid([650, 266], '134°', GREEN, 36), text(30, 739, '㉠=360°−90°−90°−46°=134°', { color: GREEN, size: 46 }), ring('134°')]
    ] });
  })();

  /* 개념 2-4: ㉠과 ㉡의 차 */
  (function () {
    var a = [48, 377.4], t = [516, 110.4], r = [442, 379.6], u = [146, 199.3], e = [635.4, 380.7], v = [177, 378], m = [165.4, 310.4], n = [459.6, 315.6];
    L.add('u2-c2-04', { w: 698, h: 414, more: 240, steps: [
      [ang(r, 24, a, t, BLUE), mid([402, 363], '105°', BLUE, 32), ang(r, 34, t, e, RED), mid([479, 352], '75°', RED, 32), text(30, 465, '180°−30°−45°=105°', { size: 42 }), text(400, 465, '180°−105°=75°', { color: RED, size: 42 })],
      [ang(v, 24, u, e, BLUE), mid([226, 362], '100°', BLUE, 32), ang(v, 30, a, u, RED), mid([130, 402], '80°', RED, 32), line([[151, 396], [160, 366]], RED, { w: 3 }), text(30, 518, '180°−60°−20°=100°', { size: 42 }), text(400, 518, '180°−100°=80°', { color: RED, size: 42 })],
      [trace([n, r, e], RED), text(400, 573, '㉡=20°+75°=95°')],
      [trace([m, a, v], RED), text(30, 573, '㉠=30°+80°=110°')],
      [text(30, 630, '110°−95°=15°', { color: GREEN, size: 50 }), ring('15°')]
    ] });
  })();

  /* 개념 2-5: 육각형의 바깥쪽 각 */
  (function () {
    var V = [[382.7, 172], [238, 238.8], [172.3, 362.2], [224, 484.5], [452, 486.5], [509.5, 335.4]], E = [[350, 128], [174, 265], [138, 428], [248, 542], [533, 488], [538, 261]];
    L.add('u2-c2-05', { w: 698, h: 588, more: 195, steps: [
      V.map(function (v, i) { return ang(v, 30, V[(i + 5) % 6], V[(i + 1) % 6], BLUE); }).concat([text(30, 592, '안쪽 각+바깥쪽 각=180°')]),
      V.map(function (v) { return dot(v, RED); }).concat([text(30, 645, '180°×6=1080°', { color: RED })]),
      [line([V[0], V[2]], BLUE, { dash: true }), line([V[0], V[3]], BLUE, { dash: true }), line([V[0], V[4]], BLUE, { dash: true }), text(30, 698, '안쪽 각  180°×4=720°')],
      V.map(function (v, i) { return fan(v, 46, i === 0 ? V[1] : V[(i + 1) % 6], E[i], GREEN); }).concat([text(30, 755, '1080°−720°=360°', { color: GREEN, size: 50 }), ring('360°')])
    ] });
  })();

  /* 개념 3-1: 표시된 여섯 각(그림에는 각이 6개 표시되어 있어 합은 360°이다) */
  (function () {
    var t = [245.5, 250.5], l = [62, 375], r = [400.7, 311.5], s = [395.4, 546.5], a = [94.8, 542.4], b = [244.4, 550], p = [156.2, 423.5], q = [284.2, 489.3];
    L.add('u2-c3-01', { w: 700, h: 650, more: 110, steps: [
      [mid([246, 226], '㉠', BLUE, 38), mid([36, 372], '㉡', BLUE, 38), mid([66, 556], '㉢', BLUE, 38), mid([246, 580], '㉣', BLUE, 38), mid([424, 556], '㉤', BLUE, 38), mid([430, 310], '㉥', BLUE, 38)],
      [trace([t, p, s], RED), ang(p, 28, q, a, RED), dot(p, RED), mid([176, 477], '㉠+㉤', RED, 32), text(480, 380, '● =㉠+㉤', { color: RED, size: 40 })],
      [trace([l, q, r], GREEN), ang(q, 28, b, p, GREEN), dot(q, GREEN), mid([220, 512], '㉡+㉥', GREEN, 32), text(480, 433, '● =㉡+㉥', { color: GREEN, size: 40 })],
      [trace([p, a, b, q], BLUE, 9), text(30, 660, '사각형  ㉢+㉣+(㉠+㉤)+(㉡+㉥)')],
      [text(30, 722, '여섯 각의 합=360°', { color: GREEN, size: 50 }), ring('360°')]
    ] });
  })();

  /* 개념 3-2: 점 ㄷ에서 만나는 세 삼각형 */
  (function () {
    var c = [331, 365.4], g = [140, 176.4], n = [64, 365], s = [458, 266], b = [504.7, 365.3], r = [187, 478.5], m = [445, 478.8];
    L.add('u2-c3-02', { w: 700, h: 545, more: 170, steps: [
      [trace([g, n, c]), trace([s, b, c]), trace([r, m, c]), mid([150, 300], '180°', BLUE, 38), mid([446, 326], '180°', BLUE, 32), mid([322, 456], '180°', BLUE, 34), text(30, 582, '180°×3=540°')],
      [fan(c, 70, n, g, RED), fan(c, 70, s, b, BLUE), fan(c, 70, m, r, GREEN)],
      [fan(c, 70, b, m, RED), line([s, r], RED, { w: 5 }), text(30, 635, '가운데 세 각을 모으면 180°', { color: RED })],
      [text(30, 692, '540°−180°=360°', { color: GREEN, size: 50 }), ring('360°')]
    ] });
  })();

  /* 개념 3-4: ㄱ에서 ㅋ까지 열한 각 */
  (function () {
    var P = { g: [230.5, 255.4], n: [115.5, 334.5], d: [113, 431.4], r: [345, 543.3], m: [541.5, 424.2], b: [433.5, 190.6], s: [331, 299], o: [228.6, 361.4], j: [356.8, 410], c: [388, 404.8], k: [459.3, 343.8], x: [343.5, 352.6], y: [400, 348.3] };
    L.add('u2-c3-04', { w: 720, h: 600, more: 325, steps: [
      [dot(P.x, RED), mid([318, 336], 'ㅍ', RED, 32), dot(P.y, RED), mid([424, 328], 'ㅎ', RED, 32)],
      [trace([P.o, P.x, P.j], BLUE), ang(P.x, 14, P.j, P.o, BLUE), mid([323, 375], '①', BLUE, 32), trace([P.k, P.y, P.c], GREEN), ang(P.y, 14, P.k, P.c, GREEN), mid([415, 364], '②', GREEN, 32), text(30, 625, 'ㅇ+ㅈ=180°−①'), text(370, 625, 'ㅊ+ㅋ=180°−②', { color: GREEN })],
      [ang(P.x, 14, P.s, P.y, BLUE), mid([355, 322], '①', BLUE, 32), ang(P.y, 14, P.x, P.b, GREEN), mid([388, 322], '②', GREEN, 32), text(30, 678, '①+②=360°−(ㅇ+ㅈ+ㅊ+ㅋ)')],
      [trace([P.g, P.n, P.d, P.r, P.m, P.b, P.y, P.x, P.s], RED, 7), text(30, 731, '구각형  180°×7=1260°', { color: RED })],
      [ang(P.x, 22, P.y, P.s, RED), ang(P.y, 22, P.b, P.x, RED), text(30, 784, '(일곱 각)+720°−(①+②)=1260°')],
      [text(30, 837, '(일곱 각)+360°+(네 각)=1260°'), text(30, 896, '1260°−360°=900°', { color: GREEN, size: 50 }), ring('900°')]
    ] });
  })();

  /* 개념 3-5: 별 모양 팔각형 */
  (function () {
    var P = [[375.6, 185], [322.4, 342], [200.7, 409.2], [349.9, 432.4], [450.5, 527.7], [428, 434.8], [575.3, 367.7], [435.5, 338]];
    function nb(i) { return [P[(i + 1) % 8], P[(i + 7) % 8]]; }
    L.add('u2-c3-05', { w: 720, h: 575, more: 200, steps: [
      [1, 3, 5, 7].map(function (i) { return fan(P[i], 30, nb(i)[0], nb(i)[1], RED); }).concat([0, 2, 4, 6].map(function (i) { return fan(P[i], 38, nb(i)[1], nb(i)[0], BLUE); }), [text(170, 150, '가+나+다+라', { color: RED, size: 42 }), text(352, 150, '−ㄱ−ㄴ−ㄷ−ㄹ=?', { size: 42 })]),
      [trace(P), text(30, 582, '팔각형  180°×6=1080°')],
      [1, 3, 5, 7].map(function (i) { return ang(P[i], 18, nb(i)[1], nb(i)[0], GREEN); }).concat([mid([388, 362], '360°−가', GREEN, 32), text(425, 582, '안쪽 각 360°−가', { color: GREEN, size: 40 })]),
      [text(30, 635, '(ㄱ+ㄴ+ㄷ+ㄹ)+1440°−(가+나+다+라)=1080°', { size: 42 })],
      [text(30, 688, '(가+나+다+라)−(ㄱ+ㄴ+ㄷ+ㄹ)', { size: 42 }), text(60, 746, '=1440°−1080°=360°', { color: GREEN, size: 50 }), ring('360°')]
    ] });
  })();

  /* 개념 4-1: 겹친 삼각자 */
  (function () {
    var a = [55.6, 244.6], b = [55.6, 282], f = [55.6, 396], c = [248, 396], d = [204, 396], e = [656.3, 282.8], k = [478, 387], g = [513, 246.3], h = [467, 393], z = [655.5, 393.5];
    L.add('u2-c4-01', { w: 698, h: 426, more: 140, steps: [
      [ang(b, 30, c, f, RED), mid([82, 331], '60°', RED, 32), mid([170, 269], '120°', GREEN, 36), text(30, 478, '㉠=180°−60°=120°', { color: GREEN, size: 42 }), ring('120°')],
      [ang(d, 30, f, a, RED), mid([143, 377], '45°', RED, 32), mid([300, 364], '135°', GREEN, 36), text(30, 538, '㉡=180°−45°=135°', { color: GREEN, size: 42 }), ring('135°')],
      [ang(k, 40, g, e, RED), mid([521, 332], '45°', RED, 32), mid([434, 336], '135°', GREEN, 36), text(385, 478, '㉠=180°−45°=135°', { color: GREEN, size: 42 }), ring('135°')],
      [ang(e, 48, h, g, RED), mid([586, 285], '45°', RED, 32), ang(e, 48, z, h, BLUE), mid([630, 377], '60°', BLUE, 32), mid([655, 252], '105°', GREEN, 36), text(385, 538, '㉡=45°+60°=105°', { color: GREEN, size: 42 }), ring('105°')]
    ] });
  })();

  /* 개념 4-2: 접은 정사각형 */
  (function () {
    var p = [130.4, 129], x = [63.7, 178.3], k = [132.2, 271.7], r = [510.2, 316.7], b = [287, 482.6], dn = [132.6, 418];
    L.add('u2-c4-02', { w: 698, h: 524, more: 190, steps: [
      [trace([p, x, b, r]), sq(x, p, b), sq(b, x, r), fan(r, 45, b, p, BLUE), mid([300, 330], '네 각의 합 360°', BLUE, 36)],
      [ang(p, 26, r, x, RED), text(30, 572, '360°−90°−90°−63°=117°', { color: RED, size: 42 })],
      [fan(p, 46, r, dn, BLUE), text(430, 572, '180°−117°=63°', { size: 42 })],
      [fan(p, 46, dn, x, GREEN), mid([103, 192], '54°', GREEN, 32), text(30, 625, '117°−63°=54°', { size: 42 })],
      [trace([p, x, k], GREEN), fan(k, 40, x, p, RED), mid([52, 258], '36°', RED, 34), line([[76, 254], [119, 243]], RED, { w: 3 }), text(300, 625, '180°−90°−54°=36°', { color: RED, size: 42 })],
      [mid([242, 266], '144°', GREEN, 38), text(30, 684, '㉠=180°−36°=144°', { color: GREEN, size: 50 }), ring('144°')]
    ] });
  })();

  /* 개념 4-3: 같은 표시는 같은 각 */
  (function () {
    var a = [360, 218.7], b = [518, 274.3], c = [560.6, 503.3], d = [171, 507], x = [258.6, 252], y = [310.2, 295];
    L.add('u2-c4-03', { w: 698, h: 551, more: 245, steps: [
      [text(575, 220, '●=□', { color: RED, size: 40 }), text(575, 270, '○=△', { size: 40 }), ang(a, 24, b, d, RED), mid([400, 266], '180°−□×2', RED, 32), ang(c, 78, d, b, BLUE), mid([506, 402], '△×2', BLUE, 32)],
      [trace([a, b, c, d]), text(30, 602, '360°−56°−120°=184°', { size: 42 }), text(30, 655, '(180°−□×2)+△×2=184°', { size: 42 }), text(450, 655, '△−□=2°', { color: RED })],
      [trace([y, c, d], GREEN), ang(y, 26, c, d, GREEN), mid([328, 382], '124°−△', GREEN, 32)],
      [trace([a, x, y], RED), text(30, 708, '㉠=180°−□−(124°−△)', { size: 42 }), text(390, 708, '=56°+(△−□)', { size: 42 })],
      [mid([120, 243], '58°', GREEN, 38), text(30, 766, '㉠=56°+2°=58°', { color: GREEN, size: 50 }), ring('58°')]
    ] });
  })();

  /* 개념 4-4: 두 번 접은 띠 */
  (function () {
    var a = [317, 147.6], b = [349, 211], c = [284.7, 306.8], d = [196.7, 325.5], e = [234.5, 381.7], f = [347, 357], i = [119, 442];
    L.add('u2-c4-04', { w: 698, h: 496, more: 75, steps: [
      [ang(a, 26, b, d, RED), mid([318, 124], '62°', RED, 34), text(385, 320, '180°−118°=62°', { color: RED, size: 40 })],
      [trace([a, b, c, d]), ang(d, 34, a, c, RED), mid([248, 292], '44°', RED, 32), text(385, 370, '118°+136°+62°=316°', { size: 40 }), text(385, 420, '360°−316°=44°', { color: RED, size: 40 })],
      [line([a, d, i], GREEN, { w: 7, soft: true }), ang(d, 22, c, i, GREEN), text(385, 470, '180°−44°=136°', { color: GREEN, size: 40 })],
      [fan(d, 36, c, e, BLUE), fan(d, 36, e, i, BLUE), mid([194, 382], '68°', BLUE, 32), text(30, 540, '136°÷2=68°')],
      [fan(e, 40, d, f, RED), text(330, 540, '가=180°−68°=112°', { color: GREEN, size: 48 }), ring('112°')]
    ] });
  })();

  /* 개념 4-5: 두 귀를 접은 직사각형 */
  (function () {
    var g = [143.5, 173.2], o = [358, 291.5], m = [283, 419], s = [376.3, 171.5], b = [499, 313.5], n = [143, 420], r = [499, 169];
    L.add('u2-c4-05', { w: 698, h: 482, more: 185, steps: [
      [ang(g, 70, m, n, RED), mid([170, 302], '30°', RED, 32), ang(g, 78, o, m, RED), mid([222, 252], '30°', RED, 32), ang(g, 70, s, o, BLUE), mid([272, 205], '30°', BLUE, 32), text(30, 530, '90°−60°=30°')],
      [ang(s, 34, r, b, RED), mid([442, 197], '50°', RED, 32), ang(s, 28, o, g, BLUE), mid([338, 196], '80°', BLUE, 32), text(330, 530, '180°−50°−50°=80°')],
      [ang(o, 26, g, s, RED), mid([318, 240], '70°', RED, 32), text(30, 583, '180°−30°−80°=70°', { color: RED })],
      [sq(o, m, g, GREEN, 22), sq(o, s, b, GREEN, 22), text(400, 583, '점 ㅇ 둘레 360°', { size: 40 })],
      [mid([440, 345], '110°', GREEN, 38), text(30, 640, '㉠=360°−90°−90°−70°=110°', { color: GREEN, size: 48 }), ring('110°')]
    ] });
  })();

  /* 개념 5-2: 5시 15분, 10시 54분 */
  (function () {
    var a = [612, 137], b = [612, 320];
    L.add('u2-c5-02', { w: 698, h: 276, more: 130, steps: [
      [face(a, 74), hand(a, 42, 157.5, RED, 6), hand(a, 58, 90), text(30, 170, '시침 5×30°+15×0.5°=157.5°', { color: RED, size: 40 }), text(30, 216, '분침 15×6°=90°', { size: 40 })],
      [wedge(a, 50, 90, 157.5, GREEN), text(285, 216, '157.5°−90°=67.5°', { color: GREEN, size: 40 })],
      [face(b, 74), hand(b, 42, 327, RED, 6), hand(b, 62, 324), text(30, 312, '시침 10×30°+54×0.5°=327°', { color: RED, size: 40 }), text(30, 362, '분침 54×6°=324°', { size: 40 })],
      [text(300, 362, '327°−324°=3°', { color: GREEN, size: 40 })],
      [ring('67.5°'), ring('3°')]
    ] });
  })();

  /* 개념 5-3: 9시 55분부터 10시 25분까지 */
  (function () {
    var y = 430, c = [585, 590];
    L.add('u2-c5-03', { w: 698, h: 340, more: 370, steps: [
      [line([[60, y], [640, y]]), dot([90, y]), dot([175, y]), dot([600, y]), mid([100, y + 32], '9시 55분', BLUE, 34), mid([205, y + 32], '10시', BLUE, 34), mid([590, y + 32], '10시 25분', BLUE, 34), hop([90, y], [175, y], 28, RED), mid([132, y - 48], '5분', RED, 36), hop([175, y], [600, y], 36, RED), mid([388, y - 58], '25분', RED, 36), text(30, 535, '5+25=30(분)', { color: RED })],
      [face(c, 88), wedge(c, 66, 330, 150, BLUE), hand(c, 66, 330), hand(c, 66, 150), text(30, 590, '긴바늘  30×6°=180°')],
      [wedge(c, 46, 297.5, 312.5, RED), hand(c, 46, 297.5, RED), hand(c, 46, 312.5, RED), text(30, 643, '짧은바늘  30×0.5°=15°', { color: RED })],
      [text(30, 688 + 12, '180°−15°=165°', { color: GREEN, size: 50 }), ring('165°')]
    ] });
  })();

  /* 개념 5-4: 예각인 시각과 둔각인 시각 */
  (function () {
    function X(t) { return 90 + t * 9; }
    var y = 640, cy = 525, a = [X(0), cy], b = [X(180 / 11), cy], c = [X(360 / 11), cy], d = [X(540 / 11), cy];
    function clk(p, t) { return [face(p, 55), hand(p, 30, 90 + t * 0.5, RED, 6), hand(p, 44, t * 6)]; }
    L.add('u2-c5-04', { w: 698, h: 459, more: 425, steps: [
      [text(30, 445, '1분에 6°−0.5°=5.5°씩')].concat(clk(a, 0), [sq(a, [a[0], 0], [698, cy], GREEN, 14), line([[60, y], [660, y]]), dot(a.slice(0, 1).concat(y)), mid([a[0], y - 24], '90°', RED, 36), mid([a[0], y + 32], '3시', BLUE, 34)]),
      clk(b, 180 / 11).concat([dot([b[0], y]), mid([b[0], y - 24], '0°', RED, 36), mid([b[0], y + 32], '16.36분', BLUE, 34), text(30, 735, '90°÷5.5°=약 16.36', { size: 40 })]),
      clk(c, 360 / 11).concat([sq(c, at(c, 9, 90 + 180 / 11), at(c, 9, 2160 / 11), GREEN, 14), dot([c[0], y]), mid([c[0], y - 24], '90°', RED, 36), mid([c[0], y + 32], '32.73분', BLUE, 34), text(350, 735, '180°÷5.5°=약 32.73', { size: 40 })]),
      [line([[X(0), y], [c[0], y]], RED, { w: 10, soft: true }), mid([(b[0] + c[0]) / 2, y - 24], '예각', RED, 36), text(30, 788, '32분  5.5×32−90=86°', { color: RED, size: 40 })],
      clk(d, 540 / 11).concat([line([[c[0], y], [X(60), y]], GREEN, { w: 10, soft: true }), mid([(c[0] + d[0]) / 2, y - 24], '둔각', GREEN, 36), mid([d[0], y - 24], '180°', RED, 36), mid([X(60), y + 32], '4시', BLUE, 34), text(350, 788, '33분  5.5×33−90=91.5°', { color: GREEN, size: 40 })]),
      [text(80, 850, '㉮=32', { color: GREEN, size: 50 }), ring('32'), text(380, 850, '㉯=33', { color: GREEN, size: 50 }), ring('33')]
    ] });
  })();

  /* 개념 5-5: 긴바늘이 1680° 움직인 뒤 */
  (function () {
    var y = 305, c = [580, 470];
    L.add('u2-c5-05', { w: 698, h: 156, more: 420, steps: [
      [line([[58, 87], [130, 87]], RED, { w: 6, soft: true }), text(30, 205, '1680°÷6°=280분'), text(345, 205, '=4시간 40분', { color: RED })],
      [line([[50, y], [650, y]]), dot([100, y]), dot([460, y]), dot([580, y]), mid([100, y + 32], '9시 40분', BLUE, 34), mid([430, y + 32], '1시 40분', BLUE, 34), mid([590, y + 32], '2시 20분', RED, 34), hop([100, y], [460, y], 30, RED), mid([280, y - 50], '4시간', RED, 36), hop([460, y], [580, y], 26, RED), mid([522, y - 46], '40분', RED, 36)],
      [face(c, 92), hand(c, 48, 70, RED, 6), hand(c, 72, 120), text(30, 420, '시침  2×30°+20×0.5°=70°', { color: RED, size: 42 }), text(30, 473, '분침  20×6°=120°', { size: 42 })],
      [wedge(c, 60, 70, 120, GREEN), text(30, 535, '120°−70°=50°', { color: GREEN, size: 50 }), ring('50°')]
    ] });
  })();

  /* 개념 6-1: 7시와 8시 사이에 겹치는 시각 */
  (function () {
    var c = [560, 300], y = 470;
    L.add('u2-c6-01', { w: 698, h: 165, more: 435, steps: [
      [face(c, 105), hand(c, 55, 210, RED, 6), hand(c, 82, 0), arc(c, 40, 0, 210, GREEN), mid([c[0] + 66, c[1] + 6], '210°', GREEN, 36), text(30, 225, '7시  시침 7×30°=210°', { color: RED, size: 42 })],
      [text(30, 285, '1분에 6°−0.5°=5.5°=11/2°씩')],
      [text(30, 345, '210°×2÷11=420÷11=38.…(분)')],
      [line([[60, y], [640, y]]), dot([130, y]), dot([560, y]), mid([130, y + 34], '38분', BLUE, 38), mid([560, y + 34], '39분', BLUE, 38), mid([130, y - 28], '209°', BLUE, 36), mid([560, y - 28], '214.5°', BLUE, 36), dot([208, y], RED), mid([250, y - 28], '겹침 210°', RED, 36, { anchor: 'start' }), text(30, 570, '□=38', { color: GREEN, size: 50 }), ring('38')]
    ] });
  })();

  /* 개념 6-2: 숫자가 지워진 시계 */
  (function () {
    var c = [318.5, 413];
    L.add('u2-c6-02', { w: 698, h: 597, more: 160, steps: [
      [wedge(c, 118, 50, 60, RED), text(492, 262, '정각 10° 전', { color: RED, size: 38 })],
      [line([c, at(c, 116, 30)], BLUE, { dash: true }), arc(c, 62, 30, 50, BLUE), mid([383, 333], '20°', BLUE, 32), text(30, 615, '30°−10°=20°', { size: 42 }), text(290, 615, '20°÷0.5°=40(분)', { color: RED, size: 42 })],
      [arc(c, 46, 60, 120, GREEN), mid([408, 386], '60°', GREEN, 32), text(30, 668, '분침  40×6°=240°', { size: 42 })],
      [arc(c, 168, 240, 120, BLUE), mid([150, 300], '240°', BLUE, 38), mid(at(c, 196, 240), '12', RED, 42), mid(at(c, 190, 60), '6', RED, 42), text(340, 668, '(240°−60°)÷30°=6', { color: RED, size: 42 })],
      [text(30, 727, '5시 40분', { color: GREEN, size: 50 }), ring('5시 40분'), text(290, 727, '5×30°+40×0.5°=170°', { size: 40 })]
    ] });
  })();

  /* 개념 6-3: 하루에 겹치는 횟수 */
  (function () {
    var c = [575, 270], y = 465, k, D = [];
    for (k = 1; k <= 11; k++) D.push(dot(at(c, 105, k * 360 / 11).map(Math.round), RED));
    L.add('u2-c6-03', { w: 698, h: 156, more: 465, steps: [
      [text(30, 205, '1분에 5.5°씩 따라잡는다', { size: 42 }), text(30, 260, '360°÷5.5°=720÷11(분)')],
      [face(c, 105)].concat(D, [mid(c, '11번', RED, 42), text(30, 325, '12시간=720분 → 11번', { color: RED })]),
      [line([[60, y], [640, y]]), dot([90, y]), dot([350, y]), dot([610, y]), mid([90, y + 34], '자정', BLUE, 36), mid([350, y + 34], '낮 12시', BLUE, 36), mid([610, y + 34], '자정', BLUE, 36), hop([90, y], [350, y], 34, RED), mid([220, y - 58], '11번', RED, 38), hop([350, y], [610, y], 34, RED), mid([480, y - 58], '11번', RED, 38), text(30, 580, '11×2=22번', { color: GREEN, size: 50 })],
      [T.box(565, y - 14, 90, 70, RED), text(400, 580, '마지막 겹침: 자정', { color: RED, size: 38 }), ring('22번')]
    ] });
  })();

  /* 개념 6-4: 눈금이 5개인 시계 */
  (function () {
    var c = [388.5, 544], m = [514, 613], h = [310, 592], up = [388.5, 400];
    L.add('u2-c6-04', { w: 698, h: 735, more: 240, steps: [
      [arc(c, 128, 0, 72, BLUE), line([c, at(c, 140, 0)], BLUE, { dash: true }), line([c, at(c, 140, 72)], BLUE, { dash: true }), mid([458, 474], '72°', BLUE, 38), mid([424, 350], '5', BLUE, 42), text(30, 782, '360°÷5=72°', { size: 42 })],
      [ang(c, 60, up, m, GREEN), text(330, 782, '긴바늘 22×6°=132°', { color: GREEN, size: 42 })],
      [line([c, [300, 680]], RED, { dash: true }), text(30, 835, '3시 3×72°=216°', { color: RED, size: 42 })],
      [ang(c, 42, up, h, RED), text(330, 835, '1분 1.2°  1.2°×22=26.4°', { color: RED, size: 40 }), text(30, 888, '짧은바늘 216°+26.4°=242.4°', { color: RED, size: 42 })],
      [fan(c, 110, m, h, GREEN), mid([395, 628], '110.4°', GREEN, 38), text(30, 946, '242.4°−132°=110.4°', { color: GREEN, size: 50 }), ring('110.4°')]
    ] });
  })();

  /* 개념 6-5: 한 시간이 72분, 10시간 시계 */
  (function () {
    var c = [378.5, 393];
    L.add('u2-c6-05', { w: 698, h: 570, more: 290, steps: [
      [line([[403, 82], [465, 82]], RED, { w: 6, soft: true }), text(30, 615, '분침 1분에 360°÷72=5°', { size: 42 })],
      [line([[543, 126], [645, 126]], RED, { w: 6, soft: true }), text(30, 668, '시침 1시간에 36°', { color: RED, size: 42 }), text(290, 668, '1분에 36°÷72=0.5°', { color: RED, size: 42 })],
      [arc(c, 70, 0, 216, GREEN), mid([412, 385], '216°', GREEN, 34), text(30, 721, '6×36°=216°', { size: 42 })],
      [text(250, 721, '5°−0.5°=4.5°=9/2°', { size: 42 }), text(30, 776, '9/2×□=216°  →  □=216×2/9=48', { size: 42 })],
      [line([c, at(c, 118, 240)], RED, { dash: true }), text(30, 840, '6시 48분', { color: GREEN, size: 50 }), ring('6시 48분')]
    ] });
  })();
})(window.LEVELUP_BOARD);
