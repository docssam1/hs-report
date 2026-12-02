/* LEVEL UP 판서 — 1단원 큰 수 MISSION 17~19쪽(u1-m-p19, u1-m-p20, u1-m-p21) */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, arc = T.arc, line = T.line, dot = T.dot, ring = T.ring, text = T.text, hop = T.hop, box = T.box;
  /* 여러 묶음을 한 단계로 잇기 */
  function S() { return [].concat.apply([], arguments); }
  /* 인쇄된 조건에 긋는 밑줄 */
  function U(y, x0, x1, color) { return line([[x0, y], [x1, y]], color || RED, { w: 6, soft: true }); }
  /* 칸 n개짜리 줄과 그 칸에 쓰기 */
  function cells(x, y, w, h, n, color) {
    var c = color || BLUE, out = [Object.assign(box(x, y, w * n, h, c), { w: 3 })];
    for (var i = 1; i < n; i++) out.push(line([[x + w * i, y], [x + w * i, y + h]], c, { w: 2 }));
    return out;
  }
  function mid(x, y, s, o) { return text(x, y, s, Object.assign({ anchor: 'middle' }, o)); }
  /* 글자를 한 자씩 x0부터 step 간격의 가운데 자리에. 빈칸(_)은 건너뛴다 */
  function put(x0, step, y, s, o) { return s.split('').map(function (ch, i) { return ch === '_' ? null : mid(x0 + step * i, y, ch, o); }).filter(Boolean); }
  /* 쓴 카드 지우기 */
  function slash(x, y, color) { return line([[x - 14, y + 6], [x + 14, y - 34]], color || RED, { w: 3, soft: true }); }
  function tick(x, y) { return line([[x, y - 12], [x, y + 12]], BLUE, { w: 3 }); }

  /* u1-m-p19-19: 리본 길이 — 한 시간씩 뛰어 세는 수직선 */
  L.add('u1-m-p19-19', (function () {
    var y = 490, x0 = 80, u = 88, hops = [];
    for (var i = 1; i < 6; i++) hops.push(hop([x0 + u * i, y - 4], [x0 + u * (i + 1), y - 4], 32, BLUE));
    return { w: 680, h: 322, more: 478, steps: [
      [U(150, 40, 310), text(30, 365, '365792040000 m ÷ 1000 = 365792040 km', { size: 40 }), line([[40, y], [650, y]], BLUE, { w: 3 }), tick(x0, y), line([[x0, y + 14], [x0, y + 66]], BLUE, { dash: true, w: 2 }), text(x0 - 40, y + 98, '어제 365792040', { size: 38 })],
      [U(200, 240, 450), tick(x0 + u, y), text(x0 + u - 20, y + 48, '오늘 1시간 뒤 365794040', { size: 38 }), hop([x0, y - 4], [x0 + u, y - 4], 32, RED), mid(x0 + u / 2, y - 48, '+2000', { color: RED, size: 38 })],
      S(hops, [tick(x0 + u * 6, y), text(x0 + u + 70, y - 48, '5시간  2000×5=10000', { size: 40 })]),
      [text(144, 652, '365794040', { gap: 30 }), text(90, 704, '+'), text(264, 704, '10000', { gap: 30 }), line([[85, 722], [425, 722]]), text(144, 774, '365804040', { gap: 30, color: GREEN, size: 48 }), ring('365804040'), text(450, 774, 'km', { color: GREEN, size: 48 })]
    ] };
  })());

  /* u1-m-p19-20: 숫자 1과 9를 자리별로 세는 표 */
  L.add('u1-m-p19-20', (function () {
    var x = [30, 110, 340, 540, 650], y = [345, 395, 500, 605];
    function tall(i) { return line([[x[i], y[0]], [x[i], y[3]]], BLUE, { w: 2 }); }
    function two(i, a, b, r) { var m = (x[i] + x[i + 1]) / 2; return [mid(m, y[r] + 42, a, { size: 38 }), mid(m, y[r] + 90, b, { size: 42, color: RED })]; }
    return { w: 680, h: 322, more: 363, steps: [
      S([U(100, 94, 258), Object.assign(box(x[0], y[0], x[4] - x[0], y[3] - y[0], BLUE), { w: 3 }), line([[x[0], y[1]], [x[4], y[1]]], BLUE, { w: 2 }), line([[x[0], y[2]], [x[4], y[2]]], BLUE, { w: 2 }), tall(1), mid(70, 465, '1', { size: 50 }), mid(70, 570, '9', { size: 50 }), mid(225, 383, '일의 자리', { size: 38 })], two(1, '1, 11, …, 91', '10개', 1), two(1, '9, 19, …, 89', '9개', 2)),
      S([tall(2), mid(440, 383, '십의 자리', { size: 38 })], two(2, '10 ~ 19', '10개', 1), two(2, '90 ~ 95', '6개', 2)),
      [tall(3), mid(595, 383, '합', { size: 38 }), mid(595, 465, '20번', { color: RED }), mid(595, 570, '15번', { color: RED })],
      [text(110, 660, '20−15= 5번', { color: GREEN, size: 50 }), ring('5번')]
    ] };
  })());

  /* u1-m-p19-21: 해마다 같은 금액 — 해를 따라 뛰어 세기 */
  L.add('u1-m-p19-21', (function () {
    var y = 500, a = 90, b = 250, c = 460, d = 600;
    function yr(x, s, v, col) { return [tick(x, y), mid(x, y + 46, s, { size: 38, color: col }), mid(x, y + 90, v, { size: 34, color: col })]; }
    return { w: 680, h: 368, more: 383, steps: [
      S([U(149, 47, 142), U(198, 265, 392), line([[40, y], [b, y]], BLUE, { w: 3 })], yr(a, '2014', '2억 9000만', BLUE), yr(b, '2018', '3억 7500만', BLUE), [hop([a, y - 4], [b, y - 4], 40, BLUE), mid((a + b) / 2, y - 56, '+8500만', { size: 38 })]),
      [text(30, 400, '1년에  8500만÷4=2125만', { color: RED })],
      S([line([[b, y], [c, y]], BLUE, { dash: true }), hop([b, y - 4], [c, y - 4], 40, BLUE), mid((b + c) / 2, y - 56, '10년 +2억 1250만', { size: 34 })], yr(c, '2028', '5억 8750만', BLUE), [mid(c, y + 134, '6억보다 작다', { size: 34 })]),
      S([line([[c, y], [650, y]], BLUE, { w: 3 }), hop([c, y - 4], [d, y - 4], 40, RED), mid((c + d) / 2 + 20, y - 56, '+2125만', { size: 34, color: RED })], yr(d, '2029', '6억 875만', RED), [mid(d, y + 134, '6억 넘음!', { size: 34, color: RED })]),
      [text(30, 720, '2018+11= 2029년', { color: GREEN, size: 50 }), ring('2029년')]
    ] };
  })());

  /* u1-m-p19-22: 동전 100개 묶음 쌓기 */
  L.add('u1-m-p19-22', (function () {
    var coins = [], i; for (i = 1; i < 9; i++) coins.push(line([[60, 375 + i * 13], [170, 375 + i * 13]], BLUE, { w: 2 }));
    return { w: 708, h: 211, more: 506, steps: [
      [U(143, 18, 252), text(30, 262, '1000억 원 ÷ 10원'), text(30, 322, '100000000000', { gap: 25 }), line([[298, 332], [324, 284]], RED), text(360, 322, '→ 100억 개', { color: RED })],
      S([U(98, 177, 350), U(98, 566, 634), Object.assign(box(60, 375, 110, 117, BLUE), { w: 3 })], coins, [line([[182, 377], [196, 377], [196, 490], [182, 490]], RED, { w: 3 }), text(208, 446, '15cm', { color: RED, size: 40 }), mid(115, 532, '100개', { size: 40 }), text(330, 420, '100억÷100'), text(330, 474, '=1억 (묶음)')]),
      [text(30, 594, '15cm×1억=15억 cm')],
      [text(30, 662, '1500000000', { gap: 27 }), text(315, 662, 'cm', { size: 40 }), line([[160, 612], [160, 682]], RED), mid(230, 700, '÷100000', { size: 36, color: RED }), text(400, 662, '15000 km', { color: GREEN, size: 50 }), ring('15000 km')]
    ] };
  })());

  /* u1-m-p19-23: 한 달 500억씩 8조까지 */
  L.add('u1-m-p19-23', { w: 708, h: 202, more: 490, steps: [
    [U(98, 18, 180), U(98, 278, 516), text(30, 252, '한 달에  1000원×5000만=500억 원')],
    S(cells(40, 285, 110, 62, 3), [mid(95, 329, '500억', { size: 38 }), mid(205, 329, '500억', { size: 38 }), mid(315, 329, '500억', { size: 38 }), mid(450, 326, '· · · · ·', { size: 44 })], cells(550, 285, 110, 62, 1), [mid(605, 329, '500억', { size: 38 }), line([[42, 358], [42, 372], [658, 372], [658, 358]], RED, { w: 3 }), mid(350, 416, '8조 원=80000억 원', { color: RED }), text(30, 474, '80000억÷500억=160(개월)')]),
    [text(134, 534, '13', { gap: 26, size: 46 }), line([[84, 592], [94, 570], [90, 546], [200, 546]], BLUE, { w: 3 }), text(34, 588, '12', { gap: 24, size: 46 }), text(108, 588, '160', { gap: 26, size: 46 }), text(108, 632, '156', { gap: 26, size: 46 }), line([[96, 642], [200, 642]], BLUE, { w: 3 }), text(160, 682, '4', { size: 46, color: RED }), text(225, 534, '→ 13년', { color: RED, size: 40 }), text(225, 682, '→ 4개월', { color: RED, size: 40 }), text(400, 612, '13년 4개월', { color: GREEN, size: 50 }), ring('13년 4개월')]
  ] });

  /* u1-m-p19-24: 매출 합을 큰 돈부터 바꾸기 */
  L.add('u1-m-p19-24', (function () {
    var rows = [['오만 69장', '3450000'], ['만 529장', '5290000'], ['오천 380장', '1900000'], ['천 6473장', '6473000'], ['오백 800개', '400000'], ['백 54860개', '5486000']], s1 = [];
    rows.forEach(function (r, i) { var y = 530 + i * 47; s1.push(text(22, y, r[0], { size: 34 }), text(168 + (7 - r[1].length) * 21, y, r[1], { size: 40, gap: 21 })); });
    function ch(i, a, b, c) { var y = 578 + i * 50; return [text(375, y, a, { size: 38 }), mid(530, y, b, { size: 42, color: RED }), text(690, y, c, { size: 38, anchor: 'end' })]; }
    return { w: 708, h: 487, more: 438, steps: [
      s1,
      [line([[130, 780], [325, 780]], BLUE, { w: 3 }), text(147, 826, '22999000', { size: 40, gap: 21, color: RED }), text(322, 826, '원', { size: 38, color: RED })],
      S([U(250, 122, 279), line([[358, 505], [358, 840]], BLUE, { w: 2 }), text(375, 528, '큰 돈부터', { size: 36 }), text(690, 528, '남은 돈', { size: 36, anchor: 'end' })], ch(0, '100만', '22장', '999000')),
      S(ch(1, '5만', '19장', '49000'), ch(2, '1만', '4장', '9000'), ch(3, '5천', '1장', '4000'), ch(4, '1천', '4장', '0')),
      [text(250, 890, '22+19+4+1+4= 50장', { color: GREEN, size: 50 }), ring('50장')]
    ] };
  })());

  /* 자리 이름이 붙은 칸 */
  function place(x, y, w, names) { return S(names.map(function (n, i) { return mid(x + w * (i + 0.5), y - 12, n, { size: 34 }); }), cells(x, y, w, 64, names.length)); }
  function cards(x, y, w, s) { return S.apply(null, s.split('').map(function (c, i) { return [Object.assign(box(x + w * i, y - 40, w - 12, 52, BLUE), { w: 2 }), mid(x + w * i + (w - 12) / 2, y, c, { size: 42 })]; })); }
  function used(x, y, w, list) { return list.map(function (i) { return slash(x + w * i + (w - 12) / 2, y); }); }

  /* u1-m-p20-25: 카드 일곱 장을 자리에 놓기 */
  L.add('u1-m-p20-25', (function () {
    var X = 32, Y = 530, W = 88, c = X + W / 2, cy = 462, cw = 60;
    return { w: 680, h: 414, more: 327, steps: [
      S([U(152, 72, 313)], cards(130, cy, cw, '6035281'), place(X, Y, W, ['백만', '십만', '만', '천', '백', '십', '일'])),
      S([U(248, 56, 182), U(248, 323, 448)], put(c, W, Y + 49, '685', { size: 50 }), used(130, cy, cw, [0, 3, 5])),
      S([U(297, 58, 290)], put(c, W, Y + 49, '____1', { size: 50, color: RED }), used(130, cy, cw, [6])),
      S([U(346, 61, 577)], put(c, W, Y + 49, '_____03', { size: 50 }), used(130, cy, cw, [1, 2]), [line([[c + W * 5, Y + 72], [c + W * 5, Y + 88], [c + W * 6, Y + 88], [c + W * 6, Y + 72]], RED, { w: 3 }), mid(c + W * 5.5, Y + 128, '3 큰 수', { size: 38, color: RED })]),
      S(put(c, W, Y + 49, '___2', { size: 50, color: RED }), used(130, cy, cw, [4]), [text(60, Y + 178, '구하는 수  6852103', { color: GREEN, size: 50 }), ring('6852103')])
    ] };
  })());

  /* u1-m-p20-26: 4배·합 10 조건으로 가장 큰 수 */
  L.add('u1-m-p20-26', (function () {
    var X = 28, Y = 465, W = 78, c = X + W / 2;
    return { w: 680, h: 312, more: 388, steps: [
      S([U(192, 57, 630), text(30, 362, '천만=만×4'), text(290, 362, '4와 1'), text(430, 362, '8과 2')], place(X, Y, W, ['천만', '백만', '십만', '만', '천', '백', '십', '일'])),
      S([box(415, 322, 110, 54)], put(c, W, Y + 49, '8__2', { size: 50, color: RED })),
      S([U(242, 60, 679)], put(c, W, Y + 49, '_9__1', { size: 50 }), [line([[c + W, Y + 72], [c + W, Y + 88], [c + W * 4, Y + 88], [c + W * 4, Y + 72]], BLUE, { w: 3 }), mid(c + W * 2.5, Y + 128, '9+1=10', { size: 40 })]),
      S([text(410, Y + 128, '남은 수 7 6 5 4 3 0', { size: 36, color: RED })], put(c, W, Y + 49, '__7__654', { size: 50, color: RED })),
      [text(60, Y + 200, '가장 큰 수  89721654', { color: GREEN, size: 50 }), ring('89721654')]
    ] };
  })());

  /* u1-m-p20-27: 두 수를 자리별로 비교 */
  L.add('u1-m-p20-27', (function () {
    var c = 200, W = 86, a = 480, m = 595, b = 710, i, blank = [];
    for (i = 0; i < 5; i++) blank.push(Object.assign(box(c + W * i - 26, m - 46, 52, 60, BLUE), { w: 3 }));
    function to(i, j, up, col) { return up ? line([[c + W * i, m - 50], [c + W * j, a + 12]], col, { w: 3 }) : line([[c + W * i, m + 18], [c + W * j, b - 42]], col, { w: 3 }); }
    return { w: 680, h: 432, more: 388, steps: [
      S([U(252, 86, 184), U(397, 370, 468), text(30, a, '(1)'), text(30, m, '처음 수', { color: RED }), text(30, b, '(2)')], put(c, W, a, '48573', { size: 50 }), blank, put(c, W, b, '73845', { size: 50 })),
      [box(c - 36, a - 46, 72, b - a + 64), box(c + W * 3 - 36, a - 46, 72, b - a + 64), mid(628, a, '4와 7', { size: 40, color: RED })],
      S(put(c, W, m, '7__4', { size: 50, color: RED }), put(c, W, m, '_85_3', { size: 50 })),
      [to(0, 3, true, RED), to(3, 0, true, RED), to(1, 2, false, BLUE), to(2, 4, false, BLUE), to(4, 1, false, BLUE), text(140, 790, '처음 수  78543', { color: GREEN, size: 50 }), ring('78543')]
    ] };
  })());

  /* u1-m-p20-28: 가장 작은 여섯 자리 수 */
  L.add('u1-m-p20-28', (function () {
    var X = 54, Y = 420, W = 100, c = X + W / 2;
    function leg(i, y) { return line([[c + W * i, Y + 72], [c + W * i, y]], BLUE, { w: 3 }); }
    return { w: 708, h: 322, more: 340, steps: [
      S(place(X, Y, W, ['십만', '만', '천', '백', '십', '일']), put(c, W, Y + 49, '1', { size: 50, color: RED })),
      S([U(200, 141, 250)], put(c, W, Y + 49, '_00', { size: 50 })),
      S(put(c, W, Y + 49, '___1', { size: 50, color: RED }), [hop([c, Y - 46], [c + W * 3, Y - 46], 24, RED), text(c + W * 3 + 25, Y - 60, '1+1=2', { color: RED, size: 40 })]),
      S([U(250, 70, 625)], put(c, W, Y + 49, '____11', { size: 50 }), [leg(1, Y + 92), leg(2, Y + 92), leg(4, Y + 92), leg(5, Y + 92), line([[c + W, Y + 92], [c + W * 5, Y + 92]], BLUE, { w: 3 }), mid(c + W * 3, Y + 136, '0+0+1+1=2')]),
      [text(90, Y + 208, '가장 작은 수  100111', { color: GREEN, size: 50 }), ring('100111')]
    ] };
  })());

  /* u1-m-p20-29: 거울처럼 같은 열 자리 수 */
  L.add('u1-m-p20-29', (function () {
    var X = 34, Y = 490, W = 64, c = X + W / 2, cx = X + W * 5;
    return { w: 708, h: 423, more: 452, steps: [
      S([U(152, 80, 400)], put(c, W, Y - 14, '㉮㉯㉰㉱㉲㉲㉱㉰㉯㉮', { size: 38 }), cells(X, Y, W, 64, 10), [line([[cx, Y - 58], [cx, Y + 84]], RED, { dash: true })]),
      S([U(348, 80, 535)], put(c, W, Y + 49, '___0000', { size: 50 })),
      [U(250, 80, 630), text(34, Y + 124, '㉮=㉯×3', { color: RED })],
      [U(394, 80, 448), text(290, Y + 124, '㉮+㉯+㉰=10÷2=5'), text(290, Y + 178, '㉯×4+㉰=5', { color: RED })],
      S([text(34, Y + 236, '㉯=0 → ㉮=0', { size: 40 }), text(290, Y + 236, '맨 앞은 0이 안 됨', { size: 40 }), text(34, Y + 290, '㉯=1 → ㉮=3, ㉰=1', { size: 40, color: RED })], put(c, W, Y + 49, '311____113', { size: 50, color: RED })),
      [text(34, Y + 354, '구하는 수  3110000113', { color: GREEN, size: 50 }), ring('3110000113')]
    ] };
  })());

  /* u1-m-p20-30: 두 자리 숫자 바꾸기 세로셈 */
  L.add('u1-m-p20-30', { w: 708, h: 248, more: 486, steps: [
    [U(98, 210, 345), mid(148, 290, '백만', { size: 34, color: RED }), mid(204, 290, '십만', { size: 34, color: RED }), text(130, 344, '㉠㉡47568', { gap: 54, size: 50 })],
    [text(70, 402, '−', { size: 50 }), text(130, 402, '㉡㉠47568', { gap: 54, size: 50 }), line([[70, 424], [500, 424]]), text(140, 474, '3600000', { gap: 54, size: 50 }), U(195, 300, 566)],
    [text(60, 536, '(㉠−㉡)×90만=360만'), text(440, 536, '㉠−㉡=4', { color: RED })],
    [U(244, 39, 238), text(440, 590, '㉠+㉡=12', { color: RED }), text(60, 590, '㉠=(12+4)÷2=8'), text(60, 644, '㉡=(12−4)÷2=4')],
    [text(60, 710, '처음 수  8447568', { color: GREEN, size: 50 }), ring('8447568')]
  ] });

  /* u1-m-p21-31: 앞자리부터 비교해 큰 수 세기 */
  L.add('u1-m-p21-31', (function () {
    var X = 30, W = 62, c = X + W / 2;
    return { w: 680, h: 230, more: 492, steps: [
      S([U(199, 11, 178)], cells(X, 260, W, 62, 10), put(c, W, 308, '9876534102', { size: 50 }), [box(X, 256, W * 5, 70), mid(X + W * 2.5, 362, '앞 다섯 자리는 그대로', { size: 36, color: RED })]),
      [mid(X + W * 7.5, 362, '34102보다 크게', { size: 36 }), mid(X + W * 7.5, 408, '0 1 2 3 4', { size: 42 })],
      S(cells(X, 440, W, 62, 5), [mid(c, 488, '4', { size: 50, color: RED })], [4, 3, 2, 1].map(function (n, i) { return mid(c + W * (i + 1), 484, n + '가지', { size: 32 }); }), [text(365, 488, '4×3×2×1=24(개)')]),
      S(cells(X, 540, W, 62, 5), put(c, W, 588, '34', { size: 50, color: RED }), [text(365, 570, '34120  34201', { size: 42 }), text(365, 620, '34210', { size: 42 }), text(480, 620, '→ 3개', { size: 44, color: RED })]),
      [text(150, 690, '24+3= 27개', { color: GREEN, size: 50 }), ring('27개')]
    ] };
  })());

  /* u1-m-p21-32: 셋째로 큰 수와 셋째로 작은 수 */
  L.add('u1-m-p21-32', (function () {
    var g = 23, xl = 75, xr = 410;
    function row(x, y, n, s, k) { return [text(x - 45, y, n, { size: 36 }), text(x, y, s.slice(0, 10 - k), { gap: g }), text(x + g * (10 - k), y, s.slice(10 - k), { gap: g, color: RED })].filter(function (t) { return t.s; }); }
    return { w: 680, h: 230, more: 452, steps: [
      S([U(100, 11, 470), text(xl, 282, '큰 수', { size: 40 })], row(xl, 338, '①', '5544332211', 0)),
      S(row(xl, 392, '②', '5544332210', 1), row(xl, 446, '③', '5544332201', 2)),
      S([line([[340, 255], [340, 462]], BLUE, { w: 2 }), text(xr, 282, '작은 수', { size: 40 })], row(xr, 338, '①', '1001223344', 0)),
      S(row(xr, 392, '②', '1001223345', 1), row(xr, 446, '③', '1001223354', 2)),
      [text(165, 530, '5544332201', { gap: 34, size: 46 }), text(110, 582, '−', { size: 46 }), text(165, 582, '1001223354', { gap: 34, size: 46 }), line([[105, 600], [510, 600]]), text(165, 654, '4543108847', { gap: 34, color: GREEN, size: 50 }), ring('4543108847')]
    ] };
  })());

  /* u1-m-p21-33: 정해진 자리를 먼저 채우기 */
  L.add('u1-m-p21-33', (function () {
    var X = 138, W = 44, c = X + W / 2, a = 395, b = 475;
    return { w: 680, h: 257, more: 363, steps: [
      S([U(143, 13, 242), U(143, 267, 634), mid(c + W, a - 12, '백억', { size: 34, color: RED }), mid(c + W * 4, a - 12, '천만', { size: 34, color: RED }), text(14, a + 44, '큰 수', { size: 36 }), text(14, b + 44, '작은 수', { size: 36 })], cells(X, a, W, 60, 12), cells(X, b, W, 60, 12), put(c, W, a + 46, '_1__7', { size: 46, color: RED }), put(c, W, b + 46, '_1__7', { size: 46, color: RED })),
      [text(30, 318, '남은 카드', { size: 40 }), text(190, 318, '0014455799', { gap: 38 })],
      put(c, W, a + 46, '9_97_5544100', { size: 46 }),
      put(c, W, b + 46, '1_00_4455799', { size: 46 }),
      [text(106, b + 46, '−', { size: 44 }), line([[104, 552], [668, 552]]), text(c - 8, 600, '809701088301', { gap: W, color: GREEN, size: 48 }), ring('809701088301')]
    ] };
  })());

  /* u1-m-p21-34: 일의 자리에서 만나는 가장 작은 카드와 가장 큰 카드 */
  L.add('u1-m-p21-34', (function () {
    var X = 130, W = 64, c = X + W / 2, a = 490, b = 560;
    return { w: 708, h: 395, more: 480, steps: [
      [U(94, 185, 535), text(30, 440, '카드  4 5 6 8 과 □', { size: 42 }), text(370, 440, '□는 1, 2, 3, 7, 9', { size: 40, color: RED })],
      S([U(227, 259, 348), text(26, a + 44, '큰 수', { size: 36 }), text(26, b + 44, '+', { size: 44 }), text(52, b + 44, '작은 수', { size: 32 })], cells(X, a, W, 56, 5), cells(X, b, W, 56, 5), [line([[60, 630], [470, 630]]), text(c - W - 8, 680, '111110', { gap: W, size: 46 }), box(X + W * 4 - 2, a - 8, W + 4, 206), text(475, 545, '일의 자리', { size: 38, color: RED }), text(475, 595, '작+큰=10', { size: 42, color: RED })]),
      [text(60, 740, '□<4 →  □+8=10'), text(400, 740, '□=2', { color: RED }), text(60, 792, '□>4 →  4+8=12'), text(400, 792, '10보다 커서 ×', { size: 40 })],
      S(put(c, W, a + 46, '86542', { size: 46 }), put(c, W, b + 46, '24568', { size: 46 }), [mid(367.5, 367, '2', { size: 36, color: GREEN }), text(60, 850, '빈 카드의 수   2 ', { color: GREEN, size: 50 }), ring(' 2 ')])
    ] };
  })());

  /* u1-m-p21-35: ㉠을 하나씩 넣어 보는 표 */
  L.add('u1-m-p21-35', (function () {
    var x = [30, 110, 270, 430, 600, 678], y = 455, h = 52, s0, i;
    function row(i, a, b, s, ok) { var t = y + h * i + 39, col = ok ? RED : BLUE; return [mid(190, t, a, { size: 40 }), mid(350, t, b, { size: 40 }), mid(515, t, s, { size: 40, color: col }), ].concat(ok ? [arc([639, y + h * i + 26], 14, 0, 180, RED), arc([639, y + h * i + 26], 14, 180, 360, RED)] : mid(639, t, '×', { size: 44 })); }
    s0 = [U(94, 17, 252), Object.assign(box(x[0], y, x[5] - x[0], h * 6, BLUE), { w: 3 })];
    for (i = 1; i < 6; i++) s0.push(line([[x[0], y + h * i], [x[5], y + h * i]], BLUE, { w: 2 }));
    for (i = 1; i < 5; i++) s0.push(line([[x[i], y], [x[i], y + h * 6]], BLUE, { w: 2 }));
    s0.push(mid(70, y + 38, '㉠', { size: 38 }), mid(190, y + 38, '가장 큰 수', { size: 34 }), mid(350, y + 38, '가장 작은 수', { size: 34 }), mid(515, y + 38, '합', { size: 36 }));
    '13689'.split('').forEach(function (d, k) { s0.push(mid(70, y + h * (k + 1) + 40, d, { size: 44, color: RED })); });
    return { w: 708, h: 441, more: 418, steps: [
      s0,
      S([U(242, 136, 485)], row(1, '754210', '102457', '856667', false)),
      row(2, '754320', '203457', '957777', true),
      row(3, '765420', '204567', '969987', true),
      S(row(4, '875420', '204578', '1079998', false), row(5, '975420', '204579', '1179999', false)),
      [text(200, 828, '㉠=  3 ', { color: GREEN, size: 50 }), ring(' 3 '), text(370, 828, ' 6 ', { color: GREEN, size: 50 }), ring(' 6 ')]
    ] };
  })());

  /* u1-m-p21-36: 곱이 24인 세 자리를 먼저 */
  L.add('u1-m-p21-36', (function () {
    var X = 24, W = 44, c = X + W / 2, Y = 330;
    return { w: 708, h: 276, more: 355, steps: [
      S([U(148, 444, 655), U(197, 18, 479)], [mid(c + 6, Y - 14, '백조', { size: 34, color: RED }), mid(c + W * 4, Y - 14, '백억', { size: 34, color: RED }), mid(c + W * 8, Y - 14, '백만', { size: 34, color: RED })], cells(X, Y, W, 60, 15), [0, 4, 8].map(function (i) { return box(X + W * i, Y, W, 60); })),
      [U(197, 502, 632), text(30, 445, '곱이 24', {}), text(170, 445, '2×3×4', { color: RED }), text(330, 445, '1이 있으면 ×', { size: 38 }), text(520, 445, '5가 있으면 ×', { size: 38 })],
      put(c, W, Y + 47, '4___3___2', { size: 48, color: RED }),
      S([text(30, 505, '남은 카드', { size: 40 }), text(190, 505, '555443322111', { gap: 36 })], put(c, W, Y + 47, '_555_443_322111', { size: 48 })),
      [text(30, 590, '가장 큰 수  455,534,432,322,111', { color: GREEN, size: 50 }), ring('455,534,432,322,111')]
    ] };
  })());
})(window.LEVELUP_BOARD);
