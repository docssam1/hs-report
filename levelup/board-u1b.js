/* LEVEL UP 판서 — 1단원 큰 수 뒤쪽: 개념 이해 6(u1-c6-p14), MISSION 01~18(u1-m-p16·p17·p18) */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, line = T.line, dot = T.dot, ring = T.ring, text = T.text, hop = T.hop, box = T.box;
  /* 인쇄된 글 아래 밑줄 */
  function under(x1, x2, y, color) { return line([[x1, y], [x2, y]], color || RED, { w: 7, soft: true }); }
  function bar(x, y1, y2, color) { return line([[x, y1], [x, y2]], color || RED, { w: 3 }); }
  function rule(x1, x2, y, color) { return line([[x1, y], [x2, y]], color || BLUE, { w: 3 }); }
  /* 오른쪽으로 가는 화살표 */
  function arrow(x1, x2, y, color) { return line([[x1, y], [x2, y], [x2 - 12, y - 9], [x2, y], [x2 - 12, y + 9]], color || BLUE, { w: 3 }); }
  function mid(x, y, s, o) { return text(x, y, s, Object.assign({ anchor: 'middle' }, o)); }
  function cross(x, y, w, h) { return [line([[x, y], [x + w, y + h]], RED), line([[x + w, y], [x, y + h]], RED)]; }
  /* p0에서 n번, 한 번에 dx씩 뛰는 선 */
  function hops(x, y, dx, n, h, color) { var r = []; for (var i = 0; i < n; i++) r.push(hop([x + dx * i, y], [x + dx * (i + 1), y], h, color)); return r; }
  function flat() { return Array.prototype.concat.apply([], arguments); }

  /* 개념 이해 6 · 01: 찢어진 조각 이어 붙이기 */
  (function () {
    /* 조각을 왼쪽부터 놓은 띠: from번째부터 그린다 */
    function strip(y, list, color, from) {
      var x = 100, r = [];
      list.forEach(function (s, i) { var w = s.length * 32; if (i >= (from || 0)) r.push(box(x, y - 37, w, 48, color), mid(x + w / 2, y, s, { color: color, size: 42 })); x += w + 6; });
      return r;
    }
    L.add('u1-c6-p14-01', { w: 698, h: 322, more: 252, steps: [
      [mid(166, 326, '2', { size: 38 }), mid(257, 326, '2', { size: 38 }), mid(357, 326, '2', { size: 38 }), mid(443, 326, '1', { size: 38 }), mid(525, 326, '2', { size: 38 }), text(575, 326, '9자리', { size: 40 }), mid(357, 214, '맨 앞 ✕', { color: RED, size: 38 })],
      flat([text(30, 402, '①', { size: 42 })], strip(402, ['87', '6'], BLUE), [text(480, 350 + 12, '6>3>2>0', { color: RED, size: 38 })]),
      flat(strip(402, ['87', '6', '31', '24', '09'], BLUE, 2), [text(450, 412, '876312409')]),
      flat([text(30, 472, '②', { size: 42 })], strip(472, ['87', '6', '31', '09', '24'], BLUE), [text(450, 478, '876310924')]),
      flat([text(30, 542, '③', { size: 42, color: GREEN })], strip(542, ['87', '6', '24', '31', '09'], GREEN), [text(450, 544, '876243109', { color: GREEN, size: 48 }), ring('876243109')])
    ] });
  })();

  /* 개념 이해 6 · 02: 50억에 두 번째로 가까운 수 */
  L.add('u1-c6-p14-02', { w: 698, h: 156, more: 424, steps: [
    [rule(30, 668, 290), bar(349, 276, 304), mid(349, 345, '50억', { color: RED }), mid(130, 398, '맨 앞이 4', { size: 38 }), mid(568, 398, '맨 앞이 5', { size: 38 })],
    [dot([568, 290]), mid(568, 345, '5,012,346,789', { size: 42 })],
    [dot([130, 290]), mid(130, 345, '4,987,653,210', { size: 42 })],
    [hop([349, 290], [568, 290], 28), mid(458, 246, '12,346,789', { size: 42 }), hop([349, 290], [130, 290], 28), mid(240, 246, '12,346,790', { size: 42 }), text(170, 458, '12,346,789 < 12,346,790', { color: RED, size: 42 })],
    [text(60, 496 + 14, '①  5,012,346,789', { size: 42 }), text(60, 553, '②  4,987,653,210', { color: GREEN, size: 48 }), ring('4,987,653,210')]
  ] });

  /* 개념 이해 6 · 03: 세 번째로 큰 수와 세 번째로 작은 수의 차 */
  L.add('u1-c6-p14-03', { w: 698, h: 217, more: 448, steps: [
    [box(318, 146, 56, 56), text(490, 112, '0은 맨 앞 ✕', { color: RED, size: 38 })],
    [text(80, 270, '큰 수', { size: 42 }), text(30, 324, '①'), text(80, 324, '9865320', { gap: 34 }), text(30, 377, '②'), text(80, 377, '9865302', { gap: 34 }), text(30, 430, '③'), text(80, 430, '9865230', { gap: 34 })],
    [text(430, 270, '작은 수', { size: 42 }), text(380, 324, '①'), text(430, 324, '2035689', { gap: 34 }), text(380, 377, '②'), text(430, 377, '2035698', { gap: 34 }), text(380, 430, '③'), text(430, 430, '2035869', { gap: 34 })],
    [box(70, 393, 250, 48), box(420, 393, 250, 48), text(200, 505, '9865230', { gap: 42 }), text(140, 558, '−'), text(200, 558, '2035869', { gap: 42 }), rule(130, 500, 578)],
    [text(200, 632, '7829361', { gap: 42, color: GREEN, size: 50 }), ring('7829361')]
  ] });

  /* 개념 이해 6 · 04: 2천만보다 크고 5천만보다 작은 수의 개수 */
  (function () {
    function tree(x, root, a, b, c) {
      var r = [text(x, 530, root, { color: RED, size: 44 })], rows = [[a, b, c], [b, a, c], [c, a, b]];
      rows.forEach(function (k, i) {
        var y = 447 + i * 83;
        r.push(line([[x + 46, 515], [x + 88, y - 13]], BLUE, { w: 3 }), text(x + 96, y, k[0], { size: 38 }));
        r.push(line([[x + 138, y - 15], [x + 166, y - 31]], BLUE, { w: 3 }), text(x + 174, y - 18, k[1] + ' ' + k[2], { size: 36 }));
        r.push(line([[x + 138, y - 9], [x + 166, y + 7]], BLUE, { w: 3 }), text(x + 174, y + 20, k[2] + ' ' + k[1], { size: 36 }));
      });
      return r;
    }
    var slots = [0, 1, 2, 3].map(function (i) { return box(30 + i * 100, 208, 88, 46, BLUE); });
    L.add('u1-c6-p14-04', { w: 708, h: 202, more: 550, steps: [
      flat(slots, [0, 1, 2, 3].map(function (i) { return mid(74 + i * 100, 245, '2', { size: 38 }); }), [text(440, 246, '8자리')]),
      [under(553, 652, 121), under(167, 236, 165), rule(30, 678, 335), bar(100, 321, 349), mid(100, 385, '2천만', { color: RED, size: 38 }), bar(355, 321, 349), mid(355, 385, '5천만', { color: RED, size: 38 }), dot([142, 335], GREEN), mid(145, 318, '25…', { color: GREEN, size: 38 }), dot([219, 335], GREEN), mid(222, 318, '34…', { color: GREEN, size: 38 })],
      flat([dot([500, 335]), mid(492, 318, '67…', { size: 38 }), dot([534, 335]), mid(560, 318, '71…', { size: 38 })], cross(184, 10, 72, 50), cross(289, 10, 72, 50)),
      flat(tree(30, '25', '34', '67', '71'), [text(90, 678, '3×2×1=6가지', { size: 40 })], tree(385, '34', '25', '67', '71'), [text(445, 678, '3×2×1=6가지', { size: 40 })]),
      [text(230, 728, '6+6=12개', { color: GREEN, size: 48 }), ring('12개')]
    ] });
  })();

  /* 개념 이해 6 · 05: 뒤집힌 카드 */
  L.add('u1-c6-p14-05', { w: 708, h: 322, more: 402, steps: [
    [mid(365, 345, '□', { color: RED }), text(475, 290, '3번까지', { size: 40 }), text(475, 345, '0은 맨 앞 ✕', { size: 38 })],
    [under(525, 655, 173), text(30, 402, '차가 크다'), arrow(185, 240, 388), text(260, 402, '□ = 6, 7, 8, 9', { color: RED })],
    [text(30, 462, '□=8', { color: RED }), text(170, 462, '88855500', { gap: 40 }), text(500, 462, '가장 큰 수', { size: 38 }), text(130, 515, '−'), text(170, 515, '50005588', { gap: 40 }), text(500, 515, '가장 작은 수', { size: 38 })],
    [rule(120, 490, 533), text(170, 580, '38849912', { gap: 40, color: RED }), text(500, 580, '끝 2가 빠짐', { size: 36 }), text(30, 636, '□=7  27749923 ✕', { size: 38 }), text(370, 636, '□=9  49949901 ✕', { size: 38 })],
    [text(30, 695, '□=8이므로  가장 큰 수', { color: GREEN, size: 42 }), text(390, 695, '88855500', { color: GREEN, size: 50 }), ring('88855500')]
  ] });

  /* 개념 이해 6 · 06: 180° 돌린 수에 더한 잘못 */
  L.add('u1-c6-p14-06', { w: 708, h: 358, more: 440, steps: [
    [text(30, 408, '①'), text(80, 408, '10256', { gap: 34 }), text(30, 464, '②', { color: RED }), text(80, 464, '10258', { gap: 34, color: RED }), box(70, 427, 184, 48)],
    [arrow(275, 420, 450), mid(345, 436, '180° 돌리기', { size: 36 }), text(450, 464, '85201', { gap: 34 })],
    [text(80, 530, '잘못한 계산', { size: 40 }), text(110, 585, '85201', { gap: 36 }), text(60, 638, '+'), text(252, 638, '□', { color: RED }), rule(50, 300, 656), text(110, 703, '90000', { gap: 36 }), text(30, 764, '□=90000−85201=4799', { color: RED })],
    [text(440, 530, '바른 계산', { size: 40 }), text(470, 585, '10258', { gap: 36 }), text(420, 638, '+'), text(506, 638, '4799', { gap: 36 }), rule(410, 660, 656), text(470, 706, '15057', { gap: 36, color: GREEN, size: 50 }), ring('15057')]
  ] });

  /* MISSION 01: 네 자리씩 끊어 읽기 */
  L.add('u1-m-p16-01', { w: 680, h: 368, more: 222, steps: [
    [text(612, 249, '1조', { color: RED, size: 38 }), text(552, 286, '1억', { color: RED, size: 38 }), text(482, 322, '1만', { color: RED, size: 38 })],
    [bar(62, 216, 256), bar(129, 216, 256), bar(195, 216, 256), text(45, 432, '819', { gap: 32 }), text(185, 432, '3046', { gap: 32 }), text(345, 432, '4103', { gap: 32 }), text(505, 432, '0627', { gap: 32 }), bar(162, 392, 448), bar(322, 392, 448), bar(482, 392, 448)],
    [text(45, 494, '819조', { size: 44 }), text(185, 494, '3046억', { size: 44 }), text(345, 494, '4103만', { size: 44 }), text(505, 494, '627', { size: 44 })],
    [text(30, 560, '㉠ 819', { color: GREEN, size: 46 }), ring('819'), text(180, 560, '㉡ 3046', { color: GREEN, size: 46 }), ring('3046'), text(340, 560, '㉢ 4103', { color: GREEN, size: 46 }), ring('4103'), text(505, 560, '㉣ 627', { color: GREEN, size: 46 }), ring('627')]
  ] });

  /* MISSION 02: 자리를 맞춰 더하고 1000배 */
  (function () {
    var x = 172, g = 33;
    L.add('u1-m-p16-02', { w: 680, h: 211, more: 432, steps: [
      [text(20, 265, '10억이 457', { size: 34 }), text(x, 265, '457000000000', { gap: g }), text(20, 317, '100만이 7803', { size: 34 }), text(x + 2 * g, 317, '7803000000', { gap: g }), text(20, 369, '천이 9472', { size: 34 }), text(x + 5 * g, 369, '9472000', { gap: g })],
      [rule(20, 570, 387), text(x, 434, '464812472000', { gap: g })],
      [text(20, 502, '1000배', { size: 40 }), text(x, 502, '464812472000', { gap: g }), text(x + 12 * g, 502, '000', { gap: g, color: RED })],
      [under(250, 400, 152), under(508, 650, 152), bar(x + 3 * g - 7, 465, 515, BLUE), bar(x + 7 * g - 7, 465, 515, BLUE), bar(x + 11 * g - 7, 465, 515, BLUE), text(x + 2 * g - 2, 552, '조', { size: 36 }), text(x + 6 * g - 2, 552, '억', { size: 36 }), text(x + 10 * g - 2, 552, '만', { size: 36 }), box(x + g - 6, 466, 30, 46), box(x + 4 * g - 5, 466, 30, 46), mid(x + g + 8, 552, '10조', { size: 32, color: RED }), mid(x + 4 * g + 6, 552, '100억', { size: 32, color: RED })],
      [text(x, 614, '6+1=7', { color: GREEN, size: 50 }), ring('7')]
    ] });
  })();

  /* MISSION 03: 숫자가 나타내는 값 */
  L.add('u1-m-p16-03', { w: 680, h: 349, more: 262, steps: [
    [bar(211, 208, 262), bar(315, 208, 262), bar(419, 208, 262), text(545, 248, '16자리', { size: 40 }), mid(198, 290, '조', { size: 36 }), mid(302, 290, '억', { size: 36 }), mid(406, 290, '만', { size: 36 })],
    [mid(147, 206, '백조', { color: RED, size: 38 }), text(30, 402, '㉠ 900조'), text(180, 402, '900000000000000', { gap: 32 })],
    [mid(355, 206, '백만', { color: RED, size: 38 }), text(30, 457, '㉡ 300만'), text(180 + 8 * 32, 457, '3000000', { gap: 32 })],
    [text(30, 520, '(9÷3)×(100조÷100만)=3×1억', { color: RED }), text(30, 582, '3억 배 =', { color: GREEN, size: 48 }), text(190, 582, '300,000,000배', { color: GREEN, size: 48 }), ring('300,000,000배')]
  ] });

  /* MISSION 04: 100배 한 수와 1/1000배 한 수를 자리 맞춰 쓰기 */
  (function () {
    var x = 186, g = 34;
    L.add('u1-m-p16-04', { w: 708, h: 368, more: 322, steps: [
      [text(30, 422, '100배', { size: 40 }), text(x, 422, '9708553606000', { gap: g }), bar(x + g - 7, 384, 434, BLUE), bar(x + 5 * g - 7, 384, 434, BLUE), bar(x + 9 * g - 7, 384, 434, BLUE)],
      [under(447, 602, 102), text(x - 2, 472, '조', { size: 36 }), text(x + 4 * g - 2, 472, '억', { size: 36 }), text(x + 8 * g - 2, 472, '만', { size: 36 }), box(x - g - 7, 385, 30, 48), text(x - g, 422, '0', { color: RED }), mid(x - g + 4, 472, '십조', { color: RED, size: 36 })],
      [under(320, 475, 174), text(30, 540, '÷1000', { size: 40 }), text(x + 5 * g, 540, '97085536', { gap: g }), text(x + 13 * g - 8, 540, '.06'), box(x + 5 * g - 6, 503, 30, 48), mid(x + 5 * g + 9, 592, '천만', { color: RED, size: 36 })],
      [text(x - g, 656, '0+9=9', { color: GREEN, size: 50 }), ring('9')]
    ] });
  })();

  /* MISSION 05: 쓴 수에서 9의 개수 세기 */
  (function () {
    function row(y, s) {
      var r = [text(440, y, s, { gap: 26, size: 42 })];
      s.split('').forEach(function (c, i) { if (c === '9') r.push(line([[440 + i * 26, y + 9], [458 + i * 26, y + 9]], RED)); });
      return r.concat([text(645, y, '4번', { color: RED, size: 38 })]);
    }
    L.add('u1-m-p16-05', { w: 708, h: 414, more: 62, steps: [
      row(242, '9999'), row(292, '99989'), row(342, '999889'), row(391, '9998889'),
      [text(300, 448, '4+4+4+4=16번', { color: GREEN, size: 50 }), ring('16번')]
    ] });
  })();

  /* MISSION 06: 빛이 1000초 동안 간 거리 */
  (function () {
    var x = 160, g = 35;
    L.add('u1-m-p16-06', { w: 708, h: 276, more: 308, steps: [
      [text(30, 326, '1초'), text(x, 326, '299790000', { gap: g }), text(30, 379, '1000초'), text(x, 379, '299790000', { gap: g }), text(x + 9 * g, 379, '000', { gap: g, color: RED }), text(x + 12 * g + 4, 379, 'm')],
      [text(x, 436, '299790000000', { gap: g }), text(x + 12 * g, 436, '00', { gap: g, color: RED }), text(x + 14 * g + 2, 436, 'cm')],
      [bar(x + 2 * g - 7, 398, 448, BLUE), bar(x + 6 * g - 7, 398, 448, BLUE), bar(x + 10 * g - 7, 398, 448, BLUE), text(x + g - 2, 488, '조', { size: 36 }), text(x + 5 * g - 2, 488, '억', { size: 36 }), text(x + 9 * g - 2, 488, '만', { size: 36 })],
      [under(73, 182, 207), under(284, 428, 207), box(x + g - 6, 400, 30, 46), box(x + 4 * g - 6, 400, 30, 46), mid(x + 4 * g + 5, 488, '십억', { color: RED, size: 36 })],
      [text(x, 550, '9−9=0', { color: GREEN, size: 50 }), ring('0')]
    ] });
  })();

  /* MISSION 07: 739165840 > 73916□910 */
  L.add('u1-m-p17-07', { w: 680, h: 276, more: 316, steps: [
    [mid(151, 206, '9자리', { size: 38 }), mid(385, 206, '9자리', { size: 38 })],
    [under(67, 160, 252), under(292, 385, 252), text(60, 326, '739165840', { gap: 40 }), text(60, 381, '73916□910', { gap: 40 }), box(60 + 5 * 40 - 8, 288, 40, 106)],
    flat([text(470, 326, '5 > □', { color: RED }), text(60, 452, '0123456789', { gap: 56 })], [0, 1, 2, 3, 4].map(function (i) { return text(58 + i * 56, 500, '○', { color: GREEN, size: 36 }); })),
    flat([text(470, 381, '840 < 910'), line([[60 + 6 * 40 - 2, 391], [60 + 9 * 40 - 14, 391]], BLUE)], [5, 6, 7, 8, 9].map(function (i) { return text(58 + i * 56, 500, '✕', { color: RED, size: 36 }); })),
    [text(60, 562, '□ =', { color: GREEN, size: 50 }), text(150, 562, '0, 1, 2, 3, 4', { color: GREEN, size: 50 }), ring('0, 1, 2, 3, 4')]
  ] });

  /* MISSION 08: □가 있는 수의 크기 비교 */
  (function () {
    function seat(i, s) { return mid(82 + i * 140, 526, s, { color: i ? BLUE : RED, size: 46 }); }
    L.add('u1-m-p17-08', { w: 680, h: 469, more: 288, steps: [
      [mid(165, 312, '8자리', { size: 38 }), mid(520, 312, '9자리', { size: 38, color: RED }), mid(165, 429, '8자리', { size: 38 }), mid(510, 429, '8자리', { size: 38 })],
      flat([0, 1, 2, 3].map(function (i) { return box(45 + i * 140, 486, 74, 54, BLUE); }), [0, 1, 2].map(function (i) { return mid(152 + i * 140, 526, '>'); }), [seat(0, '㉡')]),
      [under(76, 94, 353), under(76, 94, 393), under(410, 428, 393), seat(3, '㉠')],
      [text(45, 602, '㉢'), text(105, 602, '8945□77□', { gap: 42 }), text(45, 657, '㉣'), text(105, 657, '8 3□957□', { gap: 42 }), text(147, 657, '9', { color: RED }), box(141, 621, 31, 45), box(105 + 84 - 8, 564, 36, 106), text(470, 630, '4 > 3', { color: RED }), seat(1, '㉢'), seat(2, '㉣')],
      [text(45, 727, '㉡, ㉢, ㉣, ㉠', { color: GREEN, size: 50 }), ring('㉡, ㉢, ㉣, ㉠')]
    ] });
  })();

  /* MISSION 09: ㉠과 ㉡에 모두 들어갈 숫자 */
  L.add('u1-m-p17-09', { w: 680, h: 312, more: 446, steps: [
    [text(40, 362, '64593236', { gap: 36 }), text(40, 415, '6', { gap: 36 }), text(74, 415, '㉠'), text(112, 415, '498301', { gap: 36 }), box(70, 324, 38, 104)],
    [text(410, 362, '4 < ㉠', { color: RED }), text(410, 415, '㉠=4 → 5>4 ✕', { size: 40 }), text(30, 608, '㉠'), text(100 + 5 * 50, 608, '56789', { gap: 50 })],
    [text(40, 486, '1005667943', { gap: 34 }), text(40, 539, '1005', { gap: 34 }), text(170, 539, '㉡'), text(40 + 5 * 34, 539, '75642', { gap: 34 }), box(168, 448, 36, 104)],
    [text(410, 486, '6 > ㉡', { color: RED }), text(410, 539, '㉡=6 → 6<7 ✕', { size: 40 }), text(30, 663, '㉡'), text(100, 663, '012345', { gap: 50 })],
    [box(100 + 5 * 50 - 10, 570, 38, 106, RED), text(255, 730, '공통', { color: GREEN, size: 48 }), text(350, 730, '5', { color: GREEN, size: 50 }), ring('5')]
  ] });

  /* MISSION 10: □와 ○에 넣는 방법의 수 */
  L.add('u1-m-p17-10', { w: 708, h: 303, more: 320, steps: [
    [mid(90, 236, '10자리', { size: 38 }), mid(181, 236, '>', { color: RED, size: 40 }), mid(272, 236, '9자리', { size: 38 }), text(350, 236, '항상 맞다', { color: RED, size: 38 })],
    [under(200, 518, 284, BLUE), text(30, 352, '78□619325', { gap: 35 }), text(30, 407, '786518454', { gap: 35 }), box(30 + 70 - 7, 314, 36, 106), text(30, 466, '□=6 → 619325>518454', { size: 36 }), text(30, 522, '□  6 7 8 9', { color: RED }), text(205, 522, '4가지')],
    [line([[358, 312], [358, 535]], BLUE, { dash: true, w: 3 }), under(378, 704, 292, GREEN), text(385, 352, '786518454', { gap: 35 }), text(385, 407, '786518○52', { gap: 35 }), box(385 + 210 - 7, 314, 36, 106), text(385, 466, '○=4 → 54>52', { size: 36 }), text(385, 522, '○  0 1 2 3 4', { color: RED }), text(590, 522, '5가지')],
    [text(230, 594, '4×5=20가지', { color: GREEN, size: 50 }), ring('20가지')]
  ] });

  /* MISSION 11: 네 수를 자리 맞춰 쓰기 */
  (function () {
    var x = 512, g = 23;
    L.add('u1-m-p17-11', { w: 708, h: 404, more: 128, steps: [
      [text(x + g, 240, '4576387', { gap: g, size: 42 })],
      [text(x, 289, '4', { size: 42 }), text(x + g, 289, '5', { size: 42, color: RED }), text(x + 2 * g, 289, '624004', { gap: g, size: 42 })],
      [text(x, 339, '45820093', { gap: g, size: 42 })],
      [text(x, 388, '45929352', { gap: g, size: 42 })],
      [text(400, 240, '7자리', { color: RED, size: 38 }), box(x + 2 * g - 4, 256, 25, 142), text(475, 445, '6 < 8 < 9', { color: RED }), text(30, 445, '㉡ < ㉢ < ㉣')],
      [text(30, 504, '㉠, ㉡, ㉢, ㉣', { color: GREEN, size: 50 }), ring('㉠, ㉡, ㉢, ㉣')]
    ] });
  })();

  /* MISSION 12: 태양과 행성 사이의 거리 */
  (function () {
    var n = ['149600000', '57910000', '778340000', '1426670000', '4498400000', '2870660000', '227940000', '108210000'], g = 23;
    var rows = flat.apply(null, n.map(function (s, i) {
      var x = i < 4 ? 30 : 385, y = 566 + (i % 4) * 51;
      return [text(x, y, '(' + '가나다라마바사아'[i] + ')', { size: 40 }), text(x + 62 + (10 - s.length) * g, y, s, { gap: g, size: 42 })];
    }));
    L.add('u1-m-p17-12', { w: 708, h: 515, more: 418, steps: [
      rows,
      [box(30, 752, 120, 106, BLUE), mid(90, 790, '8자리', { size: 40 }), mid(90, 843, '(나)', { color: RED })],
      [box(166, 752, 284, 106, BLUE), mid(308, 790, '9자리', { size: 40 }), mid(308, 843, '(아) (가) (사) (다)', { color: RED })],
      [box(466, 752, 212, 106, BLUE), mid(572, 790, '10자리', { size: 40 }), mid(572, 843, '(라) (바) (마)', { color: RED })],
      [text(45, 908, '(나), (아), (가), (사), (다), (라), (바), (마)', { color: GREEN, size: 44 }), ring('(나), (아), (가), (사), (다), (라), (바), (마)')]
    ] });
  })();

  /* MISSION 13: 수직선의 눈금 */
  L.add('u1-m-p18-13', { w: 680, h: 257, more: 196, steps: [
    [hop([85, 178], [339, 178], 22), mid(212, 146, '100억, 10칸', { size: 38 })],
    [line([[85, 180], [110, 180]], RED, { w: 8 }), text(30, 306, '한 칸  100억÷10=10억')],
    flat(hops(339, 178, 25.7, 7, 12, RED), [mid(429, 146, '7칸', { color: RED, size: 40 })]),
    [text(30, 360, '10억×7=70억', { color: RED })],
    [text(30, 422, '㉠ =', { color: GREEN, size: 50 }), text(120, 422, '410조 3870억', { color: GREEN, size: 50 }), ring('410조 3870억')]
  ] });

  /* MISSION 14: 2번 뛴 양으로 한 번 뛰는 수 찾기 */
  L.add('u1-m-p18-14', { w: 680, h: 211, more: 448, steps: [
    [rule(40, 640, 320), dot([120, 320]), dot([560, 320]), mid(120, 366, '2조 6430억', { size: 40 }), mid(560, 366, '2조 8830억', { size: 40 }), hop([120, 320], [560, 320], 62), mid(340, 248, '2400억', { color: RED })],
    flat(hops(120, 320, 220, 2, 20, RED), [mid(340, 366, '÷2', { color: RED }), text(30, 424, '한 번  2400억÷2=1200억', { color: RED })]),
    flat([rule(40, 640, 520), dot([120, 520]), mid(120, 566, '5조 7545억', { size: 40 })], hops(120, 520, 88, 5, 20, RED), [mid(340, 486, '1200억×5=6000억', { color: RED })]),
    [dot([560, 520], GREEN), text(30, 630, '5조 7545억+6000억 =', { size: 46 }), text(365, 630, '6조 3545억', { color: GREEN, size: 50 }), ring('6조 3545억')]
  ] });

  /* MISSION 15: 잘못 뛴 것을 되돌리고 바르게 뛰기 */
  L.add('u1-m-p18-15', { w: 680, h: 276, more: 412, steps: [
    flat([text(30, 318, '잘못', { color: RED }), rule(40, 640, 370), dot([80, 370])], hops(80, 370, 160, 3, 18, RED), [mid(320, 336, '1300만×3=3900만', { color: RED }), dot([560, 370]), mid(560, 416, '4억 8950만', { size: 40 }), mid(80, 416, '□')]),
    [text(30, 474, '□=4억 8950만−3900만=4억 5050만')],
    flat([text(30, 536, '바르게', { color: BLUE }), rule(40, 640, 585), dot([80, 585])], hops(80, 585, 40, 3, 14), [dot([200, 585]), text(225, 568, '130만×3=390만')]),
    [text(30, 656, '4억 5050만+390만 =', { size: 46 }), text(345, 656, '4억 5440만', { color: GREEN, size: 50 }), ring('4억 5440만')]
  ] });

  /* MISSION 16: 7조에 가장 가까운 수 */
  L.add('u1-m-p18-16', { w: 708, h: 147, more: 486, steps: [
    [rule(30, 680, 270), dot([70, 270]), text(30, 316, '6조 8000억', { size: 40 }), bar(550, 228, 284), mid(550, 218, '7조', { color: RED }), hop([70, 270], [550, 270], 44), mid(310, 216, '2000억')],
    flat(hops(70, 270, 72, 6, 12, RED), [mid(502, 316, '6번', { size: 36 }), text(30, 378, '6번'), text(120, 378, '1800억'), text(270, 378, '6조 9800억'), text(490, 378, '차 200억')]),
    flat(hops(502, 270, 72, 1, 12, RED), [mid(574, 316, '7번', { size: 36, color: RED }), text(30, 433, '7번', { color: RED }), text(120, 433, '2100억', { color: RED }), text(270, 433, '7조 100억', { color: RED }), text(490, 433, '차 100억', { color: RED })]),
    flat(hops(574, 270, 72, 1, 12, RED), [mid(646, 316, '8번', { size: 36 }), text(30, 488, '8번'), text(120, 488, '2400억'), text(270, 488, '7조 400억'), text(490, 488, '차 400억'), text(120, 545, '100억 < 200억 < 400억', { size: 42 }), text(120, 605, '가장 가까운 수', { color: GREEN, size: 46 }), text(360, 605, '7조 100억', { color: GREEN, size: 50 }), ring('7조 100억')])
  ] });

  /* MISSION 17: 사이에 들어갈 수의 개수 */
  L.add('u1-m-p18-17', { w: 708, h: 294, more: 380, steps: [
    [hop([170, 212], [355, 212], 15), mid(262, 188, '+6500', { color: RED, size: 40 }), hop([355, 212], [540, 212], 15), mid(448, 188, '+6500', { color: RED, size: 40 })],
    [rule(60, 650, 400), dot([100, 400]), dot([610, 400]), mid(110, 446, '4072733', { size: 42 }), mid(600, 446, '4579733', { size: 42 }), hop([100, 400], [610, 400], 48), mid(355, 340, '507000')],
    flat(hops(100, 400, 45, 4, 12, RED), [mid(355, 388, '…', { color: RED })], hops(430, 400, 45, 4, 12, RED), [mid(355, 446, '78번', { color: RED }), text(60, 510, '507000÷6500=78번', { color: RED })]),
    flat([text(60, 566, '78+1=79개'), text(290, 566, '양 끝도 센 개수', { size: 40 })], cross(90, 390, 20, 20), cross(600, 390, 20, 20), [text(60, 628, '79−2=77개', { color: GREEN, size: 50 }), ring('77개'), text(340, 628, '양 끝 빼기', { size: 40 })])
  ] });

  /* MISSION 18: 2000번째 수 */
  (function () {
    var x = 110, g = 40;
    L.add('u1-m-p18-18', { w: 708, h: 276, more: 420, steps: [
      [hop([84, 208], [232, 208], 12), mid(158, 188, '+123505', { color: RED, size: 36 }), hop([232, 208], [382, 208], 12), mid(307, 188, '+123505', { color: RED, size: 36 }), hop([382, 208], [532, 208], 12), mid(457, 188, '+123505', { color: RED, size: 36 })],
      [mid(84, 300, '1', { size: 40 }), mid(232, 300, '2', { size: 40 }), mid(382, 300, '3', { size: 40 }), mid(532, 300, '4', { size: 40 }), text(590, 300, '… 2000', { size: 40 }), text(60, 360, '2000−1=1999번 뛴다', { color: RED })],
      [text(x, 424, '247010000', { gap: g }), text(490, 424, '123505×2000', { size: 38 }), text(60, 477, '−'), text(x + 3 * g, 477, '123505', { gap: g }), text(490, 477, '한 번 빼기', { size: 38 }), rule(50, 475, 495), text(x, 542, '246886495', { gap: g }), text(490, 542, '123505×1999', { size: 38 })],
      [text(60, 595, '+'), text(x + 3 * g, 595, '542750', { gap: g }), text(490, 595, '첫째 수', { size: 38 }), rule(50, 475, 613), text(x, 664, '247429245', { gap: g, color: GREEN, size: 50 }), ring('247429245')]
    ] });
  })();
})(window.LEVELUP_BOARD);
