// 4-1 심화 6단원 여섯 번째 배치(인쇄 72~73쪽, PDF 76~77쪽) 원문.
// 지문·카드·숫자 순서는 300dpi 원본과 대조했다. 답안 PDF는 학생 풀이 스캔으로만 확인했다.
(function (root) {
  "use strict";

  const P = value => `<p class="u6f-p">${value}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const INLINE_CSS = `.simhwa-u6f-original{color:#222;font-family:inherit}.simhwa-u6f-original .u6f-p{margin:0 0 8px;line-height:1.65;word-break:keep-all}.simhwa-u6f-original .u6f-concept-box{max-width:780px;margin:4px auto;border:1px solid #555}.simhwa-u6f-original .u6f-concept-head{display:grid;grid-template-columns:130px minmax(0,1fr);border-bottom:1px solid #777}.simhwa-u6f-original .u6f-concept-head>b{padding:4px 7px;font-weight:600}.simhwa-u6f-original .u6f-concept-head>b:first-child{background:#e6e6e6}.simhwa-u6f-original .u6f-concept-body{padding:8px 10px}.simhwa-u6f-original .u6f-figure{display:block;width:100%;max-width:100%;height:auto;margin:8px auto;overflow:visible}.simhwa-u6f-original svg text{font-family:inherit}.simhwa-u6f-original .u6f-card{fill:#fff;stroke:#555;stroke-width:1.25}.simhwa-u6f-original .u6f-card-inner{fill:none;stroke:#777;stroke-width:.8;stroke-dasharray:2 2}.simhwa-u6f-original .u6f-card-label{fill:#222;font-size:18px}.simhwa-u6f-original .u6f-card-dot{fill:#222;font-size:23px}.simhwa-u6f-original .u6f-inline-cards{white-space:nowrap}.simhwa-u6f-original .u6f-inline-card{display:inline-block;width:1.08em;height:1.28em;margin:0 .035em;vertical-align:-.28em}.simhwa-u6f-original .u6f-inline-outer{fill:#fff;stroke:#555;stroke-width:1.2}.simhwa-u6f-original .u6f-inline-inner{fill:none;stroke:#777;stroke-width:.8;stroke-dasharray:2 2}.simhwa-u6f-original .u6f-inline-label{fill:#222;font-size:25px}.simhwa-u6f-original .u6f-seq-box{fill:#fff;stroke:#444;stroke-width:.9}.simhwa-u6f-original .u6f-seq-digit{fill:#222;font-size:16px}.simhwa-u6f-original .u6f-seq-mark{fill:#222;font-size:16px}`;
  const svgText = (x, y, value, size = 18, anchor = "middle", attrs = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222" ${attrs}>${value}</text>`;
  const figure = (kind, viewBox, aria, body, maxWidth) => `<svg class="u6f-figure" viewBox="${viewBox}" role="img" aria-label="${aria}" data-u6f-kind="${kind}" style="max-width:${maxWidth}px">${body}</svg>`;
  const cardFigure = (kind, cards, aria, maxWidth = 520) => {
    const cardW = 42, cardH = 56, gap = 15, left = 10, top = 8;
    const width = left * 2 + cards.length * cardW + (cards.length - 1) * gap;
    let body = "";
    cards.forEach((value, index) => {
      const x = left + index * (cardW + gap);
      body += `<rect x="${x}" y="${top}" width="${cardW}" height="${cardH}" class="u6f-card" data-u6f-card-box="${index + 1}" data-u6f-card-value="${value}"/>`;
      body += `<rect x="${x + 3}" y="${top + 3}" width="${cardW - 6}" height="${cardH - 6}" class="u6f-card-inner"/>`;
      if (value === ".") {
        body += `<text x="${x + cardW / 2}" y="${top + cardH * .68}" text-anchor="middle" dominant-baseline="central" class="u6f-card-dot" data-u6f-card-label="${index + 1}">.</text>`;
      } else {
        body += `<text x="${x + cardW / 2}" y="${top + cardH / 2}" text-anchor="middle" dominant-baseline="central" class="u6f-card-label" data-u6f-card-label="${index + 1}">${value}</text>`;
      }
    });
    return figure(kind, `0 0 ${width} 72`, aria, body, maxWidth);
  };
  const inlineCards = (kind, cards, aria) => `<span class="u6f-inline-cards" role="img" aria-label="${aria}" data-u6f-kind="${kind}">${cards.map((value, index) => `<svg class="u6f-inline-card" viewBox="0 0 36 44" role="presentation" aria-hidden="true" data-board-target data-u6f-card-box="${index + 1}" data-u6f-card-value="${value}"><rect x="1" y="1" width="34" height="42" class="u6f-inline-outer"/><rect x="4" y="4" width="28" height="36" class="u6f-inline-inner"/><text x="18" y="22" text-anchor="middle" dominant-baseline="central" class="u6f-inline-label">${value}</text></svg>`).join(", ")}</span>`;
  const mission = (number, copy) => P(`<span data-u6f-mission="${number}" aria-label="Mission ${number}" style="display:inline-flex;width:1.25em;height:1.25em;align-items:center;justify-content:center;margin-right:.35em;border-radius:50%;background:#555;color:#fff;font-size:.9em;font-weight:700;line-height:1;vertical-align:-.12em">${number}</span>${copy}`);

  function boxedSequence() {
    const terms = ["5", "10", "15", "20", "…", "550", "555"];
    const boxW = 23, boxH = 26, gap = 4, termGap = 10, y = 18;
    let x = 5, body = "";
    terms.forEach((term, termIndex) => {
      if (termIndex) {
        body += svgText(x, y + boxH / 2, ",", 16, "middle", `data-u6f-seq-mark=","`);
        x += 13;
      }
      if (term === "…") {
        body += svgText(x + 5, y + boxH / 2, "…", 16, "middle", 'data-u6f-seq-mark="…"');
        x += 25 + termGap;
        return;
      }
      [...term].forEach((digit, index) => {
        body += `<rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" class="u6f-seq-box" data-u6f-seq-digit="${termIndex + 1}-${index + 1}"/>`;
        body += `<text x="${x + boxW / 2}" y="${y + boxH / 2}" text-anchor="middle" dominant-baseline="central" class="u6f-seq-digit">${digit}</text>`;
        x += boxW + gap;
      });
      x += termGap;
    });
    return figure("mission1-boxed-multiples", `0 0 ${x + 2} 64`, "수 카드의 배열: 5, 10, 15, 20, …, 550, 555. 각 숫자는 작은 네모 칸에 표시", body, 620);
  }

  const out = {};
  const put = (suffix, item) => {
    item.prompt = `<div class="simhwa-u6f-original"><style>${INLINE_CSS}</style>${item.prompt}</div>`;
    out[`4-1-u6-${suffix}`] = item;
  };

  // 개념탐구 6: 다섯 카드와 제목 상자는 원문 순서대로 둔다.
  put("t6", {
    prompt: `<div class="u6f-concept-box"><div class="u6f-concept-head"><b>개념탐구 6</b><b>조건을 만족하는 수의 개수</b></div><div class="u6f-concept-body">${P("5장의 수 카드를 한 번씩 모두 사용하여 만들 수 있는 소수 세 자리 수 중에서 3보다 작은 모든 수들의 합을 구하여라.")}${cardFigure("concept-decimal-cards", ["0", "1", "3", "4", "."], "수 카드 0, 1, 3, 4와 소수점 카드")}</div></div>`,
    answer: "9.330",
    solution: steps(
      "소수점 앞의 숫자가 0 또는 1이면 3보다 작습니다.",
      "0으로 시작하는 수는 0.134, 0.143, 0.314, 0.341, 0.413, 0.431이고 합은 1.776입니다.",
      "1로 시작하는 수는 1.034, 1.043, 1.304, 1.340, 1.403, 1.430이고 합은 7.554입니다.",
      "1.776+7.554=9.330입니다."
    )
  });

  // 예제 6-1: 카드 1이 두 장인 점과 세 자리 자연수 조건을 유지한다.
  put("t6-2", {
    prompt: P(`여섯 장의 수 카드 ${inlineCards("example61-cards", ["0", "1", "1", "2", "3", "4"], "수 카드 0, 1, 1, 2, 3, 4")}를 한 장씩 이용하여 세 자리 자연수를 만들려고 한다. 만들 수 있는 서로 다른 세 자리의 자연수는 모두 몇 개인가?`),
    answer: "59개",
    solution: steps(
      "백의 자리에는 0이 올 수 없습니다.",
      "백의 자리에 1을 놓으면 남은 0, 1, 2, 3, 4 중에서 두 장을 순서대로 놓아 5×4=20개를 만듭니다.",
      "백의 자리에 2, 3, 4 중 하나를 놓으면 남은 카드에는 1이 두 장 있습니다. 서로 다른 두 자리 배열은 각각 13개입니다.",
      "20+13×3=59이므로 서로 다른 세 자리 자연수는 59개입니다."
    )
  });

  // 예제 6-2: 소수점 카드와 별표 카드의 자리를 원문대로 보인다.
  put("t6-3", {
    prompt: P("서로 다른 5장의 카드를 한 번씩만 사용하여 만들 수 있는 가장 작은 소수 세 자리 수와 두 번째로 작은 소수 세 자리 수의 차를 구했더니 0.009이었다. 0부터 9까지 수 중 ★에 알맞은 수를 모두 구하여라.") +
      cardFigure("example62-cards", ["3", "6", "8", "★", "."], "숫자 카드 3, 6, 8, 별표 카드, 소수점 카드"),
    answer: "7, 9",
    solution: steps(
      "네 숫자 카드의 배열을 작은 수부터 보면, ★=7일 때 가장 작은 수와 두 번째로 작은 수는 3.678과 3.687입니다.",
      "3.687−3.678=0.009입니다.",
      "★=9일 때는 3.689와 3.698이고, 3.698−3.689=0.009입니다.",
      "0부터 9까지 대입해 확인하면 조건을 만족하는 수는 7과 9입니다."
    )
  });

  // 예제 6-3: 지정된 세 자리 구간의 숫자 사용 횟수.
  put("t6-4", {
    prompt: P("465부터 776까지 수를 쓸 때 가장 많이 쓰는 숫자는 몇 번 쓰겠는가?"),
    answer: "167번",
    solution: steps(
      "465부터 776까지는 모두 312개의 세 자리 수입니다.",
      "숫자 6은 백의 자리에서 100번, 십의 자리에서 35번, 일의 자리에서 32번 쓰입니다.",
      "100+35+32=167번입니다. 숫자 5는 162번, 숫자 7은 145번이므로 가장 많이 쓰이는 숫자는 6이고, 167번 쓰입니다."
    )
  });

  // 예제 6-4: 1부터 9999까지 이어 쓴 수에서 숫자 7을 센다.
  put("t6-5", {
    prompt: P("자연수 1, 2, 3, 4, …, 9998, 9999를 차례로 썼다. 이때, 숫자 7은 몇 번이나 쓰이는지 구하여라."),
    answer: "4000번",
    solution: steps(
      "0000부터 9999까지 네 자리로 생각하면 각 자리에서 숫자 7은 1000번씩 나타납니다.",
      "1부터 9999까지에서는 앞자리에 붙인 0만 세지 않으므로 숫자 7의 횟수는 변하지 않습니다.",
      "1000×4=4000번입니다."
    )
  });

  // Mission 1: 원문처럼 수열 숫자마다 칸을 두고, 쉼표·줄임표 순서를 지킨다.
  put("t6-6", {
    prompt: mission(1, "수 카드를 다음과 같이 일정한 규칙에 따라 작은 수에서 큰 수로 늘어놓았다. 이때 5가 쓰인 카드는 모두 몇 장 사용되었는가?") + boxedSequence(),
    answer: "80장",
    solution: steps(
      "5씩 늘어나는 수는 111개입니다.",
      "일의 자리에 5가 쓰인 수는 5, 15, …, 555로 56개입니다.",
      "십의 자리에 5가 쓰인 수는 50, 55, 150, 155, …, 550, 555로 12개입니다.",
      "백의 자리에 5가 쓰인 수는 500, 505, …, 550, 555로 12개입니다.",
      "56+12+12=80장이므로 숫자 5는 모두 80번 쓰였습니다."
    )
  });

  // Mission 2: 마지막 자리에 올 짝수 카드 0, 4, 8을 기준으로 센다.
  put("t6-7", {
    prompt: mission(2, "다음 수 카드를 각각 한 번씩 모두 사용하여 만들 수 있는 짝수의 개수는 모두 몇 개인가?") +
      cardFigure("mission2-even-cards", ["0", "3", "4", "5", "8"], "수 카드 0, 3, 4, 5, 8"),
    answer: "60개",
    solution: steps(
      "짝수는 일의 자리에 0, 4, 8 중 하나가 와야 합니다.",
      "일의 자리에 0을 놓으면 나머지 네 장을 배열하는 방법은 4×3×2×1=24가지입니다.",
      "일의 자리에 4 또는 8을 놓으면 백의 자리에 0은 올 수 없습니다. 각각 3×3×2×1=18가지입니다.",
      "24+18+18=60개입니다."
    )
  });

  // Mission 3: 카드 순서와 물음표 카드를 그대로 보존한다.
  put("t6-8", {
    prompt: mission(3, "서로 다른 5장의 수 카드를 한 번씩만 이용하여 가장 큰 다섯 자리 수와 가장 작은 다섯 자리 수를 만들어 차를 구했더니 41976이었다. 비어 있는 수 카드에 알맞은 수를 구하여라.") +
      cardFigure("mission3-missing-card", ["3", "6", "4", "?", "7"], "수 카드 3, 6, 4, 물음표, 7"),
    answer: "5",
    solution: steps(
      "다섯 카드의 숫자는 서로 달라야 합니다. ?는 이미 있는 3, 4, 6, 7과 다른 숫자입니다.",
      "?에 5를 넣으면 가장 큰 수는 76543, 가장 작은 수는 34567입니다.",
      "76543−34567=41976이므로 비어 있는 카드의 숫자는 5입니다."
    )
  });

  // Mission 4: 원문의 카드값과 엄격한 부등호 범위를 둔다.
  put("t6-9", {
    prompt: mission(4, `수 카드를 ${inlineCards("mission4-range-cards", ["0", "1", "3", "4"], "수 카드 0, 1, 3, 4")}를 한 번씩만 사용하여 만들 수 있는 수 중에서 40보다 크고 400보다 작은 자연수는 모두 몇 개인가?`),
    answer: "14개",
    solution: steps(
      "두 자리 수는 십의 자리가 4일 때 41, 43의 2개입니다. 40은 조건보다 크지 않습니다.",
      "세 자리 수는 백의 자리에 1 또는 3을 놓습니다. 각 경우 남은 세 카드 중 두 장을 순서대로 놓는 방법은 3×2=6가지입니다.",
      "2+6+6=14개입니다."
    )
  });

  // Mission 5: 원문 수열의 끝점과 질문을 그대로 두고, 풀이에만 세기 결과를 적는다.
  put("t6-10", {
    prompt: mission(5, "자연수 1, 2, 3, 4, …, 998, 999를 차례로 이어 썼다. 이 수에서 가장 적게 사용된 숫자는 무엇이며 몇 번 사용되었는지 구하여라."),
    answer: "0, 189번",
    solution: steps(
      "1부터 99까지는 일의 자리에 0이 9번 나타납니다.",
      "100부터 999까지는 십의 자리에 90번, 일의 자리에 90번 나타나며 백의 자리에는 0이 쓰이지 않습니다.",
      "따라서 0은 9+90+90=189번 쓰입니다.",
      "숫자 1부터 9까지는 각각 300번씩 쓰이므로 가장 적게 쓰인 숫자는 0입니다."
    )
  });

  // Mission 6: 동률로 가장 많이 쓰이는 숫자는 6과 7이고, 질문한 횟수는 176번이다.
  put("t6-11", {
    prompt: mission(6, "521부터 879까지 수를 쓸 때 가장 많이 쓰는 숫자는 몇 번 쓰겠는가?"),
    answer: "176번",
    solution: steps(
      "521부터 879까지의 수에서 숫자 6은 모두 176번, 숫자 7도 모두 176번 나타납니다.",
      "다른 숫자의 횟수는 176번보다 적으므로 가장 많이 쓰이는 횟수는 176번입니다."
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
