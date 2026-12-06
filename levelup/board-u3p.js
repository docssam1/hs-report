/* LEVEL UP 판서 — 3단원 시범(u3-m1-1) */
(function (L) {
  'use strict';
  var T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, line = T.line, ring = T.ring, text = T.text, box = T.box;
  function U(y, x0, x1, color) { return line([[x0, y], [x1, y]], color || RED, { w: 6, soft: true }); }
  /* u3-m1-1: 음료수 이익 — 막대로 어제·오늘을 비교한다 */
  L.add('u3-m1-1', { w: 713, h: 202, more: 360, steps: [
    [U(150, 112, 192), text(30, 268, '어제', { size: 40 }), box(110, 232, 420, 40, BLUE), text(540, 268, '3000병', { size: 40 }),
     text(30, 328, '오늘', { size: 40 }), box(110, 292, 360, 40, BLUE), line([[470, 292], [530, 292], [530, 332], [470, 332]], RED, { dash: true, w: 3 }), text(545, 328, '−400', { size: 40, color: RED }),
     text(30, 392, '3000−400=2600병')],
    [text(30, 456, '3000+2600=5600병')],
    [text(30, 524, '240×5600=1344000원', { color: GREEN, size: 46 }), ring('1344000원')]
  ] });
})(window.LEVELUP_BOARD);
