/* LEVEL UP 판서 — 원본 문제 그림 위에 펜으로 표시하고 아래 빈 종이에 식을 써 내려간다.
   기준: 스킬 geometry-construction-proof(「영상보다 우리 손글씨 판서」)·concept-whiteboard-lesson(한 번에 하나씩, 순서대로 그린다),
   ORIGINAL-QUESTION-TUTOR-STANDARD.md(원본 그림은 고치지 않고 풀이선은 별도 층에 둔다).
   한 문제 = { w, h: 원본 그림 크기, more: 아래에 붙일 빈 종이 높이, steps: [단계마다 그을 것들] }. steps는 문제 데이터의 풀이 단계와 1:1이다.
   좌표는 원본 그림의 픽셀. 각도는 12시에서 시계 방향. 그을 것은 아래 도구(line·arc·wedge·dot·ring·text)로만 만든다. */
(function (root) {
  'use strict';
  var BLUE = '#1f6fe5', RED = '#d93a2b', GREEN = '#16734b';
  function r1(v) { return Math.round(v * 10) / 10; }
  function at(c, r, deg) { var t = deg * Math.PI / 180; return [c[0] + r * Math.sin(t), c[1] - r * Math.cos(t)]; }
  /* 점 v에서 p를 보는 방향(12시에서 시계 방향) */
  function dir(v, p) { return (Math.atan2(p[0] - v[0], v[1] - p[1]) * 180 / Math.PI + 360) % 360; }
  function line(pts, color, o) { var len = 0; pts.forEach(function (p, i) { if (i) len += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]); }); return Object.assign({ k: 'path', d: 'M' + pts.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L'), color: color || BLUE, ms: Math.min(1800, 180 + len * 1.1) }, o); }
  /* 중심 c, 반지름 r, from°에서 시계 방향으로 to°까지 */
  function arc(c, r, from, to, color, o) {
    var span = ((to - from) % 360 + 360) % 360 || 360, a = at(c, r, from), b = at(c, r, from + span);
    return Object.assign({ k: 'path', d: 'M' + r1(a[0]) + ' ' + r1(a[1]) + 'A' + r + ' ' + r + ' 0 ' + (span > 180 ? 1 : 0) + ' 1 ' + r1(b[0]) + ' ' + r1(b[1]), color: color || BLUE, ms: 250 + span * r * 0.02 }, o);
  }
  function wedge(c, r, from, to, color) {
    var span = ((to - from) % 360 + 360) % 360, a = at(c, r, from), b = at(c, r, from + span);
    return { k: 'fill', d: 'M' + r1(c[0]) + ' ' + r1(c[1]) + 'L' + r1(a[0]) + ' ' + r1(a[1]) + 'A' + r + ' ' + r + ' 0 ' + (span > 180 ? 1 : 0) + ' 1 ' + r1(b[0]) + ' ' + r1(b[1]) + 'Z', color: color || BLUE, ms: 350 };
  }
  function dot(p, color) { return { k: 'fill', d: 'M' + (p[0] - 6) + ' ' + p[1] + 'a6 6 0 1 0 12 0a6 6 0 1 0 -12 0', color: color || BLUE, solid: true, ms: 200 }; }
  /* 바로 앞에 쓴 글 가운데 word에 동그라미를 두른다. 자리는 finish()가 실제 글자 폭을 재서 정한다 */
  function ring(word, color) { return { k: 'path', d: 'M0 0', ring: word, color: color || RED, ms: 700 }; }
  function text(x, y, s, o) { o = o || {}; return { k: 'text', x: x, y: y, s: s, size: o.size || 44, color: o.color || BLUE, anchor: o.anchor || 'start', gap: o.gap || 0, sans: !!o.sans, flip: !!o.flip, ms: String(s).length * 55 }; }
  /* 수직선의 뛰어 세기: a에서 b로 높이 h만큼 휘어 넘어가는 선(h가 음수면 아래로) */
  function hop(a, b, h, color) { return { k: 'path', d: 'M' + a[0] + ' ' + a[1] + 'Q' + (a[0] + b[0]) / 2 + ' ' + (Math.min(a[1], b[1]) - 2 * h) + ' ' + b[0] + ' ' + b[1], color: color || BLUE, ms: 250 + Math.abs(b[0] - a[0]) }; }
  function box(x, y, w, h, color) { return line([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], color || RED, { w: 3 }); }

  var B = {};

  /* 2단원 개념 3의 3번: 꼬인 도형 */
  B['u2-c3-03'] = (function () {
    var p100 = [34, 283], p130 = [183, 153], p116 = [375, 184], p132 = [427, 356], p75 = [341, 498], p70 = [149, 473], g = [163, 313], n = [279, 313], m = [226, 379];
    return { w: 700, h: 515, more: 250, steps: [
      [dot(m), text(246, 392, 'ㅅ', { size: 40 }), arc(m, 30, dir(m, p75), dir(m, p70), RED), text(226, 442, '□', { color: RED, size: 36, anchor: 'middle' })],
      [line([m, p70, p100, p130, p116, p132, p75, m], BLUE, { w: 6, soft: true }), text(30, 565, '칠각형  180°×5=900°'), arc(m, 20, dir(m, p70), dir(m, p75), BLUE), text(470, 300, 'ㅅ의 안쪽 각', { size: 36 }), text(470, 340, '360°−□', { size: 42 })],
      [text(30, 618, '100°+130°+116°+132°+75°+70°=623°')],
      [text(30, 671, '623°+360°−□=900°'), text(400, 671, '□=83°', { color: RED })],
      [wedge(m, 40, dir(m, g), dir(m, n), RED), text(221, 350, '83°', { color: RED, size: 34, anchor: 'middle' }), text(30, 728, 'ㄱ+ㄴ=180°−83°=97°', { color: GREEN, size: 50 }), ring('97°')]
    ] };
  })();

  /* 1단원 개념 5의 4번: 두 자리 숫자 바꾸기(강의 판서 순서) */
  B['u1-c5-p10-04'] = { w: 698, h: 147, more: 440, steps: [
    [text(130, 205, '㉠㉡283451', { gap: 44, size: 50 }), text(70, 262, '−', { size: 50 }), text(130, 262, '㉡㉠283451', { gap: 44, size: 50 }), line([[70, 286], [480, 286]]), text(138, 334, '18000000', { gap: 44, size: 50 })],
    [text(60, 400, '(㉠−㉡)×900만=1800만')],
    [text(60, 455, '㉠−㉡=2', { color: RED })],
    [text(330, 455, '㉠+㉡=14', { color: RED }), text(60, 512, '㉠=(14+2)÷2=8'), text(400, 512, '㉡=14−8=6')],
    [text(60, 566, '처음 수  86283451', { color: GREEN, size: 50 }), ring('86283451')]
  ] };

  /* 2단원 개념 5의 1번: 3시 35분 */
  B['u2-c5-01'] = (function () {
    var c = [345, 339];
    return { w: 698, h: 524, more: 190, steps: [
      [line([c, at(c, 92, 0)], BLUE, { dash: true }), arc(c, 78, 0, 210, BLUE), text(30, 572, '분침  35×6°=210°')],
      [arc(c, 50, 0, 107.5, RED), text(30, 625, '시침  90°+17.5°=107.5°', { color: RED })],
      [wedge(c, 112, 107.5, 210, GREEN), text(30, 682, '210°−107.5°=102.5°', { color: GREEN, size: 50 })],
      [ring('102.5°'), text(430, 682, '180°보다 작다', { size: 38 })]
    ] };
  })();

  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  /* step 단계까지 그린 그림. fresh면 마지막 단계만 펜으로 그어지는 움직임을 준다. ms는 그 움직임의 길이 */
  function render(id, img, step, fresh) {
    var b = B[id]; if (!b) return null;
    var t = 0, out = '';
    b.steps.slice(0, step).forEach(function (ops, i) {
      var move = fresh && i === step - 1;
      out += '<g>' + ops.map(function (o) {
        var css = move ? ' style="animation-delay:' + t + 'ms;animation-duration:' + Math.round(o.ms) + 'ms"' : '', cls = move ? ' mv' : '', s;
        if (o.k === 'path') s = '<path class="bd-pen' + cls + '" d="' + o.d + '" stroke="' + o.color + '" stroke-width="' + (o.w || 4) + '"' + (o.soft ? ' stroke-opacity=".45"' : '') + (o.ring ? ' data-ring="' + esc(o.ring) + '"' : '') + (o.dash ? ' stroke-dasharray="8 8"' : ' pathLength="1"') + css + '/>';
        else if (o.k === 'fill') s = '<path class="bd-fill' + cls + '" d="' + o.d + '" fill="' + o.color + '" fill-opacity="' + (o.solid ? 1 : 0.28) + '"' + css + '/>';
        else {
          var each = o.ms / Math.max(1, o.s.length);
          s = '<text class="' + (o.sans ? 'bd-sans' : 'bd-hand') + '" x="' + o.x + '" y="' + o.y + '" font-size="' + o.size + '" fill="' + o.color + '" text-anchor="' + o.anchor + '"' + (o.flip ? ' transform="translate(' + o.x + ' 0) scale(-1 1) translate(' + (-o.x) + ' 0)"' : '') + ' xml:space="preserve">' + o.s.split('').map(function (ch, j) {
            return '<tspan' + (o.gap ? ' x="' + (o.x + j * o.gap) + '"' : '') + (move ? ' class="mv" style="animation-delay:' + Math.round(t + j * each) + 'ms"' : '') + '>' + esc(ch) + '</tspan>';
          }).join('') + '</text>';
        }
        if (move) t += Math.round(o.ms) + 120;
        return s;
      }).join('') + '</g>';
    });
    return { ms: t, svg: '<svg class="bd" viewBox="0 0 ' + b.w + ' ' + (b.h + b.more) + '" role="img" aria-label="문제 위에 쓴 판서. 설명은 옆 풀이 글과 같습니다."><rect width="100%" height="100%" fill="#fff"/><image href="' + esc(img) + '" width="' + b.w + '" height="' + b.h + '"/>' + out + '</svg>' };
  }
  /* 화면에 넣은 뒤: 동그라미를 실제 글자 자리에 맞춘다(글꼴이 늦게 오면 다시 부른다) */
  function finish(svg) {
    if (!svg) return;
    var texts = [].slice.call(svg.querySelectorAll('text'));
    svg.querySelectorAll('[data-ring]').forEach(function (p) {
      var w = p.dataset.ring, t = texts.filter(function (x) { return x.textContent.slice(-w.length) === w && (x.compareDocumentPosition(p) & 4); }).pop();
      if (!t) return;
      var n = t.textContent.length, a = t.getExtentOfChar(n - w.length), b = t.getExtentOfChar(n - 1), fs = Number(t.getAttribute('font-size'));
      var x = a.x - 12, y = Number(t.getAttribute('y')) - fs * 0.82, W = b.x + b.width - a.x + 24, H = fs * 1.08, r = H / 2;
      p.setAttribute('d', 'M' + r1(x + W * 0.45) + ' ' + r1(y) + 'H' + r1(x + W - r) + 'a' + r1(r) + ' ' + r1(r) + ' 0 0 1 0 ' + r1(H) + 'H' + r1(x + r) + 'a' + r1(r) + ' ' + r1(r) + ' 0 0 1 0 ' + r1(-H) + 'H' + r1(x + W * 0.52));
    });
  }
  /* 다른 파일(board-*.js)에서 판서를 더한다: LEVELUP_BOARD.add(id, 판서) */
  var T = { BLUE: BLUE, RED: RED, GREEN: GREEN, at: at, dir: dir, line: line, arc: arc, wedge: wedge, dot: dot, ring: ring, text: text, hop: hop, box: box };
  root.LEVELUP_BOARD = { tools: T, add: function (id, b) { if (B[id]) throw new Error('판서가 겹침 ' + id); B[id] = b; }, finish: finish, has: function (id) { return !!B[id]; }, render: render, data: B };
})(window);
