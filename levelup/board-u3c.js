/* LEVEL UP 판서 — 3단원 개념 3(c3-01·03·04·05)·MISSION 1쪽(m1-2~6) */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, line = T.line, ring = T.ring, text = T.text, hop = T.hop, box = T.box;
  function S() { return [].concat.apply([], arguments); }
  /* 인쇄된 조건에 긋는 밑줄 */
  function U(y, x0, x1, color) { return line([[x0, y], [x1, y]], color || RED, { w: 6, soft: true }); }
  /* 지문의 밑줄 친 조건에서 풀이 식으로 이어 주는 화살표(휘어진 선) */
  function link(a, b, bend, color) {
    var m = [(a[0] + b[0]) / 2 + (bend || 0), (a[1] + b[1]) / 2], ang = Math.atan2(b[1] - m[1], b[0] - m[0]), c = color || RED, h = 16, f = 0.5;
    return S([{ k: 'path', d: 'M' + a[0] + ' ' + a[1] + 'Q' + m[0] + ' ' + m[1] + ' ' + b[0] + ' ' + b[1], color: c, w: 3, soft: true, ms: 500 + Math.hypot(b[0] - a[0], b[1] - a[1]) },
      line([[b[0] - h * Math.cos(ang - f), b[1] - h * Math.sin(ang - f)], b, [b[0] - h * Math.cos(ang + f), b[1] - h * Math.sin(ang + f)]], c, { w: 3, soft: true })]);
  }
  function mid(x, y, s, o) { return text(x, y, s, Object.assign({ anchor: 'middle' }, o)); }
  /* 가로 nc칸 × 세로 nr칸 표 */
  function grid(x, y, cw, rh, nc, nr, color) {
    var c = color || BLUE, out = [Object.assign(box(x, y, cw * nc, rh * nr, c), { w: 3 })], i;
    for (i = 1; i < nc; i++) out.push(line([[x + cw * i, y], [x + cw * i, y + rh * nr]], c, { w: 2 }));
    for (i = 1; i < nr; i++) out.push(line([[x, y + rh * i], [x + cw * nc, y + rh * i]], c, { w: 2 }));
    return out;
  }
  var SANS = { sans: true };
  function o(base, extra) { return Object.assign({}, base, extra); }
  /* 손글씨 글꼴에 없는 □·○는 도형으로 그리고, 나머지 글자는 자리를 맞춰 쓴다. parts: 글 하나 또는 [[글, 색], …] */
  function ex(x, y, parts, size, color, anchor) {
    var segs = typeof parts === 'string' ? [[parts, color]] : parts.map(function (p) { return [p[0], p[1] || color]; }), items = [], cx = 0, out = [], run = null;
    segs.forEach(function (sg) {
      sg[0].split('').forEach(function (ch) {
        var shape = ch === '□' || ch === '○', k = /[\u1100-\u11ff\u3130-\u318f\uac00-\ud7a3\u2460-\u24ff\u3200-\u32ff\u2026]/.test(ch), a = ch === ' ' ? 0.3 * size : shape ? 0.95 * size : /[\u3130-\u318f]/.test(ch) ? 0.72 * size : k ? 0.95 * size : 0.52 * size;
        items.push({ ch: ch, x: cx, a: a, shape: shape, sp: ch === ' ', k: k, c: sg[1] }); cx += a;
      });
    });
    var x0 = anchor === 'middle' ? x - cx / 2 : x;
    function flush() { if (run) { out.push(text(x0 + run.x, y, run.s, { size: size, color: run.c, gap: run.a })); run = null; } }
    items.forEach(function (it) {
      if (it.sp) { flush(); return; }
      if (it.shape) {
        flush(); var side = 0.72 * size, mx = x0 + it.x + it.a / 2;
        if (it.ch === '□') out.push(Object.assign(box(mx - side / 2, y - side * 1.02, side, side, it.c), { w: 3 }));
        else { var cc = [mx, y - 0.36 * size]; out.push(T.arc(cc, 0.36 * size, 0, 180, it.c, { w: 3 }), T.arc(cc, 0.36 * size, 180, 360, it.c, { w: 3 })); }
        return;
      }
      if (run && (run.c !== it.c || run.a !== it.a)) flush();
      if (!run) run = { x: it.x, s: '', a: it.a, c: it.c };
      run.s += it.ch;
    });
    flush();
    return out;
  }
  function exm(x, y, parts, size, color) { return ex(x, y, parts, size, color, 'middle'); }

  /* u3-c3-01: 나머지 29 < 나누는 수 → 30, 세로 나눗셈 모양으로 ㉠ 구하기 */
  L.add('u3-c3-01', { w: 701, h: 248, more: 460, steps: [
    [line([[262, 203], [366, 203], [366, 247], [262, 247], [262, 203]], RED, { w: 3, dash: true }), U(246, 520, 575), mid(314, 292, '나누는 수', { size: 36, color: RED }),
     text(30, 362, '29 <', { size: 46 }), box(130, 322, 66, 50, RED), text(214, 362, '→'), text(270, 362, '30', { color: RED, size: 46 }), text(340, 362, '(가장 작은 수)', { size: 36 })],
    S([mid(238, 438, '20', { size: 46 }), line([[128, 452], [340, 452]], BLUE, { w: 4 }), line([[128, 452], [138, 482], [138, 520], [128, 548]], BLUE, { w: 4 }),
     text(40, 530, '30', { size: 46 }), mid(238, 530, '㉠', { size: 46 }),
     text(380, 530, '㉠=30×20+29', { size: 44 })], link([547, 254], [546, 480], 28)),
    [mid(238, 598, '600', { size: 46 }), line([[165, 614], [312, 614]], BLUE, { w: 3 }), mid(238, 664, '29', { size: 46, color: RED }),
     text(380, 598, '30×20=600', { size: 44 }), text(380, 664, '600+29=629', { size: 46, color: GREEN }), ring('629')]
  ] });

  /* u3-c3-03: 나머지 표(□ → ㉮ ㉯ ㉰)에서 ㉰>㉮>㉯ 찾기, 7씩 뛰어 세기 */
  L.add('u3-c3-03', (function () {
    var X = 190, CW = 82, Y = 250, RH = 56, i, v2 = [2, 4, 6, 1, 3, 5], v3 = [3, 6, 2, 5, 1, 4], s1 = [], s2 = [];
    var rows = [[1, 2, 3, 4, 5, 6], v2, v3];
    function cell(r, c, color) { return mid(X + CW * c + CW / 2, Y + RH * r + 40, String(rows[r][c]), { size: 42, color: color }); }
    for (i = 0; i < 6; i++) { s1.push(cell(0, i)); s2.push(cell(1, i), cell(2, i)); }
    var r1 = [11, 18, 25, 32, 39, 46, 53], r2 = [60, 67, 74, 81, 88, 95], sm1 = [2, 9, 7, 5, 12, 10, 8], sm2 = [6, 13, 11, 9, 16, 14], hp = [], sums = [];
    function nx(k) { return 65 + 95 * k; }
    var Y1 = 585, Y2 = 725;
    r1.forEach(function (n, k) { if (k < 6) hp.push(hop([nx(k) + 30, Y1 - 46], [nx(k + 1) - 30, Y1 - 46], 16, BLUE)); });
    r2.forEach(function (n, k) { if (k < 5) hp.push(hop([nx(k) + 30, Y2 - 46], [nx(k + 1) - 30, Y2 - 46], 16, BLUE)); });
    sm1.forEach(function (n, k) { sums.push(mid(nx(k), Y1 + 42, String(n), { size: 34, color: RED })); });
    sm2.forEach(function (n, k) { sums.push(mid(nx(k), Y2 + 42, String(n), { size: 34, color: k === 4 ? RED : BLUE })); });
    return { w: 701, h: 188, more: 690, steps: [
      S([U(94, 62, 330), U(94, 566, 690)], link([196, 100], [232, 186], -28), ex(30, 232, 'ㄱㄴ ÷7의 나머지 = □', 40, BLUE),
        grid(X, Y, CW, RH, 6, 3), ex(30, Y + 40, '㉮=□', 38, BLUE), ex(30, Y + RH + 40, '㉯ □×2', 38, BLUE), ex(30, Y + RH * 2 + 40, '㉰ □×3', 38, BLUE), s1),
      s2,
      S([box(X + CW * 3 + 3, Y - 4, CW - 6, RH * 3 + 8, RED), text(30, 468, '㉰>㉮>㉯  →  5>4>1')], ex(450, 468, '□=4', 46, RED)),
      S([text(30, 508, '7로 나눈 나머지가 4인 수', { size: 38 }), mid(nx(5) + 48, Y1 - 66, '+7', { size: 32, color: BLUE })], hp, r1.map(function (n, k) { return mid(nx(k), Y1, String(n), { size: 42 }); }), r2.map(function (n, k) { return mid(nx(k), Y2, String(n), { size: 42 }); })),
      S(sums, [box(nx(4) - 34, Y2 - 38, 68, 94, RED), text(30, 830, 'ㄱ+ㄴ 최대 16 → ㄱㄴ=88', { color: GREEN, size: 46 }), ring('88')])
    ] };
  })());

  /* u3-c3-04: 같은 수를 두 가지로 나타낸 막대, 22×□=31×○ */
  L.add('u3-c3-04', { w: 701, h: 132, more: 730, steps: [
    S([U(82, 300, 672)], link([486, 88], [372, 164], 40), ex(30, 202, [['어떤 수 ÷23 =', BLUE], [' □ … ○', RED]], 42), ex(480, 202, '○<23', 40, BLUE),
      ex(30, 264, [['어떤 수 ÷32 =', BLUE], [' ○ … □', RED]], 42), ex(480, 264, '□<32', 40, BLUE)),
    S([box(40, 300, 450, 50, BLUE), line([[490, 300], [490, 350]], BLUE, { w: 3 }), box(490, 300, 120, 50, RED), box(40, 365, 410, 50, BLUE), box(450, 365, 160, 50, RED)],
      exm(265, 337, '23×□', 40, BLUE), exm(550, 337, '○', 40, RED), exm(245, 402, '32×○', 40, BLUE), exm(530, 402, '□', 40, RED),
      ex(30, 482, '23×□+○ = 32×○+□', 46, BLUE)),
    S(ex(30, 552, '22×□ = 31×○', 50, RED), ex(380, 552, '□,○ 하나씩 빼기', 34, BLUE)),
    S(ex(30, 618, '□는 31의 배수, □<32', 42, BLUE), ex(30, 680, '□=31, ○=22', 48, RED)),
    [text(30, 748, '735÷32=22…31 ✓', { size: 40 }), text(30, 814, '23×31+22=735', { size: 50, color: GREEN }), ring('735')]
  ] });

  /* u3-c3-05: 153−5, 267−8을 37씩 묶음으로 나눈 막대 */
  L.add('u3-c3-05', (function () {
    var K = 2.3, x0 = 40, u = 37 * K, i, d1 = [], d2 = [], t1 = [], t2 = [];
    for (i = 1; i < 4; i++) d1.push(line([[x0 + u * i, 205], [x0 + u * i, 249]], BLUE, { w: 2 }));
    for (i = 1; i < 7; i++) d2.push(line([[x0 + u * i, 355], [x0 + u * i, 399]], BLUE, { w: 2 }));
    for (i = 0; i < 4; i++) t1.push(mid(x0 + u * (i + 0.5), 239, '37', { size: 34 }));
    for (i = 0; i < 7; i++) t2.push(mid(x0 + u * (i + 0.5), 389, '37', { size: 34 }));
    return { w: 701, h: 137, more: 510, steps: [
      S([U(52, 440, 545), mid(216, 192, '153', { size: 38 }), box(x0, 205, 153 * K, 44, BLUE), box(x0 + 148 * K, 205, 5 * K, 44, RED), mid(x0 + 150.5 * K, 192, '5', { size: 38, color: RED }), text(40, 300, '153−5=148', { size: 44 })], link([470, 58], [388, 160], 36)),
      S([U(98, 338, 482), mid(347, 342, '267', { size: 38 }), box(x0, 355, 267 * K, 44, BLUE), box(x0 + 259 * K, 355, 8 * K, 44, RED), mid(x0 + 263 * K, 342, '8', { size: 38, color: RED }), text(40, 450, '267−8=259', { size: 44 })], link([474, 104], [636, 300], 40)),
      S(d1, d2, t1, t2, [text(360, 300, '148=4×37', { size: 44 }), text(360, 450, '259=7×37', { size: 44 })]),
      [text(40, 525, '1, 37 중 나누는 수 > 8', { size: 44 }), text(40, 592, '어떤 자연수 37', { size: 50, color: GREEN }), ring('37')]
    ] };
  })());

  /* u3-m1-2: 하루 막대, 두 달 막대, 세로 곱셈 */
  L.add('u3-m1-2', { w: 713, h: 207, more: 760, steps: [
    S([U(57, 292, 440), U(106, 100, 176), U(108, 596, 705), U(160, 14, 46),
     mid(170, 268, '수학 1시간 27분', { size: 36 }), mid(490, 268, '책 읽기', { size: 36 }),
     box(40, 280, 261, 50, BLUE), box(301, 280, 378, 50, BLUE), mid(170, 318, '87분', { size: 40 }), mid(490, 318, '126분', { size: 40 }),
     text(30, 400, '60+27=87분', { size: 42 }), text(330, 400, '87+126=213분', { size: 42, color: RED })], link([366, 63], [215, 234], 30)),
    [mid(200, 468, '7월', { size: 36 }), mid(520, 468, '8월', { size: 36 }), box(40, 480, 320, 50, BLUE), box(360, 480, 320, 50, BLUE), mid(200, 518, '31일', { size: 40 }), mid(520, 518, '31일', { size: 40 }),
     text(30, 592, '31+31=62일', { size: 44, color: RED })],
    [text(130, 660, '213', { size: 46, gap: 30 }), text(56, 716, '×', { size: 46 }), text(160, 716, '62', { size: 46, gap: 30 }), line([[50, 734], [260, 734]], BLUE, { w: 3 }),
     text(130, 790, '426', { size: 46, gap: 30 }), text(300, 790, '← 213×2', { size: 36 }), text(70, 846, '12780', { size: 46, gap: 30 }), text(300, 846, '← 213×60', { size: 36 }),
     line([[50, 864], [260, 864]], BLUE, { w: 3 }), text(70, 920, '13206', { size: 46, gap: 30, color: GREEN }), text(300, 920, '13206분', { size: 48, color: GREEN }), ring('13206분')]
  ] });

  /* u3-m1-3: 테이프 57개, 겹친 56곳 */
  L.add('u3-m1-3', { w: 713, h: 163, more: 610, steps: [
    S([U(52, 186, 300), U(52, 452, 522), U(92, 640, 692),
     line([[40, 232], [40, 244], [660, 244], [660, 232]], BLUE, { w: 3 }), mid(350, 222, '57개', { size: 38 }),
     box(40, 260, 170, 44, BLUE), box(230, 260, 170, 44, BLUE), mid(125, 295, '325cm', { size: 34 }), mid(315, 295, '325cm', { size: 34 }), mid(445, 295, '…', { size: 40 }), box(490, 260, 170, 44, BLUE), mid(575, 295, '325cm', { size: 34 }),
     text(30, 368, '325×57=18525cm', { size: 46 })], link([481, 58], [352, 184], 40)),
    [box(40, 420, 180, 42, BLUE), box(196, 440, 180, 42, BLUE), box(352, 420, 180, 42, BLUE),
     box(196, 440, 24, 22, RED), line([[196, 456], [208, 440]], RED, { w: 2 }), line([[208, 462], [220, 446]], RED, { w: 2 }), box(352, 440, 24, 22, RED), line([[352, 456], [364, 440]], RED, { w: 2 }), line([[364, 462], [376, 446]], RED, { w: 2 }),
     mid(208, 408, '5cm', { size: 34, color: RED }), mid(364, 408, '5cm', { size: 34, color: RED }), mid(116, 454, '325cm', { size: 32 }), mid(286, 474, '325cm', { size: 32 }), mid(450, 454, '325cm', { size: 32 }), mid(590, 470, '…', { size: 40 }),
     text(30, 534, '겹친 곳 57−1=56곳', { size: 42 }), text(30, 594, '5×56=280cm', { size: 46, color: RED })],
    [text(30, 662, '18525−280=18245cm', { size: 46 }), text(30, 724, '18245cm=182m 45cm', { size: 50, color: GREEN }), ring('182m 45cm')]
  ] });

  /* u3-m1-4: 34×8=272명 막대, 10명씩 27묶음 */
  L.add('u3-m1-4', (function () {
    var i, b1 = [], d = [], unit = 640 / 272 * 10;
    for (i = 0; i < 8; i++) { b1.push(box(40 + 80 * i, 300, 80, 44, BLUE), mid(80 + 80 * i, 334, '34', { size: 34 })); }
    for (i = 1; i <= 27; i++) d.push(line([[40 + unit * i, 520], [40 + unit * i, 560]], BLUE, { w: 2 }));
    return { w: 710, h: 256, more: 550, steps: [
      S([U(56, 470, 562), U(103, 14, 88), U(110, 592, 682)], b1, [mid(360, 290, '8반', { size: 34 }), text(30, 410, '34×8=272명', { size: 46, color: RED })], link([52, 109], [336, 262], -30), link([511, 115], [551, 286], 28)),
      [text(30, 478, '800×272=217600원', { size: 46 })],
      S([U(152, 178, 696), mid(360, 510, '272명', { size: 34 }), box(40, 520, 640, 40, BLUE)], d, [line([[675.3, 520], [675.3, 560]], RED, { w: 4 }), line([[678, 562], [650, 592]], RED, { w: 3 }), text(540, 628, '2명', { size: 38, color: RED }),
        text(30, 612, '10명씩 27묶음', { size: 44 }), text(30, 676, '800×27=21600원', { size: 46, color: RED })]),
      [text(30, 744, '217600−21600=196000원', { size: 48, color: GREEN }), ring('196000원')]
    ] };
  })());

  /* u3-m1-5: 시간 막대 → 20초 묶음 → ㉮:㉯:㉰ 표 */
  L.add('u3-m1-5', { w: 710, h: 253, more: 700, steps: [
    S([U(105, 296, 406), U(105, 585, 632), U(150, 78, 150), U(150, 522, 692), U(195, 160, 330),
     box(40, 285, 480, 44, BLUE), box(520, 285, 160, 44, BLUE), mid(280, 319, '2시간=120분', { size: 36 }), mid(600, 319, '40분', { size: 36 }),
     text(30, 392, '120+40=160분', { size: 42 }), text(340, 392, '160×60=9600초', { size: 42, color: RED })], link([245, 201], [300, 274], -20)),
    [mid(280, 442, '9600초', { size: 36 }), line([[40, 454], [40, 466], [520, 466], [520, 454]], BLUE, { w: 3 }),
     box(40, 476, 300, 44, BLUE), line([[140, 476], [140, 520]], BLUE, { w: 2 }), line([[240, 476], [240, 520]], BLUE, { w: 2 }), mid(90, 510, '20초', { size: 34 }), mid(190, 510, '20초', { size: 34 }), mid(290, 510, '20초', { size: 34 }),
     mid(380, 510, '…', { size: 40 }), box(420, 476, 100, 44, BLUE), mid(470, 510, '20초', { size: 34 }),
     text(30, 584, '9600÷20=480묶음', { size: 44 }), text(30, 646, '㉮ 5×480=2400번', { size: 46, color: RED })],
    [mid(146, 712, '㉮', { size: 42 }), mid(359, 712, '㉯', { size: 42 }), mid(572, 712, '㉰', { size: 42 }),
     mid(146, 766, '1', { size: 42 }), mid(359, 766, '4', { size: 42 }), mid(572, 766, '6', { size: 42 }),
     mid(146, 820, '2400', { size: 42 }), mid(572, 820, '14400', { size: 42, color: GREEN }), line([[262, 826], [458, 786]], BLUE, { w: 3, soft: true }),
     text(30, 902, '㉰ 2400×6=14400바퀴', { size: 48, color: GREEN }), ring('14400바퀴')].concat(grid(40, 676, 213, 52, 3, 3))
  ] });

  /* u3-m1-6: 상자 → 한 사람 → 24사람 → 남은 개수 */
  L.add('u3-m1-6', { w: 710, h: 253, more: 690, steps: [
    S([U(57, 215, 312), U(52, 538, 678), U(148, 118, 198), U(148, 468, 570), U(148, 598, 690), U(196, 2, 50), U(200, 556, 700),
     line([[40, 296], [40, 308], [580, 308], [580, 296]], BLUE, { w: 3 }), mid(310, 288, '1557상자', { size: 36 }),
     box(40, 322, 140, 44, BLUE), box(200, 322, 140, 44, BLUE), box(440, 322, 140, 44, BLUE), mid(110, 356, '20개', { size: 36 }), mid(270, 356, '20개', { size: 36 }), mid(510, 356, '20개', { size: 36 }), mid(390, 356, '…', { size: 40 }),
     text(30, 430, '20×1557=31140개', { size: 46, color: RED })], link([263, 63], [112, 284], -30), link([608, 58], [352, 252], 50)),
    S(grid(40, 470, 150, 52, 2, 2), [mid(115, 508, '1분', { size: 38 }), mid(265, 508, '16개', { size: 38 }), mid(115, 560, '80분', { size: 38 }), mid(265, 560, '1280개', { size: 38, color: RED }), text(30, 622, '16×80=1280개', { size: 44 })]),
    S(grid(380, 470, 150, 52, 2, 2), [mid(455, 508, '1명', { size: 38 }), mid(605, 508, '1280개', { size: 38 }), mid(455, 560, '24명', { size: 38 }), mid(605, 560, '30720개', { size: 36, color: RED }), text(380, 622, '1280×24=30720개', { size: 40 })]),
    [mid(360, 702, '31140개', { size: 36 }), box(40, 714, 640, 40, BLUE), box(671, 714, 9, 40, RED), mid(350, 746, '30720개', { size: 36 }), line([[676, 756], [600, 796]], RED, { w: 3 }), text(520, 828, '남은 것', { size: 36, color: RED }), text(30, 890, '31140−30720=420개', { size: 48, color: GREEN }), ring('420개')]
  ] });
})(window.LEVELUP_BOARD);
