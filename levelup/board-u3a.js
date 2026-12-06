/* LEVEL UP 판서 — 3단원 개념 이해 1쪽(u3-c1-01 ~ u3-c1-07b) */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, arc = T.arc, line = T.line, dot = T.dot, ring = T.ring, text = T.text, box = T.box;
  function S() { return [].concat.apply([], arguments); }
  function U(y, x0, x1, color) { return line([[x0, y], [x1, y]], color || RED, { w: 6, soft: true }); }
  /* 지문의 밑줄 친 조건에서 풀이 식으로 이어 주는 화살표(휘어진 선) */
  function link(a, b, bend, color) {
    var m = [(a[0] + b[0]) / 2 + (bend || 0), (a[1] + b[1]) / 2], ang = Math.atan2(b[1] - m[1], b[0] - m[0]), c = color || RED, h = 16, f = 0.5;
    return S([{ k: 'path', d: 'M' + a[0] + ' ' + a[1] + 'Q' + m[0] + ' ' + m[1] + ' ' + b[0] + ' ' + b[1], color: c, w: 3, soft: true, ms: 500 + Math.hypot(b[0] - a[0], b[1] - a[1])  },
      line([[b[0] - h * Math.cos(ang - f), b[1] - h * Math.sin(ang - f)], b, [b[0] - h * Math.cos(ang + f), b[1] - h * Math.sin(ang + f)]], c, { w: 3, soft: true })]);
  }
  function mid(x, y, s, o) { return text(x, y, s, Object.assign({ anchor: 'middle' }, o)); }
  /* 칸 n개짜리 줄 */
  function cells(x, y, w, h, n, color) {
    var c = color || BLUE, out = [box(x, y, w * n, h, c)];
    for (var i = 1; i < n; i++) out.push(line([[x + w * i, y], [x + w * i, y + h]], c, { w: 2 }));
    return out;
  }
  /* 칸 안에 글자를 한 자씩(빈칸은 건너뜀), 색 배열은 선택 */
  function put(x, y, w, h, s, size, colors) {
    return s.split('').map(function (ch, i) { return ch === '_' ? null : mid(x + w * i + w / 2, y + h - 12, ch, { size: size || 40, color: colors && colors[i] }); }).filter(Boolean);
  }
  /* 아래로 여는 괄호(막대 아래 길이 표시) */
  function under(x0, x1, y, color) { return line([[x0, y], [x0, y + 10], [x1, y + 10], [x1, y]], color || BLUE, { w: 3 }); }

  /* u3-c1-01: 전체 − 포장한 것 = 남은 것(막대) */
  L.add('u3-c1-01', { w: 701, h: 233, more: 450, steps: [
    S([U(47, 210, 284), U(47, 548, 688)], link([247, 56], [128, 262], -60), [text(30, 290, '전체  15×4660=69900개'), box(30, 305, 640, 40, BLUE), mid(350, 337, '69900개', { size: 34 })]),
    [U(136, 622, 688), U(179, 61, 112), text(30, 410, '2시간 15분=60×2+15=135분')],
    [U(90, 651, 688), U(136, 133, 214), text(30, 466, '1명  27×135=3645개')],
    [U(136, 492, 594), text(30, 522, '18명  3645×18=65610개'), text(30, 574, '(요령) 27×135×18=27×27×9×10=729×90', { size: 38, color: RED }), line([[631, 305], [631, 345]], BLUE, { w: 3 }), under(30, 631, 352)],
    [U(179, 593, 688), U(224, 57, 136), box(631, 305, 39, 40, RED), under(631, 670, 352, RED), text(670, 404, '남은 것', { anchor: 'end', color: RED, size: 34 }), text(30, 640, '69900−65610=4290개', { color: GREEN, size: 46 }), ring('4290개')]
  ] });

  /* u3-c1-02: 한 사람의 하루 차이 → 남녀 26명씩 → 18일 */
  L.add('u3-c1-02', { w: 701, h: 188, more: 470, steps: [
    S([U(90, 268, 335), U(90, 505, 572), U(179, 343, 639)], link([301, 96], [314, 198], 0), [
     text(30, 238, '남자', { size: 36 }), box(100, 205, 530, 40, BLUE), mid(365, 236, '265개', { size: 34 }),
     text(30, 295, '여자', { size: 36 }), box(100, 262, 476, 40, BLUE), mid(338, 293, '238개', { size: 34 }),
     line([[576, 262], [630, 262], [630, 302], [576, 302]], RED, { dash: true, w: 3 }), mid(603, 293, '27', { size: 32, color: RED }),
     text(30, 362, '265−238=27개  (1명, 하루)')]),
    [U(47, 282, 359), text(30, 420, '52÷2=26명씩  (남자 26, 여자 26)'), text(30, 478, '27×26=702개  (하루)')],
    [U(136, 563, 612), text(30, 536, '702×18=14040−1404'), text(30, 594, '=12636개', { color: GREEN, size: 48 }), ring('12636개')]
  ] });

  /* u3-c1-03: 875×72는 (7×125)×(8×9)로 짝 지어 계산 → 터널 + 트럭 = 달린 거리(막대) */
  L.add('u3-c1-03', { w: 701, h: 188, more: 545, steps: [
    S([U(136, 283, 421), text(30, 240, '1분 12초=60+12=72초')], link([352, 142], [100, 197], -30)),
    [U(47, 350, 541), text(30, 296, '875×72=(7×125)×(8×9)'), text(30, 352, '=(7×9)×(125×8)=63×1000'), text(30, 408, '=63000cm=630m')],
    S([U(47, 164, 226), U(90, 568, 688), U(136, 58, 258),
     text(670, 465, '트럭 8m', { anchor: 'end', color: RED, size: 36 }), box(30, 475, 640, 40, BLUE), box(662, 475, 8, 40, RED), mid(340, 506, '터널', { size: 36 }),
     under(30, 670, 523), mid(350, 580, '달린 거리 630m', { size: 38, color: RED }), text(30, 640, '(터널)+8m=630m')], ),
    [text(30, 700, '630−8=622m', { color: GREEN, size: 50 }), ring('622m')]
  ] });

  /* u3-c1-04: 원 둘레 — 마주 보는 두 나무는 반 바퀴 */
  L.add('u3-c1-04', (function () {
    var c = [350, 390], p1 = [250, 390], p2 = [450, 390];
    return { w: 701, h: 188, more: 505, steps: [
      S([U(90, 185, 261), U(90, 380, 475), U(90, 594, 688, BLUE), U(136, 58, 79, BLUE)], link([223, 96], [200, 366], 0), link([428, 96], [480, 364], -60), [arc(c, 100, 0, 180, BLUE), arc(c, 100, 180, 360, BLUE), dot(p1), dot(p2),
       line([p1, p2], BLUE, { dash: true, w: 3 }), text(235, 400, '13번째', { anchor: 'end', size: 36 }), text(465, 400, '49번째', { size: 36 }),
       arc(c, 112, 270, 90, RED), mid(350, 352, '36개', { color: RED, size: 40 }), text(30, 548, '49−13=36개  (반 바퀴)')]),
      [arc(c, 112, 90, 270, RED), mid(350, 450, '36개', { color: RED, size: 40 }), text(30, 604, '36×2=72개  (한 바퀴)')],
      S([U(47, 409, 462), text(470, 312, '간격 1개 45m', { size: 34 }), text(30, 662, '45×72=3240m', { color: GREEN, size: 50 }), ring('3240m')], link([452, 53], [590, 282], 20))
    ] };
  })());

  /* u3-c1-05: 입장료를 방법별로 비교하는 표 */
  L.add('u3-c1-05', (function () {
    var X = [30, 80, 250, 420, 670], R = [450, 500, 600, 700, 850], cx = [165, 335, 545], base = [544, 590, 636];
    function lab(r, s) { return mid(55, R[r] + 58, s, { size: 44 }); }
    function cell(i, r, lines, col) { return lines.map(function (s, k) { return mid(cx[i], R[r] + 44 + k * 46, s, { size: 38, color: col && k === lines.length - 1 ? col : BLUE }); }); }
    var frame = S([box(X[0], R[0], X[4] - X[0], R[4] - R[0], BLUE)],
      [1, 2, 3].map(function (i) { return line([[X[i], R[0]], [X[i], R[4]]], BLUE, { w: 2 }); }),
      [1, 2, 3].map(function (r) { return line([[X[0], R[r]], [X[4], R[r]]], BLUE, { w: 2 }); }),
      [mid(cx[0], 490, '어린이', { size: 38 }), mid(cx[1], 490, '어른', { size: 38 }), mid(cx[2], 490, '합계', { size: 38 })]);
    return { w: 701, h: 436, more: 515, steps: [
      S([U(43, 609, 690), U(86, 135, 210), U(363, 236, 312), U(408, 222, 308)], frame, [lab(1, '가')], cell(0, 1, ['27×500', '13500']), cell(1, 1, ['17×1000', '17000']), cell(2, 1, ['13500+17000', '30500'])),
      S([U(363, 472, 546)], [lab(2, '나')], cell(0, 2, ['27×350', '9450']), cell(1, 2, ['17×1000', '17000']), cell(2, 2, ['9450+17000', '26450'])),
      S([U(408, 472, 546)], [lab(3, '다')], cell(1, 3, ['17+3=20장', '20×750', '15000'])),
      cell(0, 3, ['27−3=24명', '24×350', '8400']),
      [mid(cx[2], R[3] + 44, '8400+15000', { size: 38 }), mid(cx[2], R[3] + 136, '23400', { size: 38 }), box(30, 700, 640, 150, RED), text(30, 912, '가장 싼 방법  23400원', { color: GREEN, size: 48 }), ring('23400원')]
    ] };
  })());

  /* u3-c1-06: (1) 규칙 찾기 (2) 수 카드 (3) 2×5=10 */
  L.add('u3-c1-06', { w: 701, h: 638, more: 340, steps: [
    S([U(90, 66, 400), U(134, 205, 664)], link([233, 96], [95, 150], 0), [
     text(30, 180, '333×299=99567', { size: 36 }), text(30, 226, '3333×299=996567', { size: 36 }), text(30, 272, '33333×299=9966567', { size: 36 }),
     text(450, 180, '6이 0개', { size: 34, color: RED }), text(450, 226, '6이 1개', { size: 34, color: RED }), text(450, 272, '6이 2개', { size: 34, color: RED })]),
    [text(30, 692, '(1) 3이 299개 → 6이 299−3=296개', { size: 40 }), text(30, 748, '9+9+6×296+5+6+7=1812', { color: GREEN, size: 46 }), ring('1812')],
    S([U(319, 63, 208), U(363, 30, 122)], link([135, 325], [155, 408], 0), cells(40, 415, 60, 54, 4), cells(40, 469, 60, 54, 4),
      put(40, 415, 60, 54, '9642', 40, [BLUE, RED, RED, RED]), put(40, 469, 60, 54, '8753', 40), [text(320, 440, '두 수를 가깝게', { size: 34, color: RED })]),
    [text(320, 490, '9642×8753', { size: 44 }), text(320, 540, '=84396426', { color: GREEN, size: 46 }), ring('84396426')],
    [U(585, 69, 204), text(30, 818, '3125=5×5×5×5×5', { size: 40 }), text(380, 818, '32=2×2×2×2×2', { size: 40 }), text(30, 874, '(5×2)×(5×2)×(5×2)×(5×2)×(5×2)', { size: 40 }), text(30, 930, '=10×10×10×10×10=100000', { color: GREEN, size: 46 }), ring('100000')]
  ] });

  /* u3-c1-07: 일의 자리가 되풀이되는 모양 */
  L.add('u3-c1-07', (function () {
    function row(y, lab, digits, rem, n, res) {
      return S([text(30, y + 44, lab, { size: 40 })], cells(80, y, 62, 56, 4), put(80, y, 62, 56, digits, 40),
        [box(80 + 62 * (rem - 1), y, 62, 56, RED), text(350, y + 42, n, { size: 38 }), text(590, y + 42, '→ ' + res, { size: 40, color: RED })]);
    }
    return { w: 701, h: 122, more: 400, steps: [
      S([U(47, 202, 414), U(116, 63, 255, BLUE)], row(150, '2', '2486', 1, '373=4×93+1', '2')),
      S([U(116, 270, 470, BLUE)], row(225, '3', '3971', 2, '374=4×93+2', '9')),
      S([U(116, 485, 682, BLUE)], row(300, '7', '7931', 3, '375=4×93+3', '3')),
      [text(30, 420, '2×9=18 → 일의 자리 8'), text(30, 478, '8×3=24 → 일의 자리 4', { color: GREEN, size: 48 }), ring('4')]
    ] };
  })());

  /* u3-c1-07b: 가장 큰 곱 − 가장 작은 곱 */
  L.add('u3-c1-07b', { w: 701, h: 144, more: 450, steps: [
    S([text(30, 196, '가장 큰 곱', { size: 38 }), U(136, 84, 176, RED)], cells(30, 210, 56, 52, 4), cells(30, 262, 56, 52, 3), put(30, 210, 56, 52, '6531', 40, [RED, BLUE, BLUE, BLUE]), put(30, 262, 56, 52, '742', 40, [RED, BLUE, BLUE])),
    [text(30, 372, '6531×742', { size: 42 }), text(30, 424, '=4846002', { size: 42 })],
    S([text(380, 196, '가장 작은 곱', { size: 38 }), U(136, 260, 379, RED)], cells(380, 210, 56, 52, 4), cells(380, 262, 56, 52, 3), put(380, 210, 56, 52, '2467', 40, [RED, BLUE, BLUE, BLUE]), put(380, 262, 56, 52, '135', 40, [RED, BLUE, BLUE]), [text(380, 372, '2467×135', { size: 42 }), text(380, 424, '=333045', { size: 42 })]),
    [text(30, 500, '4846002−333045=4512957', { color: GREEN, size: 46 }), ring('4512957')]
  ] });
})(window.LEVELUP_BOARD);
