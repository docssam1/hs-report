// 4-1 심화 2단원 4~6유형(24~29쪽) 교재 원문.
// 평면도형 좌표는 교재 쪽(150dpi) 좌표를 바탕으로 하고, 각도는 지문·그림의 수와 정확히 맞게 계산해 놓는다.
// 각 그림의 점은 data-pts 에 남겨 원문 판서(advisor/boards-o-sim-u2b.js)가 읽는다.
// 답은 계산값이다(답안 책은 공식 정답지가 아니다. 예제 5-2는 손글씨 130°, 예제 6-4는 1:30과 다르다).
(function (root) {
  "use strict";
  const K = root.HSE_FIGURE_KIT;
  if (!K) return;
  const INK = "#222", F = 16, RAD = Math.PI / 180;
  const n = v => Math.round(v * 10) / 10;
  const xy = p => `${n(p[0])} ${n(p[1])}`;
  const at = (p, deg, len) => [p[0] + len * Math.cos(deg * RAD), p[1] - len * Math.sin(deg * RAD)];
  const dir = (v, p) => K.norm(Math.atan2(v[1] - p[1], p[0] - v[0]) / RAD);
  /* p에서 a° 방향 직선과 q에서 b° 방향 직선의 교점 */
  const meet = (p, a, q, b) => {
    const u = [Math.cos(a * RAD), -Math.sin(a * RAD)], w = [Math.cos(b * RAD), -Math.sin(b * RAD)];
    const t = ((q[0] - p[0]) * w[1] - (q[1] - p[1]) * w[0]) / (u[0] * w[1] - u[1] * w[0]);
    return [p[0] + t * u[0], p[1] + t * u[1]];
  };
  const cross = (a, b, c, d) => meet(a, dir(a, b), c, dir(c, d));

  const line = (a, b, { w = 1.4, dash = "" } = {}) =>
    `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const lines = (list, o) => list.map(([a, b]) => line(a, b, o)).join("");
  const dashed = (a, b, o) => line(a, b, Object.assign({ dash: "5 4" }, o));
  const fill = (pts, color = "#dcdcdc") => `<polygon points="${pts.map(p => `${n(p[0])},${n(p[1])}`).join(" ")}" fill="${color}" stroke="none"/>`;
  const path = (d, { w = 1.1, dash = "", color = "none" } = {}) =>
    `<path d="${d}" fill="${color}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const ring = (c, r, { w = 1.2, dash = "", color = "none", ink = INK } = {}) =>
    `<circle cx="${n(c[0])}" cy="${n(c[1])}" r="${r}" fill="${color}" stroke="${ink}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const word = (x, y, s, size = F) => K.text(x, y, s, { font: size });
  /* 각 표시: 꼭짓점 v, 두 변 위의 점 a·b (작은 쪽 각) */
  const mark = (v, a, b, o = {}) => {
    let from = dir(v, a), to = dir(v, b);
    if (K.norm(to - from) > 180) [from, to] = [to, from];
    return K.angleMark(Object.assign({ v, from, to, font: F, width: 1 }, o));
  };
  const right = (v, a, b, size = 10) => K.rightMark({ v, a: dir(v, a), b: dir(v, b), size, width: 1 });
  /* from → tip 방향의 화살촉 */
  const head = (from, tip, size = 7) => {
    const a = dir(tip, from);
    return `<path d="M${xy(tip)}L${xy(at(tip, a + 22, size))}L${xy(at(tip, a - 22, size))}Z" fill="${INK}" stroke="none"/>`;
  };
  /* 글자에서 각으로 가는 휜 이음선(원본에 화살촉이 있으면 arrow) */
  const lead = (from, ctrl, to, arrow = false) =>
    path(`M${xy(from)}Q${xy(ctrl)} ${xy(to)}`, { w: .9 }) + (arrow ? head(ctrl, to, 6) : "");

  const svg = (key, [x0, y0, x1, y1], aria, body, pts, { scale = 1.15, style = "margin:8px auto 2px", target = false } = {}) => {
    const w = x1 - x0, h = y1 - y0;
    const data = pts ? ` data-pts='${JSON.stringify(pts, (k, v) => (typeof v === "number" ? n(v) : v))}'` : "";
    return `<svg viewBox="${x0} ${y0} ${w} ${h}" style="width:100%;max-width:${Math.round(w * scale)}px;height:auto;display:block;${style}" role="img" aria-label="${aria}" data-fig="${key}"${target ? " data-board-target" : ""}${data}>${body}</svg>`;
  };
  const p = text => `<p style="word-break:keep-all;margin:0 0 4px">${text}</p>`;
  const sol = (...list) => list.join("<br>");
  const items = {};

  /* ===== 개념탐구 4 · 24쪽 ===== */
  {
    const B = [842.5, 449], C = [1048.8, 449];
    const D = meet(B, 49.3, C, 92.3), M = meet(B, 60.8, C, 112.8), A = meet(B, 72.3, C, 133.3);
    const Fp = cross(A, C, B, M), S = cross(A, C, B, D), O = cross(M, C, B, D);
    const body = lines([[B, C], [A, B], [A, C], [B, M], [M, C], [B, D], [D, C]])
      + mark(A, B, C, { r: 25, label: "61°", labelAt: [842, 334] }) + lead([861, 336], [903, 346], [893.5, 312], true)
      + mark(D, B, C, { r: 29, label: "43°", labelAt: [1017, 277] })
      + mark(M, B, C, { r: 24, label: "㉠", labelAt: [959.5, 285] })
      + word(890, 270, "ㄱ") + word(834, 462, "ㄴ") + word(1055, 462, "ㄷ") + word(1039.5, 208, "ㄹ") + word(961, 228, "ㅁ")
      + word(917, 286, "ㅂ") + word(942.5, 357, "ㅅ") + word(980, 313, "ㅇ");
    items["4-1-u2-t4"] = {
      prompt: p("오른쪽 도형에서 각 ㄱㄴㅁ와 각 ㅁㄴㄹ의 크기가 같고, 각 ㄱㄷㅁ과 각 ㅁㄷㄹ의 크기가 같을 때, ㉠은 몇 도인지 구하여라.")
        + svg("t4", [800, 198, 1064, 474], "삼각형 세 개가 밑변 ㄴㄷ을 함께 쓰는 도형", body, { A, B, C, D, M, F: Fp, S, O }),
      answer: "52°",
      solution: sol("각 ㄱㄴㅁ과 각 ㅁㄴㄹ은 크기가 같으므로 ●, 각 ㄱㄷㅁ과 각 ㅁㄷㄹ은 ×라 합니다.",
        "점 ㅂ에서 마주 보는 각이 같으므로 두 삼각형의 나머지 두 각의 합이 같습니다. 61° + ● = ㉠ + ×",
        "점 ㅇ에서도 마찬가지입니다. 43° + × = ㉠ + ●",
        "두 식을 더하면 61° + 43° + ● + × = ㉠ + ㉠ + ● + ×이므로 ㉠ + ㉠ = 104°입니다.",
        "따라서 ㉠ = 104° ÷ 2 = 52°입니다.")
    };
  }
  /* 예제 4-1 */
  {
    const L = [863, 903.5], Mb = [981.5, 903.5], Rr = [1071, 903.5];
    const T = meet(L, 45, Mb, 70), U = meet(Rr, 150, Mb, 135);
    const body = fill([L, T, Mb]) + fill([U, Rr, Mb]) + lines([[L, Rr], [L, T], [T, Mb], [U, Mb], [U, Rr]])
      + mark(L, Rr, T, { r: 27, label: "45°", labelAt: [915, 888] })
      + mark(Rr, L, U, { r: 37, label: "30°", labelAt: [1018, 891] })
      + mark(U, Mb, Rr, { r: 45, label: "15°", labelAt: [932, 796] }) + lead([928, 805], [924, 818], at(U, -37.5, 47))
      + mark(T, L, Mb, { r: 43, label: "25°", labelAt: [1070, 786] }) + lead([1054, 788], [1043, 786], at(T, 238, 45))
      + mark(Mb, U, T, { r: 22, label: "㉠", labelAt: [977.5, 868] });
    items["4-1-u2-t4-2"] = {
      prompt: p("오른쪽 그림에서 각 ㉠의 크기를 구하여라.")
        + svg("t4-2", [852, 706, 1090, 912], "색칠한 두 삼각형이 겹쳐진 도형", body, { L, M: Mb, R: Rr, T, U }),
      answer: "65°",
      solution: sol("45°와 25°가 있는 삼각형에서 밑변 위의 꼭짓점의 각은 180° − 45° − 25° = 110°입니다.",
        "15°와 30°가 있는 삼각형에서 밑변 위의 꼭짓점의 각은 180° − 15° − 30° = 135°입니다.",
        "두 각은 같은 점에 있고 ㉠만큼 겹칩니다. 곧은 선은 180°이므로 110° + 135° − ㉠ = 180°입니다.",
        "따라서 ㉠ = 245° − 180° = 65°입니다.")
    };
  }
  /* 예제 4-2 */
  {
    const s = 59.2, d = s / Math.SQRT2, x = 953.7, y = 1012.2;
    const V = [[x, y], [x + s, y], [x + s + d, y + d], [x + s + d, y + d + s], [x + s, y + 2 * d + s], [x, y + 2 * d + s], [x - d, y + d + s], [x - d, y + d]];
    const out = [45, 0, -45, -90, -135, -180, -225, -270];
    const ends = V.map((v, i) => at(v, out[i], 58.5));
    const where = [[987.5, 998], [1047, 1025.5], [1069, 1088], [1041, 1146], [979.5, 1169], [920, 1142.5], [899, 1081], [924.5, 1021.5]];
    const body = V.map((v, i) => line(V[(i + 7) % 8], ends[i])).join("")
      + V.map((v, i) => mark(v, ends[i], V[(i + 1) % 8], { r: 20, label: "㉠㉡㉢㉣㉤㉥㉦㉧"[i], labelAt: where[i], font: 15 })).join("");
    items["4-1-u2-t4-3"] = {
      prompt: p("오른쪽 그림은 모든 내각의 크기가 같은 팔각형의 각 변을 한쪽 방향으로 길게 늘인 것이다. ㉠, ㉡, ㉢, ㉣, ㉤, ㉥, ㉦, ㉧의 각도의 합을 구하여라.")
        + svg("t4-3", [864, 962, 1104, 1204], "변을 한쪽 방향으로 늘인 팔각형", body, { V, E: ends }),
      answer: "360°",
      solution: sol("팔각형은 삼각형 6개로 나눌 수 있으므로 내각의 합은 180° × 6 = 1080°입니다.",
        "내각의 크기가 모두 같으므로 한 내각은 1080° ÷ 8 = 135°입니다.",
        "한 꼭짓점에서 늘인 선과 만드는 각은 180° − 135° = 45°입니다.",
        "따라서 여덟 각의 합은 45° × 8 = 360°입니다.")
    };
  }
  /* 예제 4-3 */
  {
    const B = [936, 1337.5];
    const A = at(B, 162, 166), C = at(B, 26, 166), A2 = at(B, 180, 166), C2 = at(B, 44, 166);
    const X = cross(A, B, A2, C2);
    const body = lines([[A, B], [B, C], [A, C]]) + dashed(A2, B) + dashed(B, C2) + dashed(A2, C2)
      + mark(X, A, A2, { r: 24, label: "40°", labelAt: [794, 1312] })
      + mark(B, C, A, { r: 17, label: "136°", labelAt: [924, 1308] })
      + word(765, 1286, "ㄱ") + word(936, 1352, "ㄴ") + word(1097, 1265, "ㄷ");
    items["4-1-u2-t4-4"] = {
      prompt: p("오른쪽 그림은 삼각형 ㄱㄴㄷ을 점 ㄴ을 중심으로 돌려놓은 것이다. 각 ㄷㄱㄴ과 각 ㄱㄷㄴ의 크기가 같을 때 삼각형 ㄱㄴㄷ을 몇 도만큼 돌렸는지 구하여라.")
        + svg("t4-4", [752, 1210, 1108, 1362], "삼각형 ㄱㄴㄷ과 점 ㄴ을 중심으로 돌려놓은 점선 삼각형", body, { A, B, C, A2, C2, X }),
      answer: "18°",
      solution: sol("삼각형 ㄱㄴㄷ에서 각 ㄷㄱㄴ = (180° − 136°) ÷ 2 = 22°입니다.",
        "점선 삼각형은 같은 삼각형을 돌린 것이므로 왼쪽 끝 꼭짓점의 각도 22°입니다.",
        "40°는 점선과 변 ㄱㄴ이 만나 생기는 작은 삼각형의 바깥쪽 각이므로, 22°와 점 ㄴ에서의 각(돌린 각도)의 합입니다.",
        "따라서 돌린 각도는 40° − 22° = 18°입니다.")
    };
  }
  /* 예제 4-4 */
  {
    const P1 = [910, 1428], P2 = [1042, 1430], P3 = [1103, 1554.5], P4 = [1011.6, 1632.5], P5 = [863.5, 1541];
    const body = lines([[P1, P3], [P3, P5], [P5, P2], [P2, P4], [P4, P1]])
      + mark(P1, P3, P4, { r: 20 }) + mark(P2, P5, P4, { r: 20 }) + mark(P3, P1, P5, { r: 20 })
      + mark(P4, P1, P2, { r: 20 }) + mark(P5, P2, P3, { r: 20 });
    items["4-1-u2-t4-5"] = {
      prompt: p("오른쪽 도형에서 표시한 5개의 각의 크기의 합을 구하여라.")
        + svg("t4-5", [855, 1420, 1112, 1640], "다섯 개의 선분으로 된 별 모양", body, { P1, P2, P3, P4, P5 }),
      answer: "180°",
      solution: sol("별의 뾰족한 곳 하나를 꼭짓점으로 하고 선분이 만나는 두 점을 지나는 삼각형을 봅니다.",
        "그 삼각형의 한 각은 다른 삼각형의 바깥쪽 각이므로, 뾰족한 두 곳의 각의 합과 같습니다.",
        "나머지 한 각도 남은 뾰족한 두 곳의 각의 합과 같습니다.",
        "따라서 다섯 각은 한 삼각형의 세 각으로 모이므로 합은 180°입니다.")
    };
  }
  /* ===== 25쪽 Mission ===== */
  {
    const N = [310, 403], T = at(N, 124, 134), Bt = at(N, 236, 129), Rr = meet(Bt, 18, T, -29);
    const body = fill([T, Rr, Bt, N]) + lines([[T, Rr], [Rr, Bt], [Bt, N], [N, T]])
      + mark(T, N, Rr, { r: 28, label: "㉠", labelAt: [293, 345] })
      + mark(N, T, Bt, { r: 14, label: "112°", labelAt: [272, 404] })
      + mark(Rr, T, Bt, { r: 25, label: "47°", labelAt: [434, 429] })
      + mark(Bt, Rr, N, { r: 28, label: "38°", labelAt: [292, 480] });
    items["4-1-u2-t4-6"] = {
      prompt: p("다음 그림에서 ㉠의 각도를 구하여라.")
        + svg("t4-6", [226, 284, 492, 518], "한 꼭짓점이 안으로 들어간 색칠한 사각형", body, { N, T, B: Bt, R: Rr }),
      answer: "27°",
      solution: sol("안으로 들어간 꼭짓점에서 도형 안쪽의 각은 360° − 112° = 248°입니다.",
        "사각형의 네 각의 합은 360°입니다.",
        "따라서 ㉠ = 360° − 248° − 47° − 38° = 27°입니다.")
    };
  }
  {
    const C = [226, 937], D = [353.7, 937], E = [497.5, 937];
    const A = meet(D, 118, E, 146), G = meet(D, 65, C, 40);
    const O = cross(A, E, C, G), B = cross(A, D, C, G), H = cross(G, D, A, E);
    const body = lines([[C, E], [C, G], [G, D], [D, A], [A, E]])
      + mark(A, D, E, { r: 28, label: "28°", labelAt: [321, 785] }) + lead([326, 795], [317, 820], at(A, -48, 29.5), true)
      + mark(G, C, D, { r: 28, label: "25°", labelAt: [446, 817] }) + lead([432, 818], [404, 813], at(G, 232, 29.5), true)
      + mark(C, E, G, { r: 28, label: "40°", labelAt: [275, 921] })
      + mark(E, C, A, { r: 28, label: "34°", labelAt: [445, 921] })
      + mark(D, A, G, { r: 23, label: "㉠", labelAt: [353.5, 897] })
      + word(272, 769, "ㄱ") + word(436, 747, "ㅅ") + word(348, 818, "ㅇ") + word(297, 857, "ㄴ") + word(406, 857, "ㅂ")
      + word(212, 937, "ㄷ") + word(354, 950, "ㄹ") + word(511, 937, "ㅁ");
    items["4-1-u2-t4-7"] = {
      prompt: p("다음 도형에서 ㉠은 몇 도인지 구하여라.")
        + svg("t4-7", [202, 736, 522, 960], "점 ㄷ, ㄹ, ㅁ이 한 직선 위에 있는 별 모양 도형", body, { A, B, C, D, E, G, H, O }),
      answer: "53°",
      solution: sol("삼각형 ㄱㄹㅁ에서 각 ㄱㄹㄷ은 바깥쪽 각이므로 28° + 34° = 62°입니다.",
        "삼각형 ㅅㄷㄹ에서 각 ㅅㄹㅁ은 바깥쪽 각이므로 40° + 25° = 65°입니다.",
        "ㄷ, ㄹ, ㅁ은 한 직선 위에 있으므로 ㉠ = 180° − 62° − 65° = 53°입니다.")
    };
  }
  {
    const V5 = [317.5, 1391], V4 = [429, 1391], V3 = at(V4, 63, 80.5), V2 = at(V3, 127, 74), V1 = at(V2, 169, 122);
    const V6 = meet(V1, 249, V5, 142);
    const E1 = at(V1, 169, 55), E2 = at(V2, 127, 50), E3 = at(V3, 63, 51), E4 = at(V4, 0, 60), E5 = at(V5, -38, 56), E6 = at(V6, 249, 56);
    const body = lines([[V2, E1], [V3, E2], [V4, E3], [V5, E4], [V6, E5], [V1, E6]])
      + mark(V1, E1, V6, { r: 21, label: "80°", labelAt: [262, 1251] })
      + mark(V2, E2, V1, { r: 24, label: "42°", labelAt: [378, 1236] })
      + mark(V3, E3, V2, { r: 20, label: "64°", labelAt: [464, 1285] })
      + mark(V4, E4, V3, { r: 21, label: "㉠", labelAt: [461, 1374] })
      + mark(V5, E5, V4, { r: 24, label: "38°", labelAt: [367, 1406] })
      + mark(V6, E6, V5, { r: 21, label: "73°", labelAt: [267, 1378] });
    items["4-1-u2-t4-8"] = {
      prompt: p("다음 도형에서 ㉠은 몇 도인지 구하여라.")
        + svg("t4-8", [230, 1212, 498, 1434], "각 변을 한쪽 방향으로 늘인 육각형", body, { V1, V2, V3, V4, V5, V6, E1, E2, E3, E4, E5, E6 }),
      answer: "63°",
      solution: sol("변을 한쪽 방향으로 늘여 만든 바깥쪽 각을 모두 더하면 한 바퀴인 360°입니다.",
        "알고 있는 다섯 각의 합은 80° + 42° + 64° + 38° + 73° = 297°입니다.",
        "따라서 ㉠ = 360° − 297° = 63°입니다.")
    };
  }
  {
    const D = [766, 528], E = [974, 528];
    const A = [E[0] - 192 / Math.tan(80 * RAD), 336];
    const G = meet(D, 15, A, 265), Fp = meet(A, 250, D, 0), C = meet(D, 30, E, 100), B = meet(D, 30, A, 250);
    const body = lines([[D, E], [A, Fp], [A, E], [A, G], [D, G], [D, C]])
      + mark(D, E, G, { r: 29 }) + mark(D, G, C, { r: 23 })
      + word(843, 498, "15°") + word(843, 518.5, "15°")
      + mark(E, D, A, { r: 20, label: "80°", labelAt: [940, 515] })
      + mark(G, A, D, { r: 14, label: "㉠", labelAt: [908, 465] })
      + mark(A, G, E, { r: 36, label: "㉡", labelAt: [990, 375] }) + lead([981, 378], [962, 390], at(A, 273, 38), true)
      + word(938, 323, "ㄱ") + word(968, 418, "ㄷ") + word(884, 445, "ㄴ") + word(937, 492, "ㅅ")
      + word(754, 529, "ㄹ") + word(868, 541, "ㅂ") + word(986, 529, "ㅁ");
    items["4-1-u2-t4-9"] = {
      prompt: p("다음 그림에서 각 ㅂㄱㅅ과 각 ㅁㄱㅅ의 크기가 같을 때, 각 ㉠과 각 ㉡의 크기의 차를 구하여라.")
        + svg("t4-9", [744, 312, 1004, 550], "삼각형 ㄱㄹㅁ 안에 선분을 그은 도형", body, { A, B, C, D, E, F: Fp, G }),
      answer: "95°",
      solution: sol("사각형 ㅅㄹㅁㄱ을 봅니다. 점 ㅅ에서 사각형 안쪽의 각은 360° − ㉠입니다.",
        "각 ㅅㄹㅁ은 15°, 각 ㄹㅁㄱ은 80°, 각 ㅁㄱㅅ은 ㉡입니다.",
        "사각형의 네 각의 합은 360°이므로 15° + 80° + ㉡ + (360° − ㉠) = 360°입니다.",
        "따라서 ㉠ − ㉡ = 15° + 80° = 95°입니다.")
    };
  }
  {
    const L = [758, 911.5], Rr = [998.6, 911.5];
    const T = [927, 911.5 - 169 * Math.tan(39 * RAD)];
    const Bt = meet(T, 261, [0, 963], 0), U = meet(Bt, 124, [0, 784.6], 0), X = meet(Bt, 124, L, 0), Y = meet(Bt, 81, L, 0);
    const body = lines([[L, Rr], [L, T], [T, Bt], [Bt, U], [U, Rr]])
      + mark(L, Rr, T, { r: 22, label: "㉠", labelAt: [795, 899] })
      + mark(T, L, Bt, { r: 22, label: "42°", labelAt: [906, 810] })
      + mark(X, L, Bt, { r: 13, label: "124°", labelAt: [826, 967] }) + lead([829, 956], [832, 928], at(X, 242, 15), true)
      + mark(Bt, T, U, { r: 19, label: "㉡", labelAt: [889, 930] });
    items["4-1-u2-t4-10"] = {
      prompt: p("다음 그림에서 ㉠과 ㉡의 각도의 합을 구하여라.")
        + svg("t4-10", [750, 768, 1006, 978], "다섯 개의 선분으로 된 별 모양", body, { L, R: Rr, T, B: Bt, U, X, Y }),
      answer: "82°",
      solution: sol("124°가 있는 곳에서 아래 작은 삼각형의 안쪽 각은 180° − 124° = 56°입니다.",
        "아래 작은 삼각형의 또 한 각은 ㉠과 42°가 있는 삼각형의 바깥쪽 각이므로 ㉠ + 42°입니다.",
        "작은 삼각형의 세 각의 합은 56° + (㉠ + 42°) + ㉡ = 180°입니다.",
        "따라서 ㉠ + ㉡ = 180° − 56° − 42° = 82°입니다.")
    };
  }
  {
    const P = [[844, 1238], [936.7, 1253.7], [986.8, 1334], [946, 1443], [858.4, 1478.5], [746, 1414.5], [761.5, 1307.5]];
    const order = [0, 2, 4, 6, 1, 3, 5];
    const body = order.map((i, k) => line(P[i], P[order[(k + 1) % 7]], { w: 1.9 })).join("")
      + order.map((i, k) => mark(P[i], P[order[(k + 6) % 7]], P[order[(k + 1) % 7]], { r: 20 })).join("");
    items["4-1-u2-t4-11"] = {
      prompt: p("다음 그림에서 표시된 각들의 크기의 합을 구하여라.")
        + svg("t4-11", [738, 1230, 996, 1486], "일곱 개의 선분으로 된 별 모양", body, { P }),
      answer: "540°",
      solution: sol("별 모양은 가운데 칠각형과 그 둘레의 작은 삼각형 7개로 되어 있습니다.",
        "작은 삼각형 7개의 세 각을 모두 더하면 180° × 7 = 1260°입니다.",
        "작은 삼각형에서 칠각형에 붙은 두 각은 칠각형의 바깥쪽 각입니다. 바깥쪽 각의 합 360°가 두 번 들어 있습니다.",
        "따라서 표시된 각의 합은 1260° − 360° × 2 = 540°입니다.")
    };
  }

  /* ===== 개념탐구 5 · 26쪽 ===== */
  {
    const a = [259.5, 386.5], b = [410, 385.2], c = [261, 489], d = [299, 409], e = [528, 498.5], f = [434.5, 540.5],
      g = [408, 367.5], h = [479.5, 352.5], i = [486, 302], j = [546.5, 384.5], k = [508.5, 439], l = [421, 456];
    const folded = lines([[a, b], [a, c], [c, d], [d, e], [c, f], [f, e], [g, h], [h, e], [g, l], [g, i], [i, j], [j, k]], { w: 1.7 })
      + [[[423, 385.1], j], [l, f], [f, k]].map(([s, t]) => line(s, t, { w: 2.4, dash: ".5 7" })).join("");
    const O = [709, 442];
    const Lp = meet(O, 175, [600, 0], 90), Up = meet(O, 47, [0, 318], 0), Rp = meet(O, 3, [882, 0], 90), Dp = meet(O, 311, [0, 502], 0);
    const open = lines([[[600, 318], [882, 318]], [[882, 318], [882, 502]], [[882, 502], [600, 502]], [[600, 502], [600, 318]], [O, Lp], [O, Up], [O, Rp], [O, Dp]], { w: 1.7 })
      + mark(O, Up, Lp, { r: 16, label: "128°", labelAt: [683, 415], font: 15 })
      + mark(O, Rp, Up, { r: 27, label: "44°", labelAt: [750, 421], font: 15 })
      + word(693, 458, "㉠", 15) + word(743, 457, "㉡", 15);
    items["4-1-u2-t5"] = {
      prompt: p("다음 그림에서 왼쪽 그림은 직사각형 종이를 완전히 눌러 접은 모양이고 오른쪽 그림은 접은 선에 따라 펼쳐놓은 모양이다. 각 ㉠의 크기는 몇 도인가?")
        + `<div style="display:flex;flex-wrap:nowrap;align-items:center;justify-content:center;gap:6px 10px">`
        + svg("t5-folded", [254, 296, 552, 546], "직사각형 종이를 눌러 접은 모양", folded, null, { scale: 1, style: "flex:0 1 270px;min-width:0;margin:6px 0" })
        + svg("t5", [594, 310, 888, 510], "접은 선에 따라 펼쳐 놓은 직사각형", open, { O, L: Lp, U: Up, R: Rp, D: Dp }, { scale: 1.05, style: "flex:0 1 308px;min-width:0;margin:6px 0", target: true })
        + "</div>",
      answer: "136°",
      solution: sol("완전히 눌러 접은 종이는 접은 선을 지날 때마다 뒤집혀 도는 방향이 바뀌고, 접은 점 둘레를 한 바퀴 돌면 제자리로 돌아옵니다.",
        "그러므로 하나씩 건너뛴 두 각의 합끼리 같습니다. 128° + ㉡ = 44° + ㉠",
        "네 각의 합이 360°이므로 128° + ㉡과 44° + ㉠은 각각 180°입니다.",
        "따라서 ㉠ = 180° − 44° = 136°입니다.")
    };
  }
  /* 예제 5-1 */
  {
    const B = [881, 907], C = [1076, 907], A = [881, 907 - 195 * Math.tan(30 * RAD)];
    const E = at(B, 150, 115), D = at(B, 60, 115);
    const X = cross(A, C, E, D), Y = cross(A, C, B, D), Z = cross(A, B, E, D);
    const body = fill([A, B, C]) + fill([E, B, D])
      + lines([[A, Z], [A, X], [Y, C], [B, C], [E, D], [E, B], [B, D]]) + dashed(Z, B) + dashed(X, Y, { w: 1, dash: "3 3" })
      + ring([869.5, 858.5], 9.5, { color: "#fff" }) + ring([939, 867], 10, { color: "#fff" })
      + mark(E, D, B, { r: 19, label: "45°", labelAt: [815, 857] })
      + mark(C, A, B, { r: 33, label: "30°", labelAt: [1017, 895] })
      + mark(B, D, A, { r: 27 })
      + mark(B, C, E, { r: 12, label: "150°", labelAt: [916, 894] })
      + word(877, 780, "ㄱ") + word(881, 921, "ㄴ") + word(1089, 908, "ㄷ") + word(953, 802, "ㄹ") + word(767, 848, "ㅁ");
    items["4-1-u2-t5-2"] = {
      prompt: p("직각삼각형 모양의 삼각자 2개를 오른쪽 그림과 같이 겹쳐 놓았을 때, 각 ㄱㄴㄹ의 크기를 구하여라.")
        + svg("t5-2", [756, 766, 1100, 934], "겹쳐 놓은 삼각자 두 개", body, { A, B, C, D, E }),
      answer: "30°",
      solution: sol("삼각자 ㅁㄴㄹ은 한 각이 45°인 직각삼각자이고, 각 ㅁㄴㄹ이 90°입니다.",
        "각 ㄱㄴㄷ은 90°이므로 각 ㅁㄴㄱ = 150° − 90° = 60°입니다.",
        "따라서 각 ㄱㄴㄹ = 90° − 60° = 30°입니다.")
    };
  }
  /* 예제 5-3 */
  {
    const B = [836, 1385], C = [1090, 1385], A = meet(B, 24, C, 114), E = [995, 1385];
    const D = meet(B, 24, E, 152), B2 = at(D, 100, Math.hypot(D[0] - B[0], D[1] - B[1])), X = cross(A, B, B2, E);
    const body = lines([[X, A], [A, C], [C, E], [B2, D], [B2, E], [D, E]]) + dashed(B, X) + dashed(B, E)
      + right(A, B, C, 10)
      + mark(C, A, E, { r: 11, label: "66°", labelAt: [1065, 1374] })
      + mark(B, E, A, { r: 19, label: "24°", labelAt: [888, 1376] })
      + mark(X, A, B2, { r: 13, label: "100°", labelAt: [971, 1309] })
      + mark(D, B2, B, { r: 10, label: "㉠", labelAt: [901, 1339] })
      + mark(E, D, B, { r: 22, label: "㉡", labelAt: [962, 1409] }) + lead([962, 1400], [961, 1379], at(E, 170, 23))
      + word(822, 1388, "ㄴ") + word(889, 1248, "ㄴ′") + word(1049, 1277, "ㄱ") + word(920, 1362, "ㄹ") + word(996, 1400, "ㅁ") + word(1103, 1386, "ㄷ");
    items["4-1-u2-t5-4"] = {
      prompt: p("오른쪽 그림과 같이 삼각형 모양의 종이를 선분 ㄹㅁ을 접는 선으로 하여 접었다. 이때, 각 ㉠과 각 ㉡의 크기의 차를 구하여라.")
        + svg("t5-4", [810, 1236, 1114, 1420], "삼각형 종이를 선분 ㄹㅁ으로 접은 모양", body, { A, B, C, D, E, B2, X }),
      answer: "76°",
      solution: sol("각 ㄱㄴㄷ = 180° − 90° − 66° = 24°이고, 접은 곳인 각 ㄴ′도 24°입니다.",
        "선분 ㄴ′ㅁ과 선분 ㄱㄹ이 만나는 곳에서 100°의 옆의 각은 80°이므로 각 ㄴ′ㄹㄱ = 180° − 24° − 80° = 76°입니다.",
        "㉠ = 180° − 76° = 104°입니다.",
        "접은 각은 같으므로 각 ㄴㄹㅁ = (360° − 104°) ÷ 2 = 128°이고, ㉡ = 180° − 24° − 128° = 28°입니다.",
        "따라서 두 각의 차는 104° − 28° = 76°입니다.")
    };
  }
  /* 예제 5-4 */
  {
    const D = [878, 1618], C = [878, 1580], A = [1081, 1580 - 203 * Math.tan(28 * RAD)], E = [1081, 1618];
    const Fp = at(C, -34, 133), B = meet(A, -34, Fp, 56), P = cross(Fp, B, A, E), G = cross(Fp, B, D, E), H = cross(C, Fp, D, E);
    let dots = "";
    for (let y = P[1] + 10, row = 0; y < E[1] - 2; y += 6, row++) {
      const left = G[0] + (E[1] - y) * (P[0] - G[0]) / (E[1] - P[1]);
      for (let x = left + 4 + (row % 2) * 3; x < E[0] - 2; x += 6) dots += `<circle cx="${n(x)}" cy="${n(y)}" r=".8" fill="#777"/>`;
    }
    const body = dots + lines([[C, A], [A, B], [B, Fp], [Fp, C], [C, D], [D, H], [G, E], [E, P]]) + dashed(H, G) + dashed(A, P)
      + mark(A, C, E, { r: 20, label: "62°", labelAt: [1056, 1500] })
      + mark(P, A, Fp, { r: 15, label: "㉠", labelAt: [1052, 1527] })
      + mark(C, D, Fp, { r: 14, label: "56°", labelAt: [848, 1615] }) + lead([860, 1613], [879, 1608], at(C, 298, 15), true);
    items["4-1-u2-t5-5"] = {
      prompt: p("오른쪽 그림은 정사각형 모양의 종이를 접은 것이다. 각 ㉠의 크기는 몇 도인가?")
        + svg("t5-5", [832, 1460, 1114, 1664], "정사각형 종이를 비스듬히 접은 모양", body, { A, B, C, D, E, F: Fp, P }),
      answer: "146°",
      solution: sol("접은 선 아래의 접지 않은 사각형은 두 각이 직각이고 한 각이 62°이므로, 접은 선 왼쪽 끝의 각은 360° − 90° − 90° − 62° = 118°입니다.",
        "접어 올린 변과 접은 선이 이루는 각은 118° − 56° = 62°입니다.",
        "접어 올린 조각의 아래 꼭짓점은 정사각형의 꼭짓점이므로 90°입니다.",
        "접은 선, 접어 올린 두 변, 점선으로 둘러싼 사각형에서 ㉠ = 360° − 90° − 62° − 62° = 146°입니다.")
    };
  }
  /* ===== 27쪽 Mission ===== */
  {
    const R1 = [270, 453], R2 = [502, 453], T1 = [270, 453 - 232 * Math.tan(30 * RAD)];
    const V = [306, 531], T2 = [306 + 206 / Math.tan(70 * RAD), 325], Q = [240.5, 390.5];
    const I1 = cross(T1, R2, Q, T2), I2 = cross(T1, R2, V, T2), J = meet(Q, dir(Q, T2), R1, 90), Mb = meet(V, 70, R1, 0);
    const body = fill([I1, T2, I2]) + lines([[T1, R1], [R1, R2], [T1, R2], [Q, J], [I1, T2], [T2, I2], [Mb, V], [V, Q]])
      + dashed(J, I1) + dashed(I2, Mb)
      + ring([297, 407], 17, { dash: "5 4" }) + ring([335, 403], 17)
      + right(R1, R2, T1, 12) + right(Q, T2, V, 12)
      + mark(R2, T1, R1, { r: 31, label: "30°", labelAt: [446, 440] })
      + mark(I1, T1, T2, { r: 16, label: "㉠", labelAt: [329, 319] })
      + mark(T2, Q, V, { r: 24, label: "45°", labelAt: [416, 360] }) + lead([402, 364], [380, 372], at(T2, 232, 25), true)
      + mark(Mb, V, R2, { r: 19, label: "110°", labelAt: [369, 481] });
    items["4-1-u2-t5-6"] = {
      prompt: p("직각삼각자 2개를 다음과 같이 겹쳐 놓았을 때 ㉠의 각도는 몇 도인가?")
        + svg("t5-6", [230, 302, 512, 538], "겹쳐 놓은 직각삼각자 두 개", body, { R1, R2, T1, V, T2, Q, I1, I2, M: Mb }),
      answer: "125°",
      solution: sol("110°가 있는 곳의 옆의 각은 180° − 110° = 70°입니다.",
        "30°와 70°가 있는 삼각형의 나머지 각은 180° − 30° − 70° = 80°이고, 마주 보는 각도 80°입니다.",
        "색칠한 작은 삼각형에서 나머지 각은 180° − 45° − 80° = 55°입니다.",
        "따라서 ㉠ = 180° − 55° = 125°입니다.")
    };
  }
  {
    const B = [216, 981], Rr = [485, 981], H = [485, 981 - 269 * Math.tan(30 * RAD)], Kp = [303, 981], T = [485, 799];
    const I = cross(B, H, Kp, T);
    const body = fill([B, Rr, H]) + fill([I, T, H], "#e8e8e8")
      + lines([[B, Rr], [Rr, T], [B, H], [I, T]]) + dashed(Kp, I)
      + ring([421.5, 928.5], 23, { color: "#fff" })
      + path("M437 905.5A22 22 0 0 0 437 949.5") + path("M437 905.5A22 22 0 0 1 437 949.5", { dash: "5 4" })
      + right(Rr, B, T, 17)
      + mark(B, Rr, H, { r: 26, label: "30°", labelAt: [237, 940] }) + lead([251, 944], [263, 964], at(B, 17, 27.5), true)
      + mark(Kp, Rr, T, { r: 20, label: "45°", labelAt: [343, 967] })
      + mark(I, T, B, { r: 15, label: "㉠", labelAt: [401, 837] });
    items["4-1-u2-t5-7"] = {
      prompt: p("다음 그림은 두 삼각자를 이용하여 만든 것이다. ㉠의 크기를 구하여라.")
        + svg("t5-7", [206, 790, 500, 996], "두 삼각자를 직각을 맞추어 겹친 모양", body, { B, R: Rr, H, K: Kp, T, I }),
      answer: "165°",
      solution: sol("30°의 꼭짓점, 45°의 꼭짓점, ㉠의 꼭짓점을 잇는 작은 삼각형을 봅니다.",
        "45°의 옆의 각은 180° − 45° = 135°입니다.",
        "작은 삼각형의 나머지 각은 180° − 30° − 135° = 15°입니다.",
        "따라서 ㉠ = 180° − 15° = 165°입니다.")
    };
  }
  {
    const C = [389, 1456.5], B = [236, 1456.5], A = [389, 1303.5], A2 = at(C, 58, 153), B2 = at(C, 148, 153);
    const body = fill([C, A2, B2], "#d4d4d4") + dashed(B, A) + dashed(A, C) + dashed(B, [471, 1456.5])
      + lines([[C, A2], [A2, B2], [B2, C]], { w: 1.7 })
      + path(`M390 1301C408 1285 450 1289 ${xy([A2[0] - 1, A2[1] - 3])}`, { w: 1.7 }) + head([461, 1308], [A2[0], A2[1] - 1], 9)
      + path(`M235.5 1454C222 1428 230 1396 ${xy([B2[0] - 3, B2[1] + 1])}`, { w: 1.7 }) + head([246, 1386], [B2[0], B2[1]], 9)
      + mark(C, [471, 1456.5], A2, { r: 27, label: "58°", labelAt: [436, 1441] })
      + word(389, 1291, "ㄱ") + word(227, 1468, "ㄴ") + word(389, 1473, "ㄷ");
    items["4-1-u2-t5-8"] = {
      prompt: p("점 ㄷ을 고정하고 직각삼각형 ㄱㄴㄷ을 다음 그림과 같이 회전시켰다. 회전시킨 각도를 구하여라.")
        + svg("t5-8", [216, 1280, 480, 1484], "점 ㄷ을 중심으로 회전시킨 직각삼각형", body, { A, B, C, A2, B2 }),
      answer: "32°",
      solution: sol("처음의 변 ㄷㄱ은 밑의 직선과 90°를 이룹니다.",
        "회전시킨 뒤 그 변은 밑의 직선과 58°를 이룹니다.",
        "따라서 회전시킨 각도는 90° − 58° = 32°입니다.")
    };
  }
  {
    const O = [902, 990], TL = [902 - 144 / Math.tan(40 * RAD), 846], TR = [1033, 846], BR = [1033, 990], BL = [TL[0], 990];
    const P = [1033, 990 - 131 * Math.tan(35 * RAD)], Lf = at(O, 100, O[0] - TL[0]), Rf = at(O, 70, 131);
    const X = meet(O, 100, TL, 0);
    const body = lines([[X, TR], [TR, P], [TL, O], [TL, Lf], [Lf, O], [O, Rf], [Rf, P], [O, P]])
      + dashed(TL, X) + dashed(TL, BL) + dashed(BL, BR) + dashed(BR, P)
      + path("M803 939C826 938 842 920 841.5 897") + head([840, 910], [842, 892], 9)
      + path("M975 963C960 957 953 942 953.5 924") + head([953, 936], [953.5, 919], 9)
      + mark(TL, BL, O, { r: 20, label: "㉠", labelAt: [750, 884] })
      + mark(P, O, BR, { r: 20, label: "㉡", labelAt: [1015, 933] })
      + mark(O, Rf, Lf, { r: 27, label: "30°", labelAt: [908, 902] }) + lead([906, 913], [899, 935], [901.5, 961], true);
    items["4-1-u2-t5-10"] = {
      prompt: p("다음 그림은 직사각형 모양의 종이를 화살표 방향으로 접은 것이다. 각 ㉠과 ㉡의 크기의 합을 구하여라.")
        + svg("t5-10", [722, 812, 1042, 1000], "직사각형 종이의 아래 두 귀퉁이를 접어 올린 모양", body, { O, TL, TR, BL, BR, P, Lf, Rf }),
      answer: "105°",
      solution: sol("접은 각은 같으므로 아래의 평각에는 왼쪽 접은 각이 두 번, 오른쪽 접은 각이 두 번, 30°가 들어 있습니다.",
        "왼쪽 접은 각과 오른쪽 접은 각의 합은 (180° − 30°) ÷ 2 = 75°입니다.",
        "접기 전 두 직각삼각형에서 ㉠ = 90° − (왼쪽 접은 각), ㉡ = 90° − (오른쪽 접은 각)입니다.",
        "따라서 ㉠ + ㉡ = 180° − 75° = 105°입니다.")
    };
  }
  {
    const h = 89, V = [813, 1283], L1 = [711, 1283], L2 = [711, 1372];
    const W = [813 + h / Math.tan(25 * RAD), 1372], O = [813 + h / Math.tan(50 * RAD), 1372];
    const E1 = at(O, -50, 123), E2 = meet(W, -50, E1, 40), F1 = at(O, 50, 123), F2 = meet(W, 50, F1, -40), I = cross(V, W, O, F1);
    const body = lines([[L1, V], [L1, L2], [L2, W], [V, O], [V, I], [O, F1], [F1, F2], [F2, W]], { w: 1.7 })
      + lines([[I, W], [O, E1], [E1, E2], [E2, W]], { w: 1.7, dash: "6 5" })
      + mark(V, O, W, { r: 40, label: "25°", labelAt: [878, 1285] }) + lead([880, 1295], [878, 1315], at(V, 322.5, 42), true)
      + mark(O, F1, V, { r: 19, label: "㉠", labelAt: [887, 1337] });
    items["4-1-u2-t5-11"] = {
      prompt: p("직사각형 모양의 종이를 다음 그림과 같이 두 번 접었을 때, 각 ㉠의 크기를 구하여라.")
        + svg("t5-11", [702, 1262, 1046, 1474], "직사각형 종이를 두 번 접은 모양", body, { L1, L2, V, O, W, E1, E2, F1, F2, I }),
      answer: "80°",
      solution: sol("첫 번째로 접은 각은 같으므로, 위의 변을 늘인 선과 왼쪽 비스듬한 선 사이의 각은 25° + 25° = 50°입니다.",
        "왼쪽 사각형은 두 각이 직각이고 위의 각이 180° − 50° = 130°이므로 아래의 각은 50°입니다.",
        "두 번째로 접기 전의 점선 부분에서 마주 보는 각도 50°이고, 접어 올리면 ㉠의 오른쪽 각이 50°가 됩니다.",
        "따라서 ㉠ = 180° − 50° − 50° = 80°입니다.")
    };
  }

  /* ===== 시계 ===== */
  /* 시계 각도(12에서 시계 방향) → 점 */
  const ck = (c, deg, r) => at(c, 90 - deg, r);
  /* 수가 쓰인 시계 */
  const dial = c => {
    let out = ring(c, 83, { w: 6, color: "#fff", ink: "#444" });
    for (let i = 0; i < 60; i++) {
      const big = i % 5 === 0, a = ck(c, i * 6, 80), b = ck(c, i * 6, big ? 67 : 74);
      out += `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke="${big ? "#999" : INK}" stroke-width="${big ? 3 : 1.4}"/>`;
    }
    for (let h = 1; h <= 12; h++) { const q = ck(c, h * 30, 55); out += word(q[0], q[1], String(h), 13); }
    return out + `<circle cx="${c[0]}" cy="${c[1]}" r="3.4" fill="${INK}"/>`;
  };
  const arrowHand = (c, deg, len, w = 2.4) => line(c, ck(c, deg, len - 8), { w }) + head(c, ck(c, deg, len), 13);
  const clockSvg = (key, body, aria, pts, target = false, size = 172) =>
    svg(key, [-90, -90, 90, 90], aria, body, pts, { scale: size / 180, style: "margin:4px auto 0", target });
  /* 수가 없는 시계의 눈금 */
  const ticks = (c, r, long, short, w = 1) => {
    let out = "";
    for (let i = 0; i < 60; i++) {
      const big = i % 5 === 0, a = ck(c, i * 6, r), b = ck(c, i * 6, r - (big ? long : short));
      out += line(a, b, { w: big ? w * 2 : w });
    }
    return out;
  };
  /* 칼 모양 바늘(가운데는 비어 있다) */
  const blade = (c, deg, from, to, half) => {
    const a = ck(c, deg, from), b = ck(c, deg, to), m = ck(c, deg, from + (to - from) * .55);
    const l = at(m, 180 - deg, half), r = at(m, -deg, half);
    return `<path d="M${xy(a)}L${xy(l)}L${xy(b)}L${xy(r)}Z" fill="#555" stroke="${INK}" stroke-width=".8" stroke-linejoin="round"/>`;
  };
  const row = list => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:8px 10px;margin:6px 0 2px">${list.join("")}</div>`;
  const cell = (body, basis = "130px") => `<div style="flex:1 1 ${basis};max-width:180px;min-width:0;text-align:center">${body}</div>`;
  const O0 = [0, 0];

  {
    const clock1 = clockSvg("t6-g1", dial(O0) + arrowHand(O0, 70, 60), "시침만 그린 시계");
    const clock2 = clockSvg("t6-g2", dial(O0) + arrowHand(O0, 180, 77, 1.8), "분침만 그린 시계");
    const hourAt = 295, minuteAt = 60;
    const face = ring(O0, 83, { w: 2.2, color: "#fff", ink: "#777" }) + ring(O0, 79, { w: .5, ink: "#999" }) + ticks(O0, 76, 11, 6, .9)
      + blade(O0, hourAt, 9, 45, 5) + blade(O0, minuteAt, 9, 65, 5)
      + K.angleMark({ v: O0, from: 90 - minuteAt, to: 90 - hourAt + 360, r: 15, label: "125°", labelAt: [-1, -27], font: 16, width: 1 });
    const clock3 = clockSvg("t6", face, "수가 쓰여 있지 않은 시계", { C: O0, hour: hourAt, minute: minuteAt }, true);
    const caption = s => `<div style="margin-top:4px">${s}</div>`;
    items["4-1-u2-t6"] = {
      prompt: p("다음 그림을 보고 각 물음에 답하여라.")
        + `<div style="padding-left:6px">` + p("(1) [그림 1]과 같이 시침이 2와 3 사이에 있을 때, 시각은 2시 몇 분인가?")
        + p("(2) 만약 (1)에서 정확한 시각을 알고자 한다면 어떤 조건이 필요한가?")
        + p("(3) [그림 2]와 같이 분침이 6을 가리키고 있을 때, 시각은 몇 시 몇 분인가?")
        + p("(4) 만약 (3)에서 정확한 시각을 알고자 한다면 어떤 조건이 필요한가?")
        + p("(5) [그림 3]과 같이 수가 쓰여 있지 않은 시계가 있다. 또한 12의 위치를 알 수 없다. 이때 시침과 분침이 이루는 각도가 125°일 때, 이 시계는 몇 시 몇 분을 가리키고 있는 것인지 구하여라.")
        + "</div>" + row([cell(clock1 + caption("[그림 1]"), "104px"), cell(clock2 + caption("[그림 2]"), "104px"), cell(clock3 + caption("[그림 3]"), "104px")]),
      answer: "(1) 정확히 알 수 없다(어림하면 2시 20분쯤) (2) 시침이 2에서 움직인 각도(또는 분침의 위치) (3) 몇 시 30분(몇 시인지는 알 수 없다) (4) 시침의 위치 (5) 5시 50분",
      solution: sol("(1) 시침은 2와 3 사이를 한 시간 동안 움직이므로 눈으로만 보면 몇 분인지 정확히 알 수 없습니다. 그림에서는 2시 20분쯤으로 어림됩니다.",
        "(2) 시침이 2에서 몇 도 움직였는지, 또는 분침이 가리키는 곳을 알아야 합니다.",
        "(3) 분침이 6을 가리키므로 30분이지만 시침이 없어 몇 시인지는 알 수 없습니다.",
        "(4) 시침이 어느 두 수 사이에 있는지 알아야 합니다.",
        "(5) 그림에서 시침은 큰 눈금에서 25° 더 간 곳에 있습니다. 시침은 2분에 1°씩 움직이므로 50분입니다.",
        "50분에 분침은 12에서 300° 돌아간 곳에 있고, 시침은 그보다 125° 뒤인 175°에 있습니다. 175° = 30° × 5 + 25°이므로 5시 50분입니다.")
    };
  }

  /* 「다음 시각에 맞게 시침과 분침을 그리고」: 빈 시계와 답 그림 */
  const drawTimes = (id, times) => {
    const name = ([h, m], i) => `<div>(${i + 1}) ${h}시 ${m ? `${m}분` : "정각"}</div>`;
    const blank = times.map((t, i) => cell(name(t, i) + clockSvg(`${id}-${i}`, dial(O0), `(${i + 1}) 바늘이 없는 시계`, { C: O0 }, true), "40%"));
    const done = times.map((t, i) => {
      const [h, m] = t;
      return cell(name(t, i) + clockSvg(`${id}-a${i}`, dial(O0) + arrowHand(O0, (h % 12) * 30 + m / 2, 46, 3.4) + arrowHand(O0, m * 6, 72, 2), `(${i + 1}) 시침과 분침을 그린 시계`), "40%");
    });
    return { prompt: row(blank), answerVisual: row(done) };
  };
  {
    const t = drawTimes("t6-2", [[4, 0], [2, 30], [6, 50], [10, 46]]);
    items["4-1-u2-t6-2"] = {
      prompt: p("다음 시각에 맞게 시침과 분침을 그리고, 시침과 분침이 이루는 작은 각의 크기를 구하여라.") + t.prompt,
      answer: "(1) 120° (2) 105° (3) 95° (4) 47°",
      answerVisual: t.answerVisual,
      solution: sol("12에서 시계 방향으로 잰 각을 구합니다. 분침은 1분에 6°, 시침은 1시간에 30°, 2분에 1° 움직입니다.",
        "(1) 시침 120°, 분침 0°이므로 120°입니다.",
        "(2) 시침 60° + 15° = 75°, 분침 180°이므로 180° − 75° = 105°입니다.",
        "(3) 시침 180° + 25° = 205°, 분침 300°이므로 300° − 205° = 95°입니다.",
        "(4) 시침 300° + 23° = 323°, 분침 276°이므로 323° − 276° = 47°입니다.")
    };
  }
  items["4-1-u2-t6-3"] = {
    prompt: p("다음 각각의 시각에 시침과 분침이 이루는 작은 쪽의 각의 크기를 구하여라.")
      + `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 16px;margin:8px 0 2px">${["8시 정각", "11시 30분", "3시 10분", "7시 52분"].map((s, i) => `<span>(${i + 1}) ${s}</span>`).join("")}</div>`,
    answer: "(1) 120° (2) 165° (3) 35° (4) 76°",
    solution: sol("12에서 시계 방향으로 잰 시침과 분침의 각을 구해 차를 알아봅니다.",
      "(1) 시침 240°, 분침 0°입니다. 작은 쪽의 각은 360° − 240° = 120°입니다.",
      "(2) 시침 345°, 분침 180°이므로 345° − 180° = 165°입니다.",
      "(3) 시침 95°, 분침 60°이므로 95° − 60° = 35°입니다.",
      "(4) 시침 236°, 분침 312°이므로 312° − 236° = 76°입니다.")
  };
  items["4-1-u2-t6-4"] = {
    prompt: p("시계의 긴바늘이 8을 가리키고 짧은바늘이 1과 6 사이에 있는 시각 중에서 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 100°인 시각은 몇 시 몇 분인지 구하여라."),
    answer: "4시 40분",
    solution: sol("긴바늘이 8을 가리키므로 40분이고, 긴바늘은 12에서 240° 돌아간 곳에 있습니다.",
      "짧은바늘은 1과 6 사이에 있으므로 긴바늘보다 100° 뒤인 240° − 100° = 140°에 있습니다.",
      "140° = 30° × 4 + 20°이고, 20°는 짧은바늘이 40분 동안 움직인 각도입니다.",
      "따라서 4시 40분입니다.")
  };

  /* ===== 29쪽 Mission ===== */
  {
    const t = drawTimes("t6-6", [[3, 48], [6, 30]]);
    items["4-1-u2-t6-6"] = {
      prompt: p("다음 시각에 맞게 시침과 분침을 그리고, 시침과 분침이 이루는 작은 각의 크기를 구하여라.") + t.prompt,
      answer: "(1) 174° (2) 15°",
      answerVisual: t.answerVisual,
      solution: sol("(1) 시침은 90° + 24° = 114°, 분침은 6° × 48 = 288°에 있습니다. 288° − 114° = 174°입니다.",
        "(2) 시침은 180° + 15° = 195°, 분침은 180°에 있습니다. 195° − 180° = 15°입니다.")
    };
  }
  items["4-1-u2-t6-7"] = {
    prompt: p("다음 각각의 시각에 시침과 분침이 이루는 작은 쪽의 각의 크기를 구하여라.")
      + `<div style="margin:8px 0 2px">${["1시 24분", "4시 40분", "8시 32분", "11시 50분"].map((s, i) => `<div style="margin:10px 0">(${i + 1}) ${s}</div>`).join("")}</div>`,
    answer: "(1) 102° (2) 100° (3) 64° (4) 55°",
    solution: sol("12에서 시계 방향으로 잰 시침과 분침의 각을 구해 차를 알아봅니다.",
      "(1) 시침 42°, 분침 144°이므로 144° − 42° = 102°입니다.",
      "(2) 시침 140°, 분침 240°이므로 240° − 140° = 100°입니다.",
      "(3) 시침 256°, 분침 192°이므로 256° − 192° = 64°입니다.",
      "(4) 시침 355°, 분침 300°이므로 355° − 300° = 55°입니다.")
  };
  items["4-1-u2-t6-8"] = {
    prompt: p("민혁이가 책을 읽기 시작한 시각은 5시 40분이고 끝낸 시각은 7시 20분이다. 책을 읽는 동안 짧은바늘이 움직인 각도를 구하여라."),
    answer: "50°",
    solution: sol("5시 40분부터 7시 20분까지는 1시간 40분, 곧 100분입니다.",
      "짧은바늘은 1시간(60분)에 30° 움직이므로 2분에 1° 움직입니다.",
      "따라서 100분 동안 100 ÷ 2 = 50, 곧 50° 움직입니다.")
  };
  {
    const hourAt = 304, minuteAt = 78;
    const face = ring(O0, 101, { w: 2.2, color: "#fff", ink: "#777" }) + ring(O0, 96, { w: .5, ink: "#999" }) + ticks(O0, 94, 13, 7, .9)
      + dashed(ck(O0, 300, 14), ck(O0, 300, 118), { w: 1 })
      + blade(O0, hourAt, 9, 49, 4.6) + blade(O0, minuteAt, 9, 72, 4.6)
      + K.angleMark({ v: O0, from: 90 - minuteAt, to: 90 - hourAt + 360, r: 13, label: "134°", labelAt: [3, -24], font: 16, width: 1 })
      + K.angleMark({ v: O0, from: 90 - hourAt + 360, to: 90 - 300 + 360, r: 38, label: "4°", labelAt: [-47, 8], font: 16, width: 1 })
      + lead([-47, -2], [-46, -23], ck(O0, 302, 38));
    items["4-1-u2-t6-9"] = {
      prompt: p("수가 쓰여 있지 않은 시계가 있다. 두 개의 바늘이 아래 그림과 같이 놓여 있을 때 이 시계는 몇 시 몇 분을 가리키고 있는지 구하여라.")
        + svg("t6-9", [-108, -106, 106, 106], "수가 없는 시계와 점선", face, { C: O0, hour: hourAt, minute: minuteAt }, { scale: 1.1 }),
      answer: "9시 8분",
      solution: sol("점선은 큰 눈금을 지나고, 짧은바늘은 그 눈금에서 4° 더 갔습니다.",
        "짧은바늘은 2분에 1° 움직이므로 8분입니다. 이때 긴바늘은 12에서 6° × 8 = 48° 돌아간 곳에 있습니다.",
        "짧은바늘에서 긴바늘까지 시계 방향으로 134°이므로 짧은바늘은 12에서 48° − 134° + 360° = 274°에 있습니다.",
        "274° = 30° × 9 + 4°이므로 9시 8분입니다.")
    };
  }
  items["4-1-u2-t6-10"] = {
    prompt: p("하늘이는 4시 30분에 운동을 시작하였다. 하늘이가 운동하는 동안 분침이 움직인 각도는 132°이다. 하늘이가 운동을 끝낸 시각은 몇 시 몇 분인가?"),
    answer: "4시 52분",
    solution: sol("분침은 1분에 6° 움직입니다.", "132° ÷ 6° = 22이므로 운동한 시간은 22분입니다.", "4시 30분에서 22분이 지난 시각은 4시 52분입니다.")
  };
  {
    const hourAt = 50, minuteAt = 120;
    const face = ring(O0, 85, { w: 10, color: "#fff", ink: "#bbb" }) + ring(O0, 90, { w: 1, ink: "#777" }) + ring(O0, 80, { w: 1.4, ink: "#555" })
      + ticks(O0, 79, 11, 6, 1)
      + dashed(O0, ck(O0, 60, 79), { w: 1.1 })
      + line(O0, ck(O0, hourAt, 47), { w: 3 }) + line(O0, ck(O0, minuteAt, 59), { w: 3 })
      + ring(O0, 4, { w: 2, color: "#777" })
      + K.angleMark({ v: O0, from: 90 - 60, to: 90 - hourAt, r: 30, label: "10°", labelAt: [44, 5], font: 16, width: 1 })
      + lead([42, -5], [36, -20], ck(O0, 55, 31));
    items["4-1-u2-t6-11"] = {
      prompt: p("수가 지워져서 보이지 않는 시계를 바닥에 굴렸더니 12가 있던 자리를 알 수가 없었다. 시침과 분침이 가리키는 눈금이 다음과 같을 때, 시계가 가리키는 시각은 몇 시 몇 분인가?")
        + svg("t6-11", [-93, -93, 93, 93], "수가 지워진 시계와 점선", face, { C: O0, hour: hourAt, minute: minuteAt }, { scale: 1.1 }),
      answer: "5시 40분",
      solution: sol("점선은 큰 눈금을 지나고, 시침은 그 눈금까지 10° 남았습니다. 앞의 큰 눈금에서는 30° − 10° = 20° 지났습니다.",
        "시침은 2분에 1° 움직이므로 40분입니다. 그러므로 긴바늘은 8을 가리킵니다.",
        "점선은 긴바늘에서 시계 반대 방향으로 큰 눈금 2칸 떨어져 있으므로 점선의 눈금은 6입니다.",
        "시침은 6이 되기 전, 5와 6 사이에 있으므로 5시 40분입니다.")
    };
  }

  /* 예제 5-2 · 26쪽 */
  {
    const B = [927, 1187.5], C = [1022, 1187.5], A = at(C, 120, 190), D = at(C, 70, 190), E = at(C, 130, 95);
    const X = cross(A, C, E, D);
    const body = fill([A, B, C]) + lines([[A, B], [B, C], [A, X]]) + fill([D, E, C]) + lines([[E, D], [D, C], [C, E]])
      + dashed(X, C, { w: 1 })
      + ring([963, 1151.5], 13.5, { color: "#fff" }) + ring([1012, 1119], 13, { color: "#fff" })
      + right(B, C, A, 12)
      + mark(A, B, C, { r: 27, label: "30°", labelAt: [955, 1045] }) + lead([956, 1053], [944, 1064], at(A, 287, 28.5), true)
      + mark(C, D, B, { r: 19 })
      + path("M936 1028C968 1002 1014 998 1054 1025", { w: 1.1, dash: "5 4" }) + head([1038, 1014], [1056, 1026], 9)
      + word(919, 1012, "ㄱ") + word(917, 1198, "ㄴ") + word(1027, 1202, "ㄷ") + word(1096, 1003, "ㄹ") + word(948, 1115, "ㅁ");
    items["4-1-u2-t5-3"] = {
      prompt: p("오른쪽 그림과 같이 삼각자의 점 ㄷ을 고정하고, 화살표 방향으로 50°만큼 회전시켰다. 각 ㄴㄷㄹ의 크기를 구하여라.")
        + svg("t5-3", [906, 990, 1108, 1214], "삼각자를 점 ㄷ을 중심으로 회전시킨 모양", body, { A, B, C, D, E }),
      answer: "110°",
      solution: sol("삼각자 ㄱㄴㄷ에서 각 ㄱㄷㄴ = 180° − 90° − 30° = 60°입니다.",
        "점 ㄱ은 점 ㄹ로 옮겨졌으므로 회전한 각 ㄱㄷㄹ은 50°입니다.",
        "따라서 각 ㄴㄷㄹ = 60° + 50° = 110°입니다.")
    };
  }
  /* 27쪽 Mission 4 */
  {
    const D = [866, 480], C = [1027, 480], B = [740, 480];
    const A = meet(B, 62, C, 152), E = meet(D, 25, C, 152), Fp = at(D, 50, 161), S = cross(A, C, D, Fp);
    const body = lines([[A, B], [B, D], [A, S], [D, Fp], [Fp, E], [D, E]]) + dashed(S, C) + dashed(D, C)
      + right(A, B, C, 11)
      + mark(S, A, Fp, { r: 13, label: "102°", labelAt: [912, 391] })
      + mark(E, Fp, C, { r: 14, label: "㉮", labelAt: [982, 429] })
      + mark(C, A, D, { r: 24, label: "28°", labelAt: [983, 501] }) + lead([981, 491], [982, 473], at(C, 166, 25), true)
      + mark(D, C, E, { r: 24, label: "㉯", labelAt: [910, 502] }) + lead([908, 492], [907, 475], at(D, 12, 25), true)
      + path("M933 469C945 455 944 440 918 442", { w: 1 }) + head([930, 439], [915, 442.5], 7)
      + word(796, 346, "ㄱ") + word(728, 489, "ㄴ") + word(1041, 481, "ㄷ") + word(865, 495, "ㄹ") + word(949, 454, "ㅁ")
      + word(970, 343, "ㅂ") + word(898, 424, "ㅅ");
    items["4-1-u2-t5-9"] = {
      prompt: p("다음 그림은 삼각형 ㄱㄴㄷ을 직선 ㄹㅁ을 접는 선으로 하여 화살표 방향으로 접은 것이다. 각 ㉮와 각 ㉯의 합을 구하여라.")
        + svg("t5-9", [716, 332, 1054, 514], "삼각형 종이를 직선 ㄹㅁ으로 접은 모양", body, { A, B, C, D, E, F: Fp, S }),
      answer: "131°",
      solution: sol("접은 것이므로 각 ㄹㅂㅁ은 각 ㄹㄷㅁ과 같은 28°입니다.",
        "102° 옆의 각 ㅂㅅㅁ = 180° − 102° = 78°이므로 각 ㅅㅁㅂ = 180° − 28° − 78° = 74°입니다.",
        "㉮ = 180° − 74° = 106°입니다.",
        "접은 두 각은 같으므로 각 ㄹㅁㄷ = (360° − 106°) ÷ 2 = 127°이고, ㉯ = 180° − 28° − 127° = 25°입니다.",
        "따라서 ㉮ + ㉯ = 106° + 25° = 131°입니다.")
    };
  }
  /* 예제 6-4 · 28쪽 */
  items["4-1-u2-t6-5"] = {
    prompt: p("현진이가 밤에 잠을 자려고 누웠더니 시계의 긴바늘과 짧은바늘이 이루는 작은 쪽의 각도가 135°이고, 긴바늘은 6을 가리키고 있었다. 현진이가 밤에 자려고 누운 시각은 오후 몇 시 몇 분인가?"),
    answer: "오후 10시 30분",
    solution: sol("긴바늘이 6을 가리키므로 30분이고, 긴바늘은 12에서 180° 돌아간 곳에 있습니다.",
      "짧은바늘은 긴바늘과 135° 떨어져 있으므로 180° − 135° = 45° 또는 180° + 135° = 315°인 곳에 있습니다.",
      "45°이면 1시 30분이고, 315°이면 10시 30분입니다.",
      "밤에 자려고 누운 시각이므로 오후 10시 30분입니다.")
  };

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, items);
})(window);
