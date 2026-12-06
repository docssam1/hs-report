/* LEVEL UP 판서 — 3단원 MISSION 11~12쪽(u3-m4-1~6, u3-m5-1~6) */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, line = T.line, dot = T.dot, ring = T.ring, hop = T.hop, box = T.box;
  /* 손글씨 글꼴은 작아 보여 크기를 조금 키운다(고딕은 그대로) */
  function text(x, y, s, o) { o = Object.assign({}, o); var z = o.size || 44; if (!o.sans) o.size = Math.min(50, Math.round(z * 1.12)); return T.text(x, y, s, o); }
  /* 여러 묶음을 한 단계로 잇기 */
  function S() { var out = []; (function f(a) { for (var i = 0; i < a.length; i++) { if (Array.isArray(a[i])) f(a[i]); else out.push(a[i]); } })(arguments); return out; }
  /* 인쇄된 조건에 긋는 밑줄 */
  function U(y, x0, x1, color) { return line([[x0, y], [x1, y]], color || RED, { w: 6, soft: true }); }
  /* 지문의 밑줄 친 조건에서 풀이 식으로 이어 주는 화살표(휘어진 선) */
  function link(a, b, bend, color) {
    var m = [(a[0] + b[0]) / 2 + (bend || 0), (a[1] + b[1]) / 2], ang = Math.atan2(b[1] - m[1], b[0] - m[0]), c = color || RED, h = 16, f = 0.5;
    return S([{ k: 'path', d: 'M' + a[0] + ' ' + a[1] + 'Q' + m[0] + ' ' + m[1] + ' ' + b[0] + ' ' + b[1], color: c, w: 3, soft: true, ms: 500 + Math.hypot(b[0] - a[0], b[1] - a[1]) },
      line([[b[0] - h * Math.cos(ang - f), b[1] - h * Math.sin(ang - f)], b, [b[0] - h * Math.cos(ang + f), b[1] - h * Math.sin(ang + f)]], c, { w: 3, soft: true })]);
  }
  function mid(x, y, s, o) { return text(x, y, s, Object.assign({ anchor: 'middle' }, o)); }
  function cells(x, y, w, h, n, color) {
    var c = color || BLUE, out = [Object.assign(box(x, y, w * n, h, c), { w: 3 })];
    for (var i = 1; i < n; i++) out.push(line([[x + w * i, y], [x + w * i, y + h]], c, { w: 2 }));
    return out;
  }
  function tick(x, y, color) { return line([[x, y - 12], [x, y + 12]], color || BLUE, { w: 3 }); }
  /* 가로 중괄호(아래로 열린 ㄷ자) */
  function brace(x0, x1, y, color) { return line([[x0, y], [x0, y + 12], [x1, y + 12], [x1, y]], color || BLUE, { w: 3 }); }
  /* × 표시 */
  function cross(x, y, r, color) { r = r || 12; return [line([[x - r, y - r], [x + r, y + r]], color || RED, { w: 4 }), line([[x - r, y + r], [x + r, y - r]], color || RED, { w: 4 })]; }
  function check(x, y, color) { return line([[x, y - 8], [x + 11, y + 4], [x + 32, y - 28]], color || GREEN, { w: 5 }); }
  /* 글자 하나씩 x0부터 step 간격 가운데 자리에 */
  function put(x0, step, y, s, o) { return s.split('').map(function (ch, i) { return ch === '_' ? null : mid(x0 + step * i, y, ch, o); }).filter(Boolean); }
  var SANS = { sans: true };

  /* u3-m4-1: 4배 세 자리·5배 네 자리 — 두 범위의 겹침을 막대와 수직선으로 */
  L.add('u3-m4-1', (function () {
    var X = function (n) { return 70 + (n - 190) * 9; };
    return { w: 713, h: 107, more: 613, steps: [
      S([U(50, 90, 374), link([232, 56], [70, 115], -30), text(30, 165, '4×249=996  4×250=1000', { size: 42 }), line([[90, 203], [70, 215], [90, 227]], BLUE, { w: 4 }), line([[70, 215], [X(249), 215]], BLUE, { w: 8 }), dot([X(249), 215]), mid(X(249), 262, '249 이하', { color: RED, size: 38 })]),
      S([U(50, 395, 700), text(30, 318, '5×199=995  5×200=1000', { size: 42 }), line([[660, 356], [680, 368], [660, 380]], BLUE, { w: 4 }), line([[X(200), 368], [680, 368]], BLUE, { w: 8 }), dot([X(200), 368]), mid(X(200), 415, '200 이상', { color: RED, size: 38 })]),
      S([text(30, 490, '200부터 249까지'), line([[70, 550], [670, 550]], BLUE, { w: 3 }), line([[X(200), 550], [X(249), 550]], RED, { w: 10 }), tick(X(200), 550), tick(X(249), 550), mid(X(200), 602, '200', { size: 38 }), mid(X(249), 602, '249', { size: 38 })]),
      [text(30, 690, '249−200+1=50개', { color: GREEN, size: 50 }), ring('50개')]
    ] };
  })());

  /* u3-m4-2: ㉮=㉯×28+20 — ㉯ 상자 28개와 나머지 20을 막대로 */
  L.add('u3-m4-2', { w: 713, h: 197, more: 701, steps: [
    S([U(101, 207, 621), link([300, 107], [195, 205], 0), link([540, 107], [250, 205], 20), text(30, 255, '㉮=㉯×28+20', { size: 44, sans: true })], cells(40, 290, 64, 44, 3), put(72, 64, 321, '㉯㉯㉯', { size: 34, sans: true }), [mid(272, 322, '· · ·', { size: 40 })], cells(312, 290, 64, 44, 1), [mid(344, 321, '㉯', { size: 34, sans: true }), box(376, 290, 52, 44, RED), mid(402, 322, '20', { size: 34, color: RED }), brace(42, 374, 346), mid(208, 398, '㉯가 28개', { size: 38, sans: true })]),
    S([U(146, 97, 244), text(30, 452, '㉯×28+20+㉯=861', { size: 42, sans: true }), Object.assign(box(40, 482, 64, 44, RED), { w: 3 }), mid(72, 514, '㉯', { size: 34, sans: true, color: RED })], cells(104, 482, 64, 44, 3), put(136, 64, 514, '㉯㉯㉯', { size: 34, sans: true }), [mid(336, 514, '· · ·', { size: 40 })], cells(376, 482, 64, 44, 1), [mid(408, 514, '㉯', { size: 34, sans: true }), box(440, 482, 52, 44, RED), mid(466, 514, '20', { size: 34, color: RED }), brace(42, 438, 538), mid(240, 590, '㉯가 29개', { size: 38, sans: true }), text(30, 645, '㉯×29+20=861', { size: 44, sans: true })]),
    [text(30, 700, '㉯×29=861−20=841', { size: 44, sans: true }), text(30, 753, '841÷29=29', { size: 44, color: RED })],
    [text(30, 815, '㉮=861−29=832', { color: GREEN, size: 46, sans: true }), ring('832'), text(430, 815, '㉯=29', { color: GREEN, size: 46, sans: true }), ring('29'), text(30, 870, '확인  832÷29=28…20', { size: 40 })]
  ] });

  /* u3-m4-3: 78×□+□=79×□ — 79의 배수를 수직선에 찍고 자리 합 확인 */
  L.add('u3-m4-3', (function () {
    var X = function (n) { return 50 + (n - 750) * 2.4; }, y = 612;
    return { w: 713, h: 251, more: 595, steps: [
      S([U(193, 98, 613), link([355, 199], [170, 260], 40), text(30, 312, '78×□+□=79×□', { size: 46, sans: true }), Object.assign(box(40, 340, 400, 44, BLUE), { w: 3 }), mid(240, 373, '78×□', { size: 38, sans: true }), box(440, 340, 70, 44, RED), mid(475, 373, '□', { size: 36, sans: true, color: RED }), brace(42, 508, 396), mid(275, 448, '79×□', { size: 40, sans: true })]),
      S([U(147, 98, 471), text(30, 520, '750 < 79×□ < 1000', { size: 44, sans: true }), line([[40, y], [660, y]], BLUE, { w: 3 }), tick(X(750), y), tick(X(790), y, RED), tick(X(869), y, RED), tick(X(948), y, RED), tick(X(1000), y),
        mid(X(750), y + 52, '750', { size: 36 }), mid(X(1000), y + 52, '1000', { size: 36 }), mid(X(790), y + 52, '790', { size: 38, color: RED }), mid(X(869), y + 52, '869', { size: 38, color: RED }), mid(X(948), y + 52, '948', { size: 38, color: RED }),
        mid(X(790), y - 32, '79×10', { size: 32 }), mid(X(869), y - 32, '79×11', { size: 32 }), mid(X(948), y - 32, '79×12', { size: 32 })]),
      S([U(239, 98, 454), mid(X(790), y + 112, '7+9+0=16', { size: 34 }), mid(X(869), y + 112, '8+6+9=23', { size: 34 }), mid(X(948), y + 112, '9+4+8=21', { size: 34, color: RED }), cross(X(790), y + 144, 11), cross(X(869), y + 144, 11)]),
      S([box(X(948) - 82, y + 76, 164, 52, RED), text(30, 818, '구하는 수  948', { color: GREEN, size: 50 }), ring('948')])
    ] };
  })());

  /* u3-m4-4: 나누는 수별로 가능한 나누어지는 수를 표로(14줄을 세 덩어리로 나눈다) */
  L.add('u3-m4-4', (function () {
    function rows(xd, xl, xn, y0, pitch, list, step, color) {
      var out = [];
      list.forEach(function (r, i) {
        var y = y0 + i * pitch;
        out.push(text(xd, y, r[0], { size: 40, color: color || RED }));
        r[1].split(' ').forEach(function (n, k) { out.push(text(xn + k * step, y, n, { size: 36 })); });
      });
      out.push(line([[xl, y0 - 34], [xl, y0 + (list.length - 1) * pitch + 12]], BLUE, { w: 2 }));
      return out;
    }
    var A = [['13', '245 254'], ['14', '235 253'], ['15', '234 243'], ['21', '345 354'], ['23', '415 451'], ['24', '315 351']];
    var B = [['25', '314 341 413 431'], ['31', '425 452 524 542'], ['32', '415 451 514 541']];
    var C = [['34', '512 521'], ['35', '412 421'], ['41', '523 532'], ['42', '513 531'], ['43', '512 521']];
    return { w: 710, h: 239, more: 749, steps: [
      S([U(52, 428, 637), U(101, 289, 683), U(146, 7, 30), link([486, 107], [100, 238], 0), text(30, 292, '몫 11 ~ 19', { color: RED, size: 46 }), text(30, 342, '(나누는 수)×11 이상', { size: 40 }), text(30, 392, '(나누는 수)×20 미만', { size: 40 })]),
      S([text(30, 446, '나누는 수  :  나누어지는 수', { size: 38 }), line([[30, 458], [330, 458]], BLUE, { w: 2 })], rows(30, 88, 108, 502, 46, A, 80), [text(30, 792, '2개씩 6가지', { size: 36, color: RED })]),
      S(rows(300, 358, 376, 502, 46, B, 80), [text(300, 650, '4개씩 3가지', { size: 36, color: RED })]),
      S(rows(300, 358, 376, 712, 46, C, 80), [text(540, 804, '2개씩 5가지', { size: 32, color: RED })]),
      [text(30, 960, '2×6+4×3+2×5=34개', { color: GREEN, size: 50 }), ring('34개')]
    ] };
  })());

  /* u3-m4-5: 연속한 13개 수 — 가운데 수를 중심으로 짝짓기 */
  L.add('u3-m4-5', (function () {
    var cx = function (i) { return 55 + 50 * i; }, arcs = [], i;
    for (i = 0; i < 6; i++) arcs.push(hop([cx(i), 326], [cx(12 - i), 326], 30 + (5 - i) * 20, BLUE));
    return { w: 710, h: 148, more: 560, steps: [
      S([U(47, 73, 608)], cells(30, 330, 50, 50, 13), arcs, [box(330, 330, 50, 50, RED), mid(cx(6), 440, '가운데', { size: 36, color: RED }), text(30, 505, '(작은 수)+(큰 수)=가운데×2', { size: 40 }), text(30, 558, '합 = 가운데×13', { size: 44, color: RED })]),
      [mid(cx(6), 366, '279', { size: 32, color: RED }), text(30, 616, '3627÷13=279', { size: 46 })],
      S([U(97, 414, 581), hop([cx(6), 388], [cx(12), 388], -22, RED), mid(cx(9), 450, '+6', { size: 38, color: RED }), mid(cx(12), 366, '285', { size: 32, color: RED }), text(30, 676, '279+6=285', { color: GREEN, size: 50 }), ring('285')])
    ] };
  })());

  /* u3-m4-6: 45㉠2의 범위로 ㉡5를 어림 — 수직선 */
  L.add('u3-m4-6', (function () {
    var X = function (v) { return 60 + (v - 74) * 197; }, y = 405;
    return { w: 710, h: 112, more: 628, steps: [
      S([U(50, 241, 344), link([292, 56], [222, 128], 0), text(30, 175, '4502 ≤ 45㉠2 ≤ 4592', { size: 42, sans: true }), text(30, 232, '342900÷4592=약 74.7', { size: 42 }), text(30, 287, '342900÷4502=약 76.2', { size: 42 })]),
      S([U(50, 535, 603), line([[40, y], [680, y]], BLUE, { w: 3 }), tick(X(74), y), tick(X(75), y), tick(X(76), y), tick(X(77), y), mid(X(74), y + 50, '74', { size: 38 }), mid(X(75), y + 50, '75', { size: 38 }), mid(X(76), y + 50, '76', { size: 38 }), mid(X(77), y + 50, '77', { size: 38 }),
        line([[X(74.7), y], [X(76.2), y]], RED, { w: 10 }), mid(X(74.7), y - 30, '74.7', { size: 34, color: RED }), mid(X(76.2), y - 30, '76.2', { size: 34, color: RED }), dot([X(75), y], RED), text(30, 530, '㉡5=75  →  ㉡=7', { size: 44, sans: true })]),
      [U(100, 7, 131), text(30, 590, '342900÷75=4572', { size: 44 }), text(30, 645, '45㉠2=4572  →  ㉠=7', { size: 44, sans: true })],
      [U(100, 366, 452), text(30, 712, '㉠㉡ = 77', { color: GREEN, size: 52, sans: true }), ring('77')]
    ] };
  })());

  /* u3-m5-1: 82로 나눈 나머지 가장 큰 수 — 나머지 줄과 수직선 */
  L.add('u3-m5-1', (function () {
    var X = function (n) { return 40 + (n - 480) * 3.2; }, y = 485;
    return { w: 713, h: 147, more: 646, steps: [
      S([U(95, 25, 84), U(95, 288, 519), link([60, 101], [92, 150], 0), link([400, 101], [260, 150], 20), text(30, 205, '82로 나누면 나머지는 0 ~ 81', { size: 42 })], cells(40, 235, 90, 44, 5), put(85, 90, 268, '012', { size: 38 }), [mid(355, 268, '…', { size: 38 }), mid(445, 268, '81', { size: 38, color: RED }), box(400, 235, 90, 44, RED), text(30, 345, '가장 큰 나머지는 81', { color: RED, size: 44 })]),
      S([U(45, 91, 482), line([[40, y], [680, y]], BLUE, { w: 3 }), tick(X(500), y, RED), tick(X(600), y, RED), mid(X(500), y + 52, '500', { size: 36, color: RED }), mid(X(600), y + 52, '600', { size: 36, color: RED }), dot([X(491), y]), mid(X(491), y - 34, '491', { size: 34 }), dot([X(655), y]), mid(X(655), y - 34, '655', { size: 34 }),
        text(30, 590, '82×5+81=491  500보다 작다', { size: 40 }), text(30, 643, '82×7+81=655  600보다 크다', { size: 40 })]),
      S([dot([X(573), y], RED), mid(X(573), y - 34, '573', { size: 34, color: RED }), text(30, 706, '82×6+81=573', { size: 44 }), text(30, 765, '가장 큰 수  573', { color: GREEN, size: 50 }), ring('573')])
    ] };
  })());

  /* u3-m5-2: 95를 50으로 나눈 나머지 45 — 0~100 수직선 */
  L.add('u3-m5-2', (function () {
    var X = function (n) { return 40 + n * 6; }, y = 548;
    return { w: 713, h: 200, more: 573, steps: [
      S([U(49, 423, 482), text(30, 262, '95÷50=1…45', { size: 44 }), Object.assign(box(40, 292, 300, 40, BLUE), { w: 3 }), line([[340, 292], [340, 332]], BLUE, { w: 3 }), box(340, 292, 270, 40, RED), mid(190, 322, '50', { size: 36 }), mid(475, 322, '45', { size: 36, color: RED }), brace(42, 608, 342), mid(325, 398, '95', { size: 36 })]),
      S([U(98, 465, 649), text(30, 458, '□ : 0 ~ 49  →  □+45 : 45 ~ 94', { size: 38, sans: true }), line([[40, y], [640, y]], BLUE, { w: 3 }), tick(X(0), y), tick(X(50), y), tick(X(100), y), mid(X(0), y + 52, '0', { size: 36 }), mid(X(50), y + 52, '50', { size: 36 }), mid(X(100), y + 52, '100', { size: 36 }),
        line([[X(45), y], [X(94), y]], RED, { w: 10 }), mid(X(69.5), y - 30, '□+45', { size: 36, color: RED, sans: true })]),
      S([dot([X(94), y], RED), mid(X(94), y - 30, '94', { size: 34, color: RED }), mid(X(44) - 12, y - 30, '44', { size: 34 }), cross(X(44) - 12, y + 3, 8), text(30, 678, '나머지 44인 수  44, 94 → 94만', { size: 40 })]),
      [U(144, 76, 625), text(30, 745, '□+45=94, □=49', { color: GREEN, size: 50, sans: true }), ring('49')]
    ] };
  })());

  /* u3-m5-3: 몫별 표 — 나머지가 몫보다 큰 세 자리 수 */
  L.add('u3-m5-3', (function () {
    var X0 = 30, Y0 = 150, RH = 54, xs = [30, 110, 330, 610, 690];
    function hd(y, vals) { return vals.map(function (v, i) { return mid((xs[i] + xs[i + 1]) / 2, y + RH - 14, v, { size: 36, color: v.color }); }); }
    function row(k, vals, cols) { /* k번째 줄(0이 머리글) */
      var y = Y0 + RH * k, out = [line([[xs[0], y + RH], [xs[4], y + RH]], BLUE, { w: 3 }), line([[xs[0], y], [xs[0], y + RH]], BLUE, { w: 3 }), line([[xs[4], y], [xs[4], y + RH]], BLUE, { w: 3 })];
      for (var i = 1; i < 4; i++) out.push(line([[xs[i], y], [xs[i], y + RH]], BLUE, { w: 2 }));
      vals.forEach(function (v, i) { if (v) out.push(mid((xs[i] + xs[i + 1]) / 2, y + RH - 14, v, { size: 36, color: cols && cols[i] })); });
      return out;
    }
    function r(k, q, rem, num, cnt) { return row(k + 1, [String(q), rem, num, cnt], [null, null, null, RED]); }
    return { w: 713, h: 113, more: 515, steps: [
      S([U(53, 322, 578), link([448, 59], [222, 138], 0), line([[xs[0], Y0], [xs[4], Y0]], BLUE, { w: 3 })], row(0, ['몫', '나머지', '수', '개수']), row(1, ['6', '7 ~ 12', '13×6+12=90', '0개'], [null, null, null, RED])),
      S(row(2, ['7', '8 ~ 12', '', '4개'], [null, null, null, RED]), [mid(398, Y0 + RH * 3 - 14, '99', { size: 32 }), line([[380, Y0 + RH * 3 - 18], [416, Y0 + RH * 3 - 40]], RED, { w: 3 }), mid(520, Y0 + RH * 3 - 14, '100 ~ 103', { size: 34 })]),
      S(r(2, 8, '9 ~ 12', '113 ~ 116', '4개'), r(3, 9, '10 ~ 12', '127 ~ 129', '3개')),
      S(r(4, 10, '11, 12', '141, 142', '2개'), r(5, 11, '12', '155', '1개')),
      [text(30, 600, '4+4+3+2+1=14개', { color: GREEN, size: 50 }), ring('14개')]
    ] };
  })());

  /* u3-m5-4: 카드로 만든 나눗셈식 — 후보를 표로 지워 가며 */
  L.add('u3-m5-4', (function () {
    var rowsY = [575, 625, 675, 725], forms = ['81×7+68=635', '83×7+68=649', '85×7+68=663', '86×7+68=670'], notes = ['3, 5, 6이 남아 맞다', '4, 9가 없다', '6이 두 번 필요', '7, 0이 없다'];
    var cds = [], i;
    for (i = 0; i < 5; i++) cds.push(Object.assign(box(40 + 62 * i, 400, 52, 52, BLUE), { w: 3 }), mid(66 + 62 * i, 440, '13568'.charAt(i), { size: 42 }));
    return { w: 710, h: 319, more: 560, steps: [
      S([U(100, 522, 678), text(30, 372, '나머지 68 < 나누는 수', { size: 42 })], cds, [box(284, 394, 64, 64, RED), text(30, 520, '나누는 수  81  83  85  86', { size: 44, color: RED })]),
      S([U(100, 357, 500)], forms.map(function (f, k) { return text(30, rowsY[k], f, { size: 40 }); })),
      S([U(52, 285, 558)], notes.map(function (n, k) { return k === 0 ? S(check(300, rowsY[k], GREEN), text(345, rowsY[k], n, { size: 36, color: GREEN })) : S(cross(312, rowsY[k] - 12, 11), text(345, rowsY[k], n, { size: 36, color: RED })); })),
      S(put(62, 56, 296, '635', { size: 44, color: GREEN }), put(292, 56, 296, '81', { size: 44, color: GREEN }), [text(30, 795, '나누어지는 수 635', { color: GREEN, size: 46 }), ring('635'), text(30, 850, '나누는 수 81', { color: GREEN, size: 46 }), ring('81')])
    ] };
  })());

  /* u3-m5-5: 찢어진 나눗셈 — 가려진 곳을 표시하고 몫을 수직선으로 찾는다 */
  L.add('u3-m5-5', (function () {
    var X = function (n) { return 40 + (n - 640) * 5.25; }, y = 475;
    return { w: 710, h: 271, more: 686, steps: [
      S([line([[250, 214], [274, 214], [274, 258], [250, 258], [250, 214]], RED, { dash: true, w: 3 }), line([[352, 214], [404, 214], [404, 258], [352, 258], [352, 214]], RED, { dash: true, w: 3 }), U(250, 292, 326), U(250, 432, 466), link([309, 256], [183, 282], 0), link([449, 256], [328, 282], 0), text(30, 335, '70□ = 46×몫+13', { size: 46, sans: true })]),
      S([text(30, 392, '700 ~ 709 사이', { size: 42 }), line([[40, y], [680, y]], BLUE, { w: 3 }), tick(X(657), y), tick(X(703), y, RED), tick(X(749), y), line([[X(700), y], [X(709), y]], RED, { w: 10 }),
        mid(X(657), y - 34, '몫 14', { size: 32 }), mid(X(703), y - 34, '몫 15', { size: 32, color: RED }), mid(X(749), y - 34, '몫 16', { size: 32 }),
        mid(X(657), y + 44, '657', { size: 36 }), mid(X(703), y + 44, '703', { size: 36, color: RED }), mid(X(749), y + 44, '749', { size: 36 }),
        text(30, 575, '46×14+13=657   46×16+13=749', { size: 38 })]),
      [mid(262, 246, '3', { size: 36, color: RED }), mid(379, 246, '15', { size: 40, color: RED }), text(30, 631, '46×15+13=703', { size: 44 })],
      S([text(100, 697, '703', { gap: 30, size: 44 }), text(70, 747, '×', { size: 44 }), text(130, 747, '15', { gap: 30, size: 44 }), line([[60, 763], [220, 763]], BLUE, { w: 3 }), text(70, 813, '3515', { gap: 30, size: 44 }), text(70, 863, '7030', { gap: 30, size: 44 }), line([[60, 879], [220, 879]], BLUE, { w: 3 }), text(40, 929, '10545', { gap: 30, size: 46, color: GREEN }), ring('10545')])
    ] };
  })());

  /* u3-m5-6: 몫=나머지 — 805를 곱으로 나누고 막대로 나머지<나누는 수 확인 */
  L.add('u3-m5-6', (function () {
    var s = 6;
    return { w: 710, h: 113, more: 773, steps: [
      S([U(52, 70, 136), U(52, 581, 678), U(101, 5, 164), link([103, 58], [68, 142], -30), link([84, 107], [340, 148], 0), text(30, 185, '805=(나누는 수)×□+□', { size: 42, sans: true }), Object.assign(box(40, 215, 380, 44, BLUE), { w: 3 }), mid(230, 248, '(나누는 수)×□', { size: 36, sans: true }), box(420, 215, 80, 44, RED), mid(460, 248, '□', { size: 36, sans: true, color: RED }), brace(42, 498, 271), mid(270, 328, '(나누는 수+1)×□=805', { size: 40, sans: true })]),
      S([text(30, 405, '805=', { size: 40 }), text(115, 405, '1×805', { size: 40 }), text(215, 405, '5×161', { size: 40 }), text(315, 405, '7×115', { size: 40 }), text(415, 405, '23×35', { size: 40 }), box(402, 368, 104, 50, RED), text(30, 465, '나누는 수+1  11 ~ 100  →  23 또는 35', { size: 38, color: RED })]),
      S([text(30, 540, '나누는 수 22', { size: 36 }), Object.assign(box(30, 555, 22 * s, 34, BLUE), { w: 3 }), text(30, 632, '나머지 35', { size: 36 }), Object.assign(box(30, 647, 35 * s, 34, RED), { w: 3 }), text(30, 728, '35 > 22  안 됨', { size: 38, color: RED }), cross(262, 721, 11)]),
      S([text(380, 540, '나누는 수 34', { size: 36 }), Object.assign(box(380, 555, 34 * s, 34, BLUE), { w: 3 }), text(380, 632, '나머지 23', { size: 36 }), Object.assign(box(380, 647, 23 * s, 34, GREEN), { w: 3 }), text(380, 728, '23 < 34  맞다', { size: 38, color: GREEN }), check(590, 728), text(30, 800, '805÷34=23…23', { size: 44 }), text(30, 858, '어떤 두 자리 수  34', { color: GREEN, size: 50 }), ring('34')])
    ] };
  })());
})(window.LEVELUP_BOARD);
