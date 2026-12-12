// 4-1 심화 1단원 네 번째 배치(인쇄 10~11쪽): 교재 원문·답을 고정한다. 새 유사문항은 만들지 않는다.
// PDF 인쇄 10~11쪽을 300dpi로 대조했다. 큰 수는 원문에서 자릿수를 세고 독립 계산으로 검산했다.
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

  // 개념탐구 4: 1000억 원은 1000원 지폐 1억 장(9자리), 1000장씩 10만 묶음이다.
  put("t4", {
    prompt: `<div style="border:1px solid #555;padding:8px 10px;max-width:780px;margin:4px auto"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777;padding-bottom:5px;margin-bottom:7px"><b>개념탐구 4</b><b>큰 수의 활용</b></div>${P("1000원 짜리 지폐 1000장의 두께는 11cm이다. 1000원 짜리 지폐만으로 1000억 원을 쌓는다면 두께는 몇 km가 되겠는가?")}</div>`,
    answer: "11km",
    solution: steps(
      "1000억 원을 1000원짜리 지폐로 바꾸면 100000000장입니다.",
      "1000장씩 묶으면 100000000 ÷ 1000 = 100000(묶음)입니다.",
      "100000묶음의 두께는 100000 × 11cm = 1100000cm입니다.",
      "1100000cm = 11000m = 11km이므로 두께는 11km입니다."
    )
  });

  // 예제 4-1: 지문·답·풀이가 실력 원문과 같아 그대로 가져온다.
  copyShared("t4-2", "4-1s-u1-e4-example-4-1");

  // 예제 4-2: 100~999에서 180개, 1000~9999에서 2700개, 10000에서 4개.
  put("t4-3", {
    prompt: P("100부터 10000까지 자연수를 모두 쓰려면 숫자 0는 몇 번 써야 하는가?"),
    answer: "2884번",
    solution: steps(
      "100부터 999까지는 십의 자리와 일의 자리에서 0이 각각 90번씩 나와 모두 180번입니다.",
      "1000부터 9999까지는 뒤의 세 자리에서 0이 각각 900번씩 나와 모두 2700번입니다.",
      "10000에는 0이 4개 있습니다.",
      "180 + 2700 + 4 = 2884이므로 0은 2884번 쓰입니다."
    )
  });

  // 예제 4-3: 357자리를 자릿수별로 나누어 끝에 놓이는 자연수를 구한다.
  put("t4-4", {
    prompt: P("다음은 1부터 자연수를 차례로 계속하여 붙여 써서 357자리 수를 만든 것이다. 이때, 마지막 세 자리 수 □□□는 얼마인가?") +
      `<div style="margin:8px 0 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">12345678910111213 ... □□□</div>`,
    answer: "155",
    solution: steps(
      "1부터 9까지는 9자리이고, 10부터 99까지는 180자리이므로 99까지 모두 189자리입니다.",
      "357 − 189 = 168이므로 100부터는 세 자리 수를 168자리만큼 씁니다.",
      "168 ÷ 3 = 56이므로 100부터 56개를 씁니다.",
      "100은 첫째 수이므로 56번째 수는 100 + 55 = 155입니다. 따라서 마지막 세 자리 수는 155입니다."
    )
  });

  // 예제 4-4: 표·가림 모양·답·풀이가 실력 원문과 같다.
  copyShared("t4-5", "4-1s-u1-e4-example-4-4");

  // Mission 1: 365792040000m는 12자리, 365794040km는 9자리임을 원문 확대면에서 확인했다.
  put("t4-6", {
    prompt: P("어느 리본 공장에서 어제까지 만든 리본의 길이는 365792040000m이다. 오늘 한 시간을 더 만들었더니 리본의 길이가 365794040km가 되었다. 앞으로 5시간을 더 만든다면 리본의 길이는 몇 km가 되겠는가?"),
    answer: "365804040km",
    solution: steps(
      "365792040000m = 365792040km입니다.",
      "한 시간 동안 늘어난 길이는 365794040 − 365792040 = 2000km입니다.",
      "앞으로 5시간 동안 늘어나는 길이는 2000 × 5 = 10000km입니다.",
      "365794040 + 10000 = 365804040이므로 리본의 길이는 365804040km입니다."
    )
  });

  // Mission 2: 1~95를 직접 세어 숫자 1은 20번, 9는 15번 나타남을 확인했다.
  put("t4-7", {
    prompt: P("다음은 1에서 95까지 수를 차례로 늘어놓은 것이다. 숫자 1은 숫자 9보다 몇 번 더 사용되었는가?") +
      `<div style="margin:8px 0 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">123456789101112 ... 9495</div>`,
    answer: "5번",
    solution: steps(
      "1부터 95까지 쓴 수에서 숫자 1은 모두 20번, 숫자 9는 모두 15번 나옵니다.",
      "20 − 15 = 5이므로 숫자 1은 숫자 9보다 5번 더 사용되었습니다."
    )
  });

  // Mission 3: 지문·답·풀이가 실력 원문과 같아 그대로 가져온다.
  copyShared("t4-8", "4-1s-u1-e4-mission-3");

  // Mission 4: 실력 원문의 같은 동전 쌓기 문제를 그대로 가져온다.
  copyShared("t4-9", "4-1s-u1-e4-exploration");

  // Mission 5: 지문·답·풀이가 실력 원문과 같아 그대로 가져온다.
  copyShared("t4-10", "4-1s-u1-e4-mission-2");

  // Mission 6: 여섯 금액 합은 22999000원. 큰 단위부터 바꾸는 최소 장수는 50장.
  const cashItems = [
    "오만 원짜리 69장", "만 원짜리 529장",
    "오천 원짜리 380장", "천 원짜리 6473장",
    "오백 원짜리 800개", "백 원짜리 54860개"
  ];
  const cashTable = `<div data-u1d-mission6-list="" style="border:1px solid #555;padding:7px 10px;max-width:760px;margin:8px auto 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 18px;line-height:1.65">${cashItems.map(item => `<div style="min-width:0;word-break:keep-all"><span aria-hidden="true" style="display:inline-block;width:.55em;height:.55em;background:#222;margin:0 .45em .05em 0"></span>${item}</div>`).join("")}</div>`;
  put("t4-11", {
    prompt: P("H마트의 하루 매출이 다음과 같았다. 이 돈을 모두 100만 원짜리 수표와 5만 원, 만 원, 오천 원, 천 원짜리 지폐로 바꾸려고 한다. 수표와 지폐의 개수를 가능한 적게 하려고 할 때, 수표와 지폐는 모두 몇 장이 되겠는가?") + cashTable,
    answer: "50장",
    solution: steps(
      "표의 여섯 금액을 더하면 22999000원입니다.",
      "100만 원짜리 수표 22장은 22000000원이고 999000원이 남습니다.",
      "남은 돈은 5만 원짜리 19장, 만 원짜리 4장, 오천 원짜리 1장, 천 원짜리 4장으로 바꿉니다.",
      "22 + 19 + 4 + 1 + 4 = 50이므로 모두 50장입니다."
    )
  });

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);
