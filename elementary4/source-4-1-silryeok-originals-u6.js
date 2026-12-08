// 2026-12-07: 4-1 실력 6단원 교재 원문. 심화 생성기를 빌려 쓰는 실력 유형의 「교재 문제」(어드바이저)에 쓴다.
// 문제은행의 난이도 생성은 그대로 두고, 원문 id(sourceItemId)별 { prompt, answer, solution, answerVisual? }만 담는다.
(function (root) {
  "use strict";
  // 그림·표는 문제은행 CSS 없이도 보이도록 SVG 속성·inline style만 쓴다(흑백).
  const p = s => `<p style="margin:0 0 8px">${s}</p>`;
  const center = s => `<p style="margin:8px 0;text-align:center">${s}</p>`;
  const frac = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}" style="display:inline-grid;grid-template-rows:auto auto;vertical-align:middle;text-align:center;line-height:1.2;margin:0 .1em;white-space:nowrap"><span style="border-bottom:1.35px solid currentColor;padding:0 .15em">${n}</span><span style="padding:0 .15em">${d}</span></span>`;
  const side = (text, fig, w, basis) => `<div style="display:flex;flex-wrap:wrap;align-items:flex-start;gap:8px 16px"><div style="flex:1 1 ${basis || 250}px;min-width:0">${text}</div><div style="flex:0 1 ${w}px;min-width:0;max-width:100%;margin:0 auto">${fig}</div></div>`;
  const svg = (w, h, label, body) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="display:block;width:${w}px;max-width:100%;height:auto;margin:4px auto">${body}</svg>`;
  const T = (x, y, s, size) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" fill="#111" stroke="none" style="font-size:${size || 14}px;font-family:inherit">${s}</text>`;
  const L = (x1, y1, x2, y2, w, extra) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="${w || 1.3}"${extra || ""}/>`;
  const R = (x, y, w, h, fill, sw) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill || "none"}" stroke="#111" stroke-width="${sw === undefined ? 1 : sw}"/>`;
  const C = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#222" stroke="none"/>`;
  const dots = (x, y, n, gap, r) => Array.from({ length: n }, (_, i) => C(x + i * gap, y, r || 1.6)).join("");
  const num = v => Math.round(v * 10) / 10;
  const framed = (inner, extra) => `<div style="width:max-content;max-width:100%;box-sizing:border-box;margin:10px auto;padding:8px 18px;border:1px solid #222;${extra || ""}">${inner}</div>`;
  const grid = (items, cols) => `<div style="display:grid;grid-template-columns:repeat(${cols},auto);justify-content:center;gap:4px 26px;text-align:left;white-space:nowrap">${items.map(v => `<span>${v}</span>`).join("")}</div>`;

  // 달력(날짜 빈칸). shaded: [날짜 줄(0~4), 요일 칸(0~6)] 목록, thick: [줄, 칸, 줄 수, 칸 수]
  function calendar(month, shaded, thick) {
    const cw = 42, rh = 30, x0 = 4, y0 = 26, hh = 28;
    let s = T(x0 + cw * 3.5, 13, month, 15);
    s += R(x0, y0, cw * 7, hh, "#dcdcdc");
    "일월화수목금토".split("").forEach((d, i) => { s += L(x0 + cw * i, y0, x0 + cw * i, y0 + hh, 1) + T(x0 + cw * (i + .5), y0 + hh / 2, d, 14); });
    for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
      const on = shaded.some(q => q[0] === r && q[1] === c);
      s += R(x0 + cw * c, y0 + hh + rh * r, cw, rh, on ? "#bbbbbb" : "none");
    }
    if (thick) s += R(x0 + cw * thick[1], y0 + hh + rh * thick[0], cw * thick[3], rh * thick[2], "none", 2.8);
    return svg(cw * 7 + 8, y0 + hh + rh * 5 + 4, `날짜가 비어 있는 ${month} 달력`, s);
  }

  // 예제 3-1의 보기 계산
  function pairSum() {
    const x = k => 52 + 19 * k;
    let s = "1+2+3+4+5".split("").map((c, k) => T(x(k), 16, c, 19)).join("");
    s += "5+4+3+2+1".split("").map((c, k) => T(x(k), 46, c, 19)).join("");
    s += T(12, 46, "+", 19) + `<path d="M26 32 Q37 46 26 60" fill="none" stroke="#111" stroke-width="1.3"/>`;
    s += L(32, 62, x(8) + 16, 62, 1.3);
    s += ["6", "+", "6", "+", "6", "+", "6", "+", "6", "=", "6", "×", "5", "=", "3", "0"].map((c, k) => T(x(k) - (k === 15 ? 7 : 0), 80, c, 19)).join("");
    return svg(348, 94, "1+2+3+4+5와 5+4+3+2+1을 더하면 6+6+6+6+6=6×5=30", s);
  }

  // 예제 3-4의 수 배열표(per: 한 줄의 칸 수, last: 마지막 수)
  function numberTable(per, last) {
    const cw = 38, rh = 26, x0 = 3, y0 = 3;
    let s = "";
    [0, 1, 2, 3, 4, 5, null].map(i => i === null ? null : i * per).concat(last - per).forEach((base, r) => {
      for (let c = 0; c < per; c++) {
        s += R(x0 + cw * c, y0 + rh * r, cw, rh, "none", .9);
        const cx = x0 + cw * (c + .5), cy = y0 + rh * (r + .5);
        s += base === null ? [-7, -2.3, 2.3, 7].map(d => C(cx, num(cy + d), 1)).join("") : T(cx, cy, base + c + 1, 12.5);
      }
    });
    s += R(x0 + cw, y0 + rh, cw * 3, rh * 3, "none", 2.8);
    const boxed = [1, 2, 3].flatMap(r => [2, 3, 4].map(c => r * per + c)).join(", ");
    return svg(cw * per + 6, rh * 8 + 6, `1부터 ${last}까지 한 줄에 ${per}개씩 쓴 표. ${boxed}을 굵은 테두리로 묶음`, s);
  }

  // Mission 2: 수 삼각형과 비스듬한 점선 화살표
  function pascal() {
    const k = .85, X = x => num((x - 424) * k), Y = y => num((y - 72) * k);
    const rows = [["1"], ["1", "1"], ["1", "2", "1"], ["1", "3", "3", "1"], ["1", "4", "6", "4", "1"], ["1", "5", "10", "10", "5", "1"]];
    const xs = [498, 553, 610, 665, 721, 777], ys = [125, 182, 238, 293, 348, 403];
    const nums = [];
    rows.forEach((row, r) => row.forEach((v, c) => nums.push([X(xs[c]), Y(ys[r]), v])));
    const arrows = [[453, 171, 522, 99, 529, 85], [455, 226, 549, 128, 558, 114], [456, 281, 577, 156, 589, 143], [458, 336, 604, 185, 617, 171], [459, 392, 632, 213, 644, 199], [461, 447, 662, 242, 674, 228]];
    let s = "";
    arrows.forEach((a, i) => {
      const x1 = X(a[0]), y1 = Y(a[1]), x2 = X(a[2]), y2 = Y(a[3]), len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
      // 숫자 둘레는 선을 끊어 글자와 겹치지 않게 한다.
      const gaps = nums.map(n => {
        const t = (n[0] - x1) * ux + (n[1] - y1) * uy, off = Math.abs((n[0] - x1) * uy - (n[1] - y1) * ux), r = 10;
        return off < r ? [t - Math.sqrt(r * r - off * off), t + Math.sqrt(r * r - off * off)] : null;
      }).filter(g => g && g[1] > 0 && g[0] < len).sort((m, n) => m[0] - n[0]);
      let from = 0;
      gaps.concat([[len - 6, len]]).forEach(g => {
        const to = Math.min(g[0], len - 6);
        if (to - from > 1.5) s += L(num(x1 + ux * from), num(y1 + uy * from), num(x1 + ux * to), num(y1 + uy * to), 1.1, ' stroke-dasharray="4 2.5"');
        from = Math.max(from, g[1]);
      });
      const bx = x2 - ux * 8, by = y2 - uy * 8;
      s += `<polygon points="${x2},${y2} ${num(bx - uy * 3.4)},${num(by + ux * 3.4)} ${num(bx + uy * 3.4)},${num(by - ux * 3.4)}" fill="#222" stroke="none"/>`;
      s += T(X(a[4]), Y(a[5]), [1, 1, 2, 3, 5, 8][i], 14);
      s += T(X(440), Y(ys[1] + 55.3 * i), "①②③④⑤⑥"[i], 16);
    });
    s += nums.map(n => T(n[0], n[1], n[2], 14)).join("");
    s += [-6, 0, 6].map(d => C(X(610), num(Y(460) + d), 1.3)).join("");
    return svg(314, 346, "왼쪽을 맞춘 수 삼각형 1 / 1 1 / 1 2 1 / 1 3 3 1 / 1 4 6 4 1 / 1 5 10 10 5 1. 화살표 ①부터 ⑥까지의 합은 1, 1, 2, 3, 5, 8", s);
  }

  // Mission 3: 행·열 표
  function timesTable(last) {
    const cw = 36, rh = 28, x0 = 36, y0 = 24;
    let s = "";
    for (let i = 0; i < 5; i++) s += T(x0 + cw * (i + .5), 11, `${i + 1}열`, 13) + T(17, y0 + rh * (i + .5), `${i + 1}행`, 13);
    for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
      const cx = x0 + cw * (c + .5), cy = y0 + rh * (r + .5);
      s += R(x0 + cw * c, y0 + rh * r, cw, rh, "none", 1);
      if (r < 5 && c < 5) s += T(cx, cy, (r + 1) * (c + 1), 14);
      if (r < 5 && c === 5) s += dots(cx - 5, cy, 3, 5, 1.2);
      if (r === 5 && c < 5) s += [-6, 0, 6].map(d => C(cx, cy + d, 1.2)).join("");
      if (r === 6 && c === 6) s += T(cx, cy, last || 121, 14);
    }
    return svg(x0 + cw * 7 + 4, y0 + rh * 7 + 4, `행의 번호와 열의 번호를 곱한 수를 쓴 표. 오른쪽 아래 마지막 칸은 ${last || 121}`, s);
  }

  // 성냥개비 상자 2개(개념탐구 5, Mission 5)
  function boxes() {
    const k = .48, X = x => num((x - 105) * k), Y = y => num((y - 52) * k);
    const A = [128, 380], B = [316, 383], Cc = [503, 383], D = [128, 202], E = [316, 200], F = [507, 200];
    const G = [236, 260], H = [420, 261], I = [626, 262], J = [242, 76], K = [424, 75], M = [624, 76];
    const sticks = [[G, H], [H, I], [J, K], [K, M], [G, J], [H, K], [I, M], [A, G], [B, H], [Cc, I], [D, J], [E, K], [F, M], [A, B], [B, Cc], [D, E], [E, F], [A, D], [B, E], [Cc, F]];
    let s = sticks.map(q => {
      const at = `x1="${X(q[0][0])}" y1="${Y(q[0][1])}" x2="${X(q[1][0])}" y2="${Y(q[1][1])}"`;
      return `<line ${at} stroke="#333" stroke-width="5"/><line ${at} stroke="#d4d4d4" stroke-width="2.4"/>`;
    }).join("");
    // [x, y, 가로로 놓인 머리면 1]
    const heads = [[133, 377, 0], [295, 384, 1], [480, 383, 1], [128, 207, 0], [294, 197, 1], [488, 197, 1], [316, 222, 0], [504, 222, 0], [243, 76, 0], [409, 76, 1], [437, 73, 0], [600, 76, 1], [622, 74, 0], [628, 103, 0], [236, 250, 0], [393, 262, 1], [421, 251, 0], [585, 264, 1], [627, 262, 0]];
    s += heads.map(h => `<ellipse cx="${X(h[0])}" cy="${Y(h[1])}" rx="${h[2] ? 8.4 : 6.4}" ry="${h[2] ? 6.2 : 7.6}" fill="#bbbbbb" stroke="#333" stroke-width="1"/>`).join("");
    s += dots(X(712), Y(200), 3, 17, 4.2);
    return svg(332, 171, "성냥개비로 만든 상자 모양 2개를 옆으로 이어 붙인 그림과 줄임표", s);
  }

  // 예제 5-1: 동전(a=작은 동전, b=큰 동전)
  function coins(small, large) {
    small = small || 50; large = large || 100;
    const groups = [["a"], ["ba", "bb"], ["aba", "abb", "aaa"], ["baba", "babb", "baaa", "bbbb"]];
    const names = ["첫째", "둘째", "셋째", "넷째"], gap = 36, mid = 104;
    let s = "", x = 14;
    groups.forEach((g, i) => {
      const n = g.length, y0 = mid - gap * n / 2;
      s += T(x + gap * n / 2, 12, names[i], 14);
      g.forEach((row, r) => row.split("").forEach((c, col) => {
        const cx = x + gap * (col + .5), cy = y0 + gap * (r + .5), big = c === "b", rr = big ? 16.5 : 13;
        s += `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="#e4e4e4" stroke="#222" stroke-width="1.4"/><circle cx="${cx}" cy="${cy}" r="${num(rr - 2.2)}" fill="none" stroke="#999999" stroke-width=".8"/>` + T(cx, cy, big ? large : small, big ? 11.5 : 11);
      }));
      x += gap * n + 30;
    });
    return svg(x - 16, 180, `첫째부터 넷째까지 ${small}원짜리와 ${large}원짜리 동전을 정사각형 모양으로 놓은 그림`, s);
  }

  // 예제 5-2: 엇갈려 놓은 바둑돌
  function stonesStagger() {
    const dx = 17, dy = 12.8, r = 5.8, base = 92, names = ["첫째", "둘째", "셋째", "넷째"];
    let s = "", x = 22;
    for (let n = 1; n <= 4; n++) {
      const w = dx * (n - 1), rows = 2 * n - 1;
      for (let i = 0; i < rows; i++) {
        const count = i % 2 ? n - 1 : n, start = x + (i % 2 ? dx / 2 : 0), y = num(base - dy * (rows - 1 - i));
        for (let j = 0; j < count; j++) s += C(num(start + dx * j), y, r);
      }
      s += T(x + w / 2, base + 20, names[n - 1], 14);
      x += w + 62;
    }
    s += dots(x - 42, 52, 3, 7);
    return svg(x - 18, 122, "바둑돌을 엇갈려 늘어놓은 그림. 첫째 1개, 둘째 2·1·2개, 셋째 3·2·3·2·3개, 넷째 4·3·4·3·4·3·4개", s);
  }

  // 예제 5-3: 두 대각선을 그은 정사각형의 점
  function diagonalDots() {
    const mid = 62;
    let s = C(8, mid, 3.6), x = 30;
    [[64, 1], [83, 2], [108, 3]].forEach(([a, n]) => {
      const y = mid - a / 2;
      s += R(x, y, a, a, "none", 1.3) + L(x, y, x + a, y + a) + L(x + a, y, x, y + a);
      const pts = new Map();
      const add = (px, py) => pts.set(`${num(px)},${num(py)}`, [num(px), num(py)]);
      // 변은 n칸, 대각선은 2n칸으로 나눈 자리에 점을 찍는다.
      for (let i = 0; i <= n; i++) { const t = a * i / n; add(x + t, y); add(x + t, y + a); add(x, y + t); add(x + a, y + t); }
      for (let i = 0; i <= 2 * n; i++) { const t = a * i / (2 * n); add(x + t, y + t); add(x + a - t, y + t); }
      pts.forEach(q => { s += C(q[0], q[1], 3.2); });
      x += a + 20;
    });
    s += dots(x - 6, mid, 5, 5.5, 1.3);
    return svg(x + 22, 124, "점 1개, 두 대각선을 그은 정사각형에 점 5개, 13개, 21개를 찍은 그림과 줄임표", s);
  }

  // 예제 5-4, Mission 3: 소용돌이 모양으로 놓은 바둑돌
  function spiral() {
    const g = 30, r = 5.8, a = 16, b = 132, P = (ox, q) => [ox + g * q[0], 12 + g * q[1]];
    const path = [[1, 2], [1, 1], [2, 1], [2, 2], [2, 3], [1, 3], [0, 3], [0, 2], [0, 1], [0, 0], [1, 0]];
    let s = "";
    for (let i = 0; i < path.length - 1; i++) {
      const [x1, y1] = P(a, path[i]), [x2, y2] = P(a, path[i + 1]), ux = Math.sign(x2 - x1), uy = Math.sign(y2 - y1);
      const tx = x2 - ux * (r + .5), ty = y2 - uy * (r + .5), bx = tx - ux * 6.5, by = ty - uy * 6.5;
      s += L(x1, y1, num(bx), num(by), 1.1) + `<polygon points="${num(tx)},${num(ty)} ${num(bx - uy * 2.8)},${num(by + ux * 2.8)} ${num(bx + uy * 2.8)},${num(by - ux * 2.8)}" fill="#222" stroke="none"/>`;
    }
    s += path.map(q => C(...P(a, q), r)).join("") + T(a + g, 128, "[그림 1]", 13);
    const seg = (m, n) => L(...P(b, m), ...P(b, n), 1.2);
    s += seg([0, 0], [1, 0]) + seg([0, 1], [2, 1]) + seg([0, 2], [2, 2]) + seg([0, 3], [2, 3]) + seg([0, 0], [0, 3]) + seg([1, 0], [1, 3]) + seg([2, 1], [2, 3]);
    s += path.map(q => C(...P(b, q), r)).join("") + T(b + g, 128, "[그림 2]", 13);
    return svg(208, 138, "[그림 1] 바둑돌 11개를 화살표 방향으로 소용돌이 모양으로 놓은 그림, [그림 2] 4개씩 이어 작은 정사각형 5개를 만든 그림", s);
  }

  // Mission 1: 왼쪽 위 꼭짓점을 함께 쓰는 정사각형
  function nestedSquares() {
    const g = 22, y0 = 30, names = ["첫째", "둘째", "셋째", "넷째"];
    let s = "", x = 20;
    for (let n = 1; n <= 4; n++) {
      const w = g * (n - 1);
      s += T(x + w / 2, 11, names[n - 1], 14);
      for (let k = 1; k < n; k++) s += L(x + g * k, y0, x + g * k, y0 + g * k) + L(x, y0 + g * k, x + g * k, y0 + g * k);
      if (n > 1) s += L(x, y0, x + w, y0) + L(x, y0, x, y0 + w);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += C(x + g * i, y0 + g * j, 2.7);
      x += w + 52;
    }
    return svg(x - 32, y0 + g * 3 + 8, "점 1개, 4개, 9개, 16개를 왼쪽 위를 함께 쓰는 정사각형 모양 선으로 이은 그림", s);
  }

  // Mission 2: 지그재그로 이은 육각형
  function hexagons() {
    const a = 28, h = num(a * Math.sqrt(3) / 2), levels = [0, -1, 0, 1, 0, -1, 0];
    const cx0 = a + 4, cy0 = 2 * h + 5, edges = new Map(), points = new Map();
    const id = z => `${Math.round(z[0])},${Math.round(z[1])}`;
    levels.forEach((lv, i) => {
      const cx = cx0 + 1.5 * a * i, cy = cy0 + h * lv;
      const v = [[-a, 0], [-a / 2, -h], [a / 2, -h], [a, 0], [a / 2, h], [-a / 2, h]].map(([x, y]) => [num(cx + x), num(cy + y)]);
      v.forEach((q, j) => {
        const next = v[(j + 1) % 6];
        edges.set([id(q), id(next)].sort().join("|"), [q, next]);
        points.set(id(q), q);
      });
    });
    let s = "";
    edges.forEach(([m, n]) => { s += L(m[0], m[1], n[0], n[1], 1.3); });
    points.forEach(q => { s += C(q[0], q[1], 2.4); });
    const end = cx0 + 10 * a;
    s += dots(end + 8, cy0, 6, 5.5, 1.3);
    return svg(num(end + 42), num(4 * h + 10), "성냥개비로 만든 육각형 7개를 위아래로 번갈아 한 변씩 맞대어 이은 그림과 줄임표", s);
  }

  // Mission 4: 정육각형 모양 바둑돌
  function hexStones() {
    const dx = 14.4, dy = 13, r = 5.8, mid = 48, names = ["첫째", "둘째", "셋째", "넷째"];
    let s = "", x = 20;
    for (let n = 1; n <= 4; n++) {
      const w = dx * (2 * n - 2), cx = x + w / 2;
      for (let i = -(n - 1); i <= n - 1; i++) {
        const count = 2 * n - 1 - Math.abs(i);
        for (let j = 0; j < count; j++) s += C(num(cx + dx * (j - (count - 1) / 2)), mid + dy * i, r);
      }
      s += T(num(cx), mid + dy * 3 + 24, names[n - 1], 14);
      x += w + 40;
    }
    s += dots(num(x - 24), mid, 3, 6, 1.3);
    return svg(num(x - 4), 119, "바둑돌을 정육각형 모양으로 늘어놓은 그림. 첫째 1개, 둘째 7개, 셋째 19개, 넷째 37개", s);
  }

  // Mission 6: 이어 붙인 정사각형과 점
  function squaresRow() {
    const a = 60, x0 = 6, y0 = 6;
    let s = L(x0, y0, x0 + a * 4, y0) + L(x0, y0 + a, x0 + a * 4, y0 + a);
    for (let i = 0; i <= 4; i++) s += L(x0 + a * i, y0, x0 + a * i, y0 + a) + C(x0 + a * i, y0 + a / 2, 3);
    for (let i = 0; i <= 8; i++) s += C(x0 + a / 2 * i, y0, 3) + C(x0 + a / 2 * i, y0 + a, 3);
    s += dots(x0 + a * 4 + 18, y0 + a / 2, 6, 5.5, 1.3);
    return svg(x0 + a * 4 + 54, a + 12, "정사각형 4개를 가로로 이어 붙이고 꼭짓점과 각 변의 가운데에 점을 찍은 그림과 줄임표", s);
  }

  // ── 유사문제(원문과 같은 물음·구조, 수만 바꿈) ──
  const item = (prompt, answer, solution) => ({ prompt, answer, solution });
  const sequences = list => p("다음은 어떤 규칙에 따라 늘어놓은 수들이다. □ 안에 알맞은 수를 써넣어라.") +
    `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:6px 16px;margin:6px 0">${list.map((v, i) => `<span>(${i + 1}) ${v}, …</span>`).join("")}</div>`;
  const groupedFractions = (n, d, josa) => p(`다음은 일정한 규칙에 따라 수들을 나열한 것이다. ${frac(n, d)}${josa} 몇 번째 수인가?`) +
    framed(`1, ${frac(1, 2)}, 1, ${frac(1, 3)}, ${frac(2, 3)}, 1, ${frac(1, 4)}, ${frac(2, 4)}, ${frac(3, 4)}, 1, ${frac(1, 5)}, ${frac(2, 5)}, ${frac(3, 5)}, ${frac(4, 5)}, 1, …`, "text-align:center;line-height:2.8");
  const nthTerm = (n, terms) => p(`다음은 일정한 규칙에 따라 수들을 나열한 것이다. ${n}번째 수를 구하여라.`) + center(`${terms}, ⋯`);
  const consecutive = (n, josa, two, three) => p(`${n}${josa} 연속하는 두 자연수의 합으로 나타내면 ${two}=${n}이고, 연속하는 세 자연수의 합으로 나타내면 ${three}=${n}이다. 이와 같이 ${n}${josa} 연속하는 자연수의 합으로 나타내는 방법은 주어진 예를 포함하여 모두 몇 가지인가?`);
  const threeSums = (a, b, c) => side(p("1에서 5까지 합을 오른쪽과 같이 구할 수 있을 때, 다음의 합을 구하여라.") + `<div style="line-height:1.9">(1) 1+2+3+ ⋯ +${a}<br>(2) 2+4+6+ ⋯ +${b}<br>(3) 1+3+5+ ⋯ +${c}</div>`, pairSum(), 348, 220);
  const febCalendar = (thick, total, day) => side(p(`오른쪽은 어느 해 2월의 달력이다. 달력에서 <span role="img" aria-label="사각형" style="display:inline-block;width:2.4em;height:1.05em;border:1.4px solid #111;vertical-align:middle;box-sizing:border-box"></span> 안에 있는 수 중 색칠된 날짜를 뺀 8개의 수를 모두 더했더니 ${total} 되었다. 이 해의 3월 ${day}일은 무슨 요일인가? (단, 이 해의 2월은 28일까지 있다.)`), calendar("2월", [[thick[0] + 1, thick[1] + 1]], [thick[0], thick[1], 3, 3]), 302);
  const boxedNine = (per, last, shown, total) => side(p(`1부터 ${last}까지 수를 오른쪽 그림과 같이 배열한 후 □ 안에 있는 9개의 수를 더했더니 ${shown} 되었다. 같은 방법으로 9개의 수를 더했더니 합이 ${total}일 때, 더한 9개의 수 중 가장 작은 수는 얼마인가?`), numberTable(per, last), cwWidth(per));
  const cwWidth = per => 38 * per + 6;
  const rangeDiff = (first, second) => p("㉠과 ㉡의 차를 구하여라.") + framed(`㉠ ${first}까지 수의 합<br>㉡ ${second}까지 수의 합`, "border-radius:10px;line-height:1.9");
  const arrowSum = mark => side(p(`다음 그림과 같이 규칙적으로 나열한 수들을 화살표를 따라 수를 더할 때, ${mark}번 화살표를 따라 수를 더한 값을 구하여라.`), pascal(), 314);
  const rowFind = (last, total) => p(`다음 표와 같이 수를 규칙적으로 늘어놓았는데 가장 마지막 수는 ${last}이다. 이 표에서 어떤 행에 있는 수를 모두 더하였더니 ${total} 되었다면 이 행은 몇 행인가?`) + timesTable(last);
  const monthCalendar = (month, col, total) => p(`다음은 어느 해 ${month}의 달력이다. 색칠한 부분의 날짜의 합이 ${total}일 때 이달의 마지막 날은 무슨 요일인가?`) + calendar(month, [1, 2, 3, 4].map(r => [r, col]), null);
  const starRule = (examples, equation) => p("보기를 보고 □ 안에 알맞은 수를 구하여라.") +
    `<div style="max-width:430px;margin:18px auto 8px;border:1px solid #222;padding:0 12px 10px"><div style="text-align:center;margin-top:-.75em;line-height:1.5"><span style="display:inline-block;padding:0 10px;background:#fff;font-weight:700">보 기</span></div>${grid(examples, 4)}</div>` + center(equation);
  const twoSigns = (expression, examples) => p("다음은 두 기호 ◎, ◇의 규칙을 사용하여 계산한 것이다. 각 기호가 나타내는 규칙을 찾아 다음 식을 계산하여라.") + center(expression) +
    framed(grid(examples, 2), "border-radius:12px");
  const boxSticks = (lead, count) => lead === "side"
    ? side(p(`오른쪽 그림과 같이 성냥개비로 상자 모양을 만들려고 한다. 상자 모양 ${count}개를 만들려면 모두 몇 개의 성냥개비가 필요한가?`), boxes(), 332)
    : p(`다음 그림과 같이 성냥개비로 상자 모양을 만들려고 한다. 상자 모양을 ${count}개 만들려면 모두 몇 개의 성냥개비가 필요한가?`) + boxes();
  const coinMoney = (small, large, order) => p(`다음과 같은 규칙으로 ${small}원짜리 동전과 ${large}원짜리 동전을 놓고 있다. ${order}에 놓이는 동전의 금액은 모두 얼마인가?`) + coins(small, large);
  const stagger = n => p(`다음과 같은 규칙으로 바둑돌을 늘어놓았다. ${n}번째에는 바둑돌이 모두 몇 개 놓이는가?`) + stonesStagger();
  const diagonal = n => side(p(`오른쪽 그림과 같이 점을 찍어 나갈 때 ${n}번째 그림에 쓰인 점의 개수를 구하여라.`), diagonalDots(), 357, 220);
  const spiralSquares = count => side(p(`바둑돌을 [그림1]과 같이 화살표 방향으로 차례로 배열한 후 [그림2]와 같이 바둑돌을 4개씩 연결하여 작은 정사각형을 만들었다. 배열한 바둑돌이 ${count}개일 때 만들어지는 작은 정사각형은 모두 몇 개인가?`), spiral(), 208, 300);
  const spiralStones = count => p(`바둑돌을 [그림1]과 같이 화살표 방향으로 차례로 배열한 후 [그림2]와 같이 바둑돌을 4개씩 연결하여 작은 정사각형을 만들었다. 만들어지는 작은 정사각형이 ${count}개일 때, 배열된 바둑돌은 모두 몇 개인가?`) + spiral();
  const nested = order => p(`다음 그림과 같이 점을 이용하여 규칙적으로 도형을 만들었다. ${order} 도형에 있는 점은 모두 몇 개인지 구하여라.`) + nestedSquares();
  const hexChain = (name, count) => p(`${name} 다음 그림과 같이 성냥개비로 육각형 모양을 만들고 있다. 성냥개비를 ${count}개 사용하여 만들 수 있는 육각형은 모두 몇 개인가?`) + hexagons();
  const hexGo = n => p(`다음과 같은 규칙으로 바둑돌을 늘어놓을 때, ${n}번째에는 바둑돌을 몇 개 놓아야 하는가?`) + hexStones();
  const dottedSquares = count => p(`다음 그림과 같은 규칙으로 점을 찍을 때, 점 ${count}개를 찍어서 만들 수 있는 정사각형은 몇 개인가?`) + squaresRow();
  const mostUsed = (from, to) => p(`${from}부터 ${to}까지 수를 나열했을 때, 가장 많이 사용한 숫자는 무엇이고, 그 숫자는 모두 몇 번 사용되었는가?`);

  Object.assign(root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {}, {
    "4-1s-u6-e1-example-1-1": {
      prompt: p("다음은 어떤 규칙에 따라 늘어놓은 수들이다. □ 안에 알맞은 수를 써넣어라.") +
        `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:6px 16px;margin:6px 0"><span>(1) 3, 7, 11, 15, □, 23, …</span><span>(2) 1, 3, 9, 27, □, 243, …</span><span>(3) 1, 1, 2, 3, 5, 8, □, 21, …</span><span>(4) 1, 2, 5, 4, 9, 8, 13, □, 17, …</span><span>(5) 3, 5, 9, 15, 23, □, 45, 59, …</span></div>`,
      answer: "(1) 19 (2) 81 (3) 13 (4) 16 (5) 33",
      solution: "(1) 4씩 커집니다. 15+4=19<br>(2) 3배씩 커집니다. 27×3=81<br>(3) 앞의 두 수를 더합니다. 5+8=13<br>(4) 홀수째 수는 1, 5, 9, 13, 17(4씩), 짝수째 수는 2, 4, 8, 16(2배씩)입니다. □=16<br>(5) 커지는 수가 2, 4, 6, 8, 10, …입니다. 23+10=33",
      similar: [
        item(sequences(["5, 11, 17, 23, □, 35", "2, 6, 18, 54, □, 486", "2, 3, 5, 8, 13, 21, □, 55", "2, 3, 5, 6, 8, 12, 11, □, 14", "5, 7, 11, 17, 25, □, 47, 61"]),
          "(1) 29 (2) 162 (3) 34 (4) 24 (5) 35",
          "(1) 6씩 커집니다. 23+6=29<br>(2) 3배씩 커집니다. 54×3=162<br>(3) 앞의 두 수를 더합니다. 13+21=34<br>(4) 홀수째 수는 2, 5, 8, 11, 14(3씩), 짝수째 수는 3, 6, 12, 24(2배씩)입니다. □=24<br>(5) 커지는 수가 2, 4, 6, 8, 10, …입니다. 25+10=35"),
        item(sequences(["7, 12, 17, 22, □, 32", "1, 4, 16, 64, □, 1024", "3, 4, 7, 11, 18, 29, □, 76", "4, 5, 10, 10, 16, 20, 22, □, 28", "1, 3, 7, 13, 21, □, 43, 57"]),
          "(1) 27 (2) 256 (3) 47 (4) 40 (5) 31",
          "(1) 5씩 커집니다. 22+5=27<br>(2) 4배씩 커집니다. 64×4=256<br>(3) 앞의 두 수를 더합니다. 18+29=47<br>(4) 홀수째 수는 4, 10, 16, 22, 28(6씩), 짝수째 수는 5, 10, 20, 40(2배씩)입니다. □=40<br>(5) 커지는 수가 2, 4, 6, 8, 10, …입니다. 21+10=31")
      ]
    },
    "4-1s-u6-e1-mission-1": {
      prompt: p(`다음은 일정한 규칙에 따라 수들을 나열한 것이다. ${frac(5, 8)}는 몇 번째 수인가?`) +
        framed(`1, ${frac(1, 2)}, 1, ${frac(1, 3)}, ${frac(2, 3)}, 1, ${frac(1, 4)}, ${frac(2, 4)}, ${frac(3, 4)}, 1, ${frac(1, 5)}, ${frac(2, 5)}, ${frac(3, 5)}, ${frac(4, 5)}, 1, …`, "text-align:center;line-height:2.8"),
      answer: "33번째",
      solution: `(1), (${frac(1, 2)}, 1), (${frac(1, 3)}, ${frac(2, 3)}, 1), …처럼 1로 끝나게 묶으면 묶음 속 수는 1개, 2개, 3개, …입니다.<br>${frac(5, 8)}는 8번째 묶음의 5번째 수입니다.<br>1+2+3+4+5+6+7=28<br>28+5=33(번째)`,
      similar: [
        item(groupedFractions(7, 11, "은"),
          "62번째",
          `1로 끝나게 묶으면 묶음 속 수는 1개, 2개, 3개, …입니다.<br>${frac(7, 11)}은 11번째 묶음의 7번째 수입니다.<br>1+2+…+10=55<br>55+7=62(번째)`),
        item(groupedFractions(4, 13, "는"),
          "82번째",
          `1로 끝나게 묶으면 묶음 속 수는 1개, 2개, 3개, …입니다.<br>${frac(4, 13)}는 13번째 묶음의 4번째 수입니다.<br>1+2+…+12=78<br>78+4=82(번째)`)
      ]
    },
    "4-1s-u6-e1-mission-3": {
      prompt: p("다음은 일정한 규칙에 따라 수들을 나열한 것이다. 16번째 수를 구하여라.") + center("3, 6, 11, 18, 27, 38, ⋯"),
      answer: "258",
      solution: "커지는 수가 3, 5, 7, 9, 11, …입니다.<br>각 수는 1×1+2, 2×2+2, 3×3+2, …입니다.<br>16번째 수: 16×16+2=258",
      similar: [
        item(nthTerm(18, "6, 9, 14, 21, 30, 41"),
          "329",
          "커지는 수가 3, 5, 7, 9, 11, …입니다.<br>각 수는 1×1+5, 2×2+5, 3×3+5, …입니다.<br>18번째 수: 18×18+5=329"),
        item(nthTerm(15, "5, 9, 15, 23, 33, 45"),
          "243",
          "커지는 수가 4, 6, 8, 10, 12, …입니다.<br>각 수는 1×2+3, 2×3+3, 3×4+3, …입니다.<br>15번째 수: 15×16+3=243")
      ]
    },
    "4-1s-u6-e3-exploration": {
      prompt: p("99를 연속하는 두 자연수의 합으로 나타내면 49+50=99이고, 연속하는 세 자연수의 합으로 나타내면 32+33+34=99이다. 이와 같이 99를 연속하는 자연수의 합으로 나타내는 방법은 주어진 예를 포함하여 모두 몇 가지인가?"),
      answer: "5가지",
      solution: "2개: 49+50<br>3개: 32+33+34<br>6개: 14+15+16+17+18+19<br>9개: 7+8+…+15<br>11개: 4+5+…+14<br>그 밖의 개수로는 99가 되지 않으므로 모두 5가지입니다.",
      similar: [
        item(consecutive(81, "을", "40+41", "26+27+28"),
          "4가지",
          "2개: 40+41<br>3개: 26+27+28<br>6개: 11+12+…+16<br>9개: 5+6+…+13<br>그 밖의 개수로는 81이 되지 않으므로 모두 4가지입니다."),
        item(consecutive(105, "를", "52+53", "34+35+36"),
          "7가지",
          "2개: 52+53, 3개: 34+35+36<br>5개: 19+…+23, 6개: 15+…+20<br>7개: 12+…+18, 10개: 6+…+15<br>14개: 1+…+14<br>모두 7가지입니다.")
      ]
    },
    "4-1s-u6-e3-example-3-1": {
      prompt: side(p("1에서 5까지 합을 오른쪽과 같이 구할 수 있을 때, 다음의 합을 구하여라.") + `<div style="line-height:1.9">(1) 1+2+3+ ⋯ +50<br>(2) 2+4+6+ ⋯ +100<br>(3) 1+3+5+ ⋯ +99</div>`, pairSum(), 348, 220),
      answer: "(1) 1275 (2) 2550 (3) 2500",
      solution: "거꾸로 쓴 식을 더하면 같은 수가 개수만큼 생기므로, 그 곱을 2로 나눕니다.<br>(1) 51×50÷2=1275<br>(2) 수가 50개입니다. 102×50÷2=2550<br>(3) 수가 50개입니다. 100×50÷2=2500",
      similar: [
        item(threeSums(60, 80, 79),
          "(1) 1830 (2) 1640 (3) 1600",
          "(1) 61×60÷2=1830<br>(2) 수가 40개입니다. 82×40÷2=1640<br>(3) 수가 40개입니다. 80×40÷2=1600"),
        item(threeSums(80, 120, 119),
          "(1) 3240 (2) 3660 (3) 3600",
          "(1) 81×80÷2=3240<br>(2) 수가 60개입니다. 122×60÷2=3660<br>(3) 수가 60개입니다. 120×60÷2=3600")
      ]
    },
    "4-1s-u6-e3-example-3-2": {
      prompt: p("다음은 일정한 규칙에 따라 나열한 수들을 더한 것이다. 다음 식의 값을 구하여라.") + center("8 + 14 + 20 + 26 + ⋯ + 1208"),
      answer: "122208",
      solution: "6씩 커지므로 수의 개수는 (1208−8)÷6+1=201(개)입니다.<br>처음 수와 끝 수의 합은 8+1208=1216입니다.<br>1216×201÷2=122208"
    },
    "4-1s-u6-e3-example-3-3": {
      prompt: side(p(`오른쪽은 어느 해 2월의 달력이다. 달력에서 <span role="img" aria-label="사각형" style="display:inline-block;width:2.4em;height:1.05em;border:1.4px solid #111;vertical-align:middle;box-sizing:border-box"></span> 안에 있는 수 중 색칠된 날짜를 뺀 8개의 수를 모두 더했더니 104가 되었다. 이 해의 3월 15일 무슨 요일인가? (단, 이 해의 2월은 28일까지 있다.)`), calendar("2월", [[2, 1]], [1, 0, 3, 3]), 302),
      answer: "수요일",
      solution: "색칠한 날짜를 □라 하면, 가운데를 두고 마주 보는 두 수의 합은 □의 2배입니다.<br>4쌍이므로 8×□=104, □=13 → 2월 13일은 월요일입니다.<br>2월이 28일까지 있으므로 3월 13일도 월요일입니다.<br>3월 15일은 수요일입니다.",
      similar: [
        item(febCalendar([1, 2], "136이", 20),
          "토요일",
          "색칠한 날짜를 □라 하면 8×□=136, □=17<br>색칠한 칸은 수요일이므로 2월 17일은 수요일입니다.<br>2월이 28일까지 있으므로 3월 17일도 수요일입니다.<br>3월 20일은 토요일입니다."),
        item(febCalendar([1, 4], "144가", 25),
          "금요일",
          "색칠한 날짜를 □라 하면 8×□=144, □=18<br>색칠한 칸은 금요일이므로 2월 18일은 금요일입니다.<br>2월이 28일까지 있으므로 3월 18일도 금요일입니다.<br>7일 뒤인 3월 25일도 금요일입니다.")
      ]
    },
    "4-1s-u6-e3-example-3-4": {
      prompt: side(p("1부터 400까지 수를 오른쪽 그림과 같이 배열한 후 □ 안에 있는 9개의 수를 더했더니 171이 되었다. 같은 방법으로 9개의 수를 더했더니 합이 1782일 때, 더한 9개의 수 중 가장 작은 수는 얼마인가?"), numberTable(8, 400), 310),
      answer: "189",
      solution: "9개 수의 합은 가운데 수의 9배입니다. (171=19×9)<br>가운데 수: 1782÷9=198<br>가장 작은 수는 가운데 수보다 한 줄 위(8 작음), 한 칸 왼쪽(1 작음)입니다.<br>198−8−1=189",
      similar: [
        item(boxedNine(9, 450, "189가", 2070),
          "220",
          "9개 수의 합은 가운데 수의 9배입니다.<br>가운데 수: 2070÷9=230<br>가장 작은 수는 가운데 수보다 한 줄 위(9 작음), 한 칸 왼쪽(1 작음)입니다.<br>230−9−1=220"),
        item(boxedNine(7, 350, "153이", 1665),
          "177",
          "9개 수의 합은 가운데 수의 9배입니다.<br>가운데 수: 1665÷9=185<br>가장 작은 수는 가운데 수보다 한 줄 위(7 작음), 한 칸 왼쪽(1 작음)입니다.<br>185−7−1=177")
      ]
    },
    "4-1s-u6-e3-mission-1": {
      prompt: p("㉠과 ㉡의 차를 구하여라.") + framed("㉠ 1부터 100까지 수의 합<br>㉡ 201부터 300까지 수의 합", "border-radius:10px;line-height:1.9"),
      answer: "20000",
      solution: "㉠과 ㉡은 모두 100개의 수의 합입니다.<br>차례로 짝지으면 201−1=200처럼 각 쌍의 차가 200입니다.<br>200×100=20000",
      similar: [
        item(rangeDiff("1부터 80", "301부터 380"),
          "24000",
          "모두 80개의 수의 합입니다.<br>차례로 짝지으면 각 쌍의 차가 300입니다.<br>300×80=24000"),
        item(rangeDiff("1부터 120", "151부터 270"),
          "18000",
          "모두 120개의 수의 합입니다.<br>차례로 짝지으면 각 쌍의 차가 150입니다.<br>150×120=18000")
      ]
    },
    "4-1s-u6-e3-mission-2": {
      prompt: side(p("다음 그림과 같이 규칙적으로 나열한 수들을 화살표를 따라 수를 더할 때, ⑩번 화살표를 따라 수를 더한 값을 구하여라."), pascal(), 314),
      answer: "55",
      solution: "화살표가 지나는 수를 모두 더한 값이 화살표 끝의 수입니다. ⑤는 1 + 3 + 1 = 5, ⑥은 1 + 4 + 3 = 8입니다.<br>①부터의 값 1, 1, 2, 3, 5, 8을 보면 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8로 앞의 두 값의 합이 다음 값입니다.<br>⑦은 5 + 8 = 13, ⑧은 8 + 13 = 21입니다.<br>⑨는 13 + 21 = 34, ⑩은 21 + 34 = 55입니다.",
      similar: [
        item(arrowSum("⑨"),
          "34",
          "화살표가 지나는 수를 모두 더한 값이 화살표 끝의 수입니다. ⑤는 1 + 3 + 1 = 5, ⑥은 1 + 4 + 3 = 8입니다.<br>①부터의 값 1, 1, 2, 3, 5, 8을 보면 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8로 앞의 두 값의 합이 다음 값입니다.<br>⑦은 5 + 8 = 13, ⑧은 8 + 13 = 21입니다.<br>따라서 ⑨는 13 + 21 = 34입니다."),
        item(arrowSum("⑪"),
          "89",
          "화살표가 지나는 수를 모두 더한 값이 화살표 끝의 수입니다. ⑤는 1 + 3 + 1 = 5, ⑥은 1 + 4 + 3 = 8입니다.<br>①부터의 값 1, 1, 2, 3, 5, 8을 보면 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8로 앞의 두 값의 합이 다음 값입니다.<br>⑦은 5 + 8 = 13, ⑧은 8 + 13 = 21입니다.<br>⑨는 13 + 21 = 34, ⑩은 21 + 34 = 55입니다.<br>따라서 ⑪은 34 + 55 = 89입니다.")
      ]
    },
    "4-1s-u6-e3-mission-3": {
      prompt: p("다음 표와 같이 수를 규칙적으로 늘어놓았는데 가장 마지막 수는 121이다. 이 표에서 어떤 행에 있는 수를 모두 더하였더니 462가 되었다면 이 행은 몇 행인가?") + timesTable(),
      answer: "7행",
      solution: "121=11×11이므로 11행 11열까지 있는 표입니다.<br>1행의 합: 1+2+…+11=66<br>□행의 합은 66×□입니다.<br>66×□=462, □=7 → 7행",
      similar: [
        item(rowFind(144, "624가"),
          "8행",
          "144=12×12이므로 12행 12열까지 있는 표입니다.<br>1행의 합: 1+2+…+12=78<br>78×□=624, □=8 → 8행"),
        item(rowFind(169, "819가"),
          "9행",
          "169=13×13이므로 13행 13열까지 있는 표입니다.<br>1행의 합: 1+2+…+13=91<br>91×□=819, □=9 → 9행")
      ]
    },
    "4-1s-u6-e3-mission-4": {
      prompt: p("다음은 어느 해 6월의 달력이다. 색칠한 부분의 날짜의 합이 66일 때 이달의 마지막 날은 무슨 요일인가?") + calendar("6월", [[1, 2], [2, 2], [3, 2], [4, 2]]),
      answer: "금요일",
      solution: "색칠한 첫 날짜를 □라 하면 □, □+7, □+14, □+21입니다.<br>4×□+42=66, □=6<br>화요일은 6, 13, 20, 27일입니다.<br>6월의 마지막 날은 30일이고 27일의 3일 뒤이므로 금요일입니다.",
      similar: [
        item(monthCalendar("4월", 4, 70),
          "토요일",
          "색칠한 첫 날짜를 □라 하면 4×□+42=70, □=7<br>목요일은 7, 14, 21, 28일입니다.<br>4월의 마지막 날은 30일이고 28일의 2일 뒤이므로 토요일입니다."),
        item(monthCalendar("11월", 0, 62),
          "목요일",
          "색칠한 첫 날짜를 □라 하면 4×□+42=62, □=5<br>일요일은 5, 12, 19, 26일입니다.<br>11월의 마지막 날은 30일이고 26일의 4일 뒤이므로 목요일입니다.")
      ]
    },
    "4-1s-u6-e3-mission-5": {
      prompt: p("2054를 연속한 26개의 짝수의 합으로 나타내려고 한다. 이때, 가장 작은 짝수와 가장 큰 짝수를 구하여라."),
      answer: "가장 작은 짝수 54, 가장 큰 짝수 104",
      solution: "앞뒤에서 짝지으면 13쌍이고 각 쌍의 합이 같습니다.<br>(가장 작은 수)+(가장 큰 수)=2054÷13=158<br>두 수의 차는 2×25=50입니다.<br>가장 작은 짝수: (158−50)÷2=54, 가장 큰 짝수: 54+50=104"
    },
    "4-1s-u6-e3-mission-6": {
      prompt: p("구슬 45개를 한 줄로 늘어놓았다. 구슬의 가격은 가운데 있는 것이 가장 싸고 가운데에서 왼쪽 끝으로 갈수록 20원씩 비싸지고, 가운데에서 오른쪽 끝으로 갈수록 15원씩 비싸진다고 한다. 구슬 전체의 가격이 10205원일 때, 가운데 있는 구슬의 가격을 구하여라."),
      answer: "30원",
      solution: "가운데 구슬의 양쪽에 22개씩 있습니다.<br>1+2+…+22=253<br>왼쪽에서 더 비싼 금액: 20×253=5060(원)<br>오른쪽에서 더 비싼 금액: 15×253=3795(원)<br>45개가 모두 가운데 값일 때: 10205−5060−3795=1350(원)<br>1350÷45=30(원)"
    },
    "4-1s-u6-e4-mission-4": {
      prompt: p("보기를 보고 □ 안에 알맞은 수를 구하여라.") +
        `<div style="max-width:430px;margin:18px auto 8px;border:1px solid #222;padding:0 12px 10px"><div style="text-align:center;margin-top:-.75em;line-height:1.5"><span style="display:inline-block;padding:0 10px;background:#fff;font-weight:700">보 기</span></div>${grid(["2∗2=2", "3∗2=7", "4∗2=14", "5∗2=23", "2∗3=1", "3∗3=6", "4∗3=13", "7∗9=40"], 4)}</div>` +
        center("(□∗3)∗8=28"),
      answer: "3",
      solution: "가∗나=가×가−나인 규칙입니다. (7∗9=49−9=40)<br>□∗3을 △라 하면 △×△−8=28, △×△=36, △=6<br>□×□−3=6, □×□=9, □=3",
      similar: [
        item(starRule(["3∗4=5", "4∗4=12", "5∗4=21", "6∗4=32", "3∗5=4", "4∗5=11", "5∗5=20", "8∗9=55"], "(□∗1)∗9=216"),
          "4",
          "가∗나=가×가−나인 규칙입니다.<br>□∗1을 △라 하면 △×△−9=216, △×△=225, △=15<br>□×□−1=15, □×□=16, □=4"),
        item(starRule(["2∗2=6", "3∗2=11", "4∗2=18", "5∗2=27", "2∗3=7", "3∗3=12", "4∗3=19", "7∗9=58"], "(□∗4)∗8=849"),
          "5",
          "가∗나=가×가+나인 규칙입니다.<br>□∗4를 △라 하면 △×△+8=849, △×△=841, △=29<br>□×□+4=29, □×□=25, □=5")
      ]
    },
    "4-1s-u6-e4-mission-5": {
      prompt: p("다음은 두 기호 ◎, ◇의 규칙을 사용하여 계산한 것이다. 각 기호가 나타내는 규칙을 찾아 다음 식을 계산하여라.") + center("(4◎5)◇6") +
        framed(grid(["1◎1=1", "3◎1=5", "6◎9=3", "7◎8=6", "2◇1=5", "5◇2=11", "8◇3=17", "9◇1=12"], 2), "border-radius:12px"),
      answer: "15 또는 21 또는 27",
      solution: "가◎나=가×2−나이므로 4◎5=3입니다.<br>◇의 규칙은 보기에 맞는 것이 여러 가지입니다.<br>① 가+나×3 → 3◇6=21<br>② (작은 수)×3+(큰 수) → 3◇6=15<br>③ (두 수의 차)+나×4 → 3◇6=27<br>답지는 15, 21, 27을 모두 정답으로 합니다.",
      similar: [
        item(twoSigns("(5◎7)◇6", ["2◎1=5", "4◎3=9", "5◎9=6", "7◎8=13", "2◇1=6", "5◇2=13", "3◇8=35", "1◇9=37"]),
          "32",
          "가◎나=가×3−나이므로 5◎7=8입니다.<br>가◇나=가+나×4입니다.<br>8◇6=8+6×4=32"),
        item(twoSigns("(3◎4)◇7", ["1◎1=3", "3◎2=10", "5◎9=11", "6◎7=17", "2◇1=5", "5◇2=12", "3◇8=14", "1◇9=11"]),
          "23",
          "가◎나=가×4−나이므로 3◎4=8입니다.<br>가◇나=가×2+나입니다.<br>8◇7=8×2+7=23")
      ]
    },
    "4-1s-u6-e5-exploration": {
      prompt: side(p("오른쪽 그림과 같이 성냥개비로 상자 모양을 만들려고 한다. 상자 모양 10개를 만들려면 모두 몇 개의 성냥개비가 필요한가?"), boxes(), 332),
      answer: "84개",
      solution: "첫 번째 상자는 성냥개비 12개가 필요합니다.<br>상자를 1개 이어 붙일 때마다 8개씩 더 필요합니다.<br>12+8×9=84(개)",
      similar: [
        item(boxSticks("side", 13),
          "108개",
          "첫 번째 상자는 12개, 하나 이어 붙일 때마다 8개씩 더 필요합니다.<br>12+8×12=108(개)"),
        item(boxSticks("side", 21),
          "172개",
          "첫 번째 상자는 12개, 하나 이어 붙일 때마다 8개씩 더 필요합니다.<br>12+8×20=172(개)")
      ]
    },
    "4-1s-u6-e5-example-5-1": {
      prompt: p("다음과 같은 규칙으로 50원짜리 동전과 100원짜리 동전을 놓고 있다. 여덟째에 놓이는 동전의 금액은 모두 얼마인가?") + coins(),
      answer: "5000원",
      solution: "새로 놓는 ㄴ자 모양의 동전은 1개, 3개, 5개, 7개, …이고 50원, 100원이 번갈아 나옵니다.<br>50원: 1+5+9+13=28(개)<br>100원: 3+7+11+15=36(개)<br>50×28+100×36=1400+3600=5000(원)",
      similar: [
        item(coinMoney(50, 100, "열째"),
          "7750원",
          "새로 놓는 ㄴ자 모양의 동전은 1개, 3개, 5개, …이고 50원, 100원이 번갈아 나옵니다.<br>50원: 1+5+9+13+17=45(개)<br>100원: 3+7+11+15+19=55(개)<br>50×45+100×55=2250+5500=7750(원)"),
        item(coinMoney(10, 50, "아홉째"),
          "2250원",
          "새로 놓는 ㄴ자 모양의 동전은 1개, 3개, 5개, …이고 10원, 50원이 번갈아 나옵니다.<br>10원: 1+5+9+13+17=45(개)<br>50원: 3+7+11+15=36(개)<br>10×45+50×36=450+1800=2250(원)")
      ]
    },
    "4-1s-u6-e5-example-5-2": {
      prompt: p("다음과 같은 규칙으로 바둑돌을 늘어놓았다. 10번째에는 바둑돌이 모두 몇 개 놓이는가?") + stonesStagger(),
      answer: "181개",
      solution: "□번째에는 □개짜리 줄이 □줄, (□−1)개짜리 줄이 (□−1)줄 있습니다.<br>10번째: 10×10+9×9=181(개)",
      similar: [
        item(stagger(13),
          "313개",
          "□번째에는 □개짜리 줄이 □줄, (□−1)개짜리 줄이 (□−1)줄 있습니다.<br>13번째: 13×13+12×12=313(개)"),
        item(stagger(20),
          "761개",
          "□번째에는 □개짜리 줄이 □줄, (□−1)개짜리 줄이 (□−1)줄 있습니다.<br>20번째: 20×20+19×19=761(개)")
      ]
    },
    "4-1s-u6-e5-example-5-3": {
      prompt: side(p("오른쪽 그림과 같이 점을 찍어 나갈 때 8번째 그림에 쓰인 점의 개수를 구하여라."), diagonalDots(), 357, 220),
      answer: "53개",
      solution: "점의 수는 1, 5, 13, 21, …로 둘째부터 8개씩 늘어납니다.<br>8번째: 5+8×6=53(개)",
      similar: [
        item(diagonal(12),
          "85개",
          "점의 수는 1, 5, 13, 21, …로 둘째부터 8개씩 늘어납니다.<br>12번째: 5+8×10=85(개)"),
        item(diagonal(15),
          "109개",
          "점의 수는 1, 5, 13, 21, …로 둘째부터 8개씩 늘어납니다.<br>15번째: 5+8×13=109(개)")
      ]
    },
    "4-1s-u6-e5-example-5-4": {
      prompt: side(p("바둑돌을 [그림1]과 같이 화살표 방향으로 차례로 배열한 후 [그림2]와 같이 바둑돌을 4개씩 연결하여 작은 정사각형을 만들었다. 배열한 바둑돌이 105개일 때 만들어지는 작은 정사각형은 모두 몇 개인가?"), spiral(), 208, 300),
      answer: "85개",
      solution: "바둑돌 100개를 놓으면 가로 10개, 세로 10개가 되어 작은 정사각형은 9×9=81(개)입니다.<br>101번째부터 바깥에 새 줄을 놓습니다. 101번째 돌은 정사각형을 만들지 않습니다.<br>102~105번째 돌은 하나마다 정사각형이 1개씩 늘어납니다.<br>81+4=85(개)",
      similar: [
        item(spiralSquares(130),
          "108개",
          "바둑돌 121개(11×11)를 놓으면 작은 정사각형은 10×10=100(개)입니다.<br>122번째 돌은 정사각형을 만들지 않고, 123~130번째 돌은 하나마다 1개씩 늘어납니다.<br>100+8=108(개)"),
        item(spiralSquares(200),
          "172개",
          "바둑돌 196개(14×14)를 놓으면 작은 정사각형은 13×13=169(개)입니다.<br>197번째 돌은 정사각형을 만들지 않고, 198~200번째 돌은 하나마다 1개씩 늘어납니다.<br>169+3=172(개)")
      ]
    },
    "4-1s-u6-e5-mission-1": {
      prompt: p("다음 그림과 같이 점을 이용하여 규칙적으로 도형을 만들었다. 일곱째 도형에 있는 점은 모두 몇 개인지 구하여라.") + nestedSquares(),
      answer: "49개",
      solution: "점의 수는 1×1, 2×2, 3×3, 4×4, …입니다.<br>일곱째: 7×7=49(개)",
      similar: [
        item(nested("아홉째"),
          "81개",
          "점의 수는 1×1, 2×2, 3×3, 4×4, …입니다.<br>아홉째: 9×9=81(개)"),
        item(nested("열두째"),
          "144개",
          "점의 수는 1×1, 2×2, 3×3, 4×4, …입니다.<br>열두째: 12×12=144(개)")
      ]
    },
    "4-1s-u6-e5-mission-2": {
      prompt: p("영숙이는 다음 그림과 같이 성냥개비로 육각형 모양을 만들고 있다. 성냥개비를 76개 사용하여 만들 수 있는 육각형은 모두 몇 개인가?") + hexagons(),
      answer: "15개",
      solution: "첫 번째 육각형은 6개, 하나 더 만들 때마다 5개가 필요합니다.<br>(76−6)÷5=14<br>1+14=15(개)",
      similar: [
        item(hexChain("민수는", 96),
          "19개",
          "첫 번째 육각형은 6개, 하나 더 만들 때마다 5개가 필요합니다.<br>(96−6)÷5=18<br>1+18=19(개)"),
        item(hexChain("지우는", 131),
          "26개",
          "첫 번째 육각형은 6개, 하나 더 만들 때마다 5개가 필요합니다.<br>(131−6)÷5=25<br>1+25=26(개)")
      ]
    },
    "4-1s-u6-e5-mission-3": {
      prompt: p("바둑돌을 [그림1]과 같이 화살표 방향으로 차례로 배열한 후 [그림2]와 같이 바둑돌을 4개씩 연결하여 작은 정사각형을 만들었다. 만들어지는 작은 정사각형이 57개일 때, 배열된 바둑돌은 모두 몇 개인가?") + spiral(),
      answer: "74개",
      solution: "바둑돌 64개(8×8)를 놓으면 작은 정사각형은 7×7=49(개)입니다.<br>65~72번째(새 줄 8개): 65번째를 빼고 하나마다 1개씩 늘어 49+7=56(개)<br>73번째는 방향을 꺾은 첫 돌이라 늘지 않고, 74번째에서 1개가 늘어 57개입니다.<br>따라서 74개입니다.",
      similar: [
        item(spiralStones(73),
          "92개",
          "바둑돌 81개(9×9)를 놓으면 작은 정사각형은 64개입니다.<br>82~90번째(새 줄 9개): 82번째를 빼고 1개씩 늘어 72개입니다.<br>91번째는 늘지 않고, 92번째에서 1개가 늘어 73개입니다.<br>따라서 92개입니다."),
        item(spiralStones(91),
          "112개",
          "바둑돌 100개(10×10)를 놓으면 작은 정사각형은 81개입니다.<br>101~110번째(새 줄 10개): 101번째를 빼고 1개씩 늘어 90개입니다.<br>111번째는 늘지 않고, 112번째에서 1개가 늘어 91개입니다.<br>따라서 112개입니다.")
      ]
    },
    "4-1s-u6-e5-mission-4": {
      prompt: p("다음과 같은 규칙으로 바둑돌을 늘어놓을 때, 10번째에는 바둑돌을 몇 개 놓아야 하는가?") + hexStones(),
      answer: "271개",
      solution: "바둑돌은 6개, 12개, 18개, …씩 늘어납니다.<br>10번째: 1+6×(1+2+3+4+5+6+7+8+9)<br>=1+6×45=271(개)",
      similar: [
        item(hexGo(8),
          "169개",
          "바둑돌은 6개, 12개, 18개, …씩 늘어납니다.<br>8번째: 1+6×(1+2+…+7)<br>=1+6×28=169(개)"),
        item(hexGo(12),
          "397개",
          "바둑돌은 6개, 12개, 18개, …씩 늘어납니다.<br>12번째: 1+6×(1+2+…+11)<br>=1+6×66=397(개)")
      ]
    },
    "4-1s-u6-e5-mission-5": {
      prompt: p("다음 그림과 같이 성냥개비로 상자 모양을 만들려고 한다. 상자 모양을 17개 만들려면 모두 몇 개의 성냥개비가 필요한가?") + boxes(),
      answer: "140개",
      solution: "첫 번째 상자는 12개, 하나 이어 붙일 때마다 8개씩 더 필요합니다.<br>12+8×16=140(개)",
      similar: [
        item(boxSticks("below", 25),
          "204개",
          "첫 번째 상자는 12개, 하나 이어 붙일 때마다 8개씩 더 필요합니다.<br>12+8×24=204(개)"),
        item(boxSticks("below", 32),
          "260개",
          "첫 번째 상자는 12개, 하나 이어 붙일 때마다 8개씩 더 필요합니다.<br>12+8×31=260(개)")
      ]
    },
    "4-1s-u6-e5-mission-6": {
      prompt: p("다음 그림과 같은 규칙으로 점을 찍을 때, 점 53개를 찍어서 만들 수 있는 정사각형은 몇 개인가?") + squaresRow(),
      answer: "10개",
      solution: "첫 번째 정사각형은 점 8개, 하나 붙일 때마다 5개씩 더 필요합니다.<br>(53−8)÷5=9<br>1+9=10(개)",
      similar: [
        item(dottedSquares(68),
          "13개",
          "첫 번째 정사각형은 점 8개, 하나 붙일 때마다 5개씩 더 필요합니다.<br>(68−8)÷5=12<br>1+12=13(개)"),
        item(dottedSquares(98),
          "19개",
          "첫 번째 정사각형은 점 8개, 하나 붙일 때마다 5개씩 더 필요합니다.<br>(98−8)÷5=18<br>1+18=19(개)")
      ]
    },
    "4-1s-u6-e6-exploration": {
      prompt: p("235부터 526까지 수를 나열했을 때, 가장 많이 사용한 숫자는 무엇이고, 그 숫자는 모두 몇 번 사용되었는가?"),
      answer: "숫자 4, 159번",
      solution: "백의 자리에 100번씩 쓰이는 3과 4가 가장 많이 쓰입니다. (2는 모두 121번)<br>십의 자리: 4는 30번, 3은 25번<br>일의 자리: 4와 3 모두 29번<br>4: 100+30+29=159(번), 3: 100+25+29=154(번)<br>따라서 숫자 4가 159번입니다.",
      similar: [
        item(mostUsed(153, 468),
          "숫자 3, 162번",
          "백의 자리에 100번씩 쓰이는 2와 3을 비교합니다.<br>십의 자리: 2는 30번, 3은 30번<br>일의 자리: 2는 31번, 3은 32번<br>2: 100+30+31=161(번), 3: 100+30+32=162(번)<br>따라서 숫자 3이 162번입니다."),
        item(mostUsed(462, 785),
          "숫자 6, 170번",
          "백의 자리에 많이 쓰이는 5, 6, 7을 비교합니다.<br>5: 100+30+33=163(번)<br>6: 100+38+32=170(번)<br>7: 86+40+32=158(번)<br>따라서 숫자 6이 170번입니다.")
      ]
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
