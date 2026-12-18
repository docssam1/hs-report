/* LEVEL UP 판서 — 4단원 MISSION 9쪽(u4-m2-1~6): 도장, 디지털 수판, 글자 만들기, 수 카드 돌리기, 사분원 무늬, 수 카드 6장 */
(function (L) {
  'use strict';
  var K = L.kit4, T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, line = T.line, ring = T.ring, box = T.box, S = K.S, text = K.text, mid = K.mid;

  /* u4-m2-1: 도장은 찍힌 모양을 좌우로 뒤집어 새긴다 */
  (function () {
    var heart = 'M148 441C118 419 111 399 127 392C138 387 146 394 148 403C150 394 158 387 169 392C185 399 178 419 148 441Z';
    L.add('u4-m2-1', { w: 640, h: 528, more: 220, steps: [
      S(K.dashed([309, 296], [309, 484], RED, 3), text(20, 578, '찍으면 좌우가 바뀌어 찍힌다', { size: 44 })),
      S(K.arrow([338, 389], [282, 389], RED, { h: 12, w: 4 }), text(20, 636, '찍힌 모양을 좌우로 뒤집기', { size: 44, color: RED })),
      S(K.mirror(148, 372, '수', { size: 64, sans: true }), K.mirror(233, 369, '이', { size: 64, sans: true }), { k: 'fill', d: heart, color: BLUE, solid: true, ms: 500 }, K.mirror(233, 438, '진', { size: 64, sans: true })),
      S(text(20, 700, '글자도 좌우가 바뀐 거울 글자', { size: 46, color: GREEN }), ring('거울 글자'))
    ] });
  })();

  /* u4-m2-2: 180° 돌려도 같은 네 자리 수 */
  (function () {
    var X = [423.5, 476, 529.5, 583];
    L.add('u4-m2-2', { w: 640, h: 273, more: 400, steps: [
      S(text(20, 322, '0 1 2 5 8 → 그대로', { size: 46 }), text(20, 378, '6 ↔ 9 서로 바뀐다', { size: 46 })),
      S(T.hop([X[0], 62], [X[3], 62], 34, RED), T.hop([X[1], 62], [X[2], 62], 20, BLUE), text(20, 440, '천↔일, 백↔십 이 짝', { size: 46, color: RED })),
      S(text(20, 500, '천의 자리: 0 빼고 6가지', { size: 44 }), text(20, 556, '백의 자리: 7가지', { size: 44 })),
      S(text(20, 620, '6×7=42(개)', { size: 52, color: GREEN }), ring('42(개)'))
    ] });
  })();

  /* u4-m2-3: ㄱ ㅗ ㅁ으로 만드는 글자 16개 (자모는 손글씨로 읽기 어려워 고딕으로 쓴다) */
  (function () {
    function sn(x, y, s, o) { return text(x, y, s, Object.assign({ sans: true, size: 34 }, o)); }
    L.add('u4-m2-3', { w: 640, h: 392, more: 400, steps: [
      S(box(150, 290, 86, 68, GREEN), box(268, 290, 114, 68, GREEN), box(414, 290, 86, 68, GREEN),
        sn(24, 446, 'ㄱ → ㄱ ㄴ'), sn(220, 446, 'ㅗ → ㅗ ㅏ ㅜ ㅓ'), sn(500, 446, 'ㅁ → ㅁ')),
      S(sn(24, 508, 'ㅁ + 모음 + ㄱ·ㄴ 받침 : 4×2=8', { color: RED }), sn(24, 562, '목 막 묵 먹 몬 만 문 먼')),
      S(sn(24, 628, 'ㄱ·ㄴ + 모음 + ㅁ 받침 : 2×4=8', { color: RED }), sn(24, 682, '곰 감 굼 검 놈 남 눔 넘')),
      S(text(20, 752, '8+8=16개', { size: 52, color: GREEN }), ring('16개'))
    ] });
  })();

  /* u4-m2-4: 두 번째로 작은 다섯 자리 수 */
  (function () {
    var CX = [101, 180, 257, 334, 411, 489, 566], use = [0, 2, 3, 4, 5];
    L.add('u4-m2-4', { w: 640, h: 398, more: 350, steps: [
      S(use.map(function (i) { return box(CX[i] - 32, 312, 64, 76, GREEN); }), text(20, 446, '가장 작은 수 10256', { size: 44 }), text(20, 498, '둘째로 작은 수 10258', { size: 44, color: RED })),
      S(text(20, 562, '180° 돌리면 85201', { size: 46 })),
      S(text(20, 622, '90000−85201=4799', { size: 46 })),
      S(text(20, 692, '10258+4799=15057', { size: 52, color: GREEN }), ring('15057'))
    ] });
  })();

  /* u4-m2-5: 사분원 무늬 두 장 — 서로 다른 모양 6가지 */
  (function () {
    var one = ['NW', 'NE', 'SE', 'SW'].map(function (c, i) { return K.quarter(40 + 90 * i, 428, 60, c); });
    var reps = [['NE', 'NW'], ['NE', 'SW'], ['NW', 'NE'], ['NW', 'SE'], ['NE', 'NE'], ['NE', 'SE']], cnt = [2, 2, 2, 2, 4, 4];
    var dom = reps.map(function (r, i) { var x = 9 + 106 * i; return K.quarter(x, 596, 46, r[0]).concat(K.quarter(x + 46, 596, 46, r[1])); });
    var nums = cnt.map(function (n, i) { return mid(55 + 106 * i, 676, n + '개', { size: 30, color: RED }); });
    L.add('u4-m2-5', { w: 640, h: 405, more: 400, steps: [
      S(one, text(400, 468, '한 장은 4가지', { size: 42 })),
      S(text(20, 566, '4×4=16가지', { size: 46, color: RED })),
      S(dom, nums),
      S(text(20, 752, '서로 다른 모양 6가지', { size: 50, color: GREEN }), ring('6가지'))
    ] });
  })();

  /* u4-m2-6: 180° 돌리면 7920 커지는 다섯 자리 수 */
  (function () {
    var CX = { 0: 130, 1: 202, 2: 273, 5: 343, 6: 416, 8: 487, 9: 558 };
    function bx(n, color) { return box(CX[n] - 27, 214, 54, 62, color); }
    L.add('u4-m2-6', { w: 640, h: 295, more: 520, steps: [
      S(bx(6, RED), bx(9, RED), text(20, 346, 'ABCDE → E′D′C′B′A′', { size: 44 }), text(20, 398, '일의 자리 차 0 → A′=E → 6과 9', { size: 42, color: RED })),
      S(bx(0, BLUE), bx(1, BLUE), bx(2, BLUE), bx(5, BLUE), bx(8, BLUE), text(20, 460, 'B C D 는 0 1 2 5 8 (그대로)', { size: 42 })),
      S(text(20, 524, '(D−B)×990=7920', { size: 46 }), text(20, 580, 'D=8, B=0  C는 1·2·5', { size: 44, color: RED })),
      S(text(20, 650, '60189  60289  60589', { size: 46 }), text(20, 705, '90186  90286  90586', { size: 46 }), text(20, 765, '모두 6개', { size: 50, color: GREEN }), ring('6개'))
    ] });
  })();
})(window.LEVELUP_BOARD);
