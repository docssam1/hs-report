// 4-1 심화 1단원 여섯 번째 배치(인쇄 14~15쪽): 교재 원문·답을 고정한다.
// 실력 교재와 같은 문항은 같은 원문 그림·답·풀이를 가져오고, 심화 교재와 문구가 다르면 심화 지문을 보존한다.
(function (root) {
  "use strict";

  const P = text => `<p style="word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const out = {};
  const put = (suffix, item) => { out[`4-1-u1-${suffix}`] = item; };
  const shared = root.HSE_TEXTBOOK_ORIGINALS || {};
  const copyShared = (suffix, sourceId, promptText) => {
    const item = shared[sourceId];
    if (!item || !item.prompt || item.answer === undefined || !item.solution) {
      throw new Error(`실력 교재의 공통 원문을 찾지 못했습니다: ${sourceId}`);
    }
    const prompt = promptText === undefined
      ? item.prompt
      : item.prompt.replace(/(<p[^>]*>)[\s\S]*?(<\/p>)/, (match, open, close) => `${open}${promptText}${close}`);
    put(suffix, {
      prompt,
      answer: item.answer,
      solution: item.solution,
      ...(item.answerVisual ? { answerVisual: item.answerVisual } : {})
    });
  };
  const cardRow = (values, set, label, blankIndex = -1) => {
    const cardW = 32, cardH = 38, gap = 5, pad = 5;
    const width = pad * 2 + values.length * cardW + (values.length - 1) * gap;
    const cards = values.map((value, index) => {
      const x = pad + index * (cardW + gap), y = 3;
      const slot = index === blankIndex ? ' data-u1f-slot="blank"' : '';
      const valueAttr = value ? ` data-u1f-card-value="${value}"` : '';
      return `<g data-u1f-card-index="${index}"${valueAttr}${slot}><rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" style="fill:#fff;stroke:#222;stroke-width:1.1px"/>${value ? `<text x="${x + cardW / 2}" y="${y + cardH / 2}" text-anchor="middle" dominant-baseline="central" style="font-size:24px;font-family:inherit;fill:#222">${value}</text>` : ''}</g>`;
    }).join("");
    const alt = values.map((value, index) => index === blankIndex ? "빈 카드" : value).join(", ");
    return `<svg viewBox="0 0 ${width} 44" style="width:100%;max-width:${Math.min(width, 520)}px;height:auto;display:block;margin:6px auto" role="img" aria-label="${label}: ${alt}" data-u1f-card-row="${set}">${cards}</svg>`;
  };

  // 개념탐구 6: 서로 다른 네 카드의 숫자를 각각 두 번씩 사용한다.
  put("t6", {
    prompt: `<div style="max-width:780px;margin:4px auto;border:1px solid #555"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777"><b style="padding:4px 7px;background:#e6e6e6">개념탐구 6</b><b style="padding:4px 7px">수 카드로 수 만들기</b></div><div style="padding:8px 10px">서로 다른 4장의 수 카드${cardRow(["4", "8", "?", "1"], "concept6", "네 수 카드")}을 두 번씩 사용하여 8자리 자연수를 만들려고 한다. 만들 수 있는 수 중 두 번째로 큰 수와 가장 작은 수의 차가 77217453일 때, ?에 알맞은 수를 구하여라.</div></div>`,
    answer: "6",
    solution: steps(
      "수 카드의 숫자를 각각 두 번씩 쓰면 8자리 수가 됩니다.",
      "?에 6을 넣으면 가장 큰 수는 88664411, 두 번째로 큰 수는 88664141입니다.",
      "가장 작은 수는 11446688입니다.",
      "88664141 − 11446688 = 77217453이므로 ?에 알맞은 수는 6입니다."
    )
  });

  // 예제 6-1: 0~9를 한 번씩 써서 50억에서 두 번째로 가까운 수를 찾는다.
  put("t6-2", {
    prompt: P("수 카드") + cardRow(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "example61", "0부터 9까지 수 카드") + P("를 한 번씩만 사용하여 만들 수 있는 10자리 자연수 중에서 50억에 두 번째로 가까운 수를 구하여라."),
    answer: "4987653210",
    solution: steps(
      "50억보다 큰 수 중 가장 가까운 수는 5012346789입니다. 차는 12346789입니다.",
      "50억보다 작은 수 중 가장 가까운 수는 4987653210입니다. 차는 12346790입니다.",
      "다음으로 가까운 큰 수는 5012346798이고 차는 12346798입니다.",
      "따라서 두 번째로 가까운 수는 4987653210입니다."
    )
  });

  // 예제 6-2: 찢긴 조각 그림·답·풀이는 실력 원문을 쓰되 지문은 심화 교재 글자를 따른다.
  copyShared("t6-3", "4-1s-u1-e6-exploration", "어떤 큰 수가 쓰여 있는 종이가 다음과 같이 찢겨 있다. 이 찢긴 조각들을 이용하여 만들 수 있는 9자리 자연수 중에서 세 번째로 큰 수는 무엇인가?");

  // 예제 6-3: 일곱 카드의 모든 순열에서 셋째 큰 수와 셋째 작은 수를 비교한다.
  put("t6-4", {
    prompt: P("다음 수 카드를 한 번씩 사용하여 일곱 자리 자연수를 만들 때 만들 수 있는 세 번째로 큰 수와 세 번째로 작은 수의 차는 얼마인가?") +
      cardRow(["3", "8", "6", "0", "2", "5", "9"], "example63", "예제 6-3 수 카드"),
    answer: "7829361",
    solution: steps(
      "큰 수부터 세 개는 9865320, 9865302, 9865230입니다.",
      "따라서 세 번째로 큰 수는 9865230입니다.",
      "작은 수부터 세 개는 2035689, 2035698, 2035869입니다. 첫 자리에 0은 올 수 없습니다.",
      "따라서 세 번째로 작은 수는 2035869입니다.",
      "9865230 − 2035869 = 7829361입니다."
    )
  });

  // 예제 6-4: 180° 회전 뒤 90000을 만드는 수를 찾아 원래 수에 더한다.
  put("t6-5", {
    prompt: P("다음 수 카드 중 5장을 골라 이어 붙여 두 번째로 작은 다섯 자리 자연수를 만들었다. 이 수에 어떤 수를 더해야 할 것을 잘못하여 만든 다섯 자리 수를 시계 반대 방향으로 180°만큼 돌려서 생긴 수에 어떤 수를 더했더니 90000이 되었다. 바르게 계산한 값을 구하여라.") +
      cardRow(["1", "9", "5", "0", "8", "2", "6"], "example64", "예제 6-4 수 카드"),
    answer: "15057",
    solution: steps(
      "카드 5장을 골라 만들 수 있는 가장 작은 수는 10256이고, 두 번째로 작은 수는 10258입니다.",
      "10258을 시계 반대 방향으로 180° 돌려 만든 수는 85201입니다.",
      "85201에 더해 90000이 되는 수는 90000 − 85201 = 4799입니다.",
      "바르게 계산하면 10258 + 4799 = 15057입니다."
    )
  });

  // Mission 1: 9876534102보다 큰 열 자리 수의 개수를 센다.
  put("t6-6", {
    prompt: P("수 카드") + cardRow(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], "mission1", "0부터 9까지 수 카드") + P("를 모두 한 번씩 사용하여 만들 수 있는 10자리 자연수들 중에서 9876534102보다 큰 수는 모두 몇 개인가?"),
    answer: "27개",
    solution: steps(
      "98765까지 같게 놓고 여섯째 자리에서 4를 놓으면 987654로 시작합니다. 뒤의 네 숫자는 0, 1, 2, 3을 배열하므로 4! = 24개입니다.",
      "987653까지 같게 놓으면 남은 숫자는 0, 1, 2, 4이고 기준의 뒷부분은 4102입니다.",
      "남은 네 숫자의 배열 중 4102보다 큰 것은 4120, 4201, 4210의 3개입니다.",
      "24 + 3 = 27이므로 모두 27개입니다."
    )
  });

  // Mission 2: 심화 교재는 ‘숫자’ 대신 ‘수’를 쓴다. 답·풀이는 같은 실력 원문에서 가져온다.
  copyShared("t6-7", "4-1s-u1-e6-example-6-2", "0부터 5까지 수를 각각 두 번까지 사용하여 만들 수 있는 10자리 자연수 중에서 세 번째로 큰 수와 세 번째로 작은 수의 차를 구하여라.");

  // Mission 3: 실력 교재와 같은 카드·자리 조건·답·풀이를 그대로 가져온다.
  copyShared("t6-8", "4-1s-u1-e6-mission-4");

  // Mission 4: 빈 카드 숫자를 포함한 가장 큰 수와 가장 작은 수의 합을 맞춘다.
  put("t6-9", {
    prompt: P("다음과 같은 0이 아닌 서로 다른 숫자가 쓰여 있는 5장의 수 카드를 모두 한 번씩 사용하여 만들 수 있는 가장 큰 다섯 자리 자연수와 가장 작은 다섯 자리 자연수의 합은 111110이다. 숫자가 쓰여 있지 않은 카드의 수를 구하여라.") +
      cardRow(["4", "8", "5", "", "6"], "mission4", "Mission 4 수 카드", 3),
    answer: "2",
    solution: steps(
      "숫자가 쓰이지 않은 카드를 2로 두면 카드의 숫자는 2, 4, 5, 6, 8입니다.",
      "가장 큰 수는 86542이고 가장 작은 수는 24568입니다.",
      "86542 + 24568 = 111110입니다.",
      "가능한 빈 카드 숫자를 1, 2, 3, 7, 9로 각각 확인하면 이 합이 되는 숫자는 2뿐입니다."
    )
  });

  // Mission 5: ㉠과 나머지 다섯 숫자를 한 번씩 쓴 수의 최댓값·최솟값을 비교한다.
  put("t6-10", {
    prompt: P("서로 다른 숫자가 적힌 6장의 수 카드가 있다. 이 수 카드를 한 번씩만 사용하여 만들 수 있는 6자리 자연수 중에서 가장 큰 수와 가장 작은 수의 합이 95만보다 크고 100만보다 작았다. ㉠에 알맞은 숫자를 모두 구하여라.") +
      cardRow(["㉠", "7", "0", "5", "4", "2"], "mission5", "Mission 5 수 카드"),
    answer: "3, 6",
    solution: steps(
      "㉠은 0, 2, 4, 5, 7과 다른 숫자입니다.",
      "㉠=3이면 가장 작은 수는 203457, 가장 큰 수는 754320이고 합은 957777입니다.",
      "㉠=6이면 가장 작은 수는 204567, 가장 큰 수는 765420이고 합은 969987입니다.",
      "다른 가능한 숫자는 합이 950000보다 작거나 1000000보다 크므로 ㉠은 3 또는 6입니다."
    )
  });

  // Mission 6: 실력 교재와 같은 원문·답·풀이를 그대로 가져온다.
  copyShared("t6-11", "4-1s-u1-e6-mission-6");

  Object.assign(root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {}, out);
})(window);
