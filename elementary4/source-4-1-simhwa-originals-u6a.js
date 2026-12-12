// 4-1 심화 6단원 첫 배치(인쇄 62~63쪽, PDF 66~67쪽) 원문.
// 이전 u6 파일은 수정하지 않는다. 이 파일을 그 뒤에 불러 이번 배치의 원문·계산 답으로 덮어쓴다.
(function (root) {
  "use strict";

  const P = text => `<p style="margin:0 0 8px;line-height:1.7;word-break:keep-all">${text}</p>`;
  const steps = (...lines) => lines.join("<br>");
  const frac = (numerator, denominator) => `<span class="math-fraction" role="img" aria-label="${denominator}분의 ${numerator}"><span>${numerator}</span><span>${denominator}</span></span>`;
  const mission = (number, text) => P(`<span data-u6a-badge="${number}" aria-label="${number}번" style="display:inline-flex;width:1.2em;height:1.2em;align-items:center;justify-content:center;margin-right:.3em;border-radius:50%;background:#666;color:#fff;font-size:.9em;font-weight:700;line-height:1;vertical-align:-.12em">${number}</span>${text}`);
  const sequence = items => `<div style="text-align:center;line-height:2.8">${items.map((item, index) => `${index ? ", " : ""}<span style="white-space:nowrap">${item}</span>`).join("")}</div>`;
  const svgText = (x, y, value, size = 16, anchor = "start") => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" style="font-size:${size}px;font-family:inherit;fill:#222">${value}</text>`;

  function blankSequence(rowNumber, values) {
    let x = 38;
    let body = svgText(4, 17, `(${rowNumber})`);
    values.forEach((value, index) => {
      if (index) {
        body += svgText(x, 17, ",");
        x += 14;
      }
      if (value === null) {
        body += `<rect x="${x}" y="4" width="25" height="25" style="fill:#fff;stroke:#222;stroke-width:1px" data-u6a-slot="0"/>`;
        x += 34;
      } else {
        body += svgText(x, 17, value);
        x += [...String(value)].length * 10 + 5;
      }
    });
    const width = Math.ceil(x + 6);
    const alt = `(${rowNumber}) ${values.map(value => value === null ? "빈칸" : value).join(", ")}`;
    return `<svg viewBox="0 0 ${width} 34" style="width:100%;max-width:${width}px;height:auto;display:block;margin:2px auto" role="img" aria-label="${alt}" data-u6a-row="${rowNumber}" data-board-target="">${body}</svg>`;
  }

  function mission4Sequence() {
    const values = [null, "7", null, null, "16", "…"];
    let x = 4;
    let body = "";
    const slots = [];
    values.forEach((value, index) => {
      if (index) {
        body += svgText(x, 17, ",");
        x += 14;
      }
      if (value === null) {
        body += `<rect x="${x}" y="4" width="25" height="25" style="fill:#fff;stroke:#222;stroke-width:1px" data-u6a-slot="${slots.length}"/>`;
        slots.push([x + 12.5, 16.5]);
        x += 34;
      } else {
        body += svgText(x, 17, value);
        x += [...value].length * 10 + 5;
      }
    });
    body += svgText(x, 17, ",");
    x += 16;
    body += `<circle cx="${x + 14}" cy="17" r="14" style="fill:#fff;stroke:#222;stroke-width:1px" data-u6a-mark-circle=""/>`;
    body += svgText(x + 14, 17, "㉠", 16, "middle");
    const width = Math.ceil(x + 34);
    return `<svg viewBox="0 0 ${width} 34" style="width:100%;max-width:${width}px;height:auto;display:block;margin:4px auto" role="img" aria-label="빈칸, 7, 빈칸, 빈칸, 16, 줄임표, 동그라미 안의 ㉠" data-u6a-mission4="" data-board-target="">${body}</svg>`;
  }

  const out = {};
  const put = (suffix, item) => {
    item.prompt = `<div class="simhwa-u6a-original">${item.prompt}</div>`;
    out[`4-1-u6-${suffix}`] = item;
  };

  // 개념탐구 1: 표제와 수열을 원문처럼 얇은 흑백 테두리 안에 둔다.
  put("t1", {
    prompt: `<div style="max-width:780px;margin:4px auto;border:1px solid #555"><div style="display:grid;grid-template-columns:130px 1fr;border-bottom:1px solid #777"><b style="padding:4px 7px;background:#e6e6e6">개념탐구 1</b><b style="padding:4px 7px">일렬로 나열한 수들의 규칙</b></div><div style="padding:8px 10px">${P("다음과 같이 분수를 늘어놓았다. 35번째 분수를 구하여라.")}${sequence([frac(2, 5), frac(5, 9), frac(8, 13), frac(11, 17), "…"])}</div></div>`,
    answer: "104/141",
    solution: steps(
      `분자는 2, 5, 8, 11, …로 3씩 커지고, 분모는 5, 9, 13, 17, …로 4씩 커집니다.`,
      "35번째 분자의 수는 2+3×34=104입니다.",
      "35번째 분모의 수는 5+4×34=141입니다.",
      `따라서 35번째 분수는 ${frac(104, 141)}입니다.`
    )
  });

  // 예제 1-1: 두 수열이 번갈아 나오는 배열에서 180의 모든 위치를 찾는다.
  put("t1-2", {
    prompt: P("다음은 일정한 규칙에 따라 자연수를 나열한 것이다. 180은 몇 번째 수인가?") +
      sequence(["12", "28", "19", "36", "26", "44", "33", "…"]),
    answer: "40번째와 49번째",
    solution: steps(
      "홀수 번째 수는 12, 19, 26, 33, …로 7씩 커집니다.",
      "180은 홀수 번째 수열의 25번째 수이므로 전체 배열에서는 2×25−1=49번째입니다.",
      "짝수 번째 수는 28, 36, 44, …로 8씩 커집니다.",
      "180은 짝수 번째 수열의 20번째 수이므로 전체 배열에서는 2×20=40번째입니다.",
      "따라서 180은 40번째와 49번째에 모두 나옵니다."
    )
  });

  // 예제 1-2: 합이 같은 순서쌍을 대각선으로 묶는다.
  put("t1-3", {
    prompt: P("다음과 같은 규칙으로 순서쌍이 배열되어 있다. 100번째 순서쌍을 구하여라. 또 (8, 3)은 몇 번째 순서쌍인가?") +
      sequence(["(1, 1)", "(1, 2)", "(2, 1)", "(1, 3)", "(2, 2)", "(3, 1)", "(1, 4)", "(2, 3)", "(3, 2)", "…"]),
    answer: "100번째: (9, 6), (8, 3)은 53번째",
    solution: steps(
      "합이 2인 순서쌍 1개, 합이 3인 순서쌍 2개, 합이 4인 순서쌍 3개, …로 묶입니다.",
      "합이 14인 묶음까지는 1+2+…+13=91개입니다. 100−91=9이므로 100번째는 합이 15인 묶음의 9번째 순서쌍입니다.",
      "합이 15인 묶음은 (1, 14), (2, 13), …, (9, 6), …이므로 100번째 순서쌍은 (9, 6)입니다.",
      "(8, 3)은 합이 11인 묶음의 8번째입니다. 앞의 9개 묶음에는 1+2+…+9=45개가 있으므로 45+8=53번째입니다."
    )
  });

  // 예제 1-3: 분모가 같은 분수끼리 한 묶음으로 센다.
  put("t1-4", {
    prompt: P(`다음 분수들이 규칙적으로 나열되어 있을 때, ${frac(17, 21)}은 몇 번째 분수인가?`) +
      sequence([frac(1, 1), frac(1, 2), frac(2, 2), frac(1, 3), frac(2, 3), frac(3, 3), frac(1, 4), frac(2, 4), frac(3, 4), frac(4, 4), "…"]),
    answer: "227번째",
    solution: steps(
      "분모가 1인 분수는 1개, 분모가 2인 분수는 2개, 분모가 3인 분수는 3개, …씩 묶입니다.",
      "분모가 20인 분수까지는 1+2+…+20=210개입니다.",
      `${frac(17, 21)}은 분모가 21인 묶음의 17번째이므로 210+17=227번째입니다.`
    )
  });

  // 예제 1-4: 분자와 분모의 증가량 차이로 처음 1이 되는 항을 찾는다.
  put("t1-5", {
    prompt: P("다음 분수들은 어떤 규칙에 따라 늘어놓은 것이다. 처음으로 1과 같게 되는 분수는 몇 번째 분수인가?") +
      sequence([frac(3, 50), frac(7, 53), frac(11, 56), frac(15, 59), frac(19, 62), "…"]),
    answer: "48번째",
    solution: steps(
      "분자는 3, 7, 11, 15, …로 4씩 커지고, 분모는 50, 53, 56, 59, …로 3씩 커집니다.",
      "처음 분수에서는 분모가 분자보다 47만큼 큽니다. 한 항씩 갈 때마다 그 차가 1씩 줄어듭니다.",
      "47번 더 나열하면 분모와 분자가 같아지므로 처음 1과 같은 분수는 48번째입니다."
    )
  });

  // Mission 1: 다섯 수열의 빈칸을 원문처럼 한 줄씩 제시한다.
  put("t1-6", {
    prompt: mission(1, "다음은 어떤 규칙에 따라 늘어놓은 수들이다. □ 안에 알맞은 수를 써넣어라.") +
      [
        blankSequence(1, ["3", "7", "11", "15", null, "23", "…"]),
        blankSequence(2, ["1", "3", "9", "27", null, "243", "…"]),
        blankSequence(3, ["1", "1", "2", "3", "5", "8", null, "21", "…"]),
        blankSequence(4, ["1", "3", "6", "9", "1", "3", "6", null, "1", "…"]),
        blankSequence(5, ["3", "5", "9", "15", "23", null, "45", "59", "…"])
      ].join(""),
    answer: "(1) 19, (2) 81, (3) 13, (4) 9, (5) 33",
    solution: steps(
      "(1)은 4씩 커지므로 빈칸은 15+4=19입니다.",
      "(2)는 3배씩 커지므로 빈칸은 27×3=81입니다.",
      "(3)은 앞의 두 수를 더하므로 빈칸은 5+8=13입니다.",
      "(4)는 1, 3, 6, 9가 되풀이되므로 빈칸은 9입니다.",
      "(5)는 더하는 수가 2, 4, 6, 8, 10, …으로 커지므로 빈칸은 23+10=33입니다."
    )
  });

  // Mission 2: 5씩 커지는 수열의 50번째 항.
  put("t1-7", {
    prompt: mission(2, "다음과 같이 규칙적으로 나열한 자연수가 있다. 이때, 50번째 수를 구하여라.") +
      sequence(["3", "8", "13", "18", "23", "…"]),
    answer: "248",
    solution: steps("수는 3부터 5씩 커집니다.", "50번째 수는 3+5×49=248입니다.")
  });

  // Mission 3: 괄호에 넣는 수의 개수가 1, 2, 4, 8, …로 두 배씩 커진다.
  put("t1-8", {
    prompt: mission(3, "나열한 자연수를 다음과 같은 규칙으로 괄호를 묶는다. 이때, 311은 몇 번째 괄호 안에 몇 번째 수인가?") +
      `<div style="text-align:center;line-height:2.2">(1), (2, 3), (4, 5, 6, 7), (8, 9, 10, 11, 12, 13, 14, 15), …</div>`,
    answer: "9번째 괄호 안에 56번째 수",
    solution: steps(
      "첫째 괄호부터 들어 있는 수의 개수는 1개, 2개, 4개, 8개, …로 두 배씩 커집니다.",
      "첫째부터 여덟째 괄호까지는 1+2+4+8+16+32+64+128=255개입니다.",
      "311−255=56이므로 311은 아홉째 괄호 안의 56번째 수입니다."
    )
  });

  // Mission 4: 앞의 수에 같은 수를 더하는 수열과 원문의 동그라미 ㉠.
  put("t1-9", {
    prompt: mission(4, "다음과 같이 앞의 수에 똑같은 수를 더하여 수를 나열하였다. 25번째 수 ㉠에 알맞은 수를 구하여라.") +
      mission4Sequence(),
    answer: "76",
    solution: steps(
      "둘째 수 7에서 다섯째 수 16까지는 세 번 더해 16−7=9가 됩니다.",
      "한 번 더할 때마다 9÷3=3씩 커집니다. 첫째 수는 7−3=4입니다.",
      "수열은 4, 7, 10, 13, 16, …입니다.",
      "25번째 수는 4+3×24=76이므로 ㉠=76입니다."
    )
  });

  // Mission 5: 분자는 4씩 커지고 분모는 3씩 작아진다.
  put("t1-10", {
    prompt: mission(5, "다음과 같이 일정한 규칙에 따라 분수가 나열되어 있을 때, 100번째 분수를 구하여라.") +
      sequence([frac(1, 1000), frac(5, 997), frac(9, 994), frac(13, 991), frac(17, 988), frac(21, 985), "…"]),
    answer: "397/703",
    solution: steps(
      "분자는 1부터 4씩 커지고 분모는 1000부터 3씩 작아집니다.",
      "100번째 분자는 1+4×99=397입니다.",
      "100번째 분모는 1000−3×99=703입니다.",
      `따라서 100번째 분수는 ${frac(397, 703)}입니다.`
    )
  });

  // Mission 6: 분자와 분모의 합이 같은 분수를 묶고 원문 테두리를 보존한다.
  put("t1-11", {
    prompt: mission(6, "다음은 일정한 규칙으로 분수를 나열한 것이다. 101번째 분수를 구하여라.") +
      `<div style="max-width:620px;margin:8px auto;padding:8px 10px;border:1px solid #333;border-radius:7px">${sequence([
        frac(1, 1), frac(2, 1), frac(1, 2), frac(3, 1), frac(2, 2), frac(1, 3),
        frac(4, 1), frac(3, 2), frac(2, 3), frac(1, 4), frac(5, 1), frac(4, 2), "…"
      ])}</div>`,
    answer: "5/10",
    solution: steps(
      "분자와 분모의 합이 2인 묶음은 1개, 합이 3인 묶음은 2개, 합이 4인 묶음은 3개, …입니다.",
      "13번째 묶음까지는 1+2+…+13=91개입니다. 101−91=10이므로 101번째는 14번째 묶음의 10번째 분수입니다.",
      "14번째 묶음은 14/1, 13/2, 12/3, 11/4, 10/5, 9/6, 8/7, 7/8, 6/9, 5/10, …이므로 101번째 분수는 5/10입니다."
    )
  });

  const target = root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {};
  // The earlier u6 file contains the same 11 keys. Keep this batch authoritative even if a cached loader reverses script order.
  for (const [key, value] of Object.entries(out)) {
    Object.defineProperty(target, key, {
      configurable: true,
      enumerable: true,
      get: () => value,
      set: () => {}
    });
  }
})(window);
