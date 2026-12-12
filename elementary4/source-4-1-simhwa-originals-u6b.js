// 4-1 심화 6단원 두 번째 배치(인쇄 64~65쪽, PDF 68~69쪽) 원문.
// 숫자·기호·순서는 300dpi 원본 렌더와 대조했다. 계산 답은 별도 감사 코드로 검산한다.
(function (root) {
  "use strict";

  const P = text => `<p style="margin:0 0 8px;line-height:1.65;word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const mission = (number, text) => P(`<span data-u6b-mission="${number}" aria-label="Mission ${number}" style="display:inline-flex;width:1.25em;height:1.25em;align-items:center;justify-content:center;margin-right:.35em;border-radius:50%;background:#555;color:#fff;font-size:.9em;font-weight:700;line-height:1;vertical-align:-.12em">${number}</span>${text}`);
  const svgText = (x, y, value, size = 16, anchor = "middle", attrs = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222" ${attrs}>${value}</text>`;
  const figure = (viewBox, aria, body, maxWidth = 520, kind = "") => `<svg class="u6b-figure" viewBox="${viewBox}" style="display:block;width:100%;max-width:${maxWidth}px;height:auto;margin:8px auto" role="img" aria-label="${aria}" data-board-target="" data-u6b-kind="${kind}">${body}</svg>`;
  const frac = (a, b) => `<span class="math-fraction" role="img" aria-label="${b}분의 ${a}"><span>${a}</span><span>${b}</span></span>`;

  function conceptTable() {
    const data = [
      [1, 2, 5, 10, 17, 26],
      [4, 3, 6, 11, 18, 27],
      [9, 8, 7, 12, 19, 28],
      [16, 15, 14, 13, 20, 29],
      [25, 24, 23, 22, 21, 30],
      [36, 35, 34, 33, 32, 31]
    ];
    const x0 = 78, y0 = 42, cw = 41, ch = 31;
    let body = "";
    for (let col = 0; col < 6; col += 1) {
      body += svgText(x0 + cw * (col + .5), 17, `${col + 1}열`, 13, "middle", `data-u6b-col="${col + 1}"`);
    }
    for (let row = 0; row < 6; row += 1) {
      body += svgText(36, y0 + ch * (row + .5), `${row + 1}행`, 13, "middle", `data-u6b-row-label="${row + 1}"`);
      for (let col = 0; col < 6; col += 1) {
        const x = x0 + cw * col, y = y0 + ch * row;
        body += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#fff" stroke="#444" stroke-width=".75"/>`;
        body += svgText(x + cw / 2, y + ch / 2, data[row][col], 15, "middle", `data-u6b-cell="${row + 1},${col + 1}"`);
      }
      body += svgText(x0 + cw * 6 + 12, y0 + ch * (row + .5), "…", 17, "middle", `data-u6b-row-dots="${row + 1}"`);
    }
    for (let col = 0; col < 6; col += 1) body += svgText(x0 + cw * (col + .5), y0 + ch * 6 + 13, "⋮", 17, "middle", `data-u6b-col-dots="${col + 1}"`);
    return figure("0 0 390 265", "1행부터 6행과 1열부터 6열까지의 표. 행별 수는 1 2 5 10 17 26; 4 3 6 11 18 27; 9 8 7 12 19 28; 16 15 14 13 20 29; 25 24 23 22 21 30; 36 35 34 33 32 31", body, 390, "concept-table");
  }

  function diagonalArray() {
    const rows = [
      ["1", "2", "4", "7", "11", "…"],
      ["3", "5", "8", "12", "…"],
      ["6", "9", "13", "…"],
      ["10", "14", "…"],
      ["15", "…"]
    ];
    const x0 = 142, dx = 46, y0 = 28, dy = 39;
    let body = `<defs><marker id="u6b-arrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="#333"/></marker></defs>`;
    for (let row = 0; row < rows.length; row += 1) {
      const y = y0 + row * dy;
      body += svgText(8, y, ["첫째 줄", "둘째 줄", "셋째 줄", "넷째 줄", "다섯째 줄"][row], 14, "start", `data-u6b-row-label="${row + 1}"`);
      body += `<line x1="92" y1="${y}" x2="126" y2="${y}" stroke="#333" stroke-width=".8" marker-end="url(#u6b-arrow)"/>`;
      rows[row].forEach((value, col) => {
        const x = x0 + col * dx;
        body += svgText(x, y, value, 16, "middle", `data-u6b-array="${row + 1},${col + 1}"`);
      });
    }
    // 원문에서 같은 대각선의 다음 수를 가리키는 가는 화살표.
    for (let diagonal = 2; diagonal <= 5; diagonal += 1) {
      const count = diagonal - 1;
      for (let step = 0; step < count; step += 1) {
        const fromRow = step, fromCol = diagonal - step - 1;
        const toRow = step + 1, toCol = diagonal - step - 2;
        if (fromRow >= rows.length || toRow >= rows.length || !rows[fromRow][fromCol] || !rows[toRow][toCol]) continue;
        const x1 = x0 + fromCol * dx - 5, y1 = y0 + fromRow * dy + 10;
        const x2 = x0 + toCol * dx + 5, y2 = y0 + toRow * dy - 10;
        body += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#555" stroke-width=".75" marker-end="url(#u6b-arrow)"/>`;
      }
    }
    body += svgText(142, y0 + dy * 5, "⋮", 17, "middle", `data-u6b-continuation=""`);
    return figure("0 0 405 240", "자연수 배열: 첫째 줄 1 2 4 7 11, 둘째 줄 3 5 8 12, 셋째 줄 6 9 13, 넷째 줄 10 14, 다섯째 줄 15. 대각선 화살표와 이어짐 표시", body, 405, "diagonal-array");
  }

  function pascalTriangle() {
    const rows = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]];
    const xCenter = 250, y0 = 20, dy = 35, dx = 38;
    let body = "";
    rows.forEach((row, rowIndex) => {
      const y = y0 + rowIndex * dy;
      body += svgText(5, y, ["첫 번째 행", "두 번째 행", "세 번째 행", "네 번째 행", ""][rowIndex], 13, "start", `data-u6b-row-label="${rowIndex + 1}"`);
      const start = xCenter - ((row.length - 1) * dx) / 2;
      row.forEach((value, col) => {
        const x = start + col * dx;
        body += svgText(x, y, value, 17, "middle", `data-u6b-pascal="${rowIndex + 1},${col + 1}"`);
      });
    });
    body += svgText(14, y0 + dy * 4, "⋮", 18, "middle");
    body += svgText(xCenter, y0 + dy * 5, "⋮", 20, "middle", `data-u6b-pascal-continuation=""`);
    return figure("0 0 315 205", "수 배열: 첫 번째 행 1, 두 번째 행 1 1, 세 번째 행 1 2 1, 네 번째 행 1 3 3 1, 다음 행 1 4 6 4 1, 아래로 이어짐", body, 315, "pascal-triangle");
  }

  function spiralThirty() {
    const rows = [
      ["1", "4", "9", "16", "", ""],
      ["2", "3", "8", "15", "", ""],
      ["5", "6", "7", "14", "", ""],
      ["10", "11", "12", "13", "", ""],
      ["17", "18", "19", "…", "", ""],
      ["", "", "", "", "", ""]
    ];
    const x0 = 22, y0 = 18, cw = 34, ch = 31;
    let body = `<defs><marker id="u6b-arrow-small" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="#333"/></marker></defs>`;
    for (let r = 0; r < 6; r += 1) {
      for (let c = 0; c < 6; c += 1) {
        const x = x0 + cw * c, y = y0 + ch * r;
        body += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#fff" stroke="#555" stroke-width=".8"/>`;
        if (rows[r][c]) body += svgText(x + cw / 2, y + ch / 2, rows[r][c], 13, "middle", `data-u6b-grid="${r + 1},${c + 1}"`);
      }
    }
    body += svgText(x0 + cw * 6 + 17, y0 + ch * 2.5, "…", 17, "middle");
    for (let c = 0; c < 6; c += 1) body += svgText(x0 + cw * (c + .5), y0 + ch * 6 + 12, "⋮", 15, "middle");
    body += svgText(x0 + cw * 6 + 17, y0 + ch * 5.6, "⋮", 15, "middle");
    // 오른쪽 30칸과 아래 30칸은 원문처럼 끝부분만 그려 생략을 표시한다.
    const sideX = x0 + cw * 6 + 24, sideY = y0 + 4, stripW = 29, stripH = 22;
    for (let i = 0; i < 3; i += 1) body += `<rect x="${sideX}" y="${sideY + i * stripH}" width="${stripW}" height="${stripH}" fill="#fff" stroke="#555" stroke-width=".8"/>`;
    body += svgText(sideX + stripW / 2, sideY + stripH * 3 + 6, "⋮", 16, "middle");
    const sideBottom = sideY + stripH * 3 + 35;
    for (let i = 0; i < 3; i += 1) body += `<rect x="${sideX}" y="${sideBottom + i * stripH}" width="${stripW}" height="${stripH}" fill="#fff" stroke="#555" stroke-width=".8"/>`;
    body += `<path d="M${sideX + 36} ${sideY}h6v${sideBottom + stripH * 3 - sideY}h-6" fill="none" stroke="#555" stroke-width=".9"/>`;
    body += svgText(sideX + 65, sideY + 75, "30칸", 13, "start");
    const bottomY = y0 + ch * 6 + 22, bottomX = x0;
    for (let i = 0; i < 3; i += 1) body += `<rect x="${bottomX + i * cw}" y="${bottomY}" width="${cw}" height="27" fill="#fff" stroke="#555" stroke-width=".8"/>`;
    body += svgText(bottomX + cw * 3 + 17, bottomY + 14, "…", 17, "middle");
    const lastStart = bottomX + cw * 4 + 18;
    for (let i = 0; i < 3; i += 1) body += `<rect x="${lastStart + i * cw}" y="${bottomY}" width="${cw}" height="27" fill="#fff" stroke="#555" stroke-width=".8"/>`;
    body += svgText(bottomX + cw * 2.8, bottomY + 48, "30칸", 13, "middle");
    body += `<circle cx="${lastStart + cw * 2 + cw / 2}" cy="${bottomY + 13.5}" r="9" fill="#fff" stroke="#333" stroke-width=".8" data-u6b-end-circle=""/>`;
    body += svgText(lastStart + cw * 2 + cw / 2, bottomY + 13.5, "㉠", 12, "middle", `data-u6b-end=""`);
    return figure("0 0 405 325", "30칸씩인 정사각 표의 시작 부분과 마지막 행·열의 일부. 1 4 9 16, 2 3 8 15, 5 6 7 14, 10 11 12 13, 17 18 19, 오른쪽 끝과 아래 끝은 30칸이며 맨 끝 칸은 ㉠", body, 405, "spiral-thirty");
  }

  // 교재 인쇄면(70dpi 아님, 300dpi 스캔)에서 오려 낸 원본 그림. 숫자 위치마다 보이지 않는 글자를 두어 판서가 그대로 쓴다.
  const HANDS_SCAN = "data:image/png;base64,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";
  function hands() {
    const fingers = ["엄지", "검지", "가운데", "약지", "새끼"];
    // [손, 손가락 번호(0=엄지), 수, x, y] — 원본 그림 위의 숫자 위치
    const spots = [
      ["left", 3, 33, 88, 75], ["left", 2, 34, 146, 62], ["left", 1, 35, 201, 67], ["left", 0, 36, 250, 85],
      ["left", 3, 31, 88, 112], ["left", 2, 30, 146, 100], ["left", 1, 29, 200, 107], ["left", 0, 28, 250, 130],
      ["left", 4, 32, 40, 127], ["left", 3, 15, 88, 150], ["left", 2, 16, 146, 135], ["left", 1, 17, 200, 146],
      ["left", 3, 13, 88, 185], ["left", 2, 12, 146, 173], ["left", 1, 11, 200, 183], ["left", 4, 14, 44, 226],
      ["left", 0, 18, 250, 229], ["left", 0, 10, 251, 269],
      ["right", 2, 25, 531, 20], ["right", 3, 26, 473, 40], ["right", 3, 24, 577, 40], ["right", 2, 21, 531, 66],
      ["right", 4, 27, 421, 77], ["right", 3, 20, 473, 85], ["right", 3, 22, 577, 86], ["right", 4, 19, 421, 129],
      ["right", 4, 23, 630, 125], ["right", 2, 7, 531, 145], ["right", 1, 8, 473, 164], ["right", 3, 6, 580, 158],
      ["right", 2, 3, 531, 183], ["right", 1, 2, 473, 201], ["right", 3, 4, 580, 196], ["right", 0, 9, 423, 219],
      ["right", 4, 5, 629, 233], ["right", 0, 1, 425, 266]
    ];
    let body = `<image style="mix-blend-mode:multiply" href="${HANDS_SCAN}" x="0" y="0" width="675" height="498"/>`;
    for (const [hand, f, n, x, y] of spots) body += svgText(x, y, n, 20, "middle", `data-u6b-finger="${hand}-${fingers[f]}-${n}" fill-opacity="0"`);
    body += svgText(145, 442, "왼손", 20, "middle", `data-u6b-hand="left" fill-opacity="0"`);
    body += svgText(535, 442, "오른손", 20, "middle", `data-u6b-hand="right" fill-opacity="0"`);
    return figure("0 0 675 498", "교재 그림: 왼손과 오른손의 손가락에 1부터 36까지 차례로 표시한 그림. 오른손 1~9, 왼손 10~18, 오른손 19~27, 왼손 28~36", body, 520, "hands");
  }

  function mission1Triangle() {
    const rows = [
      ["1", "1"],
      ["1", "2", "1"],
      ["1", "4", "4", "1"],
      ["1", null, null, "6", "1"],
      ["1", "8", null, "20", "8", "1"],
      ["1", null, null, "50", "㉠", "10", "1"]
    ];
    const cx = 270, y0 = 25, dy = 43, dx = 44;
    let body = "";
    rows.forEach((row, rowIndex) => {
      const y = y0 + rowIndex * dy, start = cx - (row.length - 1) * dx / 2;
      row.forEach((value, col) => {
        const x = start + col * dx;
        if (value === null || value === "㉠") {
          body += `<rect x="${x - 19}" y="${y - 17}" width="38" height="34" fill="#fff" stroke="#222" stroke-width="1" data-u6b-triangle-slot="${rowIndex + 1},${col + 1}"/>`;
          if (value) body += svgText(x, y, value, 16, "middle", `data-u6b-target-symbol="㉠"`);
        } else body += svgText(x, y, value, 17, "middle", `data-u6b-triangle="${rowIndex + 1},${col + 1}"`);
      });
    });
    return figure("0 0 540 300", "삼각형 수 배열: 1 1; 1 2 1; 1 4 4 1; 1 빈칸 빈칸 6 1; 1 8 빈칸 20 8 1; 1 빈칸 빈칸 50 ㉠ 10 1", body, 540, "mission1-triangle");
  }

  function weekdays() {
    const days = ["일", "월", "화", "수", "목", "금", "토"];
    const rows = [
      [[1, 0], [2, 2], [3, 4], [4, 6]],
      [[7, 1], [6, 3], [5, 5]],
      [[8, 0], [9, 2], [10, 4], [11, 6]],
      [[14, 1], [13, 3], [12, 5]],
      [[15, 0], [16, 2], ["…", 4]]
    ];
    const x0 = 44, dx = 47, y0 = 34, dy = 39;
    let body = "";
    days.forEach((day, col) => {
      const x = x0 + dx * col;
      body += svgText(x, 15, day, 15, "middle", `data-u6b-weekday="${day}"`);
      body += `<line x1="${x - 12}" y1="24" x2="${x + 12}" y2="24" stroke="#333" stroke-width=".8"/>`;
    });
    rows.forEach((row, rowIndex) => row.forEach(([value, col]) => {
      body += svgText(x0 + dx * col, y0 + dy * rowIndex, value, 16, "middle", `data-u6b-day-entry="${rowIndex + 1},${col + 1}"`);
    }));
    return figure("0 0 395 235", "요일 머리글 일 월 화 수 목 금 토. 1은 일요일, 2 화요일, 3 목요일, 4 토요일, 7 월요일, 이어서 15 일요일, 16 화요일", body, 395, "weekdays");
  }

  function squareSpiral() {
    const grid = [
      [1, 2, 5, 10, 17, 26],
      [4, 3, 6, 11, 18, 27],
      [9, 8, 7, 12, 19, 28],
      [16, 15, 14, 13, 20, 29],
      [25, 24, 23, 22, 21, 30],
      [36, 35, 34, 33, 32, 31]
    ];
    const x0 = 55, y0 = 24, dx = 58, dy = 38;
    let body = "";
    // 원문처럼 세로 진행선과 각 아랫변의 왼쪽 진행선을 짧게 잇는다.
    for (let col = 2; col <= 6; col += 1) {
      for (let row = 1; row < col; row += 1) {
        const x = x0 + dx * (col - 1);
        body += `<line x1="${x}" y1="${y0 + dy * (row - 1) + 11}" x2="${x}" y2="${y0 + dy * row - 11}" stroke="#333" stroke-width=".65"/>`;
      }
    }
    for (let row = 2; row <= 6; row += 1) {
      for (let col = 1; col < row; col += 1) {
        const y = y0 + dy * (row - 1) + 11;
        body += `<line x1="${x0 + dx * (col - 1) + 10}" y1="${y}" x2="${x0 + dx * col - 10}" y2="${y}" stroke="#333" stroke-width=".65"/>`;
      }
    }
    for (let r = 0; r < 6; r += 1) {
      for (let c = 0; c < 6; c += 1) body += svgText(x0 + dx * c, y0 + dy * r, grid[r][c], 15, "middle", `data-u6b-square-cell="${r + 1},${c + 1}"`);
    }
    return figure("0 0 430 280", "6행 6열 정사각 나선 수 배열: 1 2 5 10 17 26; 4 3 6 11 18 27; 9 8 7 12 19 28; 16 15 14 13 20 29; 25 24 23 22 21 30; 36 35 34 33 32 31", body, 430, "square-spiral");
  }

  function triangularRows() {
    const rows = [[1], [2, 3], [4, 5, 6], [7, 8, 9, 10], [11, 12, 13, 14, 15]];
    const cx = 235, dx = 39, y0 = 28, dy = 38;
    let body = `<defs><marker id="u6b-row-arrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="#333"/></marker></defs>`;
    rows.forEach((row, rowIndex) => {
      const y = y0 + rowIndex * dy, start = cx - (row.length - 1) * dx / 2;
      row.forEach((value, col) => body += svgText(start + dx * col, y, value, 17, "middle", `data-u6b-triangular-row="${rowIndex + 1},${col + 1}"`));
      body += `<line x1="${cx + 107}" y1="${y}" x2="${cx + 87}" y2="${y}" stroke="#333" stroke-width=".75" marker-end="url(#u6b-row-arrow)"/>`;
      body += svgText(352, y, ["첫번째 줄", "두 번째 줄", "세 번째 줄", "네 번째 줄", "다섯 번째 줄"][rowIndex], 13, "start", `data-u6b-row-label="${rowIndex + 1}" font-weight="700"`);
    });
    body += svgText(cx, y0 + dy * 5 + 3, "⋮", 18, "middle");
    return figure("0 0 445 235", "삼각형 배열: 첫째 줄 1, 둘째 줄 2 3, 셋째 줄 4 5 6, 넷째 줄 7 8 9 10, 다섯째 줄 11 12 13 14 15", body, 445, "triangular-rows");
  }

  function diagonalNaturalArray() {
    const rows = [
      [1, 2, 4, 7, 11, 16, "…"],
      [3, 5, 8, 12, 17, "…"],
      [6, 9, 13, 18, "…"],
      [10, 14, 19, "…"],
      [15, 20, "…"],
      [21, "…"]
    ];
    const cx = 270, dx = 45, y0 = 24, dy = 36;
    let body = "";
    rows.forEach((row, rowIndex) => {
      const start = 175;
      row.forEach((value, col) => body += svgText(start + dx * col, y0 + dy * rowIndex, value, 17, "middle", `data-u6b-diagonal="${rowIndex + 1},${col + 1}" font-weight="700"`));
    });
    body += svgText(175, y0 + dy * 6, "⋮", 18, "middle");
    return figure("0 0 540 255", "삼각 배열: 1 2 4 7 11 16; 3 5 8 12 17; 6 9 13 18; 10 14 19; 15 20; 21; 이어짐", body, 540, "diagonal-natural-array");
  }

  // 교재 인쇄면에서 오려 낸 원본 그림(실로폰과 치는 순서). 판서가 쓰는 건반·계명 표지는 보이지 않게 둔다.
  const XYLO_SCAN = "data:image/png;base64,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";
  function xylophone() {
    let body = `<image style="mix-blend-mode:multiply" href="${XYLO_SCAN}" x="0" y="0" width="870" height="550"/><g visibility="hidden">`;
    for (let i = 1; i <= 8; i += 1) body += `<rect x="${(i - 1) * 100}" y="0" width="10" height="10" data-u6b-key="${i}"/><text x="${(i - 1) * 100}" y="20" data-u6b-note="${i}">${["낮은 도", "레", "미", "파", "솔", "라", "시", "높은 도"][i - 1]}</text>`;
    body += "</g>";
    return figure("0 0 870 550", "교재 그림: 낮은 도, 레, 미, 파, 솔, 라, 시, 높은 도의 8개 건반 실로폰. 아래에는 도에서 높은 도까지 오른쪽으로, 되돌아 왼쪽으로, 다시 오른쪽으로 이어지는 치는 순서가 있다", body, 520, "xylophone");
  }

  const out = {};
  const put = (suffix, item) => {
    item.prompt = `<div class="simhwa-u6b-original">${item.prompt}</div>`;
    out[`4-1-u6-${suffix}`] = item;
  };

  // 개념탐구 2: [행, 열]로 나타낸 사각 나선 표.
  put("t2", {
    prompt: `<div style="max-width:780px;margin:4px auto;border:1px solid #555"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777"><b style="padding:4px 7px;background:#e6e6e6">개념탐구 2</b><b style="padding:4px 7px">여러 가지 배열에서 수들의 규칙</b></div><div style="padding:8px 10px"><div class="u6b-concept-layout"><div>${P("다음 표는 어떤 규칙에 따라 수를 나열한 것이다. 이 표에서 3행 4열의 수는 12이고, [3, 4]=12와 같이 나타내기로 할 때, 다음 물음에 답하여라.")}${P("(1) [10, 10]을 구하여라.")}${P("(2) [4, 9]와 [9, 4]의 차를 구하여라.")}${P("(3) 150의 위치를 기호로 나타내어라.")}</div>${conceptTable()}</div></div></div>`,
    answer: "91, 10, [6, 13]",
    solution: steps(
      "행과 열 가운데 큰 수를 n이라고 하면, n번째 사각 테두리는 (n−1)²+1부터 n²까지예요.",
      "행이 열보다 크지 않으면 [r, c]=(c−1)²+r이고, 행이 열보다 크면 [r, c]=r²−c+1이에요.",
      "[10, 10]=9²+10=91이에요.",
      "[4, 9]=8²+4=68, [9, 4]=9²−4+1=78이므로 차는 78−68=10이에요.",
      "12²=144<150≤169=13²이고 150−144=6이므로 150의 위치는 [6, 13]이에요."
    )
  });

  // 예제 2-1: 오른쪽 삼각 배열의 8번째 줄, 5번째 수.
  put("t2-2", {
    prompt: P("일정한 규칙에 따라 오른쪽과 같이 수들을 나열할 때, 위에서부터 8번째 줄 5번째 수를 구하여라.") + diagonalArray(),
    answer: "74",
    solution: steps(
      "대각선으로 내려가는 수는 1, 2, 3, 4, …씩 차례로 놓여요.",
      "8번째 줄 5번째 수는 8+5−1=12번째 대각선에 있어요.",
      "앞의 11개 대각선에는 1+2+…+11=66개가 있어요.",
      "12번째 대각선에서 8번째에 놓인 수는 66+8=74예요."
    )
  });

  // 예제 2-2: 파스칼 삼각형의 2000번째 줄 왼쪽 세 번째 수.
  put("t2-3", {
    prompt: P("오른쪽 그림에서 일정한 규칙을 따라 수를 배열하였다. 위에서 2000번째 행의 왼쪽에서부터 세 번째 수는 무엇인가?") + pascalTriangle(),
    answer: "1997001",
    solution: steps(
      "각 줄의 수는 바로 위 두 수를 더해 만들어요.",
      "왼쪽에서 세 번째 수는 셋째 줄에서 1, 넷째 줄에서 3, 다섯째 줄에서 6으로 늘어요.",
      "2000번째 줄의 세 번째 수는 1+2+…+1998이에요.",
      "1998×1999÷2=1,997,001이므로 답은 1,997,001이에요."
    )
  });

  // 예제 2-3: 30×30 사각 나선 표의 마지막 줄 오른쪽 끝.
  put("t2-4", {
    prompt: P("가로 30칸, 세로 30칸으로 그려진 표에 오른쪽과 같이 이 수를 차례로 써넣으려고 한다. 오른쪽 끝 맨 마지막 줄인 ㉠에 알맞은 수를 구하여라.") + spiralThirty(),
    answer: "871",
    solution: steps(
      "한 바깥 테두리가 끝날 때마다 테두리 한 변의 길이만큼인 수가 늘어나요.",
      "30×30 표의 마지막 테두리는 29²+1부터 30²까지예요.",
      "마지막 줄의 오른쪽 끝은 오른쪽 아래 모서리이므로 30²−30+1=871이에요.",
      "따라서 ㉠에 알맞은 수는 871이에요."
    )
  });

  // 예제 2-4: 양손 손가락에 수를 차례로 놓는다.
  put("t2-5", {
    prompt: P("오른쪽 그림과 같이 손가락으로 수를 세고 있다. 103은 어느 손 몇 번 손가락으로 세어지는가?") + hands(),
    answer: "왼손 4번째 손가락(약지)",
    solution: steps(
      "오른손 손가락을 왕복하며 1부터 9까지 세고, 이어서 왼손 손가락을 왕복하며 10부터 18까지 세어요.",
      "두 손을 한 번씩 세면 18개 수가 한 묶음이에요.",
      "103=18×5+13이므로 왼손 순서에서 13번째예요.",
      "왼손은 엄지부터 세어 10, 11, 12, 13이므로 네 번째 손가락인 약지예요."
    )
  });

  // Mission 1: 삼각형 배열의 빈칸과 ㉠.
  put("t2-6", {
    prompt: mission(1, "다음 그림은 어떤 규칙에 따라 수를 삼각형 모양으로 나열한 것이다. ㉠에 알맞은 수를 구하여라.") + mission1Triangle(),
    answer: "34",
    solution: steps(
      "각 수는 바로 위 왼쪽 수와 바로 위 오른쪽 수, 두 줄 위의 왼쪽 수를 더해 만들어요.",
      "넷째 줄은 1, 6, 10, 6, 1이고 다섯째 줄은 1, 8, 20, 20, 8, 1이에요.",
      "㉠은 다섯째 줄의 20과 8, 두 줄 위 넷째 줄의 6을 더한 수예요.",
      "20+8+6=34이므로 ㉠=34예요."
    )
  });

  // Mission 2: 일요일부터 시작하는 7요일 배열.
  put("t2-7", {
    prompt: mission(2, "다음과 같이 규칙적으로 수를 써나갈 때, 300은 어느 요일 아래에 쓰이는가?") + weekdays(),
    answer: "수요일",
    solution: steps(
      "수는 1부터 7개씩 한 묶음으로 요일 아래에 놓이고, 다음 묶음은 다시 일요일부터 시작해요.",
      "300을 7로 나누면 42묶음 뒤에 6개가 남아요.",
      "일요일부터 세어 여섯째 요일은 수요일이에요."
    )
  });

  // Mission 3: 사각 나선 표에서 10번째 줄 왼쪽 13번째 수.
  put("t2-8", {
    prompt: mission(3, "자연수를 다음 표와 같이 일정한 규칙으로 배열하였다. 위에서 시작하여 10번째, 왼쪽에서부터 13번째 수는 얼마인가?") + squareSpiral(),
    answer: "154",
    solution: steps(
      "13번째 열이 10번째 행보다 크므로 그 칸은 13번째 사각 테두리의 위쪽 변에 있어요.",
      "앞의 12개 테두리에는 12²=144개가 있어요.",
      "그 테두리의 위에서 10번째 칸은 144+10=154예요."
    )
  });

  // Mission 4: 삼각형으로 수를 늘어놓은 12번째 줄의 오른쪽 끝.
  put("t2-9", {
    prompt: mission(4, "아래와 같이 수를 늘어놓았을 때, 12번째 줄의 가장 오른쪽에 있는 수는 얼마인가?") + triangularRows(),
    answer: "78",
    solution: steps(
      "첫째 줄에 1개, 둘째 줄에 2개처럼 줄마다 하나씩 더 놓아요.",
      "12번째 줄의 가장 오른쪽 수까지는 1+2+…+12개의 수가 놓여요.",
      "1+2+…+12=12×13÷2=78이므로 답은 78이에요."
    )
  });

  // Mission 5: 삼각 대각 배열에서 200의 줄과 위치.
  put("t2-10", {
    prompt: mission(5, "자연수를 다음과 같이 배열하였다. 9는 3번째 줄에 2번째 위치에 배열되었다. 200은 몇 번째 줄 몇 번째 위치에 배열되는가?") + diagonalNaturalArray(),
    answer: "10번째 줄 11번째 위치",
    solution: steps(
      "대각선마다 들어 있는 수의 개수는 1개, 2개, 3개, …로 늘어요.",
      "처음 19개 대각선에는 1+2+…+19=190개가 있어요.",
      "200−190=10이므로 200은 20번째 대각선의 10번째 수예요.",
      "20번째 대각선에서 10번째 수는 10번째 줄 11번째 위치예요."
    )
  });

  // Mission 6: 8개 건반을 왕복하며 500번째 계명을 찾는다.
  put("t2-11", {
    prompt: mission(6, "8개의 건반으로 된 실로폰을 다음과 같은 방법으로 치려고 한다. 이와 같은 방법으로 실로폰을 계속 친다면 500번째로 치게 되는 건반의 계명을 써라.") + xylophone(),
    answer: "라",
    solution: steps(
      "낮은 도에서 높은 도까지 8개 건반을 친 뒤, 끝 건반은 다시 치지 않고 되돌아가요.",
      "도에서 높은 도까지 8번, 높은 도에서 낮은 도 직전까지 6번 치면 14번마다 같은 흐름이 반복돼요.",
      "500=14×35+10이므로 500번째는 한 묶음의 열 번째 건반이에요.",
      "열 번째는 라이므로 답은 라예요."
    )
  });

  const target = root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {};
  for (const [key, value] of Object.entries(out)) {
    Object.defineProperty(target, key, {
      configurable: true,
      enumerable: true,
      value
    });
  }
})(window);
