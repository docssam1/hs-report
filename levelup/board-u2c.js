/* LEVEL UP 판서 — 2단원 미션 u2-m4 · u2-m5 · u2-m6 (18문제) */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, at = T.at, dir = T.dir, line = T.line, arc = T.arc, wedge = T.wedge, dot = T.dot, ring = T.ring, text = T.text, hop = T.hop, box = T.box;
  function mid(x, y, s, o) { return text(x, y, s, Object.assign({ anchor: 'middle' }, o)); }
  /* 여러 선을 한 번에 긋는다(시계 눈금, 표의 칸) */
  function many(list, color, o) { var a = list.map(function (p) { return line(p, color, o); }); return Object.assign(a[0], { d: a.map(function (x) { return x.d; }).join(''), ms: 500 }); }
  /* 손으로 그린 시계판: 눈금 n개 */
  function face(c, r, n) {
    var t = []; for (var i = 0; i < n; i++) t.push([at(c, r, i * 360 / n), at(c, r - (i ? 8 : 14), i * 360 / n)]);
    return [arc(c, r, 0, 180, BLUE, { w: 3 }), arc(c, r, 180, 0, BLUE, { w: 3 }), many(t, BLUE, { w: 3 })];
  }
  function hour(c, r, deg) { return line([c, at(c, r * 0.55, deg)], RED, { w: 8 }); }
  function minute(c, r, deg) { return line([c, at(c, r * 0.85, deg)], BLUE, { w: 5 }); }
  /* 띠그림 한 칸 */
  function seg(x, y, w, h, s, color, size) { return [box(x, y, w, h, color || BLUE), mid(x + w / 2, y + h - 11, s, { size: size || 38, color: color || BLUE })]; }
  function cat() { return [].concat.apply([], arguments); }

  /* u2-m4-1: 직사각형을 두 번 접기 */
  L.add('u2-m4-1', (function () {
    var a = [291, 172], v = [381, 281], c = [525, 281], up = dir(v, [479, 164]), va = dir(v, a), down = dir(v, [480, 399]);
    return { w: 698, h: 414, more: 122, steps: [
      [line([a, [345, 172]], RED, { dash: true }), wedge(a, 50, 90, dir(a, c), RED), text(296, 150, '25°', { size: 34, color: RED })],
      [line([a, c], RED, { w: 6, soft: true }), wedge(c, 62, 270, dir(c, a), RED), text(486, 312, '25°', { size: 34, color: RED })],
      [line([v, a, c, v], BLUE, { w: 6, soft: true }), arc(v, 38, va, 90, BLUE), text(30, 345, '180°−25°−25°=130°')],
      [wedge(v, 34, 270, va, GREEN), text(292, 273, '50°', { size: 34, color: GREEN }), text(30, 398, '180°−130°=50°')],
      [wedge(v, 34, 90, down, GREEN), text(420, 312, '50°', { size: 34, color: GREEN }), wedge(v, 34, up, 90, GREEN), text(411, 274, '50°', { size: 34, color: GREEN }), text(30, 451, '맞꼭지각 50°   접은 각 50°')],
      [text(30, 508, '㉠=180°−50°−50°=80°', { color: GREEN, size: 50 }), ring('80°')]
    ] };
  })());

  /* u2-m4-2: 두 밑각의 이등분선 */
  L.add('u2-m4-2', (function () {
    var g = [345.4, 207.7], n = [192.5, 417], d = [491.5, 418.8], s = [344.8, 325], b = [340.9, 392.6];
    return { w: 698, h: 443, more: 300, steps: [
      [line([n, d], BLUE, { dash: true }), arc(n, 52, dir(n, g), 90), arc(d, 52, 270, dir(d, g)), text(30, 500, 'ㄴ의 각+ㄷ의 각=180°−70°=110°')],
      [wedge(b, 24, dir(b, d), dir(b, n), RED), mid(341, 448, '160°', { size: 34, color: RED }), wedge(n, 100, dir(n, b), 90, RED), wedge(d, 100, 270, dir(d, b), RED), text(30, 553, '아래 두 각=180°−160°=20°', { color: RED })],
      [wedge(n, 76, dir(n, s), dir(n, b)), wedge(d, 76, dir(d, b), dir(d, s)), text(30, 606, '110°−20°=90°'), text(290, 606, '반쪽 두 각=90°÷2=45°')],
      [line([n, s, d, n], GREEN, { w: 6, soft: true }), text(30, 659, '45°+20°=65°')],
      [wedge(s, 34, dir(s, d), dir(s, n), GREEN), text(30, 716, '각 ㄴㅅㄷ=180°−65°=115°', { color: GREEN, size: 50 }), ring('115°')]
    ] };
  })());

  /* u2-m4-3: 두 각의 이등분선, 바깥각 두 가지로 쓰기. 띠그림은 1°를 7칸으로 */
  L.add('u2-m4-3', (function () {
    var g = [263.7, 285.2], m = [345.9, 231.7], r = [441.2, 209.4], n = [197.5, 487.2], d = [449.9, 488], b = [295, 319.3], s = [320.4, 346.8], X = 60;
    var ng = dir(n, g), nm = dir(n, m), nr = dir(n, r), dg = dir(d, g), dm = dir(d, m), dr = dir(d, r);
    function put(v, rr, deg, t) { var p = at(v, rr, deg); return mid(p[0], p[1] + 8, t, { size: 34 }); }
    return { w: 698, h: 518, more: 400, steps: [
      [arc(n, 84, ng, nm), arc(n, 92, nm, nr), put(n, 122, (ng + nm) / 2, 'a'), put(n, 122, (nm + nr) / 2 + 0.5, 'a'), arc(d, 54, dg, dm), arc(d, 60, dg, dm), arc(d, 66, dm, dr), arc(d, 72, dm, dr), put(d, 88, (dg + dm) / 2, 'b'), put(d, 96, (dm + dr) / 2, 'b')],
      cat([wedge(s, 30, dir(s, g), dir(s, r), RED), text(480, 340, 'ㅅ에서 같은 각', { size: 38, color: RED }), text(490, 420, '2a+61°', { size: 36 }), text(490, 466, '=2b+43°', { size: 36 })], seg(X, 540, 427, 42, '61°'), seg(X + 427, 540, 80.5, 42, 'a'), seg(X + 507.5, 540, 80.5, 42, 'a'), seg(X, 582, 301, 42, '43°'), seg(X + 301, 582, 143.5, 42, 'b'), seg(X + 444.5, 582, 143.5, 42, 'b')),
      [text(60, 672, '61°−43°=18°'), text(285, 672, '18°÷2=9°'), text(480, 672, 'b=a+9°', { color: RED })],
      cat([wedge(b, 28, dir(b, d), dir(b, n), GREEN), text(480, 400, 'ㅂ에서 같은 각', { size: 38, color: GREEN })], seg(X, 696, 427, 42, '61°'), seg(X + 427, 696, 80.5, 42, 'a'), seg(X, 738, 364, 42, '㉠'), seg(X + 364, 738, 143.5, 42, 'b')),
      cat(seg(X, 780, 364, 42, '㉠', RED), seg(X + 364, 780, 63, 42, '9°', RED, 36), seg(X + 427, 780, 80.5, 42, 'a', RED), [text(60, 886, '㉠=61°−9°=52°', { color: GREEN, size: 50 }), ring('52°')])
    ] };
  })());

  /* u2-m4-4: 삼각자를 50° 돌리기 */
  L.add('u2-m4-4', (function () {
    var g = [429.4, 69], d = [565.5, 305.7], r = [658.5, 52.5], dg = dir(d, g), dr = dir(d, r);
    return { w: 698, h: 342, more: 182, steps: [
      [wedge(d, 46, 270, dg), text(474, 299, '60°', { size: 34 }), text(30, 392, '180°−90°−30°=60°')],
      [line([d, g], RED, { w: 6, soft: true }), line([d, r], RED, { w: 6, soft: true }), arc(d, 66, dg, dr, RED), line([[566, 240], [612, 240]], RED, { w: 3 }), text(618, 252, '50°', { size: 38, color: RED }), text(30, 445, '돌린 각  50°', { color: RED })],
      [arc(d, 34, 270, dr, GREEN, { w: 6 }), text(30, 503, '각 ㄴㄷㄹ=60°+50°=110°', { color: GREEN, size: 50 }), ring('110°')]
    ] };
  })());

  /* u2-m4-5: 테이프를 두 번 접기. 아래에 접은 곳을 크게 그린다 */
  L.add('u2-m4-5', (function () {
    var p = [437.3, 264.3], g = [415.5, 390], q = [589.3, 390.2], u = [170, 620], w = [520, 620];
    function fold(v, a) {
      var s = String(a) + '°', e = 180 - 2 * a, x = at(v, 84, 270 + a / 2), y = at(v, 92, 270 + a * 1.5), z = at(v, 84, 90 - e / 2);
      return [line([v, at(v, 135, 270)], BLUE, { dash: true }), line([v, at(v, 135, 90)]), line([v, at(v, 112, 270 + a)], BLUE, { w: 6 }), line([v, at(v, 128, 270 + 2 * a)]),
        wedge(v, 44, 270, 270 + a), mid(x[0], x[1] + 12, s, { size: 36 }), wedge(v, 44, 270 + a, 270 + 2 * a), mid(y[0], y[1] + 12, s, { size: 36 }), wedge(v, 44, 270 + 2 * a, 90, RED), mid(z[0], z[1] + 12, e + '°', { size: 36, color: RED })];
    }
    return { w: 698, h: 461, more: 300, steps: [
      cat(fold(u, 50), [text(50, 670, '180°−50°×2=80°'), wedge(g, 26, dir(g, p), 90, RED), text(425, 358, '80°', { size: 34, color: RED })]),
      cat(fold(w, 60), [text(400, 670, '180°−60°×2=60°'), wedge(p, 26, dir(p, q), dir(p, g), RED), text(439, 316, '60°', { size: 34, color: RED })]),
      [line([p, g, q, p], RED, { w: 7, soft: true })],
      [wedge(q, 44, 270, dir(q, p), GREEN), text(50, 733, '㉮=180°−80°−60°=40°', { color: GREEN, size: 50 }), ring('40°')]
    ] };
  })());

  /* u2-m4-6: 정사각형 종이 접기 */
  L.add('u2-m4-6', (function () {
    var p = [269.8, 176.2], l = [181.9, 341.8], q = [372.7, 441.8], r = [429.1, 441.4], pl = dir(p, l), pr = dir(p, r), m = dir(l, p), k = dir(l, q);
    return { w: 698, h: 485, more: 80, steps: [
      [line([p, [400, 176]], BLUE, { dash: true }), text(430, 215, '180°−62°=118°'), wedge(p, 38, 90, pr), wedge(p, 38, pr, pl), text(430, 268, '118°÷2=59°'), mid(330, 214, '59°', { size: 36 }), mid(268, 250, '59°', { size: 36 })],
      [line([p, l, q, r, p], RED, { w: 7, soft: true })],
      [wedge(p, 38, pr, pl, RED), line([at(l, 16, m), [at(l, 16, m)[0] + at(l, 16, k)[0] - l[0], at(l, 16, m)[1] + at(l, 16, k)[1] - l[1]], at(l, 16, k)], RED), text(210, 345, '90°', { size: 36, color: RED }), wedge(r, 30, 270, dir(r, p), RED)],
      [arc(q, 24, dir(q, l), 90, GREEN, { w: 5 }), text(30, 537, '㉠=360°−59°−90°−59°=152°', { color: GREEN, size: 50 }), ring('152°')]
    ] };
  })());

  /* u2-m5-1: 8시 19분, 1시 46분 */
  L.add('u2-m5-1', (function () {
    var a = [150, 296], b = [150, 630], R = 100;
    return { w: 698, h: 483, more: 287, steps: [
      cat(face(a, R, 12), [mid(150, 188, '12', { size: 34 }), hour(a, R, 249.5), minute(a, R, 114), arc(a, 26, 0, 249.5, RED), text(300, 205, '시침  8×30°+19×0.5°', { color: RED }), text(385, 258, '=249.5°', { color: RED }), arc(a, 40, 0, 114), text(300, 311, '분침  19×6°=114°')]),
      [wedge(a, 72, 114, 249.5, GREEN), text(300, 378, '249.5°−114°=135.5°', { color: GREEN, size: 48 }), ring('135.5°')],
      cat(face(b, R, 12), [mid(150, 522, '12', { size: 34 }), hour(b, R, 53), minute(b, R, 276), arc(b, 26, 0, 53, RED), text(300, 540, '시침  30°+46×0.5°=53°', { color: RED }), arc(b, 40, 0, 276), text(300, 593, '분침  46×6°=276°')]),
      [text(300, 660, '276°−53°=223°'), wedge(b, 72, 276, 53, GREEN), text(300, 725, '360°−223°=137°', { color: GREEN, size: 48 }), ring('137°')]
    ] };
  })());

  /* u2-m5-2: 여섯 시각 가운데 둔각 찾기 */
  L.add('u2-m5-2', (function () {
    function cell(i, name, h, m, e1, e2, big) {
      var x = 24 + (i % 3) * 226, y = i < 3 ? 402 : 652, c = [x + 82, y], lo = (m - h + 360) % 360 < 180, col = big ? GREEN : BLUE;
      var out = cat([text(x, y - 34, name, { size: 40 })], face(c, 58, 12), [hour(c, 58, h), minute(c, 58, m), wedge(c, 40, lo ? h : m, lo ? m : h, big ? GREEN : RED), text(x + 4, y + 102, e1, { size: 38 })]);
      if (e2) out.push(text(x + 4, y + 146, e2, { size: 38 }));
      out.push(text(x + 148, y + 14, big ? '둔각' : '예각', { size: 38, color: big ? GREEN : RED }));
      return out;
    }
    return { w: 698, h: 320, more: 580, steps: [
      cell(0, '㉠', 305, 60, '305°−60°=245°', '360°−245°=115°', true),
      cell(1, '㉡', 105, 180, '180°−105°=75°', '', false),
      cell(2, '㉢', 140, 240, '240°−140°=100°', '', true),
      cell(3, '㉣', 204, 288, '288°−204°=84°', '', false),
      cell(4, '㉤', 336, 72, '336°−72°=264°', '360°−264°=96°', true),
      cat(cell(5, '㉥', 253, 156, '253°−156°=97°', '', true), [text(60, 868, '둔각', { color: GREEN, size: 50 })], ['㉠', '㉢', '㉤', '㉥'].reduce(function (o, s, i) { return o.concat([text(220 + i * 100, 868, s, { color: GREEN, size: 50 }), ring(s)]); }, []))
    ] };
  })());

  /* u2-m5-3: 3시 40분부터 5시 10분까지 시침이 움직인 각 */
  L.add('u2-m5-3', (function () {
    var c = [560, 570], R = 92, X = [30, 150, 320, 490, 660], Y = [185, 243, 301];
    function cell(i, j, s, col) { return mid((X[i] + X[i + 1]) / 2, Y[j] + 43, s, { color: col }); }
    return { w: 698, h: 158, more: 535, steps: [
      [many([[[X[0], Y[0]], [X[4], Y[0]], [X[4], Y[2]], [X[0], Y[2]], [X[0], Y[0]]], [[X[0], Y[1]], [X[4], Y[1]]], [[X[1], Y[0]], [X[1], Y[2]]], [[X[2], Y[0]], [X[2], Y[2]]], [[X[3], Y[0]], [X[3], Y[2]]]], BLUE, { w: 3 }), cell(0, 0, '시간'), cell(0, 1, '시침'), cell(1, 0, '60분'), cell(1, 1, '30°'), cell(2, 0, '1분', RED), cell(2, 1, '0.5°', RED)],
      [line([[466, 52], [690, 52]], RED, { w: 6, soft: true }), line([[8, 102], [200, 102]], RED, { w: 6, soft: true }), line([[70, 410], [610, 410]], BLUE, { w: 3 }), hop([90, 410], [410, 410], 34), hop([410, 410], [570, 410], 34), mid(250, 366, '1시간', { size: 38 }), mid(490, 366, '30분', { size: 38 }), mid(90, 450, '3시 40분', { size: 38 }), mid(410, 450, '4시 40분', { size: 38 }), mid(570, 450, '5시 10분', { size: 38 }), text(30, 530, '60분+30분=90분', { color: RED }), cell(3, 0, '90분', RED)],
      cat(face(c, R, 12), [line([c, at(c, R * 0.6, 110)], RED, { dash: true }), hour(c, R, 155), wedge(c, 66, 110, 155, RED), text(30, 612, '90×0.5°=45°', { color: GREEN, size: 50 }), ring('45°')])
    ] };
  })());

  /* u2-m5-4: 시계 가와 나 */
  L.add('u2-m5-4', (function () {
    var a = [190.5, 397], b = [531, 401.5], Y = 668;
    function X(h) { return 60 + (h - 3) * 112; }
    return { w: 698, h: 524, more: 375, steps: [
      [line([a, [190.5, 320]], BLUE, { w: 7, soft: true }), line([a, [238, 397]], RED, { w: 8, soft: true }), mid(190, 566, '3시', { color: RED })],
      [line([b, at(b, 78, 120)], BLUE, { w: 7, soft: true }), line([b, at(b, 46, 220.5)], RED, { w: 8, soft: true }), mid(531, 566, '7시 20분', { color: RED })],
      [line([[40, Y], [570, Y]], BLUE, { w: 3 }), hop([X(3), Y], [X(4), Y], 24), hop([X(4), Y], [X(5), Y], 24), hop([X(5), Y], [X(6), Y], 24), hop([X(6), Y], [X(7), Y], 24), mid(X(5), 634, '4시간', { size: 38 }), hop([X(7), Y], [X(7) + 37, Y], 18, RED), text(X(7) + 4, 634, '20분', { size: 38, color: RED }), mid(X(3), 708, '3시', { size: 36 }), mid(X(4), 708, '4시', { size: 36 }), mid(X(5), 708, '5시', { size: 36 }), mid(X(6), 708, '6시', { size: 36 }), mid(X(7) - 6, 708, '7시', { size: 36 }), text(X(7) + 28, 708, '7시 20분', { size: 36, color: RED }), text(40, 762, '4×60+20=260(분)')],
      [line([b, at(b, 56, 90)], RED, { dash: true }), wedge(b, 56, 90, 220.5, RED), text(40, 818, '시침  260×0.5°=130°', { color: GREEN, size: 48 }), ring('130°'), text(40, 874, '분침  260×6°=1560°', { color: GREEN, size: 48 }), ring('1560°')]
    ] };
  })());

  /* u2-m5-5: 1시 15분에서 긴바늘이 1260° 움직인 뒤 */
  L.add('u2-m5-5', (function () {
    var c = [140, 518], R = 100, Y = 310;
    function X(k) { return 80 + k * 140; }
    return { w: 698, h: 153, more: 492, steps: [
      [line([[8, 102], [92, 102]], RED, { w: 6, soft: true }), text(30, 208, '1260°÷6°=210(분)'), text(330, 208, '210분=3시간 30분', { color: RED })],
      [line([[350, 52], [530, 52]], RED, { w: 6, soft: true }), line([[50, Y], [610, Y]], BLUE, { w: 3 }), hop([X(0), Y], [X(1), Y], 28), hop([X(1), Y], [X(2), Y], 28), hop([X(2), Y], [X(3), Y], 28), mid(X(1.5), 270, '3시간', { size: 38 }), hop([X(3), Y], [X(3.5), Y], 22), mid(X(3.25), 270, '30분', { size: 38 }), mid(X(0), 352, '1시 15분', { size: 38 }), mid(X(3) - 22, 352, '4시 15분', { size: 38 }), mid(X(3.5) + 22, 352, '4시 45분', { size: 38, color: RED })],
      cat(face(c, R, 12), [mid(140, 411, '12', { size: 34 }), hour(c, R, 142.5), minute(c, R, 270), arc(c, 26, 0, 142.5, RED), text(285, 440, '시침  120°+22.5°=142.5°', { color: RED }), arc(c, 40, 0, 270), text(285, 497, '분침  45×6°=270°')]),
      [wedge(c, 72, 142.5, 270, GREEN), text(285, 572, '270°−142.5°=127.5°', { color: GREEN, size: 50 }), ring('127.5°')]
    ] };
  })());

  /* u2-m5-6: 긴바늘이 220° 더 움직였다 */
  L.add('u2-m5-6', (function () {
    var Y = 570;
    return { w: 698, h: 211, more: 470, steps: [
      cat([text(30, 262, '1분 동안'), text(40, 318, '분침')], seg(130, 284, 504, 44, '6°'), [text(40, 372, '시침', { color: RED }), box(130, 338, 42, 44, RED), mid(151, 418, '0.5°', { size: 36, color: RED })], [line([[172, 360], [634, 360]], RED, { dash: true }), mid(403, 408, '분침이 5.5° 더', { size: 40, color: RED })]),
      [line([[272, 102], [480, 102]], RED, { w: 6, soft: true }), text(30, 482, '220°×2÷11=440÷11=40(분)')],
      [line([[402, 148], [532, 148]], RED, { w: 6, soft: true }), line([[90, Y], [610, Y]], BLUE, { w: 3 }), dot([530, Y]), mid(530, Y + 42, '4시 40분', { size: 38 }), hop([530, Y], [170, Y], 34, RED), mid(350, Y - 10, '40분 전', { size: 38, color: RED }), dot([170, Y], RED), text(30, 656, '시작  4시 40분−40분=4시', { color: GREEN, size: 50 }), ring('4시')]
    ] };
  })());

  /* u2-m6-1: 숫자 없는 시계. 점선이 12 쪽 */
  L.add('u2-m6-1', (function () {
    var c = [550, 141.5], z = 120.5, h = 142.6, m = 30.2;
    return { w: 698, h: 278, more: 196, steps: [
      [line([c, [667, 211]], RED, { w: 6, soft: true }), text(652, 250, '12', { color: RED, size: 40 }), wedge(c, 60, z, h, RED), text(30, 325, '22.5°÷0.5°=45(분)')],
      [text(30, 386, '12시 45분', { color: GREEN, size: 50 }), ring('12시 45분')],
      [arc(c, 76, z, m), mid(498, 155, '270°', { size: 40 }), text(30, 446, '확인  분침 45×6°=270°')]
    ] };
  })());

  /* u2-m6-2: 2시와 3시 사이, 반대 방향 */
  L.add('u2-m6-2', (function () {
    var c = [338.3, 366], h = 60 + 240 / 11, m = 240 / 5.5 * 6, Y = 790;
    return { w: 698, h: 500, more: 365, steps: [
      [line([c, at(c, 62, 60)], RED, { dash: true, w: 6 }), line([c, at(c, 66, 0)], BLUE, { dash: true }), arc(c, 30, 0, 60, RED), text(480, 300, '2시 정각', { size: 40 }), text(480, 352, '시침 60°', { color: RED, size: 40 }), text(480, 404, '분침 0°', { size: 40 })],
      cat([line([c, at(c, 56, h)], RED, { w: 8 }), line([c, at(c, 96, m)], BLUE, { w: 5 }), arc(c, 44, h, m, GREEN), mid(338, 403, '180°', { size: 34, color: GREEN })], seg(60, 520, 140, 46, '60°', RED), seg(200, 520, 420, 46, '180°', GREEN), [mid(130, 604, '따라잡기', { size: 36, color: RED }), mid(410, 604, '앞서기', { size: 36, color: GREEN }), text(60, 660, '60°+180°=240°')]),
      [text(350, 660, '6°−0.5°=5.5°'), text(60, 716, '240°×2÷11=480÷11=43.6…')],
      [line([[60, Y], [390, Y]], BLUE, { w: 3 }), many([[[90, Y - 10], [90, Y + 10]], [[360, Y - 10], [360, Y + 10]]], BLUE), mid(90, Y + 46, '43분', { size: 38 }), mid(360, Y + 46, '44분', { size: 38 }), dot([252, Y], RED), mid(252, Y - 16, '43.6…', { size: 36, color: RED }), text(470, Y + 16, '□=43', { color: GREEN, size: 50 }), ring('43')]
    ] };
  })());

  /* u2-m6-3: 7시와 8시 사이, 직각 두 번 */
  L.add('u2-m6-3', (function () {
    var c = [326.7, 406], a = [150, 668], b = [500, 668], R = 88;
    function sq(v, d1, d2) { var p = at(v, 18, d1), q = at(v, 18, d2); return line([p, [p[0] + q[0] - v[0], p[1] + q[1] - v[1]], q], GREEN); }
    function show(v, min) { return cat(face(v, R, 12), [hour(v, R, 210 + min / 2), minute(v, R, min * 6)]); }
    var t1 = 120 / 5.5, t2 = 300 / 5.5;
    return { w: 698, h: 546, more: 395, steps: [
      [line([c, at(c, 58, 210)], RED, { w: 8 }), line([c, at(c, 66, 0)], BLUE, { w: 5 }), arc(c, 34, 0, 210, RED), text(470, 340, '7시 정각', { size: 40 }), text(470, 393, '차 210°', { color: RED })],
      cat([text(30, 566, '첫 번째', { size: 40 })], show(a, t1), [sq(a, t1 * 6, 210 + t1 / 2), text(50, 804, '210°−90°=120°'), text(50, 857, '120°×2÷11=21.8…', { size: 38 }), text(90, 915, '□=21', { color: GREEN, size: 50 }), ring('21')]),
      cat([text(380, 566, '두 번째', { size: 40 })], show(b, t2), [sq(b, 210 + t2 / 2, t2 * 6), text(400, 804, '210°+90°=300°'), text(400, 857, '300°×2÷11=54.5…', { size: 38 }), text(440, 915, '△=54', { color: GREEN, size: 50 }), ring('54')])
    ] };
  })());

  /* 표: 세로줄 X, 가로줄 Y */
  function grid(X, Y) {
    var a = X[0], b = X[X.length - 1], t = Y[0], u = Y[Y.length - 1];
    return many(X.map(function (x) { return [[x, t], [x, u]]; }).concat(Y.map(function (y) { return [[a, y], [b, y]]; })), BLUE, { w: 3 });
  }
  function cellIn(X, Y) { return function (i, j, s, color) { return mid((X[i] + X[i + 1]) / 2, Y[j] + 40, s, { color: color, size: 40 }); }; }

  /* u2-m6-4: 한 바퀴 90분, 8시간인 시계 */
  L.add('u2-m6-4', (function () {
    var c = [556, 147.3], h = 327.3, m = 56.4, X = [30, 120, 260, 450, 668], Y = [412, 466, 520, 574], q = cellIn(X, Y);
    return { w: 698, h: 395, more: 400, steps: [
      [grid(X, Y), q(1, 0, '한 바퀴'), q(2, 0, '1시간'), q(3, 0, '1분'), q(0, 1, '분침'), q(1, 1, '90분'), q(2, 1, '360°'), q(3, 1, '360°÷90=4°')],
      [q(0, 2, '시침', RED), q(1, 2, '8시간', RED), q(2, 2, '360°÷8=45°', RED), q(3, 2, '45°÷90=0.5°', RED)],
      [arc(c, 30, 0, h, RED), text(30, 632, '시침  7×45°+14×0.5°=322°', { color: RED }), arc(c, 44, 0, m), text(30, 687, '분침  14×4°=56°')],
      [text(30, 752, '322°−56°=266°'), wedge(c, 62, h, m, GREEN), text(310, 752, '360°−266°=94°', { color: GREEN, size: 50 }), ring('94°')]
    ] };
  })());

  /* u2-m6-5: 시침이 10시간에 한 바퀴 도는 시계 */
  L.add('u2-m6-5', (function () {
    var c = [538, 148.5], h = 289.5, d = [575, 800], R = 90, X = [30, 120, 260, 450, 668], Y = [500, 552, 604, 656], q = cellIn(X, Y);
    return { w: 698, h: 489, more: 480, steps: [
      [grid(X, Y), q(1, 0, '한 바퀴'), q(2, 0, '1시간'), q(3, 0, '1분'), q(0, 1, '시침', RED), q(1, 1, '10시간', RED), q(2, 1, '360°÷10=36°', RED), q(3, 1, '36°÷60=0.6°', RED), q(0, 2, '분침'), q(1, 2, '60분'), q(2, 2, '360°'), q(3, 2, '6°')],
      [arc(c, 24, 0, h, RED), text(30, 712, '8시  8×36°=288°', { color: RED }), wedge(c, 52, h, 0, GREEN), text(80, 762, '360°−288°=72°')],
      cat(face(d, R, 10), [mid(575, 702, '10', { size: 34 }), hour(d, R, 300), minute(d, R, 120), text(30, 820, '8시 20분  288°+12°=300°', { color: RED }), text(80, 870, '20×6°=120°'), arc(d, 40, 120, 300, GREEN), text(270, 870, '300°−120°=180°')]),
      [text(30, 940, '180°−72°=108°', { color: GREEN, size: 50 }), ring('108°')]
    ] };
  })());

  /* u2-m6-6: 저울 눈금 1 kg = 3° */
  L.add('u2-m6-6', (function () {
    var c = [330.3, 411.7], n = 335.6;
    return { w: 698, h: 559, more: 210, steps: [
      [arc(c, 48, 0, 90), mid(382, 374, '90°', { size: 34 }), text(485, 350, '90°=30 kg'), text(485, 403, '3°=1 kg', { color: RED })],
      [arc(c, 139, n, 0, RED, { w: 6 }), mid(302, 264, '24°', { size: 36, color: RED }), text(30, 320, '24°÷3°=8', { size: 42 }), text(30, 373, '120−8=112', { size: 42 })],
      [line([c, at(c, 100, n - 108)], RED, { dash: true, w: 5 }), arc(c, 48, n - 108, n, RED), text(485, 480, '108°÷3°=36', { color: RED }), text(485, 528, '민호 36 kg', { color: RED })],
      cat([text(30, 612, '아버지')], seg(140, 580, 380, 44, '112−36=76'), [text(30, 664, '민호', { color: RED })], seg(140, 632, 180, 44, '36', RED), [line([[320, 654], [520, 654]], GREEN, { dash: true }), text(140, 738, '76−36=40 kg', { color: GREEN, size: 50 }), ring('40 kg')])
    ] };
  })());
})(window.LEVELUP_BOARD);
