// 4-1 심화 2단원 1~3유형(18~23쪽) 교재 원문. 지문·수·그림을 교재대로 옮겼다(2026-12-08).
// 그림 좌표는 교재(답안 스캔 포함) 원본 그림의 확대본에서 읽은 값을 그대로 줄여 쓴다.
// data-sim-pts 는 어드바이저 원문 판서(boards-o-sim-u2a.js)가 읽는 점 좌표다. 화면에는 보이지 않는다.
// t1-5, t1-8, t2, t2-7 은 사용자 결정(2026-12-08)으로 계산값을 답으로 넣었다(보유한 답안은 학생 풀이 스캔).
(function (root) {
  "use strict";
  const FK = root.HSE_FIGURE_KIT;
  if (!FK) return;
  const INK = "#222", GRAY = "#e6e6e6";
  /* 문제은행 4문항 인쇄는 그림 높이를 150px로 줄여 각도 글자가 작아진다.
     이 파일의 그림(data-sim-u2a)만 높이 제한을 늘린다. 지도는 위의 글이 길어 185px(205px부터 4문항 쪽이 풀림). */
  if (root.document && root.document.head) {
    const style = root.document.createElement("style");
    style.textContent = "@media print{.print-page.print-page--four-up .question-prompt svg[data-sim-u2a]{max-height:240px}.print-page.print-page--four-up .question-prompt svg[data-sim-u2a=\"map\"]{max-height:185px}}";
    root.document.head.appendChild(style);
  }
  const r1 = v => Math.round(v * 10) / 10;
  const dir = (v, p) => FK.norm(Math.atan2(-(p[1] - v[1]), p[0] - v[0]) * 180 / Math.PI);

  /* 원본 확대본 좌표 → 그림 좌표. box = [왼쪽, 위, 오른쪽, 아래], width = 그림 너비 */
  function draw(box, width, name, make) {
    const k = width / (box[2] - box[0]), height = r1((box[3] - box[1]) * k);
    const marks = {};
    const P = (x, y) => [r1((x - box[0]) * k), r1((y - box[1]) * k)];
    const d = list => list.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join("");
    const g = {
      P, k,
      R: v => r1(v * k),
      keep: (key, p) => { marks[key] = p; return p; },
      line: (a, b, dash) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"${dash ? ' stroke-dasharray="4 3"' : ""}/>`,
      path: (list, close, fill) => `<path d="${d(list)}${close ? "Z" : ""}"${fill ? ` fill="${fill}"` : ""}/>`,
      face: (list, fill) => `<path d="${d(list)}Z" fill="${fill}" stroke="none"/>`,
      dot: (p, r = 3) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${INK}" stroke="none"/>`,
      ring: (p, r) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" stroke-width=".9"/>`,
      tri: (p, s) => `<path d="M${p[0]} ${r1(p[1] - s)}L${r1(p[0] + s)} ${r1(p[1] + s * .75)}L${r1(p[0] - s)} ${r1(p[1] + s * .75)}Z" stroke-width=".9"/>`,
      cross: (p, s) => `<path d="M${r1(p[0] - s)} ${r1(p[1] - s)}L${r1(p[0] + s)} ${r1(p[1] + s)}M${r1(p[0] + s)} ${r1(p[1] - s)}L${r1(p[0] - s)} ${r1(p[1] + s)}" stroke-width=".9"/>`,
      text: (p, s, font = 17) => FK.text(p[0], p[1], s, { font }),
      /* a점 방향에서 b점 방향까지 반시계로 도는 각호. radius 는 원본 좌표 길이 */
      arc: (v, a, b, radius, extra) => FK.angleMark(Object.assign({ v, from: dir(v, a), to: dir(v, b), r: r1(radius * k), width: .9 }, extra || {})),
      square: (v, a, b, size) => FK.rightMark({ v, a: dir(v, a), b: dir(v, b), size: r1(size * k) }),
      /* 원본의 지시 화살표(휜 것은 control 점) */
      leader: (from, to, control) => {
        const base = control || from, ux = to[0] - base[0], uy = to[1] - base[1], n = Math.hypot(ux, uy) || 1, c = [ux / n, uy / n];
        const wing = s => [r1(to[0] - c[0] * 5.5 - c[1] * 2.3 * s), r1(to[1] - c[1] * 5.5 + c[0] * 2.3 * s)];
        const a = wing(1), b = wing(-1);
        return `<path d="M${from[0]} ${from[1]}${control ? `Q${control[0]} ${control[1]} ` : "L"}${to[0]} ${to[1]}" stroke-width=".8"/><path d="M${a[0]} ${a[1]}L${to[0]} ${to[1]}L${b[0]} ${b[1]}Z" fill="${INK}" stroke="none"/>`;
      }
    };
    const body = make(g);
    return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${name}" data-sim-u2a="${name.includes("지도") ? "map" : "figure"}" data-sim-pts='${JSON.stringify(marks)}' fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" style="display:block;max-width:100%;height:auto;margin:12px auto 0">${body}</svg>`;
  }

  /* ---------------- 개념탐구 1: 도서관·마트·집 지도 ---------------- */
  function map(answer) {
    return draw([40, 5, 870, 720], 320, "도서관, 마트, 집의 위치를 나타낸 그림 지도", g => {
      const { P, R, keep } = g;
      /* 작은 집: (x, y) = 원본에서 집 그림의 왼쪽 위, 크기 100×80 */
      const house = (x, y) => {
        const q = (a, b) => P(x + a, y + b);
        return `<g stroke-width=".8">${g.path([q(8, 31), q(55, 43), q(55, 78), q(8, 64)], true, "#fff")}${g.path([q(55, 43), q(76, 17), q(95, 41), q(95, 66), q(55, 78)], true, "#d4d4d4")}`
          + `${g.path([q(0, 32), q(29, 2), q(76, 16), q(55, 45)], true, "#555")}${g.path([q(76, 16), q(100, 42)])}`
          + `${g.path([q(19, 45), q(34, 49), q(34, 62), q(19, 58)], true, "#bbb")}${g.path([q(68, 72), q(68, 54), q(82, 49), q(82, 68)], true, "#888")}</g>`;
      };
      const rect = (x, y, w, h, fill) => g.path([P(x, y), P(x + w, y), P(x + w, y + h), P(x, y + h)], true, fill);
      const library = () => {
        let out = `<g stroke-width=".8">${g.path([P(508, 82), P(560, 77), P(560, 140), P(508, 140)], true, "#aaa")}${g.path([P(560, 77), P(596, 88), P(596, 140), P(560, 140)], true, "#777")}`;
        for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++) { const a = P(515 + col * 15, 90 + row * 14); out += `<rect x="${a[0]}" y="${a[1]}" width="${R(8)}" height="${R(8)}" fill="#fff" stroke="none"/>`; }
        return out + rect(495, 126, 116, 20, "#888") + "</g>";
      };
      const mart = () => {
        let out = `<g stroke-width=".8">${rect(60, 374, 84, 46, "#ddd")}${rect(68, 384, 44, 30, "#fff")}${rect(120, 384, 18, 36, "#999")}`;
        out += g.path([P(68, 350), P(136, 350), P(147, 375), P(56, 375)], true, "#666");
        for (let i = 1; i < 6; i++) { const a = P(68 + i * 11.3, 351), b = P(56 + i * 15.2, 374); out += `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#fff"/>`; }
        return out + "</g>";
      };
      const G = keep("G", P(546, 161)), N = keep("N", P(130, 438));
      const spots = [P(299, 176), P(701, 300), P(261, 618), P(413, 569)];
      spots.forEach((p, i) => keep(`H${i + 1}`, p));
      const ring = P(752, 291);
      return house(265, 87) + house(714, 248) + house(212, 630) + house(361, 580) + library() + mart()
        + g.line(N, G) + [G, N, ...spots].map(p => g.dot(p, 3)).join("")
        + g.text(P(554, 40), "도서관") + g.text(P(102, 312), "마트") + g.text(P(500, 168), "ㄱ") + g.text(P(122, 478), "ㄴ")
        + (answer ? `<ellipse cx="${ring[0]}" cy="${ring[1]}" rx="${R(94)}" ry="${R(70)}" stroke-width="1.8"/>` : "");
    });
  }

  /* ---------------- 개념탐구 1 예제·Mission ---------------- */
  const fig11 = draw([20, 20, 880, 500], 300, "직선 위에 같은 크기의 각 5개를 그린 그림", g => {
    const { P, keep } = g, S = keep("O", P(460, 433));
    const ends = [P(110, 433), P(177, 227), P(351, 99), P(569, 99), P(743, 227), P(813, 433)];
    ends.forEach((p, i) => keep(`R${i}`, p));
    return g.line(ends[0], ends[5]) + ends.slice(1, 5).map(p => g.line(S, p)).join("")
      + [["ㄱ", 60, 433], ["ㄴ", 143, 190], ["ㄷ", 346, 56], ["ㄹ", 569, 57], ["ㅁ", 764, 190], ["ㅂ", 846, 431], ["ㅅ", 461, 473]].map(([t, x, y]) => g.text(P(x, y), t)).join("");
  });

  const fig12 = draw([25, 12, 848, 436], 320, "직선 위의 한 점에서 반직선을 그리고 직각을 표시한 그림", g => {
    const { P, keep } = g, V = keep("O", P(430, 424));
    const L = keep("R6", P(35, 424)), R = keep("R0", P(835, 424)), T = keep("R3", P(429, 24));
    const ends = [["R1", P(810, 288)], ["R2", P(757, 191)], ["R4", P(105, 202)], ["R5", P(42, 355)]];
    ends.forEach(([key, p]) => keep(key, p));
    return g.line(L, R) + [T, ...ends.map(e => e[1])].map(p => g.line(V, p)).join("") + g.square(V, T, L, 33);
  });

  const figM1 = draw([10, 8, 878, 452], 320, "직선을 크기가 같은 8개의 각으로 나눈 그림", g => {
    const { P, keep } = g, V = keep("O", P(445, 437));
    const ends = [P(862, 437), P(831, 277), P(740, 142), P(605, 52), P(445, 20), P(285, 52), P(150, 142), P(59, 277), P(25, 437)];
    ends.forEach((p, i) => keep(`R${i}`, p));
    return g.line(ends[8], ends[0]) + ends.slice(1, 8).map(p => g.line(V, p)).join("");
  });

  const figM2 = draw([14, 14, 774, 404], 300, "직선 위의 한 점에서 반직선을 그리고 직각을 표시한 그림", g => {
    const { P, R, keep } = g, V = keep("O", P(388, 374));
    const w = keep("R5", P(33, 374)), e = keep("R0", P(749, 374));
    const a = keep("R1", P(699, 196)), b = keep("R2", P(568, 66)), c = keep("R3", P(285, 41)), d = keep("R4", P(79, 197));
    const at = P(16, 14);
    return `<rect x="${at[0]}" y="${at[1]}" width="${R(756)}" height="${R(388)}" fill="#ececec" stroke="none"/>`
      + g.line(w, e) + [a, b, c, d].map(p => g.line(V, p)).join("") + g.square(V, b, d, 37);
  });

  const figM4 = draw([22, 18, 728, 680], 230, "직각을 4개의 선분으로 나눈 그림", g => {
    const { P, keep } = g, V = keep("O", P(41, 663));
    const ends = [P(712, 663), P(665, 473), P(573, 282), P(412, 173), P(241, 80), P(40, 32)];
    ends.forEach((p, i) => keep(`R${i}`, p));
    return ends.map(p => g.line(V, p)).join("") + g.square(V, ends[0], ends[5], 62);
  });

  const figM5 = draw([34, 30, 815, 665], 280, "선분 ㄱㄴ 위의 점 ㄷ에서 선분 5개를 그은 그림", g => {
    const { P, keep } = g, C = keep("O", P(440, 365));
    const a = keep("g", P(108, 365)), b = keep("n", P(749, 365));
    const others = [["r", P(171, 163)], ["m", P(370, 63)], ["b", P(591, 100)], ["s", P(586, 610)], ["o", P(172, 528)]];
    others.forEach(([key, p]) => keep(key, p));
    return g.line(a, b) + others.map(([, p]) => g.line(C, p)).join("")
      + [["ㄱ", 60, 366], ["ㄴ", 788, 368], ["ㄷ", 431, 416], ["ㄹ", 124, 144], ["ㅁ", 332, 60], ["ㅂ", 619, 95], ["ㅅ", 601, 640], ["ㅇ", 151, 546]].map(([t, x, y]) => g.text(P(x, y), t)).join("");
  });

  const figM6 = draw([40, 24, 796, 614], 290, "7개의 직선이 한 점에서 만나는 그림", g => {
    const { P, keep } = g;
    keep("O", P(457, 299));
    const lines = [[[786, 323], [50, 271]], [[745, 198], [138, 414]], [[781, 110], [89, 521]], [[587, 79], [302, 578]], [[455, 56], [457, 570]], [[285, 34], [667, 605]], [[221, 168], [708, 437]]];
    return lines.map(([a, b], i) => g.line(keep(`A${i}`, P(...a)), keep(`B${i}`, P(...b)))).join("");
  });

  /* ---------------- 개념탐구 2 예제·Mission ---------------- */
  const fig21 = draw([20, 25, 1205, 640], 330, "정삼각형 모양의 색종이 3장을 겹쳐 붙인 그림", g => {
    const { P, keep } = g;
    const B = keep("B", P(607, 103)), A = keep("A", P(89, 242)), C = keep("C", P(1125, 242));
    const l = keep("l", P(468, 621)), m1 = keep("m1", P(339, 567)), m2 = keep("m2", P(875, 567)), q = keep("q", P(746, 621));
    const meet = (a, b, c, d) => { const den = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]); const t = ((a[0] - c[0]) * (c[1] - d[1]) - (a[1] - c[1]) * (c[0] - d[0])) / den; return [r1(a[0] + t * (b[0] - a[0])), r1(a[1] + t * (b[1] - a[1]))]; };
    const x1 = meet(B, l, m1, m2), x2 = meet(A, l, B, m1), x3 = meet(A, l, m1, m2), x4 = meet(B, m2, C, q), x5 = meet(m1, m2, B, q), x6 = meet(m1, m2, C, q);
    return g.face([A, B, l], GRAY) + g.face([B, m1, m2], GRAY) + g.face([B, q, C], GRAY)
      + g.line(A, B) + g.line(A, x2) + g.line(x2, x3, true) + g.line(x3, l) + g.line(B, x1, true) + g.line(x1, l)
      + g.line(B, m1) + g.line(m1, x5) + g.line(x5, x6, true) + g.line(x6, m2) + g.line(B, x4, true) + g.line(x4, m2)
      + g.line(B, q) + g.line(q, C) + g.line(C, B)
      + g.arc(B, m1, l, 135) + g.arc(B, q, m2, 135)
      + g.text(P(395, 268), "15°", 17) + g.text(P(829, 266), "15°", 17)
      + g.leader(P(446, 285), P(553, 232), P(525, 305)) + g.leader(P(760, 285), P(659, 232), P(683, 305))
      + g.text(P(46, 243), "ㄱ") + g.text(P(607, 56), "ㄴ") + g.text(P(1176, 241), "ㄷ");
  });

  const fig22 = draw([50, 0, 1245, 695], 340, "한 점에서 나간 선과 각 ㉠, ㉡, ㉢을 표시한 그림", g => {
    const { P, keep } = g, O = keep("O", P(678, 555));
    const w = keep("w", P(62, 555)), e = keep("e", P(1238, 555)), up = keep("u", P(678, 8)), a = keep("a", P(146, 248)), b = keep("b", P(1073, 89));
    return g.line(w, e) + g.line(O, up) + g.line(O, a) + g.line(O, b)
      + g.arc(O, a, w, 168) + g.arc(O, b, up, 97) + g.arc(O, b, a, 160) + g.arc(O, e, a, 118) + g.arc(O, w, b, 80)
      + g.text(P(392, 497), "30°", 17) + g.text(P(795, 253), "40°", 17) + g.leader(P(765, 300), P(716, 446))
      + g.text(P(563, 360), "㉠", 18) + g.text(P(845, 472), "㉡", 18) + g.text(P(566, 662), "㉢", 18);
  });

  const fig23 = draw([18, 15, 765, 478], 300, "직선 위의 점 나에서 선 3개를 그린 그림", g => {
    const { P, keep } = g, O = keep("O", P(393, 392));
    const w = keep("w", P(33, 392)), e = keep("e", P(754, 392)), r = keep("r", P(391, 33)), m = keep("m", P(518, 45)), b = keep("b", P(669, 116));
    return g.line(w, e) + g.line(O, r) + g.line(O, m) + g.line(O, b) + g.square(O, r, w, 46)
      + [P(391, 73), P(499, 95), P(634, 151)].map(p => g.dot(p, 3.4)).join("")
      + [["가", 60, 445], ["나", 391, 445], ["다", 726, 447], ["라", 318, 66], ["마", 448, 70], ["바", 586, 116]].map(([t, x, y]) => g.text(P(x, y), t)).join("");
  });

  const fig24 = draw([30, 36, 715, 584], 290, "두 직선과 두 선이 한 점에서 만나는 그림", g => {
    const { P, keep } = g, O = keep("O", P(370, 306));
    const a = keep("g", P(188, 87)), n = keep("n", P(553, 524)), d = keep("d", P(92, 356)), r = keep("r", P(649, 256)), up = keep("u", P(547, 82)), low = keep("l", P(409, 579));
    return g.line(a, n) + g.line(d, r) + g.line(O, up) + g.line(O, low)
      + g.arc(O, up, a, 47) + g.arc(O, r, up, 66) + g.arc(O, n, r, 52) + g.arc(O, d, low, 45) + g.arc(O, low, n, 70)
      + g.text(P(362, 212), "㉠", 17) + g.text(P(486, 244), "41°") + g.text(P(460, 340), "㉡", 17) + g.text(P(290, 390), "88°")
      + g.text(P(455, 503), "32°") + g.leader(P(442, 468), P(400, 374))
      + g.text(P(160, 60), "ㄱ") + g.text(P(688, 249), "ㄹ") + g.text(P(56, 362), "ㄷ") + g.text(P(587, 550), "ㄴ");
  });

  const figT26 = draw([20, 22, 765, 900], 250, "한 점에서 만나는 선들의 그림", g => {
    const { P, keep } = g, O = keep("O", P(402, 458));
    const a = keep("g", P(393, 85)), n = keep("n", P(411, 833)), w = keep("w", P(27, 461)), c = keep("c", P(655, 178)), d = keep("d", P(150, 740)), e = keep("e", P(755, 317));
    return g.line(a, n) + g.line(O, w) + g.line(c, d) + g.line(O, e)
      + g.arc(O, a, w, 55) + g.arc(O, w, d, 74) + g.arc(O, e, c, 97) + g.arc(O, n, e, 52)
      + g.text(P(308, 390), "89°") + g.text(P(255, 522), "48°") + g.text(P(630, 316), "26°")
      + g.leader(P(560, 352), P(484, 392), P(522, 358)) + g.text(P(492, 522), "㉠", 17)
      + g.text(P(396, 48), "ㄱ") + g.text(P(657, 138), "ㄷ") + g.text(P(116, 768), "ㄹ") + g.text(P(412, 874), "ㄴ");
  });

  const figT28 = draw([15, 40, 910, 890], 300, "네 직선이 한 점에서 만나는 그림", g => {
    const { P, keep } = g, O = keep("O", P(460, 470));
    const w = keep("w", P(25, 470)), e = keep("e", P(900, 470)), ul = keep("ul", P(195, 125)), lr = keep("lr", P(733, 818)),
      ur = keep("ur", P(797, 188)), ll = keep("ll", P(130, 753)), tp = keep("t", P(576, 52)), bt = keep("bt", P(355, 880));
    return g.line(w, e) + g.line(ul, lr) + g.line(ur, ll) + g.line(tp, bt)
      + g.arc(O, e, ul, 230, { arrows: true }) + g.arc(O, ur, w, 118, { arrows: true })
      + g.arc(O, ll, bt, 222, { arrows: true }) + g.arc(O, bt, lr, 226, { arrows: true })
      + g.text(P(628, 226), "127°", 15) + g.text(P(412, 318), "140°", 15) + g.text(P(283, 715), "35°", 15) + g.text(P(510, 756), "가", 17);
  });

  const figT29 = draw([30, 22, 910, 665], 320, "두 직선과 한 선이 한 점에서 만나는 그림", g => {
    const { P, keep } = g, O = keep("O", P(460, 355));
    const w = keep("w", P(38, 355)), e = keep("e", P(902, 355)), ul = keep("ul", P(186, 31)), lr = keep("lr", P(716, 658)), ur = keep("ur", P(836, 134));
    return g.line(w, e) + g.line(ul, lr) + g.line(O, ur)
      + g.arc(O, ur, w, 104) + g.arc(O, e, ul, 56) + g.arc(O, ul, w, 36) + g.arc(O, e, ur, 80)
      + g.text(P(470, 216), "150°") + g.text(P(740, 290), "130°") + g.leader(P(676, 287), P(482, 301), P(560, 268))
      + g.text(P(318, 448), "㉠", 18) + g.text(P(622, 442), "㉡", 18)
      + g.leader(P(330, 412), P(424, 337), P(350, 338)) + g.leader(P(614, 408), P(538, 338), P(596, 340));
  });

  const figT210 = draw([35, 45, 915, 725], 300, "두 직선과 한 선이 한 점에서 만나는 그림", g => {
    const { P, keep } = g, O = keep("O", P(467, 458));
    const a = keep("g", P(127, 238)), c = keep("c", P(810, 680)), n = keep("n", P(88, 610)), r = keep("r", P(843, 306)), m = keep("m", P(658, 100));
    return g.line(a, c) + g.line(n, r) + g.line(O, m)
      + g.arc(O, m, a, 80) + g.arc(O, m, n, 58) + g.arc(O, n, c, 47) + g.arc(O, c, r, 92)
      + g.text(P(435, 330), "㉠", 17) + g.text(P(325, 455), "140°") + g.text(P(630, 476), "55°") + g.text(P(461, 556), "㉡", 17)
      + g.text(P(84, 216), "ㄱ") + g.text(P(854, 702), "ㄷ") + g.text(P(54, 626), "ㄴ") + g.text(P(886, 292), "ㄹ") + g.text(P(668, 68), "ㅁ");
  });

  const figT211 = draw([62, 45, 940, 735], 300, "두 직선과 한 선이 점 ㅇ에서 만나는 그림", g => {
    const { P, keep } = g, O = keep("O", P(468, 463));
    const a = keep("g", P(468, 110)), n = keep("n", P(127, 228)), r = keep("r", P(790, 691)), d = keep("d", P(128, 645)), m = keep("m", P(864, 263));
    return g.line(O, a) + g.line(n, r) + g.line(d, m)
      + g.arc(O, m, a, 56) + g.arc(O, d, r, 46)
      + g.text(P(540, 355), "㉮", 18) + g.text(P(459, 567), "㉯", 18)
      + g.text(P(470, 74), "ㄱ") + g.text(P(92, 198), "ㄴ") + g.text(P(904, 245), "ㅁ") + g.text(P(82, 664), "ㄷ") + g.text(P(834, 710), "ㄹ") + g.text(P(396, 464), "ㅇ");
  });

  /* ---------------- 개념탐구 3 예제·Mission ---------------- */
  /* 14개의 꼭짓점을 차례로 이은 닫힌 선 */
  const figT3 = draw([90, 40, 962, 938], 300, "작은 도형 4개가 선으로 이어진 그림", g => {
    const { P, keep } = g;
    const v = [[485, 62], [630, 135], [305, 392], [235, 368], [190, 325], [240, 257], [350, 238], [308, 828], [250, 918], [155, 918], [110, 778], [878, 556], [942, 800], [762, 830]].map((p, i) => keep(`V${i}`, P(...p)));
    const n = v.length;
    const arcs = v.map((p, i) => {
      const a = v[(i + n - 1) % n], b = v[(i + 1) % n];
      const small = FK.norm(dir(p, b) - dir(p, a)) <= 180;
      return g.arc(p, small ? a : b, small ? b : a, 22);
    }).join("");
    return g.path(v, true) + arcs;
  });

  const fig31 = draw([145, 45, 1020, 600], 310, "삼각형 ABC에서 두 각을 이등분한 선이 점 O에서 만나는 그림", g => {
    const { P, keep } = g;
    const A = keep("A", P(368, 112)), B = keep("B", P(200, 563)), C = keep("C", P(955, 565)), O = keep("O", P(447, 392));
    return g.path([A, B, C], true) + g.line(B, O) + g.line(O, C)
      + g.arc(A, B, C, 57) + g.arc(O, B, C, 45)
      + g.ring(P(242, 507), 2.8) + g.ring(P(264, 545), 2.8) + g.tri(P(843, 503), 3.2) + g.tri(P(835, 545), 3.2)
      + g.text(P(368, 72), "A", 18) + g.text(P(167, 566), "B", 18) + g.text(P(992, 566), "C", 18) + g.text(P(443, 353), "O", 18) + g.text(P(398, 210), "72°");
  });

  const fig32 = draw([30, 30, 1050, 618], 330, "삼각형 ㄱㄴㄷ에 수직인 선과 각을 이등분하는 선을 그은 그림", g => {
    const { P, keep } = g;
    const A = keep("A", P(547, 90)), B = keep("B", P(85, 557)), C = keep("C", P(990, 565)), D = keep("D", P(545, 561)), E = keep("E", P(733, 290));
    keep("O", P(546, 368));
    return g.path([A, B, C], true) + g.line(A, D) + g.line(B, E) + g.square(D, C, A, 25)
      + g.ring(P(146, 514), 2.2) + g.ring(P(163, 545), 2.2)
      + g.text(P(550, 52), "ㄱ") + g.text(P(48, 563), "ㄴ") + g.text(P(1030, 570), "ㄷ") + g.text(P(545, 596), "ㄹ") + g.text(P(782, 283), "ㅁ") + g.text(P(507, 420), "ㅇ");
  });

  const fig33 = draw([25, 25, 830, 740], 290, "안쪽에 두 점 ㄱ, ㄴ이 있는 도형", g => {
    const { P, keep } = g;
    const L = keep("L", P(40, 300)), T = keep("T", P(333, 45)), U = keep("U", P(712, 105)), E = keep("E", P(815, 447)), F = keep("F", P(650, 725)),
      G = keep("G", P(291, 361)), N = keep("N", P(525, 361)), H = keep("H", P(268, 680));
    return g.path([L, T, U, E, F, G, N, H], true)
      + g.arc(L, H, T, 40) + g.arc(T, L, U, 40) + g.arc(U, T, E, 42) + g.arc(E, U, F, 38) + g.arc(F, E, G, 58)
      + g.arc(H, N, L, 62) + g.arc(G, F, N, 66) + g.arc(N, G, H, 62)
      + g.text(P(166, 296), "100°") + g.text(P(390, 138), "130°") + g.text(P(640, 180), "116°") + g.text(P(708, 432), "132°") + g.text(P(648, 616), "75°") + g.text(P(290, 573), "70°")
      + g.text(P(254, 350), "ㄱ") + g.text(P(562, 350), "ㄴ");
  });

  const fig34 = draw([30, 60, 890, 918], 280, "여러 각을 표시한 도형", g => {
    const { P, keep } = g;
    const v = {
      T: P(455, 72), U: P(752, 192), E: P(876, 488), F: P(758, 783), Z: P(460, 905), V: P(459, 347),
      W: P(668, 572), X: P(125, 572), Y: P(420, 430), H: P(163, 782), L: P(42, 488), Q: P(163, 193)
    };
    Object.entries(v).forEach(([key, p]) => keep(key, p));
    const { T, U, E, F, Z, V, W, X, Y, H, L, Q } = v;
    return g.path([T, U, E, F, Z, V, W, X, Y, H, L, Q], true)
      + g.arc(T, Q, U, 55) + g.arc(U, T, E, 57) + g.arc(E, U, F, 56) + g.arc(F, E, Z, 57) + g.arc(Z, F, V, 62)
      + g.arc(V, Z, W, 72) + g.arc(W, V, X, 70) + g.arc(X, W, Y, 90) + g.arc(Y, X, H, 85)
      + g.arc(H, Y, L, 62) + g.arc(L, H, Q, 60) + g.arc(Q, L, T, 56);
  });

  const figT36 = draw([30, 20, 840, 685], 270, "삼각형 ㄱㄴㄷ의 안쪽 점 ㅇ과 세 꼭짓점을 이은 그림", g => {
    const { P, keep } = g;
    const A = keep("A", P(553, 75)), B = keep("B", P(90, 640)), C = keep("C", P(765, 636)), O = keep("O", P(490, 450));
    return g.path([A, B, C], true) + g.line(A, O) + g.line(B, O) + g.line(C, O)
      + g.cross(P(520, 141), 2.6) + g.cross(P(562, 148), 2.6) + g.ring(P(161, 588), 2.7) + g.ring(P(179, 620), 2.7) + g.tri(P(720, 574), 3.4) + g.tri(P(695, 616), 3.4)
      + g.text(P(556, 38), "ㄱ") + g.text(P(53, 654), "ㄴ") + g.text(P(808, 640), "ㄷ") + g.text(P(532, 431), "ㅇ");
  });

  const figT37 = draw([40, 12, 805, 785], 270, "삼각형의 두 밑각을 나눈 선을 그은 그림", g => {
    const { P, keep } = g;
    const B = keep("B", P(100, 748)), C = keep("C", P(735, 748)), D = keep("D", P(417, 634)), E = keep("E", P(417, 483)), A = keep("A", P(417, 199)), F = keep("F", P(341, 68));
    return g.line(B, C) + g.line(B, A) + g.line(F, C) + g.path([B, E, C]) + g.path([B, D, C])
      + g.arc(A, F, B, 36) + g.arc(E, B, C, 36) + g.arc(D, B, C, 38)
      + [P(149, 691), P(160, 716), P(168, 739)].map(p => g.ring(p, 2)).join("")
      + [P(684, 689), P(666, 711), P(657, 736)].map(p => g.cross(p, 2)).join("")
      + g.text(P(418, 712), "140°")
      + g.text(P(335, 36), "ㅂ") + g.text(P(444, 180), "ㄱ") + g.text(P(417, 452), "ㅁ") + g.text(P(417, 604), "ㄹ") + g.text(P(66, 757), "ㄴ") + g.text(P(776, 756), "ㄷ");
  });

  const figT38 = draw([25, 45, 1085, 745], 320, "각 ㉠과 꺾인 선의 각을 표시한 그림", g => {
    const { P, keep } = g;
    const O = keep("O", P(40, 716)), e = keep("e", P(1070, 724)), t = keep("t", P(832, 62)),
      p1 = keep("p1", P(650, 215)), p2 = keep("p2", P(750, 336)), p3 = keep("p3", P(627, 407)), p4 = keep("p4", P(765, 528)), p5 = keep("p5", P(652, 721));
    return g.line(O, e) + g.line(O, t) + g.path([p1, p2, p3, p4, p5]) + g.square(p1, O, p2, 30)
      + g.arc(O, e, p1, 90) + g.arc(p2, p1, p3, 46) + g.arc(p3, p4, p2, 50) + g.arc(p4, p3, p5, 46) + g.arc(p5, e, p4, 48)
      + g.text(P(206, 655), "㉠", 18) + g.text(P(630, 336), "80°") + g.text(P(745, 418), "70°") + g.text(P(612, 538), "100°") + g.text(P(778, 680), "60°");
  });

  const figT39 = draw([30, 20, 1005, 830], 330, "삼각형의 세 꼭짓점을 지나는 직선과 각을 표시한 그림", g => {
    const { P, keep } = g;
    const A = keep("A", P(597, 62)), B = keep("B", P(309, 697)), C = keep("C", P(840, 697)),
      a1 = keep("a1", P(283, 41)), a2 = keep("a2", P(930, 85)), b1 = keep("b1", P(42, 605)), b2 = keep("b2", P(546, 788)), c1 = keep("c1", P(660, 802)), c2 = keep("c2", P(990, 617));
    return g.face([A, B, C], "#d8d8d8") + g.path([A, B, C], true) + g.line(a1, a2) + g.line(b1, b2) + g.line(c1, c2)
      + g.arc(A, a1, B, 70) + g.arc(A, B, C, 96) + g.arc(A, C, a2, 70)
      + g.arc(B, A, b1, 50) + g.arc(B, C, A, 72) + g.arc(B, b2, C, 130)
      + g.arc(C, c2, A, 66) + g.arc(C, A, B, 70) + g.arc(C, B, c1, 108)
      + g.text(P(474, 128), "㉠", 17) + g.text(P(715, 140), "㉤", 17) + g.text(P(590, 232), "46°") + g.text(P(248, 610), "95°")
      + g.text(P(432, 628), "㉡", 17) + g.text(P(733, 630), "㉣", 17) + g.text(P(654, 750), "㉢", 17) + g.text(P(894, 586), "82°")
      + g.text(P(352, 795), "20°") + g.leader(P(426, 798), P(456, 731), P(522, 778));
  });

  const figT310 = draw([40, 40, 890, 962], 280, "각을 표시한 도형", g => {
    const { P, keep } = g;
    const T = keep("T", P(485, 60)), Q = keep("Q", P(148, 256)), L = keep("L", P(57, 573)), H = keep("H", P(356, 920)), W = keep("W", P(778, 621)),
      V = keep("V", P(312, 452)), Z = keep("Z", P(871, 944)), E = keep("E", P(871, 378));
    return g.path([T, Q, L, H, W, V, Z, E], true)
      + g.arc(T, Q, E, 75) + g.arc(Q, L, T, 70) + g.arc(L, H, Q, 72) + g.arc(H, W, L, 75) + g.arc(W, V, H, 80)
      + g.arc(V, Z, W, 122) + g.arc(E, T, Z, 76) + g.arc(Z, E, V, 88)
      + g.text(P(464, 196), "110°") + g.text(P(320, 325), "136°") + g.text(P(250, 560), "124°") + g.text(P(368, 788), "95°")
      + g.text(P(474, 404), "22°") + g.leader(P(516, 474), P(436, 521), P(505, 525))
      + g.text(P(702, 514), "55°") + g.leader(P(641, 545), P(692, 624), P(625, 612))
      + g.text(P(690, 396), "130°") + g.text(P(808, 808), "㉠", 18);
  });

  const figT311 = draw([65, 45, 1120, 985], 300, "삼각형 4개가 선으로 이어진 도형", g => {
    const { P, keep } = g;
    const v = [[147, 290], [85, 690], [1101, 376], [1060, 678], [630, 167], [990, 65], [410, 965], [740, 950]].map((p, i) => keep(`V${i}`, P(...p)));
    const [a, b, c, d, e, f, h, i] = v;
    const O = keep("O", P(711, 496));
    return g.path(v, true)
      + g.arc(a, b, i, 70) + g.arc(b, c, a, 55) + g.arc(c, b, d, 55) + g.arc(d, c, e, 72)
      + g.arc(e, d, f, 70) + g.arc(f, e, h, 60) + g.arc(h, i, f, 58) + g.arc(i, a, h, 68)
      + g.arc(O, b, h, 68) + g.text(P(576, 596), "40°");
  });

  /* ---------------- 예제 1-4, 개념탐구 2 본문, Mission 2(21쪽) ---------------- */
  const fig14 = draw([30, 25, 985, 760], 290, "6개의 직선이 한 점에서 만나는 그림", g => {
    const { P, keep } = g;
    keep("O", P(562, 369));
    const six = [[[827, 750], [340, 37]], [[976, 393], [36, 333]], [[880, 543], [256, 202]], [[972, 129], [95, 649]], [[727, 88], [362, 724]], [[559, 64], [564, 715]]];
    return six.map(([a, b], i) => g.line(keep(`A${i}`, P(...a)), keep(`B${i}`, P(...b)))).join("");
  });
  const figRulers = draw([55, 30, 1380, 425], 360, "직각삼각형 모양의 삼각자 2개", g => {
    const { P, keep } = g;
    const a = keep("a", P(68, 47)), b = keep("b", P(70, 408)), c = keep("c", P(426, 406));
    const d = keep("d", P(825, 95)), e = keep("e", P(827, 406)), f = keep("f", P(1362, 404));
    const hole = (x, y) => { const q = P(x, y); return `<circle cx="${q[0]}" cy="${q[1]}" r="${g.R(25)}" stroke-width="2.2"/>`; };
    return g.path([a, b, c], true) + g.path([d, e, f], true)
      + g.square(b, a, c, 38) + g.square(e, d, f, 37)
      + g.arc(a, b, c, 80) + g.arc(d, e, f, 60)
      + g.text(P(110, 172), "45°", 13) + g.text(P(874, 190), "60°", 14)
      + hole(185, 292) + hole(968, 292);
  });
  const figM2b = draw([20, 45, 1095, 745], 300, "직선 위의 한 점에서 반직선 3개를 그어 각 가, ㉠, ㉡, 각 나를 나타낸 그림", g => {
    const { P, keep } = g;
    const O = keep("O", P(556, 727)), w = keep("w", P(32, 726)), e = keep("e", P(1080, 731));
    const top = keep("top", P(558, 62)), mid = keep("mid", P(765, 95)), low = keep("low", P(890, 155));
    return g.line(w, e) + g.line(O, top) + g.line(O, mid) + g.line(O, low)
      + g.arc(O, top, w, 64) + g.arc(O, e, low, 65)
      + g.arc(O, mid, top, 100) + g.arc(O, low, mid, 120)
      + g.leader(P(494, 462), P(573, 624), P(590, 470))
      + g.leader(P(738, 490), P(609, 608), P(640, 505))
      + g.text(P(432, 464), "㉠", 18) + g.text(P(795, 487), "㉡", 18)
      + g.text(P(437, 655), "가", 20) + g.text(P(692, 657), "나", 20);
  });
  const frac = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}" style="display:inline-grid;grid-template-rows:auto auto;vertical-align:middle;text-align:center;line-height:1.2;margin:0 .1em;white-space:nowrap"><span style="border-bottom:1.35px solid currentColor;padding:0 .15em">${n}</span><span style="padding:0 .15em">${d}</span></span>`;
  const column = items => `<div style="margin-top:8px;line-height:1.65">${items.map(t => `<div style="white-space:nowrap">${t}</div>`).join("")}</div>`;

  const choices = items => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(11.5em,1fr));gap:6px 12px;margin-top:10px">${items.map(t => `<span style="white-space:nowrap">${t}</span>`).join("")}</div>`;

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, {
    "4-1-u2-t1": {
      prompt: `도서관 (점 ㄱ), 마트 (점 ㄴ), 선호네 집 (점 ㄷ) 위치를 선으로 이어 삼각형 ㄱㄴㄷ을 만들려고 한다. 삼각형의 세 각 사이에는 다음과 같은 관계가 있다. 선호네 집의 위치를 나타내는 점을 그림 지도에서 찾아 ○표 하여라.<div style="margin:12px auto 0;padding:6px 12px;border:1px solid #444;border-radius:10px;width:fit-content;max-width:100%;box-sizing:border-box">• 각 ㄱㄴㄷ은 각 ㄴㄷㄱ보다 35° 작습니다.<br>• 각 ㄷㄱㄴ은 각 ㄴㄷㄱ보다 50° 큽니다.</div>${map(false)}`,
      answer: "도서관의 오른쪽 아래에 있는 점(○표)",
      answerVisual: map(true),
      solution: "각 ㄴㄷㄱ을 기준으로 하면 각 ㄱㄴㄷ은 35° 작고, 각 ㄷㄱㄴ은 50° 큽니다.<br>삼각형의 세 각의 합은 180°이므로 각 ㄴㄷㄱ의 3배는 180° + 35° − 50° = 165°입니다.<br>각 ㄴㄷㄱ은 165° ÷ 3 = 55°, 각 ㄱㄴㄷ은 55° − 35° = 20°, 각 ㄷㄱㄴ은 55° + 50° = 105°입니다.<br>점 ㄱ에서 잰 각이 105°이고 점 ㄴ에서 잰 각이 20°인 점은 도서관의 오른쪽 아래에 있는 점입니다."
    },
    "4-1-u2-t1-2": {
      prompt: `오른쪽 그림과 같이 직선 ㄱㅂ 위에 같은 크기의 각 5개를 그렸다. 찾을 수 있는 크고 작은 예각은 모두 몇 개인가?${fig11}`,
      answer: "9개",
      solution: "평각 180°를 똑같이 5개로 나누었으므로 작은 각 하나는 180° ÷ 5 = 36°입니다.<br>예각은 90°보다 작은 각이므로 작은 각 1개짜리(36°)와 2개짜리(72°)만 예각입니다.<br>1개짜리 각은 5개, 2개짜리 각은 4개이므로 예각은 모두 5 + 4 = 9(개)입니다."
    },
    "4-1-u2-t1-3": {
      prompt: `오른쪽 그림에서 찾을 수 있는 둔각의 개수가 최대일 때, 크고 작은 둔각은 모두 몇 개인가?${fig12}`,
      answer: "8개",
      solution: "세로선과 직선은 직각으로 만납니다. 세로선의 같은 쪽에 있는 두 선으로 만든 각은 90°보다 클 수 없습니다.<br>그러므로 둔각은 세로선의 왼쪽 선 하나와 오른쪽 선 하나를 골라야 생깁니다.<br>왼쪽에 3개, 오른쪽에 3개의 선이 있으므로 고르는 방법은 3 × 3 = 9(가지)입니다.<br>직선의 양쪽을 고른 각은 180°(평각)이므로 빼면, 둔각은 가장 많을 때 9 − 1 = 8(개)입니다."
    },
    "4-1-u2-t1-4": {
      prompt: `다음 보기 중에서 항상 옳은 것을 모두 골라라.${choices(["① (예각)+(예각)=(둔각)", "② (둔각)−(예각)=(예각)", "③ (예각)+(둔각)&gt;(평각)", "④ (평각)−(둔각)=(예각)", "⑤ (직각)+(예각)=(둔각)", "⑥ (둔각)−(예각)&gt;(직각)"])}`,
      answer: "④, ⑤",
      solution: "① 30° + 40° = 70°처럼 두 예각의 합이 예각일 수 있습니다.<br>② 170° − 10° = 160°처럼 차가 둔각일 수 있습니다.<br>③ 10° + 100° = 110°처럼 합이 180°보다 작을 수 있습니다.<br>④ 둔각은 90°보다 크고 180°보다 작으므로 180°에서 둔각을 빼면 항상 90°보다 작은 예각입니다.<br>⑤ 90°에 예각을 더하면 항상 90°보다 크고 180°보다 작은 둔각입니다.<br>⑥ 100° − 60° = 40°처럼 차가 90°보다 작을 수 있습니다.<br>따라서 항상 옳은 것은 ④, ⑤입니다."
    },
    "4-1-u2-t1-5": {
      prompt: `오른쪽 그림과 같이 6개의 직선이 한 점에서 만날 때, 생기는 맞꼭지각은 모두 몇 쌍인가?${fig14}`,
      answer: "30쌍",
      solution: "직선 2개가 만나면 맞꼭지각이 2쌍 생깁니다.<br>직선 6개에서 2개를 고르는 방법은 5 + 4 + 3 + 2 + 1 = 15(가지)입니다.<br>고를 때마다 2쌍씩 생기므로 맞꼭지각은 모두 15 × 2 = 30(쌍)입니다."
    },
    "4-1-u2-t1-8": {
      prompt: `다음 보기 중에서 옳지 않은 것을 모두 골라라.${column(["① (평각) − (예각) = (둔각)", "② (예각) + (둔각) = (평각)", "③ (직각) + (예각) = (둔각)", "④ (둔각) − (예각) = (직각)", "⑤ (평각) − (둔각) = (예각)", "⑥ (둔각) + (둔각) = (평각)", "⑦ (직각) − (예각) = (예각)", "⑧ (예각) + (예각) = (직각)", "⑨ (예각) + (예각) &gt; (직각)", "⑩ (예각) + (예각) &lt; (직각)"])}`,
      answer: "②, ④, ⑥, ⑧, ⑨, ⑩",
      solution: "①, ③, ⑤, ⑦은 어떤 각을 넣어도 항상 옳습니다.<br>② 10° + 100° = 110°처럼 평각이 아닐 수 있습니다.<br>④ 150° − 20° = 130°처럼 직각이 아닐 수 있습니다.<br>⑥ 둔각 2개의 합은 180°보다 크므로 평각이 될 수 없습니다.<br>⑧, ⑨ 20° + 30° = 50°처럼 합이 직각보다 작을 수 있습니다.<br>⑩ 60° + 70° = 130°처럼 합이 직각보다 클 수 있습니다.<br>따라서 옳지 않은 것은 ②, ④, ⑥, ⑧, ⑨, ⑩입니다."
    },
    "4-1-u2-t1-6": {
      prompt: `다음 그림은 직선을 크기가 같은 8개의 각으로 나눈 것이다. 그림에서 찾을 수 있는 예각은 모두 몇 개인가?${figM1}`,
      answer: "21개",
      solution: "직선이 이루는 180°를 8개로 똑같이 나누었으므로 작은 각 4개를 모으면 90°(직각)입니다.<br>그러므로 예각은 작은 각 1개, 2개, 3개로 이루어진 각입니다.<br>1개짜리는 8개, 2개짜리는 7개, 3개짜리는 6개이므로 모두 8 + 7 + 6 = 21(개)입니다."
    },
    "4-1-u2-t1-7": {
      prompt: `다음 그림에서 찾을 수 있는 예각의 개수가 최대일 때, 예각은 모두 몇 개인가?${figM2}`,
      answer: "8개",
      solution: "작은 각을 왼쪽부터 ①, ②, ③, ④, ⑤라고 하면 직각 표시에서 ② + ③ = 90°이고, ① + ④ + ⑤ = 90°입니다.<br>작은 각 ①~⑤ 5개는 모두 예각입니다.<br>④ + ⑤는 90°보다 작고, ③ + ④도 90°보다 작게 할 수 있습니다.<br>① + ②가 예각이려면 ①이 ③보다 작아야 하고, ③ + ④ + ⑤가 예각이려면 ③이 ①보다 작아야 하므로 둘 중 하나만 예각이 됩니다.<br>나머지 각은 90°이거나 90°보다 크므로 예각은 가장 많을 때 5 + 2 + 1 = 8(개)입니다."
    },
    "4-1-u2-t1-9": {
      prompt: `다음 그림은 직각을 4개의 선분으로 나눈 것이다. 그림에서 찾을 수 있는 예각은 모두 몇 개인가?${figM4}`,
      answer: "14개",
      solution: "직각을 선분 4개로 나누면 작은 각이 5개 생깁니다.<br>작은 각 1개짜리는 5개, 2개짜리는 4개, 3개짜리는 3개, 4개짜리는 2개입니다.<br>작은 각 5개를 모두 합친 각은 직각이므로 예각이 아닙니다.<br>따라서 예각은 5 + 4 + 3 + 2 = 14(개)입니다."
    },
    "4-1-u2-t1-10": {
      prompt: `다음 그림은 선분 ㄱㄴ 위의 한 점 ㄷ에서 5개의 선분 ㄷㄹ, ㄷㅁ, ㄷㅂ, ㄷㅅ, ㄷㅇ을 그은 것이다. 그림에서 180°보다 작은 각은 모두 몇 개인가?${figM5}`,
      answer: "20개",
      solution: "점 ㄷ에서 나간 선분은 ㄷㄱ, ㄷㄹ, ㄷㅁ, ㄷㅂ, ㄷㄴ, ㄷㅅ, ㄷㅇ으로 7개입니다.<br>선분 2개를 고르는 방법은 6 + 5 + 4 + 3 + 2 + 1 = 21(가지)입니다.<br>두 선분을 고를 때마다 180°보다 작은 각이 1개 생기지만, ㄷㄱ과 ㄷㄴ을 고르면 180°입니다.<br>따라서 180°보다 작은 각은 21 − 1 = 20(개)입니다."
    },
    "4-1-u2-t1-11": {
      prompt: `다음 그림과 같이 7개의 직선이 한 점에서 만날 때, 생기는 맞꼭지각은 모두 몇 쌍인가?${figM6}`,
      answer: "42쌍",
      solution: "직선 2개를 고르면 맞꼭지각이 2쌍 생깁니다.<br>작은 각 여러 개를 합친 각의 맞꼭지각도 두 직선을 고른 것으로 한 번씩 셀 수 있습니다.<br>직선 7개에서 2개를 고르는 방법은 6 + 5 + 4 + 3 + 2 + 1 = 21(가지)입니다.<br>따라서 맞꼭지각은 모두 21 × 2 = 42(쌍)입니다."
    },
    "4-1-u2-t2": {
      prompt: `오른쪽 그림과 같은 삼각자 2개가 있다. 두 삼각자를 모서리가 일치하도록 포개거나 모서리끼리 맞대어서 형성할 수 있는 180° 이하의 각도를 모두 구하여라.${figRulers}`,
      answer: "15°, 30°, 45°, 60°, 75°, 90°, 105°, 120°, 135°, 150°, 180°",
      solution: "삼각자의 각은 45°, 45°, 90°와 30°, 60°, 90°입니다.<br>두 삼각자를 맞대면 각의 합이 생깁니다: 75°, 105°, 135°, 120°, 150°, 180°<br>두 삼각자를 포개면 각의 차가 생깁니다: 15°, 30°, 45°, 60°<br>삼각자의 각 90°도 그대로 만들 수 있습니다.<br>따라서 15°, 30°, 45°, 60°, 75°, 90°, 105°, 120°, 135°, 150°, 180°입니다."
    },
    "4-1-u2-t2-2": {
      prompt: `세 각이 모두 60°인 삼각형 모양의 색종이 3장을 오른쪽 그림과 같이 15°씩 겹치게 이어 붙였다. 각 ㄱㄴㄷ의 각도를 구하여라.${fig21}`,
      answer: "150°",
      solution: "색종이 3장의 점 ㄴ에 모인 각을 더하면 60° × 3 = 180°입니다.<br>겹친 곳은 2군데이고 15°씩이므로 겹친 각은 15° × 2 = 30°입니다.<br>따라서 각 ㄱㄴㄷ은 180° − 30° = 150°입니다."
    },
    "4-1-u2-t2-3": {
      prompt: `오른쪽 그림에서 표시된 각 ㉠, 각 ㉡, 각 ㉢의 크기를 각각 구하여라.${fig22}`,
      answer: "㉠ 100°, ㉡ 150°, ㉢ 230°",
      solution: "가로선과 세로선은 직각으로 만나므로 왼쪽 위로 간 선과 세로선 사이의 각은 90° − 30° = 60°입니다.<br>㉠ = 60° + 40° = 100°입니다.<br>오른쪽 위로 간 선과 오른쪽 가로선 사이의 각은 90° − 40° = 50°이므로 ㉡ = 100° + 50° = 150°입니다.<br>㉢은 왼쪽 가로선에서 아래로 돌아 잰 각이므로 180° + 50° = 230°입니다."
    },
    "4-1-u2-t2-4": {
      prompt: `오른쪽 그림에서 각 가나라는 직각이고, 각 가나마의 크기는 각 라나마의 크기의 4배이고, 각 마나다의 크기는 각 마나바의 크기의 5배일 때, 각 라나바의 크기는 몇 도인가?${fig23}`,
      answer: "42°",
      solution: "각 가나마는 직각 가나라(90°)와 각 라나마를 합한 각입니다.<br>각 가나마가 각 라나마의 4배이므로 90°는 각 라나마의 3배이고, 각 라나마는 90° ÷ 3 = 30°입니다.<br>각 마나다는 180° − (90° + 30°) = 60°이고, 각 마나바는 60° ÷ 5 = 12°입니다.<br>따라서 각 라나바는 30° + 12° = 42°입니다."
    },
    "4-1-u2-t2-5": {
      prompt: `오른쪽 도형에서 ㉠과 ㉡의 각도의 차를 구하여라.<br>(단, 점 ㄱ과 점 ㄴ, 점 ㄷ과 점 ㄹ을 이은 선은 각각 직선이다.)${fig24}`,
      answer: "19°",
      solution: "직선 ㄷㄹ과 직선 ㄱㄴ이 만난 곳에서 점 ㄷ 쪽과 점 ㄴ 쪽 사이의 각은 88° + 32° = 120°입니다.<br>마주 보는 각은 크기가 같으므로 ㉠ + 41° = 120°이고, ㉠ = 79°입니다.<br>직선 ㄷㄹ 위에서 ㉡ = 180° − 120° = 60°입니다.<br>따라서 두 각도의 차는 79° − 60° = 19°입니다."
    },
    "4-1-u2-t2-6": {
      prompt: `다음 도형에서 ㉠의 각도를 구하여라. (단, 점 ㄱ과 점 ㄴ, 점 ㄷ과 점 ㄹ을 이은 선은 각각 직선이다.)${figT26}`,
      answer: "111°",
      solution: "직선 ㄱㄴ의 왼쪽에서 점 ㄹ 쪽 선과 점 ㄴ 쪽 선 사이의 각은 180° − 89° − 48° = 43°입니다.<br>마주 보는 각은 크기가 같으므로 점 ㄱ 쪽 선과 점 ㄷ 쪽 선 사이의 각도 43°입니다.<br>직선 ㄱㄴ의 오른쪽에서 ㉠ = 180° − 43° − 26° = 111°입니다."
    },
    "4-1-u2-t2-7": {
      prompt: `다음 그림에서 각 ㉠의 크기는 각 가의 ${frac(1, 5)}이고, 각 ㉡의 크기는 각 나의 ${frac(1, 5)}이다. 각 ㉠과 각 ㉡의 크기의 합을 구하여라.${figM2b}`,
      answer: "30°",
      solution: "각 가는 각 ㉠의 5배이고, 각 나는 각 ㉡의 5배입니다.<br>그러므로 각 가와 각 나의 합은 각 ㉠과 각 ㉡의 합의 5배입니다.<br>직선 위의 각은 각 가, ㉠, ㉡, 각 나를 모두 합한 것이므로 180°는 ㉠ + ㉡의 6배입니다.<br>따라서 ㉠ + ㉡ = 180° ÷ 6 = 30°입니다."
    },
    "4-1-u2-t2-8": {
      prompt: `다음 그림에서 각 가의 크기를 구하여라.${figT28}`,
      answer: "52°",
      solution: "140°인 각의 옆 각은 180° − 140° = 40°이므로, 오른쪽 위로 간 선은 오른쪽 가로선과 40°를 이룹니다.<br>왼쪽 위로 간 선과 오른쪽 위로 간 선 사이의 각은 127° − 40° = 87°입니다.<br>마주 보는 각은 크기가 같으므로 아래쪽에서 35° + (각 가) = 87°입니다.<br>따라서 각 가 = 87° − 35° = 52°입니다."
    },
    "4-1-u2-t2-9": {
      prompt: `다음 도형에서 두 각 ㉠과 ㉡의 크기의 합을 구하여라.${figT29}`,
      answer: "80°",
      solution: "㉠과 130°인 각을 합하면 가로 직선이 이루는 각이므로 ㉠ = 180° − 130° = 50°입니다.<br>150°인 각과 ㉡을 합해도 180°이므로 ㉡ = 180° − 150° = 30°입니다.<br>따라서 ㉠ + ㉡ = 50° + 30° = 80°입니다."
    },
    "4-1-u2-t2-10": {
      prompt: `다음 그림에서 ㉠과 ㉡의 각도의 차를 구하여라.${figT210}`,
      answer: "40°",
      solution: "55°와 마주 보는 각, 곧 점 ㄱ 쪽 선과 점 ㄴ 쪽 선 사이의 각도 55°입니다.<br>140°인 각은 이 55°와 ㉠을 합한 각이므로 ㉠ = 140° − 55° = 85°입니다.<br>㉡은 55°와 합하여 180°가 되므로 ㉡ = 180° − 55° = 125°입니다.<br>따라서 두 각도의 차는 125° − 85° = 40°입니다."
    },
    "4-1-u2-t2-11": {
      prompt: `다음 그림에서 각 ㄱㅇㄹ의 크기가 125°일 때 ㉮와 ㉯의 각도의 차를 구하여라.${figT211}`,
      answer: "55°",
      solution: "각 ㄱㅇㄹ은 ㉮와 각 ㅁㅇㄹ을 합한 각이므로 각 ㅁㅇㄹ = 125° − ㉮입니다.<br>직선 ㄷㅁ 위에서 ㉯와 각 ㅁㅇㄹ의 합은 180°이므로 ㉯ = 180° − 125° + ㉮ = 55° + ㉮입니다.<br>따라서 ㉮와 ㉯의 각도의 차는 55°입니다."
    },
    "4-1-u2-t3": {
      prompt: `오른쪽 그림에서 표시된 각들의 크기의 합을 구하여라.${figT3}`,
      answer: "1440°",
      solution: "바깥쪽에 생긴 작은 도형은 삼각형, 육각형, 오각형, 사각형입니다.<br>네 도형의 모든 각의 합은 180° + 720° + 540° + 360° = 1800°입니다.<br>표시하지 않은 각 4개는 가운데에 생긴 사각형의 네 각과 각각 마주 보는 각이므로 합이 360°입니다.<br>따라서 표시된 각들의 합은 1800° − 360° = 1440°입니다."
    },
    "4-1-u2-t3-2": {
      prompt: `오른쪽 그림과 같이 선분 <i>OB</i>와 선분 <i>OC</i>는 각 <i>B</i>와 각 <i>C</i>의 이등분선이고 각 <i>A</i>는 72°일 때, 각 <i>BOC</i>의 크기를 구하여라.${fig31}`,
      answer: "126°",
      solution: "삼각형 ABC에서 각 B와 각 C의 합은 180° − 72° = 108°입니다.<br>선분 OB와 OC가 두 각을 반씩 나누므로 ○ + △ = 108° ÷ 2 = 54°입니다.<br>삼각형 OBC에서 각 BOC = 180° − 54° = 126°입니다."
    },
    "4-1-u2-t3-3": {
      prompt: `오른쪽 그림에서 각 ㄴㄱㄷ은 87°, 각 ㄱㄴㄷ은 46°일 때, 각 ㄹㄱㄷ과 각 ㄴㅇㄹ의 크기의 합은 몇 도인가?${fig32}`,
      answer: "110°",
      solution: "삼각형 ㄱㄴㄷ에서 각 ㄱㄷㄴ = 180° − 87° − 46° = 47°입니다.<br>삼각형 ㄱㄹㄷ에서 각 ㄹㄱㄷ = 180° − 90° − 47° = 43°입니다.<br>○ 표시한 두 각은 같으므로 각 ㅇㄴㄹ = 46° ÷ 2 = 23°입니다.<br>삼각형 ㅇㄴㄹ에서 각 ㄴㅇㄹ = 180° − 90° − 23° = 67°입니다.<br>따라서 두 각의 합은 43° + 67° = 110°입니다."
    },
    "4-1-u2-t3-4": {
      prompt: `오른쪽 그림에서 각 ㄱ과 각 ㄴ의 크기의 합을 구하여라.${fig33}`,
      answer: "97°",
      solution: "70°인 꼭짓점과 75°인 꼭짓점을 이으면 육각형이 되고, 육각형의 여섯 각의 합은 720°입니다.<br>두 선이 만나는 곳의 위아래 삼각형은 마주 보는 각이 같으므로, 각 ㄱ과 각 ㄴ의 합은 새로 이은 선 쪽에 생긴 두 각의 합과 같습니다.<br>따라서 각 ㄱ + 각 ㄴ = 720° − (100° + 130° + 116° + 132° + 75° + 70°) = 720° − 623° = 97°입니다."
    },
    "4-1-u2-t3-5": {
      prompt: `오른쪽 그림에서 표시한 각들의 크기를 모두 더하면 몇 도인가?${fig34}`,
      answer: "1080°",
      solution: "아래의 두 꼭짓점을 이으면 팔각형이 되고, 팔각형의 여덟 각의 합은 180° × 6 = 1080°입니다.<br>새로 이은 선 때문에 아래의 두 꼭짓점에 각이 하나씩 더 생깁니다.<br>이 두 각의 합은, 마주 보는 각이 같으므로 안쪽 두 삼각형에 표시한 각 4개의 합과 같습니다.<br>따라서 표시한 각들의 합은 팔각형의 각의 합과 같은 1080°입니다."
    },
    "4-1-u2-t3-6": {
      prompt: `다음 그림에서 같은 기호는 같은 각도를 나타낸다. 각 ㄱ의 크기는 60°, 각 ㄴ은 각 ㄷ의 크기보다 20° 작을 때, 각 ㄱㅇㄷ의 크기를 구하여라.${figT36}`,
      answer: "115°",
      solution: "삼각형 ㄱㄴㄷ에서 각 ㄴ + 각 ㄷ = 180° − 60° = 120°입니다.<br>각 ㄴ이 각 ㄷ보다 20° 작으므로 각 ㄷ = (120° + 20°) ÷ 2 = 70°, 각 ㄴ = 50°입니다.<br>× 한 개는 60° ÷ 2 = 30°, △ 한 개는 70° ÷ 2 = 35°입니다.<br>삼각형 ㄱㅇㄷ에서 각 ㄱㅇㄷ = 180° − 30° − 35° = 115°입니다."
    },
    "4-1-u2-t3-7": {
      prompt: `다음 도형에서 각 ㅂㄱㄴ과 각 ㄴㅁㄷ의 크기를 구하여라.${figT37}`,
      answer: "각 ㅂㄱㄴ 120°, 각 ㄴㅁㄷ 100°",
      solution: "삼각형 ㄹㄴㄷ에서 ○ 한 개와 × 한 개의 합은 180° − 140° = 40°입니다.<br>삼각형 ㅁㄴㄷ의 두 밑각에는 ○와 ×가 2개씩 있으므로 각 ㄴㅁㄷ = 180° − 40° × 2 = 100°입니다.<br>삼각형 ㄱㄴㄷ의 두 밑각의 합은 40° × 3 = 120°이므로 각 ㄴㄱㄷ = 180° − 120° = 60°입니다.<br>직선 ㅂㄷ 위에서 각 ㅂㄱㄴ = 180° − 60° = 120°입니다."
    },
    "4-1-u2-t3-8": {
      prompt: `다음 그림에서 각 ㉠의 크기를 구하여라.${figT38}`,
      answer: "40°",
      solution: "㉠의 꼭짓점과 꺾인 점들을 이은 도형은 육각형이고, 육각형의 여섯 각의 합은 720°입니다.<br>60° 옆의 안쪽 각은 180° − 60° = 120°입니다.<br>70°인 꼭짓점은 안으로 들어가 있으므로 도형의 안쪽 각은 360° − 70° = 290°입니다.<br>따라서 ㉠ = 720° − (120° + 100° + 290° + 80° + 90°) = 40°입니다."
    },
    "4-1-u2-t3-9": {
      prompt: `다음 그림에서 ㉠,㉡,㉢,㉣,㉤의 각도의 합을 구하여라.${figT39}`,
      answer: "297°",
      solution: "위쪽 직선에서 ㉠ + ㉤ = 180° − 46° = 134°입니다.<br>왼쪽 아래 직선에서 ㉡ = 180° − 95° − 20° = 65°입니다.<br>삼각형의 세 각의 합에서 ㉣ = 180° − 46° − 65° = 69°입니다.<br>오른쪽 아래 직선에서 ㉢ = 180° − 82° − 69° = 29°입니다.<br>따라서 다섯 각의 합은 134° + 65° + 29° + 69° = 297°입니다."
    },
    "4-1-u2-t3-10": {
      prompt: `다음 도형에서 ㉠은 몇 도인지 구하여라.${figT310}`,
      answer: "48°",
      solution: "95°인 꼭짓점과 ㉠의 꼭짓점을 이으면 육각형이 되고, 육각형의 여섯 각의 합은 720°입니다.<br>두 선이 만나는 곳의 마주 보는 각이 같으므로, 새로 이은 선 쪽에 생긴 두 각의 합은 22° + 55° = 77°입니다.<br>따라서 ㉠ = 720° − (110° + 136° + 124° + 95° + 130° + 77°) = 720° − 672° = 48°입니다."
    },
    "4-1-u2-t3-11": {
      prompt: `다음 그림에서 표시된 40°를 제외한 8개의 각의 크기의 합은 몇 도인가?${figT311}`,
      answer: "440°",
      solution: "바깥쪽 삼각형 4개의 세 각을 모두 더하면 180° × 4 = 720°입니다.<br>40°가 있는 가운데 삼각형에서 나머지 두 각의 합은 180° − 40° = 140°입니다.<br>40°와 마주 보는 각이 있는 작은 삼각형에서도 나머지 두 각의 합은 140°입니다.<br>이 네 각은 바깥쪽 삼각형 4개의 표시하지 않은 각과 마주 보므로 크기가 같습니다.<br>따라서 8개의 각의 합은 720° − 140° × 2 = 440°입니다."
    }
  });
})(window);
