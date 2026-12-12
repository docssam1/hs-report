// 4-1 심화 1단원 다섯 번째 배치(인쇄 12~13쪽): 교재 원문·답을 고정한다.
// 같은 원문은 실력 교재의 지문·답·풀이를 그대로 가져온다.
(function (root) {
  "use strict";

  const P = text => `<p style="word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const out = {};
  const put = (suffix, item) => { out[`4-1-u1-${suffix}`] = item; };
  const shared = root.HSE_TEXTBOOK_ORIGINALS || {};
  const copyShared = (suffix, sourceId) => {
    const item = shared[sourceId];
    if (!item || !item.prompt || item.answer === undefined || !item.solution) {
      throw new Error(`실력 교재의 공통 원문을 찾지 못했습니다: ${sourceId}`);
    }
    put(suffix, {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      ...(item.answerVisual ? { answerVisual: item.answerVisual } : {})
    });
  };
  const conditionBox = lines =>
    `<div style="max-width:620px;margin:8px auto 0;padding:6px 12px;border:1px solid #555;line-height:1.65">${lines.map(line => `<div>${line}</div>`).join("")}</div>`;
  const squareList = lines =>
    `<div style="max-width:620px;margin:8px auto 0;padding:6px 12px;border:1px solid #555;line-height:1.65">${lines.map(line => `<div style="display:flex;align-items:flex-start;gap:7px"><span aria-hidden="true" style="display:inline-block;flex:none;width:7px;height:7px;margin-top:.62em;background:#222"></span><span>${line}</span></div>`).join("")}</div>`;
  const svg = (width, height, body, label, extra = "") =>
    `<svg viewBox="0 0 ${width} ${height}" style="width:100%;max-width:${width}px;height:auto;display:block;margin:6px auto" role="img" aria-label="${label}"${extra}>${body}</svg>`;

  // 개념탐구 5: 원문 머리와 지문을 유지한다. 동일 문항의 실력 원문 풀이를 가져온다.
  const exploration = shared["4-1s-u1-e5-exploration"];
  if (!exploration || !exploration.prompt || exploration.answer === undefined || !exploration.solution) {
    throw new Error("실력 교재의 개념탐구 5 원문을 찾지 못했습니다.");
  }
  put("t5", {
    prompt: `<div style="max-width:780px;margin:4px auto;border:1px solid #555"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777"><b style="padding:4px 7px;background:#e6e6e6">개념탐구 5</b><b style="padding:4px 7px">조건에 맞는 수 찾기</b></div><div style="padding:8px 10px">${exploration.prompt.replace(/^<p[^>]*>|<\/p>$/g, "")}</div></div>`,
    answer: exploration.answer,
    solution: exploration.solution,
    ...(exploration.answerVisual ? { answerVisual: exploration.answerVisual } : {})
  });

  // 예제 5-1: 실력 교재와 같은 경계 수·자리 조건·답·풀이를 그대로 가져온다.
  copyShared("t5-2", "4-1s-u1-e5-example-5-3");

  // 예제 5-2: 실력 교재와 같은 자리 바꾸기 문항·답·풀이를 그대로 가져온다.
  copyShared("t5-3", "4-1s-u1-e5-example-5-4");

  // 예제 5-3: 실력 교재와 같은 조건 수 세기 문항·답·풀이를 그대로 가져온다.
  copyShared("t5-4", "4-1s-u1-e5-example-5-2");

  // 예제 5-4: 여섯 자리 수의 반복 기호와 조건 상자를 원문 모양대로 둔다.
  put("t5-5", {
    prompt: P("다음을 만족하는 여섯 자리 수 ㉠㉠㉡㉢㉠㉣을 모두 구할 때, 가능한 세 자리 수 ㉠㉢㉣을 모두 구하여라.") +
      conditionBox([
        "(1) 숫자 0은 없고 같은 기호는 같은 수이다.",
        "(2) 각 자리 수의 합은 15이다.",
        "(3) ㉡은 ㉢에 2를 더한 수와 같다.",
        "(4) ㉣이 가장 큰 수이다."
      ]),
    answer: "126, 215",
    solution: steps(
      "㉠을 a, ㉡을 b, ㉢을 c, ㉣을 d라 하면 세 번 나오는 ㉠까지 포함한 자리 수의 합은 3a + b + c + d = 15입니다.",
      "㉡은 ㉢보다 2 크므로 b = c + 2입니다. ㉣은 가장 큰 숫자입니다.",
      "㉠=1, ㉡=4, ㉢=2, ㉣=6이면 여섯 자리 수는 142616이고 구하는 세 자리 수는 126입니다.",
      "㉠=2, ㉡=3, ㉢=1, ㉣=5이면 여섯 자리 수는 231522이고 구하는 세 자리 수는 215입니다.",
      "따라서 가능한 세 자리 수는 126, 215입니다."
    )
  });

  // Mission 1: 두 기호의 자릿값 비와 전체 자리 수의 합으로 숫자를 구한다.
  put("t5-6", {
    prompt: P("다음은 9자리의 수 80㉠324㉡70에 대한 설명이다. ㉠, ㉡에 알맞은 수를 각각 구하여라.") +
      conditionBox([
        "(1) ㉠이 나타내는 값은 ㉡이 나타내는 값의 10000배이다.",
        "(2) 각 자리 수의 합은 30이다."
      ]),
    answer: "㉠=3, ㉡=3",
    solution: steps(
      "㉠은 백만의 자리, ㉡은 백의 자리 숫자입니다.",
      "㉠이 나타내는 값은 ㉡이 나타내는 값의 10000배이므로 두 숫자는 같습니다.",
      "나머지 자리 숫자의 합은 8 + 0 + 3 + 2 + 4 + 7 + 0 = 24입니다.",
      "두 숫자를 x라 하면 24 + 2x = 30이므로 x = 3입니다. 따라서 ㉠=3, ㉡=3입니다."
    )
  });

  // Mission 2: 원문의 빈 네모를 SVG로 보존한다. 거꾸로 쓴 수와의 합에서 자리 수 합을 비교한다.
  const mission2Number = svg(370, 54,
    `<text x="104" y="40" text-anchor="middle" dominant-baseline="central" style="font-size:32px;font-family:inherit;fill:#222">84</text>` +
    `<rect x="145" y="7" width="32" height="40" style="fill:#fff;stroke:#222;stroke-width:1.2px" data-u1e-slot="blank"/>` +
    `<text x="222" y="40" text-anchor="middle" dominant-baseline="central" style="font-size:32px;font-family:inherit;fill:#222">37516</text>`,
    "여덟 자리 수 84 빈칸 37516",
    ' data-u1e-mission2-number="84□37516"');
  put("t5-7", {
    prompt: P("다음 여덟 자리의 수와 이 수를 거꾸로 써서 만든 수를 더한 값의 각 자리 수의 합을 구하려고 한다. □가 어떤 숫자일 때 이 합이 가장 커지겠는가?") + mission2Number,
    answer: "3",
    solution: steps(
      "84□37516을 거꾸로 쓰면 61573□48입니다.",
      "□에 0부터 9까지 넣었을 때 두 수의 합에서 각 자리 수의 합은 차례로 32, 34, 36, 38, 31, 24, 26, 28, 30, 32입니다.",
      "가장 큰 합은 □=3일 때 38입니다.",
      "84□37516 + 61573□48 = 84337516 + 61573348 = 145910864이고, 1+4+5+9+1+0+8+6+4=38입니다."
    )
  });

  // Mission 3: 실력 교재와 같은 10자리 회문 조건 문항·답·풀이를 그대로 가져온다.
  copyShared("t5-8", "4-1s-u1-e5-mission-5");

  // Mission 4: 10자리 수의 자리 조건을 원문 순서와 네모 상자로 유지한다.
  put("t5-9", {
    prompt: P("다음 조건을 만족하는 수 중에서 가장 작은 수를 구하여라.") +
      conditionBox([
        "㉠ 각 자리의 수가 서로 다른 10자리 자연수이다.",
        "㉡ 천만의 자리 수는 4, 만의 자리 수는 7이다.",
        "㉢ 천의 자리 수와 십의 자리 수의 합은 9이다.",
        "㉣ 억의 자리 수는 백의 자리 수의 4배이다."
      ]),
    answer: "1840573269",
    solution: steps(
      "서로 다른 10개의 숫자를 쓰므로 0부터 9까지를 한 번씩 씁니다.",
      "억의 자리와 백의 자리 숫자의 관계 및 천만의 자리 4를 함께 보면 억의 자리는 8, 백의 자리는 2입니다.",
      "십억의 자리에는 0을 쓸 수 없으므로 가장 작은 숫자 1을 둡니다. 만의 자리는 7, 천만의 자리는 4입니다.",
      "남은 숫자를 가장 작은 수가 되도록 앞자리부터 놓되, 천의 자리와 십의 자리의 합이 9가 되게 하면 천은 3, 십은 6, 일은 9입니다.",
      "따라서 가장 작은 수는 1840573269입니다."
    )
  });

  // Mission 5: 원문의 합은 ㉡+㉣+㉥이며, 서로 다른 여섯 숫자 중 최댓값을 구한다.
  put("t5-10", {
    prompt: P("여섯 자리 자연수 ㉠㉡㉢㉣㉤㉥은 각 자리 수가 모두 다르고 ㉡+㉣+㉥=22이다. 이러한 여섯 자리 수 중 가장 큰 수를 구하여라."),
    answer: "895746",
    solution: steps(
      "㉠을 9로 하면 ㉡, ㉣, ㉥은 서로 다른 숫자 중 가장 크게 골라도 8+7+6=21이어서 22가 될 수 없습니다.",
      "따라서 ㉠은 가장 크게 8로 둡니다. ㉡은 9로 둘 수 있고, ㉣+㉥=13이 됩니다.",
      "㉣과 ㉥은 서로 달라야 하므로 가장 큰 ㉣은 7, ㉥은 6입니다.",
      "남은 가장 큰 숫자를 ㉢, ㉤에 차례로 놓으면 5, 4입니다.",
      "따라서 가장 큰 수는 895746입니다."
    )
  });

  // Mission 6: 15자리 수의 원문 조건과 검산한 여섯 번째 수를 바탕으로 최댓값을 구한다.
  put("t5-11", {
    prompt: P("다음 조건을 모두 만족하는 15자리 자연수 중에서 가장 큰 수를 구하여라.") +
      squareList([
        "십억의 자리 수는 십만의 자리 수의 2배이다.",
        "54조 306억 384만에서 40억 8000만씩 커지도록 6번 뛰어 센 수와 백억의 자리, 천만의 자리, 만의 자리 수가 같다.",
        "1이 4개 있다."
      ]),
    answer: "999958989441111",
    solution: steps(
      "54조 306억 384만은 54030603840000이고, 40억 8000만씩 6번 뛰어 센 수는 54055083840000입니다.",
      "그 수의 백억, 천만, 만의 자리 숫자는 각각 5, 8, 4입니다.",
      "가장 큰 수를 만들려면 십만의 자리 숫자를 4로 두고, 십억의 자리 숫자는 그 2배인 8로 둡니다.",
      "나머지 앞자리에는 가능한 한 9를 놓고, 1 네 개는 가장 오른쪽 네 자리에 놓습니다.",
      "따라서 가장 큰 15자리 자연수는 999958989441111입니다."
    )
  });

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);
