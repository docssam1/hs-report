// 4-1 심화 4단원 t3~t4(50~53쪽) 교재 원문. 틀은 source-4-1-simhwa-originals.js.
// 그림의 data-fig · data-pts 는 advisor/boards-o-sim-u4b.js 가 판서 자리를 읽는 값이다.
// 같은 그림이 실력·일품 원문에 있는 문항(t3, t3-4, t3-6, t4, t4-10, t4-11)은 그 SVG를 그대로 옮겼다.
(function (root) {
  "use strict";
  const f = v => Math.round(v * 100) / 100;
  const INK = "#222", GRAY = "#b0b0b0";
  const css = (fill, stroke, w) => `style="fill:${fill || "none"};stroke:${stroke || "none"};stroke-width:${w || 0}px"`;
  const svg = (key, w, h, max, label, body, pts) =>
    `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:6px auto" role="img" aria-label="${label}"${key ? ` data-fig="${key}"` : ""}${pts ? ` data-pts='${JSON.stringify(pts)}'` : ""}>${body}</svg>`;
  const rect = (x, y, w, h, fill, stroke, sw) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" ${css(fill, stroke === undefined ? INK : stroke, sw === undefined ? 1.2 : sw)}/>`;
  const line = (x1, y1, x2, y2, sw, extra) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" style="stroke:${INK};stroke-width:${sw || 1.2}px${extra || ""}"/>`;
  const path = (d, fill, stroke, sw) => `<path d="${d}" ${css(fill, stroke === undefined ? INK : stroke, sw === undefined ? 1.2 : sw)}/>`;
  const circle = (x, y, r, fill, stroke, sw) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" ${css(fill, stroke === undefined ? INK : stroke, sw === undefined ? 1.2 : sw)}/>`;
  const text = (x, y, s, size, anchor) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor || "middle"}" dominant-baseline="central" style="fill:${INK};stroke:none;font-size:${size}px">${s}</text>`;
  const grid = (x, y, cols, rows, s, sw) => {
    let o = "";
    for (let i = 0; i <= cols; i += 1) o += line(x + i * s, y, x + i * s, y + rows * s, sw);
    for (let i = 0; i <= rows; i += 1) o += line(x, y + i * s, x + cols * s, y + i * s, sw);
    return o;
  };
  const arrow = (x, y) => path(`M${x} ${y - 3}H${x + 8}V${y - 7}L${x + 16} ${y}L${x + 8} ${y + 7}V${y + 3}H${x}Z`, INK, "none", 0);
  const hollowArrow = (x, y) => path(`M${x} ${y - 3}H${x + 9}V${y - 7}L${x + 17} ${y}L${x + 9} ${y + 7}V${y + 3}H${x}Z`, "#fff", INK, 1);

  const p = s => `<p style="word-break:keep-all">${s}</p>`;
  const side = (s, fig, w, basis = 300) => `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 14px"><p style="flex:1 1 ${basis}px;min-width:0;margin:0;word-break:keep-all">${s}</p><div style="flex:0 1 ${w}px;width:${w}px;min-width:0;max-width:100%">${fig}</div></div>`;
  const inline = (w, h, label, body, extra) => `<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;height:${h}px;display:inline-block;vertical-align:middle;margin:0 3px" role="img" aria-label="${label}"${extra || ""}>${body}</svg>`;

  /* 7칸 디지털 숫자: (x, y) 왼쪽 위, w × h, 굵기 t */
  const SEG = { 0: "abcdef", 1: "bc", 2: "abged", 5: "afgcd", 6: "afgedc", 8: "abcdefg", 9: "abcdfg" };
  const seg = (x, y, w, h, t, d, mid, fill) => {
    const m = y + h / 2, a = t / 2, X = mid && d === "1" ? x + w / 2 - w + a : x;
    const H = yy => path(`M${f(x + a * 1.3)} ${f(yy)}l${f(a)} ${f(-a)}H${f(x + w - a * 2.3)}l${f(a)} ${f(a)}l${f(-a)} ${f(a)}H${f(x + a * 2.3)}Z`, fill || INK, "none", 0);
    const V = (xx, y0, y1) => path(`M${f(xx)} ${f(y0 + a * .3)}l${f(a)} ${f(a)}V${f(y1 - a * 1.3)}l${f(-a)} ${f(a)}l${f(-a)} ${f(-a)}V${f(y0 + a * 1.3)}Z`, fill || INK, "none", 0);
    const S = { a: () => H(y + a), g: () => H(m), d: () => H(y + h - a), b: () => V(X + w - a, y, m), c: () => V(X + w - a, m, y + h), f: () => V(X + a, y, m), e: () => V(X + a, m, y + h) };
    return [...SEG[d]].map(k => S[k]()).join("");
  };

  /* ---- 예제 3-1 ---- */
  const star = (x, y, r) => path(Array.from({ length: 10 }, (_, i) => { const a = Math.PI * i / 5 - Math.PI / 2, R = i % 2 ? r * .42 : r; return `${i ? "L" : "M"}${f(x + R * Math.cos(a))} ${f(y + R * Math.sin(a))}`; }).join("") + "Z", INK, "none", 0);
  const xTile = (cx, cy, s, turns) => {
    const h = s / 2, q = s * .3, k = s * .1;
    const body = line(cx - h, cy - h, cx + h, cy + h, .9) + line(cx - h, cy + h, cx + h, cy - h, .9)
      + circle(cx, cy - q, k, INK, "none", 0)
      + path(`M${f(cx + q)} ${f(cy - k)}L${f(cx + q + k * 1.15)} ${f(cy + k)}H${f(cx + q - k * 1.15)}Z`, INK, "none", 0)
      + rect(cx - k * .85, cy + q - k * .85, k * 1.7, k * 1.7, INK, "none", 0)
      + star(cx - q, cy, k * 1.4);
    return rect(cx - h, cy - h, s, s, "none", INK, 1.1) + `<g transform="rotate(${-90 * turns} ${f(cx)} ${f(cy)})">${body}</g>`;
  };
  const strip32 = (() => {
    const s = 36, x0 = 70, y = 52;
    let o = xTile(22, y, s, 0) + arrow(46, y);
    for (let i = 0; i < 11; i += 1) o += xTile(x0 + s * i + s / 2, y, s, i % 4);
    const m = x0 + s * 5.5;
    o += circle(m, 9, 7, "none", INK, 1) + text(m, 9.5, "ㄱ", 9) + line(m, 17, m, 31, 1) + path(`M${m} 34L${m - 2.8} 27H${m + 2.8}Z`, INK, "none", 0);
    o += [0, 7, 14].map(d => circle(x0 + s * 11 + 8 + d, y, 1.5, INK, "none", 0)).join("");
    return svg("u4t32", 492, 74, 640, "표시가 네 개 있는 정사각형을 이어 붙인 무늬. 여섯째 칸이 ㉠", o, { x0, y, s });
  })();

  /* ---- 예제 3-4 ---- */
  const CELLS35 = ["0,0 0,1 0,2 0,3 0,4 0,7", "1,2 1,3 1,5 1,6", "2,1 2,3 2,6 2,7 2,8", "3,2 3,4 3,6 3,7", "4,0 4,2 4,3 4,6 4,8", "5,1 5,2 5,3 5,4 5,5 5,6"].join(" ").split(" ").map(v => v.split(",").map(Number));
  const A35 = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 1]];
  const cw = ([r, c]) => [c, 2 - r];
  const turned = n => A35.map(v => { let u = v; for (let i = 0; i < (n % 4 + 4) % 4; i += 1) u = cw(u); return u; });
  const FULL35 = [0, 1].flatMap(row => [0, 1, 2, 3, 4, 5].flatMap(k => turned(row ? k + 1 : -k).map(([r, c]) => [r + 3 * row, c + 3 * k])));
  const grid35 = (list, key) => svg(key, 368, 128, 460, "가로 18칸, 세로 6칸 무늬", list.map(([r, c]) => rect(4 + 20 * c, 4 + 20 * r, 20, 20, GRAY, "none", 0)).join("") + grid(4, 4, 18, 6, 20, 1), key ? { x0: 4, y0: 4, s: 20 } : null);

  /* ---- Mission 2 ---- */
  const tri37 = (x, y, s, n, sw) => {
    const body = path(`M${x} ${y + s}L${x + s} ${y}V${y + s}Z`, "#9c9c9c", INK, sw || 1) + line(x, y, x + s / 2, y + s / 2, sw || 1);
    return `<g transform="rotate(${90 * n} ${x + s / 2} ${y + s / 2})">${body}</g>` + rect(x, y, s, s, "none", INK, sw || 1.1);
  };
  const strip37 = (() => {
    const s = 36;
    const o = tri37(4, 4, s, 0) + [1, 2, 3].map(i => rect(4 + s * i, 4, s, s)).join("") + [0, 1, 2, 3].map(i => rect(196 + s * i, 4, s, s)).join("")
      + [162, 170, 178].map(x => circle(x, 22, 1.5, INK, "none", 0)).join("") + text(196 + s * 3.5, 49, "20째 번", 11);
    return svg("u4t37", 346, 58, 420, "첫째 칸에 모양이 있고 20째 번 칸이 비어 있는 이어 붙이기 칸", o, { s, y: 4, first: 4, last: 196 + s * 3 });
  })();

  /* ---- Mission 3 : 칸을 3×3으로 본 색칠 자리 ---- */
  const A = "01 02 12 22", Am = "00 01 10 20", T = "00 01 02 12", Tm = "00 01 02 10", V = "02 12 21 22", Vm = "00 10 20 21";
  const ROW38 = [[A, Am, T, Tm, A, Am, T, Tm], [Tm, T, V, Vm, Tm, T, V, Vm]];
  const grid38 = (all, key) => {
    const s = 42;
    let o = "";
    ROW38.forEach((row, r) => row.forEach((shape, c) => {
      if (!all && c > 4) return;
      o += shape.split(" ").map(v => rect(4 + s * c + s / 3 * +v[1], 4 + s * r + s / 3 * +v[0], s / 3, s / 3, "#a8a8a8", "#a8a8a8", .5)).join("");
    }));
    return svg(key, 344, 92, 440, "가로 8칸, 세로 2칸 무늬", o + grid(4, 4, 8, 2, s, 1.3), key ? { x0: 4, y0: 4, s } : null);
  };

  /* ---- Mission 5 ---- */
  const S40 = 40;
  const lens = (x, y, n) => {
    const d = 11.2, R = f((400 + d * d) / (2 * d));
    return `<g transform="rotate(${90 * n} ${x + 20} ${y + 20})">${path(`M${x} ${y + S40}A${R} ${R} 0 0 1 ${x + S40} ${y + S40}Z`, GRAY, INK, .8)}</g>`;
  };
  const corner = (x, y, n) => `<g transform="rotate(${90 * n} ${x + 20} ${y + 20})">${path(`M${x} ${y}H${x + 15}L${x} ${y + 15}Z`, GRAY, INK, .8)}${rect(x + 24, y + 24, 16, 16, GRAY, INK, .8)}</g>`;
  const TURN = [[0, 1], [3, 2]];   // 2×2 묶음에서 [가로줄][세로줄]에 놓인 90° 돌린 횟수
  const fig310 = (() => {
    let o = "";
    for (let r = 0; r < 4; r += 1) for (let c = 0; c < 6; c += 1) o += (c === 2 || c === 3 ? corner : lens)(4 + S40 * c, 4 + S40 * r, TURN[r % 2][c % 2]);
    o += grid(4, 4, 6, 4, S40, 1) + arrow(256, 84) + rect(282, 40, S40, S40) + rect(282, 88, S40, S40);
    return svg("u4t310", 328, 168, 430, "두 모양을 돌려 이어 붙인 무늬와 빈 정사각형 두 개", o, { x0: 4, y0: 4, s: S40, slot: [[282, 40], [282, 88]] });
  })();
  const ans310 = svg("", 108, 48, 140, "사용한 두 모양", lens(4, 4, 0) + rect(4, 4, S40, S40) + corner(62, 4, 0) + rect(62, 4, S40, S40));

  /* ---- Mission 6 ---- */
  const quarter = (x, y, s, at) => `<g transform="rotate(${90 * at} ${x + s / 2} ${y + s / 2})">${path(`M${x} ${y + s}A${s} ${s} 0 0 1 ${x + s} ${y}V${y + s}Z`, "#c4c4c4", INK, 1)}</g>`;
  const fig311 = svg("u4t311", 270, 78, 340, "사분원 무늬 정사각형과 가운데를 점선으로 나눈 직사각형",
    quarter(4, 4, 70, 0) + rect(4, 4, 70, 70) + hollowArrow(90, 39) + rect(122, 4, 140, 70, "none", INK, 1.4) + line(192, 4, 192, 74, 1.4, ";stroke-dasharray:5 3.5"), { y: 4, s: 70, x: 122 });

  /* ---- 개념탐구 4 예제 ---- */
  const card42 = svg("u4t42", 168, 100, 176, "세 자리 수 206이 적힌 카드",
    rect(3, 3, 162, 94, "none", "#777", 6) + [..."206"].map((d, i) => seg(30 + 40 * i, 24, 28, 52, 7, d)).join(""), { x: [30, 70, 110], y: 24, w: 28, h: 52 });
  const panel = (key, digits, framed) => {
    const X = [18, 56, 112, 150];
    let o = framed ? rect(3, 3, 192, 90, "#e6e6e6", "#666", 4) + rect(10, 10, 178, 76, "#fff", "#999", 1) : rect(1.5, 1.5, 195, 93, "none", "#444", 1.4);
    o += digits.map((d, i) => seg(X[i], 24, 28, 48, 6.5, d)).join("") + rect(95, 36, 6, 6, INK, "none", 0) + rect(95, 56, 6, 6, INK, "none", 0);
    return svg(key, 198, 96, 206, `디지털 시계 ${digits[0]}${digits[1]}:${digits[2]}${digits[3]}`, o, { x: X, y: 24, w: 28, h: 48 });
  };
  const clock44 = (() => {
    let o = circle(90, 90, 80, "#fff", "#555", 7);
    for (let i = 0; i < 12; i += 1) { const a = i * Math.PI / 6; o += line(90 + 66 * Math.sin(a), 90 - 66 * Math.cos(a), 90 + 75 * Math.sin(a), 90 - 75 * Math.cos(a), 1.6); }
    const hand = (deg, len, kind) => {
      const a = deg * Math.PI / 180, at = (r, side) => `${f(90 + r * Math.sin(a) + side * Math.cos(a))} ${f(90 - r * Math.cos(a) + side * Math.sin(a))}`;
      return `<line x1="90" y1="90" x2="${f(90 + (len - 6) * Math.sin(a))}" y2="${f(90 - (len - 6) * Math.cos(a))}" data-hand="${kind}" style="stroke:${INK};stroke-width:3px"/>` + path(`M${at(len, 0)}L${at(len - 13, 5)}L${at(len - 13, -5)}Z`, INK, "none", 0);
    };
    o += hand(330, 48, "hour") + hand(90, 72, "minute") + circle(90, 90, 4, "#fff", INK, 1.6);
    return svg("u4t44", 180, 180, 176, "눈금만 있는 시계. 짧은바늘은 11, 긴바늘은 3의 자리를 가리킨다", o);
  })();
  const card618 = inline(88, 36, "수 카드 618", rect(1, 1, 86, 34, "#e4e4e4", INK, 1.2) + [..."618"].map((d, i) => seg(12 + 26 * i, 6, 14, 24, 4.4, d, true)).join(""), ' data-fig="u4t45"');
  const cards46 = svg("u4t46", 358, 62, 430, "수 카드 8, 2, 6, 1, 9, 5, 0",
    [..."8261950"].map((d, i) => `<rect x="${4 + 51 * i}" y="4" width="42" height="54" rx="6" ${css("none", INK, 1.4)}/>` + seg(15 + 51 * i, 13, 20, 36, 4.6, d, true, "#555")).join(""), { x: [0, 1, 2, 3, 4, 5, 6].map(i => 25 + 51 * i), y: 31 });

  /* ---- Mission 3(53쪽) 얼굴 ---- */
  const MOVE = { id: [1, 0, 0, 1], fh: [-1, 0, 0, 1], r180: [-1, 0, 0, -1], r270: [0, 1, -1, 0], d1: [0, 1, 1, 0], d2: [0, -1, -1, 0] };
  const face = (cx, cy, code, k) => {
    const m = MOVE[code];
    const body = `<circle cx="-6" cy="-5.5" r="3.4" ${css(INK)}/><path d="M9.5 -9.5L3 -6L9.5 -2.5" ${css("none", INK, 1.5)}/><path d="M-6.5 4A6.5 6.5 0 0 0 6.5 4" ${css("none", INK, 1.5)}/>`;
    return `<g transform="translate(${cx} ${cy}) scale(${k || 1})"><circle cx="0" cy="0" r="15.5" ${css("none", INK, 1.4)}/><g transform="matrix(${m[0]} ${m[2]} ${m[1]} ${m[3]} 0 0)">${body}</g></g>`;
  };
  const FACES = [["id", "d1", "r270", "d2"], ["r180", "fh", "d1", "id"], ["r270", "d2", "r270", "d2"], ["d2", "r270", "id", "r180"]];
  const fig48 = svg("u4t48", 168, 168, 232, "여러 방향의 얼굴이 놓인 가로 4칸, 세로 4칸 정사각형",
    FACES.map((row, r) => row.map((code, c) => face(24 + 40 * c, 24 + 40 * r, code)).join("")).join("") + grid(4, 4, 4, 4, 40, 1.1), { x0: 4, y0: 4, s: 40, faces: FACES });
  const face48 = inline(26, 26, "한쪽 눈을 감고 웃는 얼굴", face(13, 13, "id", .78));

  const board49 = svg("u4t49", 200, 100, 190, "네 자리 디지털 수판",
    rect(3, 3, 194, 94, "#fff", "#777", 5) + rect(10, 10, 180, 80, "none", "#999", 1)
      + [0, 1, 2, 3].map(i => rect(27 + 40 * i, 22, 26, 56, "none", INK, 1.2) + line(27 + 40 * i, 50, 53 + 40 * i, 50, 1.2)).join(""), { x: [27, 67, 107, 147], y: 22, w: 26, h: 56 });

  /* 실력·일품 원문과 같은 그림 */
  const FIG_T3 = "<svg viewBox=\"0 0 312 152\" style=\"width:100%;max-width:312px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"잎 모양 타일과 첫 칸에 타일이 놓인 4행 6열 칸\"><rect x=\"6\" y=\"56\" width=\"36\" height=\"36\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><path d=\"M6 92 A36 36 0 0 1 42 56\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><path d=\"M6 92 A36 36 0 0 0 42 56\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><line x1=\"54\" y1=\"74\" x2=\"76\" y2=\"74\" style=\"stroke:#222;stroke-width:2px\"/><path d=\"M69 68 L76 74 L69 80\" style=\"fill:none;stroke:#222;stroke-width:2px\"/><line x1=\"90\" y1=\"4\" x2=\"90\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"126\" y1=\"4\" x2=\"126\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"162\" y1=\"4\" x2=\"162\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"198\" y1=\"4\" x2=\"198\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"234\" y1=\"4\" x2=\"234\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"270\" y1=\"4\" x2=\"270\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"306\" y1=\"4\" x2=\"306\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"90\" y1=\"4\" x2=\"306\" y2=\"4\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"90\" y1=\"40\" x2=\"306\" y2=\"40\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"90\" y1=\"76\" x2=\"306\" y2=\"76\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"90\" y1=\"112\" x2=\"306\" y2=\"112\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"90\" y1=\"148\" x2=\"306\" y2=\"148\" style=\"stroke:#222;stroke-width:1.1px\"/><path d=\"M90 40 A36 36 0 0 1 126 4\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/><path d=\"M90 40 A36 36 0 0 0 126 4\" style=\"fill:none;stroke:#222;stroke-width:1.2px\"/></svg>";
  const FIG_T34 = "<svg viewBox=\"0 0 440 86\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"색칠한 직사각형이 아래, 가운데, 위, 가운데로 이어지는 무늬\"><rect x=\"4\" y=\"56\" width=\"24\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"0,24,2\"/><rect x=\"28\" y=\"30\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"24,48,1\"/><rect x=\"76\" y=\"4\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"72,48,0\"/><rect x=\"124\" y=\"30\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"120,48,1\"/><rect x=\"172\" y=\"56\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"168,48,2\"/><rect x=\"220\" y=\"30\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"216,48,1\"/><rect x=\"268\" y=\"4\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"264,48,0\"/><rect x=\"316\" y=\"30\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"312,48,1\"/><rect x=\"364\" y=\"56\" width=\"48\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"360,48,2\"/><rect x=\"412\" y=\"30\" width=\"24\" height=\"26\" style=\"fill:#b4b4b4;stroke:none\" data-rect=\"408,24,1\"/><rect x=\"28\" y=\"30\" width=\"48\" height=\"26\" style=\"fill:none;stroke:#222;stroke-width:2.4px\"/><circle cx=\"52\" cy=\"43\" r=\"9\" style=\"fill:#fff;stroke:none\"/><text x=\"52\" y=\"43\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:16px;font-family:inherit;fill:#222;font-weight:normal\">㉠</text><rect x=\"4\" y=\"4\" width=\"432\" height=\"78\" style=\"fill:none;stroke:#222;stroke-width:1.3px\"/></svg>";
  const VIS_T34 = "<svg viewBox=\"0 0 65.6 101.6\" style=\"width:100%;max-width:65.6px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"아래 칸 왼쪽 절반과 가운데 칸 오른쪽 절반을 색칠한 모양\"><rect x=\"4\" y=\"66.4\" width=\"28.8\" height=\"31.2\" style=\"fill:#b4b4b4;stroke:none\"/><rect x=\"32.8\" y=\"35.2\" width=\"28.8\" height=\"31.2\" style=\"fill:#b4b4b4;stroke:none\"/><rect x=\"4\" y=\"4\" width=\"57.6\" height=\"93.6\" style=\"fill:none;stroke:#222;stroke-width:1.4px\"/></svg><p style=\"margin:10px 0 0;font-size:15px;line-height:1.7;text-align:left;word-break:keep-all\"><b>잘못 생각한 예</b><br>가운데 줄의 직사각형을 모두 세어 2 × 125 = 250(개)<br>→ ㉠과 두 모양의 방향이 다른 것까지 세었으므로 틀립니다.</p>";
  const FIG_T36 = "<svg viewBox=\"0 0 362 144\" style=\"width:100%;max-width:362px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"모서리에 원 조각이 있는 타일과 첫 칸에 타일이 놓인 4행 8열 칸\"><rect x=\"6\" y=\"54\" width=\"34\" height=\"34\" style=\"fill:none;stroke:#222;stroke-width:1.1px\"/><path d=\"M6 54 L23 54 A17 17 0 0 1 6 71 Z\" style=\"fill:#bdbdbd;stroke:#222;stroke-width:1px\"/><path d=\"M40 88 L23 88 A17 17 0 0 1 40 71 Z\" style=\"fill:#bdbdbd;stroke:#222;stroke-width:1px\"/><polygon points=\"50,67.5 62,67.5 62,63 72,71 62,79 62,74.5 50,74.5\" style=\"fill:#fff;stroke:#333;stroke-width:1.2px;stroke-linejoin:round\"/><line x1=\"84\" y1=\"4\" x2=\"84\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"118\" y1=\"4\" x2=\"118\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"152\" y1=\"4\" x2=\"152\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"186\" y1=\"4\" x2=\"186\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"220\" y1=\"4\" x2=\"220\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"254\" y1=\"4\" x2=\"254\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"288\" y1=\"4\" x2=\"288\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"322\" y1=\"4\" x2=\"322\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"356\" y1=\"4\" x2=\"356\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"84\" y1=\"4\" x2=\"356\" y2=\"4\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"84\" y1=\"38\" x2=\"356\" y2=\"38\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"84\" y1=\"72\" x2=\"356\" y2=\"72\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"84\" y1=\"106\" x2=\"356\" y2=\"106\" style=\"stroke:#222;stroke-width:1.1px\"/><line x1=\"84\" y1=\"140\" x2=\"356\" y2=\"140\" style=\"stroke:#222;stroke-width:1.1px\"/><path d=\"M84 4 L101 4 A17 17 0 0 1 84 21 Z\" style=\"fill:#bdbdbd;stroke:#222;stroke-width:1px\"/><path d=\"M118 38 L101 38 A17 17 0 0 1 118 21 Z\" style=\"fill:#bdbdbd;stroke:#222;stroke-width:1px\"/></svg>";
  const FIG_T4 = "<svg viewBox=\"0 0 320 131\" role=\"img\" aria-label=\"바둑돌이 붙은 자석판과 ○표 한 판\" style=\"display:block;width:min(100%,320px);height:auto;margin:8px auto;font-family:inherit\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 3V128M39 3V128M64 3V128M89 3V128M114 3V128M139 3V128M14 3H139M14 28H139M14 53H139M14 78H139M14 103H139M14 128H139\" stroke=\"#222\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"butt\"/><circle cx=\"26.5\" cy=\"15.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"51.5\" cy=\"15.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"76.5\" cy=\"15.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"101.5\" cy=\"15.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"126.5\" cy=\"15.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"26.5\" cy=\"40.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"51.5\" cy=\"40.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"76.5\" cy=\"40.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"101.5\" cy=\"40.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"126.5\" cy=\"40.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"26.5\" cy=\"65.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"51.5\" cy=\"65.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"76.5\" cy=\"65.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"101.5\" cy=\"65.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"126.5\" cy=\"65.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"26.5\" cy=\"90.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"51.5\" cy=\"90.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"76.5\" cy=\"90.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"101.5\" cy=\"90.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"126.5\" cy=\"90.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"26.5\" cy=\"115.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"51.5\" cy=\"115.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"76.5\" cy=\"115.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"101.5\" cy=\"115.5\" r=\"5.9\" fill=\"#222\" stroke=\"none\" stroke-width=\"0\"/><circle cx=\"126.5\" cy=\"115.5\" r=\"5.6\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\"/><path d=\"M150 62.25L160 62.25L160 59L170 65.5L160 72L160 68.75L150 68.75Z\" stroke=\"#444\" stroke-width=\"0.9\" fill=\"#fff\"/><path d=\"M181 3V128M206 3V128M231 3V128M256 3V128M281 3V128M306 3V128M181 3H306M181 28H306M181 53H306M181 78H306M181 103H306M181 128H306\" stroke=\"#222\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"butt\"/><circle cx=\"243.5\" cy=\"15.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"293.5\" cy=\"15.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"218.5\" cy=\"40.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"293.5\" cy=\"40.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"218.5\" cy=\"65.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"243.5\" cy=\"65.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"268.5\" cy=\"65.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"293.5\" cy=\"65.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"193.5\" cy=\"90.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"268.5\" cy=\"90.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"193.5\" cy=\"115.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"243.5\" cy=\"115.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/><circle cx=\"293.5\" cy=\"115.5\" r=\"6.2\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.3\"/></svg>";
  const FIG_T410 = "<svg viewBox=\"0 0 244 108\" role=\"img\" aria-label=\"바둑돌이 붙은 자석판과 바둑돌이 남은 곳을 색칠한 판\" style=\"display:block;width:min(100%,270px);height:auto;margin:8px auto;font-family:inherit\" fill=\"none\" stroke=\"#222\" stroke-width=\"1\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"><rect x=\"4\" y=\"4\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"16.5\" cy=\"16.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"29\" y=\"4\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"41.5\" cy=\"16.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"54\" y=\"4\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"66.5\" cy=\"16.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"79\" y=\"4\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"91.5\" cy=\"16.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"4\" y=\"29\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"16.5\" cy=\"41.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"29\" y=\"29\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"41.5\" cy=\"41.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"54\" y=\"29\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"66.5\" cy=\"41.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"79\" y=\"29\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"91.5\" cy=\"41.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"4\" y=\"54\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"16.5\" cy=\"66.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"29\" y=\"54\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"41.5\" cy=\"66.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"54\" y=\"54\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"66.5\" cy=\"66.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"79\" y=\"54\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"91.5\" cy=\"66.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"4\" y=\"79\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"16.5\" cy=\"91.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"29\" y=\"79\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"41.5\" cy=\"91.5\" r=\"8\" fill=\"#222\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"54\" y=\"79\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"66.5\" cy=\"91.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"79\" y=\"79\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><circle cx=\"91.5\" cy=\"91.5\" r=\"8\" fill=\"#e8e8e8\" stroke=\"#555\" stroke-width=\"1\"/><rect x=\"140\" y=\"4\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"165\" y=\"4\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"190\" y=\"4\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"215\" y=\"4\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"140\" y=\"29\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"165\" y=\"29\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"190\" y=\"29\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"215\" y=\"29\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"140\" y=\"54\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"165\" y=\"54\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"190\" y=\"54\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"215\" y=\"54\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"140\" y=\"79\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"165\" y=\"79\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"190\" y=\"79\" width=\"25\" height=\"25\" fill=\"#fff\" stroke=\"#222\" stroke-width=\"1\"/><rect x=\"215\" y=\"79\" width=\"25\" height=\"25\" fill=\"#c4c4c4\" stroke=\"#222\" stroke-width=\"1\"/></svg>";
  const FIG_T411 = "<svg viewBox=\"0 0 164 164\" style=\"width:100%;max-width:170px;height:auto;display:block;margin:6px auto\" role=\"img\" aria-label=\"거울에 비친, 눈금만 있는 시계\"><rect x=\"2\" y=\"2\" width=\"160\" height=\"160\" style=\"fill:#c6c6c6;stroke:#444;stroke-width:3px\"/><polygon points=\"4,52 52,4 68,4 4,68\" style=\"fill:#f2f2f2;stroke:none\"/><polygon points=\"112,4 136,4 160,28 160,52\" style=\"fill:#e8e8e8;stroke:none\"/><polygon points=\"4,128 36,160 22,160 4,142\" style=\"fill:#e8e8e8;stroke:none\"/><circle cx=\"82\" cy=\"82\" r=\"68\" style=\"fill:#fff;stroke:#555;stroke-width:5px\"/><line x1=\"82\" y1=\"25\" x2=\"82\" y2=\"17\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"88.32\" y1=\"21.83\" x2=\"88.79\" y2=\"17.36\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"94.58\" y1=\"22.82\" x2=\"95.51\" y2=\"18.42\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"100.7\" y1=\"24.46\" x2=\"102.09\" y2=\"20.18\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"106.61\" y1=\"26.73\" x2=\"108.44\" y2=\"22.62\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"110.5\" y1=\"32.64\" x2=\"114.5\" y2=\"25.71\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"117.56\" y1=\"33.05\" x2=\"120.21\" y2=\"29.41\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"122.48\" y1=\"37.04\" x2=\"125.49\" y2=\"33.7\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"126.96\" y1=\"41.52\" x2=\"130.3\" y2=\"38.51\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"130.95\" y1=\"46.44\" x2=\"134.59\" y2=\"43.79\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"131.36\" y1=\"53.5\" x2=\"138.29\" y2=\"49.5\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"137.27\" y1=\"57.39\" x2=\"141.38\" y2=\"55.56\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"139.54\" y1=\"63.3\" x2=\"143.82\" y2=\"61.91\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"141.18\" y1=\"69.42\" x2=\"145.58\" y2=\"68.49\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"142.17\" y1=\"75.68\" x2=\"146.64\" y2=\"75.21\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"139\" y1=\"82\" x2=\"147\" y2=\"82\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"142.17\" y1=\"88.32\" x2=\"146.64\" y2=\"88.79\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"141.18\" y1=\"94.58\" x2=\"145.58\" y2=\"95.51\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"139.54\" y1=\"100.7\" x2=\"143.82\" y2=\"102.09\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"137.27\" y1=\"106.61\" x2=\"141.38\" y2=\"108.44\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"131.36\" y1=\"110.5\" x2=\"138.29\" y2=\"114.5\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"130.95\" y1=\"117.56\" x2=\"134.59\" y2=\"120.21\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"126.96\" y1=\"122.48\" x2=\"130.3\" y2=\"125.49\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"122.48\" y1=\"126.96\" x2=\"125.49\" y2=\"130.3\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"117.56\" y1=\"130.95\" x2=\"120.21\" y2=\"134.59\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"110.5\" y1=\"131.36\" x2=\"114.5\" y2=\"138.29\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"106.61\" y1=\"137.27\" x2=\"108.44\" y2=\"141.38\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"100.7\" y1=\"139.54\" x2=\"102.09\" y2=\"143.82\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"94.58\" y1=\"141.18\" x2=\"95.51\" y2=\"145.58\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"88.32\" y1=\"142.17\" x2=\"88.79\" y2=\"146.64\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"82\" y1=\"139\" x2=\"82\" y2=\"147\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"75.68\" y1=\"142.17\" x2=\"75.21\" y2=\"146.64\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"69.42\" y1=\"141.18\" x2=\"68.49\" y2=\"145.58\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"63.3\" y1=\"139.54\" x2=\"61.91\" y2=\"143.82\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"57.39\" y1=\"137.27\" x2=\"55.56\" y2=\"141.38\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"53.5\" y1=\"131.36\" x2=\"49.5\" y2=\"138.29\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"46.44\" y1=\"130.95\" x2=\"43.79\" y2=\"134.59\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"41.52\" y1=\"126.96\" x2=\"38.51\" y2=\"130.3\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"37.04\" y1=\"122.48\" x2=\"33.7\" y2=\"125.49\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"33.05\" y1=\"117.56\" x2=\"29.41\" y2=\"120.21\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"32.64\" y1=\"110.5\" x2=\"25.71\" y2=\"114.5\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"26.73\" y1=\"106.61\" x2=\"22.62\" y2=\"108.44\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"24.46\" y1=\"100.7\" x2=\"20.18\" y2=\"102.09\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"22.82\" y1=\"94.58\" x2=\"18.42\" y2=\"95.51\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"21.83\" y1=\"88.32\" x2=\"17.36\" y2=\"88.79\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"25\" y1=\"82\" x2=\"17\" y2=\"82\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"21.83\" y1=\"75.68\" x2=\"17.36\" y2=\"75.21\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"22.82\" y1=\"69.42\" x2=\"18.42\" y2=\"68.49\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"24.46\" y1=\"63.3\" x2=\"20.18\" y2=\"61.91\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"26.73\" y1=\"57.39\" x2=\"22.62\" y2=\"55.56\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"32.64\" y1=\"53.5\" x2=\"25.71\" y2=\"49.5\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"33.05\" y1=\"46.44\" x2=\"29.41\" y2=\"43.79\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"37.04\" y1=\"41.52\" x2=\"33.7\" y2=\"38.51\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"41.52\" y1=\"37.04\" x2=\"38.51\" y2=\"33.7\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"46.44\" y1=\"33.05\" x2=\"43.79\" y2=\"29.41\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"53.5\" y1=\"32.64\" x2=\"49.5\" y2=\"25.71\" style=\"stroke:#222;stroke-width:1.6px\"/><line x1=\"57.39\" y1=\"26.73\" x2=\"55.56\" y2=\"22.62\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"63.3\" y1=\"24.46\" x2=\"61.91\" y2=\"20.18\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"69.42\" y1=\"22.82\" x2=\"68.49\" y2=\"18.42\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"75.68\" y1=\"21.83\" x2=\"75.21\" y2=\"17.36\" style=\"stroke:#222;stroke-width:0.8px\"/><line x1=\"74.21\" y1=\"77.5\" x2=\"120.97\" y2=\"104.5\" style=\"stroke:#222;stroke-width:2.2px\"/><polygon points=\"127.9,108.5 119.27,107.44 122.67,101.56\" style=\"fill:#222;stroke:none\"/><line x1=\"83.56\" y1=\"73.14\" x2=\"77.14\" y2=\"109.57\" style=\"stroke:#222;stroke-width:3.6px\"/><polygon points=\"75.75,117.45 72.41,108.74 81.86,110.41\" style=\"fill:#222;stroke:none\"/><circle cx=\"82\" cy=\"82\" r=\"3\" style=\"fill:#fff;stroke:#222;stroke-width:1.4px\"/></svg>";

  /* ---- 50쪽 예제 3-2 ----
     보기: 윗줄은 처음 모양(BL)과 180° 돌린 모양(TR)을 번갈아, 아랫줄은 윗줄을 아래쪽으로 뒤집은 모양(TL, BR). 글자는 호의 중심 꼭짓점. */
  const ARC = { BL: [[0, 0], [1, 1]], TR: [[1, 1], [0, 0]], TL: [[1, 0], [0, 1]], BR: [[0, 1], [1, 0]] };
  const arc32 = (x, y, s, k) => path(`M${f(x + ARC[k][0][0] * s)} ${f(y + ARC[k][0][1] * s)}A${s} ${s} 0 0 1 ${f(x + ARC[k][1][0] * s)} ${f(y + ARC[k][1][1] * s)}`);
  const bogi32 = (() => {
    const x0 = 128, y0 = 22, s = 46.5;
    let o = `<rect x="2" y="9" width="428" height="127" rx="9" ${css("none", "#555", 1.1)}/>` + rect(18, 2, 40, 14, "#fff", "none", 0) + text(38, 9.5, "|보기|", 12);
    o += rect(22, 49, 48, 48) + arc32(22, 49, 48, "BL") + arrow(91, 73) + grid(x0, y0, 6, 2, s);
    for (let c = 0; c < 6; c += 1) o += arc32(x0 + c * s, y0, s, c % 2 ? "TR" : "BL") + arc32(x0 + c * s, y0 + s, s, c % 2 ? "BR" : "TL");
    return svg("u4t33b", 432, 138, 432, "보기: 둥근 선이 있는 정사각형을 이어 붙인 가로 6칸, 세로 2칸 무늬", o, { x0, y0, s });
  })();
  /* 위 가운데 → 한가운데 → 오른쪽 아래 꼭짓점 */
  const BENT = [[.5, 0], [.5, .5], [1, 1]];
  const BENT_TURN = { id: v => v, r180: ([u, v]) => [1 - u, 1 - v], fv: ([u, v]) => [u, 1 - v], fh: ([u, v]) => [1 - u, v] };
  const BENT_ROWS = [["id", "r180"], ["fv", "fh"]];
  const bent = (x, y, s, code) => path(BENT.map(BENT_TURN[code]).map(([u, v], i) => `${i ? "L" : "M"}${f(x + u * s)} ${f(y + v * s)}`).join(""), "none", INK, 1.8);
  const fig32 = filled => {
    const x0 = 190, y0 = 3, s = 84;
    let o = rect(3, 45, 85, 85) + bent(3, 45, 85, "id") + `<g transform="translate(125 87) scale(1.75)">${arrow(0, 0)}</g>` + grid(x0, y0, 6, 2, s);
    if (filled) for (let r = 0; r < 2; r += 1) for (let c = 0; c < 6; c += 1) o += bent(x0 + c * s, y0 + r * s, s, BENT_ROWS[r][c % 2]);
    return svg(filled ? "" : "u4t33", 697, 174, 560, filled ? "빈칸을 채운 무늬" : "꺾은 선이 있는 정사각형과 가로 6칸, 세로 2칸의 빈칸", o, filled ? null : { x0, y0, s });
  };

  /* ---- 51쪽 Mission 4: 일품 63쪽 Mission 8 과 같은 그림(교재대로 끝의 … 은 없음). 좌표는 일품 그림 그대로라 판서를 함께 쓴다 ---- */
  const fig39 = (() => {
    const ink = d => `<path d="${d}" style="fill:none;stroke:#222;stroke-width:.8px"/>`;
    const bumps = (x, y, d) => [0, 15].map(k => {
      const a = y + k, ctl = f(x - d * 4.14), far = f(x - d * 7.5);
      return ink(`M${x} ${a}C${ctl} ${a} ${far} ${f(a + 3.36)} ${far} ${f(a + 7.5)}`) + ink(`M${far} ${f(a + 7.5)}C${far} ${f(a + 11.64)} ${ctl} ${a + 15} ${x} ${a + 15}`);
    }).join("");
    /* 처음 모양: 왼쪽 ">" , 오른쪽 둥근 선 2개. flip = 좌우로 뒤집은 모양 */
    const tile = (x, y, flip) => {
      const left = flip ? x + 30 : x, right = flip ? x : x + 30;
      return ink(`M${left} ${y}L${x + 15} ${y + 15}L${left} ${y + 30}`) + bumps(right, y, flip ? -1 : 1);
    };
    const frame = d => `<path d="${d}" style="fill:none;stroke:#222;stroke-width:.8px"/>`;
    let o = tile(8, 18, false) + frame("M8 18V48M38 18V48M8 18H38M8 48H38");
    o += path("M44.5 30.25L53 30.25L53 27.5L61.5 33L53 38.5L53 35.75L44.5 35.75Z", "#777", "none", 0);
    for (let c = 0; c < 7; c += 1) o += tile(70 + 30 * c, 3, c % 2 === 1) + tile(70 + 30 * c, 33, c % 2 === 1);
    o += frame([0, 1, 2, 3, 4, 5, 6, 7].map(i => `M${70 + 30 * i} 3V63`).join("") + "M70 3H280M70 33H280M70 63H280");
    return svg("u4t39", 288, 66, 540, "모양을 오른쪽으로 뒤집어 가며 두 줄로 7칸씩 이어 붙인 무늬", o);
  })();

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, {
    "4-1-u4-t3": {
      prompt: side("주어진 모양을 뒤집어 가며 이어 붙여서 새로운 무늬를 만들면 원을 최대 몇 개까지 만들 수 있는가?", FIG_T3, 312),
      answer: "8개",
      solution: "원 한 개는 네 칸이 만나는 점에 둥근 선 4개가 모여야 만들어집니다.<br>안쪽에서 네 칸이 만나는 점은 가로 5개씩 3줄입니다.<br>한 칸에서는 마주 보는 두 점만 원의 중심이 될 수 있으므로, 옆이나 위아래로 이웃한 점은 함께 고를 수 없습니다.<br>점을 하나씩 건너뛰며 고르면 3 + 2 + 3 = 8(개)입니다."
    },
    "4-1-u4-t3-2": {
      prompt: p("다음은 왼쪽 모양을 일정한 규칙으로 움직여서 무늬를 만든 것이다. 274번째까지 모양을 만들었을 때, ㉠ 모양을 몇 개까지 만들 수 있는가?") + strip32,
      answer: "69개",
      solution: "왼쪽 모양을 시계 반대 방향으로 90°씩 돌려 가며 이어 붙였습니다. 4개마다 같은 모양이 되풀이됩니다.<br>㉠은 여섯째 모양이므로 둘째 모양과 같고, 2번째, 6번째, 10번째, … 에 나옵니다.<br>274 ÷ 4 = 68 … 2이므로 4개씩 68묶음에 1개씩 있고, 남은 2개 중 둘째 모양이 1개 더 있습니다.<br>68 + 1 = 69(개)입니다."
    },
    "4-1-u4-t3-3": {
      prompt: side("보기와 같은 규칙으로 빈칸에 알맞은 무늬를 그려 넣어라.", bogi32, 290, 140) + fig32(false),
      answer: "답 그림과 같은 무늬",
      solution: "보기의 윗줄은 주어진 모양과 180° 돌린 모양을 번갈아 이어 붙였고, 아랫줄은 윗줄을 아래쪽으로 뒤집은 모양입니다.<br>같은 규칙으로 윗줄에는 주어진 모양과 180° 돌린 모양을 번갈아 그립니다.<br>아랫줄에는 바로 위의 모양을 아래쪽으로 뒤집어 그립니다.<br>(보기의 둥근 선만 보면 아랫줄을 '바로 위의 모양을 시계 방향으로 90° 돌린 것'으로 볼 수도 있습니다. 그렇게 보면 아랫줄이 다르게 그려집니다.)",
      answerVisual: fig32(true)
    },
    "4-1-u4-t3-4": {
      prompt: p("다음은 일정한 규칙으로 어떤 모양을 9번 이어 붙여서 무늬를 만든 것이다. ㉠의 모양이 125개가 될 때까지 무늬를 만들려면 몇 개의 모양을 이어 붙여야 하는지 구하여라.") + FIG_T34,
      answer: "498개",
      solution: "무늬를 너비가 같은 9칸으로 나누면, 한 모양을 180° 돌리기와 좌우 뒤집기를 번갈아 하며 이어 붙인 것입니다.<br>모양의 방향은 4개마다 되풀이됩니다.<br>㉠은 처음 모양과 180° 돌린 모양이 만나 생긴 직사각형입니다. 가운데 줄에 있어도 두 모양의 방향이 다르면 ㉠의 모양으로 세지 않습니다.<br>㉠의 모양은 2번째, 6번째, 10번째, … 모양을 붙일 때 생깁니다.<br>125번째 ㉠의 모양은 4 × 124 + 2 = 498(개)를 이어 붙일 때 생깁니다.",
      answerVisual: VIS_T34
    },
    "4-1-u4-t3-5": {
      prompt: p("한 가지 모양을 이용하여 다음과 같은 규칙으로 무늬를 만들고 있다. 빈 곳에 알맞은 무늬를 그려 넣어라.") + grid35(CELLS35, "u4t35"),
      answer: "답 그림과 같은 무늬",
      solution: "무늬를 가로 3칸, 세로 3칸씩 나누면 모두 같은 모양을 돌린 것입니다.<br>윗줄은 오른쪽으로 갈수록 시계 반대 방향으로 90°씩 돌아갑니다.<br>아랫줄은 오른쪽으로 갈수록 시계 방향으로 90°씩 돌아갑니다.<br>4개마다 같은 모양이 되풀이되므로 빈 곳을 답 그림처럼 채웁니다.",
      answerVisual: grid35(FULL35, "")
    },
    "4-1-u4-t3-6": {
      prompt: p("주어진 모양을 뒤집거나 돌려 가며 이어 붙여서 새로운 무늬를 만들면 원을 몇 개까지 만들 수 있는가?") + FIG_T36,
      answer: "11개",
      solution: "원 한 개는 네 칸이 만나는 점에 원 조각 4개가 모여야 만들어집니다.<br>안쪽에서 네 칸이 만나는 점은 가로 7개씩 3줄입니다.<br>한 칸에서는 마주 보는 두 모서리에만 조각이 있으므로, 옆이나 위아래로 이웃한 점은 함께 고를 수 없습니다.<br>점을 하나씩 건너뛰며 고르면 4 + 3 + 4 = 11(개)입니다."
    },
    "4-1-u4-t3-7": {
      prompt: p(`${inline(30, 30, "주어진 모양", tri37(2, 2, 26, 0))} 모양을 시계 반대 방향으로 90°씩 돌려 가며 이어 붙여서 무늬를 만들려고 한다. 20번째 칸에 알맞은 모양을 그려라.`) + strip37,
      answer: "답 그림과 같은 모양",
      solution: "시계 반대 방향으로 90°씩 4번 돌리면 처음 모양이 되므로 4칸마다 같은 모양이 됩니다.<br>20 ÷ 4 = 5로 나누어떨어지므로 20번째 칸은 4번째 칸과 같습니다.<br>4번째 칸은 처음 모양을 시계 반대 방향으로 270°만큼, 곧 시계 방향으로 90°만큼 돌린 모양입니다.",
      answerVisual: svg("", 56, 56, 72, "20번째 칸의 모양", tri37(4, 4, 48, 1))
    },
    "4-1-u4-t3-8": {
      prompt: p("규칙을 찾아 빈칸에 알맞은 무늬를 채워 넣어라.") + grid38(false, "u4t38"),
      answer: "답 그림과 같은 무늬",
      solution: "윗줄과 아랫줄 모두 다섯째 칸이 첫째 칸과 같습니다. 가로로 4칸마다 같은 무늬가 되풀이됩니다.<br>따라서 여섯째 칸은 둘째 칸, 일곱째 칸은 셋째 칸, 여덟째 칸은 넷째 칸과 같게 채웁니다.",
      answerVisual: grid38(true, "")
    },
    "4-1-u4-t3-9": {
      prompt: p("다음 모양을 계속 오른쪽으로 뒤집기하면서 다음 그림과 같이 이어 붙일 때 ◇ 모양의 사각형 무늬가 28개가 되려면 주어진 모양을 몇 개나 이어 붙여야 하는가?") + fig39,
      answer: "58개",
      solution: "◇ 모양은 둘째 칸과 셋째 칸 사이, 넷째 칸과 다섯째 칸 사이, … 에 위아래로 2개씩 생깁니다.<br>◇ 모양이 28개가 되려면 이런 곳이 28 ÷ 2 = 14(곳) 있어야 합니다.<br>14번째 곳까지 만들려면 한 줄에 14 × 2 + 1 = 29(개)를 이어 붙여야 합니다.<br>위아래 두 줄이므로 주어진 모양을 29 × 2 = 58(개) 이어 붙여야 합니다."
    },
    "4-1-u4-t3-10": {
      prompt: p("어떤 두 모양을 돌려 가며 이어 붙여서 만든 무늬이다. 사용한 두 모양을 그려 보아라.") + fig310,
      answer: "답 그림과 같은 두 모양(돌린 모양도 같음)",
      solution: "무늬를 2칸씩 묶어 보면 한 점을 둘레로 같은 모양을 90°씩 돌려 놓은 것이 보입니다.<br>양쪽 묶음은 한 변에 둥근 모양이 색칠된 정사각형을 돌려 붙인 것입니다.<br>가운데 묶음은 한 꼭짓점에 삼각형, 마주 보는 꼭짓점에 작은 정사각형이 색칠된 모양을 돌려 붙인 것입니다.",
      answerVisual: ans310
    },
    "4-1-u4-t3-11": {
      prompt: p("보기와 같은 정사각형 모양의 투명종이에 그려진 무늬 2개를 겹치지 않게 이어 붙여 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 돌리거나 뒤집었을 때 같은 모양은 1개로 생각한다.)") + fig311,
      answer: "6가지",
      solution: "한 장은 둥근 모양의 중심이 네 꼭짓점 중 어디에 오는지에 따라 4가지로 놓을 수 있습니다.<br>두 장을 이어 붙이면 4 × 4 = 16(가지)입니다.<br>전체를 180° 돌리거나, 좌우나 위아래로 뒤집어 같아지는 것을 한 묶음으로 묶습니다.<br>묶어 보면 4개짜리가 2묶음, 2개짜리가 4묶음이므로 2 + 4 = 6(가지)입니다."
    },
    "4-1-u4-t4": {
      prompt: p("바둑돌이 자석판에 왼쪽 그림과 같이 붙어 있다. 이 자석판을 시계 반대 방향으로 270°만큼 돌리고 오른쪽으로 뒤집었더니 바둑돌이 몇 개 떨어져서 오른쪽 그림의 ○표 한 곳에만 남았다. 남은 바둑돌 중에서 검은색 바둑돌은 몇 개인가?") + FIG_T4,
      answer: "7개",
      solution: "시계 반대 방향으로 270°만큼 돌리는 것은 시계 방향으로 90°만큼 돌리는 것과 같습니다.<br>이어서 오른쪽으로 뒤집으면 위에서 몇째 가로줄이 왼쪽에서 몇째 세로줄이 됩니다.<br>○표 한 곳으로 옮겨 간 검은색 바둑돌은 윗줄부터 1개, 1개, 2개, 2개, 1개입니다.<br>1 + 1 + 2 + 2 + 1 = 7(개)입니다."
    },
    "4-1-u4-t4-2": {
      prompt: side("오른쪽과 같이 세 자리 수가 적힌 카드를 시계 반대 방향으로 180°만큼 돌렸을 때 만들어지는 수와 처음 수의 차는 얼마인지 구하여라.", card42, 176),
      answer: "696",
      solution: "180°만큼 돌리면 숫자의 순서가 거꾸로 되고, 6은 9로 바뀌며 0과 2는 그대로 읽힙니다.<br>206을 돌리면 902가 됩니다.<br>902 − 206 = 696입니다."
    },
    "4-1-u4-t4-3": {
      prompt: side("경수가 물구나무를 서서 시계를 보았더니 현재 시각이 오른쪽 그림과 같았다. 현재 시각으로부터 8분 후의 시각은 몇 시 몇 분일까?", panel("u4t43", [..."2101"], false), 206),
      answer: "10시 20분",
      solution: "물구나무를 서서 본 모양은 실제 시계를 180°만큼 돌린 모양입니다.<br>21:01을 180°만큼 돌리면 실제 시계는 10:12입니다. 현재 시각은 10시 12분입니다.<br>8분 후의 시각은 10시 20분입니다."
    },
    "4-1-u4-t4-4": {
      prompt: side("눈금만 그어져 있는 시계가 몇 시를 가리키고 있다. 이 시계를 시계 방향으로 90°만큼 3번 돌린 뒤 거울에 비쳐서 생긴 모양이 오른쪽 그림과 같았다. 이 시계가 가리키는 시각을 구하여라.", clock44, 176),
      answer: "4시",
      solution: "거울에 비친 모양을 다시 좌우로 뒤집으면 짧은바늘은 1의 자리, 긴바늘은 9의 자리를 가리킵니다.<br>시계 방향으로 90°만큼 3번 돌렸으므로 거꾸로 시계 반대 방향으로 270°만큼 돌립니다. 이것은 시계 방향으로 90°만큼 돌리는 것과 같습니다.<br>짧은바늘은 4, 긴바늘은 12를 가리키므로 4시입니다."
    },
    "4-1-u4-t4-5": {
      prompt: p(`수 카드 ${card618}에서 어떤 수를 빼야 할 것을 잘못하여 수 카드를 시계 방향으로 180°만큼 돌렸을 때 만들어진 수에서 어떤 수를 빼었더니 480이 되었다. 바르게 계산하면 얼마인가?`),
      answer: "279",
      solution: "618을 시계 방향으로 180°만큼 돌리면 819가 됩니다.<br>819 − (어떤 수) = 480이므로 어떤 수는 819 − 480 = 339입니다.<br>바르게 계산하면 618 − 339 = 279입니다."
    },
    "4-1-u4-t4-6": {
      prompt: p("다음 수 카드 중 6장을 골라 이어 붙여 세 번째로 작은 여섯 자리 수를 만들었다. 이 수에 어떤 수를 빼야 할 것을 잘못하여 만든 여섯 자리 수를 시계 반대 방향으로 180°만큼 돌려서 생긴 수에 어떤 수를 더했더니 990000이 되었다. 바르게 계산한 값을 구하여라.") + cards46,
      answer: "97787",
      solution: "작은 여섯 자리 수를 차례로 쓰면 102568, 102569, 102586이므로 세 번째로 작은 수는 102586입니다.<br>102586을 180°만큼 돌리면 985201이 됩니다.<br>985201 + (어떤 수) = 990000이므로 어떤 수는 990000 − 985201 = 4799입니다.<br>바르게 계산하면 102586 − 4799 = 97787입니다."
    },
    "4-1-u4-t4-7": {
      prompt: side("호준이가 철봉에 거꾸로 매달렸을 때 벽에 걸려 있는 시계를 보았더니 다음과 같았다. 호준이가 철봉에 5분 동안 매달려 있었다면 호준이가 철봉에서 내려온 시각은 몇 시 몇 분인가?", panel("u4t47", [..."0521"], true), 206),
      answer: "12시 55분",
      solution: "거꾸로 매달려서 본 모양은 실제 시계를 180°만큼 돌린 모양입니다.<br>05:21을 180°만큼 돌리면 실제 시계는 12:50입니다. 매달린 시각은 12시 50분입니다.<br>5분 동안 매달려 있었으므로 내려온 시각은 12시 55분입니다."
    },
    "4-1-u4-t4-8": {
      prompt: p(`투명한 정사각형 모양의 카드에 같은 그림을 그린 후 각각을 움직여 다음과 같은 큰 정사각형 안에 놓았다. 각각의 카드를 시계 반대 방향으로 180°만큼 돌리고 오른쪽으로 뒤집어서 다시 시계 방향으로 270°만큼 돌렸을 때 ${face48} 모양이 되는 모양은 모두 몇 개인가?`) + fig48,
      answer: "4개",
      solution: "움직인 순서를 거꾸로 하여 처음 모양을 찾습니다.<br>주어진 얼굴을 시계 반대 방향으로 270°만큼 돌리고, 왼쪽으로 뒤집은 다음, 시계 방향으로 180°만큼 돌립니다.<br>그러면 왼쪽에 입, 오른쪽 위에 감은 눈, 오른쪽 아래에 뜬 눈이 있는 모양이 됩니다.<br>큰 정사각형에서 이 모양을 세면 4개입니다."
    },
    "4-1-u4-t4-9": {
      prompt: side("오른쪽 그림과 같은 디지털 수판이 있을 때, 9000부터 9999까지 네 자리 수 중 180° 돌렸을 때 원래의 수와 똑같은 수가 되는 네 자리 수는 모두 몇 개인가?", board49, 190),
      answer: "7개",
      solution: "180°만큼 돌려도 숫자가 되는 것은 0, 1, 2, 5, 6, 8, 9이고, 6과 9는 서로 바뀝니다.<br>천의 자리가 9이므로 돌려서 같으려면 일의 자리는 6입니다.<br>십의 자리를 정하면 백의 자리는 그것을 돌린 숫자로 정해집니다.<br>9006, 9116, 9226, 9556, 9696, 9886, 9966으로 모두 7개입니다."
    },
    "4-1-u4-t4-10": {
      prompt: p("바둑돌이 자석판에 왼쪽 그림과 같이 붙어 있다. 이 자석판을 시계 방향으로 270°만큼 돌리고 오른쪽으로 뒤집었더니 바둑돌이 몇 개 떨어져서 오른쪽 그림의 색칠한 곳에만 남았다. 남은 바둑돌 중에서 흰색 바둑돌과 검은 색 바둑돌의 차는 몇 개인가?") + FIG_T410,
      answer: "3개",
      solution: "시계 방향으로 270°만큼 돌리고 오른쪽으로 뒤집으면, 처음 맨 윗줄은 오른쪽 끝 세로줄이 되고 윗줄의 왼쪽 돌은 아래로 갑니다.<br>색칠한 곳에 남는 흰색 바둑돌은 7개, 검은색 바둑돌은 4개입니다.<br>7 − 4 = 3(개)입니다."
    },
    "4-1-u4-t4-11": {
      prompt: side("벽에 눈금만 있고 숫자가 적혀 있지 않은 시계가 걸려 있다. 이 시계의 왼쪽에서 거울을 비추었을 때, 거울에 비친 모양이 다음과 같았다. 현재 시각으로부터 1시간 40분 후의 시각은 몇 시 몇 분인지 구하여라.", FIG_T411, 170),
      answer: "7시 20분",
      solution: "거울에 비친 모양은 왼쪽과 오른쪽이 바뀌어 있으므로 다시 좌우로 뒤집어 읽습니다.<br>긴바늘은 40분을 가리키고, 짧은바늘은 5와 6 사이에 있습니다. 현재 시각은 5시 40분입니다.<br>5시 40분에서 1시간 40분 후는 7시 20분입니다."
    }
  });
})(window);
