// 4-1 실력 4단원(평면도형의 이동) 확인학습 41~80번: 원문·답지 대조와 독립 계산이 끝난 문항만 등록한다.
(() => {
  "use strict";
  const semester = window.HSE_CURRICULUM?.semesters.find(x => x.id === "4-1"), engine = window.HSE_GENERATORS;
  const unit = semester?.units.find(x => x.book === "silryeok" && x.number === 4);
  if (!unit || !engine) return;

  /* ---------- 공용 도구 ---------- */
  const INK = "#222", GRAY = "#d0d0d0", MID = "#8a8a8a";
  const svg = (w, h, label, body, max = w) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="display:block;width:min(100%,${max}px);height:auto;margin:8px auto;font-family:inherit">${body}</svg>`;
  const txt = (x, y, s, size = 12, weight = 400, anchor = "middle", extra = "") => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${INK}" stroke="none" text-anchor="${anchor}" dominant-baseline="central" ${extra}>${s}</text>`;
  /* 일곱 획 숫자: 1은 가운데 막대 */
  const SEG = { 0: "abcdef", 2: "abged", 4: "fgbc", 5: "afgcd", 6: "afgedc", 8: "abcdefg", 9: "abcdfg" };
  const digitPath = (d, x, y, w, h) => {
    if (d === 1) return `M${x + w / 2} ${y}V${y + h}`;
    const m = y + h / 2, L = { a: [x, y, x + w, y], b: [x + w, y, x + w, m], c: [x + w, m, x + w, y + h], d: [x, y + h, x + w, y + h], e: [x, m, x, y + h], f: [x, y, x, m], g: [x, m, x + w, m] };
    return [...SEG[d]].map(k => `M${L[k][0]} ${L[k][1]}L${L[k][2]} ${L[k][3]}`).join("");
  };
  const digitsAt = (ds, x, y, w, h, pitch, sw) => `<path d="${ds.map((d, i) => digitPath(d, x + i * pitch, y, w, h)).join("")}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="square"/>`;
  const card = (d, x, y, { cw = 32, ch = 46, dash = false, fill = "#fff", sw = 2.6 } = {}) => `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="4" fill="${fill}" stroke="#444" stroke-width="1.2"${dash ? ' stroke-dasharray="3 2"' : ""}/>${digitsAt([d], x + (cw - 14) / 2, y + (ch - 26) / 2, 14, 26, 0, sw)}`;
  const cardRow = (ds, x, y, opt = {}) => ds.map((d, i) => card(d, x + i * 42, y, { ...opt, dash: opt.dashIf ? opt.dashIf(d) : false })).join("");
  const num = ds => Number(ds.join("")), digs = n => String(n).split("").map(Number);
  const HM = { 0: 0, 1: 1, 2: 5, 5: 2, 8: 8 };           /* 좌우·상하로 뒤집어도 숫자가 되는 경우 */
  const RT = { 0: 0, 1: 1, 2: 2, 5: 5, 6: 9, 8: 8, 9: 6 }; /* 180° 돌려도 숫자가 되는 경우 */
  const lr = ds => [...ds].reverse().map(d => HM[d]);
  const ud = ds => ds.map(d => HM[d]);
  const rot = ds => [...ds].reverse().map(d => RT[d]);
  const joinNum = ds => ds.join("");
  const jong = n => [0, 1, 3, 6, 7, 8].includes(Math.abs(Number(n)) % 10), eul = n => jong(n) ? "을" : "를", ga = n => jong(n) ? "이" : "가", wa = n => jong(n) ? "과" : "와";

  /* ---------- 거울 시계 ---------- */
  const clock = (h, m, mirror) => {
    const cx = 90, cy = 90, r = 80;
    const a = deg => [Math.sin(deg * Math.PI / 180), -Math.cos(deg * Math.PI / 180)];
    let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#333" stroke-width="5"/>`;
    for (let i = 0; i < 60; i++) { const [sx, sy] = a(i * 6), len = i % 5 === 0 ? 7 : 3.5; b += `<path d="M${cx + sx * (r - 3)} ${cy + sy * (r - 3)}L${cx + sx * (r - 3 - len)} ${cy + sy * (r - 3 - len)}" stroke="#333" stroke-width="${i % 5 === 0 ? 1.6 : 0.8}"/>`; }
    for (let n = 1; n <= 12; n++) { const [sx, sy] = a(n * 30); b += txt(cx + sx * 59, cy + sy * 59, n, 14, 400); }
    const hd = ((h % 12) * 30 + m / 2), md = m * 6, [hx, hy] = a(hd), [mx, my] = a(md);
    b += `<path d="M${cx} ${cy}L${cx + mx * 50} ${cy + my * 50}" stroke="#222" stroke-width="2.4" stroke-linecap="round"/>`;
    const hx1 = cx + hx * 30, hy1 = cy + hy * 30, nx = -hy, ny = hx;
    b += `<path d="M${cx} ${cy}L${hx1} ${hy1}" stroke="#222" stroke-width="4" stroke-linecap="round"/><path d="M${hx1 + hx * 10} ${hy1 + hy * 10}L${hx1 + nx * 5} ${hy1 + ny * 5}L${hx1 - nx * 5} ${hy1 - ny * 5}Z" fill="#222" stroke="#222" stroke-width="1" stroke-linejoin="round"/>`;
    b += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="#fff" stroke="#222" stroke-width="1.6"/>`;
    return mirror ? `<g transform="translate(${2 * cx} 0) scale(-1 1)">${b}</g>` : b;
  };

  /* ---------- 칸 속 글자·무늬(2×2) ---------- */
  const GL = { Z: [[.15, .15], [.85, .15], [.85, .5], [.15, .5], [.15, .85], [.85, .85]], U: [[.15, .15], [.85, .15], [.85, .85], [.15, .85]], L: [[.15, .15], [.15, .85], [.85, .85]], R: [[.15, .15], [.85, .15], [.85, .85]] };
  const glyph = (g, x, y, s) => { const pts = GL[g.k].map(([u, v]) => [g.h ? 1 - u : u, g.v ? 1 - v : v]); return `<path d="M${pts.map(p => `${x + p[0] * s} ${y + p[1] * s}`).join("L")}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="miter"/>`; };
  const gl = (k, h = 0, v = 0) => ({ k, h, v });
  const flipH = g => ({ ...g, h: g.h ? 0 : 1 }), flipV = g => ({ ...g, v: g.v ? 0 : 1 });
  const udGrid = c => [flipV(c[2]), flipV(c[3]), flipV(c[0]), flipV(c[1])];
  const grid2 = (c, x, y, s, kind) => {
    let b = `<rect x="${x}" y="${y}" width="${2 * s}" height="${2 * s}" fill="#fff" stroke="#333" stroke-width="1.4"/><path d="M${x + s} ${y}V${y + 2 * s}M${x} ${y + s}H${x + 2 * s}" stroke="#333" stroke-width="1"/>`;
    if (!c) return b;
    c.forEach((g, i) => { const cx = x + (i % 2) * s, cy = y + Math.floor(i / 2) * s; b += kind === "glyph" ? glyph(g, cx, cy, s) : cellText(g, cx, cy, s); });
    return b;
  };
  const cellText = (g, x, y, s) => `<g transform="translate(${x + s / 2} ${y + s / 2}) scale(${g.h ? -1 : 1} ${g.v ? -1 : 1})">${txt(0, 1, g.t, s * 0.62, 400)}</g>`;
  const arrowR = (x, y) => `<path d="M${x} ${y}H${x + 12}M${x + 7} ${y - 4}L${x + 12} ${y}L${x + 7} ${y + 4}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;

  /* ---------- 문항 ---------- */
  const data = [];

  /* 41 */
  const HALF = { UR: [[0, 0], [1, 0], [1, 1]], LL: [[0, 0], [0, 1], [1, 1]], UL: [[0, 0], [1, 0], [0, 1]], LR: [[1, 0], [1, 1], [0, 1]] };
  const ROT = { UR: "LR", LR: "LL", LL: "UL", UL: "UR" };
  const rotTile = t => { const o = [[null, null], [null, null]]; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) o[j][1 - i] = t[i][j] ? ROT[t[i][j]] : null; return o; };
  const patternCells = T => { const out = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { let t = T; for (let k = 0; k < (r + c) % 4; k++) t = rotTile(t); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) out.push({ row: r * 2 + i, col: c * 2 + j, h: t[i][j], tile: [r, c] }); } return out; };
  const cellSvg = (h, x, y, z, fill) => `<rect x="${x}" y="${y}" width="${z}" height="${z}" fill="#fff" stroke="#555" stroke-width="0.9"/>${h ? `<polygon points="${HALF[h].map(p => `${x + p[0] * z},${y + p[1] * z}`).join(" ")}" fill="${fill}" stroke="#222" stroke-width="1"/>` : ""}`;
  data.push({
    n: 41, name: "돌려 가며 이어 붙인 무늬 완성하기", page: 121, keyPage: 68, draw: true,
    variants: [{ T: [[null, "LL"], ["UR", null]] }, { T: [["UL", null], ["LR", null]] }, { T: [[null, "LR"], ["UR", null]] }, { T: [["LL", "UR"], [null, null]] }],
    make: ({ T }) => {
      const z = 25, gx = 96, gy = 8, cells = patternCells(T), shown = cells.filter(c => c.tile[0] === 0 && c.tile[1] < 2);
      let tile = ""; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) tile += cellSvg(T[i][j], 6 + j * z, 32 + i * z, z, GRAY);
      let blank = ""; for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) blank += cellSvg(null, gx + c * z, gy + r * z, z, GRAY);
      let given = ""; for (const c of shown) given += cellSvg(c.h, gx + c.col * z, gy + c.row * z, z, GRAY);
      const frame = `<rect x="${gx}" y="${gy}" width="${8 * z}" height="${4 * z}" fill="none" stroke="#222" stroke-width="1.6"/><rect x="6" y="32" width="${2 * z}" height="${2 * z}" fill="none" stroke="#222" stroke-width="1.6"/>`;
      const arrow = `<path d="M62 57H80M74 52L81 57L74 62" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
      let full = ""; for (const c of cells) full += cellSvg(c.h, 6 + c.col * z, 6 + c.row * z, z, shown.some(q => q.row === c.row && q.col === c.col && q.h === c.h) ? GRAY : MID);
      return {
        prompt: `오른쪽 무늬는 왼쪽 모양을 돌려 가며 이어 붙여서 만든 것이다. 빈 곳을 완성하여라.<br>${svg(310, 116, "2×2칸 모양과, 이 모양을 돌려 가며 이어 붙이는 가로 8칸 세로 4칸의 무늬. 앞의 두 모양만 그려져 있다", tile + blank + given + frame + arrow, 330)}`,
        answer: "그림 예시 참고",
        answerVisual: svg(220, 112, "빈 곳을 완성한 무늬", full + `<rect x="6" y="6" width="${8 * z}" height="${4 * z}" fill="none" stroke="#222" stroke-width="1.6"/>`, 260),
        solution: `오른쪽 무늬는 왼쪽 모양을 시계 방향으로 90°씩 돌려 가며 이어 붙인 것입니다. 첫째 모양에서 오른쪽으로 한 칸 옮길 때마다, 또 아래쪽으로 한 칸 옮길 때마다 모양을 시계 방향으로 90°만큼 더 돌립니다. 같은 규칙으로 나머지 모양을 차례로 돌려 가며 그리면 무늬가 완성됩니다.`
      };
    }
  });

  /* 48·50 조각 무늬 */
  const MOVE = { id: ([x, y]) => [x, y], lr: ([x, y]) => [1 - x, y], ud: ([x, y]) => [x, 1 - y], r90: ([x, y]) => [1 - y, x], r180: ([x, y]) => [1 - x, 1 - y], r270: ([x, y]) => [y, 1 - x] };
  const polyAt = (polys, move, x, y, z, fill) => polys.map(poly => `<polygon points="${poly.map(p => MOVE[move](p)).map(p => `${(x + p[0] * z).toFixed(1)},${(y + p[1] * z).toFixed(1)}`).join(" ")}" fill="${fill}" stroke="#222" stroke-width="1.2" stroke-linejoin="round"/>`).join("");
  const tileGrid = (layout, polys, ox, oy, z, fill, draw) => { let b = ""; for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) b += `<rect x="${ox + c * z}" y="${oy + r * z}" width="${z}" height="${z}" fill="#fff" stroke="#555" stroke-width="0.9"/>`; if (draw) for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) b += polyAt(polys, layout[r][c], ox + c * z, oy + r * z, z, fill); return b + `<rect x="${ox}" y="${oy}" width="${4 * z}" height="${2 * z}" fill="none" stroke="#222" stroke-width="1.6"/>`; };
  const tileBox = (polys, x, y, z) => `<rect x="${x}" y="${y}" width="${z}" height="${z}" fill="#fff" stroke="#222" stroke-width="1.6"/>` + polyAt(polys, "id", x, y, z, "#b8b8b8");
  const LAY50 = [["id", "lr", "id", "lr"], ["ud", "r180", "ud", "r180"]], LAY48 = [["id", "r90", "id", "r90"], ["r270", "r180", "r270", "r180"]];
  const polyFig = (polys, layout, label) => svg(270, 100, label, tileBox(polys, 8, 30, 44) + `<path d="M62 52H80M74 47L81 52L74 57" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>` + tileGrid(layout, polys, 96, 8, 40, "#c8c8c8", false), 300);
  const polyAns = (polys, layout, label) => svg(180, 96, label, tileGrid(layout, polys, 8, 8, 40, "#c8c8c8", true), 220);
  data.push({
    n: 50, name: "모양을 뒤집어 가며 이어 붙인 무늬", page: 122, keyPage: 69, draw: true,
    variants: [
      { P: [[[0.34, 0], [1, 0], [1, 1], [0.34, 1], [0.34, 0.64], [0.65, 0.64], [0.65, 0.3]]] },
      { P: [[[0.38, 0], [1, 0], [1, 1], [0.38, 1], [0.38, 0.7], [0.7, 0.7], [0.7, 0.35]]] },
      { P: [[[0.25, 0], [1, 0], [1, 1], [0.45, 1], [0.45, 0.6], [0.25, 0.6]]] },
      { P: [[[0, 0.3], [0.6, 0.3], [0.6, 0], [1, 0], [1, 1], [0, 1]]] }
    ],
    make: ({ P }) => ({
      prompt: `모양을 뒤집어 가며 이어 붙여서 무늬를 만들어 보아라.<br>${polyFig(P, LAY50, "왼쪽 정사각형 안의 모양과, 이 모양을 뒤집어 가며 이어 붙일 가로 4칸 세로 2칸의 빈 칸")}`,
      answer: "그림 예시 참고",
      answerVisual: polyAns(P, LAY50, "모양을 뒤집어 가며 이어 붙인 무늬"),
      solution: `첫째 칸에 처음 모양을 그립니다. 둘째 칸에는 첫째 칸의 모양을 오른쪽으로 뒤집은 모양을 그립니다. 셋째 칸과 넷째 칸에도 바로 앞 칸의 모양을 오른쪽으로 한 번씩 뒤집어 그립니다. 아랫줄에는 윗줄의 모양을 각각 아래쪽으로 뒤집어 그리면 무늬가 완성됩니다.`
    })
  });
  data.push({
    n: 48, name: "모양을 돌려 가며 이어 붙인 무늬", page: 121, keyPage: 68, draw: true,
    variants: [
      { P: [[[0.28, 0], [1, 0], [0.28, 0.3]], [[0.28, 0.55], [1, 0.28], [1, 1], [0.28, 1]]] },
      { P: [[[0, 0], [0.6, 0], [0, 0.45]], [[0.35, 1], [1, 0.55], [1, 1]]] },
      { P: [[[0.3, 0], [1, 0], [1, 0.35], [0.3, 0.35]], [[0, 0.55], [0.7, 0.55], [0.7, 1], [0, 1]]] },
      { P: [[[0, 0], [0.5, 0], [0.5, 0.5]], [[1, 0.4], [1, 1], [0.4, 1]]] }
    ],
    make: ({ P }) => ({
      prompt: `모양을 돌려가며 이어 붙여서 무늬를 만들어 보아라.<br>${polyFig(P, LAY48, "왼쪽 정사각형 안의 모양과, 이 모양을 돌려 가며 이어 붙일 가로 4칸 세로 2칸의 빈 칸")}`,
      answer: "그림 예시 참고",
      answerVisual: polyAns(P, LAY48, "모양을 돌려 가며 이어 붙인 무늬"),
      solution: `왼쪽 위 칸에 처음 모양을 그립니다. 오른쪽 칸에는 처음 모양을 시계 방향으로 90°만큼 돌린 모양을 그립니다. 오른쪽 아래 칸에는 180°만큼, 왼쪽 아래 칸에는 270°만큼 돌린 모양을 그립니다. 이렇게 완성한 네 칸 무늬를 오른쪽으로 한 번 더 이어 붙이면 무늬가 완성됩니다.`
    })
  });

  /* 51·52 무늬 그림 */
  const sq = (x, y, z) => `<rect x="${x}" y="${y}" width="${z}" height="${z}" fill="#fff" stroke="#333" stroke-width="1.3"/>`;
  const ICON = {
    circle: (x, y, z) => { const c = z / 2, r = z * 0.25, d = c * Math.SQRT2, a = Math.asin(r / d), len = Math.sqrt(d * d - r * r); let l = ""; [[0, 0, 315], [z, 0, 225], [z, z, 135], [0, z, 45]].forEach(([px, py, ang]) => [-a, a].forEach(da => { const t = (ang * Math.PI / 180) + da; l += `<line x1="${x + px}" y1="${y + py}" x2="${x + px + len * Math.cos(t)}" y2="${y + py - len * Math.sin(t)}" stroke="#333" stroke-width="1"/>`; })); return sq(x, y, z) + l + `<circle cx="${x + c}" cy="${y + c}" r="${r}" fill="${GRAY}" stroke="#222" stroke-width="1.2"/>`; },
    star: (x, y, z) => { const c = z / 2, d = z * 0.13, pts = [[0, 0], [c, c - d], [z, 0], [c + d, c], [z, z], [c, c + d], [0, z], [c - d, c]].map(p => `${x + p[0]},${y + p[1]}`).join(" "); return sq(x, y, z) + `<line x1="${x}" y1="${y}" x2="${x + z}" y2="${y + z}" stroke="#333" stroke-width="1"/><line x1="${x + z}" y1="${y}" x2="${x}" y2="${y + z}" stroke="#333" stroke-width="1"/><polygon points="${pts}" fill="${GRAY}" stroke="#222" stroke-width="1.2"/>`; },
    cross: (x, y, z) => { const c = z / 2, w = z * 0.17; let q = ""; for (const [qx, qy] of [[0, 0], [c + w / 2, 0], [0, c + w / 2], [c + w / 2, c + w / 2]]) q += `<rect x="${x + qx + 3}" y="${y + qy + 3}" width="${c - w / 2 - 6}" height="${c - w / 2 - 6}" fill="none" stroke="#888" stroke-width="0.9"/>`; return sq(x, y, z) + q + `<rect x="${x + c - w / 2}" y="${y}" width="${w}" height="${z}" fill="#333"/><rect x="${x}" y="${y + c - w / 2}" width="${z}" height="${w}" fill="#333"/>`; },
    astro: (x, y, z) => { const c = z / 2; return sq(x, y, z) + [[0, 0, 1, 1], [z, 0, -1, 1], [z, z, -1, -1], [0, z, 1, -1]].map(([px, py, sx, sy]) => `<path d="M${x + px} ${y + py}L${x + px + sx * c} ${y + py}A${c} ${c} 0 0 ${sx * sy > 0 ? 1 : 0} ${x + px} ${y + py + sy * c}Z" fill="${GRAY}" stroke="#222" stroke-width="1"/>`).join(""); },
    triLeft: (x, y, z) => sq(x, y, z) + `<polygon points="${x},${y} ${x},${y + z} ${x + z / 2},${y + z / 2}" fill="${GRAY}" stroke="none"/><line x1="${x}" y1="${y}" x2="${x + z}" y2="${y + z}" stroke="#333" stroke-width="1"/><line x1="${x + z}" y1="${y}" x2="${x}" y2="${y + z}" stroke="#333" stroke-width="1"/>`,
    triTop: (x, y, z) => sq(x, y, z) + `<polygon points="${x},${y} ${x + z},${y} ${x + z / 2},${y + z / 2}" fill="${GRAY}" stroke="none"/><line x1="${x}" y1="${y}" x2="${x + z}" y2="${y + z}" stroke="#333" stroke-width="1"/><line x1="${x + z}" y1="${y}" x2="${x}" y2="${y + z}" stroke="#333" stroke-width="1"/>`,
    half: (x, y, z) => `<rect x="${x}" y="${y}" width="${z}" height="${z / 2}" fill="${GRAY}" stroke="none"/>` + sq(x, y, z).replace('fill="#fff"', 'fill="none"') + `<line x1="${x}" y1="${y + z / 2}" x2="${x + z}" y2="${y + z / 2}" stroke="#333" stroke-width="1"/>`,
    diamondSq: (x, y, z) => sq(x, y, z) + `<polygon points="${x + z / 2},${y} ${x + z},${y + z / 2} ${x + z / 2},${y + z} ${x},${y + z / 2}" fill="${GRAY}" stroke="#222" stroke-width="1"/><rect x="${x + z * 0.28}" y="${y + z * 0.26}" width="${z * 0.47}" height="${z * 0.48}" fill="#fff" stroke="#222" stroke-width="1.2"/>`,
    diamondRect: (x, y, z) => sq(x, y, z) + `<polygon points="${x + z / 2},${y} ${x + z},${y + z / 2} ${x + z / 2},${y + z} ${x},${y + z / 2}" fill="${GRAY}" stroke="#222" stroke-width="1"/><rect x="${x + z * 0.26}" y="${y + z * 0.27}" width="${z * 0.49}" height="${z * 0.25}" fill="#fff" stroke="#222" stroke-width="1.2"/>`,
    blob: (x, y, z) => sq(x, y, z) + `<polygon points="${[[0.49, 0], [1, 0], [1, 1], [0.52, 1], [0.76, 0.8]].map(p => `${x + p[0] * z},${y + p[1] * z}`).join(" ")}" fill="${GRAY}" stroke="#222" stroke-width="1"/>`,
    corners: (x, y, z) => sq(x, y, z) + `<polygon points="${x},${y} ${x + z * 0.52},${y} ${x},${y + z * 0.48}" fill="${GRAY}" stroke="#222" stroke-width="1"/><polygon points="${x + z},${y + z * 0.49} ${x + z},${y + z} ${x + z * 0.49},${y + z}" fill="${GRAY}" stroke="#222" stroke-width="1"/>`,
    twoTri: (x, y, z) => sq(x, y, z) + `<polygon points="${[[0.03, 0], [0.97, 0], [0.5, 0.25]].map(p => `${x + p[0] * z},${y + p[1] * z}`).join(" ")}" fill="${GRAY}" stroke="#222" stroke-width="1"/><polygon points="${[[0.99, 0.02], [0.99, 1], [0.75, 0.5]].map(p => `${x + p[0] * z},${y + p[1] * z}`).join(" ")}" fill="${GRAY}" stroke="#222" stroke-width="1"/>`
  };
  const optionsSvg = (kinds, z = 62) => {
    const circ = "①②③④⑤"; let b = "";
    const pos = [[28, 10], [138, 10], [248, 10], [28, 92], [138, 92]];
    kinds.forEach((k, i) => { const [px, py] = pos[i]; b += txt(px - 15, py + z / 2, circ[i], 15, 400) + ICON[k](px, py, z); });
    return svg(330, 164, "다섯 가지 무늬 ①부터 ⑤", b, 340);
  };
  data.push({
    n: 52, name: "뒤집거나 돌리면 달라지는 무늬 찾기", page: 122, keyPage: 69,
    variants: [{ k: ["circle", "star", "triLeft", "cross", "astro"], a: 2 }, { k: ["astro", "triTop", "circle", "diamondSq", "cross"], a: 1 }, { k: ["cross", "diamondSq", "star", "circle", "half"], a: 4 }, { k: ["corners", "astro", "diamondSq", "star", "circle"], a: 0 }],
    make: ({ k, a }) => ({
      prompt: `다음 중 뒤집거나 돌리기한 무늬가 다르게 될 수 있는 것은 어느 것인가?<br>${optionsSvg(k)}`,
      answer: "①②③④⑤"[a],
      solution: `뒤집거나 돌려도 무늬가 처음과 같은 것은 위·아래·왼쪽·오른쪽이 모두 똑같은 모양입니다. ${k.map((x, i) => i === a ? null : "①②③④⑤"[i]).filter(Boolean).join(", ")}는 어느 방향으로 뒤집거나 돌려도 처음과 같은 무늬입니다. ${"①②③④⑤"[a]}는 색칠한 부분이 한쪽에만 치우쳐 있어 뒤집거나 돌리면 무늬가 달라집니다. 따라서 답은 ${"①②③④⑤"[a]}입니다.`
    })
  });
  data.push({
    n: 51, name: "뒤집거나 돌려도 처음과 같은 모양 찾기", page: 122, keyPage: 69,
    variants: [{ k: ["blob", "corners", "diamondRect", "diamondSq", "twoTri"], a: 3 }, { k: ["triTop", "astro", "corners", "diamondRect", "blob"], a: 1 }, { k: ["twoTri", "half", "diamondRect", "corners", "cross"], a: 4 }, { k: ["star", "blob", "triLeft", "twoTri", "half"], a: 0 }],
    make: ({ k, a }) => ({
      prompt: `다음 중 뒤집거나 돌리기 한 모양이 처음과 같은 것은 어느 것인가?<br>${optionsSvg(k)}`,
      answer: "①②③④⑤"[a],
      solution: `어느 방향으로 뒤집거나 몇 도를 돌려도 처음과 똑같아야 하므로 위·아래·왼쪽·오른쪽이 모두 같은 모양을 찾습니다. ${"①②③④⑤"[a]}는 가운데를 중심으로 네 방향이 모두 똑같아서 뒤집거나 돌려도 처음과 같습니다. 나머지 모양은 색칠한 부분이 한쪽에 치우쳐 있어 뒤집거나 돌리면 달라집니다. 따라서 답은 ${"①②③④⑤"[a]}입니다.`
    })
  });

  /* 57 */
  const mirrorText = (s, cx, cy, size, weight = 400) => `<g transform="translate(${cx} ${cy}) scale(-1 1)">${txt(0, 0, s, size, weight)}</g>`;
  data.push({
    n: 57, name: "도장에 새길 글자 모양", page: 123, keyPage: 70, draw: true,
    variants: [{ w: "우정" }, { w: "사랑" }, { w: "행복" }, { w: "친구" }],
    make: ({ w }) => ({
      prompt: `민주는 미술 시간에 지우개 도장을 만들었다. 만든 도장을 찍었더니 오른쪽과 같은 글자가 나왔다면 지우개에 글자를 어떻게 새긴 것인지 왼쪽에 그려 보아라.<br>${svg(300, 110, `왼쪽은 도장에 새긴 모양을 그릴 빈 상자, 오른쪽은 찍은 모양 ${w}`, `<rect x="10" y="10" width="120" height="58" fill="#fff" stroke="${INK}" stroke-width="1.4"/><rect x="165" y="10" width="120" height="58" fill="#fff" stroke="${INK}" stroke-width="1.4"/>${txt(225, 40, w, 34, 400)}${txt(70, 92, "도장에 새긴 모양", 12)}${txt(225, 92, "찍은 모양", 12)}`, 300)}`,
      answer: "그림 예시 참고",
      answerVisual: svg(150, 80, `${w}의 좌우를 바꾼 도장 모양`, `<rect x="15" y="8" width="120" height="58" fill="#fff" stroke="${INK}" stroke-width="1.4"/>${mirrorText(w, 75, 38, 34)}`, 200),
      solution: `도장을 찍으면 도장의 글자가 좌우가 바뀐 모양으로 찍힙니다. 찍힌 모양이 ${w}이므로 도장에는 ${w}의 좌우를 바꾼 모양을 새겨야 합니다. 글자의 차례와 각 글자의 모양이 모두 좌우로 바뀌어 새겨져 있는 그림이 답입니다.`
    })
  });

  /* 58 */
  data.push({
    n: 58, name: "도장에 새길 알파벳 모양", page: 123, keyPage: 70, draw: true,
    variants: [{ c: "R" }, { c: "F" }, { c: "P" }, { c: "J" }],
    make: ({ c }) => ({
      prompt: `오른쪽 글자가 찍은 모양이 되게 도장을 새기려고 한다. 도장에 새겨야 할 글자의 모양을 그려 보아라.<br>${svg(300, 130, `왼쪽은 새겨진 모양을 그릴 빈 원, 오른쪽은 찍은 모양 ${c}`, `<circle cx="75" cy="50" r="38" fill="#fff" stroke="${INK}" stroke-width="1.6"/><circle cx="225" cy="50" r="38" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${txt(225, 51, c, 46, 700)}${txt(75, 112, "새겨진 모양", 12)}${txt(225, 112, "찍은 모양", 12)}`, 300)}`,
      answer: "그림 예시 참고",
      answerVisual: svg(110, 90, `${c}의 좌우를 바꾼 도장 모양`, `<circle cx="55" cy="45" r="38" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${mirrorText(c, 55, 46, 46, 700)}`, 150),
      solution: `도장에 새긴 글자는 찍으면 좌우가 바뀌어 나옵니다. 찍힌 글자가 ${c}이므로 도장에는 ${c}의 좌우를 바꾼 모양을 새겨야 합니다. 원 안에 ${c}${c === "R" ? "을" : "를"} 거울에 비친 것처럼 좌우로 바꾸어 그린 그림이 답입니다.`
    })
  });

  /* 60 */
  data.push({
    n: 60, name: "도장에 새길 한글 모양", page: 123, keyPage: 70, draw: true,
    variants: [{ c: "사" }, { c: "가" }, { c: "라" }, { c: "자" }],
    make: ({ c }) => ({
      prompt: `도장을 찍어 글자 '${c}'가 나오도록 도장에 모양을 새기려고 한다. 도장을 어떻게 새겨야 하는지 그려 보아라.<br>${svg(300, 130, `왼쪽은 도장에 새긴 모양을 그릴 빈 원, 오른쪽은 찍은 모양 ${c}`, `<circle cx="75" cy="52" r="42" fill="#fff" stroke="${INK}" stroke-width="1.6"/><circle cx="225" cy="52" r="42" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${txt(225, 54, c, 46, 400)}${txt(75, 116, "도장에 새긴 모양", 12)}${txt(225, 116, "찍은 모양", 12)}`, 300)}`,
      answer: "그림 예시 참고",
      answerVisual: svg(110, 100, `${c}의 좌우를 바꾼 도장 모양`, `<circle cx="55" cy="50" r="42" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${mirrorText(c, 55, 52, 46)}`, 150),
      solution: `도장을 찍으면 새긴 모양의 좌우가 바뀌어 찍힙니다. 찍힌 글자가 '${c}'이므로 도장에는 '${c}'의 좌우를 바꾼 모양을 새겨야 합니다. 원 안에 '${c}'를 좌우로 바꾸어 그린 그림이 답입니다.`
    })
  });

  /* 61 */
  data.push({
    n: 61, name: "세 자리 수 카드를 180° 돌린 수와의 차", page: 123, keyPage: 70,
    variants: [{ n: 809 }, { n: 806 }, { n: 218 }, { n: 519 }],
    make: ({ n }) => {
      const r = num(rot(digs(n)));
      return {
        prompt: `세 자리 수가 적힌 카드를 시계 방향으로 180°만큼 돌렸을 때 만들어지는 수와 처음 수의 차를 구하여라.<br>${svg(240, 90, `세 자리 수 ${n}이 적힌 카드`, `<rect x="60" y="8" width="120" height="68" rx="3" fill="#fff" stroke="#444" stroke-width="1.6"/>${digitsAt(digs(n), 78, 22, 20, 40, 32, 5)}`, 240)}`,
        answer: `${Math.abs(n - r)}`,
        solution: `카드를 180°만큼 돌리면 수의 차례가 거꾸로 되고 각 숫자도 거꾸로 됩니다. ${n}${eul(n)} 돌리면 ${r}${ga(r)} 됩니다. 처음 수와 돌린 수의 차는 ${Math.max(n, r)}−${Math.min(n, r)}=${Math.abs(n - r)}입니다.`
      };
    }
  });

  /* 62 */
  const largest3 = cards => { let best = null; const [a, b, c, d] = cards; for (const i of [0, 1, 2, 3]) for (const j of [0, 1, 2, 3]) for (const k of [0, 1, 2, 3]) { if (new Set([i, j, k]).size < 3 || cards[i] === 0) continue; const v = [cards[i], cards[j], cards[k]]; if (!best || num(v) > num(best)) best = v; } return best; };
  const smallest3 = (cards, order = 1) => { const s = new Set(); for (const i of [0, 1, 2, 3]) for (const j of [0, 1, 2, 3]) for (const k of [0, 1, 2, 3]) { if (new Set([i, j, k]).size < 3 || cards[i] === 0) continue; s.add(num([cards[i], cards[j], cards[k]])); } return digs([...s].sort((x, y) => x - y)[order - 1]); };
  data.push({
    n: 62, name: "가장 큰 세 자리 수와 좌우로 뒤집은 수의 차", page: 123, keyPage: 70,
    variants: [{ c: [0, 2, 1, 8] }, { c: [0, 5, 1, 8] }, { c: [2, 0, 5, 1] }, { c: [0, 8, 2, 5] }],
    make: ({ c }) => {
      const big = largest3(c), f = lr(big);
      return {
        prompt: `4장의 수 카드 중에서 3장을 골라 한 번씩만 사용하여 가장 큰 세 자리 수를 만들었다. 만든 수와 만든 수를 왼쪽으로 뒤집은 수의 차를 구하여라.<br>${svg(190, 60, `수 카드 ${c.join(", ")}`, cardRow(c, 12, 6, { dashIf: d => d === 2 || d === 5 }), 190)}`,
        answer: `${num(big) - num(f)}`,
        solution: `카드 ${c.join(", ")} 중에서 가장 큰 세 자리 수는 ${joinNum(big)}입니다. 왼쪽으로 뒤집으면 수의 차례가 바뀌고 2와 5는 서로 바뀌어 ${num(f)}${ga(num(f))} 됩니다. 두 수의 차는 ${num(big)}−${num(f)}=${num(big) - num(f)}입니다.`
      };
    }
  });

  /* 63 */
  const symLR = new Set(["ㅁ", "ㅂ", "ㅅ", "ㅇ", "ㅈ", "ㅊ", "ㅍ", "ㅎ"]);
  data.push({
    n: 63, name: "좌우로 뒤집어도 같은 자음의 개수", page: 123, keyPage: 70,
    variants: [{ r1: "ㄱㄴㄷㄹㅁㅂㅅ", r2: "ㅇㅈㅊㅋㅌㅍㅎ" }, { r1: "ㄱㄴㄷㅁㅅ", r2: "ㅇㅊㅌㅎ" }, { r1: "ㄱㄹㅂㅅㅇ", r2: "ㅈㅋㅌㅍㅎ" }, { r1: "ㄱㄴㄷㄹㅁㅂ", r2: "ㅅㅇㅈㅊㅍ" }],
    make: ({ r1, r2 }) => {
      const all = [...r1, ...r2], same = all.filter(c => symLR.has(c)), cols = Math.max(r1.length, r2.length), cw = 30, W = cols * cw + 24;
      const row = (s, y) => [...s].map((c, i) => txt(12 + cw / 2 + i * cw, y, c, 22, 400)).join("");
      return {
        prompt: `한글은 1446년 세종대왕과 집현전 학자들이 만들어 '훈민정음'이란 이름으로 세상에 널리 퍼뜨린 우리나라의 글자이다. 한글은 자음과 모음으로 이루어져 있으며 이 자음과 모음을 이용하여 여러 글자를 쓸 수 있다. 다음 자음 중에서 오른쪽으로 뒤집었을 때 처음 모양과 같은 것은 모두 몇 개인지 구하여라.<br>${svg(W, 74, `자음 ${all.join(" ")}이 두 줄로 적힌 띠`, `<rect x="2" y="2" width="${W - 4}" height="70" rx="5" fill="#fff" stroke="#555" stroke-width="1.4"/>${row(r1, 22)}${row(r2, 52)}`, Math.max(W, 200))}`,
        answer: `${same.length}개`,
        solution: `오른쪽으로 뒤집으면 왼쪽과 오른쪽이 서로 바뀝니다. 왼쪽과 오른쪽 모양이 같은 자음은 ${same.join(", ")}입니다. 따라서 처음 모양과 같은 것은 모두 ${same.length}개입니다.`
      };
    }
  });

  /* 65 */
  data.push({
    n: 65, name: "거울에 비친 시계의 시각 구하기", page: 124, keyPage: 71,
    variants: [{ h: 10, m: 0, ah: 1, am: 50 }, { h: 3, m: 30, ah: 2, am: 20 }, { h: 8, m: 15, ah: 1, am: 40 }, { h: 5, m: 45, ah: 1, am: 50 }],
    make: ({ h, m, ah, am }) => {
      let tm = m + am, th = h + ah + Math.floor(tm / 60); tm %= 60; th = ((th - 1) % 12) + 1;
      const read = m === 0 ? `짧은바늘이 ${h}, 긴바늘이 12를 가리키므로 시계가 나타내는 시각은 ${h}시입니다.` : `짧은바늘이 ${h}${wa(h)} ${h % 12 + 1} 사이, 긴바늘이 ${m / 5}${eul(m / 5)} 가리키므로 시계가 나타내는 시각은 ${h}시 ${m}분입니다.`;
      return {
        prompt: `다음은 거울에 비친 시계의 모습이다. 시계가 나타내는 시각에서 ${ah}시간 ${am}분 후의 시각은 몇 시 몇 분인가?<br>${svg(180, 180, "숫자가 좌우로 뒤집혀 보이는 거울에 비친 시계", clock(h, m, true), 200)}`,
        answer: `${th}시 ${tm}분`,
        solution: `거울에 비친 시계는 숫자가 반대로 놓여 있지만 바늘은 가리키는 숫자를 그대로 읽으면 됩니다. ${read} ${h}시 ${m}분에서 ${ah}시간 ${am}분 후는 ${th}시 ${tm}분입니다.`
      };
    }
  });

  /* 66 */
  data.push({
    n: 66, name: "돌린 글자를 거울에 비춘 방향", page: 124, keyPage: 71,
    variants: [{ c: "랑", turn: 270, mir: "lr" }, { c: "한", turn: 90, mir: "ud" }, { c: "달", turn: 180, mir: "lr" }, { c: "물", turn: 270, mir: "ud" }],
    make: ({ c, turn, mir }) => {
      const sx = mir === "lr" ? -1 : 1, sy = mir === "ud" ? -1 : 1;
      const body = `<rect x="25" y="8" width="64" height="64" rx="8" fill="#fff" stroke="#555" stroke-width="1.4"/>${txt(57, 41, c, 38, 700)}${arrowR(106, 40)}<path d="M122 40H152" stroke="${INK}" stroke-width="1.4" stroke-dasharray="1.5 3"/>${arrowR(156, 40)}<rect x="185" y="8" width="64" height="64" rx="8" fill="#fff" stroke="#555" stroke-width="1.4"/><g transform="translate(217 41) scale(${sx} ${sy}) rotate(${turn})">${txt(0, 0, c, 38, 700)}</g>`;
      const side = mir === "lr" ? "오른쪽(왼쪽)" : "위쪽(아래쪽)", name = mir === "lr" ? "오른쪽 또는 왼쪽" : "위쪽 또는 아래쪽";
      return {
        prompt: `왼쪽 글자를 시계 방향으로 ${turn}°만큼 돌리고 거울에 비추었더니 아래 오른쪽과 같은 모양이 되었다. 돌린 글자의 어느 쪽에 거울을 세워 놓았는지 써 보아라.<br>${svg(274, 82, `글자 ${c}를 돌리고 거울에 비춘 모양`, body, 300)}`,
        answer: name,
        solution: `먼저 글자를 시계 방향으로 ${turn}°만큼 돌립니다. 돌린 글자와 비친 글자를 비교하면 ${mir === "lr" ? "왼쪽과 오른쪽이 서로 바뀐" : "위쪽과 아래쪽이 서로 바뀐"} 모양입니다. 거울을 ${mir === "lr" ? "글자의 왼쪽이나 오른쪽에 세우면 왼쪽과 오른쪽이" : "글자의 위쪽이나 아래쪽에 세우면 위쪽과 아래쪽이"} 서로 바뀌어 비칩니다. 따라서 거울은 ${side.replace("(", "이나 ").replace(")", "")}에 세워 놓았습니다.`
      };
    }
  });

  /* 67 */
  const seq67 = P0 => {
    const M1 = udGrid(P0), M2 = [flipH(M1[3]), M1[2], M1[0], M1[1]], P6 = udGrid(M2);
    return { M1, M2, P6 };
  };
  data.push({
    n: 67, name: "거울에 비친 모양의 규칙으로 처음 모양 찾기", page: 124, keyPage: 71, draw: true,
    variants: [
      { P0: [gl("Z"), gl("U"), gl("L"), gl("R")] },
      { P0: [gl("R"), gl("Z"), gl("U"), gl("L")] },
      { P0: [gl("L"), gl("U"), gl("Z"), gl("R")] },
      { P0: [gl("U"), gl("L"), gl("R"), gl("Z")] }
    ],
    make: ({ P0 }) => {
      const { M1, M2, P6 } = seq67(P0), names = ["첫째", "둘째", "셋째", "넷째", "다섯째", "여섯째"], s = 22;
      const shown = [M1, M2, M1, M2, M1, null];
      let b = grid2(P0, 262, 4, s, "glyph");
      b += txt(70, 58, "〈거울에 비친 모양〉", 10.5, 400);
      shown.forEach((c, i) => { const x = 6 + i * 54; b += txt(x + s, 74, names[i], 9.5, 400) + grid2(c, x, 82, s, "glyph"); });
      b += txt(212, 154, "거울에 비추기 전 모양:", 10.5, 400) + grid2(null, 270, 132, s, "glyph");
      return {
        prompt: `오른쪽 모양을 어떤 규칙으로 움직여서 늘어놓은 후 아래쪽에 거울을 세워 비추었을 때 거울 속에 비친 모양이다. 여섯째 모양의 거울에 비추기 전 모양을 그려 보아라.<br>${svg(330, 182, "오른쪽 모양, 거울에 비친 첫째부터 다섯째까지의 모양과 빈 여섯째 모양, 거울에 비추기 전 모양을 그릴 빈 칸", b, 340)}`,
        answer: "그림 예시 참고",
        answerVisual: svg(130, 70, "여섯째 모양의 거울에 비추기 전 모양", grid2(P6, 40, 10, s, "glyph"), 160),
        solution: `거울에 비친 모양을 보면 첫째, 셋째, 다섯째 모양이 같고 둘째, 넷째 모양이 같습니다. 따라서 여섯째 모양은 둘째, 넷째 모양과 같게 비칩니다. 아래쪽에 거울을 세우면 위쪽과 아래쪽이 서로 바뀌어 비치므로, 둘째 모양의 위아래를 뒤집은 모양이 거울에 비추기 전 모양입니다. 이 모양을 그린 그림이 답입니다.`
      };
    }
  });

  /* 68 */
  const udT = c => [{ ...c[2], v: c[2].v ? 0 : 1 }, { ...c[3], v: c[3].v ? 0 : 1 }, { ...c[0], v: c[0].v ? 0 : 1 }, { ...c[1], v: c[1].v ? 0 : 1 }];
  const shiftCcw = c => [c[1], c[3], c[0], c[2]];
  const tc = t => ({ t, h: 0, v: 0 });
  data.push({
    n: 68, name: "거울에 비친 모양의 규칙으로 가의 처음 모양 찾기", page: 124, keyPage: 71, draw: true,
    variants: [
      { P0: ["⇨", "上", "⇦", "下"] }, { P0: ["R", "F", "J", "G"] }, { P0: ["P", "L", "⇧", "⇩"] }, { P0: ["左", "右", "⇦", "⇨"] }
    ],
    make: ({ P0 }) => {
      const s = 22, P = P0.map(tc), M1 = udT(P), M2 = shiftCcw(M1), M3 = shiftCcw(M2), M4 = shiftCcw(M3), P4 = udT(M4);
      const shown = [M1, M2, M3, null, M1];
      let b = grid2(P, 262, 4, s, "text");
      shown.forEach((c, i) => { const x = 8 + i * 62; b += grid2(c, x, 66, s, "text") + (i < 4 ? arrowR(x + 2 * s + 4, 88) : "") + (i === 3 ? txt(x + s, 124, "가", 11, 400) : ""); });
      return {
        prompt: `오른쪽 모양을 일정한 규칙으로 움직여 늘어놓은 후 위쪽에 거울을 세워 비추었을 때 거울 속에 비친 모양을 나타낸 것이다. 거울에 비추기 전 가의 모양을 빈 곳에 그려 보아라.<br>${svg(330, 136, "오른쪽 모양과 거울에 비친 모양 다섯 개, 넷째 칸은 가", b, 340)}`,
        answer: "그림 예시 참고",
        answerVisual: svg(130, 70, "거울에 비추기 전 가의 모양", grid2(P4, 40, 10, s, "text"), 160),
        solution: `거울에 비친 모양에서 각 칸의 글자는 한 칸씩 같은 방향으로 옮겨 가고 있습니다. 이 규칙대로 셋째 모양을 한 칸씩 옮기면 가의 거울 속 모양을 알 수 있습니다. 위쪽에 거울을 세웠으므로 가의 거울 속 모양의 위아래를 뒤집은 모양이 거울에 비추기 전 모양입니다. 이 모양을 빈 곳에 그린 그림이 답입니다.`
      };
    }
  });

  /* 69 */
  data.push({
    n: 69, name: "가장 큰 세 자리 수를 180° 돌린 수", page: 124, keyPage: 71,
    variants: [{ c: [2, 6, 1, 8] }, { c: [9, 5, 0, 2] }, { c: [6, 1, 8, 5] }, { c: [2, 9, 1, 6] }],
    make: ({ c }) => {
      const big = largest3(c), r = rot(big);
      return {
        prompt: `4장의 수 카드 중에서 3장을 골라 한 번씩만 사용하여 가장 큰 세 자리 수를 만들었다. 만든 세 자리 수를 시계 방향으로 180°만큼 돌렸을 때 생기는 수를 구하여라.<br>${svg(190, 60, `수 카드 ${c.join(", ")}`, cardRow(c, 12, 6), 190)}`,
        answer: `${num(r)}`,
        solution: `카드 ${c.join(", ")} 중에서 가장 큰 세 자리 수는 ${joinNum(big)}입니다. 180°만큼 돌리면 수의 차례가 거꾸로 되고 각 숫자도 거꾸로 됩니다. ${joinNum(big)}${eul(num(big))} 돌리면 ${joinNum(r)}${ga(num(r))} 됩니다. 따라서 구하는 수는 ${num(r)}입니다.`
      };
    }
  });

  /* 70 */
  data.push({
    n: 70, name: "가장 작은 세 자리 수와 뒤집은 수의 차", page: 124, keyPage: 71,
    variants: [{ c: [5, 0, 2, 1], f: "lr" }, { c: [8, 0, 1, 5], f: "lr" }, { c: [1, 2, 5, 8], f: "lr" }, { c: [0, 2, 5, 8], f: "ud" }],
    make: ({ c, f }) => {
      const small = smallest3(c), fl = f === "lr" ? lr(small) : ud(small);
      const way = f === "lr" ? "오른쪽" : "위쪽", how = f === "lr" ? "수의 차례가 바뀌고 2와 5는 서로 바뀌어" : "2와 5는 서로 바뀌고 차례는 그대로이어서";
      return {
        prompt: `4장의 수 카드 중에서 3장을 골라 한 번씩만 사용하여 가장 작은 세 자리 수를 만들었다. 만든 수와 이 수를 ${way}으로 뒤집었을 때 생기는 세 자리 수의 차를 구하여라.<br>${svg(190, 60, `수 카드 ${c.join(", ")}`, cardRow(c, 12, 6), 190)}`,
        answer: `${Math.abs(num(fl) - num(small))}`,
        solution: `0은 맨 앞에 올 수 없으므로 카드 ${c.join(", ")} 중에서 가장 작은 세 자리 수는 ${joinNum(small)}입니다. ${way}으로 뒤집으면 ${how} ${joinNum(fl)}${ga(num(fl))} 됩니다. 두 수의 차는 ${Math.max(num(small), num(fl))}−${Math.min(num(small), num(fl))}=${Math.abs(num(fl) - num(small))}입니다.`
      };
    }
  });

  /* 72 */
  data.push({
    n: 72, name: "뒤집어 만든 수 중 가장 큰 수와 두 번째로 작은 수의 차", page: 124, keyPage: 71,
    variants: [{ a: 128, b: 582 }, { a: 125, b: 508 }, { a: 215, b: 882 }, { a: 288, b: 501 }],
    make: ({ a, b }) => {
      const flips = n => [num(lr(digs(n))), num(ud(digs(n)))], all = [...flips(a), ...flips(b)], sorted = [...all].sort((x, y) => x - y);
      const bar = (n, x) => `<rect x="${x}" y="6" width="104" height="48" fill="#fff" stroke="#555" stroke-width="1.2"/>${digitsAt(digs(n), x + 17, 16, 17, 28, 29, 5.5)}`;
      const wide = n => digs(n).map((d, i) => d === 1 ? `<path d="M${17 + i * 29 + 4} 16V44" stroke="${INK}" stroke-width="5.5"/>` : "").join("");
      return {
        prompt: `2개의 세 자리 수를 투명종이에 쓴 것이다. 여러 방향으로 한 번씩 뒤집었을 때 만들어지는 수 중에서 가장 큰 수와 두 번째로 작은 수의 차를 구하여라.<br>${svg(262, 60, `투명종이에 쓴 두 수 ${a}와 ${b}`, bar(a, 8) + bar(b, 150), 280)}`,
        answer: `${sorted[3] - sorted[1]}`,
        solution: `${a}${eul(a)} 좌우로 뒤집으면 ${flips(a)[0]}, 위아래로 뒤집으면 ${flips(a)[1]}${ga(flips(a)[1])} 됩니다. ${b}${eul(b)} 좌우로 뒤집으면 ${flips(b)[0]}, 위아래로 뒤집으면 ${flips(b)[1]}${ga(flips(b)[1])} 됩니다. 만들어진 수를 작은 것부터 쓰면 ${sorted.join(", ")}입니다. 가장 큰 수는 ${sorted[3]}, 두 번째로 작은 수는 ${sorted[1]}이므로 차는 ${sorted[3]}−${sorted[1]}=${sorted[3] - sorted[1]}입니다.`
      };
    }
  });

  /* 73 */
  data.push({
    n: 73, name: "두 번째로 작은 세 자리 수를 180° 돌린 수", page: 125, keyPage: 72,
    variants: [{ c: [8, 5, 9, 1] }, { c: [2, 6, 1, 8] }, { c: [5, 9, 0, 2] }, { c: [6, 1, 8, 5] }],
    make: ({ c }) => {
      const s1 = smallest3(c, 1), s2 = smallest3(c, 2), r = rot(s2);
      return {
        prompt: `4장의 수 카드 중에서 3장을 골라 한 번씩만 사용하여 두 번째로 작은 세 자리 수를 만들었다. 이 세 자리 수를 시계 방향으로 180°만큼 돌렸을 때 만들어지는 수를 구하여라. (단, 수 카드는 한 장씩 돌리지 않는다.)<br>${svg(190, 60, `수 카드 ${c.join(", ")}`, cardRow(c, 12, 6, { fill: "#e4e4e4" }), 190)}`,
        answer: `${num(r)}`,
        solution: `카드 ${c.join(", ")}로 만들 수 있는 가장 작은 세 자리 수는 ${joinNum(s1)}${ga(num(s1))}고, 두 번째로 작은 수는 ${joinNum(s2)}입니다. ${joinNum(s2)}${eul(num(s2))} 180°만큼 돌리면 수의 차례가 거꾸로 되고 각 숫자도 거꾸로 됩니다. 따라서 만들어지는 수는 ${num(r)}입니다.`
      };
    }
  });

  /* 74 */
  data.push({
    n: 74, name: "위아래로 뒤집어도 같은 성씨 찾기", page: 125, keyPage: 72,
    variants: [{ w: ["김", "이", "박", "우", "허", "마"], ans: ["이", "마"] }, { w: ["미", "강", "야", "전", "한", "어"], ans: ["미", "야", "어"] }, { w: ["아", "임", "정", "여", "박", "소"], ans: ["아", "여"] }, { w: ["미", "이", "야", "문", "장", "황"], ans: ["미", "이", "야"] }],
    make: ({ w, ans }) => ({
      prompt: `경민이가 반 친구들의 성씨를 조사하였더니 다음과 같았다. 오른쪽으로 뒤집고 시계 방향으로 180°만큼 돌렸을 때의 모양이 처음과 같은 성씨를 모두 찾아 써라.<br>${svg(300, 60, `성씨 ${w.join(" ")}가 적힌 띠`, `<rect x="6" y="6" width="288" height="48" fill="#fff" stroke="#333" stroke-width="2"/>${w.map((c, i) => txt(30 + i * 48, 31, c, 26, 700)).join("")}`, 300)}`,
      answer: ans.join(", "),
      solution: `오른쪽으로 뒤집고 시계 방향으로 180°만큼 돌리면 결국 위쪽과 아래쪽이 서로 바뀐 모양이 됩니다. 위쪽과 아래쪽을 바꾸어도 처음과 같은 글자를 찾으면 됩니다. 이런 성씨는 ${ans.join(", ")}입니다.`
    })
  });

  /* 75 */
  const solve75 = terms => { const out = []; for (const a of [1, 2, 5, 6, 8, 9]) for (const b of [1, 2, 5, 6, 8, 9]) { let t1 = 0, t2 = 0; for (const t of terms) { const ds = t.map(x => x === "a" ? a : x === "b" ? b : x); t1 += num(ds); t2 += num(rot(ds)); } if (t1 === t2) out.push({ a, b, sum: t1 }); } return out; };
  data.push({
    n: 75, name: "위치에 따라 달라 보이는 식의 답", page: 125, keyPage: 72,
    variants: [
      { t: [[6, 8], [1, 6], [9, "a"], [8, 8], [6, 9], [1, 1], ["b", 1], [8, 8]] },
      { t: [[6, 1], [1, "a"], [1, 2], [2, 1], [6, 6], [9, 6], [6, 1], ["b", 9]] },
      { t: [[1, 9], [1, 5], [6, 9], [5, "a"], [9, 9], [8, 6], [6, 6], ["b", 1]] },
      { t: [[1, 6], [9, 6], [2, "a"], [6, 2], [9, 1], [6, 8], ["b", 9], [8, 5]] }
    ],
    make: ({ t }) => {
      const sol = solve75(t)[0], pitch = 14, dw = 9, dh = 17;
      let x = 22, body = "", w = 0;
      t.forEach((term, ti) => {
        if (ti > 0) { body += `<path d="M${x + 1} 61H${x + 10}M${x + 5.5} 56.5V65.5" stroke="${INK}" stroke-width="1.5"/>`; x += 15; }
        term.forEach((d, i) => {
          if (d === "a" || d === "b") { const k = d === "a" ? "①" : "②"; body += `<rect x="${x}" y="49" width="19" height="24" fill="#fff" stroke="${INK}" stroke-width="1.1"/>${txt(x + 9.5, 61.5, k, 14, 400)}`; x += 22; }
          else { body += digitsAt([d], x + 1, 52.5, dw, dh, 0, 2); x += pitch; }
        });
      });
      w = x + 10;
      const W = Math.max(w, 340);
      const left = `${txt(W / 2, 10, "㉮", 12, 400)}<path d="M${W / 2} 22V35M${W / 2 - 3} 31L${W / 2} 36L${W / 2 + 3} 31" fill="none" stroke="${INK}" stroke-width="1.2"/>`;
      const low = `<path d="M${W / 2} 106V93M${W / 2 - 3} 97L${W / 2} 92L${W / 2 + 3} 97" fill="none" stroke="${INK}" stroke-width="1.2"/>${txt(W / 2, 116, "㉯", 12, 400)}`;
      const expr = t.map(term => term.map(d => d === "a" ? "①" : d === "b" ? "②" : d).join("")).join("+");
      const a = sol.a, b = sol.b, rotText = t.map(term => joinNum(rot(term.map(d => d === "a" ? a : d === "b" ? b : d)))).join("+");
      return {
        prompt: `탁자 위에 다음과 같이 보는 위치에 따라 식이 달라지는 문제가 있다. 수하는 ㉮의 위치에서, 유미는 ㉯의 위치에서 문제를 보고 계산하였더니 두 사람의 답이 같았다. 수하와 유미가 계산한 문제의 답을 구하여라. (단, ①과 ②는 0이 아닌 숫자이다.)<br>${svg(W, 124, `탁자 위의 식 ${expr}, 위쪽은 ㉮, 아래쪽은 ㉯`, `${left}<rect x="4" y="38" width="${W - 8}" height="46" rx="8" fill="#fff" stroke="#444" stroke-width="1.4"/>${body}${low}`, W)}`,
        answer: `${sol.sum}`,
        solution: `㉯에서 보면 식 전체가 180°만큼 돌아 보이므로 각 수의 차례와 숫자가 모두 거꾸로 됩니다. ①=${a}, ②=${b}일 때 ㉮에서 본 식은 ${t.map(term => joinNum(term.map(d => d === "a" ? a : d === "b" ? b : d))).join("+")}입니다. ㉯에서 본 식은 ${rotText}입니다. 두 식의 계산 결과가 같은 경우는 ①=${a}, ②=${b}뿐이고 그때의 답은 ${sol.sum}입니다.`
      };
    }
  });

  /* 76 */
  const count76 = (cards, n) => { let cnt = 0; const rec = ds => { if (ds.length === n) { if (ds[0] !== 0 && ds.every(d => HM[d] !== undefined) && joinNum(lr(ds)) === joinNum(ds)) cnt++; return; } for (const c of cards) rec([...ds, c]); }; rec([]); return cnt; };
  data.push({
    n: 76, name: "오른쪽으로 뒤집어도 같은 수의 개수", page: 125, keyPage: 72,
    variants: [{ cards: [0, 1, 2, 4, 5, 6, 8, 9], len: 3 }, { cards: [0, 1, 2, 4, 5, 6, 9], len: 3 }, { cards: [1, 2, 4, 5, 6, 8, 9], len: 3 }, { cards: [0, 1, 2, 4, 5, 6, 8, 9], len: 4 }],
    make: ({ cards, len }) => {
      const cnt = count76(cards, len), lenWord = len === 3 ? "세" : "네", ok = cards.filter(d => HM[d] !== undefined), mids = ok.filter(d => HM[d] === d);
      const cw = 36, cardsSvg = cards.map((d, i) => card(d, 8 + i * cw, 6, { cw: 30, ch: 44, sw: 2.4 })).join("");
      const caseText = len === 3
        ? `맨 앞과 맨 뒤 숫자는 서로 뒤집은 모양이어야 합니다. 맨 앞에 올 수 있는 숫자와 맨 뒤 숫자의 짝은 ${ok.filter(d => d !== 0 && ok.includes(HM[d])).map(d => `${d}${wa(d)} ${HM[d]}`).join(", ")}으로 ${ok.filter(d => d !== 0 && ok.includes(HM[d])).length}가지입니다. 가운데에는 뒤집어도 같은 숫자 ${mids.join(", ")} 중 하나가 오므로 ${mids.length}가지입니다. 따라서 ${ok.filter(d => d !== 0 && ok.includes(HM[d])).length}×${mids.length}=${cnt}(개)입니다.`
        : `첫째 자리와 넷째 자리 숫자는 서로 뒤집은 모양이어야 하고, 둘째 자리와 셋째 자리 숫자도 서로 뒤집은 모양이어야 합니다. 첫째 자리에는 0이 올 수 없으므로 첫째와 넷째 자리의 짝은 ${ok.filter(d => d !== 0 && ok.includes(HM[d])).length}가지, 둘째와 셋째 자리의 짝은 ${ok.filter(d => ok.includes(HM[d])).length}가지입니다. 따라서 ${ok.filter(d => d !== 0 && ok.includes(HM[d])).length}×${ok.filter(d => ok.includes(HM[d])).length}=${cnt}(개)입니다.`;
      return {
        prompt: `11과 810018은 오른쪽으로 뒤집어도 같은 수가 된다. 다음 수 카드를 사용하여 이와 같은 수를 만들려고 한다. 만들 수 있는 ${lenWord} 자리 수는 모두 몇 개인지 구하여라. (단, 수 카드는 한 장씩 뒤집지 않고, 여러 번 사용 가능하다.)<br>${svg(8 + cards.length * cw + 4, 58, `수 카드 ${cards.join(", ")}`, cardsSvg, 8 + cards.length * cw + 4)}`,
        answer: `${cnt}개`,
        solution: `오른쪽으로 뒤집으면 수의 차례가 바뀌고 2와 5는 서로 바뀌며 0, 1, 8은 그대로입니다. 4, 6, 9는 뒤집으면 숫자가 되지 않습니다. ${caseText}`
      };
    }
  });

  /* 77 */
  data.push({
    n: 77, name: "뒤집은 수와 돌린 수의 차", page: 125, keyPage: 72,
    variants: [{ g: [1, 2, 8], j: [0, 5, 6] }, { g: [1, 5, 8], j: [0, 2, 6] }, { g: [1, 2, 5], j: [0, 6, 8] }, { g: [0, 1, 5], j: [0, 2, 9] }],
    make: ({ g, j }) => {
      const big = (() => { let best = 0; for (const p of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) { const v = p.map(i => g[i]); if (v[0] !== 0 && num(v) > best) best = num(v); } return best; })();
      const small = (() => { let best = 1e9; for (const p of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) { const v = p.map(i => j[i]); if (v[0] !== 0 && num(v) < best) best = num(v); } return best; })();
      const gf = num(ud(digs(big))), jr = num(rot(digs(small)));
      const cs = (ds, y) => ds.map((d, i) => card(d, 56 + i * 38, y + 11, { cw: 30, ch: 44, sw: 2.4 })).join("");
      const b2 = (name, ds, y, l1, l2) => `<rect x="4" y="${y}" width="332" height="66" rx="10" fill="#fff" stroke="#555" stroke-width="1.2"/>${txt(30, y + 33, name, 12, 700)}${cs(ds, y)}${txt(246, y + 24, l1, 9.5, 400)}${txt(246, y + 42, l2, 9.5, 400)}`;
      return {
        prompt: `기하와 지원이가 수 카드를 한 번씩만 사용하여 세 자리 수를 만들었다. 두 사람이 만든 수의 차를 구하여라.<br>${svg(340, 150, `기하의 카드 ${g.join(", ")}와 지원이의 카드 ${j.join(", ")}`, b2("기하", g, 4, "가장 큰 세 자리 수를 만들어 그 수를", "위쪽으로 뒤집었다.") + b2("지원", j, 78, "가장 작은 세 자리 수를 만들어 그 수를", "시계 방향으로 180°만큼 돌렸다."), 340)}`,
        answer: `${Math.abs(gf - jr)}`,
        solution: `기하가 카드 ${g.join(", ")}로 만든 가장 큰 세 자리 수는 ${big}${ga(big)}고, 위쪽으로 뒤집으면 ${gf}${ga(gf)} 됩니다. 지원이가 카드 ${j.join(", ")}로 만든 가장 작은 세 자리 수는 ${small}${ga(small)}고, 180°만큼 돌리면 ${jr}${ga(jr)} 됩니다. 두 사람이 만든 수의 차는 ${Math.max(gf, jr)}−${Math.min(gf, jr)}=${Math.abs(gf - jr)}입니다.`
      };
    }
  });

  /* 78 */
  const rotCard = (ds, cx, cy, tr = "") => `<g transform="translate(${cx} ${cy}) ${tr}"><rect x="-32" y="-28" width="64" height="56" fill="#fff" stroke="#222" stroke-width="2"/>${digitsAt(ds, -(ds.length * 22 - 6) / 2, -14, 16, 28, 22, 3.4)}</g>`;
  data.push({
    n: 78, name: "보기의 규칙대로 돌린 수 카드 모양", page: 125, keyPage: 72, draw: true,
    variants: [{ b: [2, 6], t: [5, 9] }, { b: [2, 6], t: [8, 1] }, { b: [2, 6], t: [6, 5] }, { b: [2, 6], t: [9, 2] }],
    make: ({ b, t }) => {
      const body = `<rect x="4" y="20" width="236" height="100" rx="8" fill="#fff" stroke="#888" stroke-width="1.2"/>${txt(36, 9, "〈보기〉", 11, 400)}${rotCard(b, 46, 70)}${arrowR(86, 70)}<path d="M102 70H132" stroke="${INK}" stroke-width="1.4" stroke-dasharray="1.5 3"/>${arrowR(134, 70)}${rotCard(b, 192, 70, "scale(-1 1) rotate(90)")}${rotCard(t, 292, 70)}${arrowR(326, 70)}<path d="M342 70H366" stroke="${INK}" stroke-width="1.4" stroke-dasharray="1.5 3"/>${arrowR(368, 70)}<rect x="384" y="38" width="56" height="64" fill="#fff" stroke="#222" stroke-width="2"/>`;
      return {
        prompt: `보기와 같은 규칙으로 수 카드를 움직였을 때 생기는 모양을 빈 곳에 그려 보아라.<br>${svg(450, 128, `보기에서는 수 카드 ${b.join("")}를 규칙대로 움직인 모양이 있고, ${t.join("")} 카드를 같은 규칙으로 움직인 모양을 그릴 빈 상자`, body, 400)}`,
        answer: "그림 예시 참고",
        answerVisual: svg(110, 100, `수 카드 ${t.join("")}를 규칙대로 움직인 모양`, rotCard(t, 55, 50, "scale(-1 1) rotate(90)"), 150),
        solution: `보기에서 카드 ${b.join("")}${jong(num(b)) ? "은" : "는"} 시계 방향으로 90°만큼 돌린 다음 오른쪽으로 뒤집은 모양입니다. 같은 규칙으로 카드 ${t.join("")}${eul(num(t))} 시계 방향으로 90°만큼 돌린 다음 오른쪽으로 뒤집습니다. 카드 전체와 각 숫자가 함께 돌고 뒤집히므로 ${t[0]}${ga(t[0])} 위쪽에, ${t[1]}${ga(t[1])} 아래쪽에 오고 모양도 바뀝니다. 이 모양을 그린 그림이 답입니다.`
      };
    }
  });

  /* 79 */
  const sol79 = (cards, lead, diff) => { const out = []; const rec = (ds, used) => { if (ds.length === 5) { if (ds[0] !== lead) return; if (!ds.every(d => RT[d] !== undefined)) return; if (num(rot(ds)) - num(ds) === diff) out.push(num(ds)); return; } cards.forEach((c, i) => { if (!used.has(i)) rec([...ds, c], new Set([...used, i])); }); }; rec([], new Set()); return out.sort((x, y) => x - y); };
  data.push({
    n: 79, name: "180° 돌렸을 때 커지는 다섯 자리 수", page: 125, keyPage: 72,
    variants: [{ lead: 6, diff: 7920 }, { lead: 6, diff: 5940 }, { lead: 6, diff: 6930 }, { lead: 8, diff: 7032 }],
    make: ({ lead, diff }) => {
      const cards = [0, 1, 2, 4, 5, 6, 8, 9], sols = sol79(cards, lead, diff);
      const cw = 36, cs = cards.map((d, i) => card(d, 6 + i * cw, 6, { cw: 30, ch: 44, sw: 2.4 })).join("");
      return {
        prompt: `다음 수 카드로 만든 각 자리 수가 서로 다른 다섯 자리 수가 있다. 이 수를 180° 회전시키면 처음 수보다 ${diff}${ga(diff)} 더 커진다. 처음 수를 모두 구하여라. (단, 처음 수의 만의 자리 수는 ${lead}이다.)<br>${svg(6 + cards.length * cw + 4, 58, `수 카드 ${cards.join(", ")}`, cs, 6 + cards.length * cw + 4)}`,
        answer: sols.join(", "),
        solution: `4는 180° 돌리면 숫자가 되지 않으므로 사용하지 않습니다. 180° 돌리면 수의 차례가 거꾸로 되고 6과 9는 서로 바뀝니다. 만의 자리가 ${lead}이므로 돌린 수의 일의 자리는 ${RT[lead]}입니다. 카드 0, 1, 2, 5, 6, 8, 9를 한 번씩만 써서 ${diff}${ga(diff)} 더 커지는 수를 차례로 찾으면 ${sols.map(s => `${s}→${num(rot(digs(s)))}`).join(", ")}입니다. 따라서 처음 수는 ${sols.join(", ")}입니다.`
      };
    }
  });

  /* ---------- 등록 ---------- */
  data.sort((a, b) => a.n - b.n);
  const custom = new Map(), types = [];
  for (const item of data) {
    const id = `4-1s-u4-practice-${item.n}-original`;
    if (unit.subunits.flatMap(g => g.types).some(t => t.id === id)) continue;
    const pools = item.variants.map(v => item.make(v));
    const type = {
      id, number: item.n, typeNumber: item.n, book: "silryeok", sourceTier: "silryeok", name: item.name, label: item.name,
      sourceItemId: id, sourceItemLabel: `확인학습 ${item.n}번`, sourceSection: "practice",
      sourcePdfPage: item.page, sourcePrintedPage: item.page, sourceVerified: true, publisherKeyVerified: true,
      sourceMeta: { answerPdfPage: item.keyPage, questionNumber: item.n, matchBasis: `본책 ${item.page}쪽·답지 PDF ${item.keyPage}쪽 직접 대조` },
      generatorKey: "silryeok41MovePracticeB", generationMode: "fixed-verified-pool", implementationStatus: "fixed-verified-pool",
      reviewLocked: false, reviewReason: `실력 본책 ${item.page}쪽 원문과 답지 PDF ${item.keyPage}쪽을 대조하고 풀이를 독립 확인했습니다.`,
      difficultyBand: 0, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length, sameForAllDifficulties: true,
      automaticGrading: true, answerVisualRequired: item.draw === true, answerVisualStatus: item.draw === true ? "verified" : "not-required", independentAnswerVerified: true
    };
    types.push(type); custom.set(id, { type, pools });
  }
  if (types.length) { const group = unit.subunits.find(x => x.name === "확인학습"); if (group) group.types.push(...types); else unit.subunits.push({ id: `${unit.id}-practice`, number: unit.subunits.length + 1, name: "확인학습", types }); }
  const oldKey = engine.generatorKey.bind(engine), oldGenerate = engine.generate.bind(engine);
  engine.generatorKey = type => { const row = custom.get(type?.id); if (!row) return oldKey(type); return type.sourceItemId === row.type.sourceItemId && type.generatorKey === row.type.generatorKey && type.sourceVerified === true && !type.reviewLocked ? row.type.generatorKey : ""; };
  engine.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => { const row = custom.get(type?.id); if (!row) return oldGenerate(type, levelRank, difficultyOffset, seed, variant); if (!engine.generatorKey(type)) return null; const index = ((Number(variant) || 0) % row.pools.length + row.pools.length) % row.pools.length; return { ...row.pools[index], typeId: row.type.id, sourceItemId: row.type.sourceItemId, sourceExact: index === 0, publisherAnswerVerified: row.type.publisherKeyVerified && index === 0, officialAnswerVerified: row.type.publisherKeyVerified && index === 0, independentAnswerVerified: true, generationMode: "fixed-verified-pool", verifiedPoolIndex: index, verifiedVariantCount: row.pools.length, verifiedVariantTarget: row.pools.length }; };
})();
