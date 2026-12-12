// 4-1 심화 1단원 두 번째 배치(인쇄 5~7쪽): 교재 원문·답을 고정한다. 새 유사문항은 만들지 않는다.
// 긴 수와 숨긴 자리 수는 300dpi 원본 스캔에서 한 자리씩 확인했다.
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

  // 인쇄 5쪽 Mission 6: 빛이 1000초 동안 간 거리를 cm로 바꾸어 자리값을 비교한다.
  put("t1-11", {
    prompt: P("빛은 1초에 약 299790000m를 간다. 빛이 1000초 동안 간 거리를 cm단위로 나타내었을 때 조의 자리 수와 십억의 자리 수의 차를 구하여라."),
    answer: "8조 9910억",
    solution: steps(
      "299790000m를 1000초 동안 가므로 299790000000m입니다.",
      "1m는 100cm이므로 299790000000m = 29979000000000cm입니다.",
      "29979000000000에서 조의 자리 수는 9이므로 9조이고, 십억의 자리 수는 9이므로 90억입니다.",
      "9조 - 90억 = 8조 9910억입니다."
    )
  });

  // 인쇄 6쪽 개념탐구 2: 세 숨긴 숫자의 조합 수를 센다.
  const hiddenBox = '<span role="img" aria-label="가려진 숫자" style="display:inline-block;width:.78em;height:.86em;background:#444;vertical-align:-.08em;margin:0 .025em"></span>';
  const hiddenPattern = pattern => pattern.split("■").join(hiddenBox);
  const compareItems = [
    ["㉠", "79■46■2006■"],
    ["㉡", "798■53■0■■"],
    ["㉢", "7■010■■0000"],
    ["㉣", "7901■993■■4"]
  ];
  const compareList = `<div style="display:flex;flex-wrap:wrap;gap:4px 18px;max-width:760px;margin:8px auto 0;line-height:1.8;font-variant-numeric:tabular-nums">${compareItems.map(([label, pattern]) => `<div style="flex:1 1 300px;min-width:0;white-space:nowrap">${label} ${hiddenPattern(pattern)}</div>`).join("")}</div>`;
  put("t2", {
    prompt: `<div style="border:1px solid #555;padding:8px 10px;max-width:780px;margin:4px auto"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777;padding-bottom:5px;margin-bottom:7px"><b>개념탐구 2</b><b>큰 수의 크기 비교</b></div>${P("다음 □ 안에 들어갈 수 있는 숫자는 모두 몇 쌍인가?")}<div style="margin:8px auto 0;text-align:center;line-height:1.8">8572847065 &lt; 85□2□4□061</div></div>`,
    answer: "212쌍",
    solution: steps(
      "왼쪽 수와 오른쪽 수는 모두 10자리이고, 앞의 85는 같습니다. 첫째 □를 a, 둘째를 b, 셋째를 c라고 놓습니다.",
      "a가 8 또는 9이면 첫째 □에서 오른쪽 수가 더 커집니다. b와 c는 각각 0부터 9까지 모두 가능하므로 2 × 10 × 10 = 200(쌍)입니다.",
      "a가 7이면 b가 9일 때 c는 0부터 9까지 가능하여 10쌍입니다. b가 8이면 c가 8 또는 9일 때만 오른쪽 수가 더 커져 2쌍입니다.",
      "따라서 200 + 10 + 2 = 212(쌍)입니다."
    )
  });

  // 예제 2-1은 실력 1단원 원문과 같은 문제라 답·풀이·표시 형식을 그대로 가져온다.
  copyShared("t2-2", "4-1s-u1-e2-example-2-1");

  // 예제 2-2: 교재의 (ㄱ)~(ㄹ) 표기를 보존한다.
  put("t2-3", {
    prompt: P("다음에 해당하는 수들을 큰 수부터 차례로 기호를 나열하여라.") +
      `<div style="margin:6px 0 0;padding-left:1.5em;line-height:1.8;word-break:keep-all"><div>(ㄱ) 백이십오억 삼천십만 구천팔백오십</div><div>(ㄴ) 124000을 10000배 한 수</div><div>(ㄷ) 127□□325670</div><div>(ㄹ) 1000000000 + 35000000 + 920000 + 5000</div></div>`,
    answer: "(ㄷ), (ㄱ), (ㄴ), (ㄹ)",
    solution: steps(
      "(ㄱ)은 12530109850으로 11자리입니다. (ㄷ)도 11자리이고 127억대로, 125억대인 (ㄱ)보다 큽니다.",
      "(ㄴ)은 124000 × 10000 = 1240000000으로 10자리입니다.",
      "(ㄹ)은 1000000000 + 35000000 + 920000 + 5000 = 1035925000으로 10자리입니다.",
      "10자리 수끼리는 1240000000 > 1035925000이므로 큰 수부터 (ㄷ), (ㄱ), (ㄴ), (ㄹ)입니다."
    )
  });

  // 예제 2-3: 만의 자리와 천의 자리를 고정한 7자리 수의 개수.
  put("t2-4", {
    prompt: P("1932000보다 크고 2000000보다 작은 자연수 중에서 만의 자리 수가 7이고 천의 자리 수가 5인 7자리 수는 모두 몇 개인가?"),
    answer: "1000개",
    solution: steps(
      "조건에 맞는 수는 1975000부터 1975999까지입니다.",
      "일의 자리부터 백의 자리까지 세 자리에 0부터 9까지 숫자를 각각 넣을 수 있습니다.",
      "10 × 10 × 10 = 1000(개)입니다."
    )
  });

  // 예제 2-4는 실력 교재의 같은 원문을 그대로 가져온다.
  copyShared("t2-5", "4-1s-u1-e2-example-2-4");

  // 인쇄 7쪽 Mission 1: 부등식을 만족하는 모든 숫자를 쓴다.
  put("t2-6", {
    prompt: P("0부터 9까지 숫자 중에서 □ 안에 들어갈 수 있는 수를 모두 써라.") +
      `<div style="margin:8px auto 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">739165840 &gt; 73916□910</div>`,
    answer: "0, 1, 2, 3, 4",
    solution: steps(
      "두 수의 앞 다섯 자리는 73916으로 같습니다.",
      "여섯째 자리에서 □에 0, 1, 2, 3, 4를 넣으면 왼쪽 수가 큽니다.",
      "□가 5이면 뒤의 840이 910보다 작고, 6 이상이면 여섯째 자리에서 오른쪽 수가 커집니다.",
      "따라서 들어갈 수 있는 수는 0, 1, 2, 3, 4입니다."
    )
  });

  // Mission 2는 네 개의 가려진 수를 원문 기호 ㉠~㉣로 비교한다.
  put("t2-7", {
    prompt: P("다음 보기의 큰 수들에서 어떤 숫자들은 ■로 가려져 있다. 네 수의 크기를 비교하여 작은 수부터 차례대로 기호를 써라.") + compareList,
    answer: "㉡, ㉢, ㉣, ㉠",
    solution: steps(
      "㉡은 10자리 수이고, 나머지 세 수는 11자리 수이므로 ㉡이 가장 작습니다.",
      "㉢은 가장 크게 잡아도 79010990000이고, ㉣은 가장 작게 잡아도 79010993004이므로 ㉢ < ㉣입니다.",
      "㉠은 가장 작게 잡아도 79046020060이고, ㉣은 가장 크게 잡아도 79019993994이므로 ㉣ < ㉠입니다.",
      "작은 수부터 ㉡, ㉢, ㉣, ㉠입니다."
    )
  });

  // Mission 3은 실력 교재의 같은 원문을 그대로 가져온다.
  copyShared("t2-8", "4-1s-u1-e2-mission-2");

  // Mission 4: 두 빈칸의 가능한 숫자 조합 수.
  put("t2-9", {
    prompt: P("□와 ○ 안에 알맞게 숫자를 써넣는 방법은 모두 몇 가지인가?") +
      `<div style="margin:8px auto 0;text-align:center;line-height:1.8;font-variant-numeric:tabular-nums">788425463 &gt; 78□619325 &gt; 786518454 &gt; 786518○52</div>`,
    answer: "10가지",
    solution: steps(
      "78□619325가 786518454보다 크려면 □는 6 또는 7입니다.",
      "786518○52가 786518454보다 작으려면 ○는 0, 1, 2, 3, 4입니다.",
      "□와 ○는 각각 2가지, 5가지이므로 2 × 5 = 10(가지)입니다."
    )
  });

  // Mission 5는 실력 교재의 같은 원문을 그대로 가져온다.
  copyShared("t2-10", "4-1s-u1-e2-mission-4");

  // Mission 6은 실력 교재의 같은 원문 표·답·풀이를 그대로 가져온다.
  copyShared("t2-11", "4-1s-u1-e2-mission-6");

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);
