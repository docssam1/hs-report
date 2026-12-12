// 4-1 심화 4단원 t1~t2(46~49쪽) 교재 원문. 틀은 source-4-1-simhwa-originals.js.
// 지문·그림을 교재대로 옮겼다(2026-12-08). 보유한 답안은 학생 풀이 스캔이라 답은 직접 풀고 좌표 변환으로 검산했다.
// data-u4g(모눈)·data-pts(도형 꼭짓점, 모눈 좌표)는 어드바이저 원문 판서(boards-o-sim-u4a.js)가 읽는다.
// t2-4(예제 2-3)는 앱 라벨이 「창작 연습」이지만 교재에 있는 문제라 넣었다(2026-12-08 원장 결정).
(function (root) {
  "use strict";

  const n = v => Math.round(v * 10) / 10;
  const p = (...lines) => lines.map(line => `<p style="word-break:keep-all">${line}</p>`).join("");
  const steps = (...lines) => lines.join("<br>");
  const INK = "stroke:#222;stroke-width:1.8px;fill:none;stroke-linejoin:round";
  const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;height:auto;display:block;margin:6px auto" role="img" aria-label="${label}">${body}</svg>`;
  const text = (x, y, s, size = 13, extra = "") => `<text x="${n(x)}" y="${n(y)}" text-anchor="middle" style="font-size:${size}px;fill:#222;stroke:none;${extra}">${s}</text>`;
  const line = (x1, y1, x2, y2, style) => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" style="${style}"/>`;
  const rect = (x, y, w, h, style, extra = "") => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" style="${style}"${extra}/>`;
  const path = (d, style) => `<path d="${d}" style="${style}"/>`;
  const dOf = pts => pts.map((q, i) => `${i ? "L" : "M"}${n(q[0])} ${n(q[1])}`).join("") + "Z";

  /* 점선 모눈 + 그 위의 도형(꼭짓점은 모눈 좌표) */
  function grid(key, x0, y0, c, cols, rows, polys = []) {
    let out = "";
    for (let i = 0; i <= cols; i += 1) out += line(x0 + i * c, y0, x0 + i * c, y0 + rows * c, "stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5");
    for (let i = 0; i <= rows; i += 1) out += line(x0, y0 + i * c, x0 + cols * c, y0 + i * c, "stroke:#777;stroke-width:0.9px;stroke-dasharray:3 2.5");
    out += polys.map(s => `<polygon points="${s.map(([x, y]) => `${n(x0 + x * c)},${n(y0 + y * c)}`).join(" ")}" style="${INK}" data-pts="${JSON.stringify(s)}"/>`).join("");
    return `<g data-u4g="${key}" data-box="${x0} ${y0} ${c} ${cols} ${rows}">${out}</g>`;
  }
  /* 교재의 굵은 화살표 */
  const arrow = (x, y, up) => `<path d="M-9 -3.5H0V-8L10 0L0 8V3.5H-9Z" transform="translate(${n(x)} ${n(y)})${up ? " rotate(-90)" : ""}" style="fill:#222;stroke:none"/>`;
  const dots = (x, y) => Array.from({ length: 6 }, (_, i) => `<circle cx="${n(x + i * 5)}" cy="${n(y)}" r="1.2" style="fill:#222;stroke:none"/>`).join("");
  const MOVE = { id: (x, y) => [x, y], fh: (x, y, w) => [w - x, y], fv: (x, y, w, h) => [x, h - y], r90: (x, y, w, h) => [h - y, x], r180: (x, y, w, h) => [w - x, h - y], r270: (x, y, w) => [y, w - x] };
  const move = (code, s, w, h = w) => s.map(([x, y]) => MOVE[code](x, y, w, h));
  /* 답 그림: 모눈 여러 개를 나란히 */
  function sheet(list, cols, rows, c = 20) {
    const W = cols * c, gap = 30;
    const body = list.map(([title, polys], i) => grid(`a${i}`, 5 + i * (W + gap), 5, c, cols, rows, polys) + text(5 + i * (W + gap) + W / 2, rows * c + 23, title, 12)).join("");
    return svg(list.length * (W + gap) - gap + 10, rows * c + 30, body, "답 그림");
  }
  /* 글 옆에 그림을 두는 교재 배치(좁으면 아래로) */
  const beside = (textHtml, figure, width, basis = 240) => `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 14px"><div style="flex:1 1 ${basis}px;min-width:0">${textHtml}</div><div style="flex:0 1 ${width}px;width:${width}px;min-width:0;max-width:100%">${figure}</div></div>`;

  /* ---- 46쪽 개념탐구 1: 색칠한 무늬 ---- */
  const FLAG = [[0, 0], [1, 0], [.5, .5], [.356, .416], [0, 1]];
  const flag = (x, y, s, code) => (code ? path(dOf(move(code, FLAG, 1).map(([u, v]) => [x + u * s, y + v * s])), "fill:#8c8c8c;stroke:#222;stroke-width:1.4px;stroke-linejoin:round") : "") + rect(x, y, s, s, "fill:none;stroke:#222;stroke-width:1.8px");
  const flagRow = svg(444, 58, flag(3, 4, 50, "id") + path("M62 24H75V18L88 29L75 40V34H62Z", "fill:none;stroke:#222;stroke-width:1.2px") + Array.from({ length: 6 }, (_, i) => `<g data-u4box="${100 + i * 57} 4 50">${flag(100 + i * 57, 4, 50)}</g>`).join(""), "색칠한 무늬와 빈 정사각형 6개");
  const flagNames = [["id", "밀기"], ["fh", "좌우 뒤집기"], ["fv", "위아래 뒤집기"], ["r90", "90° 돌리기"], ["r180", "180° 돌리기"], ["r270", "270° 돌리기"]];
  const flagAnswer = svg(444, 78, flagNames.map(([code, name], i) => flag(10 + i * 72, 4, 52, code) + text(36 + i * 72, 72, name, 10.5)).join(""), "밀기, 뒤집기, 돌리기한 모양 6개");

  /* ---- 예제 1-1 ---- */
  const E11 = [[1, 1], [4, 1], [4, 4], [2, 4], [2, 3], [1, 3]];
  const E11F = move("fv", E11, 5), E11R = move("r90", E11F, 5);
  const e11 = svg(424, 262, grid("g0", 4, 156, 20, 5, 5, [E11]) + text(132, 194, "밀기") + arrow(132, 210) + grid("g1", 160, 156, 20, 5, 5)
    + arrow(192, 130, true) + text(230, 135, "뒤집기") + grid("g2", 160, 4, 20, 5, 5) + text(288, 42, "돌리기") + arrow(288, 58) + grid("g3", 316, 4, 20, 5, 5), "주어진 도형과 밀기, 뒤집기, 돌리기를 할 빈 모눈");

  /* ---- 예제 1-2 ---- */
  const E12 = [[2, 0], [4, 1], [3, 1], [3, 3], [4, 3], [3, 4], [1, 4], [0, 1], [1, 3], [2, 2]];
  const E12S = ["id", "r270", "r180", "r90"].map(code => move(code, E12, 4));
  const e12 = svg(480, 80, [0, 1, 2, 3, 4, 5].map(i => grid(`g${i}`, 4 + i * 80, 4, 18, 4, 4, i === 4 ? [] : [E12S[i % 4]])).join(""), "규칙대로 돌린 도형 6칸 중 다섯째가 빈칸");

  /* ---- 예제 1-3 ---- */
  const E13 = [[2, 5], [3, 4], [4, 5], [4, 8], [2, 8]], E13A = E13.map(([x, y]) => [x + 8, y - 3]);
  const cm = (x0, y0, c) => path(`M${x0} ${y0}Q${x0 + c / 2} ${y0 - 9} ${x0 + c} ${y0}M${x0} ${y0}Q${x0 - 9} ${y0 + c / 2} ${x0} ${y0 + c}`, "fill:none;stroke:#555;stroke-width:0.8px;stroke-dasharray:2.5 2") + text(x0 + c / 2, y0 - 9, "1 cm", 12) + text(x0 - 25, y0 + c / 2 + 4, "1 cm", 12);
  const e13 = svg(470, 226, grid("g0", 46, 24, 22, 19, 9, [E13]) + cm(46, 24, 22), "1cm 모눈에 그린 오각형");
  const e13Box = `<div style="border:1.2px solid #222;border-radius:8px;padding:6px 12px;line-height:1.7;white-space:nowrap">① 오른쪽으로 13cm 밀기<br>② 위쪽으로 3cm 밀기<br>③ 왼쪽으로 5cm 밀기</div>`;

  /* ---- 예제 1-4 ---- */
  const E14 = [[0, 1], [3, 1], [3, 0], [4, 0], [4, 1], [5, 1], [5, 2], [2, 2], [2, 5], [0, 5]];
  const E14O = move("r90", E14, 5), E14C = move("fh", E14O, 5);
  const e14Given = svg(128, 128, grid("g0", 4, 4, 24, 5, 5, [E14]), "잘못 돌린 도형");
  const e14Blank = svg(320, 152, grid("g1", 20, 4, 24, 5, 5) + grid("g2", 180, 4, 24, 5, 5) + text(80, 144, "처음 도형") + text(240, 144, "바르게 움직인 도형"), "처음 도형과 바르게 움직인 도형을 그릴 빈 모눈");

  /* ---- 47쪽 Mission 1: 무늬 5가지 (한 변 100 기준) ---- */
  const TILES = [
    [[[0, 0], [50, 50], [30, 50]], [[100, 0], [50, 50], [50, 30]], [[100, 100], [50, 50], [70, 50]], [[0, 100], [50, 50], [50, 70]]],
    [[[50, 0], [25, 25], [50, 50]], [[100, 50], [75, 25], [50, 50]], [[50, 100], [75, 75], [50, 50]], [[0, 50], [25, 75], [50, 50]]],
    [[[0, 0], [24, 0], [0, 24]], [[100, 0], [76, 0], [100, 24]], [[0, 100], [24, 100], [0, 76]], [[100, 100], [76, 100], [100, 76]], ...[[30, 30], [59, 30], [30, 59], [59, 59]].map(([x, y]) => [[x, y], [x + 11, y], [x + 11, y + 11], [x, y + 11]])],
    [[[50, 0], [65, 0], [65, 50], [50, 50]], [[0, 35], [50, 35], [50, 50], [0, 50]], [[35, 50], [50, 50], [50, 100], [35, 100]], [[50, 50], [100, 50], [100, 65], [50, 65]]],
    [[[50, 0], [35, 31], [15, 31], [0, 50], [50, 50]], [[50, 0], [65, 31], [85, 31], [100, 50], [50, 50]], [[50, 100], [35, 69], [15, 69], [0, 50], [50, 50]], [[50, 100], [65, 69], [85, 69], [100, 50], [50, 50]]]
  ];
  const tileAt = [[30, 6], [180, 6], [330, 6], [30, 112], [180, 112]];
  const tiles = svg(438, 206, TILES.map((shapes, i) => {
    const [x, y] = tileAt[i];
    return `<g data-u4tile="${x} ${y} 88">${shapes.map(q => path(dOf(q.map(([u, v]) => [x + u * .88, y + v * .88])), "fill:#9a9a9a;stroke:#222;stroke-width:1px;stroke-linejoin:round")).join("")}${rect(x, y, 88, 88, "fill:none;stroke:#222;stroke-width:1.2px")}${line(x + 44, y, x + 44, y + 88, "stroke:#222;stroke-width:1px")}${line(x, y + 44, x + 88, y + 44, "stroke:#222;stroke-width:1px")}</g>${text(x - 15, y + 12, "①②③④⑤"[i], 15)}`;
  }).join(""), "무늬 ①부터 ⑤까지");

  /* ---- Mission 2 ---- */
  const M2A = [[1, 0], [4, 3], [3, 4], [1, 4], [0, 3]], M2B = move("r180", M2A, 4);
  const m2 = svg(466, 182, [[0, 0, M2A], [1, 0, M2B], [2, 0, M2A], [2, 1, M2B], [3, 1, M2A], [4, 1, null]].map(([col, row, s], i) => grid(`g${i}`, 3 + col * 97, 4 + row * 102, 18, 4, 4, s ? [s] : [])).join("")
    + arrow(88, 40) + arrow(185, 40) + arrow(185, 142) + arrow(282, 142) + arrow(379, 142), "규칙대로 돌린 도형이 차례로 놓이고 마지막이 빈칸");

  /* ---- Mission 3 ---- */
  const M3 = [[1, 1], [3, 1], [2, 2], [1, 2]], M3A = M3.map(([x, y]) => [x + 4, y + 2]);
  const m3 = svg(292, 166, grid("g0", 46, 24, 34, 7, 4, [M3]) + cm(46, 24, 34), "1cm 모눈에 그린 사각형");

  /* ---- Mission 4: 알파벳(좌우 모양이 글꼴에 따라 달라지지 않게 선으로 그린다) ---- */
  const LETTERS = { L: [20, "M3 0V28H18"], M: [22, "M1 28V0L11 20L21 0V28"], N: [20, "M2 28V0L18 28V0"], O: [22, "M11 0C-3.5 0 -3.5 28 11 28C25.5 28 25.5 0 11 0Z"], P: [19, "M2 28V0H11C21 0 21 15 11 15H2"], Q: [22, "M11 0C-3.5 0 -3.5 28 11 28C25.5 28 25.5 0 11 0ZM12 19L22 30"], R: [19, "M2 28V0H11C20 0 20 14 11 14H2M10 14L18 28"], S: [20, "M17 5C13 -2 3 -1 3 7C3 15 18 12 18 21C18 30 5 30 2 23"], T: [20, "M0 0H20M10 0V28"] };
  const letters = svg(390, 62, rect(4, 5, 382, 52, "fill:none;stroke:#222;stroke-width:1.2px", ' rx="8"') + [..."LMNOPQRST"].map((ch, i) => `<g transform="translate(${n(35 + i * 40 - LETTERS[ch][0] / 2)} 17)">${path(LETTERS[ch][1], "fill:none;stroke:#222;stroke-width:4.4px;stroke-linejoin:bevel")}</g><g data-u4letter="${ch}" data-box="${35 + i * 40} 31"></g>`).join(""), "알파벳 L M N O P Q R S T");

  /* ---- Mission 5 ---- */
  function solid(key, x0, y0, c, cols, rows, filled) {
    let out = filled.map(([x, y]) => rect(x0 + x * c, y0 + y * c, c, c, "fill:#b0b0b0;stroke:none")).join("");
    for (let i = 0; i <= cols; i += 1) out += line(x0 + i * c, y0, x0 + i * c, y0 + rows * c, "stroke:#222;stroke-width:1.1px");
    for (let i = 0; i <= rows; i += 1) out += line(x0, y0 + i * c, x0 + cols * c, y0 + i * c, "stroke:#222;stroke-width:1.1px");
    return `<g data-u4g="${key}" data-box="${x0} ${y0} ${c} ${cols} ${rows}" data-cells="${JSON.stringify(filled)}">${out}</g>`;
  }
  const VIEW = [[0, 0], [3, 0], [1, 1], [2, 1], [0, 2], [3, 2]], M5 = [[3, 0], [0, 1], [1, 2], [2, 3]];
  const m5 = svg(350, 140, rect(4, 14, 156, 120, "fill:none;stroke:#222;stroke-width:1px", ' rx="8"') + rect(18, 5, 34, 18, "fill:#d8d8d8;stroke:none", ' rx="3"') + text(35, 19, "보기", 13, "font-weight:700") + solid("view", 26, 32, 28, 4, 3, VIEW) + solid("g0", 196, 18, 28, 5, 4, M5), "보기의 무늬와 4칸이 색칠된 4행 5열 모눈");

  /* ---- Mission 6 ---- */
  const M6 = [[2, 0], [5, 1], [5, 5], [0, 5], [0, 4]], M6C = move("fv", move("fh", M6, 5), 5);
  const m6 = svg(340, 172, text(80, 15, "잘못 뒤집은 모양") + text(260, 15, "바르게 뒤집은 모양") + grid("g0", 10, 26, 28, 5, 5, [M6]) + grid("g1", 190, 26, 28, 5, 5), "잘못 뒤집은 모양과 빈 모눈");

  /* ---- 48쪽 개념탐구 2 ---- */
  const half = (x, y) => `<circle cx="${x}" cy="${y}" r="10" style="fill:#fff;stroke:#222;stroke-width:1.2px"/>` + path(`M${x} ${y - 10}A10 10 0 0 1 ${x} ${y + 10}Z`, "fill:#222;stroke:none");
  const dia = (x, y) => path(dOf([[x, y - 11], [x + 11, y], [x, y + 11], [x - 11, y]]), "fill:#fff;stroke:#222;stroke-width:1.2px") + path(dOf([[x, y - 5.8], [x + 5.8, y], [x, y + 5.8], [x - 5.8, y]]), "fill:#222;stroke:none");
  const sq = (x, y) => rect(x - 8.5, y - 8.5, 17, 17, "fill:#fff;stroke:#222;stroke-width:1.2px") + rect(x - 4.5, y - 4.5, 9, 9, "fill:#222;stroke:none");
  const SYM = { half, dia, sq };
  const mark = (name, label) => `<svg viewBox="0 0 24 24" style="width:1.15em;height:1.15em;display:inline-block;vertical-align:-0.22em;margin:0 1px" role="img" aria-label="${label}">${SYM[name](12, 12)}</svg>`;
  const C1A = [[0, 2], [2, 2], [2, 1], [3, 1], [3, 2], [4, 2], [4, 3], [0, 3]];
  const C2A = [[1, 1], [3, 1], [3, 4], [2, 4], [2, 3], [1, 3]];
  const C3A = [[1, 0], [4, 0], [4, 3], [2, 3], [0, 1]];
  const T2 = [[1, 1], [2, 2], [3, 1], [3, 3], [1, 3]], T2A = move("r180", move("r90", T2, 4), 4);
  const symbol = (name, x, y) => `<g data-u4sym="${name}" data-box="${x} ${y}">${SYM[name](x, y)}</g>`;
  const condRow = (k, y, from, symbols, to) => {
    let x = 66, out = rect(0, y + 16, 44, 20, "fill:#d8d8d8;stroke:none", ' rx="3"') + text(22, y + 31, `조건 ${k}`, 12.5) + grid(`c${k}a`, 50, y, 13, 4, 4, [from]) + arrow(118, y + 26);
    x = 118;
    symbols.forEach(name => { out += symbol(name, x + 24, y + 26) + arrow(x + 48, y + 26); x += 48; });
    return out + grid(`c${k}b`, x + 16, y, 13, 4, 4, [to]);
  };
  const conds = svg(286, 190, condRow(1, 4, C1A, ["half"], move("fh", C1A, 4)) + condRow(2, 68, C2A, ["dia", "half"], move("fh", move("r90", C2A, 4), 4)) + condRow(3, 132, C3A, ["half", "sq"], move("r180", move("fh", C3A, 4), 4)), "조건 1, 2, 3");
  const target = svg(360, 114, rect(2, 2, 356, 110, "fill:none;stroke:#222;stroke-width:1px", ' rx="10"') + grid("g0", 16, 19, 19, 4, 4, [T2]) + arrow(116, 57) + symbol("dia", 149, 57) + arrow(182, 57) + symbol("sq", 215, 57) + arrow(248, 57) + rect(264, 13, 88, 88, "fill:none;stroke:#222;stroke-width:1.2px") + grid("g1", 270, 19, 19, 4, 4), "시작 도형, 두 기호, 빈 모눈");

  /* ---- 도형 → …… → 빈 모눈 (예제 2-1, Mission 1) ---- */
  const flow = shape => svg(368, 138, grid("g0", 4, 4, 26, 5, 5, [shape]) + arrow(154, 69) + dots(172, 69) + arrow(218, 69) + grid("g1", 234, 4, 26, 5, 5), "주어진 도형과 빈 모눈");
  const E21 = [[3, 0], [4, 2], [3, 2], [3, 3], [5, 4], [1, 4], [1, 2]], E21A = move("fv", E21, 5);

  /* ---- 예제 2-2 ---- */
  const FISH = [[[1, 3], [2, 2], [4, 2], [6, 4], [6, 2], [4, 4], [2, 4]], [[4.5, 0], [5, .5], [4.5, 1], [4, .5]], [[.5, 5], [1, 5.5], [.5, 6], [0, 5.5]]];
  const ccw = `<svg viewBox="0 0 34 34" style="width:2.1em;height:2.1em;display:inline-block;vertical-align:middle;margin:0 2px" role="img" aria-label="시계 반대 방향으로 90° 돌리기 기호"><circle cx="17" cy="17" r="15" style="fill:#c9c9c9;stroke:none"/>${path("M17 17H32M17 17V32", "fill:none;stroke:#222;stroke-width:1.3px;stroke-dasharray:3 2")}${path("M2 17H17V2", "fill:none;stroke:#222;stroke-width:1.6px")}${path("M17 2A15 15 0 0 0 2.4 13.5", "fill:none;stroke:#222;stroke-width:1.6px")}${path("M2 17L0.6 9.6L7 11Z", "fill:#222;stroke:none")}</svg>`;
  const fish = svg(352, 152, grid("g0", 4, 4, 24, 6, 6, FISH) + arrow(176, 76) + grid("g1", 204, 4, 24, 6, 6), "물고기와 마름모 두 개가 있는 모눈과 빈 모눈");

  /* ---- 예제 2-4 ---- */
  const wheel = (x, y, s) => rect(x, y, s, s, "fill:none;stroke:#222;stroke-width:1.2px") + path(`M${x} ${y}L${x + s} ${y + s}M${x + s} ${y}L${x} ${y + s}M${x + s / 2} ${y}V${y + s}M${x} ${y + s / 2}H${x + s}`, "fill:none;stroke:#222;stroke-width:1px");
  const SPOT = { 가: [17, 33], 나: [33, 17], 다: [67, 17], 라: [83, 33], 마: [83, 67], 바: [67, 83], 사: [33, 83], 아: [17, 67] };
  const star = svg(228, 108, `<g data-u4wheel="4 4 100">${wheel(4, 4, 100)}${text(21, 76, "★", 17)}</g>` + arrow(115, 54) + `<g data-u4wheel="124 4 100">${wheel(124, 4, 100)}${Object.entries(SPOT).map(([k, [u, v]]) => text(124 + u, 4 + v + 5, k, 14)).join("")}</g>`, "★이 있는 도형과 기호가 적힌 도형");
  const flowBox = s => `<div style="border:1.2px solid #222;border-radius:7px;padding:2px 10px;text-align:center">${s}</div>`;
  const order = `<div style="max-width:290px;margin:6px auto 0">${["오른쪽으로 15번 뒤집기", "시계 방향으로 180°만큼 11번 돌리기", "위쪽으로 12번 뒤집기", "시계 반대 방향으로 270°만큼 14번 돌리기"].map(flowBox).join(`<div style="text-align:center;line-height:1;color:#666;font-size:11px">▼</div>`)}</div>`;

  /* ---- 49쪽 Mission 1, 2 ---- */
  const N1 = [[1, 1], [4, 1], [3, 3], [4, 3], [4, 4], [1, 4], [1, 2], [2, 2]], N1A = move("fv", N1, 5);
  const N2 = [[2, 1], [4, 1], [4, 3], [2, 5], [2, 3], [1, 3]];

  /* ---- Mission 3 ---- */
  const N3 = [[2, 0], [4, 1], [3, 2], [3, 3], [0, 2]];
  const N3S = ["id", "r270", "r180", "r90"].map(code => move(code, N3, 4));
  const n3 = svg(392, 216, [[8, 22, "첫째", N3S[0]], [118, 22, "둘째", N3S[1]], [228, 22, "셋째", N3S[2]], [44, 132, "넷째", N3S[3]], [154, 132, "다섯째", N3S[0]], [308, 132, "30째", null]].map(([x, y, name, s], i) => text(x + 36, y - 7, `〈${name}〉`, 12) + grid(`g${i}`, x, y, 18, 4, 4, s ? [s] : [])).join("")
    + arrow(99, 58) + arrow(209, 58) + arrow(23, 168) + arrow(135, 168) + arrow(241, 168) + dots(256, 168) + arrow(294, 168), "규칙대로 움직인 도형 다섯 개와 30째 빈 모눈");

  /* ---- Mission 4 ---- */
  const N4 = [[2, 0], [5, 0], [5, 3], [6, 3], [6, 6], [0, 6], [0, 3], [1, 3], [1, 5], [4, 5], [3, 3], [2, 3]], N4A = move("r270", N4, 6);
  const n4Box = `<div style="max-width:300px;margin:6px auto;border:1.2px solid #222;border-radius:8px;padding:4px 14px 6px;line-height:1.7"><span style="display:inline-block;background:#222;color:#fff !important;border-radius:9px;padding:0 9px;font-size:0.85em;line-height:1.6">보기</span><br>① 시계 방향으로 90°만큼 돌리기<br>② 아래로 뒤집기<br>③ 시계 반대 방향으로 180°만큼 돌리기<br>④ 오른쪽으로 뒤집기</div>`;
  const n4 = svg(396, 152, grid("g0", 4, 4, 24, 6, 6) + arrow(168, 76) + dots(186, 76) + arrow(232, 76) + grid("g1", 248, 4, 24, 6, 6, [N4]), "처음 모양을 그릴 빈 모눈과 움직인 모양");

  /* ---- Mission 5 ---- */
  const ZED = [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]];
  function dashed(key, x0, filled, numbers) {
    const c = 36;
    let out = filled.map(([x, y]) => rect(x0 + x * c, 4 + y * c, c, c, "fill:#a4a4a4;stroke:none")).join("");
    for (let i = 0; i <= 3; i += 1) out += line(x0 + i * c, 4, x0 + i * c, 4 + 3 * c, "stroke:#555;stroke-width:1px;stroke-dasharray:3 2.5") + line(x0, 4 + i * c, x0 + 3 * c, 4 + i * c, "stroke:#555;stroke-width:1px;stroke-dasharray:3 2.5");
    if (numbers) out += Array.from({ length: 9 }, (_, i) => text(x0 + (i % 3 + .5) * c, 4 + Math.floor(i / 3) * c + 24, String(i + 1), 17)).join("");
    return `<g data-u4g="${key}" data-box="${x0} 4 ${c} 3 3" data-cells="${JSON.stringify(filled)}">${out}</g>`;
  }
  const n5 = svg(300, 116, dashed("g0", 16, ZED) + dashed("g1", 176, [], true), "색칠한 무늬와 1부터 9까지의 번호판");

  /* ---- Mission 6 ---- */
  const N6 = [[2, 0], [2, 1], [3, 1], [5, 5], [1, 5], [0, 1]], N6A = move("r180", N6, 5);
  const n6 = svg(340, 170, grid("g0", 10, 4, 28, 5, 5, [N6]) + grid("g1", 190, 4, 28, 5, 5) + text(80, 164, "〈잘못 움직인 도형〉") + text(260, 164, "〈바르게 움직인 도형〉"), "잘못 움직인 도형과 빈 모눈");

  /* ---- 48쪽 예제 2-3: 회색 이름표 + 5×5 모눈 두 개 ---- */
  const E23 = [[1, 0], [3, 0], [3, 1], [4, 1], [4, 2], [5, 2], [5, 3], [4, 3], [4, 5], [3, 5], [3, 4], [2, 4], [2, 3], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1]];
  const e23Tag = (x, first) => rect(x, 8, 114, 52, "fill:#d6d6d6;stroke:none") + text(x + 57, 30, first, 15) + text(x + 57, 49, "움직인 모양", 15);
  const e23 = svg(510, 118, e23Tag(2, "잘못") + grid("g0", 128, 4, 22, 5, 5, [E23]) + e23Tag(274, "바르게") + grid("g1", 396, 4, 22, 5, 5), "잘못 움직인 모양을 그린 모눈과 바르게 움직인 모양을 그릴 빈 모눈");

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, {
    "4-1-u4-t1": {
      prompt: p("다음 모양을 각각 밀기, 뒤집기, 돌리기하여 나올 수 있는 모양을 모두 그려 보아라.") + flagRow,
      answer: "답 그림의 6가지 모양",
      answerVisual: flagAnswer,
      solution: steps("밀기를 하면 모양은 바뀌지 않으므로 처음 모양 그대로입니다.", "왼쪽이나 오른쪽으로 뒤집으면 좌우가 바뀐 모양, 위쪽이나 아래쪽으로 뒤집으면 위아래가 바뀐 모양입니다.", "시계 방향으로 90°, 180°, 270°만큼 돌리면 모양이 하나씩 더 나옵니다.", "따라서 나올 수 있는 모양은 답 그림의 6가지입니다.")
    },
    "4-1-u4-t1-2": {
      prompt: p("주어진 도형을 화살표 방향으로 밀기, 위로 뒤집기, 시계 방향으로 90° 돌리기를 하였을 때의 모양을 각각 그려 보아라.") + e11,
      answer: "밀기, 뒤집기, 돌리기를 한 모양은 답 그림과 같다.",
      answerVisual: sheet([["밀기", [E11]], ["뒤집기", [E11F]], ["돌리기", [E11R]]], 5, 5),
      solution: steps("밀기를 하면 도형의 모양은 바뀌지 않습니다.", "밀어 놓은 도형을 위로 뒤집으면 위쪽과 아래쪽이 서로 바뀝니다.", "뒤집은 도형을 시계 방향으로 90° 돌리면 위쪽에 있던 부분이 오른쪽으로 갑니다.")
    },
    "4-1-u4-t1-3": {
      prompt: p("다음은 일정한 규칙으로 도형을 돌려서 모양을 만들었다. 빈 곳에 알맞은 모양을 그려 보아라.") + e12,
      answer: "첫째 모양과 같은 모양(답 그림)",
      answerVisual: sheet([["다섯째", [E12S[0]]]], 4, 4),
      solution: steps("앞의 도형을 시계 반대 방향으로 90°만큼씩 돌린 규칙입니다.", "90°씩 4번 돌리면 처음 모양이 되므로 4개마다 같은 모양이 되풀이됩니다.", "따라서 다섯째 칸에는 첫째와 같은 모양이 옵니다.")
    },
    "4-1-u4-t1-4": {
      prompt: beside(p("주어진 도형을 번호 순서대로 밀었을 때의 도형을 그려 보아라."), e13Box, 200, 220) + e13,
      answer: "처음 위치에서 오른쪽으로 8cm, 위쪽으로 3cm 옮긴 도형(답 그림)",
      answerVisual: svg(470, 226, grid("a0", 46, 24, 22, 19, 9, [E13A]) + cm(46, 24, 22), "답 그림"),
      solution: steps("밀기를 하면 모양은 그대로이고 위치만 바뀝니다.", "오른쪽으로 13cm 밀고 왼쪽으로 5cm 밀면 오른쪽으로 13 − 5 = 8(cm) 옮긴 것과 같습니다.", "그 사이에 위쪽으로 3cm 밀었으므로 처음 도형을 오른쪽으로 8칸, 위쪽으로 3칸 옮겨 그립니다.")
    },
    "4-1-u4-t1-5": {
      prompt: beside(p("어떤 도형을 오른쪽으로 뒤집어야 할 것을 잘못하여 시계 반대 방향으로 90°만큼 돌렸을 때의 도형이 오른쪽과 같다. 처음 도형과 바르게 움직였을 때의 도형을 각각 그려 보아라."), e14Given, 128, 260) + e14Blank,
      answer: "처음 도형과 바르게 움직인 도형은 답 그림과 같다.",
      answerVisual: sheet([["처음 도형", [E14O]], ["바르게 움직인 도형", [E14C]]], 5, 5, 22),
      solution: steps("잘못 움직인 것을 거꾸로 합니다. 오른쪽 도형을 시계 방향으로 90°만큼 돌리면 처음 도형입니다.", "처음 도형을 오른쪽으로 뒤집으면 왼쪽과 오른쪽이 서로 바뀝니다.", "이것이 바르게 움직인 도형입니다.")
    },
    "4-1-u4-t1-6": {
      prompt: p("다음 중 무늬를 만드는 데 사용한 방법이 나머지 넷과 다른 것을 고르면?") + tiles,
      answer: "⑤",
      solution: steps("①, ②, ④는 한 칸의 모양을 90°씩 돌려 가며 만든 무늬입니다.", "③은 돌려도, 뒤집어도 만들 수 있는 무늬입니다.", "⑤는 이웃한 칸이 서로 뒤집은 모양이고, 돌려서는 만들 수 없습니다.", "따라서 만드는 방법이 나머지 넷과 다른 것은 ⑤입니다.")
    },
    "4-1-u4-t1-7": {
      prompt: p("일정한 규칙으로 도형을 돌리기 한 것이다. 빈 곳에 알맞은 모양을 그려 보아라.") + m2,
      answer: "둘째 모양과 같은 모양(답 그림)",
      answerVisual: sheet([["빈 곳", [M2B]]], 4, 4),
      solution: steps("앞의 도형을 180°만큼씩 돌린 규칙입니다.", "180°씩 2번 돌리면 처음 모양이 되므로 두 모양이 번갈아 놓입니다.", "따라서 여섯째에는 둘째, 넷째와 같은 모양이 옵니다.")
    },
    "4-1-u4-t1-8": {
      prompt: p("다음 도형을 오른쪽으로 4cm 민 뒤 아래쪽으로 2cm 밀었을 때의 모양을 그려 보아라.") + m3,
      answer: "처음 위치에서 오른쪽으로 4cm, 아래쪽으로 2cm 옮긴 모양(답 그림)",
      answerVisual: svg(292, 166, grid("a0", 46, 24, 34, 7, 4, [M3A]) + cm(46, 24, 34), "답 그림"),
      solution: steps("모눈 한 칸이 1cm입니다.", "꼭짓점을 하나씩 오른쪽으로 4칸 옮긴 다음 아래쪽으로 2칸 옮깁니다.", "밀기를 하였으므로 도형의 모양과 크기는 그대로입니다.")
    },
    "4-1-u4-t1-9": {
      prompt: p("다음 알파벳 중 오른쪽으로 뒤집었을 때의 모양이 처음과 같은 것은 모두 몇 개인가?") + letters,
      answer: "3개",
      solution: steps("오른쪽으로 뒤집으면 왼쪽과 오른쪽이 서로 바뀝니다.", "왼쪽과 오른쪽의 모양이 똑같은 알파벳은 M, O, T입니다.", "따라서 모두 3개입니다.")
    },
    "4-1-u4-t1-10": {
      prompt: p(`<span style="display:inline-block;border-radius:3px;background:#e0e0e0;padding:0 6px;font-weight:700">보기</span>의 모양은 위쪽, 아래쪽, 왼쪽, 오른쪽으로 뒤집어도 모두 같은 모양이다. 다음 그림에서 색칠된 모양을 어느 방향으로 뒤집어도 모두 같은 모양이 되게 하려면 적어도 몇 칸을 더 색칠해야 하는가?`) + m5,
      answer: "10칸",
      solution: steps("위아래로 뒤집어도, 좌우로 뒤집어도 같아야 합니다.", "색칠한 칸마다 좌우, 위아래, 대각선 건너편의 짝이 되는 칸도 색칠합니다.", "색칠되는 칸은 첫째 줄 3칸, 둘째 줄 4칸, 셋째 줄 4칸, 넷째 줄 3칸으로 모두 14칸입니다.", "이미 4칸이 색칠되어 있으므로 14 − 4 = 10(칸)을 더 색칠합니다.")
    },
    "4-1-u4-t1-11": {
      prompt: p("다음 도형은 어떤 도형을 위쪽으로 뒤집어야 할 것을 잘못하여 왼쪽으로 뒤집은 것이다. 처음 도형을 바르게 뒤집은 모양을 그려 보아라.") + m6,
      answer: "바르게 뒤집은 모양은 답 그림과 같다.",
      answerVisual: sheet([["바르게 뒤집은 모양", [M6C]]], 5, 5, 22),
      solution: steps("잘못 뒤집은 모양을 다시 오른쪽으로 뒤집으면 처음 도형이 됩니다.", "처음 도형을 위쪽으로 뒤집으면 바르게 뒤집은 모양입니다.")
    },
    "4-1-u4-t2": {
      prompt: beside(p(`주어진 도형을 ${mark("half", "◑")}, ${mark("dia", "◈")}, ${mark("sq", "▣")}의 규칙에 따라 뒤집기 또는 돌리기를 하였다. 조건을 보고 □ 안의 모눈종이에 알맞은 모양을 그려 보아라.`), conds, 286, 190) + target,
      answer: "□ 안의 모양은 답 그림과 같다.",
      answerVisual: sheet([["□ 안", [T2A]]], 4, 4),
      solution: steps(`조건 1에서 ${mark("half", "◑")}는 좌우로 뒤집기입니다.`, `조건 2에서 ${mark("dia", "◈")}는 시계 방향으로 90°만큼 돌리기입니다.`, `조건 3에서 ${mark("sq", "▣")}는 180°만큼 돌리기입니다.`, "주어진 도형을 시계 방향으로 90°만큼 돌린 다음 180°만큼 돌려 그립니다.", "이것은 시계 반대 방향으로 90°만큼 돌린 모양과 같습니다.")
    },
    "4-1-u4-t2-2": {
      prompt: p("주어진 도형을 시계 방향으로 90°만큼 6번 돌린 뒤 왼쪽으로 11번 뒤집은 모양을 그려 보아라.") + flow(E21),
      answer: "처음 도형을 위아래로 뒤집은 모양(답 그림)",
      answerVisual: sheet([["움직인 모양", [E21A]]], 5, 5, 22),
      solution: steps("90°만큼 4번 돌리면 처음 모양이므로 6번 돌리기는 2번, 곧 180° 돌리기와 같습니다.", "같은 방향으로 2번 뒤집으면 처음 모양이므로 11번 뒤집기는 1번 뒤집기와 같습니다.", "180° 돌린 뒤 왼쪽으로 뒤집으면 처음 도형을 위아래로 뒤집은 모양이 됩니다.")
    },
    "4-1-u4-t2-3": {
      prompt: p(`왼쪽 도형을 왼쪽 → 오른쪽 → 왼쪽 → 위쪽 → 아래쪽 → 아래쪽으로 뒤집은 후 ${ccw} 방향으로 50번 돌린 도형을 그려라.`) + fish,
      answer: "처음 도형과 같은 모양(답 그림)",
      answerVisual: sheet([["움직인 도형", FISH]], 6, 6, 18),
      solution: steps("왼쪽이나 오른쪽으로 뒤집기는 3번이므로 좌우로 1번 뒤집은 것과 같습니다.", "위쪽이나 아래쪽으로 뒤집기는 3번이므로 위아래로 1번 뒤집은 것과 같습니다.", "좌우와 위아래를 한 번씩 뒤집으면 180° 돌린 모양입니다.", "시계 반대 방향으로 90°씩 50번 돌리면 4번마다 처음 모양이고 2번이 남아 180° 돌리기와 같습니다.", "180° 돌리기를 두 번 한 것이므로 처음 도형과 같습니다.")
    },
    "4-1-u4-t2-4": {
      prompt: p("다음은 어떤 도형을 오른쪽으로 뒤집은 뒤 시계 방향으로 90°만큼 2번 돌린 모양을 그리려다 잘못하여 왼쪽으로 뒤집은 뒤 시계 반대 방향으로 90°만큼 2번 돌린 모양을 그린 것이다. 바르게 움직였을 때의 모양을 그려 보아라.") + e23,
      answer: "잘못 움직인 모양과 같은 모양(답 그림)",
      answerVisual: sheet([["바르게 움직인 모양", [E23]]], 5, 5, 22),
      solution: steps("왼쪽으로 뒤집기와 오른쪽으로 뒤집기는 둘 다 왼쪽과 오른쪽이 바뀌므로 결과가 같습니다.", "90°만큼 2번 돌리면 180° 돌린 것입니다. 시계 방향으로 180° 돌리기와 시계 반대 방향으로 180° 돌리기도 결과가 같습니다.", "잘못 움직인 방법과 바른 방법의 결과가 같으므로, 바르게 움직인 모양은 잘못 움직인 모양과 똑같습니다.")
    },
    "4-1-u4-t2-5": {
      prompt: beside(p("오른쪽 도형을 다음과 같은 순서로 움직였을 때 ★모양이 있는 곳의 기호를 써라."), star, 228, 200) + order,
      answer: "마",
      solution: steps("오른쪽으로 15번 뒤집기는 오른쪽으로 1번 뒤집기와 같습니다.", "180°만큼 11번 돌리기는 180° 한 번 돌리기와 같습니다. 12번 뒤집기는 처음과 같습니다.", "270° × 14 = 3780°이고, 한 바퀴(360°)를 10번 빼면 180°가 남습니다.", "180° 돌리기를 두 번 하면 제자리이므로 좌우로 한 번 뒤집은 것만 남습니다.", "★은 왼쪽 아래 칸에서 오른쪽 아래 칸인 마로 옮겨 갑니다.")
    },
    "4-1-u4-t2-6": {
      prompt: p("주어진 도형을 시계 반대 방향으로 180°만큼 2번 돌린 뒤 아래로 5번 뒤집은 모양을 그려 보아라.") + flow(N1),
      answer: "처음 도형을 위아래로 뒤집은 모양(답 그림)",
      answerVisual: sheet([["움직인 모양", [N1A]]], 5, 5, 22),
      solution: steps("180°만큼 2번 돌리면 360°이므로 처음 모양 그대로입니다.", "같은 방향으로 2번 뒤집으면 처음 모양이므로 5번 뒤집기는 1번 뒤집기와 같습니다.", "따라서 처음 도형을 아래로 한 번 뒤집은 모양을 그립니다.")
    },
    "4-1-u4-t2-7": {
      prompt: p("다음 도형을 시계 방향으로 90°만큼 2번 돌리고 왼쪽으로 5번 뒤집은 도형은 다음 도형을 한 번 움직였을 때의 도형과 모양이 같다. 한 번 움직인 방법을 써라.") + svg(148, 148, grid("g0", 4, 4, 28, 5, 5, [N2]), "주어진 도형"),
      answer: "위쪽(또는 아래쪽)으로 한 번 뒤집기",
      solution: steps("90°만큼 2번 돌리기는 180° 돌리기와 같습니다.", "왼쪽으로 5번 뒤집기는 1번 뒤집기와 같습니다.", "180° 돌리면 위아래와 좌우가 모두 바뀌고, 다시 왼쪽으로 뒤집으면 좌우가 제자리로 돌아옵니다.", "따라서 위쪽(또는 아래쪽)으로 한 번 뒤집은 모양과 같습니다.")
    },
    "4-1-u4-t2-8": {
      prompt: p("일정한 규칙으로 도형을 움직인 것이다. 30째에 올 알맞은 도형을 그려 보아라.") + n3,
      answer: "둘째 모양과 같은 모양(답 그림)",
      answerVisual: sheet([["30째", [N3S[1]]]], 4, 4),
      solution: steps("앞의 도형을 시계 반대 방향으로 90°만큼씩 돌린 규칙입니다.", "다섯째가 첫째와 같으므로 4개마다 같은 모양이 되풀이됩니다.", "30 ÷ 4 = 7 … 2이므로 30째는 둘째 모양과 같습니다.")
    },
    "4-1-u4-t2-9": {
      prompt: p("다음 모양은 어떤 도형을 보기의 순서로 움직인 모양이다. 도형의 처음 모양을 왼쪽 모눈종이에 그려 보아라.") + n4Box + n4,
      answer: "처음 모양은 답 그림과 같다.",
      answerVisual: sheet([["처음 모양", [N4A]]], 6, 6, 18),
      solution: steps("④, ③, ②, ①의 순서로 거꾸로 움직입니다.", "④ 왼쪽으로 뒤집고, ③ 시계 방향으로 180°만큼 돌리고, ② 위로 뒤집습니다. 여기까지 하면 다시 주어진 모양과 같아집니다.", "마지막으로 ① 시계 반대 방향으로 90°만큼 돌리면 처음 모양입니다.")
    },
    "4-1-u4-t2-10": {
      prompt: p("왼쪽 도형을 오른쪽으로 뒤집고 시계 방향으로 90°만큼 돌린 도형을 오른쪽에 그리려고 한다. 이때 색칠되는 칸에 적힌 수들의 곱을 구하여라.") + n5,
      answer: "1080",
      solution: steps("왼쪽 도형을 오른쪽으로 뒤집으면 왼쪽과 오른쪽이 바뀝니다.", "이것을 시계 방향으로 90°만큼 돌리면 색칠되는 칸의 수는 1, 4, 5, 6, 9입니다.", "따라서 수들의 곱은 1 × 4 × 5 × 6 × 9 = 1080입니다.")
    },
    "4-1-u4-t2-11": {
      prompt: p("주어진 도형은 어떤 도형을 위쪽으로 뒤집고 시계 방향으로 90°만큼 3번 돌린 도형을 그리려다 잘못하여 시계 방향으로 90°만큼 3번 돌리고 아래쪽으로 뒤집은 것이다. 바르게 움직인 도형을 그려 보아라.") + n6,
      answer: "바르게 움직인 도형은 답 그림과 같다.",
      answerVisual: sheet([["바르게 움직인 도형", [N6A]]], 5, 5, 22),
      solution: steps("잘못 움직인 것을 거꾸로 합니다. 주어진 도형을 위쪽으로 뒤집고 시계 반대 방향으로 90°만큼 3번 돌리면 처음 도형입니다.", "처음 도형을 위쪽으로 뒤집고 시계 방향으로 90°만큼 3번 돌리면 바르게 움직인 도형입니다.", "바르게 움직인 도형은 주어진 도형을 180° 돌린 모양과 같습니다.")
    }
  });
})(window);
