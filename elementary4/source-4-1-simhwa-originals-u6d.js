// 4-1 심화 6단원 네 번째 배치(인쇄 68~69쪽, PDF 72~73쪽) 원문.
// 문제의 숫자·기호·그림은 300dpi 원본과 대조했다. 동일 문항은 실력 원문 데이터를 재사용한다.
(function (root) {
  "use strict";

  const P = text => `<p style="margin:0 0 8px;line-height:1.65;word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const figure = (viewBox, aria, body, maxWidth, kind) => `<svg class="u6d-figure" viewBox="${viewBox}" style="display:block;width:100%;max-width:${maxWidth}px;height:auto;margin:8px auto;overflow:visible" role="img" aria-label="${aria}" data-board-target="" data-u6d-kind="${kind}">${body}</svg>`;
  const text = (x, y, value, size = 15, anchor = "middle", attrs = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222" ${attrs}>${value}</text>`;
  const mission = (number, copy) => P(`<span data-u6d-mission="${number}" aria-label="Mission ${number}" style="display:inline-flex;width:1.25em;height:1.25em;align-items:center;justify-content:center;margin-right:.35em;border-radius:50%;background:#555;color:#fff;font-size:.9em;font-weight:700;line-height:1;vertical-align:-.12em">${number}</span>${copy}`);
  const frame = (copy, className = "") => `<div class="u6d-frame ${className}">${copy}</div>`;

  function operationLShapes() {
    const cell = 28;
    const shapes = [
      { x: 18, top: "6", left: "9", right: "2" },
      { x: 122, top: "24", left: "8", right: "9" },
      { x: 226, top: "15", left: "5", right: "9" },
      { x: 390, top: "", left: "30", right: "10", target: true }
    ];
    let body = text(178, 10, "보기", 12, "middle", 'data-u6d-view-label=""');
    for (const shape of shapes) {
      const y = shape.target ? 26 : 28;
      body += `<rect x="${shape.x}" y="${y}" width="${cell}" height="${cell}" fill="#fff" stroke="#666" stroke-width=".8" data-u6d-cell="${shape.target ? "target-top" : `top-${shape.top}`}"/>`;
      body += `<rect x="${shape.x}" y="${y + cell}" width="${cell}" height="${cell}" fill="#fff" stroke="#666" stroke-width=".8" data-u6d-cell="${shape.target ? "target-left" : `left-${shape.left}`}"/>`;
      body += `<rect x="${shape.x + cell}" y="${y + cell}" width="${cell}" height="${cell}" fill="#fff" stroke="#666" stroke-width=".8" data-u6d-cell="${shape.target ? "target-right" : `right-${shape.right}`}"/>`;
      if (shape.top) body += text(shape.x + cell / 2, y + cell / 2, shape.top, 14);
      body += text(shape.x + cell / 2, y + cell + cell / 2, shape.left, 14);
      body += text(shape.x + cell + cell / 2, y + cell + cell / 2, shape.right, 14);
    }
    return figure("0 0 446 90", "보기의 ㄴ자 배열 세 개: 위 6, 24, 15; 아래 왼쪽 9, 8, 5; 아래 오른쪽 2, 9, 9. 오른쪽 목표 ㄴ자는 아래 왼쪽 30, 아래 오른쪽 10이고 위 칸은 비어 있음", body, 520, "concept-l-shapes");
  }

  function cornerBoards() {
    const sets = [
      { x: 52, values: ["1", "2", "3", "4"], center: "21", key: "first" },
      { x: 218, values: ["5", "6", "7", "8"], center: "165", key: "second" },
      { x: 384, values: ["9", "10", "11", "12"], center: "(가)", key: "target" }
    ];
    let body = "";
    for (const set of sets) {
      const cx = set.x + 29, cy = 50, r = 15, half = 25;
      const sx = cx - 17, sy = cy - 17, sw = 34;
      body += `<line x1="${cx - r * .72}" y1="${cy - r * .72}" x2="${sx}" y2="${sy}" stroke="#444" stroke-width="1"/>`;
      body += `<line x1="${cx + r * .72}" y1="${cy - r * .72}" x2="${sx + sw}" y2="${sy}" stroke="#444" stroke-width="1"/>`;
      body += `<line x1="${cx - r * .72}" y1="${cy + r * .72}" x2="${sx}" y2="${sy + sw}" stroke="#444" stroke-width="1"/>`;
      body += `<line x1="${cx + r * .72}" y1="${cy + r * .72}" x2="${sx + sw}" y2="${sy + sw}" stroke="#444" stroke-width="1"/>`;
      body += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sw}" fill="#fff" stroke="#555" stroke-width="1" data-u6d-center="${set.key}"/>`;
      const nodes = [
        [cx - half, cy - half, set.values[0], "tl"],
        [cx + half, cy - half, set.values[1], "tr"],
        [cx - half, cy + half, set.values[2], "bl"],
        [cx + half, cy + half, set.values[3], "br"]
      ];
      for (const [x, y, value, corner] of nodes) {
        body += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#555" stroke-width="1" data-u6d-corner="${set.key}-${corner}"/>`;
        body += text(x, y, value, 13);
      }
      body += text(cx, cy, set.center, set.target ? 12 : 13, "middle", `data-u6d-center-value="${set.key}"`);
    }
    return figure("0 0 470 100", "네 원을 네모 주위에 놓은 그림 세 개. 첫째 꼭짓점 1,2,3,4 가운데 21. 둘째 5,6,7,8 가운데 165. 셋째 9,10,11,12 가운데 (가)", body, 520, "example-corner-boards");
  }

  function digitSumTree() {
    const nodes = [
      [66, 16, "17", "top-left"], [274, 16, "23", "top-right"], [170, 56, "13", "middle-top"],
      [18, 91, "47", "middle-left"], [322, 91, "69", "middle-right"],
      [92, 137, "15", "lower-left"], [248, 137, "19", "lower-right"]
    ];
    const lines = [
      [66, 24, 164, 51], [274, 24, 176, 51],
      [18, 99, 87, 132], [170, 64, 99, 132],
      [170, 64, 241, 132], [322, 99, 253, 132],
      [98, 143, 163, 181], [242, 143, 177, 181]
    ];
    let body = lines.map(([x1, y1, x2, y2], index) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#aaa" stroke-width="1" data-u6d-branch="${index + 1}"/>`).join("");
    for (const [x, y, value, key] of nodes) body += text(x, y, value, 13, "middle", `data-u6d-node="${key}"`);
    body += `<rect x="158" y="174" width="24" height="24" fill="#fff" stroke="#555" stroke-width="1" data-u6d-node="answer-box"/>`;
    body += text(170, 186, "?", 13, "middle", 'data-u6d-node="question-mark"');
    return figure("0 0 340 205", "17과 23이 13으로 이어지고, 47과 13이 15로, 13과 69가 19로 이어진다. 15와 19는 맨 아래 물음표 네모로 이어진다", body, 380, "digit-sum-tree");
  }

  function shape(kind, cx, cy, value, key) {
    let outline;
    if (kind === "circle") outline = `<circle cx="${cx}" cy="${cy}" r="19" fill="#d8d8d8" stroke="#555" stroke-width="1" data-u6d-shape="${key}"/>`;
    else if (kind === "square") outline = `<rect x="${cx - 18}" y="${cy - 18}" width="36" height="36" fill="#d8d8d8" stroke="#555" stroke-width="1" data-u6d-shape="${key}"/>`;
    else outline = `<path d="M${cx} ${cy - 21}L${cx - 22} ${cy + 18}H${cx + 22}Z" fill="#d8d8d8" stroke="#555" stroke-width="1" data-u6d-shape="${key}"/>`;
    return outline + (value === "" ? "" : text(cx, cy, value, 13, "middle", `data-u6d-shape-value="${key}"`));
  }

  function shapeFlow() {
    const values = [1, 2, 5, 7, 8, 11];
    const results = [3, 7, 19, 27, 31, ""];
    const kinds = ["circle", "square", "triangle", "circle", "square", "triangle"];
    const xs = [38, 116, 194, 272, 350, 428];
    let body = "";
    for (let i = 0; i < xs.length; i += 1) {
      const x = xs[i];
      body += shape(kinds[i], x, 26, String(values[i]), `top-${i + 1}`);
      body += `<line x1="${x}" y1="47" x2="${x}" y2="82" stroke="#333" stroke-width="1" data-u6d-arrow-line="${i + 1}"/>`;
      body += `<path d="M${x - 4} 77L${x + 4} 77L${x} 84Z" fill="#333" stroke="#333" stroke-width=".7" data-u6d-arrow-head="${i + 1}"/>`;
      body += shape(kinds[i], x, 108, String(results[i]), `bottom-${i + 1}`);
    }
    return figure("0 0 466 136", "같은 모양끼리 아래쪽으로 화살표가 이어진 여섯 쌍: 원 1에서 3, 네모 2에서 7, 세모 5에서 19, 원 7에서 27, 네모 8에서 31, 세모 11에서 빈칸", body, 520, "mission4-shape-flow");
  }

  function triangleRules() {
    const groups = [
      { x: 86, top: "2", left: "3", right: "4", center: "18", key: "first" },
      { x: 252, top: "3", left: "4", right: "6", center: "36", key: "second" },
      { x: 418, top: "2", left: "6", right: "10", center: "(가)", key: "target" }
    ];
    let body = "";
    for (const group of groups) {
      const topY = 24, bottomY = 106, dx = 43, r = 17;
      body += `<line x1="${group.x}" y1="${topY + r}" x2="${group.x - dx}" y2="${bottomY - r * .4}" stroke="#555" stroke-width="1" data-u6d-triangle-line="${group.key}-left"/>`;
      body += `<line x1="${group.x}" y1="${topY + r}" x2="${group.x + dx}" y2="${bottomY - r * .4}" stroke="#555" stroke-width="1" data-u6d-triangle-line="${group.key}-right"/>`;
      body += `<line x1="${group.x - dx + r * .3}" y1="${bottomY}" x2="${group.x + dx - r * .3}" y2="${bottomY}" stroke="#555" stroke-width="1" data-u6d-triangle-line="${group.key}-base"/>`;
      for (const [x, y, value, corner] of [[group.x, topY, group.top, "top"], [group.x - dx, bottomY, group.left, "left"], [group.x + dx, bottomY, group.right, "right"]]) {
        body += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#555" stroke-width="1" data-u6d-triangle-node="${group.key}-${corner}"/>`;
        body += text(x, y, value, 13);
      }
      body += text(group.x, 72, group.center, group.key === "target" ? 12 : 13, "middle", `data-u6d-triangle-center="${group.key}"`);
    }
    return figure("0 0 504 132", "세 꼭짓점에 수를 둔 삼각형 세 개. 첫째 위 2, 왼쪽 아래 3, 오른쪽 아래 4, 안 18. 둘째 위 3, 왼쪽 아래 4, 오른쪽 아래 6, 안 36. 셋째 위 2, 왼쪽 아래 6, 오른쪽 아래 10, 안 (가)", body, 520, "mission6-triangles");
  }

  const borrowed = sourceId => {
    const item = root.HSE_TEXTBOOK_ORIGINALS?.[sourceId];
    if (!item || typeof item.prompt !== "string" || !item.answer || !item.solution) {
      throw new Error(`동일 문항 원문 데이터 누락: ${sourceId}`);
    }
    return { prompt: item.prompt, answer: item.answer, solution: item.solution };
  };
  const out = {};
  // 어드바이저는 문제은행 CSS 파일을 읽지 않으므로 화면 배치 규칙을 문항 안에 함께 둔다.
  const LAYOUT_CSS = `.simhwa-u6d-original { color: #222; font-family: inherit; } .simhwa-u6d-original p { margin: 0 0 8px; line-height: 1.65; } .simhwa-u6d-original .u6d-concept-box { max-width: 780px; margin: 4px auto; border: 1px solid #555; } .simhwa-u6d-original .u6d-concept-head { display: grid; grid-template-columns: 130px minmax(0, 1fr); border-bottom: 1px solid #777; } .simhwa-u6d-original .u6d-concept-head > b { padding: 4px 7px; font-weight: 600; } .simhwa-u6d-original .u6d-concept-head > b:first-child { background: #e6e6e6; } .simhwa-u6d-original .u6d-concept-body { padding: 8px 10px; } .simhwa-u6d-original .u6d-figure { max-width: 100%; overflow: visible; } .simhwa-u6d-original svg text { font-family: inherit; } .simhwa-u6d-original .u6d-frame { width: max-content; max-width: 100%; box-sizing: border-box; margin: 8px auto; padding: 8px 12px; border: 1px solid #777; } .simhwa-u6d-original .u6d-example42-table { border-radius: 8px; padding: 8px 18px; } .simhwa-u6d-original .u6d-op-grid { display: grid; grid-template-columns: repeat(2, minmax(100px, 1fr)); gap: 3px 22px; text-align: center; white-space: nowrap; line-height: 1.7; } .simhwa-u6d-original .u6d-example42-list { display: grid; gap: 3px; justify-content: center; text-align: left; white-space: nowrap; line-height: 1.55; } .simhwa-u6d-original .u6d-mission1-grid { display: grid; grid-template-columns: repeat(4, max-content); justify-content: space-between; gap: 5px 14px; max-width: 700px; margin: 16px auto 0; text-align: center; white-space: nowrap; line-height: 1.6; } @media (max-width: 560px) { .simhwa-u6d-original .u6d-mission1-grid { grid-template-columns: repeat(2, max-content); justify-content: space-around; } }`;
  const put = (suffix, item) => {
    item.prompt = `<div class="simhwa-u6d-original"><style>${LAYOUT_CSS}</style>${item.prompt}</div>`;
    out[`4-1-u6-${suffix}`] = item;
  };

  // 개념탐구 4: 원문의 네 ㄴ자 배열과 보기 레이블만 그린다.
  put("t4", {
    prompt: `<div class="u6d-concept-box"><div class="u6d-concept-head"><b>개념탐구 4</b><b>연산의 규칙</b></div><div class="u6d-concept-body">${P("다음 보기를 보고 규칙을 찾아, 빈칸에 알맞은 수를 구하여라.")}${operationLShapes()}</div></div>`,
    answer: "100",
    solution: steps(
      "보기에서 위의 수는 아래 두 수의 곱을 3으로 나눈 수입니다.",
      "6=9×2÷3, 24=8×9÷3, 15=5×9÷3입니다.",
      "같은 규칙을 쓰면 30×10÷3=100입니다."
    )
  });

  // 예제 4-1: 원문 문장만 심화 교재대로 두고, 동일 실력 문항의 표·답·풀이를 재사용한다.
  const borrowedEx41 = borrowed("4-1s-u6-e4-mission-5");
  const ex41Intro = '<p style="margin:0 0 8px">오른쪽은 두 기호 ◎, ◇의 규칙을 사용하여 계산한 것이다. 각 기호가 나타내는 규칙을 찾아 다음을 계산하여라.</p>';
  const ex41Pattern = /<p style="margin:0 0 8px">다음은 두 기호 ◎, ◇의 규칙을 사용하여 계산한 것이다\. 각 기호가 나타내는 규칙을 찾아 다음 식을 계산하여라\.<\/p>/u;
  if (!ex41Pattern.test(borrowedEx41.prompt)) throw new Error("예제 4-1 동일 문항의 원문 문장 대조가 실패했습니다.");
  put("t4-2", { ...borrowedEx41, prompt: borrowedEx41.prompt.replace(ex41Pattern, ex41Intro) });

  // 예제 4-2: 두 연산 기호와 표의 식은 원문 순서를 유지한다.
  put("t4-3", {
    prompt: P("새로운 연산 규칙 ▣, ◎에 따라 계산하였더니 오른쪽과 같았다. 이때, (3◎3)▣(8◎4)의 값을 구하여라.") +
      frame(`<div class="u6d-op-grid" role="img" aria-label="3▣4=20, 2▣7=24, 5▣5=36, 6▣2=21; 3◎4=6, 2◎7=6, 5◎5=16, 6◎2=5">${[
        "3▣4=20", "3◎4=6", "2▣7=24", "2◎7=6", "5▣5=36", "5◎5=16", "6▣2=21", "6◎2=5"
      ].map(value => `<span>${value}</span>`).join("")}</div>`, "u6d-example42-table"),
    answer: "110",
    solution: steps(
      "▣는 두 수에 각각 1을 더해 곱하고, ◎는 각각 1을 빼어 곱하는 규칙입니다.",
      "3◎3=(3−1)×(3−1)=4입니다.",
      "8◎4=(8−1)×(4−1)=21입니다.",
      "4▣21=(4+1)×(21+1)=110입니다."
    )
  });

  // 예제 4-3: 네 원과 가운데 네모의 배치·수를 원문대로 그린다.
  put("t4-4", {
    prompt: P("다음 그림에서 수 사이의 규칙을 찾아 (가)에 알맞은 수를 구하여라.") + cornerBoards(),
    answer: "437",
    solution: steps(
      "가운데 수는 위쪽 두 수의 합과 아래쪽 두 수의 합을 곱한 수입니다.",
      "첫째 그림은 (1+2)×(3+4)=21, 둘째 그림은 (5+6)×(7+8)=165입니다.",
      "셋째 그림은 (9+10)×(11+12)=19×23=437이므로 (가)=437입니다."
    )
  });

  // 예제 4-4: 갈래 선의 연결 순서와 인쇄된 수를 그대로 둔다.
  put("t4-5", {
    prompt: P("다음 □ 안에 물음표 대신 들어갈 알맞은 수를 구하여라.") + digitSumTree(),
    answer: "16",
    solution: steps(
      "이어진 두 수의 각 자리 숫자를 모두 더해 다음 수를 만들어요.",
      "17과 23에서 1+7+2+3=13입니다.",
      "47과 13에서는 4+7+1+3=15, 13과 69에서는 1+3+6+9=19입니다.",
      "마지막은 15와 19이므로 1+5+1+9=16입니다."
    )
  });

  // Mission 1: 두 기호의 예시를 원문의 2행·4열 차례로 둔다.
  put("t4-6", {
    prompt: mission(1, "다음에서 ◆과 ◇의 약속을 찾아 (6◆3)◇6의 값을 구하여라.") +
      `<div class="u6d-mission1-grid" aria-label="기호 계산 보기">${[
        "2◆2=0", "3◆2=1", "5◆4=1", "4◆4=0",
        "1◇1=3", "3◇2=7", "4◇2=8", "3◇5=13"
      ].map(value => `<span>${value}</span>`).join("")}</div>`,
    answer: "12",
    solution: steps(
      "◆는 앞 수를 뒤 수로 나눈 나머지이고, ◇는 앞 수에 뒤 수의 2배를 더합니다.",
      "6◆3=0입니다.",
      "0◇6=0+2×6=12입니다."
    )
  });

  // Mission 2: 원문의 별 기호 ☆와 여섯 예시를 보존한다.
  put("t4-7", {
    prompt: mission(2, "기호 ☆은 어떤 규칙을 가지고 있다. (□☆2)☆2=731에서 □ 안에 알맞은 수를 구하여라.") +
      frame(`<div class="u6d-example42-list" role="img" aria-label="별 기호의 보기 계산 여섯 개">${[
        "2☆1=3", "2☆3=11", "4☆3=67", "7☆2=51", "12☆1=13", "20☆4=160004"
      ].map(value => `<span>${value}</span>`).join("")}</div>`, "u6d-mission2-table"),
    answer: "5",
    solution: steps(
      "보기에서 앞 수를 뒤 수만큼 곱한 뒤 뒤 수를 더합니다. 즉, a☆b=aᵇ+b입니다.",
      "□☆2를 먼저 계산하면 (□☆2)☆2=(□²+2)²+2=731입니다.",
      "□²+2=27이고 □²=25이므로 □=5입니다."
    )
  });

  // Mission 3: 동일 실력 원문의 예시표·식·답·풀이를 재사용한다.
  put("t4-8", borrowed("4-1s-u6-e4-mission-4"));

  // Mission 4: 원의 1, 사각형의 2, 삼각형의 5가 같은 모양 아래로 이어진다.
  put("t4-9", {
    prompt: mission(4, "두 수를 보고 규칙을 찾아, 빈 곳에 알맞은 수를 써넣어라.") + shapeFlow(),
    answer: "43",
    solution: steps(
      "위의 수에 4를 곱한 뒤 1을 빼면 아래의 수가 됩니다.",
      "1×4−1=3, 2×4−1=7, 5×4−1=19입니다.",
      "11×4−1=43이므로 빈 삼각형에는 43이 들어갑니다."
    )
  });

  // Mission 5: 원문의 이름과 입력·출력 수를 그대로 두며 계산 그림을 보태지 않는다.
  put("t4-10", {
    prompt: mission(5, "소연이와 준호가 규칙 알아맞히기 놀이를 하고 있다. 소연이가 12라고 하면 준호가 10이라고 답하고, 소연이가 34이라고 하면 준호는 22라고 답한다. 또 소연이가 58이라고 하면 준호가 18이라고 답한다. 소연이가 77이라고 하면 준호가 얼마를 답하겠는가?"),
    answer: "28",
    solution: steps(
      "준호가 말한 수는 소연이가 말한 수에서 두 자리 숫자의 곱을 뺀 수입니다.",
      "12−1×2=10, 34−3×4=22, 58−5×8=18입니다.",
      "77−7×7=28이므로 28이라고 답합니다."
    )
  });

  // Mission 6: 가운데 수는 왼쪽 아래 수와 위·오른쪽 아래 수의 합을 곱한 값이다.
  put("t4-11", {
    prompt: mission(6, "다음 그림에서 수 사이의 규칙을 찾아 (가)에 알맞은 수를 구하여라.") + triangleRules(),
    answer: "72",
    solution: steps(
      "가운데 수는 왼쪽 아래 수에 위쪽 수와 오른쪽 아래 수의 합을 곱한 수입니다.",
      "3×(2+4)=18, 4×(3+6)=36으로 보기의 규칙을 확인합니다.",
      "6×(2+10)=72이므로 (가)=72입니다."
    )
  });

  const target = root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {};
  for (const [key, value] of Object.entries(out)) {
    Object.defineProperty(target, key, {
      configurable: true,
      enumerable: true,
      get: () => value,
      set: () => {}
    });
  }
})(window);
