// 4-1 심화 6단원 다섯 번째 배치(인쇄 70~71쪽, PDF 74~75쪽) 원문.
// 원문 문장·수·기호와 그림을 300dpi로 대조했다. 답안 PDF는 학생 풀이 스캔으로만 확인했다.
(function (root) {
  "use strict";

  const P = text => `<p class="u6e-p">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const LAYOUT_CSS = `.simhwa-u6e-original{color:#222;font-family:inherit}.simhwa-u6e-original .u6e-p{margin:0 0 8px;line-height:1.65;word-break:keep-all}.simhwa-u6e-original .u6e-figure{display:block;width:100%;max-width:100%;height:auto;margin:8px auto;overflow:visible}.simhwa-u6e-original .u6e-concept-box{max-width:780px;margin:4px auto;border:1px solid #555}.simhwa-u6e-original .u6e-concept-head{display:grid;grid-template-columns:130px minmax(0,1fr);border-bottom:1px solid #777}.simhwa-u6e-original .u6e-concept-head>b{padding:4px 7px;font-weight:600}.simhwa-u6e-original .u6e-concept-head>b:first-child{background:#e6e6e6}.simhwa-u6e-original .u6e-concept-body{padding:8px 10px}.simhwa-u6e-original svg text{font-family:inherit}.simhwa-u6e-original .u6e-stage-label{font-size:12px;fill:#222}.simhwa-u6e-original .u6e-fraction{display:inline-grid;grid-template-rows:auto auto;vertical-align:middle;text-align:center;line-height:1.15;margin:0 .12em}.simhwa-u6e-original .u6e-fraction>span:first-child{border-bottom:1px solid currentColor;padding:0 .12em}.simhwa-u6e-original .u6e-dot-black{fill:#555;stroke:#333;stroke-width:.7}.simhwa-u6e-original .u6e-dot-open{fill:#fff;stroke:#444;stroke-width:1.25}.simhwa-u6e-original .u6e-grid-cell{stroke:#555;stroke-width:.8}.simhwa-u6e-original .u6e-wire{fill:none;stroke:#444;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}`;
  const text = (x, y, value, size = 12, anchor = "middle", extra = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" fill="#222" style="font-size:${size}px;font-family:inherit" ${extra}>${value}</text>`;
  const line = (x1, y1, x2, y2, width = 1, extra = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#444" stroke-width="${width}" stroke-linecap="round" ${extra}/>`;
  const rect = (x, y, w, h, fill = "none", width = 1, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#555" stroke-width="${width}" ${extra}/>`;
  const circle = (x, y, r, kind = "black", extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" class="u6e-dot-${kind}" ${extra}/>`;
  const figure = (kind, viewBox, aria, body, maxWidth) => `<svg class="u6e-figure" viewBox="${viewBox}" role="img" aria-label="${aria}" data-u6e-kind="${kind}" style="max-width:${maxWidth}px">${body}</svg>`;
  const mission = (number, copy) => P(`<span data-u6e-mission="${number}" aria-label="Mission ${number}" style="display:inline-flex;width:1.25em;height:1.25em;align-items:center;justify-content:center;margin-right:.35em;border-radius:50%;background:#555;color:#fff;font-size:.9em;font-weight:700;line-height:1;vertical-align:-.12em">${number}</span>${copy}`);

  const project = (x, y, z, origin, vectors) => [origin[0] + x * vectors[0][0] + y * vectors[1][0] + z * vectors[2][0], origin[1] + x * vectors[0][1] + y * vectors[1][1] + z * vectors[2][1]];
  function wireframe(cells, kind, aria, origin, vectors, viewBox, maxWidth, labels = [], extra = "") {
    const edges = new Map();
    const add = (axis, a, b) => {
      const key = `${axis}:${a.join(",")}`;
      if (!edges.has(key)) edges.set(key, { axis, a, b });
    };
    for (const [x, y, z] of cells) {
      for (const dy of [0, 1]) for (const dz of [0, 1]) add("x", [x, y + dy, z + dz], [x + 1, y + dy, z + dz]);
      for (const dx of [0, 1]) for (const dz of [0, 1]) add("y", [x + dx, y, z + dz], [x + dx, y + 1, z + dz]);
      for (const dx of [0, 1]) for (const dy of [0, 1]) add("z", [x + dx, y + dy, z], [x + dx, y + dy, z + 1]);
    }
    let body = "";
    for (const edge of edges.values()) {
      const a = project(...edge.a, origin, vectors), b = project(...edge.b, origin, vectors);
      body += line(a[0], a[1], b[0], b[1], 1.15, `data-u6e-edge="${edge.axis}"`);
    }
    for (const label of labels) {
      body += line(label.x, label.y - 7, label.toX, label.toY, .65, 'data-u6e-leader=""');
      body += text(label.x, label.y + 5, label.value, 11, "middle", `data-u6e-label="${label.value}"`);
    }
    body += extra;
    return figure(kind, viewBox, aria, body, maxWidth);
  }

  // 교재 인쇄면에서 오려 낸 원본 그림. 판서가 세는 선분(49개)·열 이름 표지는 보이지 않게 두고, 답 글자는 오른쪽 빈자리에 쓴다.
  // 성냥개비 상자: 상자를 속이 찬 정육면체로 보고, 보는 방향에 가려지는 부분은 점선, 보이는 부분은 실선으로 그린다.
  function stickBoxes(cells, origin, axes, view) {
    const names = ["x", "y", "z"], seen = new Map();
    for (const cell of cells) {
      for (let axis = 0; axis < 3; axis += 1) {
        const [p, q] = [0, 1, 2].filter(k => k !== axis);
        for (const i of [0, 1]) for (const j of [0, 1]) {
          const from = cell.slice(); from[p] += i; from[q] += j;
          const key = `${axis}:${from.join(",")}`;
          if (!seen.has(key)) seen.set(key, { axis, from });
        }
      }
    }
    const covered = point => cells.some(cell => {
      let near = 1e-4, far = 100;
      for (let k = 0; k < 3; k += 1) {
        const a = (cell[k] + 1e-4 - point[k]) / view[k], b = (cell[k] + 1 - 1e-4 - point[k]) / view[k];
        near = Math.max(near, Math.min(a, b)); far = Math.min(far, Math.max(a, b));
      }
      return near < far;
    });
    const screen = point => [0, 1].map(k => Math.round((origin[k] + point[0] * axes[0][k] + point[1] * axes[1][k] + point[2] * axes[2][k]) * 10) / 10);
    let back = "", front = "";
    for (const { axis, from } of seen.values()) {
      const at = t => from.map((v, k) => (k === axis ? v + t : v)), steps = 100, runs = [];
      for (let i = 0; i < steps; i += 1) {
        const hidden = covered(at((i + .5) / steps)), last = runs[runs.length - 1];
        if (last && last.hidden === hidden) last.end = (i + 1) / steps; else runs.push({ hidden, start: i / steps, end: (i + 1) / steps });
      }
      runs.forEach((run, index) => {
        const a = screen(at(run.start)), b = screen(at(run.end));
        const mark = index === 0 ? ` data-u6e-edge="${names[axis]}"` : "";
        const style = run.hidden ? 'stroke="#555" stroke-width="1.7" stroke-dasharray="7 5"' : 'stroke="#222" stroke-width="2.4" stroke-linecap="round"';
        const markup = `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" ${style}${mark}/>`;
        if (run.hidden) back += markup; else front += markup;
      });
    }
    return back + front;
  }
  const stickText = (x, y, value, extra = "") => `<text x="${x}" y="${y}" font-size="30" text-anchor="middle" fill="#222" ${extra}>${value}</text>`;

  function conceptBoxes() {
    const cells = [];
    for (let row = 0; row < 3; row += 1) for (let col = row; col < 3; col += 1) cells.push([col, row, 0]);
    const labels = [[107, 178, 88, 385], [228, 248, 218, 385], [349, 318, 358, 385]].map(([x1, y1, x2, y2], i) =>
      `<line x1="${x1}" y1="${y1 + 8}" x2="${x2}" y2="${y2}" stroke="#555" stroke-width="1.2"/>` + stickText(x2, y2 + 38, `${i + 1}열`, `data-u6e-label="${i + 1}열"`)).join("");
    const body = stickBoxes(cells, [30, 106], [[87, 0], [34, 70], [0, -84]], [-34 / 87, 1, 70 / 84]);
    return figure("concept-box-array", "0 0 700 460", "교재 그림: 성냥개비로 만든 상자 모양이 1열, 2열, 3열로 계단처럼 늘어나는 그림", body + labels + stickText(470, 175, "…", 'data-u6e-ellipsis=""'), 520);
  }

  function mission3Boxes() {
    const cells = [];
    for (let step = 0; step < 3; step += 1) for (let level = 0; level <= step; level += 1) cells.push([0, step, level]);
    const body = stickBoxes(cells, [45, 420], [[90, 3], [85, -38], [0, -98]], [85 / 90, -1, (38 + 3 * 85 / 90) / 98]);
    const dots = [0, 1, 2].map(i => `<circle cx="265" cy="${455 + i * 42}" r="6" fill="#444" data-u6e-ellipsis="vertical"/>`).join("");
    return figure("mission3-box-stairs", "0 0 700 570", "교재 그림: 성냥개비 상자가 아래 3개, 가운데 2개, 위 1개로 쌓인 계단 모양과 아래쪽 줄임표", body + dots, 340);
  }

  function arrow(x1, y, x2) {
    return line(x1, y, x2 - 6, y, 1.6, 'data-u6e-arrow-line=""') + `<path d="M${x2 - 11} ${y - 5}L${x2} ${y}L${x2 - 11} ${y + 5}Z" fill="#444" data-u6e-arrow-head=""/>`;
  }

  function fibSquares() {
    const u = 15, gap = 22;
    const tiles = [
      { squares: [[0, 0, 1]] },
      { squares: [[0, 0, 1], [0, 1, 1]] },
      { squares: [[0, 0, 1], [0, 1, 1], [1, 0, 2]] },
      { squares: [[0, 0, 1], [0, 1, 1], [1, 0, 2], [0, 2, 3]] },
      { squares: [[0, 0, 1], [0, 1, 1], [1, 0, 2], [0, 2, 3], [3, 0, 5]] }
    ];
    const widths = [1, 1, 3, 3, 8], heights = [1, 2, 2, 5, 5];
    let x = 4, body = "", positions = [];
    for (let stage = 0; stage < tiles.length; stage += 1) {
      const top = 42 + (5 - heights[stage]) * u / 2;
      const start = x;
      for (let k = 0; k < tiles[stage].squares.length; k += 1) {
        const [sx, sy, size] = tiles[stage].squares[k];
        body += rect(start + sx * u, top + sy * u, size * u, size * u, "#fff", .85, `data-u6e-square="${k + 1}" data-u6e-stage="${stage + 1}"`);
      }
      body += rect(start, top, widths[stage] * u, heights[stage] * u, "none", 1.1, `data-u6e-outline="${stage + 1}"`);
      positions.push({ x: start, y: top, w: widths[stage] * u, h: heights[stage] * u });
      x += widths[stage] * u + gap;
      if (stage < tiles.length - 1) body += arrow(x - gap + 3, 80, x - 4);
    }
    body += text(x + 4, 80, "…", 15, "start", 'data-u6e-ellipsis=""');
    const width = x + 32;
    return figure("example51-fibonacci-squares", `0 0 ${width} 124`, "한 변이 1인 정사각형부터 1, 2, 3, 5의 크기로 이어 붙인 다섯 그림과 오른쪽 줄임표", body, 560);
  }

  function pentagonVertices(cx, cy, r) {
    return Array.from({ length: 5 }, (_, i) => {
      const a = (-90 + i * 72) * Math.PI / 180;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    });
  }
  function pentagonLayer(anchorX, anchorY, r, count, key, skipAnchor, chords) {
    const cx = anchorX + r * .9510565163, cy = anchorY + r * .3090169944;
    const v = pentagonVertices(cx, cy, r), extras = count - 5;
    const onSide = Array.from({ length: 5 }, (_, i) => Math.floor(extras / 5) + (i < extras % 5 ? 1 : 0));
    const points = [];
    for (let i = 0; i < 5; i += 1) {
      points.push(v[i]);
      for (let k = 1; k <= onSide[i]; k += 1) {
        const t = k / (onSide[i] + 1), next = v[(i + 1) % 5];
        points.push([v[i][0] + (next[0] - v[i][0]) * t, v[i][1] + (next[1] - v[i][1]) * t]);
      }
    }
    const coords = points.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    let body = `<polygon points="${coords}" fill="none" stroke="#555" stroke-width=".9" data-u6e-pentagon="${key}"/>`;
    if (chords) body += line(v[4][0], v[4][1], v[1][0], v[1][1], .8, `data-u6e-chord="${key}"`) + line(v[4][0], v[4][1], v[2][0], v[2][1], .8, `data-u6e-chord="${key}"`);
    points.forEach(([x, y], i) => {
      if (skipAnchor && Math.hypot(x - anchorX, y - anchorY) < .15) return;
      body += circle(x, y, 2.2, "black", `data-u6e-dot="${key}" data-u6e-dot-index="${i + 1}"`);
    });
    return body;
  }

  function pentagonProgress(kind, labelPrefix, maxWidth, chords = false) {
    const anchors = [[24, 88], [126, 96], [229, 104]], radii = [13, 27, 41], boundaryDots = [5, 8, 11];
    let body = "";
    for (let stage = 1; stage <= 3; stage += 1) {
      for (let ring = 0; ring < stage; ring += 1) {
        body += pentagonLayer(anchors[stage - 1][0], anchors[stage - 1][1], radii[ring], boundaryDots[ring], `${stage}-${ring + 1}`, ring > 0, chords);
      }
      body += text([42, 147, 270][stage - 1], 166, labelPrefix[stage - 1], 10.5, "middle", `data-u6e-stage-label="${stage}"`);
    }
    body += text(367, 88, "…", 15, "middle", 'data-u6e-ellipsis=""');
    return figure(kind, "0 0 390 180", "점이 오각형 모양으로 늘어나는 첫째, 둘째, 셋째 그림과 줄임표", body, maxWidth);
  }

  function pentagonDotFigures() {
    return pentagonProgress("example52-pentagon-dots", ["첫 번째", "두 번째", "세 번째"], 420);
  }
  function mission1Pentagons() {
    return pentagonProgress("mission1-pentagonal-dots", ["1단계", "2단계", "3단계"], 470, true);
  }

  function centeredHexDots() {
    const rowsByStage = [
      [[1]],
      [[2, 2], [3, 3], [2, 2]],
      [[3, 3], [4, 4], [5, 5], [4, 4], [3, 3]],
      [[4, 4], [5, 5], [6, 6], [7, 7], [6, 6], [5, 5], [4, 4]]
    ];
    const centers = [28, 106, 218, 376], cy = 72, dx = 12, dy = 11;
    let body = "";
    for (let s = 0; s < rowsByStage.length; s += 1) {
      const rows = rowsByStage[s];
      for (let r = 0; r < rows.length; r += 1) {
        const count = rows[r][0], y = cy + (r - (rows.length - 1) / 2) * dy;
        for (let c = 0; c < count; c += 1) {
          const x = centers[s] + (c - (count - 1) / 2) * dx;
          body += circle(x, y, 3.1, "black", `data-u6e-dot="${s + 1}"`);
        }
      }
      body += text(centers[s], 121, ["첫째", "둘째", "셋째", "넷째"][s], 10.5, "middle", `data-u6e-stage-label="${s + 1}"`);
    }
    body += text(442, 70, "…", 15, "middle", 'data-u6e-ellipsis=""');
    return figure("example53-centered-hex-dots", "0 0 470 145", "첫째 1개, 둘째 7개, 셋째 19개, 넷째 37개의 가운데 육각형 모양 바둑돌과 줄임표", body, 500);
  }

  function tileStages() {
    let body = "";
    const starts = [16, 91, 184, 294], yBase = 24, cell = 12;
    body += rect(starts[0], yBase + 18, 24, 24, "#999", .8, 'data-u6e-single-tile=""');
    const sizes = [4, 6, 8];
    for (let ix = 0; ix < sizes.length; ix += 1) {
      const n = sizes[ix], x0 = starts[ix + 1], y0 = yBase + (8 - n) * cell / 2;
      for (let r = 0; r < n; r += 1) for (let c = 0; c < n; c += 1) {
        const depth = Math.min(r, c, n - 1 - r, n - 1 - c);
        const fromCenter = n / 2 - 1 - depth;
        const fill = fromCenter % 2 === 0 ? "#888" : "#fff";
        body += rect(x0 + c * cell, y0 + r * cell, cell, cell, fill, .65, `data-u6e-tile="${ix + 2}" data-u6e-tone="${fill === "#888" ? "black" : "white"}"`);
      }
    }
    ["첫째", "둘째", "셋째", "넷째"].forEach((label, i) => { body += text(starts[i] + (i ? sizes[i - 1] * cell / 2 : 12), 133, label, 10.5, "middle", `data-u6e-stage-label="${i + 1}"`); });
    body += text(413, 70, "…", 15, "middle", 'data-u6e-ellipsis=""');
    return figure("example54-alternating-tiles", "0 0 430 155", "첫째 검은 타일 하나, 둘째 4×4, 셋째 6×6, 넷째 8×8 격자. 바깥 사각형 띠의 색이 검은색과 흰색으로 번갈아 나타나며 줄임표가 있다", body, 450);
  }

  function dotArray(rows, stage, left, top, size = 8.2, gap = 15) {
    let body = "";
    rows.forEach((row, r) => {
      const x0 = left; // 교재는 줄 왼쪽 끝을 맞춘 계단 모양
      row.forEach((tone, c) => { body += circle(x0 + c * gap, top + r * gap, size / 2, tone === "B" ? "black" : "open", `data-u6e-stone="${stage}" data-u6e-tone="${tone === "B" ? "black" : "white"}"`); });
    });
    return body;
  }
  function mission2Stones() {
    const stages = [
      [["W", "B"], ["B", "B"]],
      [["W", "B"], ["B", "B", "W"], ["W", "W", "W"]],
      [["W", "B"], ["B", "B", "W"], ["W", "W", "W", "B"], ["B", "B", "B", "B"]],
      [["W", "B"], ["B", "B", "W"], ["W", "W", "W", "B"], ["B", "B", "B", "B", "W"], ["W", "W", "W", "W", "W"]]
    ];
    const lefts = [29, 115, 219, 344], tops = [28, 24, 20, 17];
    let body = "";
    for (let i = 0; i < stages.length; i += 1) {
      body += dotArray(stages[i], i + 1, lefts[i], tops[i], 8.6, 15);
      body += text(lefts[i] + (i + 1) * 7.5, 112, `${i + 1}째 번`, 10.5, "middle", `data-u6e-stage-label="${i + 1}"`);
    }
    body += text(424, 51, "…", 14, "middle", 'data-u6e-ellipsis="horizontal"');
    return figure("mission2-staggered-stones", "0 0 455 130", "1째 번부터 4째 번까지 흰 바둑돌과 검은 바둑돌이 어긋나게 늘어나는 그림과 오른쪽 줄임표", body, 460);
  }

  function triangularMatchsticks(order, x0, y0, unit) {
    const nodes = new Set(), edges = new Set();
    const point = (x, y) => `${x0 + x * unit},${y0 + y * unit}`;
    const add = (a, b) => { const key = [a, b].sort().join("|"); edges.add(key); };
    for (let row = 0; row < order; row += 1) {
      const y = row;
      const apices = Array.from({ length: row + 1 }, (_, col) => -row + 2 * col);
      for (const x of apices) {
        const top = point(x, y), left = point(x - 1, y + 1), right = point(x + 1, y + 1);
        add(top, left); add(top, right);
        nodes.add(top); nodes.add(left); nodes.add(right);
      }
      for (let k = 0; k < apices.length - 1; k += 1) add(point(apices[k], y), point(apices[k + 1], y));
    }
    return [...edges].map((edge, i) => {
      const [a, b] = edge.split("|").map(p => p.split(",").map(Number));
      return line(a[0], a[1], b[0], b[1], 2.3, `data-u6e-matchstick="${order}" data-u6e-match-index="${i + 1}"`);
    }).join("");
  }
  function mission4Matches() {
    const unit = 18, positions = [[34, 34, 1], [151, 48, 2], [329, 65, 3]], widths = [60, 110, 165];
    let body = "";
    for (let i = 0; i < positions.length; i += 1) {
      const [x, y, order] = positions[i];
      body += triangularMatchsticks(order, x + (order - 1) * unit, y, unit);
      body += text(x + (order - 1) * unit, 145, ["첫 번째", "두 번째", "세 번째"][i], 10.5, "middle", `data-u6e-stage-label="${i + 1}"`);
    }
    body += text(493, 67, "…", 15, "middle", 'data-u6e-ellipsis=""');
    return figure("mission4-triangular-matchsticks", "0 0 520 160", "첫 번째는 V 모양 성냥개비 2개, 두 번째는 7개, 세 번째는 15개인 삼각형 배열과 줄임표", body, 520);
  }

  function mission5Stones() {
    const rows = [
      ["B", "W", "B", "W", "B"],
      ["W", "W", "B", "W", "B"],
      ["B", "B", "B", "W", "B"],
      ["W", "W", "W", "W", "B"],
      ["B", "B", "B", "B", "B"]
    ];
    let body = dotArray(rows, 1, 26, 24, 9, 22);
    body += text(153, 67, "…", 14, "middle", 'data-u6e-ellipsis="horizontal"');
    [0, 1, 2].forEach(i => { body += circle(92, 139 + i * 7, 1.5, "black", 'data-u6e-ellipsis="vertical"'); });
    return figure("mission5-black-white-stones", "0 0 175 165", "5행 5열 바둑돌 배열. 검은 돌과 흰 돌의 위치가 규칙적으로 바뀌며, 오른쪽과 아래에 줄임표가 있다", body, 300);
  }

  function hexCell(cx, cy, r, key) {
    const points = Array.from({ length: 6 }, (_, i) => {
      const a = (-30 + i * 60) * Math.PI / 180;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    }).join(" ");
    return `<polygon points="${points}" fill="#fff" stroke="#555" stroke-width=".9" data-u6e-hex="${key}"/>`;
  }
  function hexCluster(stage, cx, cy) {
    const rowCounts = stage === 1 ? [1] : stage === 2 ? [2, 3, 2] : [3, 4, 5, 4, 3];
    const r = 13, dx = Math.sqrt(3) * r, dy = 1.5 * r;
    let body = "";
    rowCounts.forEach((count, row) => {
      const y = cy + (row - (rowCounts.length - 1) / 2) * dy;
      for (let col = 0; col < count; col += 1) {
        const x = cx + (col - (count - 1) / 2) * dx;
        body += hexCell(x, y, r, `${stage}`);
      }
    });
    return body;
  }
  function mission6Hexagons() {
    let body = "";
    body += hexCluster(1, 26, 72) + text(26, 111, "첫째", 10.5, "middle", 'data-u6e-stage-label="1"');
    body += arrow(48, 72, 65);
    body += hexCluster(2, 111, 72) + text(111, 116, "둘째", 10.5, "middle", 'data-u6e-stage-label="2"');
    body += arrow(152, 72, 171);
    body += hexCluster(3, 246, 72) + text(246, 141, "셋째", 10.5, "middle", 'data-u6e-stage-label="3"');
    body += arrow(307, 72, 326) + text(348, 72, "…", 15, "middle", 'data-u6e-ellipsis=""');
    return figure("mission6-hexagons", "0 0 370 160", "첫째 정육각형 1개, 둘째 7개, 셋째 19개로 늘어나는 그림과 오른쪽 줄임표", body, 390);
  }

  const out = {};
  const put = (suffix, item) => {
    item.prompt = `<div class="simhwa-u6e-original"><style>${LAYOUT_CSS}</style>${item.prompt}</div>`;
    out[`4-1-u6-${suffix}`] = item;
  };

  // 개념탐구 5: 원문 헤더·문장을 그대로 두고 1열, 2열, 3열의 상자 뼈대만 그린다.
  put("t5", {
    prompt: `<div class="u6e-concept-box"><div class="u6e-concept-head"><b>개념탐구 5</b><b>나열한 도형에서의 규칙</b></div><div class="u6e-concept-body">${P("다음과 같이 성냥개비로 상자 모양을 만들었을 때, 8열까지 만들려면 필요한 성냥개비는 모두 몇 개인가?")}${conceptBoxes()}</div></div>`,
    answer: "229개",
    solution: steps(
      "각 가로 방향에서 한쪽 줄의 성냥개비 수는 2+3+4+5+6+7+8+9=44개입니다.",
      "반대쪽 줄까지 합치면 가로 방향마다 2×44=88개이고, 두 가로 방향은 각각 88개입니다.",
      "세로 방향은 2+3+4+5+6+7+8+9+9=53개입니다.",
      "88+88+53=229(개)입니다."
    )
  });

  // 예제 5-1: 그림은 차례로 이어 붙인 정사각형의 실제 모양이다.
  put("t5-2", {
    prompt: P("정사각형 하나를 그린 뒤, 다음과 같이 정사각형을 계속 하나씩 더 그린다고 한다. 처음 그리는 정사각형의 한 변의 길이가 1cm라면, 10번째 그리는 정사각형의 한 변의 길이는 몇 cm인가?") + fibSquares(),
    answer: "55cm",
    solution: steps(
      "새 정사각형의 한 변의 길이는 바로 앞 두 정사각형의 한 변의 길이를 더한 값입니다.",
      "한 변의 길이는 1, 1, 2, 3, 5, 8, 13, 21, 34, 55cm입니다.",
      "따라서 10번째 정사각형의 한 변의 길이는 55cm입니다."
    )
  });

  // 예제 5-2: 오각형 경계에 놓인 점은 그림 단계별로 5, 12, 22개다.
  put("t5-3", {
    prompt: P("오른쪽 그림과 같이 바둑돌을 오각형 모양이 되도록 놓았을 때 7번째 모양에서 사용된 바둑돌의 개수를 구하여라.") + pentagonDotFigures(),
    answer: "92개",
    solution: steps(
      "첫째, 둘째, 셋째 모양은 각각 5개, 12개, 22개입니다.",
      "늘어나는 수는 7개, 10개, 13개, …로 3개씩 커집니다.",
      "7번째는 5+7+10+13+16+19+22=92(개)입니다."
    )
  });

  // 예제 5-3: 가운데에서 바깥으로 육각형 모양을 넓힌다.
  put("t5-4", {
    prompt: P("오른쪽 그림과 같은 규칙으로 바둑돌을 늘어놓았을 때, 6번째에는 바둑돌을 몇 개 놓아야 하는가?") + centeredHexDots(),
    answer: "91개",
    solution: steps(
      "첫째부터 넷째까지는 1개, 7개, 19개, 37개입니다.",
      "늘어나는 수는 6개, 12개, 18개, 24개, 30개로 6개씩 커집니다.",
      "6번째는 1+6+12+18+24+30=91(개)입니다."
    )
  });

  // 예제 5-4: 검은색·흰색 타일의 동심 사각 띠를 원문 배열로 나타낸다.
  put("t5-5", {
    prompt: P("오른쪽 그림과 같이 검은색 타일과 흰색 타일을 일정한 규칙에 따라 붙여 놓았다. 16번째에 놓이는 모양에서 검은색 타일과 흰색 타일은 각각 몇 개인가?") + tileStages(),
    answer: "검은색 480개, 흰색 544개",
    solution: steps(
      "16번째 모양은 한 변이 32칸이므로 타일은 모두 32×32=1024개입니다.",
      "가운데 검은색 2×2 타일 4개와 검은색 띠 20+36+52+68+84+100+116개를 더하면 480개입니다.",
      "흰색 띠는 12+28+44+60+76+92+108+124=544개입니다.",
      "480+544=1024이므로 검은색 480개, 흰색 544개입니다."
    )
  });

  // Mission 1: 원문 오각형 점 배열과 단계 이름을 보존한다.
  put("t5-6", {
    prompt: mission(1, "다음 그림은 점을 오각형 모양으로 늘어놓은 것이다. 10단계에서 늘어놓은 점의 개수는 모두 몇 개인가?") + mission1Pentagons(),
    answer: "176개",
    solution: steps(
      "첫째부터 셋째까지 점은 5개, 12개, 22개입니다.",
      "각 단계에서 더하는 점은 7개, 10개, 13개, …로 3개씩 늘어납니다.",
      "10단계는 5+7+10+13+16+19+22+25+28+31=176(개)입니다."
    )
  });

  // Mission 2: 흰 바둑돌과 검은 바둑돌의 배열·1째 번 표기를 그대로 그린다.
  put("t5-7", {
    prompt: mission(2, "그림과 같이 일정한 규칙으로 바둑돌을 10번째까지 나열한다. 10번째에 사용한 바둑돌은 모두 몇 개인가?") + mission2Stones(),
    answer: "76개",
    solution: steps(
      "1째 번부터 4째 번까지는 4개, 8개, 13개, 19개입니다.",
      "늘어나는 바둑돌은 4개, 5개, 6개, …로 매번 1개씩 많아집니다.",
      "10번째는 4+4+5+6+7+8+9+10+11+12=76(개)입니다."
    )
  });

  // Mission 3: 1층부터 높이가 하나씩 늘어나는 상자 계단.
  put("t5-8", {
    prompt: mission(3, "다음 그림과 같이 성냥개비로 상자 모양을 만들 때, 10층까지 만들려면 필요한 성냥개비는 모두 몇 개인가?") + mission3Boxes(),
    answer: "336개",
    solution: steps(
      "가로 방향과 세로 방향의 성냥개비는 각각 2×(2+3+4+5+6+7+8+9+10+11)=130개입니다.",
      "깊이 방향의 성냥개비는 2+3+4+5+6+7+8+9+10+11+11=76개입니다.",
      "130+130+76=336(개)입니다."
    )
  });

  // Mission 4: V 모양 성냥개비가 삼각형으로 늘어나는 원문 그림.
  put("t5-9", {
    prompt: mission(4, "다음 그림에서처럼 일정한 규칙에 따라 성냥개비로 모양을 만들었다. 첫 번째는 성냥개비 두 개로, 두 번째는 성냥개비 7개로, 세 번째는 성냥개비 15개로, … 이렇게 하면 20번째 모양은 몇 개의 성냥개비로 만들어지는가?") + mission4Matches(),
    answer: "610개",
    solution: steps(
      "성냥개비 수는 2개, 7개, 15개이고, 늘어나는 수는 5개, 8개로 3개씩 커집니다.",
      "20번째까지 늘어나는 수는 5, 8, 11, …, 59입니다.",
      "2+(5+8+11+…+59)=610(개)입니다."
    )
  });

  // Mission 5: 5×5 배열에서 보이는 검은색·흰색 바둑돌을 그대로 보인다.
  put("t5-10", {
    prompt: mission(5, "흰 바둑돌과 검은 바둑돌이 다음과 같이 규칙적으로 놓여 있다. 이런 규칙으로 놓인 바둑돌이 모두 121개일 때, 검은 바둑돌은 몇 개인가?") + mission5Stones(),
    answer: "66개",
    solution: steps(
      "121개는 11×11개로 놓인 것입니다.",
      "각 가로줄에는 검은 바둑돌이 1개부터 11개까지 한 번씩 놓입니다.",
      "1+2+3+4+5+6+7+8+9+10+11=66(개)입니다."
    )
  });

  // Mission 6: 육각형은 첫째 1개에서 바깥쪽 띠를 한 겹씩 더한다.
  put("t5-11", {
    prompt: mission(6, "성냥개비로 다음과 같은 모양을 규칙적으로 만들 때, 7번째에 모양에 들어있는 정육각형은 모두 몇 개인가?") + mission6Hexagons(),
    answer: "127개",
    solution: steps(
      "첫째부터 셋째까지 정육각형은 1개, 7개, 19개입니다.",
      "바깥쪽에 더해지는 정육각형은 6개, 12개, 18개, …입니다.",
      "7번째는 1+6+12+18+24+30+36=127(개)입니다."
    )
  });

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);
