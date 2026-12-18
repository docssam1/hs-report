/* LEVEL UP 판서 — 4단원 MISSION 8쪽(u4-m1-1~6): 바둑돌 판, 거울 시계, 잘못 움직인 모양, 앨범, 되풀이 돌리기, 두 사람의 이동 */
(function (L) {
  'use strict';
  var K = L.kit4, T = L.tools, BLUE = T.BLUE, RED = T.RED, GREEN = T.GREEN, line = T.line, ring = T.ring, S = K.S, text = K.text, mid = K.mid;

  /* u4-m1-1: 270° 돌리고 오른쪽 뒤집기 = ＼ 선으로 뒤집기 → ○표 13곳 가운데 검은 돌 7개 */
  (function () {
    var LX = 74.5, LY = 263, RX = 393, RY = 267, C = 35.4;
    var lc = function (r, c) { return [LX + C * (c + 0.5), LY + C * (r + 0.5)]; }, rc = function (r, c) { return [RX + C * (c + 0.5), RY + C * (r + 0.5)]; };
    var G = ['WBWBW', 'BBBWB', 'WBWBB', 'WBBBW', 'BWWBW'];
    var marks = [[0, 2], [0, 4], [1, 1], [1, 4], [2, 1], [2, 2], [2, 3], [2, 4], [3, 0], [3, 3], [4, 0], [4, 2], [4, 4]];
    var lefts = marks.map(function (m) { return lc(m[1], m[0]); });
    var blacks = marks.filter(function (m) { return G[m[1]][m[0]] === 'B'; }).map(function (m) { return rc(m[0], m[1]); });
    L.add('u4-m1-1', { w: 640, h: 457, more: 370, steps: [
      S(K.circles([lc(0, 0), lc(4, 4)], 15, GREEN), text(20, 497, '270°(반시계)=90°(시계)', { size: 42 }), text(20, 552, '왼쪽 위·오른쪽 아래 칸은 제자리', { size: 40, color: GREEN })),
      S(K.dashed([LX - 4, LY - 4], [LX + C * 5 + 4, LY + C * 5 + 4], GREEN, 4), text(20, 614, '＼ 선으로 한 번 뒤집은 것과 같다', { size: 40, color: GREEN }), text(20, 664, '가로줄 ↔ 세로줄이 바뀐다', { size: 40 })),
      S(K.circles(lefts, 13, BLUE), text(20, 726, '○ 13곳을 처음 판에서 찾기', { size: 40 })),
      S(K.stones(blacks, 11, '#1c1c1c'), text(20, 790, '검은색 7개 (흰색 6개)', { size: 46, color: GREEN }), ring('7개'))
    ] });
  })();

  /* u4-m1-2: 돌린 것을 되돌린 뒤, 거울 시계는 12시간에서 빼기 */
  (function () {
    var A = [535, 668], B = [535, 888], R = 58;
    function hands(h, m, r) { return [{ deg: h, len: r * 0.52, w: 7 }, { deg: m, len: r * 0.82, w: 4 }]; }
    L.add('u4-m1-2', { w: 640, h: 448, more: 620, steps: [
      S(K.circles([[391, 291]], 13, RED), K.circles([[484, 330]], 13, BLUE), text(20, 490, '짧은바늘은 12 가까이, 긴바늘은 3', { size: 40 }), text(20, 545, '시계 방향 90°×3=270° 돌린 것', { size: 42 })),
      S(text(20, 612, '90° 더 돌려서 되돌리기', { size: 42, color: RED }), text(20, 668, '짧은바늘 12→2, 긴바늘 3→6', { size: 40 }), text(20, 722, '→ 2시 30분쯤', { size: 46, color: RED }), mid(A[0], 590, '되돌린 시계', { size: 34, color: GREEN }), K.clock(A, R, hands(61, 180, R), GREEN)),
      S(K.arrow([A[0], A[1] + R + 10], [B[0], B[1] - R - 14], RED, { h: 12, w: 4 }), text(20, 800, '거울 시계+진짜 시계=12시간', { size: 38, color: RED }), text(40, 856, '12시 00분', { size: 44 }), text(20, 906, '−2시 30분', { size: 44 }), line([[20, 922], [280, 922]], BLUE, { w: 3 }),
        text(40, 972, ' 9시 30분', { size: 44, color: GREEN }), K.clock(B, R, hands(285, 180, R), BLUE)),
      S(text(20, 1042, '처음 시계는 9시 30분', { size: 50, color: GREEN }), ring('9시 30분'))
    ] });
  })();

  /* u4-m1-3: 왼쪽·오른쪽 뒤집기는 같고, 180°는 방향이 같다 → 잘못 움직인 모양과 같다 */
  (function () {
    var RX = 487, RY = 272.5, C = 24.3;
    var W = [[0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3], [2, 4], [3, 2], [3, 3], [4, 3]];
    L.add('u4-m1-3', { w: 640, h: 408, more: 330, steps: [
      S(text(20, 452, '바르게: 오른쪽 뒤집기 → 시계 90°×2', { size: 38 }), text(20, 502, '잘못: 왼쪽 뒤집기 → 반시계 90°×2', { size: 38, color: RED })),
      S(text(20, 564, '왼쪽 뒤집기 = 오른쪽 뒤집기', { size: 42 })),
      S(text(20, 626, '90°×2=180°  (방향이 달라도 같다)', { size: 42 })),
      S(K.cells(RX, RY, C, W, GREEN), text(20, 696, '잘못 움직인 모양과 같다', { size: 46, color: GREEN }), ring('같다'))
    ] });
  })();

  /* u4-m1-4: 앨범 — 머리가 왼쪽을 향한 사람 4명 */
  (function () {
    var heads = [[283, 303], [368, 272], [368, 295], [437, 411]];
    L.add('u4-m1-4', { w: 640, h: 483, more: 320, steps: [
      S(text(20, 525, '오른쪽 4번 뒤집기 → 짝수 번 → 그대로', { size: 40 })),
      S(text(20, 585, '270°×3=810°=360°×2+90°', { size: 42 }), text(20, 640, '→ 시계 90°만 돌린 것', { size: 42 })),
      S(text(20, 700, '똑바로 서려면 처음엔 머리가 왼쪽', { size: 42, color: RED })),
      S(heads.map(function (c) { return K.oval(c, 32, 14, RED); }), text(20, 760, '머리가 왼쪽인 사람 4명', { size: 48, color: GREEN }), ring('4명'))
    ] });
  })();

  /* u4-m1-5: 270°×15와 뒤집기 10번 */
  L.add('u4-m1-5', { w: 640, h: 211, more: 320, steps: [
    S(text(20, 262, '270°×15=4050°', { size: 46 })),
    S(text(20, 322, '4050°=360°×11+90°', { size: 44 }), text(20, 376, '→ 반시계 90°만 돌린 것', { size: 44 })),
    S(text(20, 436, '오른쪽 10번 뒤집기 → 그대로', { size: 44 })),
    S(text(20, 496, '반시계 90°=시계 270°', { size: 46, color: GREEN }), ring('270°'))
  ] });

  /* u4-m1-6: 희선이와 태양이의 이동 — 단계별 모양을 그린 뒤 겹치기 */
  (function () {
    var OX = [15.5, 242, 474], OY = 412, C = 28.6;
    var hee = [[[0, 3], [1, 2], [1, 3], [1, 4], [2, 0], [2, 1], [2, 2], [2, 3], [3, 2], [4, 0], [4, 1], [4, 2]], [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [2, 2], [2, 3], [2, 4], [3, 2], [3, 4], [4, 2], [4, 4]], [[0, 2], [0, 4], [1, 2], [1, 4], [2, 1], [2, 2], [2, 3], [2, 4], [3, 0], [3, 1], [3, 2], [4, 1]]];
    var tae = [[[0, 3], [1, 2], [1, 3], [1, 4], [2, 0], [2, 1], [2, 2], [2, 3], [3, 0], [3, 2], [4, 0], [4, 2]], [[0, 2], [0, 4], [1, 2], [1, 4], [2, 1], [2, 2], [2, 3], [2, 4], [3, 0], [3, 1], [3, 2], [4, 1]], [[0, 0], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1], [2, 2], [2, 3], [3, 2], [3, 3], [3, 4], [4, 3]]];
    var overlap = [[0, 2], [1, 2], [2, 1], [2, 2], [2, 3], [3, 2]];
    var MX = [85, 195, 305], MC = 14, names = [['오른쪽', '270°', '아래쪽'], ['90°', '반180°', '왼쪽']];
    function row(y0, shapes, who, color, nm) {
      var out = [mid(40, y0 + 46, who, { size: 36, color: color })];
      shapes.forEach(function (list, i) {
        out.push(K.grid(MX[i], y0, MC, 5, 5, color), K.cells(MX[i], y0, MC, list, color), mid(MX[i] + 35, y0 + 98, nm[i], { size: 26, color: color }));
        if (i) out.push(K.arrow([MX[i] - 36, y0 + 35], [MX[i] - 6, y0 + 35], color, { h: 8, w: 3 }));
      });
      return out;
    }
    L.add('u4-m1-6', { w: 640, h: 569, more: 420, steps: [
      S(row(600, hee, '희선', BLUE, names[0])),
      S(row(745, tae, '태양', RED, names[1])),
      S(K.cells(OX[1], OY, C, hee[2], BLUE), K.cells(OX[2], OY, C, tae[2], RED), text(20, 905, '희선 12칸   태양 12칸', { size: 44 })),
      S(K.cells(OX[1], OY, C, overlap, GREEN), K.cells(OX[2], OY, C, overlap, GREEN), text(20, 965, '겹친 칸은 6칸', { size: 50, color: GREEN }), ring('6칸'))
    ] });
  })();
})(window.LEVELUP_BOARD);
