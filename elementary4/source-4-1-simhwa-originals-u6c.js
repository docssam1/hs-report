// 4-1 심화 6단원 세 번째 배치(인쇄 66~67쪽, PDF 70~71쪽) 원문.
// 원문 글·수·기호·그림은 300dpi 렌더와 대조했고 답은 별도 감사 코드로 다시 계산한다.
(function (root) {
  "use strict";

  const P = text => `<p style="margin:0 0 8px;line-height:1.65;word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const center = text => `<div style="text-align:center;line-height:2.6">${text}</div>`;
  const mission = (number, text) => P(`<span data-u6c-mission="${number}" aria-label="Mission ${number}" style="display:inline-flex;width:1.25em;height:1.25em;align-items:center;justify-content:center;margin-right:.35em;border-radius:50%;background:#555;color:#fff;font-size:.9em;font-weight:700;line-height:1;vertical-align:-.12em">${number}</span>${text}`);
  const svgText = (x, y, value, size = 14, anchor = "middle", attrs = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222" ${attrs}>${value}</text>`;
  const figure = (viewBox, aria, body, maxWidth, kind) => `<svg class="u6c-figure" viewBox="${viewBox}" style="display:block;width:100%;max-width:${maxWidth}px;height:auto;margin:8px auto;overflow:visible" role="img" aria-label="${aria}" data-board-target="" data-u6c-kind="${kind}">${body}</svg>`;

  function numberTable() {
    const x0 = 4, y0 = 4, cw = 38, ch = 26;
    let body = "";
    for (let row = 0; row < 8; row += 1) {
      for (let col = 0; col < 8; col += 1) {
        const x = x0 + cw * col, y = y0 + ch * row;
        body += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#fff" stroke="#555" stroke-width=".85" data-u6c-e34-cell="${row + 1},${col + 1}"/>`;
        if (row === 6) {
          for (let dot = 0; dot < 4; dot += 1) body += `<circle cx="${x + cw / 2}" cy="${y + 5 + dot * 5.3}" r="1.05" fill="#222" data-u6c-e34-ellipsis="${row + 1},${col + 1}"/>`;
        } else {
          const value = row < 6 ? row * 8 + col + 1 : 393 + col;
          body += svgText(x + cw / 2, y + ch / 2, value, 12.5, "middle", `data-u6c-e34-value="${row + 1},${col + 1}"`);
        }
      }
    }
    // 원문은 2~4행, 2~4열의 3×3 칸을 굵은 실선으로 둘렀다.
    body += `<rect x="${x0 + cw}" y="${y0 + ch}" width="${cw * 3}" height="${ch * 3}" fill="none" stroke="#222" stroke-width="2.5" data-u6c-e34-box=""/>`;
    return figure("0 0 314 216", "8열 수 배열표. 1부터 48까지 여섯 행, 일곱째 행은 세로 줄임표, 마지막 행은 393부터 400. 10 11 12, 18 19 20, 26 27 28의 3×3 영역에 굵은 테두리", body, 314, "example-table");
  }

  function mission3Table() {
    const x0 = 34, y0 = 25, dx = 56, dy = 27;
    const rows = [
      [1, 2, 3, 4, 5, 6, 7],
      [8, 9, 10, 11, 12, 13, 14],
      [15, 16, 17, 18, 19, 20, 21],
      [22, 23, 24, 25, 26, 27, 28],
      [29, 30, 31, "", "", "…", ""],
      ["", "", "", "⋮", "", "", ""],
      ["", "…", "", 95, 96, 97, 98]
    ];
    let body = `<rect x="5" y="5" width="418" height="199" fill="none" stroke="#555" stroke-width="1.2" data-u6c-m3-frame=""/>`;
    rows.forEach((row, r) => row.forEach((value, c) => {
      if (value === "") return;
      body += svgText(x0 + dx * c, y0 + dy * r, value, 15, "middle", `data-u6c-m3-value="${r + 1},${c + 1}"`);
    }));
    // 원문 예시의 직사각형은 9,10,11 / 16,17,18의 6칸이며 점선 테두리다.
    body += `<rect x="${x0 + dx - 27}" y="${y0 + dy - 16}" width="${dx * 3}" height="${dy * 2}" fill="none" stroke="#777" stroke-width="1.2" stroke-dasharray="2.2 2.2" data-u6c-m3-example-box=""/>`;
    return figure("0 0 430 210", "1부터 100까지 7개씩 배열한 표. 1~28은 네 행으로 보이고, 다섯째 행은 29 30 31과 줄임표, 중간은 줄임표, 마지막 행은 줄임표와 95 96 97 98. 9 10 11과 16 17 18을 점선 직사각형으로 묶음", body, 430, "mission3-table");
  }

  function mission6Cross() {
    const cell = 26, x0 = 6, y0 = 6, crossX = 214, crossY = 188;
    let body = "";
    for (let col = 0; col < 12; col += 1) {
      const x = x0 + cell * col;
      const isTarget = col === 7;
      const isCross = col === 8;
      const attrs = `data-u6c-hcell="${col + 1}"${isCross ? ' data-u6c-vcell="8" data-u6c-cross=""' : ""}`;
      body += `<rect x="${x}" y="${crossY}" width="${cell}" height="${cell}" fill="${isTarget ? "#c8c8c8" : "#fff"}" stroke="#222" stroke-width="1.2" ${attrs}/>`;
      if (col === 0) body += svgText(x + cell / 2, crossY + cell / 2, "5", 15, "middle", `data-u6c-given="h1"`);
    }
    for (let row = 0; row < 12; row += 1) {
      if (row === 7) continue; // 가로 9번째 칸과 겹치는 한 칸은 이미 그렸다.
      const y = y0 + cell * row;
      body += `<rect x="${crossX}" y="${y}" width="${cell}" height="${cell}" fill="#fff" stroke="#222" stroke-width="1.2" data-u6c-vcell="${row + 1}"/>`;
      if (row === 0) body += svgText(crossX + cell / 2, y + cell / 2, "3", 15, "middle", `data-u6c-given="v1"`);
      if (row === 11) body += svgText(crossX + cell / 2, y + cell / 2, "8", 15, "middle", `data-u6c-given="v12"`);
    }
    return figure("0 0 324 324", "가로 12칸, 세로 12칸이 9번째 가로 칸과 8번째 세로 칸에서 겹친 십자. 가로 첫 칸 5, 세로 첫 칸 3, 세로 마지막 칸 8, 가로 8번째 칸은 회색으로 칠함", body, 364, "mission6-cross");
  }

  const out = {};
  const put = (suffix, item) => {
    item.prompt = `<div class="simhwa-u6c-original">${item.prompt}</div>`;
    out[`4-1-u6-${suffix}`] = item;
  };

  // 개념탐구 3: 원문의 제목 상자와 32번째까지의 등차수열 합.
  put("t3", {
    prompt: `<div style="max-width:780px;margin:4px auto;border:1px solid #555"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777"><b style="padding:4px 7px;background:#e6e6e6">개념탐구 3</b><b style="padding:4px 7px">배열된 수들의 합</b></div><div style="padding:8px 10px">${P("다음과 같이 규칙적으로 나열한 자연수가 있다. 처음 수부터 32번째 수까지 합을 구하여라.")}${center("8, 15, 22, 29, …")}</div></div>`,
    answer: "3728",
    solution: steps(
      "수는 7씩 커집니다.",
      "32번째 수는 8+7×31=225입니다.",
      "처음과 끝부터 짝지으면 한 쌍의 합은 8+225=233이고, 16쌍입니다.",
      "233×16=3728이므로 합은 3728입니다."
    )
  });

  // 예제 3-1: 처음부터 연속한 홀수의 합.
  put("t3-2", {
    prompt: P("1부터 시작하여 연속되는 홀수 1, 3, 5, 7, …이 있다. 이들의 합이 529일 때 가장 큰 홀수는 무엇인가?") ,
    answer: "45",
    solution: steps(
      "처음부터 홀수 n개를 더한 합은 n×n입니다.",
      "529=23×23이므로 23개의 홀수를 더했습니다.",
      "23번째 홀수는 2×23−1=45입니다."
    )
  });

  // 예제 3-2: 두 물음의 순서와 수열을 원문대로 둔다.
  put("t3-3", {
    prompt: P("일정한 규칙에 따라 다음과 같이 수를 나열하고 있다. 이때, 100번째 수는 무엇인가? 또, 486은 몇 번째 수인지 구하여라.") + center("3, 6, 11, 18, 27, 38, …"),
    answer: "(1) 10002, (2) 22번째",
    solution: steps(
      "이웃한 수의 차는 3, 5, 7, 9, 11, …처럼 홀수씩 커집니다.",
      "n번째 수는 n×n+2입니다.",
      "(1) 100번째 수는 100×100+2=10002입니다.",
      "(2) 486−2=484=22×22이므로 486은 22번째 수입니다."
    )
  });

  // 예제 3-3: 56을 두 개 이상 연속한 자연수의 합으로 나타낸다.
  put("t3-4", {
    prompt: P("56을 2개 이상의 연속된 자연수의 합으로 나타내는 방법은 모두 몇 가지인가?") ,
    answer: "1가지",
    solution: steps(
      "연속한 자연수 7개의 합은 5+6+7+8+9+10+11=56입니다.",
      "2개부터 10개까지를 확인하면 7개일 때만 첫 수가 자연수이고, 11개 이상은 1+2+…+11=66>56입니다.",
      "따라서 나타내는 방법은 1가지입니다."
    )
  });

  // 예제 3-4: 원문의 8열 배열표와 3×3 테두리.
  put("t3-5", {
    prompt: P("1부터 400까지 수를 오른쪽 그림과 같이 배열한 후 □ 안에 있는 9개의 수를 더했더니 171이 되었다. 같은 방법으로 9개의 수를 더했더니 합이 1782일 때 더한 9개의 수 중 가장 작은 수는 얼마인가?") + numberTable(),
    answer: "189",
    solution: steps(
      "처음 표의 3×3 칸은 10, 11, 12 / 18, 19, 20 / 26, 27, 28이고 합은 171입니다.",
      "각 3×3 칸의 합은 가운데 수의 9배이므로 1782÷9=198이 가운데 수입니다.",
      "가장 작은 수는 가운데 수보다 8만큼 위, 1만큼 왼쪽이므로 198−8−1=189입니다."
    )
  });

  // Mission 1: 23부터 153까지 5씩 커지는 수를 모두 더한다.
  put("t3-6", {
    prompt: mission(1, "다음과 같이 23부터 153까지 규칙적으로 나열한 수들이 있다. 이 수들을 모두 더하면 그 합은 얼마인가?") + center("23, 28, 33, …, 153"),
    answer: "2376",
    solution: steps(
      "23부터 153까지는 5씩 커지고 수는 (153−23)÷5+1=27개입니다.",
      "처음과 끝을 짝지으면 한 쌍의 합은 23+153=176입니다.",
      "176×27÷2=2376이므로 합은 2376입니다."
    )
  });

  // Mission 2: 108을 연속된 두 개 이상의 자연수의 합으로 나타낸다.
  put("t3-7", {
    prompt: mission(2, "108을 2개 이상의 연속된 자연수의 합으로 나타내는 방법은 모두 몇 가지인가?"),
    answer: "3가지",
    solution: steps(
      "연속한 자연수 3개: 35+36+37=108입니다.",
      "연속한 자연수 8개: 10+11+12+13+14+15+16+17=108입니다.",
      "연속한 자연수 9개: 8+9+10+11+12+13+14+15+16=108입니다.",
      "이 밖의 개수에서는 첫 수가 자연수가 되지 않으므로 모두 3가지입니다."
    )
  });

  // Mission 3: 일곱 열로 배열한 표의 2×3 직사각형.
  put("t3-8", {
    prompt: mission(3, "1부터 100까지 자연수를 다음 표와 같이 배열한 후 그림과 같이 직사각형 모양 안에 들어있는 6개의 수를 더하면 그 합은 81이다. 이와 같은 방법으로 또 다른 직사각형 모양 안에 들어있는 6개의 수를 더했을 때 그 합이 429라면 6개의 수 중에서 가장 큰 수는 무엇인가?") + mission3Table(),
    answer: "76",
    solution: steps(
      "한 행 아래의 수는 7만큼 크므로 직사각형의 여섯 수는 □, □+1, □+2, □+7, □+8, □+9입니다.",
      "여섯 수의 합은 6×□+27입니다.",
      "6×□+27=429에서 □=67입니다.",
      "가장 큰 수는 67+9=76입니다."
    )
  });

  // Mission 4: 주간 날짜의 합으로 월요일부터 3주 후 날짜를 구한다.
  put("t3-9", {
    prompt: mission(4, "달력에서 어떤 주의 화요일부터 토요일까지 5일 동안의 날짜의 합이 45였다. 이 주의 월요일부터 3주 후의 날짜는 며칠인가?"),
    answer: "27일",
    solution: steps(
      "화요일 날짜를 □라 하면 화요일부터 토요일까지의 합은 □+(□+1)+(□+2)+(□+3)+(□+4)=45입니다.",
      "5×□+10=45이므로 화요일은 7일입니다.",
      "같은 주의 월요일은 화요일 바로 전날이므로 6일이고, 3주 뒤는 21일 뒤입니다.",
      "6+21=27이므로 27일입니다."
    )
  });

  // Mission 5: 홀수를 묶어 나열한 열째 묶음.
  put("t3-10", {
    prompt: mission(5, "홀수를 다음과 같이 묶어 나열하였다. 10번째 묶음 속에 들어있는 수를 모두 더하면 그 합은 얼마인가?") + center("(1), (3, 5), (7, 9, 11), (13, 15, 17, 19), …"),
    answer: "1000",
    solution: steps(
      "첫째부터 아홉째 묶음까지는 1+2+…+9=45개의 홀수가 있습니다.",
      "열째 묶음은 46번째부터 55번째 홀수인 91, 93, 95, 97, 99, 101, 103, 105, 107, 109입니다.",
      "처음과 끝을 짝지으면 한 쌍의 합은 91+109=200이고 5쌍입니다.",
      "200×5=1000이므로 합은 1000입니다."
    )
  });

  // Mission 6: 서로 이웃한 세 칸의 합이 일정한 십자 배열.
  put("t3-11", {
    prompt: mission(6, "다음 그림과 같이 가로, 세로 각각 12개의 네모 칸이 있고, 매 칸마다 모두 숫자가 하나씩 들어 있다. 가로선 상에서 서로 인접한 임의의 세 수의 합이 20이고, 세로선 상에서 서로 인접한 세 수의 합은 21이다. 이때, 색칠된 칸에 들어갈 수를 구하여라.") + mission6Cross(),
    answer: "5",
    solution: steps(
      "이웃한 세 수의 합이 계속 같으면 첫째 수와 넷째 수가 같아 세 칸마다 같은 수가 되풀이됩니다.",
      "세로는 3, □, 8이 되풀이되고 합이 21이므로 가운데 수는 21−3−8=10입니다.",
      "교차하는 세로 8번째 칸은 10이므로 가로 9번째 칸도 10입니다.",
      "가로는 5, □, 10이 되풀이되고 합이 20이므로 □=20−5−10=5입니다."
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
