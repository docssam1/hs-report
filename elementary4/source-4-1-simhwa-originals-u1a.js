// 4-1 심화 1단원 첫 배치(인쇄 4~5쪽): 교재 원문·답을 고정한다. 새 유사문항은 만들지 않는다.
(function (root) {
  "use strict";

  const P = text => `<p style="word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const frac = (a, b) => `<span class="math-fraction" aria-label="${b}분의 ${a}"><span>${a}</span><span>${b}</span></span>`;
  const n = value => Math.round(value * 100) / 100;
  const svg = (width, height, body, label, extra = "") => `<svg viewBox="0 0 ${width} ${height}" style="width:100%;max-width:${width}px;height:auto;display:block;margin:4px auto" role="img" aria-label="${label}"${extra}>${body}</svg>`;
  const txt = (x, y, value, size = 14, anchor = "start", weight = "normal", extra = "") => `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222;font-weight:${weight}"${extra}>${value}</text>`;
  const rect = (x, y, width, height, style, extra = "") => `<rect x="${n(x)}" y="${n(y)}" width="${n(width)}" height="${n(height)}" style="${style}"${extra}/>`;
  const line = (x1, y1, x2, y2, width = 1, color = "#222") => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" style="stroke:${color};stroke-width:${width}px"/>`;
  const out = {};
  const put = (suffix, item) => { out[`4-1-u1-${suffix}`] = item; };
  const shared = root.HSE_TEXTBOOK_ORIGINALS || {};
  const sharedItem = sourceId => {
    const item = shared[sourceId];
    if (!item || !item.prompt || item.answer === undefined || !item.solution) throw new Error(`심화 1단원 공통 원문을 찾지 못했습니다: ${sourceId}`);
    return item;
  };
  const copyShared = (suffix, sourceId, promptTransform) => {
    const item = sharedItem(sourceId);
    const prompt = promptTransform ? promptTransform(item.prompt) : item.prompt;
    if (!prompt) throw new Error(`심화 원문 변환에 실패했습니다: ${sourceId}`);
    put(suffix, {
      prompt,
      answer: item.answer,
      solution: item.solution,
      ...(item.answerVisual ? { answerVisual: item.answerVisual } : {})
    });
  };

  // 개념탐구 1: 교재의 네 물음과 19자리 수 그대로. 열린 답은 예시 답으로 안내한다.
  put("t1", {
    prompt: `<div style="border:1px solid #555;padding:8px 10px;max-width:780px;margin:4px auto"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777;padding-bottom:5px;margin-bottom:7px"><b>개념탐구 1</b><b>큰 수 알아보기</b></div>${[
      P("(1) 천이 10개인 수를 용, 용이 10개인 수를 석, 석이 10개인 수를 장, 장이 10개인 수를 헌이라고 한다면 32765894는 어떻게 읽어야 하겠는가?"),
      P("(2) 위와 같이 수를 읽는 방법의 장단점을 이야기해 보자."),
      P("(3) 큰 수 1234567890123456789를 어떻게 읽는지 알아보자. 또, 영어로는 어떻게 읽는지도 알아보고 우리말과 비교하여 보자."),
      P("(4) 내가 알고 있는 큰 수를 이야기해 보자.")
    ].join("")}</div>`,
    answer: "(1) 삼헌 이장 칠석 육용 오천팔백구십사 (2) 예) 자리마다 이름이 있어 자릿값을 살피기 쉽지만, 수가 커질수록 새 단위를 외워야 합니다. (3) 우리말: 백이십삼경 사천오백육십칠조 팔천구백일억 이천삼백사십오만 육천칠백팔십구 / 영어: one quintillion, two hundred thirty-four quadrillion, five hundred sixty-seven trillion, eight hundred ninety billion, one hundred twenty-three million, four hundred fifty-six thousand, seven hundred eighty-nine (4) 자유롭게 답합니다.",
    solution: steps(
      "(1) 천 10개는 용, 용 10개는 석, 석 10개는 장, 장 10개는 헌입니다. 32765894는 헌 3개, 장 2개, 석 7개, 용 6개, 천 5개와 894이므로 삼헌 이장 칠석 육용 오천팔백구십사입니다.",
      "(2) 예) 장점은 자리마다 이름이 있어 자릿값을 살피기 쉽다는 점이고, 단점은 수가 커질 때마다 새 단위를 외워야 한다는 점입니다.",
      "(3) 우리말은 네 자리씩 끊으면 123경 4567조 8901억 2345만 6789입니다. 영어는 세 자리씩 끊으면 1 quintillion, 234 quadrillion, 567 trillion, 890 billion, 123 million, 456 thousand, 789입니다. 우리말은 네 자리씩, 영어는 세 자리씩 묶습니다.",
      "(4) 알고 있는 큰 수를 자유롭게 이야기합니다."
    )
  });

  // 예제 1-1: 실력 교재에 같은 원문이 있어 지문·답·풀이를 그대로 쓴다.
  copyShared("t1-2", "4-1s-u1-e1-example-1-1");

  // 예제 1-2: 100배 한 수와 1/100배 한 수에서 숫자의 자릿값을 비교한다.
  put("t1-3", {
    prompt: `<p style="word-break:keep-all">6823970600을 100배 한 수에서 숫자 8이 나타내는 값은 3439706000의 ${frac(1, 100)}배 한 수에서 숫자 4가 나타내는 값의 몇 배인가?</p>`,
    answer: "20000배",
    solution: steps(
      "6823970600을 100배 하면 682397060000입니다. 이 수에서 8은 10,000,000,000의 자리이므로 80,000,000,000(800억)을 나타냅니다.",
      "3439706000을 1/100배 하면 34397060입니다. 이 수에서 4는 1,000,000의 자리이므로 4,000,000(400만)을 나타냅니다.",
      "80,000,000,000 ÷ 4,000,000 = 20000이므로 20000배입니다."
    )
  });

  // 예제 1-3: 실력 원문과 같은 분해표. 빈칸만 SVG로 바꾸어 판서가 그 칸 위에 쓴다.
  copyShared("t1-4", "4-1s-u1-e1-example-1-4", prompt => {
    const blank = /<span role="img" aria-label="빈칸" style="display:inline-block;width:3\.6em;height:1\.15em;border:1px solid #222;vertical-align:middle;margin:0 2px"><\/span>/;
    const target = `<svg viewBox="0 0 72 23" style="display:inline-block;width:3.6em;height:1.15em;vertical-align:middle;margin:0 2px" role="img" aria-label="빈칸" data-u1-blank=""><rect x="0.5" y="0.5" width="71" height="22" style="fill:#fff;stroke:#222;stroke-width:1px"/></svg>`;
    if (!blank.test(prompt)) throw new Error("예제 1-3의 원문 빈칸을 찾지 못했습니다.");
    return prompt.replace(blank, target);
  });

  // 예제 1-4: 보기는 인쇄 글자 크기를 유지하고, 판서 층은 같은 칸 위에 얹는다.
  const sortBox = `<div data-u1-sort7="" style="position:relative;display:grid;grid-template-columns:1fr 1fr;gap:0 12px;box-sizing:border-box;max-width:760px;margin:10px auto 0;padding:8px 18px 3px;border:1px solid #333;border-radius:8px;line-height:1.55;font-size:15px;word-break:keep-all"><div class="u1-sort-option" data-u1-opt="1" style="min-width:0;box-sizing:border-box;padding:2px 4px">㉠ 천칠십만 팔천구백사십육</div><div class="u1-sort-option" data-u1-opt="2" style="min-width:0;box-sizing:border-box;padding:2px 4px">㉡ 63987003</div><div class="u1-sort-option" data-u1-opt="3" style="min-width:0;box-sizing:border-box;padding:2px 4px">㉢ 270823을 100배 한 수</div><div class="u1-sort-option" data-u1-opt="4" style="min-width:0;box-sizing:border-box;padding:2px 4px">㉣ 100만이 36개, 10만이 256개, 1000이 8963개인 수</div><svg viewBox="0 0 760 160" preserveAspectRatio="none" data-u1-layout="digit-order" data-board-target="" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none"></svg></div>`;
  put("t1-5", {
    prompt: P("다음 각 수들 중 숫자 7이 나타내는 값이 큰 수부터 차례로 기호를 써라.") + sortBox,
    answer: "㉣, ㉢, ㉠, ㉡",
    solution: steps(
      "㉠ 10708946에서 7은 100000의 자리이므로 700000입니다.",
      "㉡ 63987003에서 7은 1000의 자리이므로 7000입니다.",
      "㉢ 270823을 100배 한 수는 27082300이고, 7은 1000000의 자리이므로 7000000입니다.",
      "㉣ 100만이 36개, 10만이 256개, 1000이 8963개인 수는 70563000이고, 7은 10000000의 자리이므로 70000000입니다.",
      "큰 값부터 놓으면 70000000 > 7000000 > 700000 > 7000이므로 ㉣, ㉢, ㉠, ㉡입니다."
    )
  });

  // Mission 1: 네 단위 묶음의 개수를 각각 구한다.
  const coefficientRows = [
    txt(12, 16, "819304641030627 =", 17, "start"),
    txt(195, 16, "㉠", 18, "middle", "normal", ' data-u1-slot="㉠"'),
    txt(220, 16, "× 1000000000000", 17, "start"),
    txt(172, 39, "+", 17, "start"),
    txt(195, 39, "㉡", 18, "middle", "normal", ' data-u1-slot="㉡"'),
    txt(220, 39, "× 100000000", 17, "start"),
    txt(172, 62, "+", 17, "start"),
    txt(195, 62, "㉢", 18, "middle", "normal", ' data-u1-slot="㉢"'),
    txt(220, 62, "× 10000", 17, "start"),
    txt(172, 85, "+", 17, "start"),
    txt(195, 85, "㉣", 18, "middle", "normal", ' data-u1-slot="㉣"')
  ].join("");
  put("t1-6", {
    prompt: P("다음 수를 [예제 1-1]의 (1)과 같은 방법으로 읽고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 구하여라.") + svg(400, 103, coefficientRows, "네 단위 묶음으로 나누어 읽는 식", ' data-u1-layout="coefficients" data-u1-number="819304641030627"'),
    answer: "㉠ 819, ㉡ 3046, ㉢ 4103, ㉣ 627",
    solution: steps(
      "오른쪽부터 네 자리씩 끊으면 819 | 3046 | 4103 | 0627입니다.",
      "각 묶음은 차례로 조, 억, 만, 일의 자리입니다.",
      "따라서 ㉠은 819, ㉡은 3046, ㉢은 4103, ㉣은 627입니다."
    )
  });

  // Mission 2: 십조·백억 자리의 숫자를 더한다. 답안 스캔의 인쇄 답과 달라 직접 계산했다.
  put("t1-7", {
    prompt: P("10억이 457, 100만이 7803, 1000이 9472인 수를 1000배 했을 때, 10조자리 수와 100억자리 수의 합을 구하여라."),
    answer: "7",
    solution: steps(
      "처음 수는 457×1000000000 + 7803×1000000 + 9472×1000 = 464812472000입니다.",
      "1000배 한 수는 464812472000000입니다.",
      "이 수의 10조자리 숫자는 6, 100억자리 숫자는 1입니다.",
      "6 + 1 = 7입니다."
    )
  });

  // Mission 3: ㉠은 둘째 자리의 9, ㉡은 열째 자리의 3이다.
  const markedNumber = "8952053713062007";
  const digitNodes = [...markedNumber].map((digit, index) => txt(22 + index * 20, 22, digit, 23, "middle", "normal", ` data-u1-digit-index="${index + 1}"`)).join("");
  const marker = (label, index) => {
    const x = 22 + (index - 1) * 20;
    return `<g data-u1-mark="${label}" data-u1-index="${index}" data-u1-x="${n(x)}">${line(x - 7, 35, x + 7, 35, 1.6, "#222")}${txt(x, 56, label, 19, "middle")}</g>`;
  };
  put("t1-8", {
    prompt: P("다음 수에서 ㉠이 나타내는 값은 ㉡이 나타내는 값의 몇 배인가?") + svg(350, 110, digitNodes + marker("㉠", 2) + marker("㉡", 10), "밑줄 친 두 자리값이 있는 수", ' data-u1-layout="marked-number" data-u1-number="8952053713062007"'),
    answer: "300000000배",
    solution: steps(
      "㉠ 아래의 9는 백조 자리이므로 900000000000000(900조)을 나타냅니다.",
      "㉡ 아래의 3은 백만 자리이므로 3000000(300만)을 나타냅니다.",
      "900000000000000 ÷ 3000000 = 300000000이므로 300000000배입니다."
    )
  });

  // Mission 4: 자리의 숫자끼리 더한다.
  put("t1-9", {
    prompt: `<p style="word-break:keep-all">다음 수의 100배 한 수에서 십조의 자리 수와 ${frac(1, 1000)}배 한 수에서의 천만의 자리 수의 합을 구하여라.</p><div style="margin:8px auto 0;text-align:center">97085536060000</div>`,
    answer: "8",
    solution: steps(
      "97085536060000을 100배 하면 9708553606000000입니다. 십조의 자리 숫자는 0입니다.",
      "97085536060000을 1/1000배 하면 97085536060입니다. 천만의 자리 숫자는 8입니다.",
      "0 + 8 = 8입니다."
    )
  });

  // Mission 5: 네 수의 숫자 9를 센다. 실력 원문과 계산 구조는 같고, 보기 기호는 심화 교재대로 쓴다.
  put("t1-10", {
    prompt: P("다음 4개의 수를 모두 쓰려면 9는 몇 번 써야 하는가?") + `<div style="margin:6px 0 0;padding-left:1.5em;line-height:1.8"><div>㉠ 1만보다 1작은 수</div><div>㉡ 10만보다 11 작은 수</div><div>㉢ 100만보다 111 작은 수</div><div>㉣ 1000만보다 1111 작은 수</div></div>`,
    answer: "16번",
    solution: steps(
      "㉠ 10000 - 1 = 9999이므로 9는 4번 나옵니다.",
      "㉡ 100000 - 11 = 99989이므로 9는 4번 나옵니다.",
      "㉢ 1000000 - 111 = 999889이므로 9는 4번 나옵니다.",
      "㉣ 10000000 - 1111 = 9998889이므로 9는 4번 나옵니다.",
      "4 + 4 + 4 + 4 = 16(번)입니다."
    )
  });

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);
