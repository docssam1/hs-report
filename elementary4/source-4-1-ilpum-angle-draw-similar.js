(() => {
  "use strict";
  // 일품 4-1 단원 2 「각 그리기(작도)」 5문항의 유사문항.
  // 원문과 같은 구조(주어진 선분의 끝점에서 각도기로 각 그리기)에서 선분의 위치·방향, 각의 크기만 바꾼다.
  // 선·각호는 한 그룹(fill none · stroke), 글자는 다른 그룹(stroke none · 굵기 400)으로 나눠 글자에 테두리가 생기지 않게 한다.
  // 각도는 좌표에서 다시 잴 수 있게 data-role 로 표시한다(source-4-1-ilpum-angle-draw-similar-audit.cjs 가 검사).

  const rad = degree => degree * Math.PI / 180;
  const at = ([x, y], degree, length) => [x + length * Math.cos(rad(degree)), y - length * Math.sin(rad(degree))];
  const num = value => String(Math.round(value * 10) / 10);
  const xy = point => `${num(point[0])} ${num(point[1])}`;
  const path = (a, b, role, width) => `<path data-role="${role}" d="M${xy(a)}L${xy(b)}"${width ? ` stroke-width="${width}"` : ""}/>`;
  // 꼭짓점 v 에서 기준 방향 base 로부터 side(+1 반시계, -1 시계)쪽으로 size 도 만큼 벌어진 각의 각호
  function arc(v, base, size, side, radius) {
    const start = side > 0 ? base : base - size;
    const end = start + size;
    return `<path data-role="arc" d="M${xy(at(v, start, radius))}A${radius} ${radius} 0 0 0 ${xy(at(v, end, radius))}" stroke-width="1"/>`;
  }
  const text = (point, value, options = {}) =>
    `<text x="${num(point[0])}" y="${num(point[1] + (options.dy ?? 4))}" text-anchor="${options.anchor || "middle"}" font-size="${options.size || 13}"${options.fill ? ` fill="${options.fill}"` : ""} stroke="none">${value}</text>`;
  const bisector = (base, size, side) => base + side * size / 2;
  const sizeLabel = (v, base, size, side, radius, value) =>
    text(at(v, bisector(base, size, side), size < 50 ? radius + 30 : radius + 18), `${value}°`, { size: 13 });
  const wrap = (width, height, lines, labels, aria, maxWidth) =>
    `<div data-four-up-balanced><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${aria}" style="display:block;width:min(100%,${maxWidth}px);height:auto;margin:8px auto;font-family:inherit"><g fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${lines}</g><g fill="#222" stroke="none" font-weight="400">${labels}</g></svg></div>`;

  // ---- 확인학습 2번: 두 선분의 끝점에서 주어진 각도 그리기 ----
  // v 꼭짓점, dir 꼭짓점에서 선분이 뻗는 방향(도), len 선분 길이, size 그릴 각, side 각을 벌리는 쪽, ray 반직선 길이, tx 제목 글자 x
  function drawTwo(items, answer) {
    let lines = "", labels = "";
    items.forEach((item, index) => {
      const end = at(item.v, item.dir, item.len);
      lines += path(item.v, end, "seg");
      labels += text([item.tx, 20], `(${index + 1}) ${item.size}°`, { anchor: "start", size: 15, dy: 0 });
      if (answer) {
        const rayDir = item.dir + item.side * item.size;
        lines += path(item.v, at(item.v, rayDir, item.ray), "ray", 2.2) + arc(item.v, item.dir, item.size, item.side, 28);
        labels += sizeLabel(item.v, item.dir, item.size, item.side, 28, item.size);
      }
    });
    return wrap(440, 190, lines, labels, `주어진 두 선분과 그 끝점에서 그릴 각도 ${items.map(item => item.size + "°").join(", ")}`, 330);
  }
  const twoCases = [
    [{ v: [40, 150], dir: 0, len: 150, size: 40, side: 1, ray: 110, tx: 30 },
      { v: [380, 150], dir: 180, len: 150, size: 125, side: -1, ray: 80, tx: 250 }],
    [{ v: [190, 160], dir: 180, len: 150, size: 72, side: -1, ray: 110, tx: 30 },
      { v: [330, 150], dir: 0, len: 100, size: 150, side: 1, ray: 80, tx: 250 }],
    [{ v: [60, 60], dir: -25, len: 140, size: 28, side: 1, ray: 120, tx: 30 },
      { v: [310, 170], dir: 45, len: 130, size: 105, side: 1, ray: 80, tx: 250 }]
  ];
  const practice2 = twoCases.map(items => ({
    prompt: `주어진 각도를 선분의 끝점에서 그려 보세요.${drawTwo(items, false)}`,
    answer: "그림 예시 참고",
    solution: `선분의 끝점을 꼭짓점으로 하여 주어진 크기의 각을 각도기로 그리는 문제입니다. 각도기의 중심을 선분의 끝점에 맞추고, 각도기의 밑금을 선분에 맞춥니다. (1)은 밑금에서 시작하여 ${items[0].size}°가 되는 눈금 위에 점을 찍고, (2)는 ${items[1].size}°가 되는 눈금 위에 점을 찍습니다. 끝점과 찍은 점을 곧게 이어 반직선을 그으면 각이 완성됩니다. 어느 쪽 끝점에서, 선분의 어느 쪽으로 그려도 각의 크기가 같으면 정답이며 그림은 한 가지 예시입니다.`,
    answerVisual: drawTwo(items, true)
  }));

  // ---- 확인학습 4번 · Mission 2: 보기의 각과 같은 크기의 각 그리기 ----
  // 보기: 꼭짓점 src, 기준 방향 tilt 를 가운데로 size 만큼 벌어진 각. 오른쪽: 선분 ㄴㄱ (n=ㄴ, dir=ㄴ에서 ㄱ 쪽 방향, len)
  function copyAngle(spec, answer) {
    const { box, arrow, src, tilt, size, srcLen, n, dir, len, side, ray, ids } = spec;
    const g = at(n, dir, len);
    const srcA = tilt + size / 2, srcB = tilt - size / 2;
    let lines = "", labels = "";
    if (box) {
      lines += `<rect x="${box.left[0]}" y="${box.left[1]}" width="${box.left[2]}" height="${box.left[3]}" rx="10" stroke-width="1.2"/>`
        + `<rect x="${box.right[0]}" y="${box.right[1]}" width="${box.right[2]}" height="${box.right[3]}" rx="10" stroke-width="1.2"/>`;
      /* 보기 꼬리표: 흰 바탕에 테두리만(짙은 채움 금지), 상자 안 왼쪽 위 */
      lines += `<rect x="${box.left[0] + 7}" y="${box.left[1] + 6}" width="36" height="17" rx="4" stroke-width="1"/>`;
      labels += text([box.left[0] + 25, box.left[1] + 14.5], "보기", { size: 11 });
    }
    lines += path(src, at(src, srcA, srcLen), "src-a") + path(src, at(src, srcB, srcLen), "src-b")
      + arc(src, srcB, size, 1, 14);
    lines += arrow;
    lines += path(n, g, "seg");
    labels += text(at(g, dir, 13), "ㄱ", { size: ids.size }) + text(at(n, dir + 180, 14), "ㄴ", { size: ids.size });
    if (answer) {
      const rayDir = dir + side * size, tip = at(n, rayDir, ray);
      lines += path(n, tip, "ray", 2.2) + arc(n, dir, size, side, 22);
      labels += sizeLabel(n, dir, size, side, 22, size) + text(at(tip, rayDir, 13), "ㄷ", { size: ids.size });
    }
    return wrap(spec.width, spec.height, lines, labels, spec.aria, spec.maxWidth);
  }
  const boxedArrow = `<path d="M178 78H208M199 70L209 78L199 86" stroke-width="1.5"/>`;
  const practice4Base = {
    width: 400, height: 150, maxWidth: 330, aria: "보기의 각과 선분 ㄴㄱ이 있는 그림", ids: { size: 13 },
    box: { left: [6, 16, 160, 124], right: [232, 16, 162, 124] }, arrow: boxedArrow, src: [46, 78], srcLen: 52
  };
  const practice4Cases = [
    { tilt: 15, size: 65, n: [270, 100], dir: 50, len: 72, side: -1, ray: 70 },
    { tilt: -20, size: 115, n: [330, 125], dir: 170, len: 80, side: -1, ray: 65 },
    { tilt: 0, size: 50, n: [300, 116], dir: 90, len: 72, side: 1, ray: 70 }
  ].map(item => ({ ...practice4Base, ...item }));
  const practice4 = practice4Cases.map(spec => ({
    prompt: `[보기]와 각의 크기가 같은 각 ㄱㄴㄷ을 그려 보세요.${copyAngle(spec, false)}`,
    answer: "그림 예시 참고",
    solution: `보기의 각과 크기가 같은 각 ㄱㄴㄷ을 그리는 문제입니다. 먼저 각도기로 보기의 각의 크기를 재면 ${spec.size}°입니다. 각 ㄱㄴㄷ의 한 변은 이미 그려진 선분 ㄴㄱ입니다. 각도기의 중심을 점 ㄴ에 맞추고, 각도기의 밑금을 선분 ㄴㄱ에 맞춥니다. ${spec.size}°가 되는 눈금 위에 점 ㄷ을 찍고 점 ㄴ과 점 ㄷ을 곧게 이어 선분 ㄴㄷ을 그으면 완성됩니다. 선분 ㄴㄱ의 어느 쪽에 그려도 크기가 ${spec.size}°이면 정답이며 그림은 예시입니다.`,
    answerVisual: copyAngle(spec, true)
  }));

  // ---- Mission 2: 왼쪽 각과 같은 크기의 각 ㄱㄴㄷ 그리기 (보기 상자 없이 화살표) ----
  const missionBase = {
    width: 330, height: 175, maxWidth: 310, aria: "왼쪽의 각을 오른쪽 선분 끝점에서 같은 크기로 작도하는 그림", ids: { size: 12 },
    box: null, arrow: `<path d="M140 100H168M160 93L169 100L160 107" stroke-width="1.4"/>`, src: [48, 104], srcLen: 75
  };
  const missionCases = [
    { tilt: 20, size: 70, n: [280, 140], dir: 160, len: 92, side: -1, ray: 80 },
    { tilt: 0, size: 125, n: [215, 115], dir: 95, len: 70, side: -1, ray: 65 },
    { tilt: -10, size: 85, n: [200, 140], dir: 15, len: 95, side: 1, ray: 85 }
  ].map(item => ({ ...missionBase, ...item }));
  const mission2 = missionCases.map(spec => ({
    prompt: `왼쪽 각의 크기를 재어 오른쪽에 똑같은 크기의 각 ㄱㄴㄷ을 그려 보세요.${copyAngle(spec, false)}`,
    answer: `${spec.size}° (작도 그림 예시)`,
    solution: `왼쪽 각의 두 변 사이 크기는 ${spec.size}°입니다. 오른쪽에 주어진 선분 ㄴㄱ을 각 ㄱㄴㄷ의 한 변으로 두고, 각도기의 중심을 ㄴ에 맞춘 뒤 ${spec.size}° 눈금에 점 ㄷ을 표시해 다른 변을 그립니다. 선분 ㄴㄱ의 어느 쪽에 그려도 크기가 ${spec.size}°이면 정답입니다.`,
    answerVisual: copyAngle(spec, true)
  }));

  // ---- 예제 1-1: (1) 각 재기 (2) 선분의 끝점에서 각 그리기 ----
  function measureAndDraw(spec, answer) {
    const { src, srcSize, srcLen, v, dir, len, size, side, ray } = spec;
    const half = srcSize / 2;
    let lines = path(src, at(src, half, srcLen), "src-a") + path(src, at(src, -half, srcLen), "src-b") + path(v, at(v, dir, len), "seg");
    let labels = text([20, 20], answer ? `(1) 약 ${srcSize}°` : "(1)", { anchor: "start", size: 12, dy: 0 })
      + text([220, 20], answer ? `(2) ${size}° 작도 예` : `(2) ${size}°`, { anchor: "start", size: 12, dy: 0 });
    if (answer) {
      lines += arc(src, -half, srcSize, 1, 27) + path(v, at(v, dir + side * size, ray), "ray", 2.2) + arc(v, dir, size, side, 30);
      labels += sizeLabel(src, -half, srcSize, 1, 27, srcSize) + sizeLabel(v, dir, size, side, 30, size);
    }
    return wrap(390, 205, lines, labels, `꼭짓점에서 벌어진 두 반직선의 각을 재는 그림과 ${size}도 각을 그릴 선분`, 370);
  }
  const exampleCases = [
    { src: [40, 105], srcSize: 70, srcLen: 100, v: [300, 170], dir: 180, len: 130, size: 120, side: -1, ray: 95 },
    { src: [40, 105], srcSize: 40, srcLen: 110, v: [270, 170], dir: 0, len: 110, size: 150, side: 1, ray: 100 },
    { src: [40, 105], srcSize: 100, srcLen: 90, v: [240, 170], dir: 15, len: 120, size: 120, side: 1, ray: 90 }
  ];
  const example11 = exampleCases.map(spec => ({
    prompt: `각도기를 사용해 각에서 작은 쪽의 크기를 구하고, 주어진 각을 선분의 끝점에서 그려 보세요.${measureAndDraw(spec, false)}`,
    answer: `(1) 약 ${spec.srcSize}° (2) 정답 그림 참고`,
    solution: `(1) 각도기의 중심을 꼭짓점에 맞추고 한 변을 0° 눈금에 맞추어 다른 변이 가리키는 눈금을 읽으면 약 ${spec.srcSize}°입니다. 그림은 재는 방식에 따라 1~2° 정도 차이가 날 수 있습니다. (2) 선분의 한 끝점을 꼭짓점으로 잡고 선분에서 ${spec.size}°가 되는 방향으로 다른 변을 그립니다. 예시 그림은 선분의 한 쪽에 ${spec.size}°를 만든 것이며, 반대쪽에 그려도 크기가 같으면 정답입니다.`,
    answerVisual: measureAndDraw(spec, true)
  }));

  // ---- 확인학습 8번: 점판 위에 예각과 둔각 그리기 — 주어진 선분 위치를 바꾼다(점판의 격자점에서 45°·135°) ----
  const grid = (column, row) => [18 + column * 28, 18 + row * 28];
  function dotBoardSvg(cases, answer) {
    let dots = "";
    for (let row = 0; row < 5; row += 1) for (let column = 0; column < 13; column += 1) {
      const [x, y] = grid(column, row);
      dots += `<circle cx="${x}" cy="${y}" r="2.5"/>`;
    }
    let lines = `<rect x="5" y="5" width="370" height="145" fill="#fff"/>`, labels = dots;
    cases.forEach(item => {
      const vertex = grid(...item.vertex), far = grid(...item.far), tip = grid(...item.tip);
      lines += path(vertex, far, "seg", 2);
      if (answer) lines += path(vertex, tip, "ray", 2);
    });
    let extra = "", note = "";
    if (answer) {
      cases.forEach(item => {
        const vertex = grid(...item.vertex), far = grid(...item.far), tip = grid(...item.tip);
        const a = Math.atan2(vertex[1] - far[1], far[0] - vertex[0]) * 180 / Math.PI;
        const b = Math.atan2(vertex[1] - tip[1], tip[0] - vertex[0]) * 180 / Math.PI;
        const diff = ((b - a) % 360 + 360) % 360;
        const side = diff > 180 ? -1 : 1;
        const size = side > 0 ? diff : 360 - diff;
        extra += arc(vertex, a, size, side, 20);
        note += text(at(vertex, a + side * size / 2, 36), item.kind, { size: 11 });
      });
    }
    return wrap(380, 160, lines + extra, labels + note, answer ? "주어진 선분을 한 변으로 하는 예각과 둔각을 그린 점판 예시" : "각을 그릴 선분이 주어진 점판", 420);
  }
  // vertex 꼭짓점 · far 선분 반대쪽 끝 · tip 그리는 반직선의 끝(모두 [열, 행] 격자 번호)
  const dotCases = [
    [{ vertex: [1, 3], far: [4, 3], tip: [3, 1], kind: "예각" }, { vertex: [8, 3], far: [11, 3], tip: [6, 1], kind: "둔각" }],
    [{ vertex: [2, 4], far: [2, 1], tip: [4, 2], kind: "예각" }, { vertex: [9, 2], far: [9, 4], tip: [11, 0], kind: "둔각" }],
    [{ vertex: [1, 4], far: [4, 1], tip: [4, 4], kind: "예각" }, { vertex: [9, 4], far: [6, 1], tip: [12, 4], kind: "둔각" }]
  ];
  const practice8 = dotCases.map(cases => ({
    prompt: `다음 점판 위에 왼쪽 선분은 예각, 오른쪽 선분은 둔각이 되도록 각을 그려 보세요. 선분의 한쪽 끝점이 각의 꼭짓점입니다.${dotBoardSvg(cases.map(item => ({ ...item, tip: item.far })), false)}`,
    answer: "그림 예시 참고",
    solution: "점판에서 한 점을 꼭짓점으로 정하고, 그어진 선분을 한 변으로 한 채 다른 변을 격자점을 따라 그립니다. 선분과 대각선 방향의 반직선이 만드는 각은 45°인 예각이거나 135°인 둔각입니다. 예시는 왼쪽에 예각, 오른쪽에 둔각을 그린 것이며 직각보다 작거나 크기만 하면 다른 위치에 그려도 정답입니다.",
    answerVisual: dotBoardSvg(cases, true)
  }));

  const variants = {
    "106:확인학습 2번": practice2,
    "106:확인학습 4번": practice4,
    "19:Mission 2": mission2,
    "18:예제 1-1": example11,
    "106:확인학습 8번": practice8
  };
  window.HSE_ILPUM_41_ANGLE_DRAW = Object.freeze({ variants, cases: { twoCases, practice4Cases, missionCases, exampleCases, dotCases }, at });
  (window.HSE_ILPUM_41_ADDITIONAL || []).forEach(item => {
    const pool = variants[`${item.page}:${item.label}`];
    if (pool && !item.similarVariants) item.similarVariants = pool;
  });
})();
