/* LEVEL UP 판서 — 3단원 MISSION 9~10쪽(u3-m2-1~6, u3-m3-1~6) */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, line = T.line, ring = T.ring, text = T.text, hop = T.hop, box = T.box;
  function S() { return [].concat.apply([], arguments); }
  /* 지문의 밑줄 친 조건에서 풀이 식으로 이어 주는 화살표(휘어진 선) */
  function link(a, b, bend, color) {
    var m = [(a[0] + b[0]) / 2 + (bend || 0), (a[1] + b[1]) / 2], ang = Math.atan2(b[1] - m[1], b[0] - m[0]), c = color || RED, h = 16, f = 0.5;
    return S([{ k: 'path', d: 'M' + a[0] + ' ' + a[1] + 'Q' + m[0] + ' ' + m[1] + ' ' + b[0] + ' ' + b[1], color: c, w: 3, soft: true, ms: 500 + Math.hypot(b[0] - a[0], b[1] - a[1]) },
      line([[b[0] - h * Math.cos(ang - f), b[1] - h * Math.sin(ang - f)], b, [b[0] - h * Math.cos(ang + f), b[1] - h * Math.sin(ang + f)]], c, { w: 3, soft: true })]);
  }
  /* 인쇄된 조건에 긋는 밑줄 */
  function U(y, x0, x1, color) { return line([[x0, y], [x1, y]], color || RED, { w: 6, soft: true }); }
  function mid(x, y, s, o) { return text(x, y, s, Object.assign({ anchor: 'middle' }, o)); }
  /* 칸 n개짜리 줄 */
  function cells(x, y, w, h, n, color) {
    var c = color || BLUE, out = [Object.assign(box(x, y, w * n, h, c), { w: 3 })];
    for (var i = 1; i < n; i++) out.push(line([[x + w * i, y], [x + w * i, y + h]], c, { w: 2 }));
    return out;
  }
  /* 글자를 한 자씩 x0(첫 글자 가운데)부터 step 간격으로 */
  function put(x0, step, y, s, o) { return s.split('').map(function (ch, i) { return mid(x0 + step * i, y, ch, o); }); }
  /* 칸을 색으로 칠하기 */
  function F(x, y, w, h, color) { return { k: 'fill', d: 'M' + x + ' ' + y + 'L' + (x + w) + ' ' + y + 'L' + (x + w) + ' ' + (y + h) + 'L' + x + ' ' + (y + h) + 'Z', color: color || RED, ms: 350 }; }
  /* 아래로 여는 괄(브레이스) */
  function under(x0, x1, y, color) { return line([[x0, y], [x0, y + 12], [x1, y + 12], [x1, y]], color || BLUE, { w: 3 }); }
  function tick(x, y, h) { return line([[x, y - h], [x, y + h]], BLUE, { w: 3 }); }

  /* u3-m2-1: 같은 수를 묶어 계산 — 소문제 사이 빈 자리에 쓴다 */
  L.add('u3-m2-1', { w: 713, h: 524, more: 330, steps: [
    [U(98, 120, 156), U(98, 318, 354), text(118, 145, '39×(54+66)=39×120', { size: 40 }), text(118, 190, '= 4680', { size: 40, color: GREEN }), ring('4680')],
    [U(236, 190, 224), U(236, 335, 364), text(118, 285, '(234−84)×98=150×98', { size: 40 }), text(118, 330, '= 14700', { size: 40, color: GREEN }), ring('14700')],
    [U(376, 117, 146), U(376, 322, 352), U(376, 404, 436), text(118, 425, '71×(79+26−95)', { size: 40 }), text(118, 470, '=71×10= 710', { size: 40, color: GREEN }), ring('710')],
    [U(515, 118, 296), text(30, 580, '19999999999=20000000000−1', { size: 38 }),
     text(30, 636, '4444444444×20000000000', { size: 40 }),
     text(30, 694, '=', { size: 40 }), text(70, 694, '88888888880000000000', { gap: 24, size: 44 }),
     text(262, 748, '−', { size: 44, color: RED }), text(310, 748, '4444444444', { gap: 24, size: 44, color: RED }),
     line([[30, 762], [570, 762]], BLUE, { w: 3 }),
     text(70, 818, '88888888875555555556', { gap: 24, size: 44, color: GREEN }), ring('88888888875555555556')]
  ] });

  /* u3-m2-2: 같은 수가 나오게 식을 바꿔 묶기 */
  L.add('u3-m2-2', { w: 713, h: 390, more: 215, steps: [
    [U(104, 132, 180), text(30, 155, '1999=999+1000', { size: 40 }), text(30, 208, '999', { size: 40, color: RED }), text(74, 208, '+1000+', { size: 40 }), text(162, 208, '999', { size: 40, color: RED }), text(206, 208, '×999', { size: 40 })],
    [text(30, 262, '999×(1+999)=999×1000=999000', { size: 40 }), text(30, 316, '999000+1000= 1000000', { size: 40, color: GREEN }), ring('1000000')],
    [U(382, 114, 140), U(382, 302, 328), text(30, 445, '54+45=99', { size: 40, color: RED }), text(30, 497, '99×99+99', { size: 40 })],
    [text(30, 552, '99×(99+1)=99×100= 9900', { size: 40, color: GREEN }), ring('9900')]
  ] });

  /* u3-m2-3: 91배와 87배의 차 = 어떤 수의 4배 */
  L.add('u3-m2-3', { w: 713, h: 156, more: 520, steps: [
    S([U(52, 408, 440), U(52, 636, 662), U(102, 243, 325)],
      [text(30, 250, '×91', { size: 38 }), box(130, 215, 520, 40, BLUE), F(627, 215, 23, 40, RED), mid(638, 207, '4개', { size: 34, color: RED }),
       text(30, 305, '×87', { size: 38 }), box(130, 270, 497, 40, BLUE), line([[627, 270], [650, 270], [650, 310], [627, 310]], RED, { dash: true, w: 3 }),
       text(30, 372, '91−87=4', { size: 40, color: RED }), text(30, 426, '어떤 수×4=2288', { size: 40 })]),
    [text(30, 482, '2288÷4= 572', { size: 40, color: GREEN }), ring('572')],
    [text(30, 546, '572×91=52052', { size: 40 }), text(30, 600, '572×87=49764', { size: 40 }), text(30, 654, '52052−49764=2288', { size: 40 })]
  ] });

  /* u3-m2-4: 작은 경우의 곱셈 표로 규칙 찾기 */
  L.add('u3-m2-4', (function () {
    var rows = [[215, '222×398', '88', 0, '356'], [270, '2222×398', '88', 1, '356'], [325, '22222×398', '88', 2, '356']];
    var out1 = S([U(54, 290, 382), U(54, 424, 486)], link([455, 60], [115, 172], 0)), out2 = [];
    rows.forEach(function (r) {
      var y = r[0], s = r[2] + '4444'.slice(0, r[3]) + r[4], n = s.length, x0 = 645 - (n - 1) * 24;
      out1.push(text(30, y, r[1], { size: 40 }), text(262, y, '=', { size: 40 }));
      out1.push.apply(out1, put(x0, 24, y, s, { size: 42 }));
      for (var i = 0; i < r[3]; i++) out2.push(line([[x0 + 48 + i * 24 - 11, y + 10], [x0 + 48 + i * 24 + 11, y + 10]], RED, { w: 6, soft: true }));
    });
    var xs = [290, 370, 450, 530, 610];
    out2.push(Object.assign(box(30, 360, 640, 110, BLUE), { w: 3 }), line([[30, 415], [670, 415]], BLUE, { w: 2 }), line([[225, 360], [225, 470]], BLUE, { w: 2 }),
      text(40, 400, '2의 개수', { size: 36 }), text(40, 455, '4의 개수', { size: 36, color: RED }));
    ['3', '4', '5', '· · ·', '□'].forEach(function (v, i) { out2.push(mid(xs[i], 400, v, { size: 38, sans: v === '□' })); });
    ['0', '1', '2', '· · ·', '□−3'].forEach(function (v, i) { out2.push(mid(xs[i], 455, v, { size: 38, color: RED, sans: v === '□−3' })); });
    return { w: 710, h: 156, more: 600, steps: [out1, out2,
      [text(30, 540, '4는 2008−3=2005개', { size: 40, color: RED }), text(30, 598, '8+8+4×2005+3+5+6', { size: 40 }), text(30, 652, '=16+8020+14= 8050', { size: 42, color: GREEN }), ring('8050')]
    ] };
  })());

  /* u3-m2-5: 2와 5를 짝지어 10을 만든다 */
  L.add('u3-m2-5', { w: 710, h: 394, more: 440, steps: [
    [U(148, 92, 188), text(30, 195, '2×5=10 → 10을 35번 곱함', { size: 40 }), text(30, 245, '1 뒤에 0이 35개: 1000…0', { size: 40 })],
    [text(30, 297, '99 뒤에 0이 35개 → 2+35= 37자리', { size: 40, color: GREEN }), ring('37자리')],
    [U(388, 92, 146), U(388, 184, 240), Object.assign(box(30, 425, 560, 40, BLUE), { w: 3 }), line([[590, 425], [650, 425], [650, 465], [590, 465], [590, 425]], RED, { w: 3, dash: true }),
     mid(310, 455, '2 × 2008번', { size: 34 }), mid(620, 417, '12번', { size: 34, color: RED }),
     Object.assign(box(30, 480, 560, 40, BLUE), { w: 3 }), mid(310, 510, '5 × 1996번', { size: 34 }),
     text(30, 580, '2×5=10 이 1996쌍', { size: 40 }), text(30, 632, '2가 2008−1996=12번 남음', { size: 40, color: RED })],
    [text(30, 690, '2를 12번 곱하면 4096', { size: 40 }), text(30, 742, '4096 뒤에 0이 1996개', { size: 40 }), text(30, 796, '4+1996= 2000자리', { size: 42, color: GREEN }), ring('2000자리')]
  ] });

  /* u3-m2-6: 수 카드로 가장 큰 곱과 가장 작은 곱 */
  L.add('u3-m2-6', { w: 710, h: 206, more: 560, steps: [
    [U(152, 336, 680), U(196, 4, 168), text(30, 285, '최대', { size: 40 }), S(cells(140, 240, 56, 62, 3), cells(365, 240, 56, 62, 3)), mid(336, 285, '×', { size: 44 }), mid(168, 287, '9', { size: 44 }), mid(393, 287, '8', { size: 44 }),
     text(30, 352, '9 뒤엔 작은 수, 8 뒤엔 큰 수', { size: 38, color: RED })].reduce(function (a, b) { return a.concat(b); }, []),
    [mid(224, 287, '6', { size: 44 }), mid(280, 287, '0', { size: 44 }), mid(449, 287, '7', { size: 44 }), mid(505, 287, '5', { size: 44 }), text(30, 410, '960×875=840000', { size: 42 })],
    S([text(30, 500, '최소', { size: 40 })], cells(140, 455, 56, 62, 3), cells(365, 455, 56, 62, 3),
      [mid(336, 500, '×', { size: 44 }), mid(168, 502, '5', { size: 44 }), mid(224, 502, '0', { size: 44 }), mid(280, 502, '8', { size: 44 }), mid(393, 502, '6', { size: 44 }), mid(449, 502, '7', { size: 44 }), mid(505, 502, '9', { size: 44 }),
       text(30, 567, '5 뒤엔 작은 수, 6 뒤엔 큰 수', { size: 38, color: RED }), text(30, 622, '508×679=344932', { size: 42 })]),
    [text(30, 690, '840000−344932= 495068', { size: 46, color: GREEN }), ring('495068')]
  ] });

  /* u3-m3-1: 687일을 88일씩 뛰어 세기 */
  L.add('u3-m3-1', (function () {
    var y = 440, X = function (n) { return 50 + n * 0.87; }, hops = [], labs = [], ticks = [], nums = [], i;
    for (i = 0; i < 7; i++) {
      hops.push(hop([X(88 * i), y - 4], [X(88 * (i + 1)), y - 4], 30, BLUE));
      labs.push(mid((X(88 * i) + X(88 * (i + 1))) / 2, y - 42, '88', { size: 32 }));
    }
    for (i = 0; i <= 7; i++) { ticks.push(tick(X(88 * i), y, 12)); nums.push(mid(X(88 * i), y + 46, String(88 * i), { size: 32 })); }
    return { w: 713, h: 249, more: 480, steps: [
      S([U(100, 128, 238), U(100, 378, 440), text(30, 310, '98주 1일 → 98×7+1=687일', { size: 44 })], link([183, 106], [212, 264], 0)),
      S([line([[40, y], [665, y]], BLUE, { w: 3 })], ticks, nums, hops, labs,
        [tick(X(687), y, 12), mid(X(687), y + 46, '687', { size: 32, color: RED }), hop([X(616), y - 4], [X(687), y - 4], 22, RED), mid((X(616) + X(687)) / 2 + 10, y - 38, '71', { size: 32, color: RED }),
         text(30, 560, '88×7=616', { size: 42 }), text(30, 614, '687−616=71', { size: 42, color: RED })], link([409, 106], [395, 362], 0)),
      [text(30, 690, '7 바퀴', { size: 48, color: GREEN }), ring('7 바퀴'), text(280, 690, '71 일', { size: 48, color: GREEN }), ring('71 일'), text(400, 690, '남음', { size: 48, color: GREEN })]
    ] };
  })());

  /* u3-m3-2: 줄어든 무게로 구슬 한 개의 무게 */
  L.add('u3-m3-2', { w: 713, h: 164, more: 430, steps: [
    S([U(55, 304, 358), U(104, 25, 81), U(149, 154, 211)], link([331, 61], [62, 198], -60), [
     text(30, 238, '60개', { size: 36 }), box(120, 195, 523, 40, BLUE), mid(330, 226, '523g', { size: 36 }),
     text(30, 295, '45개', { size: 36 }), box(120, 255, 403, 40, BLUE), mid(320, 286, '403g', { size: 36 }),
     line([[523, 195], [643, 195], [643, 235], [523, 235]], RED, { dash: true, w: 3 }), mid(583, 280, '15개', { size: 34, color: RED }),
     under(523, 643, 300, RED), text(30, 365, '523−403=120g', { size: 42 })]),
    S([line([[523, 255], [523, 295]], RED, { w: 2 })], (function () { var a = [], k; for (k = 1; k < 15; k++) a.push(line([[523 + k * 8, 195], [523 + k * 8, 235]], RED, { w: 2 })); return a; })(), [text(30, 425, '120÷15=8g', { size: 42, color: RED })]),
    [line([[163, 187], [163, 243]], RED, { w: 4 }), mid(141, 226, '통', { size: 32, color: RED }), text(30, 485, '8×60=480g', { size: 42 }), text(30, 540, '523−480= 43g', { size: 46, color: GREEN }), ring('43g')]
  ] });

  /* u3-m3-3: 일의 자리 단서로 두 자리 수 후보 찾기 */
  L.add('u3-m3-3', { w: 713, h: 203, more: 650, steps: [
    S([U(102, 24, 93)], cells(30, 240, 56, 62, 3), cells(240, 240, 56, 62, 2),
      [mid(218, 285, '×', { size: 44 }), mid(372, 285, '=', { size: 44 }), text(400, 288, '10373', { size: 46 }), box(142, 236, 56, 70, RED), box(240 + 56, 236, 56, 70, RED),
       text(30, 365, '일의 자리끼리 곱의 끝이 3', { size: 38 }), text(30, 420, '1×3=3 → 일의 자리는 1 또는 3', { size: 38, color: RED })]),
    [text(30, 485, '끝 1:', { size: 38 }), text(140, 485, '21', { size: 42 }), text(250, 485, '31', { size: 42 }), text(360, 485, '41', { size: 42 }), text(470, 485, '51', { size: 42 }),
     text(30, 540, '끝 3:', { size: 38 }), text(140, 540, '13', { size: 42 }), text(250, 540, '23', { size: 42 }), text(360, 540, '43', { size: 42 }), text(470, 540, '53', { size: 42 })],
    [box(350, 450, 62, 48, RED), box(240, 505, 62, 48, RED), text(30, 608, '10373÷41=253', { size: 42 }), text(30, 660, '10373÷23=451', { size: 42 }), text(30, 712, '나머지 수로는 안 나뉨', { size: 36, color: RED })],
    [text(30, 768, '41×253, 23×451 : 1~5를 한 번씩', { size: 38 }), text(30, 822, '세 자리 수 중 가장 큰 수  451', { size: 42, color: GREEN }), ring('451')]
  ] });

  /* u3-m3-4: 모두 처음 값으로 냈다면 → 늘어난 돈 ÷ 올라간 값 */
  L.add('u3-m3-4', (function () {
    var out2 = [], day = [], i;
    out2.push(text(30, 585, '12일', { size: 36, color: GREEN }));
    return { w: 710, h: 288, more: 590, steps: [
      S([U(169, 114, 280), U(60, 300, 398), U(229, 303, 399), U(281, 137, 330)], cells(30, 320, 88, 48, 6), [Object.assign(box(558, 320, 88, 48, RED), { dash: true })],
        [0, 1, 2, 3, 4, 5].map(function (k) { return mid(74 + k * 88, 354, '550', { size: 32 }); }), [mid(602, 354, '550', { size: 32, color: RED }), under(30, 558, 378, BLUE), text(30, 435, '3300÷6=550원', { size: 42 }), text(30, 490, '3300+550=3850원', { size: 42, color: RED })]),
      S(cells(30, 545, 46, 46, 12), [text(595, 580, '12일', { size: 36 }), text(30, 655, '3300×12=39600원', { size: 42 }), text(30, 710, '41800−39600=2200원 더 냄', { size: 42 })]),
      [F(398, 545, 184, 46, RED), text(30, 765, '2200÷550=4일 (올라간 날)', { size: 42, color: RED })],
      [under(30, 398, 596, GREEN), text(30, 828, '12−4= 8일', { size: 48, color: GREEN }), ring('8일')]
    ] };
  })());

  /* u3-m3-5: 열차가 가야 할 거리 = 터널 + 열차 */
  L.add('u3-m3-5', { w: 710, h: 247, more: 530, steps: [
    [U(47, 190, 284), U(47, 521, 588), U(146, 8, 98), U(146, 368, 448), U(192, 8, 70), Object.assign(box(40, 300, 620, 46, BLUE), { w: 3 }), mid(350, 335, '터널 + 열차', { size: 36 }), under(40, 660, 358, RED), text(30, 420, '43×23=989m', { size: 44 })],
    S([line([[592, 300], [592, 346]], RED, { w: 4 }), mid(626, 335, '108', { size: 32, color: RED }), text(30, 480, '989−108=881m', { size: 44, color: RED })], ),
    [Object.assign(box(40, 520, 552, 46, BLUE), { w: 3 }), Object.assign(box(592, 520, 70, 46, RED), { w: 3 }), mid(316, 555, '터널 881', { size: 36 }), mid(627, 555, '111', { size: 32, color: RED }), under(40, 662, 578, RED), text(30, 640, '881+111=992m', { size: 44 })],
    [text(30, 700, '992÷32= 31초', { size: 48, color: GREEN }), ring('31초')]
  ] });

  /* u3-m3-6: 받은 돈 − 과일 값 − 포장 비용 */
  L.add('u3-m3-6', (function () {
    var bx = 40, k = 620 / 285000, p1 = bx + 145000 * k, p2 = p1 + 20000 * k, p3 = bx + 620;
    return { w: 710, h: 345, more: 640, steps: [
      S([U(48, 379, 479), U(100, 8, 84), text(30, 395, '70000+75000=145000원', { size: 42 })], ),
      S([U(100, 603, 676), U(148, 53, 132), text(30, 452, '200÷10=20  300÷15=20', { size: 40 })], cells(40, 470, 26, 36, 20), [text(580, 498, '20상자', { size: 36, color: RED })]),
      [U(148, 293, 420), U(197, 507, 672), text(30, 562, '15000×20=300000원', { size: 42 }), text(30, 614, '300000−15000=285000원', { size: 42 })],
      [U(244, 570, 677), text(30, 666, '1000×20=20000원', { size: 42 })],
      [Object.assign(box(bx, 705, 620, 44, BLUE), { w: 3 }), line([[p1, 705], [p1, 749]], BLUE, { w: 3 }), line([[p2, 705], [p2, 749]], BLUE, { w: 3 }),
       mid((bx + p1) / 2, 697, '과일 값', { size: 32 }), mid((p1 + p2) / 2, 697, '포장', { size: 32 }), mid((p2 + p3) / 2, 697, '이익', { size: 32, color: RED }),
       mid((bx + p1) / 2, 795, '145000', { size: 32 }), mid((p1 + p2) / 2 + 4, 795, '20000', { size: 32 }), mid((p2 + p3) / 2, 795, '120000', { size: 32, color: RED }),
       text(30, 858, '285000−145000−20000=120000원', { size: 40 }), text(30, 913, '120000÷1000= 120장', { size: 46, color: GREEN }), ring('120장')]
    ] };
  })());
})(window.LEVELUP_BOARD);
