// 4-1 심화 1단원 세 번째 배치(인쇄 8~9쪽): 교재 원문·답을 고정한다. 새 유사문항은 만들지 않는다.
// 300dpi 원본에서 수직선 눈금과 숫자 자릿수를 확인했다. 실력과 같은 4문항은 원문 그림·답·풀이를 그대로 가져온다.
(function (root) {
  "use strict";

  const P = text => `<p style="word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const n = value => Math.round(value * 10) / 10;
  const svg = (width, height, body, label, extra = "") => `<svg viewBox="0 0 ${width} ${height}" style="width:100%;max-width:${width}px;height:auto;display:block;margin:4px auto" role="img" aria-label="${label}"${extra}>${body}</svg>`;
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

  // 개념탐구 3: 300dpi 원문에서 네 항의 차가 모두 14062임을 확인했다.
  put("t3", {
    prompt: P("다음과 같이 뛰어 세기를 하였을 때 1000번째에 오는 수를 구하여라.") +
      `<div style="margin:8px 0 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">27539, 41601, 55663, 69725, ...</div>`,
    answer: "14075477",
    solution: steps(
      "41601 - 27539 = 14062이므로 14062씩 뛰어 센 것입니다.",
      "1000번째 수는 첫째 수에서 999번 뛰어 센 수입니다.",
      "14062 × 999 = 14047938입니다.",
      "27539 + 14047938 = 14075477이므로 1000번째 수는 14075477입니다."
    )
  });

  // 예제 3-1: 실력 교재와 같은 원문이므로 지문·답·풀이를 그대로 가져온다.
  copyShared("t3-2", "4-1s-u1-e3-example-3-1");

  // 예제 3-2: 수직선·눈금·기호·답·풀이를 실력 원문과 같게 둔다.
  copyShared("t3-3", "4-1s-u1-e3-example-3-2");

  // 예제 3-3: 상자에 적힌 수를 300dpi 원문과 한 자리씩 대조했다.
  const sequenceBox = (x, value) =>
    `<rect x="${n(x)}" y="8" width="142" height="34" rx="5" style="fill:#fff;stroke:#666;stroke-width:1px"/>` +
    `<text x="${n(x + 71)}" y="25" text-anchor="middle" dominant-baseline="central" style="font-size:14px;font-family:inherit;fill:#222">${value}</text>`;
  const sequenceArrow = x =>
    `<path d="M${n(x)} 25 H${n(x + 20)}" style="fill:none;stroke:#333;stroke-width:3.2px;stroke-linecap:butt"/>`;
  const sequenceValues = ["10조 2400억", "10조 1200억", "10조", "9조 8800억", "9조 7600억"];
  const sequenceFigure = sequenceValues.map((value, index) =>
    `${sequenceBox(4 + index * 166, value).replace("<rect ", `<rect data-u1c-seq-box="${index}" `)}` +
    (index < sequenceValues.length - 1 ? sequenceArrow(148 + index * 166) : "")
  ).join("");
  put("t3-4", {
    prompt: P("어떤 수에서 아래의 뛰어 세기와 같은 방법으로 4번 뛰어 세어야 하는데 잘못하여 1조 3000억씩 작게 4번 뛰어 세었더니 6조 100억이 되었다. 바르게 뛰어 센 수는 얼마인가?") +
      svg(840, 50, sequenceFigure, "1200억씩 작아지는 수의 순서", ' data-u1c-sequence="example-3-3" data-board-target=""'),
    answer: "10조 7300억",
    solution: steps(
      "아래의 수는 10조 2400억, 10조 1200억, 10조, 9조 8800억, 9조 7600억으로 한 번에 1200억씩 작아집니다.",
      "잘못 센 마지막 수에서 처음 수로 돌아가요: 6조 100억 + 1조 3000억 × 4 = 11조 2100억입니다.",
      "처음 수에서 1200억씩 4번 작아져요: 11조 2100억 - 1200억 × 4 = 10조 7300억입니다."
    )
  });

  // 예제 3-4: 1~8을 한 번씩 쓴 가장 큰 수는 87654321이다.
  put("t3-5", {
    prompt: P("1부터 8까지 숫자를 한 번씩 모두 사용하여 가장 큰 8자리 자연수를 만들어 12만씩 커지게 몇 번 뛰어 세었더니 1억보다 큰 수가 되었다. 적어도 몇 번 뛰어 세어야 하는가?"),
    answer: "103번",
    solution: steps(
      "1부터 8까지 한 번씩 써서 만든 가장 큰 8자리 수는 87654321입니다.",
      "1억보다 커지려면 100000000 - 87654321 = 12345679보다 크게 더해야 합니다.",
      "12만씩 102번 더하면 99894321로 1억보다 작고, 103번 더하면 100014321로 1억보다 큽니다.",
      "따라서 적어도 103번 뛰어 세어야 합니다."
    )
  });

  // Mission 1: 수직선·눈금·기호·답·풀이를 실력 원문과 같게 둔다.
  copyShared("t3-6", "4-1s-u1-e3-mission-1");

  // Mission 2: 실력 교재의 같은 원문에서 그대로 가져온다.
  copyShared("t3-7", "4-1s-u1-e3-mission-4");

  // Mission 3: 잘못 크게 뛴 수에서 처음 수를 되짚고, 올바른 간격으로 다시 센다.
  put("t3-8", {
    prompt: P("어떤 수에서 130만씩 큰 수로 3번 뛰어 세어야 하는데 잘못하여 1300만씩 큰 수로 3번 뛰어 세었더니 4억 8950만이 되었다. 바르게 뛰어 셀 수는 얼마인가?"),
    answer: "4억 5440만",
    solution: steps(
      "잘못 센 마지막 수에서 처음 수를 구해요: 4억 8950만 - 1300만 × 3 = 4억 5050만입니다.",
      "처음 수에서 130만씩 3번 뛰어 세어요: 4억 5050만 + 130만 × 3 = 4억 5440만입니다."
    )
  });

  // Mission 4: 7조의 앞뒤에 놓이는 수를 비교한다.
  put("t3-9", {
    prompt: P("6조 8000억에서 300억씩 뛰어 셀 때 7조에 가장 가까운 수를 구하여라."),
    answer: "7조 100억",
    solution: steps(
      "6조 8000억에서 300억씩 6번 뛰면 6조 9800억입니다. 7조와의 차는 200억입니다.",
      "7번 뛰면 7조 100억입니다. 7조와의 차는 100억입니다.",
      "100억이 200억보다 작으므로 7조에 가장 가까운 수는 7조 100억입니다."
    )
  });

  // Mission 5: 두 끝 수 사이의 항만 세고 양 끝은 세지 않는다.
  put("t3-10", {
    prompt: P("다음과 같이 뛰어 세기를 할 때, 4072733과 4579733 사이에 들어갈 수는 모두 몇 개인가?") +
      `<div style="margin:8px 0 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">4072733, 4079233, 4085733, ...</div>`,
    answer: "77개",
    solution: steps(
      "4079233 - 4072733 = 6500이므로 6500씩 뛰어 센 것입니다.",
      "4579733 - 4072733 = 507000이고, 507000 ÷ 6500 = 78이므로 두 끝 수 사이에는 78칸의 간격이 있습니다.",
      "양 끝 수는 세지 않으므로 사이에 들어가는 수는 78 - 1 = 77(개)입니다."
    )
  });

  // Mission 6: 네 항의 차가 모두 123505인 등차 규칙을 확인했다.
  put("t3-11", {
    prompt: P("다음과 같은 규칙으로 뛰어 세기를 하였을 때 2000번째에 오는 수를 구하여라.") +
      `<div style="margin:8px 0 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">542750, 666255, 789760, 913265, ...</div>`,
    answer: "247429245",
    solution: steps(
      "666255 - 542750 = 123505이므로 123505씩 뛰어 센 것입니다.",
      "2000번째 수는 첫째 수에서 1999번 뛰어 센 수입니다.",
      "542750 + 123505 × 1999 = 247429245입니다."
    )
  });

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);
