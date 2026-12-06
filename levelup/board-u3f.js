/* LEVEL UP 판서 — 3단원 세로셈 빈칸·기호 문제(u3-c3-06, u3-c3-07, u3-m6-1 ~ u3-m6-6) */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, line = T.line, ring = T.ring, text = T.text, box = T.box;
  function S() { return [].concat.apply([], arguments); }
  /* 인쇄된 조건 밑에 긋는 밑줄 */
  function U(y, x0, x1, color) { return line([[x0, y], [x1, y]], color || RED, { w: 6, soft: true }); }
  /* 지문의 밑줄 친 조건에서 풀이 식으로 이어 주는 화살표(휘어진 선) */
  function link(a, b, bend, color) {
    var m = [(a[0] + b[0]) / 2 + (bend || 0), (a[1] + b[1]) / 2], ang = Math.atan2(b[1] - m[1], b[0] - m[0]), c = color || RED, h = 16, f = 0.5;
    return S([{ k: 'path', d: 'M' + a[0] + ' ' + a[1] + 'Q' + m[0] + ' ' + m[1] + ' ' + b[0] + ' ' + b[1], color: c, w: 3, soft: true, ms: 500 + Math.hypot(b[0] - a[0], b[1] - a[1]) },
      line([[b[0] - h * Math.cos(ang - f), b[1] - h * Math.sin(ang - f)], b, [b[0] - h * Math.cos(ang + f), b[1] - h * Math.sin(ang + f)]], c, { w: 3, soft: true })]);
  }
  function mid(x, y, s, o) { return text(x, y, s, Object.assign({ anchor: 'middle' }, o)); }
  /* 원본 그림의 빈 상자 한가운데(cx, cy)에 알아낸 숫자 하나 쓰기 */
  function dg(p, ch, size) { size = size || 44; return mid(p[0], p[1] + Math.round(size * 0.36), ch, { size: size, color: RED }); }
  function sum(a) { return a.reduce(function (s, v) { return s + v; }, 0); }
  /* 표: 왼쪽 위 (x, y), 칸 너비 cw[], 줄 높이 rh[] */
  function grid(x, y, cw, rh, color) {
    var c = color || BLUE, W = sum(cw), H = sum(rh), out = [box(x, y, W, H, c)], a = x, b = y;
    cw.slice(0, -1).forEach(function (w) { a += w; out.push(line([[a, y], [a, y + H]], c, { w: 2 })); });
    rh.slice(0, -1).forEach(function (h) { b += h; out.push(line([[x, b], [x + W, b]], c, { w: 2 })); });
    return out;
  }
  /* 표의 (열 i, 줄 j) 칸 가운데 글 */
  function cell(x, y, cw, rh, i, j, s, o) {
    return mid(x + sum(cw.slice(0, i)) + cw[i] / 2, y + sum(rh.slice(0, j)) + rh[j] * 0.5 + (o && o.size ? o.size : 38) * 0.36, s, o);
  }
  function cellX(x, cw, i) { return x + sum(cw.slice(0, i)) + cw[i] / 2; }
  function cross(cx, cy, r, color) { return [line([[cx - r, cy - r], [cx + r, cy + r]], color || RED, { w: 4 }), line([[cx - r, cy + r], [cx + r, cy - r]], color || RED, { w: 4 })]; }
  function slash(cx, cy) { return line([[cx - 17, cy + 15], [cx + 17, cy - 15]], RED, { w: 3 }); }
  function check(x, y, color) { return line([[x - 14, y], [x - 4, y + 12], [x + 16, y - 16]], color || GREEN, { w: 5 }); }

  /* u3-c3-06: 3□85 × □□ — 곱하는 수의 일의 자리부터 빈칸을 한 칸씩 채운다 */
  L.add('u3-c3-06', (function () {
    var A = [425, 97], B = [484, 158], C = [544, 158], D = [361, 226], E = [228, 286], F = [361, 286], G = [485, 287], H = [361, 359], I = [423, 359];
    return { w: 701, h: 403, more: 575, steps: [
      [dg(C, '8'), text(30, 462, '□=8일 때  5×8=40 → 끝 0, 올림 4'), text(30, 520, '8×8+4=68 → 끝 8 ✓, 올림 6')],
      [dg(A, '7'), dg(D, '0'), text(30, 578, '□×8+6의 끝이 2 → □=7'), text(30, 636, '7×8+6=62 ✓   3×8+6=30 ✓')],
      [dg(B, '4'), dg(E, '1'), dg(F, '1'), dg(G, '0'), text(30, 694, '3785×4=15140 → □5□4□ 모양 ✓'), text(30, 752, '곱하는 수의 십의 자리는 4', { color: RED })],
      [dg(H, '1'), dg(I, '6'), text(30, 810, '곱하는 수 48 → 3785×48'), text(30, 868, '30280+151400=181680 → 18□□80')],
      [text(30, 945, '7, 4, 8, 0, 1, 1, 0, 1, 6', { color: GREEN, size: 46 }), ring('7, 4, 8, 0, 1, 1, 0, 1, 6')]
    ] };
  })());

  /* u3-c3-07: ㉮㉯)㉮㉰㉰3 나눗셈 — 곱셈식으로 바꾸고 일의 자리로 후보를 줄인다 */
  L.add('u3-c3-07', { w: 701, h: 491, more: 490, steps: [
    S([U(246, 181, 272), U(180, 408, 500)], link([226, 252], [72, 503], -40), link([454, 186], [208, 503], 40), [text(30, 548, '㉮㉯ × ㉯㉮ = ㉮㉰㉰3', { size: 46 })]),
    S([U(250, 470, 500)], link([485, 258], [425, 503], 30), [text(30, 605, '㉯×㉮의 끝이 3 → 1×3, 7×9=63'), text(30, 662, '→ (1, 3) 또는 (7, 9)', { color: RED })]),
    [text(30, 719, '13×31=403 세 자리 ✗ → 7과 9')],
    [text(40, 236, '79 =', { color: RED }), text(512, 166, '= 97', { color: RED }), text(508, 236, '= 7663', { color: RED }), text(30, 776, '79×97=7663 → ㉮=7, ㉰=6')],
    [dg([370, 278], '1'), dg([426, 278], '1'), dg([482, 348], '3'), dg([481, 405], '3'), text(30, 833, '79×9=711, 766−711=55 → ㉱=5'), text(30, 890, '553=79×7 ✓  나머지 0'),
      text(30, 950, '㉮=7', { color: GREEN, size: 46 }), ring('㉮=7'), text(190, 950, '㉯=9', { color: GREEN, size: 46 }), ring('㉯=9'), text(350, 950, '㉰=6', { color: GREEN, size: 46 }), ring('㉰=6'), text(510, 950, '㉱=5', { color: GREEN, size: 46 }), ring('㉱=5')]
  ] });

  /* u3-m6-1: □□47 × 8□ */
  L.add('u3-m6-1', (function () {
    var T1 = [337, 177], T2 = [397, 177], M = [531, 256], R1a = [337, 336], R1b = [462, 336], R2 = [337, 416], RES = [462, 495];
    return { w: 713, h: 534, more: 450, steps: [
      S([dg(M, '3', 42), U(368, 510, 552)], link([531, 374], [186, 540], 90), [text(30, 590, '7×□의 끝이 1 → 7×3=21 ✓  곱하는 수 83')]),
      [U(452, 200, 490), text(30, 647, '49□76 = □□47×8 → 8로 나누어떨어짐'), text(30, 704, '49176÷8=6147,  49976÷8=6247')],
      [dg(T1, '6', 42), dg(T2, '2', 42), dg(R1a, '8', 42), dg(R1b, '4', 42), dg(R2, '9', 42), text(30, 761, '6147×3=18441 ✗ (셋째 수가 7이 아님)'), text(30, 818, '6247×3=18741 ✓ → □□47=6247', { color: RED })],
      [dg(RES, '0', 42), text(30, 875, '6247×83=18741+499760=518501'), text(30, 935, '6, 2, 3, 8, 4, 9, 0', { color: GREEN, size: 46 }), ring('6, 2, 3, 8, 4, 9, 0')]
    ] };
  })());

  /* u3-m6-2: 26□ × □4 */
  L.add('u3-m6-2', (function () {
    var Top = [452, 143], Mt = [383, 219], R1 = [313, 293], R2 = [245, 367], R3a = [245, 442], R3b = [313, 442];
    return { w: 713, h: 488, more: 430, steps: [
      S([dg(Top, '5', 42), dg(R1, '0', 42), U(330, 360, 480)], link([470, 336], [272, 495], 90), [text(30, 545, '26□×4의 끝이 0 → □는 0 또는 5'), text(30, 602, '260×4=1040 ✗   265×4=1060 ✓')]),
      [dg(Mt, '7', 42), dg(R2, '8', 42), U(400, 290, 410), text(30, 659, '265×4=1060  ×5=1325  ×6=1590 ✗'), text(30, 716, '265×7=1855 ✓ → 곱하는 수 74', { color: RED })],
      [dg(R3a, '9', 42), dg(R3b, '6', 42), text(30, 773, '265×74=1060+18550'), text(30, 830, '=19610 → 1□□10 은 9, 6')],
      [text(30, 895, '5, 7, 0, 8, 9, 6', { color: GREEN, size: 46 }), ring('5, 7, 0, 8, 9, 6')]
    ] };
  })());

  /* u3-m6-3: □□)□□□64 몫 1□2 */
  L.add('u3-m6-3', (function () {
    var Q = [490, 152], DV1 = [134, 227], DV2 = [203, 227], DD1 = [288, 228], DD2 = [355, 228], DD3 = [423, 228], R1a = [354, 303], R1b = [423, 303], R3a = [352, 449], R3b = [422, 449],
      N1 = [[418, 525], [488, 525], [558, 525]], N2 = [[418, 593], [488, 593], [558, 593]];
    return { w: 713, h: 692, more: 331, steps: [
      [dg(N1[2], '4'), dg(N2[2], '4'), U(178, 545, 580), U(252, 545, 582), text(30, 747, '(나누는 수)×2의 끝이 4 → 2 또는 7', { size: 38 })],
      [dg(DV2, '7'), dg(Q, '3'), U(474, 468, 508), text(30, 804, '□□1 홀수 → 끝 7, 7×3=21 → 몫 3', { size: 38 })],
      [dg(DV1, '7'), dg(R3a, '2'), dg(R3b, '3'), text(24, 330, '후보', { size: 34 }), text(24, 372, '37 47 57', { size: 36 }), text(24, 414, '67', { size: 36 }), text(100, 414, '77', { size: 36, color: RED }), text(30, 861, '77×3=231, 246−231=15 ✓ → 나누는 수 77', { size: 38 })],
      [dg(DD1, '1'), dg(DD2, '0'), dg(DD3, '1'), dg(R1a, '7'), dg(R1b, '7'), dg(N1[0], '1'), dg(N1[1], '5'), dg(N2[0], '1'), dg(N2[1], '5'), text(30, 918, '77×132=10164  (77, 231, 154, 154)', { size: 38 })],
      [text(30, 977, '3, 7, 7, 1, 0, 1, 7, 7, 2, 3, 1, 5, 4, 1, 5, 4', { color: GREEN, size: 36 }), ring('3, 7, 7, 1, 0, 1, 7, 7, 2, 3, 1, 5, 4, 1, 5, 4')]
    ] };
  })());

  /* u3-m6-4: ㉠㉡2 × 4 = ㉢㉣㉤8 — 일의 자리부터 후보 표 */
  L.add('u3-m6-4', (function () {
    var x1 = 30, y1 = 480, cw1 = [120, 90, 90, 90, 90, 90, 90], rh1 = [46, 46, 46],
      x2 = 30, y2 = 690, cw2 = [170, 110, 110, 110, 110], rh2 = [50, 50, 50],
      v1 = ['1', '3', '5', '6', '7', '9'], p1 = ['4', '12', '20', '24', '28', '36'], e1 = ['4', '2', '0', '4', '8', '6'],
      a2 = ['1', '3', '5', '7'], b2 = ['7', '15', '23', '31'], i, t1 = [], t2 = [], t2b = [];
    t1.push(cell(x1, y1, cw1, rh1, 0, 0, '㉡', { size: 36 }), cell(x1, y1, cw1, rh1, 0, 1, '㉡×4', { size: 36 }), cell(x1, y1, cw1, rh1, 0, 2, '끝자리', { size: 34 }));
    for (i = 0; i < 6; i++) t1.push(cell(x1, y1, cw1, rh1, i + 1, 0, v1[i], { size: 36 }), cell(x1, y1, cw1, rh1, i + 1, 1, p1[i], { size: 36 }), cell(x1, y1, cw1, rh1, i + 1, 2, e1[i], { size: 36, color: i === 5 ? RED : BLUE }));
    t2.push(cell(x2, y2, cw2, rh2, 0, 0, '㉠', { size: 36 }), cell(x2, y2, cw2, rh2, 0, 1, '㉠×4+3', { size: 36 }), cell(x2, y2, cw2, rh2, 0, 2, '이유 · 곱', { size: 32 }));
    for (i = 0; i < 4; i++) t2.push(cell(x2, y2, cw2, rh2, i + 1, 0, a2[i], { size: 36 }), cell(x2, y2, cw2, rh2, i + 1, 1, b2[i], { size: 36 }));
    return { w: 710, h: 422, more: 560, steps: [
      S([U(58, 628, 694), U(105, 10, 162), mid(397, 232, '9', { size: 40, color: RED }), mid(398, 462, '6', { size: 40, color: RED })], grid(x1, y1, cw1, rh1), t1, [box(600, y1, 90, 138, RED), text(30, 662, '9×4=36 → 끝 6, 3이 올라감', { size: 38 })]),
      S(grid(x2, y2, cw2, rh2), t2.slice(0, 2).concat(t2.slice(3, 11))),
      S([slash(cellX(x2, cw2, 1), y2 + 25), slash(cellX(x2, cw2, 1), y2 + 75), slash(cellX(x2, cw2, 3), y2 + 25), slash(cellX(x2, cw2, 3), y2 + 75), cell(x2, y2, cw2, rh2, 0, 2, '이유 · 곱', { size: 32 }), cell(x2, y2, cw2, rh2, 1, 2, '세 자리', { size: 32, color: RED }), cell(x2, y2, cw2, rh2, 3, 2, '㉢=2', { size: 34, color: RED })]),
      [cell(x2, y2, cw2, rh2, 2, 2, '1568', { size: 34 }), cell(x2, y2, cw2, rh2, 4, 2, '3168', { size: 34 }), check(cellX(x2, cw2, 2), y2 + 140 + 30), check(cellX(x2, cw2, 4), y2 + 140 + 30), text(30, 905, '392×4=1568, 792×4=3168  숫자가 겹치지 않음', { size: 36 })],
      [U(150, 581, 668), text(30, 965, '㉢㉣㉤', { size: 44, color: GREEN, sans: true }), text(230, 965, '156', { color: GREEN, size: 46 }), ring('156'), text(400, 965, '316', { color: GREEN, size: 46 }), ring('316')]
    ] };
  })());

  /* u3-m6-5: ㄱㄴ × ㄷㄹ = 1ㅁㅂ1 */
  L.add('u3-m6-5', (function () {
    var x1 = 30, y1 = 405, cw1 = [90, 80, 80, 80, 80, 80, 80], rh1 = [50, 50], tp = ['2', '3', '4', '5', '6', '7'], pr = ['—', '7', '—', '—', '—', '3'], i, t1 = [],
      P = [['23×47=1081', '27×43=1161'], ['23×57=1311', '27×53=1431'], ['23×67=1541', '27×63=1701']];
    t1.push(cell(x1, y1, cw1, rh1, 0, 0, 'ㄴ', { size: 38 }), cell(x1, y1, cw1, rh1, 0, 1, 'ㄹ', { size: 38 }));
    for (i = 0; i < 6; i++) t1.push(cell(x1, y1, cw1, rh1, i + 1, 0, tp[i], { size: 38 }), cell(x1, y1, cw1, rh1, i + 1, 1, pr[i], { size: 38 }));
    return { w: 710, h: 347, more: 648, steps: [
      S([U(340, 396, 424), box(383, 201, 46, 80, RED), U(56, 680, 696), U(104, 12, 150)], link([45, 112], [160, 394], -25), grid(x1, y1, cw1, rh1), t1, [box(x1 + 90 + 80, y1, 80, 100, RED), box(x1 + 90 + 80 * 5, y1, 80, 100, RED), text(30, 558, 'ㄴ×ㄹ의 끝이 1 → 3×7=21', { size: 40 })]),
      [U(340, 234, 258), text(30, 615, 'ㄱ, ㄷ은 2, 4, 5, 6 중에서'), text(30, 672, '둘 다 4 이상 → 40×50=2000 ✗ → 하나는 2', { size: 38, color: RED })],
      [text(30, 745, P[0][0]), text(30, 800, P[1][0]), text(30, 855, P[2][0]), text(380, 745, P[0][1]), text(380, 800, P[1][1]), text(380, 855, P[2][1])],
      S(cross(215, 735, 14), cross(215, 790, 14), cross(565, 735, 14), cross(565, 790, 14), cross(565, 845, 14), [check(215, 840), mid(298, 385, '5', { size: 40, color: RED }), mid(354, 385, '4', { size: 40, color: RED }), text(445, 233, '= 23', { size: 40, color: RED }), text(445, 286, '= 67', { size: 40, color: RED }), U(152, 83, 295), text(30, 915, '2~7만 쓴 식은 1541뿐 → 23×67'), text(30, 975, 'ㅁㅂ =', { size: 46, color: GREEN, sans: true }), text(200, 975, '54', { size: 50, color: GREEN }), ring('54')])
    ] };
  })());

  /* u3-m6-6: 530÷㉠㉡ = ㉠ … ㉡ */
  L.add('u3-m6-6', (function () {
    var x1 = 30, y1 = 535, cw1 = [140, 180, 180, 180], rh1 = [48, 48, 48];
    return { w: 710, h: 162, more: 840, steps: [
      S([U(109, 11, 83), U(109, 532, 691), U(153, 10, 192)], link([47, 116], [205, 260], -25), link([610, 116], [275, 196], 30), [mid(265, 232, '㉠', { size: 44 }), line([[168, 318], [168, 250], [345, 250]], BLUE, { w: 4 }), text(40, 300, '㉠㉡', { size: 46 }), text(190, 300, '530', { gap: 32, size: 46 }), text(190, 365, '㉠㉡×㉠', { size: 40 }), line([[185, 380], [345, 380]], BLUE, { w: 3 }), mid(265, 430, '㉡', { size: 44, color: RED }), text(30, 495, '㉠㉡×㉠+㉡=530', { size: 46, color: RED })]),
      S(grid(x1, y1, cw1, rh1), [cell(x1, y1, cw1, rh1, 0, 0, '㉠', { size: 38 }), cell(x1, y1, cw1, rh1, 0, 1, '㉠㉡×㉠', { size: 34 }), cell(x1, y1, cw1, rh1, 0, 2, '530과', { size: 36 }),
        cell(x1, y1, cw1, rh1, 1, 0, '6', { size: 38 }), cell(x1, y1, cw1, rh1, 2, 0, '7', { size: 38 }), cell(x1, y1, cw1, rh1, 3, 0, '8', { size: 38 }),
        cell(x1, y1, cw1, rh1, 1, 1, '360~414', { size: 36 }), cell(x1, y1, cw1, rh1, 2, 1, '490~553', { size: 36 }), cell(x1, y1, cw1, rh1, 3, 1, '640~', { size: 36 }),
        cell(x1, y1, cw1, rh1, 1, 2, '모자람 ✗', { size: 36 }), cell(x1, y1, cw1, rh1, 2, 2, '가능', { size: 36, color: RED }), cell(x1, y1, cw1, rh1, 3, 2, '넘침 ✗', { size: 36 }), box(x1 + 140 + 180, y1, 180, 144, RED)]),
      [text(30, 745, '7㉡×7+㉡=490+8×㉡=530', { size: 42 }), text(30, 802, '8×㉡=530−490=40', { size: 42 }), text(30, 859, '㉡=40÷8=5', { color: RED, size: 46 })],
      [text(30, 925, '530÷75=7…5 ✓'), text(30, 985, '㉠㉡ =', { size: 46, color: GREEN }), text(200, 985, '75', { size: 50, color: GREEN }), ring('75')]
    ] };
  })());
})(window.LEVELUP_BOARD);
