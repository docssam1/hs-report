// 4-1 실력 4단원(평면도형의 이동) 확인학습 1~40번 중 원문·답지 대조와 독립 계산이 끝난 문항만 등록한다.
// 보류: 3(밀기 칸 수가 정해지지 않은 오각형), 6·8(답지가 화살표 표시 그림이라 판독 불가·8은 대칭이라 방법이 둘), 22(글자 뒤집기 판독 불확실), 40(그림 판독 불확실).
(() => {
  "use strict";
  const semester = window.HSE_CURRICULUM?.semesters.find(x => x.id === "4-1"), engine = window.HSE_GENERATORS;
  const unit = semester?.units.find(x => x.book === "silryeok" && x.number === 4);
  if (!unit || !engine) return;

  /* ---------- 좌표 도구: 격자 칸 단위, 오른쪽 +x, 아래쪽 +y ---------- */
  const INK = "#222", GRID = "#8f8f8f", SHADE = "#d0d0d0";
  const r1 = n => Math.round(n * 10) / 10;
  const rows = a => { const o = []; a.forEach((s, r) => [...s].forEach((ch, c) => { if (ch === "#") o.push([r, c]); })); return o; };
  const rep = (op, k) => Array(k).fill(op);
  // H 오른쪽(왼쪽)으로 뒤집기, V 위쪽(아래쪽)으로 뒤집기, R90 시계 방향 90°, L90 시계 반대 방향 90°, R180 180°
  const mapPt = (op, N, p) => op === "H" ? [N - p[0], p[1]] : op === "V" ? [p[0], N - p[1]] : op === "R90" ? [N - p[1], p[0]] : op === "L90" ? [p[1], N - p[0]] : op === "R180" ? [N - p[0], N - p[1]] : p;
  const movePts = (pts, ops, N) => pts.map(p => ops.reduce((q, op) => mapPt(op, N, q), p));
  const moveCells = (cells, ops, N) => cells.map(([r, c]) => { const q = ops.reduce((a, op) => mapPt(op, N, a), [c + .5, r + .5]); return [Math.floor(q[1]), Math.floor(q[0])]; });
  const NETS = ["", "H", "V", "R90", "L90", "R180"];
  const netOf = ops => { const probe = [[1, 0], [0, 2], [3, 1]], got = movePts(probe, ops, 4).join(";"); return NETS.find(n => movePts(probe, n ? [n] : [], 4).join(";") === got); };
  const NET_ANS = { H: "오른쪽(왼쪽)으로 뒤집기", V: "위쪽(아래쪽)으로 뒤집기", R90: "시계 방향으로 90°(시계 반대 방향으로 270°)만큼 돌리기", L90: "시계 반대 방향으로 90°(시계 방향으로 270°)만큼 돌리기", R180: "시계 방향으로 180°(시계 반대 방향으로 180°)만큼 돌리기" };
  const NET_SHORT = { H: "오른쪽으로 뒤집기", V: "위쪽으로 뒤집기", R90: "시계 방향으로 90°만큼 돌리기", L90: "시계 반대 방향으로 90°만큼 돌리기", R180: "시계 방향으로 180°만큼 돌리기" };

  /* ---------- 그리기 도구 ---------- */
  const mk = (w, h, aria, body) => `<svg viewBox='0 0 ${r1(w)} ${r1(h)}' role='img' aria-label='${aria}' style='display:block;width:min(100%,${Math.round(w)}px);height:auto;margin:8px auto'>${body}</svg>`;
  const txt = (x, y, t, o = {}) => `<text x='${r1(x)}' y='${r1(y)}' text-anchor='${o.a || "middle"}' font-size='${o.s || 12}' font-weight='${o.w || 400}' fill='${INK}' stroke='none'>${t}</text>`;
  const grid = (x, y, N, M, u) => { let d = ""; for (let i = 0; i <= N; i++) d += `M${x + i * u} ${y}v${M * u}`; for (let j = 0; j <= M; j++) d += `M${x} ${y + j * u}h${N * u}`; return `<path d='${d}' fill='none' stroke='${GRID}' stroke-width='.8' stroke-dasharray='2 2.4'/>`; };
  const drawFig = (fig, x, y, u, st = {}) => {
    const sw = st.sw || 2, fill = st.fill || "none";
    if (fig.pts) return `<polygon points='${fig.pts.map(p => `${r1(x + p[0] * u)},${r1(y + p[1] * u)}`).join(" ")}' fill='${fill}' stroke='${INK}' stroke-width='${sw}' stroke-linejoin='round'/>`;
    const s = new Set(fig.cells.map(c => c.join(","))); let d = "";
    for (const [r, c] of fig.cells) {
      const X = x + c * u, Y = y + r * u;
      if (!s.has(`${r - 1},${c}`)) d += `M${X} ${Y}h${u}`;
      if (!s.has(`${r + 1},${c}`)) d += `M${X} ${Y + u}h${u}`;
      if (!s.has(`${r},${c - 1}`)) d += `M${X} ${Y}v${u}`;
      if (!s.has(`${r},${c + 1}`)) d += `M${X + u} ${Y}v${u}`;
    }
    const fl = fill === "none" ? "" : fig.cells.map(([r, c]) => `<rect x='${x + c * u}' y='${y + r * u}' width='${u}' height='${u}' fill='${fill}' stroke='${fill}' stroke-width='.6'/>`).join("");
    return `${fl}<path d='${d}' fill='none' stroke='${INK}' stroke-width='${sw}' stroke-linecap='square'/>`;
  };
  const P = (pts, st) => ({ fig: { pts }, st }), C = (cells, st) => ({ fig: { cells }, st });
  const GIVEN = { sw: 2 }, GRAY = { fill: SHADE, sw: 1.8 }, ANS = { fill: SHADE, sw: 2.6 };
  const conn = (x1, x2, y, dots) => `<path d='M${x1} ${y}H${x2 - 4}' fill='none' stroke='${INK}' stroke-width='2.2' stroke-linecap='round'${dots ? " stroke-dasharray='.1 5.5'" : ""}/><path d='M${x2 - 9} ${y - 5.5}L${x2 - 1} ${y}L${x2 - 9} ${y + 5.5}' fill='none' stroke='${INK}' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/>`;
  const panel = (x, y, N, M, u, figs = []) => grid(x, y, N, M, u) + figs.map(f => drawFig(f.fig, x, y, u, f.st)).join("");
  const pair = ({ N = 5, u = 30, l = [], r = [], capL, capR, dots = false, aria, pad = 6 }) => {
    const gap = dots ? 64 : 46, w = N * u, x2 = pad + w + gap, H = pad * 2 + w + (capL || capR ? 20 : 0);
    let b = panel(pad, pad, N, N, u, l) + panel(x2, pad, N, N, u, r) + conn(pad + w + 7, x2 - 7, pad + w / 2, dots);
    if (capL) b += txt(pad + w / 2, pad + w + 17, capL, { s: 13, w: 500 });
    if (capR) b += txt(x2 + w / 2, pad + w + 17, capR, { s: 13, w: 500 });
    return mk(pad * 2 + w * 2 + gap, H, aria, b);
  };
  const one = ({ N = 5, M = N, u = 30, figs = [], cap, aria, pad = 6 }) => mk(pad * 2 + N * u, pad * 2 + M * u + (cap ? 20 : 0), aria, panel(pad, pad, N, M, u, figs) + (cap ? txt(pad + N * u / 2, pad + M * u + 17, cap, { s: 13, w: 500 }) : ""));
  const boxOpt = lines => `<div style='display:inline-block;text-align:left;border:1px solid #222;border-radius:6px;padding:8px 14px;margin:6px 0;line-height:1.7'>${lines.join("<br>")}</div>`;
  const blankBox = `<span style='display:inline-block;min-width:130px;height:24px;border:1.5px solid #222;vertical-align:middle;margin:0 4px'></span>`;
  const CIRCLED = ["①", "②", "③", "④", "⑤"], KI = ["㉠", "㉡", "㉢", "㉣"];
  const DONE = "그림 예시 참고";

  const data = [];

  /* ===== 1 ===== */
  data.push({ n: 1, name: "도형을 오른쪽·아래쪽으로 밀기", page: 116, keyPage: 61, draw: true, variants: [{}],
    make: () => {
      const pts = [[1, 1], [4, 1], [4, 3], [1, 4]], ans = pts.map(p => [p[0] + 4, p[1] + 2]), u = 26, ox = 42, oy = 20, W = ox + 10 * u + 8, H = oy + 7 * u + 8;
      const lab = txt(ox + u / 2, oy - 6, "1 cm", { s: 11 }) + txt(ox - 5, oy + u / 2 + 4, "1 cm", { s: 11, a: "end" });
      return {
        prompt: `주어진 도형을 오른쪽으로 4cm 민 뒤 아래쪽으로 2cm 밀었을 때의 도형을 그려 보아라.<br>${mk(W, H, "가로 10칸 세로 7칸 모눈에 사각형이 그려진 그림", lab + panel(ox, oy, 10, 7, u, [P(pts, GIVEN)]))}`,
        answer: DONE,
        answerVisual: mk(W, H, "처음 도형과 오른쪽으로 4칸, 아래쪽으로 2칸 민 도형", lab + panel(ox, oy, 10, 7, u, [P(pts, { sw: 1.3 }), P(ans, ANS)])),
        solution: "모눈 한 칸은 1cm입니다. 도형의 각 꼭짓점을 오른쪽으로 4칸 옮깁니다. 이어서 아래쪽으로 2칸 옮깁니다. 옮긴 꼭짓점을 차례로 이으면 모양은 같고 위치만 달라진 도형이 됩니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 2 ===== */
  data.push({ n: 2, name: "도형을 오른쪽·위쪽으로 밀기", page: 116, keyPage: 61, draw: true, variants: [{}],
    make: () => {
      const cells = [[6, 1], [7, 1], [8, 1], [9, 1], [7, 2]], ans = cells.map(([r, c]) => [r - 5, c + 9]), u = 22, ox = 42, oy = 20, W = ox + 14 * u + 8, H = oy + 10 * u + 8;
      const lab = txt(ox + u / 2, oy - 6, "1 cm", { s: 11 }) + txt(ox - 5, oy + u / 2 + 4, "1 cm", { s: 11, a: "end" });
      return {
        prompt: `도형을 오른쪽으로 9cm 민 뒤 위쪽으로 5cm 밀었을 때의 도형을 그려 보아라.<br>${mk(W, H, "가로 14칸 세로 10칸 모눈의 왼쪽 아래에 도형이 그려진 그림", lab + panel(ox, oy, 14, 10, u, [C(cells, GIVEN)]))}`,
        answer: DONE,
        answerVisual: mk(W, H, "처음 도형과 오른쪽으로 9칸, 위쪽으로 5칸 민 도형", lab + panel(ox, oy, 14, 10, u, [C(cells, { sw: 1.3 }), C(ans, ANS)])),
        solution: "모눈 한 칸은 1cm입니다. 도형의 모든 칸을 오른쪽으로 9칸 옮깁니다. 이어서 위쪽으로 5칸 옮깁니다. 모양은 그대로이고 위치만 달라집니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 4 ===== */
  data.push({ n: 4, name: "잘못 돌린 도형에서 바르게 돌린 모양 구하기", page: 116, keyPage: 61, draw: true, variants: [{}],
    make: () => {
      const wrong = rows([".....", "####.", "..###", "..##.", "..#.."]), ans = moveCells(wrong, ["R180"], 5);
      return {
        prompt: `어떤 도형을 시계 방향으로 90°만큼 돌려야 할 것을 잘못하여 시계 반대 방향으로 90°만큼 돌렸더니 왼쪽 모양이 되었다. 처음 도형을 바르게 돌렸다면 어떤 모양이 되는지 그려 보아라.<br>${pair({ l: [C(wrong, GIVEN)], capL: "잘못 돌린 모양", capR: "바르게 돌린 모양", aria: "왼쪽에 잘못 돌린 모양이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [C(ans, ANS)], cap: "바르게 돌린 모양", aria: "바르게 돌린 모양" }),
        solution: "바르게 돌린 모양을 구합니다. 처음 도형을 시계 반대 방향으로 90°만큼 돌린 것이 왼쪽 모양입니다. 바르게 돌린 것은 시계 방향으로 90°만큼 돌린 것이므로 왼쪽 모양보다 시계 방향으로 180°만큼 더 돌린 모양입니다. 왼쪽 모양을 시계 방향으로 180°만큼 돌려 그립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 5 ===== */
  const A5 = [rows([".##..", "####.", ".#...", ".####", "....#"]), rows(["##...", "#....", "###..", "..#..", "..###"]), rows(["..#..", "..###", ".##..", "..#..", "###.."]), rows(["###..", "#.#..", "#.##.", "#....", "###.."])];
  data.push({ n: 5, name: "같은 방법으로 여러 번 돌린 방법 찾기", page: 116, keyPage: 61,
    variants: [{ A: A5[0], k: 3, mv: "R90" }, { A: A5[1], k: 3, mv: "R180" }, { A: A5[2], k: 5, mv: "R270" }, { A: A5[3], k: 3, mv: "V" }],
    make: ({ A, k, mv }) => {
      const step = mv === "R270" ? "L90" : mv, B = moveCells(A, rep(step, k), 5), flip = mv === "V";
      const theta = mv === "R90" ? 90 : mv === "R180" ? 180 : 270, total = theta * k, net = total % 360;
      const svgP = pair({ N: 5, u: 28, l: [C(A, GIVEN)], r: [C(B, GIVEN)], dots: true, aria: `왼쪽 도형과 오른쪽 도형이 ${k}번 움직임을 나타내는 화살표로 이어진 그림` });
      const answerMap = { R90: "시계 방향으로 90°(시계 반대 방향으로 270°)", R180: "시계 방향으로 180°(시계 반대 방향으로 180°)", R270: "시계 방향으로 270°(시계 반대 방향으로 90°)", V: "위쪽(아래쪽)으로" };
      const sol = flip
        ? `구하는 것은 도형을 뒤집은 방향입니다. 같은 방향으로 ${k}번 뒤집으면 홀수 번이므로 한 번 뒤집은 것과 같습니다. 왼쪽 도형을 위쪽(아래쪽)으로 한 번 뒤집으면 오른쪽 도형과 같아집니다. 따라서 도형을 위쪽(아래쪽)으로 ${k}번 뒤집은 것입니다.`
        : `구하는 것은 한 번 돌린 각도와 방향입니다. 왼쪽 도형을 시계 방향으로 ${net}°만큼 돌리면 오른쪽 도형과 같아집니다. 시계 방향으로 ${theta}°씩 ${k}번 돌리면 ${theta}°×${k}=${total}°입니다. ${total > 360 ? `${total}°는 한 바퀴(360°)를 ${Math.floor(total / 360)}번 돌고 ${net}°를 더 돌린 것과 같습니다. ` : ""}따라서 도형을 시계 방향으로 ${theta}°만큼 ${k}번 돌린 것입니다.`;
      return {
        prompt: flip
          ? `왼쪽 도형을 같은 방법으로 3번 뒤집었더니 오른쪽과 같은 모양이 되었다. 어떻게 뒤집은 것인지 □ 안에 알맞게 써넣어라.<br>${svgP}도형을 ${blankBox} 3번 뒤집은 것이다.`
          : `왼쪽 도형을 같은 방법으로 ${k}번 돌렸더니 오른쪽과 같은 모양이 되었다. 어떻게 돌린 것인지 □ 안에 알맞게 써넣어라.<br>${svgP}도형을 ${blankBox}만큼 ${k}번 돌린 것이다.`,
        answer: answerMap[mv], solution: sol
      };
    } });

  /* ===== 7 ===== */
  data.push({ n: 7, name: "위쪽으로 뒤집은 도형을 270° 돌리기", page: 116, keyPage: 61, draw: true, variants: [{}],
    make: () => {
      const left = rows(["#....", "#....", "###..", "..##.", "...#."]), ans = moveCells(left, ["V", "R90", "R90", "R90"], 5);
      return {
        prompt: `어떤 도형을 위쪽으로 뒤집었을 때의 도형이 왼쪽과 같았다. 어떤 도형을 시계 방향으로 270°만큼 돌렸을 때의 도형을 오른쪽에 그려 보아라.<br>${pair({ l: [C(left, GIVEN)], aria: "왼쪽에 도형이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [C(ans, ANS)], aria: "어떤 도형을 시계 방향으로 270° 돌린 도형" }),
        solution: "어떤 도형을 시계 방향으로 270°만큼 돌린 도형을 구합니다. 어떤 도형을 위쪽으로 뒤집으면 왼쪽 도형이 되므로, 왼쪽 도형을 위쪽으로 뒤집으면 어떤 도형이 됩니다. 이 도형을 시계 방향으로 270°만큼 돌립니다. 시계 방향으로 270°는 시계 반대 방향으로 90°와 같습니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* 본책처럼 「오른쪽 모양」은 지문 오른쪽에 둔다 */
  const beside = (text, fig, w) => `<div style='display:flex;align-items:flex-start;justify-content:space-between;gap:14px'><span>${text}</span><span style='flex:0 0 ${w}px'>${fig}</span></div>`;

  /* ===== 9 ===== */
  const opWord = (dir, deg, cnt) => `${dir === "cw" ? "시계" : "시계 반대"} 방향으로 ${deg}°만큼 ${cnt}번 돌리기`;
  data.push({ n: 9, name: "돌려서 처음 모양과 같아지는 방법 찾기", page: 117, keyPage: 62,
    variants: [
      { letter: "B", opts: [["ccw", 90, 3], ["cw", 90, 2], ["cw", 180, 2]], ans: 2 },
      { letter: "R", opts: [["cw", 90, 4], ["cw", 180, 3], ["ccw", 90, 3]], ans: 0 },
      { letter: "F", opts: [["cw", 90, 2], ["ccw", 180, 2], ["cw", 270, 1]], ans: 1 },
      { letter: "P", opts: [["ccw", 90, 5], ["cw", 90, 3], ["cw", 180, 3], ["ccw", 270, 4]], ans: 3 }],
    make: ({ letter, opts, ans }) => {
      const net = o => (o[0] === "cw" ? 1 : -1) * o[1] * o[2], same = opts.map(o => ((net(o) % 360) + 360) % 360 === 0);
      const svgL = mk(86, 86, `회색 정사각형 안에 글자 ${letter}가 쓰인 모양`, `<rect x='6' y='6' width='74' height='74' fill='${SHADE}' stroke='${INK}' stroke-width='1.6'/><text x='43' y='62' text-anchor='middle' font-size='56' font-weight='700' fill='${INK}' stroke='none'>${letter}</text>`);
      const lines = opts.map((o, i) => `${KI[i]} ${opWord(...o)}`);
      const detail = opts.map((o, i) => `${KI[i]}은 ${o[0] === "cw" ? "시계" : "시계 반대"} 방향으로 ${o[1]}°×${o[2]}=${o[1] * o[2]}°${o[1] * o[2] % 360 === 0 ? "로 한 바퀴의 배수입니다" : "만큼 돌린 것입니다"}.`);
      return {
        prompt: `${beside("오른쪽 모양을 움직여서 처음 모양과 같게 만들 수 있는 방법을 찾아 기호를 써라.", svgL, 86)}${boxOpt(lines)}`,
        answer: KI[ans],
        solution: `처음 모양과 같게 되는 방법을 찾습니다. 돌린 각도가 360°의 배수이면 처음 모양과 같아집니다. ${detail.join(" ")} 한 바퀴(360°)의 배수만큼 돌린 것은 ${KI[same.indexOf(true)]}뿐입니다. 따라서 답은 ${KI[ans]}입니다.`
      };
    } });

  /* ===== 10 ===== */
  const T10 = [[[0, 1], [2, 1], [0, 2]], [[0, 1], [1, 1], [0, 3]], [[1, 0], [3, 0], [1, 1]], [[0, 2], [1, 3], [0, 3]]];
  const OPNAME = { "": "처음 그대로인 모양", R90: "시계 방향으로 90°만큼 돌린 모양", L90: "시계 반대 방향으로 90°만큼 돌린 모양", R180: "180°만큼 돌린 모양", H: "오른쪽으로 뒤집은 모양", V: "위쪽으로 뒤집은 모양" };
  data.push({ n: 10, name: "돌리기로 만들 수 없는 모양 찾기", page: 117, keyPage: 62,
    variants: [{ t: 0, ops: ["R180", "L90", "R90", "V", ""] }, { t: 1, ops: ["L90", "H", "", "R180", "R90"] }, { t: 2, ops: ["R90", "", "L90", "R180", "V"] }, { t: 3, ops: ["", "R90", "H", "L90", "R180"] }],
    make: ({ t, ops }) => {
      const shape = (op, x, y, s) => {
        const u = s / 4, f = pts => movePts(pts, op ? [op] : [], 4).map(p => `${r1(x + p[0] * u)},${r1(y + p[1] * u)}`).join(" ");
        const Lp = [[0, 0], [4, 0], [4, 2], [2, 2], [2, 4], [0, 4]], notch = [[2, 2], [4, 2], [4, 4], [2, 4]];
        return `<polygon points='${f(Lp)}' fill='${SHADE}' stroke='${INK}' stroke-width='1.6' stroke-linejoin='round'/><polygon points='${f(notch)}' fill='#fff' stroke='${INK}' stroke-width='1.6' stroke-linejoin='round'/><polygon points='${f(T10[t])}' fill='#fff' stroke='${INK}' stroke-width='1.4' stroke-linejoin='round'/>`;
      };
      const base = mk(110, 110, "기준 모양", shape("", 3, 3, 104));
      let b = "";
      ops.forEach((op, i) => { const col = i % 3, row = Math.floor(i / 3), x = 36 + col * 96, y = 8 + row * 84; b += txt(x - 22, y + 36, CIRCLED[i], { s: 16 }) + shape(op, x, y, 64); });
      const mirror = ops.findIndex(o => o === "H" || o === "V");
      const parts = ops.map((o, i) => `${CIRCLED[i]}은 ${OPNAME[o]}입니다.`);
      return {
        prompt: `${beside("다음 중 오른쪽 모양을 돌리기 하여 나올 수 있는 모양이 아닌 것은 어느 것인가?", base, 110)}${mk(300, 178, "번호가 붙은 다섯 개의 모양", b).replace("<svg ", "<svg data-board-target ")}`,
        answer: CIRCLED[mirror],
        solution: `돌리기 하여 나올 수 없는 모양을 찾습니다. 돌리기를 하면 모양의 크기와 안쪽 배치는 그대로이고 방향만 달라집니다. ${parts.join(" ")} 뒤집은 모양은 돌리기로 만들 수 없습니다. 따라서 답은 ${CIRCLED[mirror]}입니다.`
      };
    } });

  /* ===== 11 ===== */
  data.push({ n: 11, name: "잘못 움직인 도형에서 바르게 움직인 모양 구하기", page: 117, keyPage: 62, draw: true, variants: [{}],
    make: () => {
      const wrong = rows(["...#.", "####.", "..###", "...#.", "....."]), ans = moveCells(wrong, ["R180", "V"], 5);
      return {
        prompt: `어떤 도형을 위쪽으로 뒤집어야 할 것을 잘못하여 시계 방향으로 180°만큼 돌렸더니 왼쪽과 같은 모양이 되었다. 바르게 움직였을 때의 모양은 어떤 모양인지 그려라.<br>${pair({ l: [C(wrong, GIVEN)], capL: "잘못 움직인 모양", capR: "바르게 움직인 모양", aria: "왼쪽에 잘못 움직인 모양이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [C(ans, ANS)], cap: "바르게 움직인 모양", aria: "바르게 움직인 모양" }),
        solution: "바르게 움직인 모양을 구합니다. 왼쪽 모양은 처음 도형을 180°만큼 돌린 모양이므로, 왼쪽 모양을 180°만큼 돌리면 처음 도형이 됩니다. 처음 도형을 위쪽으로 뒤집은 것이 바르게 움직인 모양입니다. 180°만큼 돌린 뒤 위쪽으로 뒤집으면 오른쪽으로 뒤집은 것과 같습니다. 따라서 왼쪽 모양을 오른쪽으로 뒤집은 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 12 ===== */
  const SH = {
    rt: { p: [[0, 0], [0, 44], [48, 44]], sym: false, d: "직각삼각형" }, rect: { p: [[0, 0], [66, 0], [66, 42], [0, 42]], sym: true, d: "직사각형" },
    L: { p: [[0, 0], [18, 0], [18, 40], [56, 40], [56, 54], [0, 54]], sym: false, d: "ㄴ 모양" }, circle: { c: 25, sym: true, d: "원" },
    iso: { p: [[0, 44], [27, 0], [54, 44]], sym: true, d: "이등변삼각형" }, para: { p: [[12, 0], [64, 0], [52, 42], [0, 42]], sym: false, d: "평행사변형" },
    rtrap: { p: [[0, 0], [30, 0], [54, 42], [0, 42]], sym: false, d: "직각사다리꼴" }, itrap: { p: [[14, 0], [46, 0], [60, 42], [0, 42]], sym: true, d: "등변사다리꼴" },
    dia: { p: [[30, 0], [58, 26], [30, 52], [2, 26]], sym: true, d: "마름모" }, T: { p: [[0, 0], [60, 0], [60, 14], [38, 14], [38, 46], [22, 46], [22, 14], [0, 14]], sym: true, d: "T 모양" },
    sc: { p: [[0, 44], [14, 0], [62, 44]], sym: false, d: "한쪽으로 기울어진 삼각형" }
  };
  data.push({ n: 12, name: "왼쪽으로 뒤집어도 처음과 같은 도형 찾기", page: 117, keyPage: 62,
    variants: [{ s: ["rt", "rect", "L", "circle"] }, { s: ["iso", "para", "rtrap", "rect"] }, { s: ["para", "L", "itrap", "rt"] }, { s: ["dia", "T", "circle", "sc"] }],
    make: ({ s }) => {
      const KO = ["가", "나", "다", "라"]; let b = "";
      s.forEach((k, i) => {
        const x = 12 + i * 112, y = 20, sh = SH[k];
        b += txt(x + 2, y + 8, KO[i], { s: 14, a: "start" });
        b += sh.c ? `<circle cx='${x + 40 + sh.c}' cy='${y + 28}' r='${sh.c}' fill='none' stroke='${INK}' stroke-width='1.6'/>` : `<polygon points='${sh.p.map(p => `${x + 24 + p[0]},${y + 6 + p[1]}`).join(" ")}' fill='none' stroke='${INK}' stroke-width='1.6' stroke-linejoin='round'/>`;
      });
      const sym = s.map((k, i) => SH[k].sym ? KO[i] : null).filter(Boolean);
      const lines = s.map((k, i) => `${KO[i]}(${SH[k].d})은 왼쪽과 오른쪽 모양이 ${SH[k].sym ? "같으므로 뒤집어도 처음과 같습니다" : "달라서 뒤집으면 처음과 다릅니다"}.`);
      return {
        prompt: `왼쪽으로 뒤집은 도형이 처음 도형과 같은 것을 모두 찾아 기호를 써 보아라.<br>${mk(460, 92, "가, 나, 다, 라 기호가 붙은 네 개의 도형", b)}`,
        answer: sym.join(", "),
        solution: `왼쪽으로 뒤집어도 처음과 같은 도형을 모두 찾습니다. 왼쪽과 오른쪽이 서로 같은 모양이면 왼쪽으로 뒤집어도 처음과 같습니다. ${lines.join(" ")} 따라서 답은 ${sym.join(", ")}입니다.`
      };
    } });

  /* ===== 13 ===== */
  data.push({ n: 13, name: "잘못 뒤집은 도형에서 바르게 뒤집은 모양 구하기", page: 117, keyPage: 62, draw: true, variants: [{}],
    make: () => {
      const wrong = [[0, 5], [0, 4], [2, 0], [5, 1], [5, 5]], ans = movePts(wrong, ["H", "V"], 5);
      return {
        prompt: `다음 도형은 어떤 도형을 위쪽으로 뒤집어야 할 것을 잘못하여 왼쪽으로 뒤집은 것이다. 처음 도형을 바르게 뒤집은 모양을 그려 보아라.<br>${pair({ l: [P(wrong, GIVEN)], capL: "잘못 뒤집은 모양", capR: "바르게 뒤집은 모양", aria: "왼쪽에 잘못 뒤집은 도형이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "바르게 뒤집은 모양", aria: "바르게 뒤집은 모양" }),
        solution: "바르게 뒤집은 모양을 구합니다. 처음 도형을 왼쪽으로 뒤집은 것이 왼쪽 모양이므로, 왼쪽 모양을 다시 왼쪽으로 뒤집으면 처음 도형이 됩니다. 처음 도형을 위쪽으로 뒤집은 것이 바르게 뒤집은 모양입니다. 왼쪽으로 한 번, 위쪽으로 한 번 뒤집으면 180°만큼 돌린 것과 같습니다. 따라서 왼쪽 모양을 180°만큼 돌린 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 14 ===== */
  data.push({ n: 14, name: "규칙에 따라 돌린 도형의 빈칸 채우기", page: 117, keyPage: 62, draw: true, variants: [{}],
    make: () => {
      const f1 = rows(["####", "#..#", "#..#", "...#"]), f2 = moveCells(f1, ["R90"], 4), f3 = moveCells(f2, ["R90"], 4), f4 = moveCells(f3, ["R90"], 4), f5 = moveCells(f4, ["R90"], 4);
      const u = 22, gap = 24, pad = 6, w = 4 * u, H = pad * 2 + w;
      const strip = (list, aria, hi) => { let b = ""; list.forEach((f, i) => { const x = pad + i * (w + gap); b += panel(x, pad, 4, 4, u, f ? [C(f, f === hi ? ANS : GRAY)] : []); if (i < list.length - 1) b += conn(x + w + 4, x + w + gap - 2, pad + w / 2, false); }); return mk(pad * 2 + list.length * w + (list.length - 1) * gap, H, aria, b); };
      return {
        prompt: `일정한 규칙으로 도형을 돌린 것이다. 빈곳에 알맞은 도형을 그려 넣어라.<br>${strip([f1, f2, f3, null, f5], "다섯 개의 칸에 회색 도형이 차례로 돌아가고 네 번째 칸이 비어 있는 그림")}`,
        answer: DONE,
        answerVisual: strip([f1, f2, f3, f4, f5], "네 번째 칸에 알맞은 도형을 그려 넣은 그림", f4),
        solution: "빈 곳에 알맞은 도형을 구합니다. 둘째 도형은 첫째 도형을 시계 방향으로 90°만큼 돌린 모양입니다. 셋째 도형도 둘째 도형을 시계 방향으로 90°만큼 돌린 모양입니다. 그러므로 넷째 도형은 셋째 도형을 시계 방향으로 90°만큼 돌린 모양입니다. 다섯째 도형은 넷째 도형을 시계 방향으로 90°만큼 돌리면 첫째 도형과 같아집니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 15 ===== */
  data.push({ n: 15, name: "규칙을 설명하고 첫째 모양 그리기", page: 117, keyPage: 62, draw: true, variants: [{}],
    make: () => {
      const g2 = rows([".#..", ".###", ".#..", "##.."]), g3 = moveCells(g2, ["R180"], 4), g4 = moveCells(g3, ["R180"], 4), g5 = moveCells(g4, ["R180"], 4), first = moveCells(g2, ["R180"], 4);
      const u = 26, gap = 34, pad = 6, w = 4 * u, W = pad * 2 + 3 * w + 2 * gap, H = pad * 2 + 2 * w + 14;
      const draw = (firstFig, hi) => {
        let b = panel(pad, pad, 4, 4, u, firstFig ? [C(firstFig, hi ? ANS : GRAY)] : []) + conn(pad + w + 4, pad + w + gap - 2, pad + w / 2, false) + panel(pad + w + gap, pad, 4, 4, u, [C(g2, GRAY)]) + conn(pad + 2 * w + gap + 4, pad + 2 * w + 2 * gap - 2, pad + w / 2, false) + panel(pad + 2 * (w + gap), pad, 4, 4, u, [C(g3, GRAY)]);
        const y2 = pad + w + 14;
        b += conn(pad - 2, pad + gap - 6, y2 + w / 2, false) + panel(pad + gap, y2, 4, 4, u, [C(g4, GRAY)]) + conn(pad + gap + w + 4, pad + gap + w + gap - 2, y2 + w / 2, false) + panel(pad + gap + w + gap, y2, 4, 4, u, [C(g5, GRAY)]);
        return mk(W, H, "다섯 칸 중 첫째 칸이 비어 있고 둘째부터 다섯째 칸까지 회색 도형이 차례로 놓인 그림", b);
      };
      return {
        prompt: `일정한 규칙에 따라 모양이 변하고 있다. 규칙을 설명하고 첫째 칸에 들어갈 모양을 그려 보아라.<br>${draw(null, false)}`,
        answer: `시계 방향으로 180°만큼 돌리기 (첫째 칸은 ${DONE})`,
        answerVisual: draw(first, true),
        solution: "규칙을 찾아 첫째 칸의 모양을 구합니다. 둘째 도형을 시계 방향으로 180°만큼 돌리면 셋째 도형이 됩니다. 셋째 도형을 시계 방향으로 180°만큼 돌리면 넷째 도형이 되고, 넷째 도형을 돌리면 다섯째 도형이 됩니다. 따라서 규칙은 시계 방향으로 180°만큼 돌리기입니다. 첫째 도형을 180°만큼 돌리면 둘째 도형이 되므로, 첫째 도형은 둘째 도형을 180°만큼 돌린 모양입니다. 따라서 첫째 칸에는 정답 그림과 같은 모양을 그립니다."
      };
    } });

  /* ===== 16 ===== */
  const OPT16 = o => `${o[0] === "cw" ? "시계" : "시계 반대"} 방향으로 ${o[1]}°만큼 돌리기`, EQ16 = o => (((o[0] === "cw" ? 1 : -1) * o[1]) % 360 + 360) % 360;
  data.push({ n: 16, name: "처음 도형을 움직인 방법 모두 찾기", page: 117, keyPage: 62,
    variants: [
      { pts: [[3, 0], [5, 1], [5, 4], [2, 5], [0, 3], [3, 3]], op: "R90", opts: [["cw", 90], ["cw", 180], ["ccw", 180], ["ccw", 270]] },
      { pts: [[0, 4], [2, 0], [5, 1], [5, 5], [0, 5]], op: "R180", opts: [["cw", 90], ["cw", 180], ["ccw", 180], ["ccw", 270]] },
      { pts: [[0, 4], [1, 1], [2, 2], [3, 0], [4, 4]], op: "L90", opts: [["ccw", 90], ["cw", 270], ["cw", 90], ["ccw", 180]] },
      { pts: [[1, 1], [4, 2], [3, 4], [2, 4], [2, 2]], op: "R90", opts: [["cw", 90], ["cw", 180], ["ccw", 270], ["ccw", 90]] }],
    make: ({ pts, op, opts }) => {
      const target = op === "R90" ? 90 : op === "R180" ? 180 : 270, ok = opts.map(o => EQ16(o) === target), pick = KI.filter((_, i) => ok[i]);
      const tdesc = op === "R90" ? "시계 방향으로 90°" : op === "R180" ? "시계 방향으로 180°" : "시계 방향으로 270°";
      const sols = opts.map((o, i) => `${KI[i]}은 ${EQ16(o)}°만큼 돌린 것과 같아서 ${ok[i] ? "맞습니다" : "아닙니다"}.`);
      return {
        prompt: `처음 도형을 움직인 방법을 모두 찾아 기호를 써라.<br>${pair({ l: [P(pts, GIVEN)], r: [P(movePts(pts, [op], 5), GIVEN)], capL: "처음 도형", capR: "움직인 도형", aria: "왼쪽 처음 도형이 오른쪽 움직인 도형으로 바뀌는 그림" })}${boxOpt(opts.map((o, i) => `${KI[i]} ${OPT16(o)}`))}`,
        answer: pick.join(", "),
        solution: `처음 도형을 움직인 방법을 모두 찾습니다. 처음 도형을 ${tdesc}만큼 돌리면 움직인 도형과 같아집니다. 시계 반대 방향으로 ${360 - target}°는 시계 방향으로 ${target}°와 같습니다. ${sols.join(" ")} 따라서 답은 ${pick.join(", ")}입니다.`
      };
    } });

  /* ===== 17 ===== */
  data.push({ n: 17, name: "시계 반대 방향으로 90° 돌린 도형의 처음 모양", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const moved = [[2, 0], [3, 0], [3, 4], [5, 4], [5, 5], [2, 5], [2, 4], [0, 4]], ans = movePts(moved, ["R90"], 5);
      return {
        prompt: `어떤 도형을 시계 반대 방향으로 90°만큼 돌렸을 때의 도형이 오른쪽과 같다. 처음 도형을 그려라.<br>${pair({ r: [P(moved, GIVEN)], capL: "처음 도형", capR: "움직인 도형", aria: "왼쪽은 빈 모눈이고 오른쪽에 움직인 도형이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "처음 도형", aria: "처음 도형" }),
        solution: "처음 도형을 구합니다. 처음 도형을 시계 반대 방향으로 90°만큼 돌린 것이 오른쪽 도형입니다. 그러므로 오른쪽 도형을 시계 방향으로 90°만큼 돌리면 처음 도형이 됩니다. 오른쪽 도형을 시계 방향으로 90°만큼 돌려 그립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 18 ===== */
  data.push({ n: 18, name: "시계 방향 270° 돌린 도형의 처음 모양", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const moved = [[1, 1], [3, 1], [4, 2], [4, 4], [1, 4], [2, 3]], ans = movePts(moved, ["R90"], 5);
      return {
        prompt: `어떤 도형을 시계 방향으로 270°만큼 돌린 모양이다. 처음 모양을 그려라.<br>${pair({ r: [P(moved, GIVEN)], aria: "왼쪽은 빈 모눈이고 오른쪽에 돌린 모양이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "처음 모양", aria: "처음 모양" }),
        solution: "처음 모양을 구합니다. 처음 모양을 시계 방향으로 270°만큼 돌린 것이 오른쪽 모양입니다. 그러므로 오른쪽 모양을 시계 반대 방향으로 270°만큼 돌리면 처음 모양이 됩니다. 시계 반대 방향으로 270°는 시계 방향으로 90°와 같습니다. 오른쪽 모양을 시계 방향으로 90°만큼 돌려 그립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 19 ===== */
  data.push({ n: 19, name: "보기와 같은 방법으로 한 번 움직이기", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const house = [[0, 2], [2, 1], [4, 2], [4, 5], [3, 5], [3, 3], [2, 3], [2, 4], [1, 4], [1, 2]], moved = movePts(house, ["L90"], 5);
      const given = [[0, 1], [1, 1], [1, 0], [3, 0], [3, 2], [5, 2], [3, 4], [2, 4]], ans = movePts(given, ["L90"], 5);
      const u = 24, pad = 8, w = 5 * u, gap = 40, W = pad * 2 + 2 * w + gap + 20, Hbox = 18 + w + 14;
      const sample = `<rect x='${pad}' y='${pad}' width='${W - pad * 2}' height='${Hbox}' rx='8' fill='none' stroke='${INK}' stroke-width='1.2'/>${txt(pad + 8, pad + 14, "보기", { s: 12, w: 700, a: "start" })}`;
      const x1 = pad + 10, x2 = x1 + w + gap, yb = pad + 22;
      const top = sample + panel(x1, yb, 5, 5, u, [P(house, GIVEN)]) + panel(x2, yb, 5, 5, u, [P(moved, GIVEN)]) + conn(x1 + w + 6, x2 - 6, yb + w / 2, false);
      const y2 = pad + Hbox + 22, bottom = (figs) => panel(x1, y2, 5, 5, u, [P(given, GIVEN)]) + panel(x2, y2, 5, 5, u, figs) + conn(x1 + w + 6, x2 - 6, y2 + w / 2, false);
      const H = y2 + w + pad;
      return {
        prompt: `보기와 같은 방법으로 도형을 한 번 움직였을 때의 모양을 그려라.<br>${mk(W, H, "보기에서 집 모양이 움직인 모양으로 바뀌고 아래에서 다른 도형을 같은 방법으로 움직여 그리는 그림", top + bottom([]))}`,
        answer: DONE,
        answerVisual: mk(W, H, "보기와 같은 방법으로 움직인 도형", top + bottom([P(ans, ANS)])),
        solution: "보기와 같은 방법으로 움직인 모양을 구합니다. 보기에서 집 모양은 지붕이 위쪽에서 왼쪽으로 옮겨 갔습니다. 이것은 시계 반대 방향으로 90°만큼 돌린 것입니다. 같은 방법으로 주어진 도형을 시계 반대 방향으로 90°만큼 돌립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 20 ===== */
  data.push({ n: 20, name: "여러 번 움직인 뒤 모양에서 처음 도형 구하기", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const result = rows(["#####", "....#", ".#..#", ".####", ".#..."]);
      // 처음 도형 → (위쪽으로 밀기) → 왼쪽으로 3번 뒤집기 → 시계 방향 90° 5번 돌리기 = 오른쪽 모양, 거꾸로 되돌린다
      const ans = moveCells(result, rep("L90", 5).concat(rep("H", 3)), 5);
      return {
        prompt: `어떤 도형을 위쪽으로 밀고, 왼쪽으로 3번 뒤집은 뒤 시계 방향으로 90°만큼 5번 돌린 모양이 오른쪽과 같았다. 도형의 처음 모양을 그려 보아라.<br>${pair({ r: [C(result, GRAY)], dots: true, aria: "왼쪽은 빈 모눈이고 오른쪽에 움직인 뒤의 회색 도형이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [C(ans, ANS)], cap: "처음 모양", aria: "처음 모양" }),
        solution: "처음 모양을 구합니다. 움직인 순서의 반대로 하나씩 되돌립니다. 시계 방향으로 90°만큼 5번 돌린 것은 시계 방향으로 90°만큼 1번 돌린 것과 같으므로, 오른쪽 모양을 시계 반대 방향으로 90°만큼 돌립니다. 왼쪽으로 3번 뒤집은 것은 한 번 뒤집은 것과 같으므로 한 번 더 뒤집습니다. 위쪽으로 민 것은 모양을 바꾸지 않습니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 21 ===== */
  data.push({ n: 21, name: "시계 반대 방향으로 돌려 붙인 무늬의 20번째 칸", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const sq = (x, y, s, k, st) => {
        const q = pts => movePts(pts, rep("L90", k), 1).map(p => `${r1(x + p[0] * s)},${r1(y + p[1] * s)}`).join(" "), m = (a, b) => movePts([a, b], rep("L90", k), 1).map(p => `${r1(x + p[0] * s)} ${r1(y + p[1] * s)}`);
        const d1 = m([0, 1], [1, 0]), d2 = m([0, 0], [.5, .5]);
        return `<rect x='${x}' y='${y}' width='${s}' height='${s}' fill='#fff' stroke='${INK}' stroke-width='1.6'/><polygon points='${q([[0, 1], [1, 1], [1, 0]])}' fill='${SHADE}' stroke='none'/><path d='M${d1[0]}L${d1[1]}M${d2[0]}L${d2[1]}' fill='none' stroke='${INK}' stroke-width='${st}'/><rect x='${x}' y='${y}' width='${s}' height='${s}' fill='none' stroke='${INK}' stroke-width='1.6'/>`;
      };
      const s = 50, pad = 8, y = 12, gap = 70, W = pad * 2 + 8 * s + gap, H = y + s + 36, x0 = pad + 4 * s + gap;
      const blank = x => `<rect x='${x}' y='${y}' width='${s}' height='${s}' fill='#fff' stroke='${INK}' stroke-width='1.6'/>`;
      const row = k20 => {
        let b = sq(pad, y, s, 0, 1.4);
        for (let i = 1; i < 4; i++) b += blank(pad + i * s);
        b += txt(pad + 4 * s + gap / 2, y + s / 2 + 6, "···", { s: 20 });
        for (let i = 0; i < 4; i++) b += i === 3 && k20 ? sq(x0 + i * s, y, s, 19, 1.4) : blank(x0 + i * s);
        return b + txt(x0 + 3.5 * s, y + s + 18, "20째 번", { s: 12 });
      };
      return {
        prompt: `모양을 시계 반대 방향으로 90°씩 돌려가며 이어 붙여서 무늬를 만들려고 한다. 20번째 칸에 알맞은 모양을 그려라.<br>${mk(W, H, "첫째 칸에 모양이 있고 20번째 칸이 비어 있는 칸 이어 붙이기 그림", row(false))}`,
        answer: DONE,
        answerVisual: mk(W, H, "20번째 칸에 알맞은 모양을 그려 넣은 그림", row(true)),
        solution: "20번째 칸에 알맞은 모양을 구합니다. 한 칸마다 시계 반대 방향으로 90°씩 돌리므로 4칸마다 처음 모양이 되풀이됩니다. 20번째 모양은 첫째 모양을 19번 돌린 모양입니다. 19를 4로 나누면 몫이 4이고 나머지가 3이므로 3번 돌린 모양과 같습니다. 시계 반대 방향으로 90°를 3번 돌리면 시계 방향으로 90°만큼 돌린 것과 같습니다. 따라서 첫째 모양을 시계 방향으로 90°만큼 돌려 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 23 ===== */
  data.push({ n: 23, name: "규칙에 따라 움직인 30째 도형", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const f1 = [[2, 0], [4, 1], [3, 2], [3, 3], [0, 2]], fig = k => movePts(f1, rep("L90", k), 4), u = 26, pad = 6, w = 4 * u, gap = 40, capH = 18;
      const W = pad * 2 + 3 * w + 2 * gap, rowH = capH + w, H = pad * 2 + 2 * rowH + 8;
      const cell = (x, y, cap, f, st) => txt(x + w / 2, y + 12, cap, { s: 12 }) + panel(x, y + capH, 4, 4, u, f ? [P(f, st)] : []);
      const draw = hi => {
        let b = ""; const xs = i => pad + i * (w + gap), y1 = pad, y2 = pad + rowH + 8;
        ["〈첫째〉", "〈둘째〉", "〈셋째〉"].forEach((c, i) => { b += cell(xs(i), y1, c, fig(i), GIVEN); if (i < 2) b += conn(xs(i) + w + 6, xs(i + 1) - 6, y1 + capH + w / 2, false); });
        b += conn(pad - 4, pad + gap - 10, y2 + capH + w / 2, false);
        b += cell(pad + gap, y2, "〈넷째〉", fig(3), GIVEN) + conn(pad + gap + w + 6, pad + 2 * gap + w - 6, y2 + capH + w / 2, false);
        b += cell(pad + 2 * gap + w, y2, "〈다섯째〉", fig(4), GIVEN) + conn(pad + 2 * gap + 2 * w + 6, pad + 3 * gap + 2 * w - 6, y2 + capH + w / 2, true);
        b += cell(pad + 3 * gap + 2 * w, y2, "〈30째〉", hi ? fig(29) : null, ANS);
        return mk(Math.max(W, pad * 2 + 3 * gap + 3 * w), H, "첫째부터 다섯째까지 도형이 돌아가고 30째 칸이 비어 있는 그림", b);
      };
      return {
        prompt: `일정한 규칙으로 도형을 움직인 것이다. 30째에 올 알맞은 도형을 그려 보아라.<br>${draw(false)}`,
        answer: DONE, answerVisual: draw(true),
        solution: "30째에 올 도형을 구합니다. 한 번 움직일 때마다 도형을 시계 반대 방향으로 90°만큼 돌립니다. 4번 돌리면 처음 모양이 되므로 4개마다 같은 모양이 되풀이됩니다. 30째 도형은 첫째 도형을 29번 돌린 모양입니다. 29를 4로 나누면 몫이 7이고 나머지가 1이므로 1번 돌린 모양과 같습니다. 따라서 30째 도형은 둘째 도형과 같으므로 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 24 ===== */
  data.push({ n: 24, name: "뒤집고 돌린 뒤의 모양 그리기", page: 118, keyPage: 63, draw: true, variants: [{}],
    make: () => {
      const cells = rows([".....", "...#.", ".#.##", ".###.", "....."]), ans = moveCells(cells, rep("H", 5).concat(rep("R180", 9)), 5);
      return {
        prompt: `도형을 왼쪽으로 5번 뒤집고 시계 방향으로 180°만큼 9번 돌린 모양을 그려 보아라.<br>${pair({ l: [C(cells, GIVEN)], dots: true, aria: "왼쪽에 도형이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [C(ans, ANS)], aria: "왼쪽으로 5번 뒤집고 180°씩 9번 돌린 모양" }),
        solution: "움직인 모양을 구합니다. 왼쪽으로 5번 뒤집은 것은 홀수 번이므로 한 번 뒤집은 것과 같습니다. 시계 방향으로 180°만큼 9번 돌린 것도 홀수 번이므로 한 번 돌린 것과 같습니다. 왼쪽으로 한 번 뒤집은 뒤 180°만큼 돌리면 위쪽으로 한 번 뒤집은 것과 같습니다. 따라서 도형을 위쪽으로 뒤집은 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 25 ===== */
  data.push({ n: 25, name: "규칙에 따라 움직인 숫자 4의 빈 곳 채우기", page: 119, keyPage: 64, draw: true, variants: [{}],
    make: () => {
      const s = 54, pad = 6, gap = 24;
      const four = (x, y, op) => {
        const g = `<path d='M33 7L10 33H42M33 7V46' fill='none' stroke='${INK}' stroke-width='6' stroke-linejoin='miter'/>`, c = s / 2;
        const t = op === "R180" ? `rotate(180 ${c} ${c})` : op === "V" ? `translate(0 ${s}) scale(1 -1)` : op === "H" ? `translate(${s} 0) scale(-1 1)` : "";
        return `<g transform='translate(${x} ${y})'><rect x='0' y='0' width='${s}' height='${s}' fill='#fff' stroke='${INK}' stroke-width='1.4'/><g transform='${t}' ${""}>${g}</g></g>`;
      };
      const states = ["", "R180", "V", "H", "", "R180"];
      const draw = fill => { let b = ""; states.forEach((op, i) => { const x = pad + i * (s + gap); b += i === 5 && !fill ? `<rect x='${x}' y='${pad}' width='${s}' height='${s}' fill='#fff' stroke='${INK}' stroke-width='1.4'/>` : four(x, pad, op); if (i < 5) b += conn(x + s + 3, x + s + gap - 2, pad + s / 2, false); }); return mk(pad * 2 + 6 * s + 5 * gap, pad * 2 + s, "숫자 4가 규칙에 따라 움직이는 여섯 칸 중 마지막 칸이 비어 있는 그림", b); };
      return {
        prompt: `일정한 규칙으로 움직인 모양을 그린 것이다. 빈 곳에 알맞은 모양을 그려 보아라.<br>${draw(false)}`,
        answer: DONE, answerVisual: draw(true),
        solution: "빈 곳에 알맞은 모양을 구합니다. 첫째 4를 180°만큼 돌리면 둘째 모양이 됩니다. 둘째 모양을 오른쪽으로 뒤집으면 셋째 모양이 되고, 셋째 모양을 180°만큼 돌리면 넷째 모양이 됩니다. 넷째 모양을 오른쪽으로 뒤집으면 다섯째 모양이 되어 첫째와 같아집니다. 그러므로 180°만큼 돌리기와 오른쪽으로 뒤집기를 번갈아 합니다. 다섯째 모양을 180°만큼 돌리면 여섯째 모양이므로 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 26 ===== */
  const FIRST26 = { H: "오른쪽으로 뒤집고", V: "위쪽으로 뒤집고", R90: "시계 방향으로 90°만큼 돌리고", L90: "시계 반대 방향으로 90°만큼 돌리고", R180: "시계 방향으로 180°만큼 돌리고" };
  const LAST26 = { H: "오른쪽으로 뒤집은", V: "위쪽으로 뒤집은", R90: "시계 방향으로 90°만큼 돌린", L90: "시계 반대 방향으로 90°만큼 돌린", R180: "시계 방향으로 180°만큼 돌린" };
  data.push({ n: 26, name: "움직인 도형의 색칠되는 칸의 수의 합", page: 119, keyPage: 64,
    variants: [{ r: ["##.", ".#.", ".##"], ops: ["H", "R90"] }, { r: ["##.", "#..", "#.#"], ops: ["V", "R180"] }, { r: ["###", "#..", "..#"], ops: ["R180", "H"] }, { r: [".#.", "###", "#.."], ops: ["R90", "V"] }],
    make: ({ r, ops }) => {
      const cells = rows(r), mid = moveCells(cells, [ops[0]], 3), res = moveCells(cells, ops, 3), nums = res.map(([a, b]) => a * 3 + b + 1).sort((p, q) => p - q), sum = nums.reduce((p, q) => p + q, 0), u = 46;
      const numbered = (x, y) => { let b = grid(x, y, 3, 3, u); for (let i = 0; i < 9; i++) b += txt(x + (i % 3) * u + u / 2, y + Math.floor(i / 3) * u + u / 2 + 8, String(i + 1), { s: 24 }); return b; };
      const b = panel(8, 8, 3, 3, u, [C(cells, GRAY)]) + numbered(8 + 3 * u + 50, 8);
      return {
        prompt: `왼쪽 도형을 ${FIRST26[ops[0]]} ${LAST26[ops[1]]} 도형을 오른쪽에 그리려고 한다. 이때 색칠되는 칸에 적힌 수들의 합을 구하여라.<br>${mk(8 * 2 + 6 * u + 50, 8 * 2 + 3 * u, "왼쪽은 3×3 칸에 회색 칸이 있는 도형이고 오른쪽은 1부터 9까지 수가 적힌 3×3 칸인 그림", b)}`,
        answer: String(sum),
        solution: `색칠되는 칸에 적힌 수의 합을 구합니다. 왼쪽 도형을 문제의 순서대로 움직인 모양을 오른쪽 칸에 그립니다. 색칠되는 칸에 적힌 수는 ${nums.join(", ")}입니다. 이 수들을 모두 더하면 ${nums.join("+")}=${sum}입니다. 따라서 색칠되는 칸에 적힌 수들의 합은 ${sum}입니다.`
      };
    } });

  /* ===== 27 ===== */
  data.push({ n: 27, name: "9번 뒤집고 7번 돌린 모양 그리기", page: 119, keyPage: 64, draw: true, variants: [{}],
    make: () => {
      const pts = [[0, 1], [4, 1], [4, 3], [2, 4], [2, 5], [1, 5], [1, 3], [3, 2], [0, 2]], ans = movePts(pts, rep("H", 9).concat(rep("R180", 7)), 5);
      return {
        prompt: `왼쪽 도형을 오른쪽으로 9번 뒤집은 뒤 시계 방향으로 180°만큼 7번 돌린 모양을 오른쪽에 그려 보아라.<br>${pair({ l: [P(pts, GIVEN)], dots: true, aria: "왼쪽에 도형이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], aria: "오른쪽으로 9번 뒤집고 180°씩 7번 돌린 모양" }),
        solution: "움직인 모양을 구합니다. 오른쪽으로 9번 뒤집은 것은 홀수 번이므로 한 번 뒤집은 것과 같습니다. 시계 방향으로 180°만큼 7번 돌린 것도 홀수 번이므로 한 번 돌린 것과 같습니다. 오른쪽으로 한 번 뒤집은 뒤 180°만큼 돌리면 위쪽으로 한 번 뒤집은 것과 같습니다. 따라서 도형을 위쪽으로 뒤집은 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 28 ===== */
  data.push({ n: 28, name: "돌린 뒤 뒤집은 모양에서 처음 모양 구하기", page: 119, keyPage: 64, draw: true, variants: [{}],
    make: () => {
      const moved = [[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [4, 3], [4, 4], [1, 4]], ans = movePts(moved, ["V", "R90"], 5);
      return {
        prompt: `어떤 도형을 시계 반대 방향으로 90°만큼 돌린 뒤 아래쪽으로 뒤집었더니 오른쪽 모양이 되었다. 처음 모양을 그려 보아라.<br>${pair({ r: [P(moved, GIVEN)], capL: "처음 모양", capR: "움직인 모양", dots: true, aria: "왼쪽은 빈 모눈이고 오른쪽에 움직인 모양이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "처음 모양", aria: "처음 모양" }),
        solution: "처음 모양을 구합니다. 움직인 순서의 반대로 되돌립니다. 마지막에 아래쪽으로 뒤집었으므로 오른쪽 모양을 위쪽으로 뒤집습니다. 그 앞에 시계 반대 방향으로 90°만큼 돌렸으므로 시계 방향으로 90°만큼 돌립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 29 ===== */
  data.push({ n: 29, name: "뒤집고 돌린 뒤 모양에서 처음 모양 구하기", page: 119, keyPage: 64, draw: true, variants: [{}],
    make: () => {
      const moved = [[4, 0], [0, 1], [0, 3], [4, 5]], ans = movePts(moved, ["L90", "V"], 5);
      return {
        prompt: `어떤 도형을 아래쪽으로 3번 뒤집고 시계 방향으로 90°만큼 5번 돌린 모양이 오른쪽과 같았다. 도형의 처음 모양을 그려 보아라.<br>${pair({ r: [P(moved, GIVEN)], capL: "〈처음 모양〉", capR: "〈움직인 모양〉", dots: true, aria: "왼쪽은 빈 모눈이고 오른쪽에 움직인 모양이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "〈처음 모양〉", aria: "처음 모양" }),
        solution: "처음 모양을 구합니다. 아래쪽으로 3번 뒤집은 것은 한 번 뒤집은 것과 같고, 시계 방향으로 90°만큼 5번 돌린 것은 한 번 돌린 것과 같습니다. 움직인 순서의 반대로 되돌립니다. 먼저 오른쪽 모양을 시계 반대 방향으로 90°만큼 돌립니다. 그다음 위쪽으로 뒤집습니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 30 ===== */
  data.push({ n: 30, name: "270° 3번 돌리고 3번 뒤집은 모양에서 처음 모양 구하기", page: 119, keyPage: 64, draw: true, variants: [{}],
    make: () => {
      const moved = [[3, 0], [3, 2], [5, 3], [5, 4], [3, 4], [3, 3], [0, 3], [0, 2], [1, 2]], ans = movePts(moved, ["V", "L90"], 5);
      return {
        prompt: `어떤 도형을 시계 방향으로 270°만큼 3번 돌린 뒤 아래쪽으로 3번 뒤집었더니 오른쪽 모양이 되었다. 처음 모양을 그려 보아라.<br>${pair({ r: [P(moved, GIVEN)], capL: "처음 모양", capR: "움직인 모양", dots: true, aria: "왼쪽은 빈 모눈이고 오른쪽에 움직인 모양이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "처음 모양", aria: "처음 모양" }),
        solution: "처음 모양을 구합니다. 시계 방향으로 270°만큼 3번 돌리면 모두 810°이고, 이것은 시계 방향으로 90°만큼 돌린 것과 같습니다. 아래쪽으로 3번 뒤집은 것은 한 번 뒤집은 것과 같습니다. 움직인 순서의 반대로 되돌립니다. 먼저 오른쪽 모양을 위쪽으로 뒤집고, 그다음 시계 반대 방향으로 90°만큼 돌립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 31 ===== */
  const GL0 = "Ro Lm Bo Rm To Bo Lm To Lo Rm Bm Bo Bo Rm Ro To Lm To To Ro Lm Bo Rm Ro".split(" ");
  const TH = { R: 0, T: 90, L: 180, B: 270 }, TH2 = { 0: "R", 90: "T", 180: "L", 270: "B" };
  const flipG = g => TH2[(180 - TH[g[0]] + 360) % 360] + (g[1] === "o" ? "m" : "o"), turnG = (g, k) => TH2[(TH[g[0]] + 90 * k + 360 * 4) % 360] + g[1];
  const mirrorSome = (list, idx, want) => list.map((g, i) => idx.includes(i) && g[1] === want ? flipG(g) : g);
  const GL = [
    GL0,
    mirrorSome(GL0.map(g => turnG(g, 1)), [0, 7, 14], "o"),
    mirrorSome(GL0.map(g => turnG(g, 2)), [1, 16], "m"),
    mirrorSome(GL0.map(g => turnG(g, -1)), [2, 4, 8, 11, 15, 21], "o")
  ];
  data.push({ n: 31, name: "G 모양을 돌려서 만든 모양의 개수", page: 119, keyPage: 64,
    variants: GL.map(g => ({ g })),
    make: ({ g }) => {
      const R = 12, pitch = 38, gapA = 24, glyph = (cx, cy, code) => {
        const th = TH[code[0]], dir = code[1] === "o" ? -1 : 1, end = th + dir * (360 - gapA), pt = a => [cx + R * Math.cos(a * Math.PI / 180), cy - R * Math.sin(a * Math.PI / 180)];
        const a = pt(th), steps = 30, arcPts = []; for (let k = 0; k <= steps; k++) arcPts.push(pt(th + dir * (360 - gapA) * k / steps));
        return `<path d='M${arcPts.map(q => `${r1(q[0])} ${r1(q[1])}`).join("L")}M${r1(a[0])} ${r1(a[1])}L${cx} ${cy}' fill='none' stroke='${INK}' stroke-width='3.2' stroke-linejoin='round' stroke-linecap='round'/>`;
      };
      let b = ""; g.forEach((code, i) => { b += glyph(24 + (i % 6) * pitch, 24 + Math.floor(i / 6) * pitch, code); });
      const cnt = g.filter(c => c[1] === "o").length;
      const sample = glyph(14, 14, "Ro"), head = mk(30, 30, "기준이 되는 G 모양", sample);
      return {
        prompt: `${head.replace("margin:8px auto", "margin:0 4px;display:inline-block;vertical-align:middle")}모양을 이용하여 다음 무늬를 만들었다. ${head.replace("margin:8px auto", "margin:0 4px;display:inline-block;vertical-align:middle")}모양을 돌려서 만든 모양은 모두 몇 개인지 구하여라.<br>${mk(24 * 2 + 5 * pitch, 24 * 2 + 3 * pitch, "여섯 칸 네 줄로 G 모양이 여러 방향으로 놓인 무늬", b)}`,
        answer: `${cnt}개`,
        solution: `돌려서 만든 모양의 개수를 구합니다. 돌리기를 하면 G 모양의 틈과 막대의 위치 관계는 그대로이고 방향만 달라집니다. 뒤집은 모양은 틈과 막대의 위치 관계가 거꾸로입니다. 무늬 24개 중 뒤집은 모양은 ${24 - cnt}개입니다. 따라서 돌려서 만든 모양은 24−${24 - cnt}=${cnt}(개)입니다.`
      };
    } });

  /* ===== 32 ===== */
  data.push({ n: 32, name: "270° 돌린 뒤 아래쪽으로 뒤집은 모양 그리기", page: 119, keyPage: 64, draw: true, variants: [{}],
    make: () => {
      const pts = [[1, 2], [2, 2], [2, 1], [5, 1], [2, 4], [2, 3], [1, 3]], rot = movePts(pts, rep("R90", 3), 5), flip = movePts(rot, ["V"], 5);
      const u = 26, pad = 6, w = 5 * u, x2 = pad + w + 56, W = x2 + w + pad, y2 = pad + w + 30, H = y2 + w + pad;
      const axis = `<path d='M${x2 - 6} ${pad + w + 15}H${x2 + w + 6}' fill='none' stroke='${INK}' stroke-width='1.2' stroke-dasharray='5 3'/>`;
      const draw = (r, f) => mk(W, H, "왼쪽에 도형이 그려지고 오른쪽에 위아래로 빈 모눈이 두 개 있는 그림", panel(pad, pad, 5, 5, u, [P(pts, f ? { sw: 1.3 } : GIVEN)]) + panel(x2, pad, 5, 5, u, r ? [P(rot, ANS)] : []) + axis + panel(x2, y2, 5, 5, u, f ? [P(flip, ANS)] : []) + conn(pad + w + 6, x2 - 8, pad + w / 2, false));
      return {
        prompt: `도형을 시계 방향으로 270°만큼 돌리고 아래쪽으로 뒤집었을 때의 모양을 그려 보아라.<br>${draw(false, false)}`,
        answer: DONE, answerVisual: draw(true, true),
        solution: "움직인 모양을 구합니다. 먼저 도형을 시계 방향으로 270°만큼 돌립니다. 시계 방향으로 270°는 시계 반대 방향으로 90°와 같습니다. 돌린 모양을 아래쪽으로 뒤집으면 위와 아래가 서로 바뀝니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 33·34·35 공통: 여러 번 움직인 모양과 같은 한 번의 움직임 ===== */
  const W2 = { H: "오른쪽으로 뒤집은", V: "위쪽으로 뒤집은", R90: "시계 방향으로 90°만큼 돌린", L90: "시계 반대 방향으로 90°만큼 돌린", R180: "시계 방향으로 180°만큼 돌린" };
  // step: {t:"H"|"V"|"R90"|"L90"|"R180"|"S", k, label, ccw}
  const stepOps = steps => steps.flatMap(s => s.t === "S" ? [] : rep(s.t, s.k));
  const stepSolution = steps => {
    const eff = [], out = [];
    for (const s of steps) {
      if (s.t === "S") { out.push("밀기는 모양을 바꾸지 않습니다."); continue; }
      if (s.t === "H" || s.t === "V") { const odd = s.k % 2 === 1, w = s.t === "H" ? "오른쪽(왼쪽)" : "위쪽(아래쪽)"; out.push(odd ? `${w}으로 ${s.k}번 뒤집은 것은 홀수 번이므로 한 번 뒤집은 것과 같습니다.` : `${w}으로 ${s.k}번 뒤집은 것은 짝수 번이므로 처음 모양과 같습니다.`); if (odd) eff.push(s.t); }
      else {
        const deg = s.t === "R180" ? 180 : 90, cw = !(s.ccw || s.t === "L90"), tot = deg * s.k, rem = tot % 360, kind = cw ? "시계" : "시계 반대";
        out.push(`${kind} 방향으로 ${deg}°만큼 ${s.k}번 돌리면 ${deg}°×${s.k}=${tot}°이므로 ${rem === 0 ? "처음 모양과 같습니다" : `${kind} 방향으로 ${rem}°만큼 돌린 것과 같습니다`}.`);
        if (rem) eff.push(rem === 180 ? "R180" : (cw === (rem === 90) ? "R90" : "L90"));
      }
    }
    return { out, eff };
  };
  const solve3 = steps => {
    const net = netOf(stepOps(steps)), { out, eff } = stepSolution(steps);
    return { net, solution: `한 번 움직인 방법을 구합니다. ${out.join(" ")} ${eff.length >= 2 ? `${eff.map(e => W2[e]).join(" 뒤 ")} 모양은 ${W2[net]} 모양과 같습니다. ` : ""}따라서 한 번 움직인 방법은 ${NET_SHORT[net]}입니다.` };
  };
  const side = (text, svg) => `<div style='display:flex;flex-wrap:wrap;gap:14px;align-items:center'><div style='flex:1 1 230px'>${text}</div><div style='flex:0 0 auto'>${svg.replace(/width:min\(100%,(\d+)px\)/, "width:$1px;max-width:100%").replace("margin:8px auto", "margin:0")}</div></div>`;

  /* ===== 33 ===== */
  const PEN = [[[2, 0], [5, 2], [4, 4], [2, 4], [1, 2]], [[0, 4], [2, 0], [5, 1], [5, 5], [0, 5]], [[1, 1], [4, 2], [3, 4], [2, 4], [2, 2]], [[0, 4], [1, 1], [2, 2], [3, 0], [4, 4]]];
  const V33 = [
    { pts: PEN[0], steps: [{ t: "H", k: 5, label: "왼쪽으로 5번 뒤집고" }, { t: "V", k: 3, label: "아래쪽으로 3번 뒤집은" }] },
    { pts: PEN[1], steps: [{ t: "H", k: 7, label: "오른쪽으로 7번 뒤집고" }, { t: "V", k: 4, label: "위쪽으로 4번 뒤집은" }] },
    { pts: PEN[2], steps: [{ t: "V", k: 5, label: "아래쪽으로 5번 뒤집고" }, { t: "H", k: 4, label: "왼쪽으로 4번 뒤집은" }] },
    { pts: PEN[3], steps: [{ t: "R90", k: 3, label: "시계 방향으로 90°만큼 3번 돌리고" }, { t: "R180", k: 2, label: "시계 방향으로 180°만큼 2번 돌린" }] }
  ];
  data.push({ n: 33, name: "여러 번 뒤집거나 돌린 모양과 같은 한 번의 움직임(1)", page: 120, keyPage: 65, variants: V33,
    make: ({ pts, steps }) => {
      const sv = one({ N: 5, u: 28, figs: [P(pts, GIVEN)], aria: "오각형 모양의 도형이 그려진 모눈" }), { net, solution } = solve3(steps);
      return { prompt: side(`오른쪽 도형을 ${steps.map(s => s.label).join(" ")} 도형은 오른쪽 도형을 한 번 움직였을 때의 도형과 모양이 같다. 한 번 움직인 방법을 써라.`, sv), answer: NET_ANS[net], solution };
    } });

  /* ===== 34 ===== */
  const R34 = [rows(["...##", "####.", "...#.", ".###.", "...#."]), rows([".#...", ".#..#", ".####", "....#", "#####"]), rows([".####", ".#..#", ".#..#", "###.#", "....#"]), rows(["...#.", "...#.", ".####", ".#.#.", ".#.#."])];
  const V34 = [
    { cells: R34[0], steps: [{ t: "H", k: 5, label: "오른쪽으로 5번 뒤집은 뒤" }, { t: "V", k: 1, label: "위쪽으로 뒤집은" }] },
    { cells: R34[1], steps: [{ t: "V", k: 3, label: "위쪽으로 3번 뒤집은 뒤" }, { t: "S", k: 0, label: "오른쪽으로 8번 민" }] },
    { cells: R34[2], steps: [{ t: "R180", k: 4, label: "시계 방향으로 180°만큼 4번 돌린 뒤" }, { t: "H", k: 3, label: "오른쪽으로 3번 뒤집은" }] },
    { cells: R34[3], steps: [{ t: "L90", k: 5, label: "시계 반대 방향으로 90°만큼 5번 돌린 뒤" }, { t: "L90", k: 2, label: "시계 반대 방향으로 90°만큼 2번 더 돌린" }] }
  ];
  data.push({ n: 34, name: "여러 번 뒤집거나 돌린 모양과 같은 한 번의 움직임(2)", page: 120, keyPage: 65, variants: V34,
    make: ({ cells, steps }) => {
      const sv = one({ N: 5, u: 28, figs: [C(cells, GIVEN)], aria: "칸으로 이루어진 도형이 그려진 모눈" }), { net, solution } = solve3(steps);
      return { prompt: side(`오른쪽 도형을 ${steps.map(s => s.label).join(" ")} 모양은 오른쪽 도형을 어떤 방법으로 한 번 움직인 모양과 같은지 써라.`, sv), answer: NET_ANS[net], solution };
    } });

  /* ===== 35 ===== */
  const R35 = [rows([".#...", ".#..#", ".####", "....#", "#####"]), rows(["...##", "####.", "...#.", ".###.", "...#."]), rows([".....", "...#.", ".#.##", ".###.", "....."]), rows([".##..", "####.", ".#...", ".####", "....#"])];
  const V35 = [
    { cells: R35[0], steps: [{ t: "R180", k: 3, ccw: true, label: "시계 반대 방향으로 180°만큼 3번 돌린 뒤" }, { t: "V", k: 7, label: "아래쪽으로 7번 뒤집고" }, { t: "S", k: 0, label: "오른쪽으로 10번 밀었을 때의" }] },
    { cells: R35[1], steps: [{ t: "L90", k: 5, label: "시계 반대 방향으로 90°만큼 5번 돌린 뒤" }, { t: "V", k: 4, label: "아래쪽으로 4번 뒤집고" }, { t: "S", k: 0, label: "왼쪽으로 3번 밀었을 때의" }] },
    { cells: R35[2], steps: [{ t: "H", k: 4, label: "오른쪽으로 4번 뒤집은 뒤" }, { t: "R180", k: 3, label: "시계 방향으로 180°만큼 3번 돌리고" }, { t: "S", k: 0, label: "위쪽으로 6번 밀었을 때의" }] },
    { cells: R35[3], steps: [{ t: "V", k: 3, label: "위쪽으로 3번 뒤집은 뒤" }, { t: "R90", k: 4, label: "시계 방향으로 90°만큼 4번 돌리고" }, { t: "S", k: 0, label: "오른쪽으로 7번 밀었을 때의" }] }
  ];
  data.push({ n: 35, name: "여러 번 돌리고 뒤집고 민 모양과 같은 한 번의 움직임", page: 120, keyPage: 65, variants: V35,
    make: ({ cells, steps }) => {
      const sv = one({ N: 5, u: 28, figs: [C(cells, GIVEN)], aria: "칸으로 이루어진 도형이 그려진 모눈" }), { net, solution } = solve3(steps);
      return { prompt: side(`오른쪽 도형을 ${steps.map(s => s.label).join(" ")} 모양은 오른쪽 도형을 어떤 방법으로 한 번 움직인 모양과 같은지 써라.`, sv), answer: NET_ANS[net], solution };
    } });

  /* ===== 36 ===== */
  data.push({ n: 36, name: "16번 뒤집고 10번 돌린 모양에서 처음 모양 구하기", page: 120, keyPage: 65, draw: true, variants: [{}],
    make: () => {
      const moved = [[2, 1], [3, 1], [3, 3], [4, 4], [1, 3]], ans = movePts(moved, ["R180"], 5);
      return {
        prompt: `어떤 도형을 16번 뒤집은 뒤 시계 반대 방향으로 90°만큼 10번 돌렸더니 오른쪽과 같은 모양이 되었다. 처음 모양을 그려 보아라.<br>${pair({ r: [P(moved, GIVEN)], capL: "처음 모양", capR: "움직인 모양", aria: "왼쪽은 빈 모눈이고 오른쪽에 움직인 모양이 그려진 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], cap: "처음 모양", aria: "처음 모양" }),
        solution: "처음 모양을 구합니다. 16번 뒤집은 것은 짝수 번이므로 처음 모양과 같습니다. 시계 반대 방향으로 90°만큼 10번 돌리면 90°×10=900°이고, 900°는 360°를 2번 돌고 180°를 더 돌린 것과 같습니다. 그러므로 처음 모양을 180°만큼 돌린 것이 오른쪽 모양입니다. 오른쪽 모양을 180°만큼 돌리면 처음 모양이 되므로 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 37 ===== */
  data.push({ n: 37, name: "규칙에 따라 움직인 열째 도형", page: 120, keyPage: 65, draw: true, variants: [{}],
    make: () => {
      const f = [rows([".#..", ".###", ".#.#", ".#.#"])]; f.push(moveCells(f[0], ["V"], 4)); f.push(moveCells(f[1], ["H"], 4)); f.push(moveCells(f[2], ["V"], 4)); f.push(moveCells(f[3], ["H"], 4)); f.push(moveCells(f[4], ["V"], 4));
      const tenth = f[1];
      const u = 22, w = 4 * u, gap = 26, pad = 6, capH = 14, W = pad * 2 + 4 * w + 3 * gap, rowH = w, H = pad * 2 + 2 * rowH + 20 + capH;
      const draw = hi => {
        let b = ""; const y1 = pad, y2 = pad + rowH + 20;
        for (let i = 0; i < 4; i++) { const x = pad + i * (w + gap); b += panel(x, y1, 4, 4, u, [C(f[i], GRAY)]); if (i < 3) b += conn(x + w + 3, x + w + gap - 2, y1 + w / 2, false); }
        b += conn(pad - 2, pad + gap - 6, y2 + w / 2, false);
        const x5 = pad + gap, x6 = x5 + w + gap, x10 = x6 + w + 2 * gap + 18;
        b += panel(x5, y2, 4, 4, u, [C(f[4], GRAY)]) + conn(x5 + w + 3, x6 - 3, y2 + w / 2, false) + panel(x6, y2, 4, 4, u, [C(f[5], GRAY)]) + conn(x6 + w + 3, x10 - 3, y2 + w / 2, true);
        b += txt(x10 + w / 2, y2 - 4, "열째", { s: 11 }) + panel(x10, y2, 4, 4, u, hi ? [C(tenth, ANS)] : []);
        return mk(W, H, "규칙에 따라 도형이 움직이는 여섯 칸과 열째 빈 칸이 있는 그림", b);
      };
      return {
        prompt: `규칙에 따라 도형을 움직인 것이다. 열째에 알맞은 도형을 그려 보아라.<br>${draw(false)}`,
        answer: DONE, answerVisual: draw(true),
        solution: "열째에 알맞은 도형을 구합니다. 첫째 도형을 위쪽으로 뒤집으면 둘째 도형이 되고, 둘째 도형을 오른쪽으로 뒤집으면 셋째 도형이 됩니다. 이렇게 위쪽으로 뒤집기와 오른쪽으로 뒤집기를 번갈아 하면 다섯째 도형은 첫째 도형과 같아집니다. 그러므로 4개마다 같은 모양이 되풀이됩니다. 열째 도형은 10을 4로 나눈 나머지가 2이므로 둘째 도형과 같습니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 38 ===== */
  data.push({ n: 38, name: "잘못 뒤집고 돌린 도형에서 바르게 움직인 모양 구하기", page: 120, keyPage: 65, draw: true, variants: [{}],
    make: () => {
      const wrong = rows(["...#.", "...#.", ".####", ".#.#.", ".#.#."]), ans = moveCells(wrong, ["L90", "H", "H", "L90"], 5);
      return {
        prompt: `어떤 도형을 오른쪽으로 뒤집은 뒤 시계 반대 방향으로 90°만큼 돌려야 할 것을 잘못하여 오른쪽으로 뒤집은 뒤 시계 방향으로 90°만큼 돌렸더니 왼쪽 도형이 되었다. 바르게 움직였을 때의 도형을 오른쪽에 그려 보아라.<br>${pair({ l: [C(wrong, GIVEN)], capL: "잘못 움직인 도형", capR: "바르게 움직였을 때의 도형", aria: "왼쪽에 잘못 움직인 도형이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [C(ans, ANS)], cap: "바르게 움직였을 때의 도형", aria: "바르게 움직였을 때의 도형" }),
        solution: "바르게 움직였을 때의 도형을 구합니다. 왼쪽 도형은 처음 도형을 오른쪽으로 뒤집은 뒤 시계 방향으로 90°만큼 돌린 것입니다. 왼쪽 도형을 시계 반대 방향으로 90°만큼 돌린 뒤 오른쪽으로 뒤집으면 처음 도형이 됩니다. 바르게 움직인 것은 처음 도형을 오른쪽으로 뒤집은 뒤 시계 반대 방향으로 90°만큼 돌린 것입니다. 이것은 왼쪽 도형을 시계 반대 방향으로 90°씩 두 번, 즉 180°만큼 돌린 것과 같습니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ===== 39 ===== */
  data.push({ n: 39, name: "3번 뒤집고 3번 돌린 모양 그리기", page: 120, keyPage: 65, draw: true, variants: [{}],
    make: () => {
      const pts = [[0, 4], [1, 1], [2, 2], [3, 0], [4, 4]], ans = movePts(pts, rep("V", 3).concat(rep("R90", 3)), 5);
      return {
        prompt: `도형을 위쪽으로 3번 뒤집은 뒤 시계 방향으로 90°만큼 3번 돌렸을 때의 도형을 그려 보아라.<br>${pair({ l: [P(pts, GIVEN)], dots: true, aria: "왼쪽에 산 모양 도형이 그려지고 오른쪽은 빈 모눈인 그림" })}`,
        answer: DONE,
        answerVisual: one({ figs: [P(ans, ANS)], aria: "위쪽으로 3번 뒤집고 90°씩 3번 돌린 도형" }),
        solution: "움직인 도형을 구합니다. 위쪽으로 3번 뒤집은 것은 홀수 번이므로 한 번 뒤집은 것과 같습니다. 시계 방향으로 90°만큼 3번 돌리면 270°이므로 시계 반대 방향으로 90°만큼 돌린 것과 같습니다. 먼저 도형을 위쪽으로 뒤집고 그 모양을 시계 방향으로 270°만큼 돌립니다. 따라서 정답 그림과 같이 그립니다."
      };
    } });

  /* ---------- 등록: 기존 파일들과 같은 방식 ---------- */
  const custom = new Map(), types = [];
  for (const item of data) {
    const id = `4-1s-u4-practice-${item.n}-original`;
    if (unit.subunits.flatMap(g => g.types).some(t => t.id === id)) continue;
    const pools = item.variants.map(v => item.make(v));
    const type = { id, number: item.n, typeNumber: item.n, book: "silryeok", sourceTier: "silryeok", name: item.name, label: item.name, sourceItemId: id, sourceItemLabel: `확인학습 ${item.n}번`, sourceSection: "practice", sourcePdfPage: item.page, sourcePrintedPage: item.page, sourceVerified: true, publisherKeyVerified: item.publisherKeyVerified !== false, sourceMeta: { answerPdfPage: item.keyPage, questionNumber: item.n, matchBasis: `본책 ${item.page}쪽·답지 PDF ${item.keyPage}쪽 직접 대조` }, generatorKey: "silryeok41MovePracticeA", generationMode: "fixed-verified-pool", implementationStatus: "fixed-verified-pool", reviewLocked: false, reviewReason: item.reviewReason || `실력 본책 ${item.page}쪽 원문과 답지 PDF ${item.keyPage}쪽을 대조하고 이동 결과를 좌표로 독립 계산해 답지 그림과 맞췄습니다.`, difficultyBand: 0, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length, sameForAllDifficulties: true, automaticGrading: !item.draw, answerVisualRequired: !!item.draw, answerVisualStatus: item.draw ? "verified" : "not-required", independentAnswerVerified: true };
    types.push(type); custom.set(id, { type, pools });
  }
  if (types.length) { const group = unit.subunits.find(x => x.name === "확인학습"); if (group) group.types.push(...types); else unit.subunits.push({ id: `${unit.id}-practice`, number: unit.subunits.length + 1, name: "확인학습", types }); }
  const oldKey = engine.generatorKey.bind(engine), oldGenerate = engine.generate.bind(engine);
  engine.generatorKey = type => { const row = custom.get(type?.id); if (!row) return oldKey(type); return type.sourceItemId === row.type.sourceItemId && type.generatorKey === row.type.generatorKey && type.sourceVerified === true && !type.reviewLocked ? row.type.generatorKey : ""; };
  engine.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => { const row = custom.get(type?.id); if (!row) return oldGenerate(type, levelRank, difficultyOffset, seed, variant); if (!engine.generatorKey(type)) return null; const index = ((Number(variant) || 0) % row.pools.length + row.pools.length) % row.pools.length; return { ...row.pools[index], typeId: row.type.id, sourceItemId: row.type.sourceItemId, sourceExact: index === 0, publisherAnswerVerified: row.type.publisherKeyVerified && index === 0, officialAnswerVerified: row.type.publisherKeyVerified && index === 0, independentAnswerVerified: true, generationMode: "fixed-verified-pool", verifiedPoolIndex: index, verifiedVariantCount: row.pools.length, verifiedVariantTarget: row.pools.length }; };
  window.HSE_SILRYEOK41_MOVE_A = data.map(d => ({ n: d.n, name: d.name, variants: d.variants.length }));
})();
