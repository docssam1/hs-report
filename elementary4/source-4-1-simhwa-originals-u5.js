// 4-1 심화 5단원 막대그래프(56~59쪽) 교재 원문 22문항. 틀은 source-4-1-simhwa-originals.js.
// 지문·그림을 교재대로 옮겼다(2026-12-08). 보유한 답안은 학생 풀이 스캔이라 답은 직접 풀고 검산했다.
// 실력 5단원과 같은 8문항은 실력 원문(HSE_TEXTBOOK_ORIGINALS)의 그림·풀이를 그대로 가져오고 지문만 심화 책대로 쓴다.
// 막대의 data-bar="항목:값"(눈금 수가 없는 그래프는 값 대신 칸 수)은 어드바이저 판서(boards-s5.js)가 읽는다.
(function (root) {
  "use strict";

  const P = text => `<p style="word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const frac = (a, b) => `<span class="math-fraction" aria-label="${b}분의 ${a}"><span>${a}</span><span>${b}</span></span>`;
  const n = v => Math.round(v * 100) / 100;
  const svg = (w, h, body, label, extra = "") => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;height:auto;display:block;margin:4px auto" role="img" aria-label="${label}"${extra}>${body}</svg>`;
  const text = (x, y, s, size = 12, anchor = "middle", weight = "normal") => `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222;font-weight:${weight}">${s}</text>`;
  const line = (x1, y1, x2, y2, width = 0.8, color = "#666") => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" style="stroke:${color};stroke-width:${width}px"/>`;
  const rect = (x, y, w, h, style, extra = "") => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" style="${style}"${extra}/>`;
  const SHADE = "fill:#a8a8a8;stroke:#222;stroke-width:0.9px";
  const OPEN = "fill:#fff;stroke:#222;stroke-width:0.9px";
  // 빗금(여학생): pattern 은 그림마다 id 가 겹치면 숨은 화면 것을 가리켜 비므로 선을 직접 긋는다
  const hatch = (x, y, w, h) => {
    let d = "";
    for (let c = 4; c < w + h; c += 4.5) d += `M${n(x + Math.max(0, c - h))} ${n(y + Math.min(h, c))} L${n(x + Math.min(w, c))} ${n(y + Math.max(0, c - w))} `;
    return `<path d="${d}" style="fill:none;stroke:#222;stroke-width:1.3px"/>`;
  };

  // 세로 막대그래프. o: title, unit, names[세로축 이름, 가로축 이름], cats, cells(칸 수), per(한 칸의 값),
  // ticks(눈금에 적힌 수), bars{항목:값 | [계열0, 계열1]}, cellsOnly(눈금 수가 없는 그림), torn(찢어진 항목 번호 [처음, 끝]), head(항목 칸 그림)
  function graph(o) {
    const axis = o.axis || 80, col = o.col || 48, cell = o.cell || 12, top = 28, foot = 38;
    const base = top + o.cells * cell, W = 3 + axis + col * o.cats.length + 3, H = base + foot + (o.legend ? 28 : 3);
    const x0 = 3 + axis, right = x0 + col * o.cats.length;
    let body = text(W / 2, 13, o.title, 14, "middle", 700);
    if (o.grayFoot !== false) body += rect(3, base, right - 3, foot, "fill:#e6e6e6;stroke:none");
    for (let i = 1; i < o.cells; i++) body += line(x0, base - i * cell, right, base - i * cell);
    const series = Object.values(o.bars).some(Array.isArray);
    o.cats.forEach((cat, i) => {
      const value = o.bars[cat]; if (value === undefined) return;
      const list = Array.isArray(value) ? value : [value];
      list.forEach((v, s) => {
        if (v === null || v === undefined) return;
        const bw = series ? col * 0.27 : col * 0.38;
        const x = series ? x0 + i * col + col * (s ? 0.55 : 0.18) : x0 + i * col + (col - bw) / 2;
        const h = (o.cellsOnly ? v : v / o.per) * cell;
        const fill = series ? (s ? OPEN : "fill:#555;stroke:#222;stroke-width:0.9px") : SHADE;
        body += rect(x, base - h, bw, h, fill, ` data-bar="${cat}:${series ? `${s}:` : ""}${v}"`) + (series && s ? hatch(x, base - h, bw, h) : "");
      });
    });
    body += line(3, base, right, base, 1.1, "#222") + line(x0, top, x0, base + foot, 1.1, "#222");
    for (let i = 1; i <= o.cats.length; i++) body += line(x0 + i * col, top, x0 + i * col, base + foot, 0.9, "#222");
    body += rect(3, top, right - 3, base + foot - top, "fill:none;stroke:#222;stroke-width:1.3px");
    body += line(3, base + foot, x0, base, 0.8, "#444");
    if (o.torn) {
      const a = x0 + o.torn[0] * col, b = x0 + o.torn[1] * col, low = base - 3;
      const edge = `M${a + 3} ${top - 2} L${a + 1} ${top + 30} L${a + 6} ${top + 52} L${a + 2} ${base - 46} L${a + 8} ${base - 26} L${a + 3} ${low} L${a + 22} ${low + 4} L${a + 40} ${low} L${a + col} ${low + 6} L${a + col + 20} ${low + 2} L${a + col + 38} ${low + 7} L${b - 3} ${low} L${b - 8} ${base - 30} L${b - 2} ${base - 55} L${b - 7} ${top + 40} L${b - 3} ${top - 2}`;
      body += `<path d="${edge} Z" style="fill:#fff;stroke:none"/><path d="${edge}" style="fill:none;stroke:#222;stroke-width:1px"/>`;
    }
    body += text(8, top + 11, `(${o.unit})`, 12, "start");
    o.ticks.forEach(t => { body += text(x0 - 6, base - (t / o.per) * cell + (t === 0 ? -8 : t / o.per >= o.cells ? 8 : 0), t, 12, "end"); });
    body += text(7, base + 11, o.names[0], 11, "start") + text(x0 - 5, base + foot - 9, o.names[1], 11, "end");
    o.cats.forEach((cat, i) => { const cx = x0 + i * col + col / 2, cy = base + foot / 2; body += o.head ? o.head(i, cx, cy) : text(cx, cy, cat, o.catSize || 12); });
    if (o.legend) {
      const y = base + foot + 10, x = right - 150;
      body += rect(x, y, 11, 11, "fill:#555;stroke:#222;stroke-width:0.8px", ' data-bar="legend:0"') + text(x + 16, y + 6, o.legend[0], 11.5, "start");
      body += rect(x + 78, y, 11, 11, OPEN, ' data-bar="legend:1"') + hatch(x + 78, y, 11, 11) + text(x + 94, y + 6, o.legend[1], 11.5, "start");
    }
    return svg(W, H, body, `${o.title} 막대그래프`);
  }

  // 표. rows: [[제목칸, 값, 값, …], …]
  // room: 표 아래에 판서 한 줄이 들어갈 자리
  function table(title, rows, widths, label, room = 0) {
    const W = widths.reduce((a, b) => a + b, 0) + 4, rh = rows.map((r, i) => (i ? 40 : 30));
    let y = 24, body = title ? text(W / 2, 11, title, 13, "middle", 700) : "";
    const H = 24 + rh.reduce((a, b) => a + b, 0) + 2;
    body += rect(2, 24, W - 4, rh[0], "fill:#e6e6e6;stroke:none");
    rows.forEach((row, r) => {
      let x = 2;
      row.forEach((v, c) => {
        const parts = String(v).split("|"), cx = x + widths[c] / 2, cy = y + rh[r] / 2;
        parts.forEach((s, i) => { if (s !== "") body += text(cx, cy + (i - (parts.length - 1) / 2) * 15, s, 12.5); });
        x += widths[c];
      });
      y += rh[r];
      if (r < rows.length - 1) body += line(2, y, W - 2, y, 0.9, "#222");
    });
    let x = 2;
    widths.slice(0, -1).forEach(w => { x += w; body += line(x, 24, x, H - 2, 0.8, "#222"); });
    body += rect(2, 24, W - 4, H - 26, "fill:none;stroke:#222;stroke-width:1.2px");
    return svg(W, H + room, body, label, ' data-u5table=""');
  }

  const conditions = lines => `<div style="max-width:300px;margin:8px auto;padding:8px 14px;border:1px solid #444;border-radius:8px;word-break:keep-all;line-height:1.7">${lines.map(l => `<div style="display:flex;gap:6px"><span>•</span><span>${l}</span></div>`).join("")}</div>`;
  const pair = (left, right) => `<div style="display:flex;align-items:center;justify-content:center;gap:4px">${[left, right].map(s => `<div style="flex:0 1 250px;min-width:0">${s}</div>`).join('<div aria-hidden="true" style="font-size:20px;color:#555">➡</div>')}</div>`;

  const out = {};
  const put = (id, item) => { out[id] = item; };

  /* 실력과 같은 문제: 그림·배치·풀이·답 그림은 실력 원문 그대로, 첫 문단(지문)만 심화 책의 말로 */
  const shared = root.HSE_TEXTBOOK_ORIGINALS || {};
  const same = (id, from, wording, answer, side) => {
    const source = shared[`4-1s-u5-${from}`];
    if (!source || !source.prompt) return;
    const body = source.prompt.replace(/<p[^>]*>[\s\S]*?<\/p>/, "");
    put(id, {
      prompt: side ? `<div style="display:flex;gap:10px;align-items:flex-start"><div style="flex:1 1 140px;min-width:140px">${P(wording)}</div><div style="flex:0 1 300px;min-width:0">${body}</div></div>` : source.prompt.replace(/(<p[^>]*>)[\s\S]*?(<\/p>)/, (m, open, close) => open + wording + close),
      answer: answer || source.answer, solution: source.solution,
      ...(source.answerVisual ? { answerVisual: source.answerVisual } : {})
    });
  };

  same("4-1-u5-t1", "e1-example-1-1", "학생 4명이 다음 표와 같이 초콜릿을 가지고 있었는데 각각 5개씩 먹었다. 먹고 남은 초콜릿 수를 막대그래프로 나타내었을 때 표와 막대그래프를 각각 완성하여라.");

  put("4-1-u5-t1-2", {
    prompt: P("수현이네 학교 4학년 학생들이 좋아하는 색깔을 조사하여 나타낸 표이다. 표를 막대그래프로 나타낼 때 세로 눈금 한 칸이 5명을 나타내도록 그린다면 세로 눈금은 적어도 몇 칸이 있어야 하는가?") +
      table("좋아하는 색깔", [["색깔", "빨간색", "노란색", "보라색", "파란색", "주황색", "합계"], ["학생 수(명)", "30", "25", "", "20", "35", "150"]], [78, 54, 54, 54, 54, 54, 54], "좋아하는 색깔별 학생 수 표", 26),
    answer: "8칸",
    solution: steps("보라색을 좋아하는 학생은 150 − 30 − 25 − 20 − 35 = 40(명)입니다.", "가장 많은 학생 수는 40명입니다.", "세로 눈금은 적어도 40 ÷ 5 = 8(칸)이 있어야 합니다.")
  });

  const job = { title: "장래희망별 학생 수", unit: "명", names: ["학생 수", "장래희망"], cats: ["연예인", "공무원", "과학자", "기타"], cells: 18, per: 5, cell: 11, col: 40, axis: 62, catSize: 11 };
  const jobLeft = graph({ ...job, unit: " ", cellsOnly: true, ticks: [0], bars: { 연예인: 6, 공무원: 8, 과학자: 4, 기타: 5 } }).replace(/<text[^>]*>\( \)<\/text>/, "");
  const jobRight = bars => graph({ ...job, unit: " ", ticks: [0, 25, 50, 75], bars }).replace(/<text[^>]*>\( \)<\/text>/, "");
  put("4-1-u5-t1-3", {
    prompt: P("우진이네 학교 4학년 학생 230명의 장래희망을 조사하여 나타낸 막대그래프이다. 왼쪽 막대그래프를 보고 세로 눈금 한 칸이 5명을 나타내도록 오른쪽에 다시 그려 보아라.(단, 학생 한 명당 한 가지 항목만 선택한 것이다.)") + pair(jobLeft, jobRight({})),
    answer: "연예인 60명(12칸), 공무원 80명(16칸), 과학자 40명(8칸), 기타 50명(10칸)",
    solution: steps("왼쪽 그래프의 막대는 6칸, 8칸, 4칸, 5칸이므로 모두 6 + 8 + 4 + 5 = 23(칸)입니다.", "왼쪽 그래프의 세로 눈금 한 칸은 230 ÷ 23 = 10(명)입니다.", "연예인 60명, 공무원 80명, 과학자 40명, 기타 50명입니다.", "오른쪽 그래프는 한 칸이 5명이므로 차례로 12칸, 16칸, 8칸, 10칸의 막대를 그립니다."),
    answerVisual: jobRight({ 연예인: 60, 공무원: 80, 과학자: 40, 기타: 50 })
  });

  const coin = bars => graph({ title: "동전의 종류별 개수", unit: "개", names: ["동전 수", "동전"], cats: ["500원", "100원", "50원", "10원"], cells: 11, per: 1, cell: 14, ticks: [0, 5, 10], bars });
  put("4-1-u5-t1-4", {
    prompt: P("동우가 가지고 있는 동전의 종류별 개수를 조사하여 나타낸 막대그래프의 일부이다. 동우가 가지고 있는 동전은 모두 25개이고, 금액의 합은 5120원이다. 막대그래프를 완성하여라.") + coin({ "500원": 9, "10원": 7 }),
    answer: "100원 2개, 50원 7개",
    solution: steps("500원짜리는 9개, 10원짜리는 7개입니다.", "100원짜리와 50원짜리는 모두 25 − 9 − 7 = 9(개)이고, 금액은 5120 − 4500 − 70 = 550(원)입니다.", "9개가 모두 50원짜리라면 450원이므로 100원짜리는 (550 − 450) ÷ 50 = 2(개)입니다.", "50원짜리는 9 − 2 = 7(개)입니다."),
    answerVisual: coin({ "500원": 9, "100원": 2, "50원": 7, "10원": 7 })
  });

  const village = bars => graph({ title: "마을별 초등학생 수", unit: "명", names: ["학생 수", "마을"], cats: ["가", "나", "다", "라"], cells: 16, per: 4, ticks: [0, 20, 40, 60], bars });
  put("4-1-u5-t1-5", {
    prompt: P("다음을 보고 마을별 초등학생 수를 막대그래프로 나타내어라.") +
      conditions([`가 마을의 초등학생 수는 나 마을의 초등학생 수의 ${frac(3, 4)}입니다.`, "나 마을의 초등학생 수는 라 마을의 초등학생 수의 2배입니다.", "다 마을의 초등학생 수는 가 마을의 초등학생 수보다 20명 더 많습니다.", "가, 나, 다, 라 마을의 초등학생은 모두 164명입니다."]) + village({}),
    answer: "가 36명, 나 48명, 다 56명, 라 24명",
    solution: steps("라 마을의 학생 수를 2묶음이라 하면 나 마을은 4묶음, 가 마을은 3묶음이고, 다 마을은 3묶음보다 20명 많습니다.", "2 + 4 + 3 + 3 = 12(묶음)이 164 − 20 = 144(명)이므로 한 묶음은 144 ÷ 12 = 12(명)입니다.", "라 마을은 24명, 나 마을은 48명입니다.", "가 마을은 36명, 다 마을은 36 + 20 = 56(명)입니다.", "세로 눈금 한 칸은 4명입니다."),
    answerVisual: village({ 가: 36, 나: 48, 다: 56, 라: 24 })
  });

  same("4-1-u5-t1-6", "e2-mission-1", "정원이가 월요일부터 금요일까지 운동한 시간을 조사하여 막대그래프로 나타내려고 한다. 주어진 조건에 맞도록 막대그래프를 완성하여라.");

  const books = bars => graph({ title: "학급 문고", unit: "권", names: ["책 수", "종류"], cats: ["동화책", "위인전", "과학책", "시집", "기타"], cells: 14, per: 1, ticks: [0, 5, 10], col: 46, bars });
  const bookTable = row => table("학급 문고", [["종류", "동화책", "위인전", "과학책", "시집", "기타", "합계"], ["책 수(권)", ...row]], [70, 50, 50, 50, 50, 50, 50], "학급 문고 표");
  put("4-1-u5-t1-7", {
    prompt: P("다음은 재훈이네 반 학급 문고를 조사하여 나타낸 표와 막대그래프이다. 표와 막대그래프를 각각 완성하여라.") + bookTable(["", "11", "", "", "8", "49"]) + books({ 동화책: 12, 과학책: 5 }),
    answer: "동화책 12권, 과학책 5권, 시집 13권(그래프에는 위인전 11권, 시집 13권, 기타 8권을 그립니다)",
    solution: steps("그래프에서 동화책은 12권, 과학책은 5권입니다.", "시집은 49 − 12 − 11 − 5 − 8 = 13(권)입니다.", "그래프에 위인전 11권, 시집 13권, 기타 8권의 막대를 그립니다."),
    answerVisual: bookTable(["12", "11", "5", "13", "8", "49"]) + books({ 동화책: 12, 위인전: 11, 과학책: 5, 시집: 13, 기타: 8 })
  });

  const season = { title: "태어난 계절별 학생 수", unit: "명", names: ["학생 수", "계절"], cats: ["봄", "여름", "가을", "겨울"], col: 40, axis: 62 };
  const seasonRight = bars => graph({ ...season, cells: 22, per: 2, cell: 11, ticks: [0, 10, 20, 30, 40], bars });
  put("4-1-u5-t1-8", {
    prompt: P("다경이네 학교 학생 132명이 태어난 계절을 조사하여 나타낸 막대그래프이다. 이 막대그래프를 세로 눈금 한 칸을 2명으로 하여 다시 그려 보아라.") +
      pair(graph({ ...season, cells: 16, per: 3, cell: 11, cellsOnly: true, ticks: [], bars: { 봄: 12, 여름: 10, 가을: 14, 겨울: 8 } }), seasonRight({})),
    answer: "봄 36명(18칸), 여름 30명(15칸), 가을 42명(21칸), 겨울 24명(12칸)",
    solution: steps("왼쪽 그래프의 막대는 12칸, 10칸, 14칸, 8칸이므로 모두 12 + 10 + 14 + 8 = 44(칸)입니다.", "왼쪽 그래프의 세로 눈금 한 칸은 132 ÷ 44 = 3(명)입니다.", "봄 36명, 여름 30명, 가을 42명, 겨울 24명입니다.", "오른쪽 그래프는 한 칸이 2명이므로 차례로 18칸, 15칸, 21칸, 12칸의 막대를 그립니다."),
    answerVisual: seasonRight({ 봄: 36, 여름: 30, 가을: 42, 겨울: 24 })
  });

  const fruit = bars => graph({ title: "좋아하는 과일별 학생 수", unit: "명", names: ["학생 수", "과일"], cats: ["포도", "사과", "귤", "감", "복숭아"], cells: 14, per: 1, ticks: [0, 5, 10], col: 46, bars });
  put("4-1-u5-t1-9", {
    prompt: P("연석이네 반 학생 32명이 좋아하는 과일을 조사하여 나타낸 막대그래프이다. 포도와 복숭아를 좋아하는 수는 같고, 사과를 좋아하는 학생은 포도를 좋아하는 학생보다 1명 더 많다. 막대그래프를 완성하여라.") + fruit({ 귤: 12, 감: 1 }),
    answer: "포도 6명, 사과 7명, 복숭아 6명",
    solution: steps("귤은 12명, 감은 1명입니다.", "포도, 사과, 복숭아를 좋아하는 학생은 모두 32 − 12 − 1 = 19(명)입니다.", "사과가 1명 더 많으므로 포도와 복숭아는 각각 (19 − 1) ÷ 3 = 6(명)입니다.", "사과는 6 + 1 = 7(명)입니다."),
    answerVisual: fruit({ 포도: 6, 사과: 7, 귤: 12, 감: 1, 복숭아: 6 })
  });

  const younger = bars => graph({ title: "학년별 동생이 있는 학생 수", unit: "명", names: ["학생 수", "학년"], cats: ["1학년", "2학년", "3학년", "4학년", "5학년", "6학년"], cells: 16, per: 2, ticks: [0, 10, 20, 30], col: 42, bars });
  put("4-1-u5-t1-10", {
    prompt: P(`남일이네 학교 학생들 중에서 동생이 있는 학생을 학년별로 조사하여 나타낸 막대그래프의 일부이다. 동생이 있는 3학년 학생 수는 동생이 있는 2학년 학생 수의 ${frac(3, 4)}이고, 동생이 있는 4학년 학생 수는 동생이 있는 3학년 학생 수보다 8명이 더 많다고 한다. 막대그래프를 완성하여라.`) + younger({ "1학년": 16, "2학년": 24, "5학년": 22, "6학년": 28 }),
    answer: "3학년 18명, 4학년 26명",
    solution: steps("세로 눈금 한 칸은 2명이므로 2학년은 24명입니다.", `3학년은 24명의 ${frac(3, 4)}이므로 24 ÷ 4 × 3 = 18(명)입니다.`, "4학년은 18 + 8 = 26(명)입니다."),
    answerVisual: younger({ "1학년": 16, "2학년": 24, "3학년": 18, "4학년": 26, "5학년": 22, "6학년": 28 })
  });

  const PIPS = [[[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
  const die = (i, cx, cy) => `<rect x="${n(cx - 12)}" y="${n(cy - 12)}" width="24" height="24" rx="4" style="fill:none;stroke:#222;stroke-width:1.1px"/>` + PIPS[i].map(([a, b]) => `<circle cx="${n(cx + a * 6)}" cy="${n(cy + b * 6)}" r="2.2" style="fill:#222;stroke:none"/>`).join("");
  const dice = bars => graph({ title: "주사위 눈별 나온 횟수", unit: "번", names: ["횟수", "눈"], cats: ["1", "2", "3", "4", "5", "6"], cells: 11, per: 1, cell: 14, ticks: [0, 5, 10], col: 42, grayFoot: false, head: die, bars });
  put("4-1-u5-t1-11", {
    prompt: P("주사위를 39번 던져서 주사위의 눈별로 나온 횟수를 조사하여 나타낸 막대그래프의 일부이다. 나온 횟수를 보면 2의 눈이 나온 횟수는 1의 눈이 나온 횟수보다는 3번 더 나왔고, 3의 눈이 나온 횟수의 2배다. 전체 나온 눈의 수의 합이 144일 때 막대그래프를 완성하여라.") + dice({ 1: 5, 6: 7 }),
    answer: "2의 눈 8번, 3의 눈 4번, 4의 눈 6번, 5의 눈 9번",
    solution: steps("1의 눈은 5번, 6의 눈은 7번입니다.", "2의 눈은 5 + 3 = 8(번), 3의 눈은 8 ÷ 2 = 4(번)입니다.", "4의 눈과 5의 눈은 모두 39 − 5 − 8 − 4 − 7 = 15(번)입니다.", "4의 눈과 5의 눈의 수의 합은 144 − 5 − 16 − 12 − 42 = 69입니다.", "15번이 모두 4의 눈이라면 60이므로 5의 눈은 69 − 60 = 9(번), 4의 눈은 15 − 9 = 6(번)입니다."),
    answerVisual: dice({ 1: 5, 2: 8, 3: 4, 4: 6, 5: 9, 6: 7 })
  });

  same("4-1-u5-t2", "e2-mission-4", "찬우네 모둠 학생들의 학교와 집 사이의 거리를 나타낸 막대그래프이다. 찬우는 학교에서 집까지 가는데 20분이 걸린다. 다빈이가 찬우와 같은 빠르기로 집에서 출발하여 학교에 도착하자마자 곧바로 은수네 집으로 갔을 때, 걸린 시간은 몇 분인가?");
  same("4-1-u5-t2-2", "e2-example-2-4", "어느 지역의 눈이 온 날수와 눈이 오지 않은 날수를 조사하여 나타낸 막대그래프의 일부분이 찢어졌다. 12월에 눈이 오지 않은 날은 1월에 눈이 오지 않은 날보다 4일 더 많을 때 12월에 눈이 온 날은 모두 며칠인지 구해보아라.");
  same("4-1-u5-t2-3", "e1-mission-3", "오른쪽은 어느 유치원의 반별 어린이 수를 조사하여 나타낸 막대그래프이다. 남자 어린이 수의 합은 여자 어린이 수의 합보다 6명 더 많다면 남자와 여자 어린이 수의 차가 가장 큰 반과 가장 작은 반의 어린이 수의 차는 몇 명인가?", "", true);
  same("4-1-u5-t2-4", "e2-mission-3", "민서네 빵집에서 오늘 판 빵의 수를 나타낸 막대그래프이다. 크림빵은 단팥빵보다 10개 더 많이 팔았고, 오늘 판 빵은 모두 225개이다. 단팥빵 한 봉지에 3개씩 담아 2000원에 팔았다면 단팥빵을 판 금액은 얼마인가?");

  put("4-1-u5-t2-5", {
    prompt: P("민재네 반의 수행평가 점수별 학생 수를 나타낸 막대그래프이다. 문제는 모두 3문제이고 1번 문제는 1점, 2번 문제는 2점, 3번 문제는 3점이다. 학생들이 맞힌 문제 수는 모두 51문제일 때, 두 문제만 맞힌 학생은 몇 명인가?") +
      graph({ title: "점수별 학생 수", unit: "명", names: ["학생 수", "점수"], cats: ["0점", "1점", "2점", "3점", "4점", "5점", "6점"], cells: 11, per: 1, cell: 15, ticks: [0, 5, 10], col: 36, axis: 66, bars: { "0점": 1, "1점": 3, "2점": 6, "3점": 10, "4점": 6, "5점": 4, "6점": 2 } }),
    answer: "16명",
    solution: steps("1점과 2점은 1문제, 4점과 5점은 2문제, 6점은 3문제를 맞힌 점수입니다. 3점은 3번만 맞혔거나 1번과 2번을 맞힌 점수입니다.", "3점을 뺀 학생들이 맞힌 문제는 3 + 6 + 6 × 2 + 4 × 2 + 2 × 3 = 35(문제)입니다.", "3점인 10명이 맞힌 문제는 51 − 35 = 16(문제)입니다.", "10명이 모두 1문제라면 10문제이므로 3점 중 두 문제를 맞힌 학생은 16 − 10 = 6(명)입니다.", "두 문제만 맞힌 학생은 6 + 6 + 4 = 16(명)입니다.")
  });

  put("4-1-u5-t2-6", {
    prompt: P("다음은 학교에서 유하네 모둠 학생들의 집까지 거리를 조사하여 나타낸 막대그래프이다. 학교에서 가장 먼 곳에 사는 학생이 5분에 250m씩 일정한 빠르기로 걷는다면 이 학생이 학교에서 집까지 걸어가는 데 몇 분 걸리는지 구하여라.") +
      graph({ title: "학교에서 집까지의 거리", unit: "m", names: ["거리", "이름"], cats: ["유하", "승호", "예진", "민성"], cells: 10, per: 100, cell: 15, ticks: [0, 500, 1000], bars: { 유하: 500, 승호: 600, 예진: 400, 민성: 300 } }),
    answer: "12분",
    solution: steps("세로 눈금 한 칸은 100m입니다.", "학교에서 가장 먼 곳에 사는 학생은 승호이고 거리는 600m입니다.", "5분에 250m를 가므로 1분에 250 ÷ 5 = 50(m)를 갑니다.", "따라서 600 ÷ 50 = 12(분) 걸립니다.")
  });

  same("4-1-u5-t2-7", "e2-mission-6", "승원이네 반 학생들이 가지고 있는 형광펜을 색깔별로 조사하여 나타낸 막대그래프이다. 그런데 1가지 색깔만 가지고 있는 학생은 5명, 2가지 색깔만 가지고 있는 학생은 3명, 3가지 색깔만 가지고 있는 학생은 4명, 4가지 색깔 모두 가지고 있는 학생은 5명이다. 분홍색 형광펜을 가지고 있는 학생은 몇 명인가?");
  same("4-1-u5-t2-8", "e2-example-2-2", "어느 놀이공원의 매점 4곳의 오징어 판매량을 조사하여 나타낸 막대그래프이다. 매점 4곳의 오징어 판매량은 모두 90마리이고, 라 매점에서 판 오징어 판매 금액이 36000원일 때, 오징어 한 마리의 가격은 얼마인가?");

  const snack = (bars, torn) => graph({ title: "좋아하는 간식", unit: "명", names: ["학생 수", "간식"], cats: ["만두", "햄버거", "떡볶이", "피자"], cells: 11, per: 2, cell: 15, ticks: [0, 10, 20], col: 52, grayFoot: false, bars, torn });
  put("4-1-u5-t2-9", {
    prompt: P("미수네 학교 학생 60명이 좋아하는 간식을 조사하여 나타낸 막대그래프의 일부분이 찢어졌다. 햄버거를 좋아하는 학생은 떡볶이를 좋아하는 학생보다 6명 더 많다. 가장 많은 학생들이 좋아하는 간식과 가장 적은 학생들이 좋아하는 간식의 학생 수의 차는 몇 명인지 구하여라.") + snack({ 만두: 16, 피자: 10 }, [1, 3]),
    answer: "10명",
    solution: steps("만두는 16명, 피자는 10명입니다.", "햄버거와 떡볶이를 좋아하는 학생은 모두 60 − 16 − 10 = 34(명)입니다.", "떡볶이는 (34 − 6) ÷ 2 = 14(명), 햄버거는 14 + 6 = 20(명)입니다.", "가장 많은 간식은 햄버거, 가장 적은 간식은 피자이므로 차는 20 − 10 = 10(명)입니다."),
    answerVisual: snack({ 만두: 16, 햄버거: 20, 떡볶이: 14, 피자: 10 })
  });

  const contest = bars => graph({ title: "반별 교내 경시대회에 참가한 학생 수", unit: "명", names: ["학생 수", "반"], cats: ["1반", "2반", "3반", "4반", "5반"], cells: 12, per: 1, cell: 15, ticks: [0, 5, 10], col: 46, grayFoot: false, bars, legend: ["남학생", "여학생"] });
  put("4-1-u5-t2-10", {
    prompt: P("교내 경시대회에 참가한 4학년 학생들의 수를 반별로 조사하여 나타낸 막대그래프이다. 교내 경시대회에 참가한 4학년 학생은 모두 75명이고, 3반에서 참가한 여학생 수는 5반에서 참가한 여학생 수보다 3명 더 많다. 교내 경시대회에 참가한 학생 수가 가장 적은 반은 몇 반이고, 참가한 학생은 몇 명인지 구하여라.") +
      contest({ "1반": [7, 8], "2반": [9, 7], "3반": [5, null], "4반": [10, 7], "5반": [7, null] }),
    answer: "5반, 13명",
    solution: steps("그래프에 보이는 학생은 모두 7 + 8 + 9 + 7 + 5 + 10 + 7 + 7 = 60(명)입니다.", "3반과 5반의 여학생은 모두 75 − 60 = 15(명)입니다.", "5반 여학생은 (15 − 3) ÷ 2 = 6(명), 3반 여학생은 6 + 3 = 9(명)입니다.", "반별 학생 수는 1반 15명, 2반 16명, 3반 14명, 4반 17명, 5반 13명입니다.", "따라서 가장 적은 반은 5반이고 13명입니다."),
    answerVisual: contest({ "1반": [7, 8], "2반": [9, 7], "3반": [5, 9], "4반": [10, 7], "5반": [7, 6] })
  });

  const mountain = bars => graph({ title: "가장 등산하고 싶은 산별 학생 수", unit: "명", names: ["학생 수", "산"], cats: ["한라산", "북한산", "지리산", "설악산", "속리산"], cells: 16, per: 1, ticks: [0, 5, 10, 15], col: 48, grayFoot: false, catSize: 11.5, bars })
    .replace(">가장 등산하고 싶은 산별 학생 수</text>", "></text>");
  put("4-1-u5-t2-11", {
    prompt: P("다음은 소윤이네 학교 학생 ㉠명의 방학 동안 가장 등산하고 싶은 산을 조사하여 나타낸 막대그래프의 일부이다. 북한산을 선택한 학생 수는 가장 많지 않지만 가장 적지도 않았으며, 속리산을 선택한 학생 수는 4번째로 많았다. 또, 지리산을 선택한 학생은 북한산을 선택한 학생보다 3명이 많다고 할 때, ㉠의 최솟값을 구하여라. (단, 각 항목에 해당하는 학생 수는 모두 다르다.)") + mountain({ 한라산: 11, 설악산: 7 }),
    answer: "47",
    solution: steps("한라산은 11명, 설악산은 7명입니다.", "지리산은 북한산보다 많으므로 가장 적을 수 없고, 북한산도 가장 적지 않습니다. 4번째인 속리산보다 적은 산이 하나 있어야 하므로 설악산이 가장 적습니다.", "속리산은 설악산 7명보다 많으므로 가장 작게 8명입니다.", "북한산은 속리산보다 많으므로 9명, 지리산은 9 + 3 = 12(명)입니다.", "따라서 ㉠의 최솟값은 11 + 7 + 9 + 12 + 8 = 47입니다."),
    answerVisual: mountain({ 한라산: 11, 북한산: 9, 지리산: 12, 설악산: 7, 속리산: 8 })
  });

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);
