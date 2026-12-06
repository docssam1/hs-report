/* LEVEL UP 판서 — 3단원 시범(u3-m1-1) */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, line = T.line, ring = T.ring, text = T.text, box = T.box;
  function S() { return [].concat.apply([], arguments); }
  function U(y, x0, x1, color) { return line([[x0, y], [x1, y]], color || RED, { w: 6, soft: true }); }
  /* 지문의 밑줄 친 조건에서 풀이 식으로 이어 주는 화살표(휘어진 선) */
  function link(a, b, bend, color) {
    var m = [(a[0] + b[0]) / 2 + (bend || 0), (a[1] + b[1]) / 2], ang = Math.atan2(b[1] - m[1], b[0] - m[0]), c = color || RED, h = 16, f = 0.5;
    return S([{ k: 'path', d: 'M' + a[0] + ' ' + a[1] + 'Q' + m[0] + ' ' + m[1] + ' ' + b[0] + ' ' + b[1], color: c, w: 3, soft: true, ms: 500 + Math.hypot(b[0] - a[0], b[1] - a[1]) },
      line([[b[0] - h * Math.cos(ang - f), b[1] - h * Math.sin(ang - f)], b, [b[0] - h * Math.cos(ang + f), b[1] - h * Math.sin(ang + f)]], c, { w: 3, soft: true })]);
  }
  /* u3-m1-1: 음료수 이익 — 막대로 어제·오늘을 비교한다 */
  L.add('u3-m1-1', { w: 713, h: 202, more: 360, steps: [
    S([U(150, 112, 192)], [text(30, 268, '어제', { size: 40 }), box(110, 232, 420, 40, BLUE), text(320, 264, '3000병', { size: 34, anchor: 'middle' }),
     text(30, 328, '오늘', { size: 40 }), box(110, 292, 360, 40, BLUE), line([[470, 292], [530, 292], [530, 332], [470, 332]], RED, { dash: true, w: 3 }), text(545, 328, '−400', { size: 40, color: RED }),
     text(30, 392, '3000−400=2600병')]),
    [text(30, 456, '3000+2600=5600병')],
    [text(30, 524, '240×5600=1344000원', { color: GREEN, size: 46 }), ring('1344000원')]
  ] });
})(window.LEVELUP_BOARD);
