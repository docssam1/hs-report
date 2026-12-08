(() => {
  "use strict";
  // 일품 4-1 단원 4 「뒤집기 그리기」 5문항의 유사문항.
  // 원문과 같은 구조에서 도형 모양·뒤집는 방향·횟수(또는 도장 글자·칸 위치)만 바꾼다. 정답 그림은 좌표 연산으로 만든다.
  // 선 그룹(stroke)과 글자 그룹(stroke none · 굵기 400)을 나눠 글자에 테두리가 생기지 않게 한다.
  // 검사: source-4-1-ilpum-flip-draw-similar-audit.cjs (정답 그림 좌표를 문제 글의 방향·횟수에서 따로 계산해 비교)

  const AXIS = { "오른쪽": "H", "왼쪽": "H", "위쪽": "V", "아래쪽": "V" };
  const SIZE = 5;
  const flipPoint = (axis, [x, y]) => axis === "H" ? [SIZE - x, y] : [x, SIZE - y];
  const flipCell = (axis, [row, column]) => axis === "H" ? [row, SIZE - 1 - column] : [SIZE - 1 - row, column];
  const result = (axis, count, items, flip) => count % 2 === 1 ? items.map(item => flip(axis, item)) : items;
  const wrap = (viewBox, aria, maxWidth, body, className = "") =>
    `<div${className ? ` class="${className}"` : ""} data-four-up-balanced><svg data-ilpum-flip-figure viewBox="${viewBox}" role="img" aria-label="${aria}" style="display:block;width:min(100%,${maxWidth}px);height:auto;margin:8px auto 0;font-family:inherit">${body}</svg></div>`;

  // ---- 모눈 두 개 (Mission 1·2·5) : 한 칸 16, 5×5 ----
  const CELL = 16;
  function twoBoards(name, boards) {
    const width = boards.length * (SIZE * CELL + 32), height = SIZE * CELL + 25;
    let fills = "", lines = "", edges = "", labels = "", offset = 8;
    boards.forEach(({ shaded = [], outline, label, role }) => {
      const move = `translate(${offset} 4)`;
      offset += SIZE * CELL + 32;
      fills += `<g transform="${move}">${shaded.map(([row, column]) => `<rect data-role="cell" data-board="${role}" x="${column * CELL}" y="${row * CELL}" width="${CELL}" height="${CELL}"/>`).join("")}</g>`;
      lines += `<g transform="${move}"><path d="${Array.from({ length: SIZE + 1 }, (_, i) => `M0 ${i * CELL}H${SIZE * CELL}M${i * CELL} 0V${SIZE * CELL}`).join("")}"/></g>`;
      if (outline) edges += `<g transform="${move}"><polygon data-role="outline" data-board="${role}" points="${outline.map(([x, y]) => `${x * CELL},${y * CELL}`).join(" ")}"/></g>`;
      labels += `<g transform="${move}"><text x="${SIZE * CELL / 2}" y="${SIZE * CELL + 14}" text-anchor="middle" font-size="9" stroke="none">${label}</text></g>`;
    });
    return wrap(`0 0 ${width} ${height}`, name, 255,
      `<g fill="#b5b5b5" stroke="none">${fills}</g><g fill="none" stroke="#666" stroke-width=".65">${lines}</g>`
      + `<g fill="none" stroke="#222" stroke-width="1.35" stroke-linejoin="round">${edges}</g><g fill="#222" stroke="none" font-weight="400">${labels}</g>`);
  }
  // given(주어진 모양)과 answer(정답 모양): 오른쪽 칸이 답이면 answerOnRight, 왼쪽 칸이 답이면 false
  function boardsFigure(name, shape, answerShape, answerOnRight, labels) {
    const given = { ...shape, label: labels.given, role: "given" };
    const answer = { ...(answerShape || {}), label: labels.answer, role: "answer" };
    return twoBoards(name, answerOnRight ? [given, answer] : [answer, given]);
  }

  const numberWord = { 5: "다섯", 6: "여섯", 7: "일곱", 8: "여덟", 9: "아홉", 11: "열한" };
  const axisLine = axis => axis === "H" ? "가운데 세로선" : "가운데 가로선";
  const sameAxisName = axis => axis === "H" ? "좌우" : "위아래";

  // Mission 1: 왼쪽 도형을 {방향}으로 {횟수}번 뒤집은 모양을 오른쪽 모눈에
  const mission1Cases = [
    { dir: "오른쪽", n: 7, outline: [[0, 1], [3, 0], [4, 4], [1, 5]] },
    { dir: "왼쪽", n: 9, outline: [[1, 0], [5, 2], [2, 3], [0, 5]] },
    { dir: "위쪽", n: 8, outline: [[0, 0], [4, 1], [3, 3], [5, 5], [1, 4]] }
  ];
  const mission1 = mission1Cases.map(({ dir, n, outline }) => {
    const axis = AXIS[dir], odd = n % 2 === 1, answerOutline = result(axis, n, outline, flipPoint);
    return {
      prompt: `왼쪽 도형을 ${dir}으로 ${numberWord[n]} 번 뒤집은 모양을 오른쪽 모눈에 그리세요.${boardsFigure(`${dir} 뒤집기`, { outline }, null, true, { given: "처음 모양", answer: "움직인 모양" })}`,
      answer: "정답 그림 참고",
      solution: `${dir}으로 뒤집기는 ${sameAxisName(axis)}를 바꾸므로 두 번 뒤집으면 처음 모양으로 돌아옵니다. ${numberWord[n]} 번은 ${odd ? `홀수이므로 한 번 뒤집은 경우와 같습니다. ${axisLine(axis)}을 기준으로 꼭짓점마다 같은 거리의 반대쪽 점으로 옮겨 이으면 됩니다.` : "짝수이므로 처음 모양과 같습니다. 왼쪽 도형과 같은 모양을 그립니다."}`,
      answerVisual: boardsFigure(`${dir} 뒤집기 정답`, { outline }, { outline: answerOutline }, true, { given: "처음 모양", answer: "움직인 모양" })
    };
  });

  // Mission 2: 어떤 도형을 {방향}으로 {횟수}번 뒤집었더니 주어진 모양 → 처음 모양을 빈 모눈(왼쪽)에
  const mission2Cases = [
    { dir: "위쪽", n: 6, shaded: [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0], [2, 1], [3, 0], [4, 0]] },
    { dir: "왼쪽", n: 5, shaded: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [0, 1], [0, 2], [2, 1], [2, 2], [2, 3]] },
    { dir: "아래쪽", n: 7, shaded: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1], [2, 2], [3, 0], [4, 0]] }
  ];
  const mission2 = mission2Cases.map(({ dir, n, shaded }) => {
    const axis = AXIS[dir], odd = n % 2 === 1, first = result(axis, n, shaded, flipCell);
    const labels = { given: "움직인 모양", answer: "처음 모양" };
    return {
      prompt: `어떤 도형을 ${dir}으로 ${numberWord[n]} 번 뒤집었더니 주어진 모양과 같아졌습니다. 처음 모양을 빈 모눈에 그리세요.${boardsFigure(`${dir}으로 ${numberWord[n]} 번 뒤집기`, { shaded }, null, false, labels)}`,
      answer: "정답 그림 참고",
      solution: `${dir}으로 두 번 뒤집으면 처음 모양으로 돌아옵니다. ${numberWord[n]} 번은 ${odd ? `홀수이므로 한 번 뒤집은 것과 같습니다. 처음 모양은 주어진 도형을 ${axisLine(axis)}을 기준으로 한 번 뒤집은 모양입니다.` : "짝수이므로 두 번씩 묶어 모두 처음 모양으로 돌아옵니다. 따라서 처음 모양은 주어진 도형과 같습니다."}`,
      answerVisual: boardsFigure(`${dir}으로 ${numberWord[n]} 번 뒤집기 정답`, { shaded }, { shaded: first }, false, labels)
    };
  });

  // Mission 5: 도형을 {방향1}으로 a번 뒤집은 뒤 {방향2}로 b번 뒤집은 모양
  const mission5Cases = [
    { first: "위", a: 14, second: "아래", b: 7, outline: [[0, 1], [5, 0], [2, 5]] },
    { first: "왼", a: 12, second: "오른", b: 11, outline: [[0, 0], [4, 2], [1, 5]] },
    { first: "아래", a: 18, second: "위", b: 10, outline: [[2, 0], [5, 4], [0, 3]] }
  ];
  const mission5 = mission5Cases.map(({ first, a, second, b, outline }) => {
    const axis = first === "위" || first === "아래" ? "V" : "H", total = a + b, odd = total % 2 === 1;
    const move = name => axis === "V" ? `${name}로` : `${name}쪽으로`;
    const answerOutline = result(axis, total, outline, flipPoint);
    const labels = { given: "처음 모양", answer: "움직인 모양" };
    return {
      prompt: `도형을 ${move(first)} ${a}번 뒤집은 뒤 ${move(second)} ${b}번 뒤집은 모양을 그리세요.${boardsFigure(`${sameAxisName(axis)} 뒤집기`, { outline }, null, true, labels)}`,
      answer: "정답 그림 참고",
      solution: `${axis === "V" ? "위쪽과 아래쪽" : "왼쪽과 오른쪽"}으로 뒤집기는 모두 ${sameAxisName(axis)}를 바꿉니다. 두 번씩 원래 모양으로 돌아오고 ${a}+${b}=${total}는 ${odd ? `홀수이므로 한 번 뒤집은 모양, 곧 ${axisLine(axis)}을 기준으로 뒤집은 모양과 같습니다.` : "짝수이므로 처음 삼각형과 같습니다."}`,
      answerVisual: boardsFigure(`${sameAxisName(axis)} 뒤집기 정답`, { outline }, { outline: answerOutline }, true, labels)
    };
  });

  // ---- 확인학습 36번: 잘못 뒤집은 도형을 보고 바르게 뒤집은 도형 그리기 (눈금 18, 5×5) ----
  function wrongFlipFigure(given, answer, ids = {}) {
    const step = 18;
    const grid = (x, points, role, label) => {
      const lines = Array.from({ length: 6 }, (_, i) => `M0 ${i * step}H${SIZE * step}M${i * step} 0V${SIZE * step}`).join("");
      return {
        lines: `<g transform="translate(${x} 8)"><path d="${lines}"/></g>`,
        edge: points ? `<g transform="translate(${x} 8)"><polygon data-role="outline" data-board="${role}" points="${points.map(([px, py]) => `${px * step},${py * step}`).join(" ")}"/></g>` : "",
        label: `<g transform="translate(${x} 8)"><text x="45" y="106" text-anchor="middle" font-size="10" stroke="none">${label}</text></g>`
      };
    };
    const left = grid(5, given, "given", "잘못 움직인 도형"), right = grid(128, answer, "answer", "바르게 움직인 도형");
    return wrap("0 0 223 122", answer ? "두 번 반사하여 옮긴 도형" : "잘못 움직인 도형과 답을 그릴 빈 격자", 260,
      `<g fill="none" stroke="#777" stroke-width=".7" stroke-dasharray="2 2">${left.lines}${right.lines}</g>`
      + `<g fill="none" stroke="#222" stroke-width="1.5" stroke-linejoin="round">${left.edge}${right.edge}</g>`
      + `<g fill="#222" stroke="none" font-weight="400">${left.label}${right.label}</g>`, "graph-figure");
  }
  const wrongFlipCases = [
    { right: "오른쪽", wrong: "위쪽", given: [[1, 1], [4, 1], [4, 3], [2, 3], [2, 5], [1, 5]] },
    { right: "위쪽", wrong: "왼쪽", given: [[0, 2], [2, 0], [5, 1], [4, 4], [1, 5]] },
    { right: "아래쪽", wrong: "오른쪽", given: [[3, 0], [5, 2], [4, 5], [1, 4], [0, 1], [2, 2]] }
  ];
  const practice36 = wrongFlipCases.map(({ right, wrong, given }) => {
    const answer = given.map(([x, y]) => [SIZE - x, SIZE - y]);
    return {
      prompt: `어떤 도형을 ${right}으로 뒤집어야 하는데 잘못하여 ${wrong}으로 뒤집었습니다. 왼쪽 그림이 잘못 뒤집은 도형입니다. 오른쪽 격자에 바르게 뒤집은 도형을 그려 보세요.${wrongFlipFigure(given, null)}`,
      answer: "정답 그림 참고",
      solution: `잘못 움직인 도형을 다시 ${wrong}으로 뒤집으면 처음 도형이 됩니다. 처음 도형을 ${right}으로 뒤집으세요. 두 뒤집기를 차례로 하면 잘못 움직인 도형을 격자의 가운데 점을 중심으로 180° 돌린 모양과 같습니다.`,
      answerVisual: wrongFlipFigure(given, answer)
    };
  });

  // ---- 예제 1-4: 찍힌 글씨를 보고 도장에 새긴 글자 그리기 (선으로만 그린 낱말, 칸 위치도 바꾼다) ----
  const words = {
    "나무": '<path d="M10 14V40H30M38 10V46M38 28H44M52 12H72V28H52ZM48 36H76M62 36V48"/>',
    "마루": '<path d="M10 14H28V32H10ZM38 10V46M38 28H44M50 12H72V21H50V30H72M48 38H76M62 38V48"/>',
    "아이": '<circle cx="21" cy="26" r="9"/><path d="M38 10V46M38 28H44M58 12V46"/>'
  };
  function stampFigure(word, printOnRight, answer) {
    const print = `<g data-role="print">${words[word]}</g>`;
    const printedX = printOnRight ? 117 : 6, stampBoxX = printOnRight ? 6 : 117;
    const mirrorShift = stampBoxX + 87;
    const stamp = answer ? `<g data-role="stamp" data-stamp-answer transform="translate(${mirrorShift} 6) scale(-1 1)">${print}</g>` : "";
    const body = `<g fill="none" stroke="#222" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="87" height="57" stroke-width="1"/><rect x="117" y="8" width="87" height="57" stroke-width="1"/>`
      + `<g transform="translate(${printedX} 6)">${print}</g>${stamp}</g>`
      + `<g fill="#222" stroke="none" font-weight="400" font-size="11" text-anchor="middle"><text x="${stampBoxX + 43.5}" y="81" stroke="none">도장에 새긴 모양</text><text x="${printedX + 43.5}" y="81" stroke="none">찍은 모양</text></g>`;
    return wrap("0 0 210 92", answer ? `${printOnRight ? "왼쪽" : "오른쪽"} 칸에 찍힌 ${word} 글자를 통째로 좌우 반사한 모양` : `${printOnRight ? "왼쪽에는 빈 도장 칸, 오른쪽에는" : "오른쪽에는 빈 도장 칸, 왼쪽에는"} 찍힌 ${word} 글자가 있다.`, 260, body);
  }
  const stampCases = [
    { subject: "지수가", word: "나무", printOnRight: true },
    { subject: "하준이가", word: "마루", printOnRight: false },
    { subject: "서연이가", word: "아이", printOnRight: true }
  ];
  const example14 = stampCases.map(({ subject, word, printOnRight }) => {
    const printedSide = printOnRight ? "오른쪽" : "왼쪽", stampSide = printOnRight ? "왼쪽" : "오른쪽";
    return {
      prompt: `${subject} 지우개 도장을 찍었더니 ${printedSide}과 같은 글자가 나왔습니다. 도장에 새긴 글자 모양을 ${stampSide}에 그리세요.${stampFigure(word, printOnRight, false)}`,
      answer: "정답 그림 참고",
      solution: `도장을 찍으면 새겨진 모양의 왼쪽과 오른쪽이 서로 바뀝니다. ${printedSide} 칸의 ‘${word}’ 전체를 세로 가운데 선을 기준으로 뒤집어 ${stampSide} 칸에 그립니다. 글자 순서와 각 글자의 획 방향이 함께 바뀝니다.`,
      answerVisual: stampFigure(word, printOnRight, true)
    };
  });

  const variants = {
    "57:Mission 1": mission1, "57:Mission 2": mission2, "57:Mission 5": mission5,
    "142:확인학습 36번": practice36, "54:예제 1-4": example14
  };
  window.HSE_ILPUM_41_FLIP_DRAW = Object.freeze({ variants, cases: { mission1Cases, mission2Cases, mission5Cases, wrongFlipCases, stampCases }, words });
  [window.HSE_ILPUM_41_ADDITIONAL, window.HSE_ILPUM_41_SOLVED, window.HSE_ILPUM_41_FIXED].forEach(list => (list || []).forEach(item => {
    const pool = variants[`${item.page}:${item.label}`];
    if (pool && !item.similarVariants) item.similarVariants = pool;
  }));
})();
