/* LEVEL UP 판서 — 3단원 개념 2 (u3-c2-01 ~ u3-c2-07) */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, arc = T.arc, line = T.line, dot = T.dot, ring = T.ring, text = T.text, box = T.box;
  function flat(a) { return a.reduce(function (r, x) { return r.concat(Array.isArray(x) ? flat(x) : [x]); }, []); }
  function S() { return flat([].slice.call(arguments)); }
  function add(id, b) { b.steps = b.steps.map(flat); L.add(id, b); }
  /* 인쇄된 조건에 긋는 밑줄 */
  function U(y, x0, x1, color) { return line([[x0, y], [x1, y]], color || RED, { w: 6, soft: true }); }
  /* 지문의 밑줄 친 조건에서 풀이 식으로 이어 주는 화살표(휘어진 선) */
  function link(a, b, bend, color) {
    var m = [(a[0] + b[0]) / 2 + (bend || 0), (a[1] + b[1]) / 2], ang = Math.atan2(b[1] - m[1], b[0] - m[0]), c = color || RED, h = 16, f = 0.5;
    return S([{ k: 'path', d: 'M' + a[0] + ' ' + a[1] + 'Q' + m[0] + ' ' + m[1] + ' ' + b[0] + ' ' + b[1], color: c, w: 3, soft: true, ms: 500 + Math.hypot(b[0] - a[0], b[1] - a[1]) },
      line([[b[0] - h * Math.cos(ang - f), b[1] - h * Math.sin(ang - f)], b, [b[0] - h * Math.cos(ang + f), b[1] - h * Math.sin(ang + f)]], c, { w: 3, soft: true })]);
  }
  function mid(x, y, s, o) { return text(x, y, s, Object.assign({ anchor: 'middle' }, o)); }
  /* 여러 줄(눈금)을 한 번에 긋는다 */
  function many(list, color, o) { var a = list.map(function (p) { return line(p, color, o); }); return Object.assign(a[0], { d: a.map(function (x) { return x.d; }).join(''), ms: 500 }); }
  function circ(c, r, color) { return [arc(c, r, 0, 180, color || BLUE, { w: 3 }), arc(c, r, 180, 360, color || BLUE, { w: 3 })]; }
  function cross(x, y, r, color) { return many([[[x - r, y - r], [x + r, y + r]], [[x - r, y + r], [x + r, y - r]]], color || RED, { w: 4 }); }

  /* u3-c2-01: 썩은 배 — 한 개 값을 막대로, 이익이 줄어든 만큼을 막대로 비교 */
  add('u3-c2-01', { w: 701, h: 188, more: 650, steps: [
    S([U(46, 338, 420), U(46, 470, 578), U(91, 165, 262)],
      [text(30, 256, '1개', { size: 38 }), box(105, 222, 352, 44, BLUE), mid(281, 255, '산 값 880원', { size: 34 }), box(457, 222, 88, 44, RED), mid(501, 255, '220', { size: 34, color: RED }),
       line([[105, 278], [105, 292], [545, 292], [545, 278]], RED, { w: 3 }),
       text(30, 345, '528000÷600=880원'), text(30, 405, '880+220=1100원', { color: RED })], link([213, 97], [501, 206], 0)),
    [text(30, 470, '모두 팔면  220×600=132000원')],
    S(circ([60, 540], 24, BLUE), [cross(60, 540, 22, RED), text(105, 553, '썩으면 이익 1100원 ↓', { color: RED }), U(181, 150, 380)]),
    S([U(136, 400, 522), text(30, 628, '다 팔면', { size: 34 }), box(150, 598, 440, 40, BLUE), mid(370, 630, '132000원', { size: 34 }),
       text(30, 690, '실제', { size: 34 }), box(150, 658, 363, 40, BLUE), mid(331, 690, '108900원', { size: 34 }), line([[513, 658], [590, 658], [590, 698], [513, 698]], RED, { dash: true, w: 3 }), mid(551, 690, '23100', { size: 32, color: RED }),
       text(30, 760, '132000−108900=23100원'), text(30, 825, '23100÷1100=21개', { color: GREEN, size: 48 }), ring('21개')])
  ] });

  /* u3-c2-02: 세 봉지 — 막대로 ㉮ ㉯ ㉰를 □로 나타낸다 */
  add('u3-c2-02', (function () {
    var X = 100, u = 36;
    /* ㉯ 한 덩이: □ 세 칸과 50 */
    function grp(x, y, lab) {
      var o = [box(x, y, 160, 40, BLUE), many([[[x + u, y], [x + u, y + 40]], [[x + 2 * u, y], [x + 2 * u, y + 40]]], BLUE, { w: 2 }), box(x + 3 * u, y, 52, 40, RED)];
      if (lab) o.push(mid(x + u / 2, y + 31, '□', { size: 32 }), mid(x + 1.5 * u, y + 31, '□', { size: 32 }), mid(x + 2.5 * u, y + 31, '□', { size: 32 }), mid(x + 3 * u + 26, y + 31, '50', { size: 32, color: RED }));
      return o;
    }
    return { w: 701, h: 190, more: 650, steps: [
      [U(46, 130, 255), text(30, 255, '6kg 100g=6100g')],
      S([U(91, 470, 650), U(136, 455, 630), text(30, 322, '㉮', { size: 38 }), box(X, 285, u, 40, BLUE), mid(X + u / 2, 316, '□', { size: 32 }),
         text(30, 382, '㉯', { size: 38 })], grp(X, 345, true), [text(275, 378, '=□×3+50', { size: 36 }),
         text(30, 442, '㉰', { size: 38 })], grp(X, 405, false), grp(X + 160, 405, false), grp(X + 320, 405, false), [box(X + 480, 405, 52, 40, RED), mid(X + 506, 436, '50', { size: 32, color: RED }), text(X, 492, '=□×9+200', { size: 36 })]),
      [text(30, 560, '□×13+250=6100')],
      [text(30, 622, '□×13=6100−250=5850'), text(30, 684, '□=5850÷13=450g', { color: RED })],
      [text(30, 752, '㉯=450×3+50=1400g'), text(30, 818, '㉰=1400×3+50=4250g', { color: GREEN, size: 46 }), ring('4250g')]
    ] };
  })());

  /* u3-c2-03: 귤 — 450~495 범위 수직선에서 40의 배수−14를 찾는다 */
  add('u3-c2-03', (function () {
    function x(n) { return 60 + (n - 420) * 6; }
    var ay = 440, tk = [];
    for (var n = 420; n <= 520; n += 10) tk.push([[x(n), ay - 8], [x(n), ay + 8]]);
    return { w: 701, h: 269, more: 715, steps: [
      S([U(91, 430, 545), U(136, 115, 240), text(30, 330, '50×9=450   55×9=495'),
       line([[40, ay], [670, ay]], BLUE, { w: 3 }), many(tk, BLUE, { w: 2 }),
       line([[x(450), ay], [x(495), ay]], RED, { w: 9 }), line([[x(450), ay - 14], [x(450), ay + 14]], RED, { w: 4 }), line([[x(495), ay - 14], [x(495), ay + 14]], RED, { w: 4 }),
       mid(x(450), ay + 52, '450', { size: 36 }), mid(x(495), ay + 52, '495', { size: 36 })], link([177, 142], [50, 286], -30), link([450, 100], [225, 286], -150)),
      S([U(180, 380, 455), U(225, 245, 495)],
        [box(60, 520, 100, 50, BLUE), mid(110, 556, '40', { size: 36 }), box(170, 520, 100, 50, BLUE), mid(220, 556, '40', { size: 36 }), box(280, 520, 100, 50, BLUE), mid(330, 556, '40', { size: 36 }),
         mid(412, 556, '· · ·', { size: 36 }), box(450, 520, 72, 50, BLUE), line([[522, 520], [572, 520], [572, 570], [522, 570]], RED, { dash: true, w: 3 }), mid(547, 618, '14 모자람', { size: 34, color: RED }),
         text(30, 690, '(전체)+14 = 40의 배수', { color: RED })]),
      S([mid(x(426), ay - 52, '426', { size: 34 }), mid(x(466), ay - 52, '466', { size: 34, color: RED }), mid(x(506), ay - 52, '506', { size: 34 }),
         line([[x(426), ay - 24], [x(426), ay + 10]], BLUE, { w: 3 }), line([[x(466), ay - 24], [x(466), ay + 10]], RED, { w: 4 }), line([[x(506), ay - 24], [x(506), ay + 10]], BLUE, { w: 3 }),
         cross(x(426), ay + 36, 14, RED), cross(x(506), ay + 36, 14, RED),
         text(30, 760, '40×11−14=426  (450보다 작다)', { size: 38 }), text(30, 820, '40×12−14=466  (범위 안)', { size: 38, color: RED }), text(30, 880, '40×13−14=506  (495보다 크다)', { size: 38 })]),
      [text(30, 945, '귤은 모두 466개', { color: GREEN, size: 48 }), ring('466개')]
    ] };
  })());

  /* u3-c2-04: 찢어진 나눗셈 — 가려진 □를 쓰고 936~971 수직선에서 일의 자리가 6인 수를 찾는다 */
  add('u3-c2-04', (function () {
    function x(n) { return 140 + (n - 936) * 13.33; }
    var ay = 520, tk = [], n;
    for (n = 936; n <= 971; n++) tk.push([[x(n), ay - 7], [x(n), ay + 7]]);
    return { w: 701, h: 238, more: 650, steps: [
      S([U(47, 490, 690), box(102, 162, 40, 46, RED), box(548, 162, 40, 46, RED), text(30, 300, '36×26=936'), text(30, 360, '나누어지는 수=936+나머지', { size: 40 })], ),
      [text(30, 430, '나머지는 36보다 작다  0~35', { color: RED, size: 40 }), line([[60, ay], [650, ay]], BLUE, { w: 3 }), many(tk, BLUE, { w: 2 }), line([[x(936), ay], [x(971), ay]], RED, { w: 9 }),
       mid(x(936), ay - 28, '936', { size: 36 }), mid(x(971), ay - 28, '971', { size: 36 })],
      [box(166, 158, 38, 50, RED), dot([x(936), ay]), dot([x(946), ay]), dot([x(956), ay]), dot([x(966), ay]), mid(x(946), ay + 50, '946', { size: 36 }), mid(x(956), ay + 50, '956', { size: 36 }), mid(x(966), ay + 50, '966', { size: 36 }), text(30, 640, '일의 자리가 6인 수', { size: 40 })],
      [text(30, 705, '나머지  0, 10, 20, 30  (36보다 작다)', { size: 38 }), text(30, 775, '나누어지는 수', { size: 40, color: RED }),
       text(30, 840, '936', { size: 50, color: GREEN }), ring('936'), text(190, 840, '946', { size: 50, color: GREEN }), ring('946'), text(350, 840, '956', { size: 50, color: GREEN }), ring('956'), text(510, 840, '966', { size: 50, color: GREEN }), ring('966')]
    ] };
  })());

  /* u3-c2-04b: 과일 — 사과·귤 한 묶음 4000원과 모두 배일 때를 막대로 비교 */
  add('u3-c2-04b', (function () {
    var i, a = [], g = [];
    for (i = 0; i < 5; i++) a.push(circ([150 + i * 36, 392], 14, BLUE));
    for (i = 0; i < 2; i++) g.push(circ([150 + i * 52, 332], 20, BLUE));
    return { w: 701, h: 273, more: 700, steps: [
      S([U(44, 318, 500), U(44, 535, 695), U(89, 60, 155), U(89, 170, 440)], g, a, [circ([150, 450], 24, BLUE),
         text(30, 342, '사과', { size: 38 }), text(30, 402, '귤', { size: 38 }), text(30, 462, '배', { size: 38 }),
         text(350, 342, '2000÷2=1000원', { size: 36 }), text(350, 402, '2000÷5=400원', { size: 36 }), text(350, 462, '1개 2000원', { size: 36 })], link([615, 50], [385, 298], 20), link([305, 95], [262, 368], -30)),
      S([box(30, 500, 360, 56, RED), circ([70, 528], 14, BLUE), circ([110, 528], 14, BLUE), circ([160, 528], 10, BLUE), circ([186, 528], 10, BLUE), circ([212, 528], 10, BLUE), circ([238, 528], 10, BLUE), circ([264, 528], 10, BLUE),
         text(410, 540, '2+5=7개', { size: 38, color: RED }), text(30, 600, '2000+2000=4000원', { size: 38, color: RED })]),
      [U(178, 170, 230), U(222, 110, 262),
       text(30, 672, '모두 배', { size: 34 }), box(150, 642, 440, 40, BLUE), mid(370, 674, '2000×55=110000', { size: 32 }),
       text(30, 732, '실제', { size: 34 }), box(150, 702, 240, 40, BLUE), mid(270, 734, '60000원', { size: 34 }), line([[390, 702], [590, 702], [590, 742], [390, 742]], RED, { dash: true, w: 3 }), mid(490, 734, '50000원', { size: 34, color: RED })],
      [text(30, 800, '14000−4000=10000원씩 줄어듦', { size: 38 }), text(30, 860, '50000÷10000=5묶음', { color: RED })],
      [text(30, 928, '사과  2×5=10개', { color: GREEN, size: 48 }), ring('10개')]
    ] };
  })());

  /* u3-c2-05: 사과 따기 — 쉬지 않은 것으로 바꾸고 66개씩 6칸으로 나눈다 */
  add('u3-c2-05', (function () {
    var i, c = [];
    for (i = 0; i < 6; i++) c.push(box(60 + i * 90, 640, 90, 52, BLUE), mid(105 + i * 90, 676, '66', { size: 36 }));
    return { w: 701, h: 319, more: 690, steps: [
      S([U(177, 485, 690), text(30, 380, '1시간', { size: 36 }), box(130, 345, 110, 50, BLUE), mid(185, 380, '10개', { size: 34 }), box(240, 345, 110, 50, BLUE), mid(295, 380, '10개', { size: 34 }), box(350, 345, 110, 50, RED), mid(405, 380, '쉼', { size: 34, color: RED }),
       line([[352, 392], [458, 348]], RED, { w: 3, soft: true }), mid(185, 424, '20분', { size: 32 }), mid(295, 424, '20분', { size: 32 }), mid(405, 424, '20분', { size: 32, color: RED }), text(30, 490, '30÷3=10개', { color: RED })], link([588, 183], [440, 332], 30)),
      [U(267, 270, 390), text(30, 552, '386+10=396개')],
      S([U(89, 155, 235), U(89, 365, 445), text(30, 618, '30+36=66개')], c, [line([[60, 706], [60, 720], [600, 720], [600, 706]], RED, { w: 3 }), text(30, 780, '396÷66=6시간', { color: RED })]),
      [text(30, 842, '영주  36×6=216개'), text(30, 900, '슬기  30×6−10=170개')],
      [text(30, 960, '216−170=46개', { color: GREEN, size: 50 }), ring('46개')]
    ] };
  })());

  /* u3-c2-06: 600~699 곱 — 7, 8, 9별 개수 표와 겹친 수 */
  add('u3-c2-06', (function () {
    var cx = [30, 150, 330, 540, 670];
    function row(y, a, b, c, d) { return [mid(90, y, a, { size: 42 }), mid(240, y, b, { size: 40 }), mid(435, y, c, { size: 40 }), mid(605, y, d, { size: 40, color: RED })]; }
    return { w: 701, h: 132, more: 790, steps: [
      S([U(41, 62, 250), text(30, 200, '6×99=594 → 600보다 작다', { size: 40 }), text(30, 262, '곱할 수는  7, 8, 9', { color: RED })], link([156, 47], [240, 158], -30)),
      S([box(30, 300, 640, 215, BLUE), line([[30, 350], [670, 350]], BLUE, { w: 2 }), line([[30, 405], [670, 405]], BLUE, { w: 2 }), line([[30, 460], [670, 460]], BLUE, { w: 2 }),
         line([[150, 300], [150, 515]], BLUE, { w: 2 }), line([[330, 300], [330, 515]], BLUE, { w: 2 }), line([[540, 300], [540, 515]], BLUE, { w: 2 }),
         mid(90, 338, '곱할 수', { size: 32 }), mid(240, 338, '두 자리 수', { size: 34 }), mid(435, 338, '곱', { size: 36 }), mid(605, 338, '개수', { size: 36 })], row(392, '7', '86~99', '602~693', '14개')),
      S(row(447, '8', '75~87', '600~696', '13개'), row(502, '9', '67~77', '603~693', '11개')),
      S([text(30, 585, '14+13+11=38개'), text(30, 645, '두 번 센 수', { color: RED }),
         text(30, 705, '7과 8', { size: 38 }), box(190, 668, 90, 50, RED), mid(235, 704, '616', { size: 36 }), box(290, 668, 90, 50, RED), mid(335, 704, '672', { size: 36 }),
         text(30, 765, '7과 9', { size: 38 }), box(190, 728, 90, 50, RED), mid(235, 764, '630', { size: 36 }), box(290, 728, 90, 50, RED), mid(335, 764, '693', { size: 36 }),
         text(30, 825, '8과 9', { size: 38 }), box(190, 788, 90, 50, RED), mid(235, 824, '648', { size: 36 }),
         line([[410, 670], [425, 670], [425, 838], [410, 838]], RED, { w: 3 }), text(445, 765, '5개', { color: RED, size: 44 })]),
      [text(30, 905, '38−5=33개', { color: GREEN, size: 50 }), ring('33개')]
    ] };
  })());

  /* u3-c2-07: 810 이상 820 미만에서 자리 수의 합이 12 */
  add('u3-c2-07', (function () {
    function x(n) { return 40 + (n - 805) * 31; }
    var ay = 480, tk = [], n;
    for (n = 805; n <= 825; n++) tk.push([[x(n), ay - (n % 10 === 0 ? 14 : 8)], [x(n), ay + (n % 10 === 0 ? 14 : 8)]]);
    return { w: 701, h: 256, more: 645, steps: [
      S([U(153, 193, 560), text(30, 320, '81×10=810 이상', { size: 42 }), line([[40, ay], [670, ay]], BLUE, { w: 3 }), many(tk, BLUE, { w: 2 }), line([[x(810), 425], [655, 425]], RED, { w: 7 }), line([[640, 413], [655, 425], [640, 437]], RED, { w: 5 }), dot([x(810), 425], RED),
       mid(x(810), ay + 52, '810', { size: 36 })], link([192, 160], [46, 288], -25)),
      [U(203, 135, 555), text(30, 382, '82×10=820보다 작다', { size: 42 }), line([[x(820), 450], [48, 450]], BLUE, { w: 7 }), line([[62, 438], [48, 450], [62, 462]], BLUE, { w: 5 }), circ([x(820), 450], 9, BLUE), mid(x(820), ay + 52, '820', { size: 36 })],
      [U(242, 60, 340), text(30, 585, '81□ : 8+1+□=12', { size: 44 }), text(30, 647, '□=12−9=3', { color: RED }), dot([x(813), ay], RED), mid(x(813), ay + 52, '813', { size: 36, color: RED })],
      [text(30, 720, '813÷81=10…3', { size: 42 }), text(30, 780, '813÷82=9…75', { size: 42 }), text(30, 850, '구하는 수  813', { color: GREEN, size: 50 }), ring('813')]
    ] };
  })());
})(window.LEVELUP_BOARD);
