// Independently checked difficulty variants for angle, symmetry and solid geometry types.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const p = text => `<p>${text}</p>`;
  const steps = (...items) => `<ol>${items.map(text => `<li>${text}</li>`).join("")}</ol>`;
  const round = value => Number(value.toFixed(3));
  const point = ([x, y]) => `${round(x)},${round(y)}`;
  const line = (a, b, more = "") => `<path d="M${point(a)}L${point(b)}" ${more}/>`;
  const path = (points, more = "") => `<path d="M${points.map(point).join("L")}" ${more}/>`;
  const polygon = (points, more = "") => `<polygon points="${points.map(point).join(" ")}" ${more}/>`;
  const label = ([x, y], value, size = 11) => `<text x="${round(x)}" y="${round(y)}" fill="#222" stroke="none" font-size="${size}" text-anchor="middle" dominant-baseline="central">${value}</text>`;
  const circle = ([x, y], radius, more = "") => `<circle cx="${round(x)}" cy="${round(y)}" r="${radius}" ${more}/>`;
  const rect = (x, y, w, h, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${more}/>`;
  const svg = (w, h, title, body, width = w) => `<svg data-r07-diagram="true" viewBox="0 0 ${w} ${h}" style="display:block;width:100%;max-width:${width}px;height:auto;margin:5px auto" role="img" aria-label="${title}"><g fill="none" stroke="#222" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const arrow = (a, b) => {
    const [dx, dy] = b.map((n, i) => n - a[i]);
    const length = Math.hypot(dx, dy);
    const [u, v] = [dx / length, dy / length];
    return line(a, b) + path([[b[0] - 5 * u + 3 * v, b[1] - 5 * v - 3 * u], b, [b[0] - 5 * u - 3 * v, b[1] - 5 * v + 3 * u]]);
  };
  const item = (text, figure, answer, solution, answerVisual = "") => ({
    prompt: `<div data-four-up-balanced>${p(text)}${figure}</div>`, answer, solution, ...(answerVisual ? { answerVisual } : {})
  });
  const add = (id, factory, easy, hard) => {
    pools[id] = { easy: easy.map(factory), hard: hard.map(factory) };
  };

  function ray([x, y], angle, length) {
    const radians = angle * Math.PI / 180;
    return [x + length * Math.cos(radians), y - length * Math.sin(radians)];
  }

  function angleArc(center, a, b, radius, text, labelDistance) {
    const start = ray(center, a, radius);
    const end = ray(center, b, radius);
    return `<path d="M${point(start)}A${radius},${radius} 0 0 0 ${point(end)}" stroke-width=".7"/>`
      + label(ray(center, (a + b) / 2, labelDistance), text);
  }

  function setSquares({ leg, atIntersection }) {
    const B = [127, 143];
    const A = ray(B, 90, 100);
    const D = ray(B, 0, 100 * Math.sqrt(3));
    const R = ray(B, leg, 125);
    const L = ray(B, leg + 90, 125);
    const radians = leg * Math.PI / 180;
    const intersection = ray(B, leg, 100 / (Math.sin(radians) + Math.cos(radians) / Math.sqrt(3)));
    const given = atIntersection ? 150 - leg : 90 + leg;
    const answer = 90 - leg;
    const diagram = polygon([B, A, D], 'fill="#f1f1f1"')
      + polygon([B, R, L], 'fill="#bdbdbd" fill-opacity=".24"')
      + line(A, D) + path([ray(B, 0, 7), [B[0] + 7, B[1] - 7], ray(B, 90, 7)], 'stroke-width=".7"')
      + (atIntersection
        ? angleArc(intersection, leg + 180, 330, 15, `${given}°`, 28)
        : angleArc(B, 0, leg + 90, 48, `${given}°`, 62))
      + angleArc(B, leg, 90, 29, "㉠", 44);
    const solution = atIntersection
      ? steps("오른쪽 꼭짓점의 30°와 두 삼각자가 만나는 곳의 주어진 각을 써서, 직각을 두 부분으로 나눈 각 중 바닥 쪽 각을 구합니다.",
        `바닥 쪽 각은 180°−30°−${given}°=${leg}°입니다.`, `㉠은 90°−${leg}°=${answer}°입니다.`)
      : steps("왼쪽 위와 오른쪽 위로 향하는 두 변은 45° 삼각자의 직각을 이룹니다.",
        `주어진 ${given}°에서 그 직각을 빼면, 바닥과 오른쪽 위로 향하는 변 사이의 각은 ${given}°−90°=${leg}°입니다.`,
        `㉠은 90°−${leg}°=${answer}°입니다.`);
    const description = atIntersection
      ? `겹친 삼각자. 오른쪽 빗변의 교점에 ${given}°, 아래 공통 꼭짓점에 ㉠이 표시되어 있습니다.`
      : `겹친 삼각자. 아래 공통 꼭짓점에 ${given}°와 ㉠이 표시되어 있습니다.`;
    return item("두 삼각자를 그림과 같이 겹쳤습니다. 두 삼각자의 각은 각각 30°, 60°, 90°와 45°, 45°, 90°입니다. 각 ㉠의 크기를 구하세요.",
      svg(318, 159, description, diagram, 258), `${answer}°`, solution);
  }

  add("4-1-u2-t5-2", setSquares,
    [49, 63, 68].map(leg => ({ leg })),
    [39, 48, 56].map(leg => ({ leg, atIntersection: true })));

  function obtuseCount(count) {
    const A = [52, 114], B = [255, 114], C = [230, 24], D = [27, 24];
    const t = (C[0] - D[0]) * (B[0] - C[0]) / ((B[0] - C[0]) ** 2 + (B[1] - C[1]) ** 2);
    const P = [D[0] + t * (A[0] - D[0]), D[1] + t * (A[1] - D[1])];
    const toRight = ray(C, -Math.atan2(B[1] - C[1], B[0] - C[0]) * 180 / Math.PI, 9);
    const toLeft = P.map((coordinate, index) => C[index] + (coordinate - C[index]) * 9 / Math.hypot(P[0] - C[0], P[1] - C[1]));
    const rightMarker = path([toRight, toRight.map((coordinate, index) => coordinate + toLeft[index] - C[index]), toLeft], 'stroke-width=".7"');
    const feet = Array.from({ length: count }, (_, i) => [A[0] + (i + 1) * 156 / (count + 1), A[1]]);
    const diagram = polygon([A, B, C, D]) + line(C, P) + line(C, A)
      + feet.map(foot => line(C, foot)).join("") + rightMarker + label([A[0], 128], "ㄱ");
    const solution = steps(
      "ㄱ과 오른쪽 위 꼭짓점의 평행사변형 안쪽 각은 둔각입니다. 예각이 가장 많으려면 그 두 곳에서는 이 두 각과 표시된 직각을 빼고 나머지 각을 모두 예각으로 만들 수 있어야 합니다.",
      "왼쪽 변과 오른쪽 변은 평행하므로, 두 변을 가로지르는 선분은 왼쪽 변과도 직각을 이룹니다. 왼쪽 변 중간에 둔각은 생기지 않습니다.",
      count ? `아랫변 중간의 ${count}곳에서는 한 선분이 평각을 나눕니다. 한쪽을 예각으로 만들면 다른 쪽이 둔각이므로, 그곳마다 둔각 한 개씩이 생깁니다.` : "아랫변 중간에는 각을 더 만드는 선분이 없습니다.",
      `따라서 둔각은 2+${count}=${count + 2}(개)입니다.`);
    return item("평행사변형 안에 그림과 같이 선분을 그었습니다. 각 ㄱ은 둔각입니다. 예각의 개수가 가장 많을 때, 둔각은 몇 개인가요?",
      svg(274, 144, "오른쪽 위 꼭짓점에서 왼쪽 변과 아랫변으로 선분이 뻗은 평행사변형", diagram),
      `${count + 2}개`, solution);
  }

  add("4-1s-u2-t3", obtuseCount, [0, 1, 3], [4, 5, 6]);

  // Draw the exact letter shapes so that the reflection does not depend on a font.
  const consonants = {
    ㄱ: "M5 5H23V23", ㄴ: "M5 5V23H23", ㄷ: "M23 5H5V23H23",
    ㄹ: "M5 5H23V14H5V23H23", ㅁ: "M5 5H23V23H5Z",
    ㅂ: "M5 5V23H23V5M5 13H23", ㅅ: "M4 23L14 6L24 23",
    ㅇ: "M14 5a9 9 0 1 0 0 18a9 9 0 1 0 0-18",
    ㅈ: "M5 6H23M4 23L14 6L24 23", ㅊ: "M10 4H18M5 9H23M4 23L14 9L24 23",
    ㅋ: "M5 5H23V23M5 13H23", ㅌ: "M23 5H5V23H23M5 14H20",
    ㅍ: "M5 6H23M5 22H23M9 6V22M19 6V22",
    ㅎ: "M10 4H18M5 9H23M14 13a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11"
  };
  const symmetric = new Set("ㅁㅂㅅㅇㅈㅊㅍㅎ");

  function letterReflection(value) {
    const marks = Array.from(value);
    const matching = marks.filter(mark => symmetric.has(mark));
    const diagram = answer => marks.map((mark, i) => {
      const x = 10 + 34 * (i % 7), y = 8 + 35 * Math.floor(i / 7);
      return `<g transform="translate(${x} ${y})">${answer && symmetric.has(mark)
        ? line([14, 0], [14, 29], 'stroke="#888" stroke-dasharray="2 2" stroke-width=".7"')
        : ""}<path d="${consonants[mark]}" stroke-width="1.6"/></g>`;
    }).join("");
    const height = marks.length > 7 ? 75 : 43;
    return item("그림의 자음자를 왼쪽으로 뒤집었을 때, 처음 모양과 같은 것은 모두 몇 개인가요?",
      svg(259, height, `그림에 주어진 자음자 ${marks.join(", ")}`, diagram(false)),
      `${matching.length}개`, steps("글자의 가운데를 지나는 세로선을 기준으로 왼쪽과 오른쪽이 꼭 겹치는 자음자를 찾습니다.",
        `${matching.join(", ")}이므로 모두 ${matching.length}개입니다.`),
      svg(259, height, `세로 대칭인 글자 ${matching.join(", ")}에 대칭축을 표시한 정답 그림`, diagram(true)));
  }

  add("4-1s-u4-t38", letterReflection,
    ["ㄱㄴㅂㄹㅇㅋ", "ㄷㅁㅅㅋㅌㅎ", "ㄱㅇㅈㄹㅍㅊ"],
    ["ㄱㅂㄴㄷㅁㅅㅈㄹㅋㅎ", "ㅈㄴㅂㅁㅌㅇㅊㄹㅅㅋ", "ㅍㄴㅂㄷㅁㄱㅅㅈㅋㅊㅎ"]);
  const circled = "①②③④⑤⑥⑦⑧";
  const digitSegments = {
    0: "abcdef", 1: "hi", 2: "abged", 3: "abgcd", 4: "fgbc",
    5: "afgcd", 6: "afgecd", 7: "abc", 8: "abcdefg", 9: "abfgcd"
  };
  const segmentEnds = {
    a: [[3, 2], [17, 2]], b: [[19, 4], [19, 14]], c: [[19, 18], [19, 28]],
    d: [[3, 30], [17, 30]], e: [[1, 18], [1, 28]], f: [[1, 4], [1, 14]],
    g: [[3, 16], [17, 16]], h: [[10, 2], [10, 14]], i: [[10, 18], [10, 30]]
  };
  const digits = value => Array.from(digitSegments[value], id => line(...segmentEnds[id])).join("");

  function pathReflection({ route, digit }) {
    let x = 0, y = 0, vertical = 1, horizontal = 1;
    const states = [[x, y, vertical, horizontal]];
    for (const direction of route) {
      if (direction === "R") { x++; vertical *= -1; }
      else { y++; horizontal *= -1; }
      states.push([x, y, vertical, horizontal]);
    }
    const originals = states.flatMap(([, , a, b], i) => i && a === 1 && b === 1 ? [circled[i - 1]] : []);
    const diagram = show => states.map(([column, row, a, b], i) => {
      const sx = 9 + 39 * column, sy = 9 + 38 * row;
      const connector = i ? (() => {
        const [lastX, lastY] = states[i - 1];
        return lastX < column
          ? arrow([sx - 13, sy + 13], [sx - 1, sy + 13])
          : arrow([sx + 13, sy - 12], [sx + 13, sy - 1]);
      })() : "";
      return rect(sx, sy, 27, 27, show && originals.includes(circled[i - 1]) ? 'fill="#ddd"' : 'fill="#fff"')
        + `<g transform="translate(${sx + 13.5} ${sy + 14}) scale(${a * .49} ${b * .49}) translate(-10 -16)" stroke-width="2.7">${digits(digit)}</g>`
        + (i ? label([sx + 28, sy + 31], circled[i - 1], 10) : label([sx + 13, sy - 4], "출발", 8))
        + connector;
    }).join("");
    const w = 50 + 39 * x, h = 49 + 38 * y;
    return item(`출발 칸에 수 ${digit}를 써 놓았습니다. 화살표를 따라 옆 칸으로 한 칸씩 선대칭 이동했습니다. 출발 칸의 수와 모양 및 방향이 같은 칸을 모두 찾으세요.`,
      svg(w, h, "화살표 순서대로 선대칭 이동한 수 카드", diagram(false), 247),
      originals.join(", "), steps("오른쪽으로 한 칸 갈 때는 좌우가, 아래로 한 칸 갈 때는 위아래가 한 번씩 뒤집힙니다.",
        "한 방향으로 두 번 뒤집으면 그 방향은 처음과 같아집니다. 좌우 뒤집기와 위아래 뒤집기가 모두 짝수 번인 칸을 찾습니다.",
        `그림에서 처음과 같은 칸은 ${originals.join(", ")}입니다.`),
      svg(w, h, "처음 수와 방향이 같은 칸을 음영으로 표시한 정답 그림", diagram(true), 247));
  }
  add("5-2s-u3-t51", pathReflection,
    [{ route: "RRDR", digit: 4 }, { route: "RDRD", digit: 7 }, { route: "RRRRD", digit: 4 }],
    [{ route: "RRDDRDRD", digit: 4 }, { route: "DDRRRRDD", digit: 7 }, { route: "RDRRDRRD", digit: 7 }]);

  function twiceFoldedPaper() {
    return rect(3, 4, 38, 38, 'fill="#eee"') + line([22, 4], [22, 42], 'stroke="#666" stroke-dasharray="2 2"')
      + arrow([46, 23], [60, 23]) + rect(65, 4, 20, 38, 'fill="#eee"')
      + line([65, 23], [85, 23], 'stroke="#666" stroke-dasharray="2 2"') + arrow([90, 23], [104, 23]);
  }

  function fraction(n, d) {
    return `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  }

  function paperCut({ size, width, height, cut }) {
    const x = 116, y = 7, scale = 42 / size;
    const region = cut
      ? [[0, size], [width, size], [width, size - cut], [0, size - height]]
      : [[0, size], [width, size], [0, size - height]];
    const grid = Array.from({ length: size - 1 }, (_, i) => {
      const s = (i + 1) * scale;
      return line([x + s, y], [x + s, y + 42], 'stroke="#999" stroke-width=".5"')
        + line([x, y + s], [x + 42, y + s], 'stroke="#999" stroke-width=".5"');
    }).join("");
    const diagram = twiceFoldedPaper() + rect(x, y, 42, 42, 'fill="#eee"') + grid
      + polygon(region.map(([a, b]) => [x + a * scale, y + b * scale]), 'fill="#999" fill-opacity=".55"')
      + line([x, y], [x + 42, y], 'stroke-dasharray="2 2"')
      + line([x, y], [x, y + 42], 'stroke-dasharray="2 2"');
    const denominator = 2 * size * size;
    const cutArea = width * (height + (cut || 0));
    let n = denominator - cutArea, d = denominator;
    for (let factor = Math.min(n, d); factor > 1; factor--) {
      if (n % factor === 0 && d % factor === 0) { n /= factor; d /= factor; break; }
    }
    const outline = rect(12, 8, 80, 80, 'fill="#bdbdbd" stroke="none"');
    const holes = [1, -1].flatMap(horizontal => [1, -1].map(vertical =>
      polygon(region.map(([a, b]) => [52 + horizontal * a * 40 / size, 48 + vertical * b * 40 / size]),
        'fill="#fff" stroke="none"'))).join("");
    return item("정사각형 종이를 반으로 접고 다시 반으로 접은 뒤, 색칠한 부분을 잘라 냈습니다. 종이를 펼쳤을 때 남은 모양을 그리고, 남은 넓이가 처음 넓이의 몇 분의 몇인지 구하세요. 마지막 그림의 점선 두 변은 접힌 선입니다.",
      svg(166, 54, "정사각형 종이를 두 번 반으로 접고 모눈에서 색칠한 부분을 잘라 내는 과정", diagram),
      `${n}/${d} (모양은 정답 그림)`, steps(
        "마지막 종이는 네 겹입니다. 점선으로 표시된 접힌 선을 기준으로 자른 부분을 두 번 대칭 이동하면, 펼친 모양을 그릴 수 있습니다.",
        cut ? `색칠한 부분은 높이 ${height}칸, ${cut}칸인 두 변이 평행하고 그 사이 거리가 ${width}칸인 사다리꼴입니다. 넓이는 (${height}+${cut})×${width}÷2=${cutArea / 2}(칸)입니다.`
          : `색칠한 삼각형의 넓이는 ${width}×${height}÷2=${cutArea / 2}(칸)입니다.`,
        `네 겹 모두 같은 비율로 잘립니다. 한 겹에서 전체 ${size * size}칸 중 ${cutArea / 2}칸을 빼면, 남은 비율은 ${fraction(n, d)}입니다.`),
      svg(104, 96, "위쪽과 아래쪽의 가장자리가 대칭으로 잘린 펼친 종이", outline + holes));
  }
  add("5-2s-u3-t59", paperCut,
    [{ size: 4, width: 2, height: 3 }, { size: 4, width: 3, height: 3 }, { size: 5, width: 4, height: 3 }],
    [{ size: 5, width: 3, height: 4, cut: 1 }, { size: 5, width: 4, height: 4, cut: 2 }, { size: 6, width: 4, height: 5, cut: 3 }]);

  const rotatedDigits = { 0: 0, 1: 1, 2: 2, 5: 5, 6: 9, 8: 8, 9: 6 };

  function numberRotation({ cards, condition = "both" }) {
    const candidates = Array.from(cards, Number).filter(digit => Object.hasOwn(rotatedDigits, digit));
    const ends = candidates.flatMap(first => candidates.filter(last => first && last && first !== last).map(last => [first, last]))
      .filter(([first, last]) => condition === "both" ||
        (condition === "upper-even" && last % 2 === 0) ||
        (condition === "both-even" && last % 2 === 0 && rotatedDigits[first] % 2 === 0) ||
        (condition === "lower-nine" && rotatedDigits[last] === 9));
    const m = candidates.length;
    const answer = ends.length * (m - 2) * (m - 3);
    const extras = {
      both: "",
      "upper-even": " 이때 위쪽 수는 짝수입니다.",
      "both-even": " 이때 위쪽과 아래쪽 수는 모두 짝수입니다.",
      "lower-nine": " 이때 아래쪽 수의 천의 자리 숫자는 9입니다."
    };
    const cardsGraphic = Array.from(cards, (digit, i) => {
      const x = 7 + 24 * i;
      return rect(x, 3, 21, 25, 'fill="#fff"')
        + `<g transform="translate(${x + 4} 5) scale(.64)" stroke-width="2">${digits(digit)}</g>`;
    }).join("");
    const blanks = Array.from({ length: 4 }, (_, i) => rect(5 + 21 * i, 3, 21, 20)).join("")
      + circle([47, 23], 1.6, 'fill="#222"') + label([47, 30], "ㅇ", 9);
    let explanation = "두 수가 모두 네 자리 수이려면 위쪽 수의 맨 앞과 맨 뒤가 모두 0이 아니어야 합니다.";
    if (condition === "upper-even") explanation += " 위쪽 수가 짝수이려면 맨 뒤에는 0이 아닌 짝수 카드를 놓습니다.";
    if (condition === "both-even") explanation += " 위쪽 수의 맨 뒤는 짝수이고, 맨 앞은 반 바퀴 돌렸을 때 짝수여야 합니다.";
    if (condition === "lower-nine") explanation += " 아래쪽 수의 천의 자리를 9로 만들려면 위쪽 수의 맨 뒤에는 6을 놓아야 합니다.";
    const counts = candidates.filter(first => ends.some(pair => pair[0] === first))
      .map(first => [first, ends.filter(pair => pair[0] === first).length]);
    return item(`수 카드 중 4장을 골라 위쪽 칸에 한 장씩 놓습니다. 점 ㅇ을 대칭의 중심으로 하여 아래쪽을 채웠을 때, 위와 아래가 각각 네 자리 수가 되는 경우는 몇 가지인가요?${extras[condition]}`,
      svg(15 + 24 * cards.length, 32, `카드 ${Array.from(cards).join(", ")}의 모양`, cardsGraphic)
        + svg(94, 36, "네 칸의 아랫변 가운데에 대칭의 중심 ㅇ이 있습니다.", blanks),
      `${answer}가지`, steps(`반 바퀴 돌려도 숫자가 되는 카드는 ${candidates.join(", ")}입니다.`, explanation,
        `맨 앞을 각각 ${counts.map(([first]) => first).join(", ")}으로 정하면, 가능한 맨 뒤 카드 수는 차례로 ${counts.map(([, n]) => n).join(", ")}개입니다. 따라서 두 끝을 정하는 방법은 ${ends.length}가지입니다.`,
        `끝을 정한 뒤 가운데 두 칸에는 남은 카드 중 차례로 ${m - 2}장, ${m - 3}장 중 하나를 놓습니다. 모두 ${ends.length}×${m - 2}×${m - 3}=${answer}(가지)입니다.`));
  }
  add("5-2s-u3-t80", numberRotation,
    [{ cards: "0134567" }, { cards: "1234789" }, { cards: "123456789" }],
    [{ cards: "0123456789", condition: "upper-even" }, { cards: "0123456789", condition: "both-even" }, { cards: "0123456789", condition: "lower-nine" }]);

  const reflectAcross = {
    left(point) { return [50 - point[1], 50 - point[0]]; },
    right(point) { return [50 + point[1], point[0] - 50]; },
    center(point) { return [100 - point[1], 100 - point[0]]; },
    diagonal(point) { return [point[1], point[0]]; }
  };

  function unfoldHoles(hole, side) {
    const shapes = [hole];
    for (const fold of [side, "center", "diagonal"]) {
      shapes.push(...shapes.map(shape => shape.map(reflectAcross[fold])));
    }
    return shapes;
  }

  function punchedPaper({ offset, right, choice, hard }) {
    const triangleX = right ? 58 + offset : 40 - offset;
    const squareX = right ? 38 : 62;
    const triangle = [[triangleX - 4, 25], [triangleX + 4, 23], [triangleX + 1, 31]];
    const square = [[squareX - 3, 23], [squareX + 3, 23], [squareX + 3, 29], [squareX - 3, 29]];
    const triangleSet = unfoldHoles(triangle, right ? "right" : "left");
    const squareSet = unfoldHoles(square, right ? "left" : "right");
    const correct = [...triangleSet, ...squareSet];
    const distortShape = shape => {
      const center = shape.reduce((sum, [a, b]) => [sum[0] + a / shape.length, sum[1] + b / shape.length], [0, 0]);
      return shape.map(([a, b]) => [2 * center[0] - a, b]);
    };
    const exchanged = [...triangleSet.map((_, i) => {
      const [x, y] = squareSet[i].reduce(([a, b], [c, d]) => [a + c / 4, b + d / 4], [0, 0]);
      return [[x - 4, y - 2], [x + 4, y - 4], [x + 1, y + 4]];
    }), ...triangleSet.map(shape => {
      const [x, y] = shape.reduce(([a, b], [c, d]) => [a + c / 3, b + d / 3], [0, 0]);
      return [[x - 3, y - 3], [x + 3, y - 3], [x + 3, y + 3], [x - 3, y + 3]];
    })];
    const alternatives = [
      [...triangleSet.map((shape, i) => i % 2 ? distortShape(shape) : shape), ...squareSet],
      [...triangleSet, ...squareSet.map((shape, i) => i % 2 ? shape.map(([x, y]) => [x + 3, y]) : shape)],
      exchanged,
      [...triangleSet.map((shape, i) => i % 2 ? shape : distortShape(shape)), ...squareSet]
    ];
    if (!hard) {
      alternatives[1] = alternatives[1].slice(0, 12);
      alternatives[3] = alternatives[3].filter((_, i) => i !== 1 && i !== 4);
    }
    alternatives.splice(choice - 1, 0, correct);
    const fill = 'fill="#b5b5b5"';
    const punch = shape => polygon(shape, 'fill="#fff" stroke-width=".55"');
    const folded = [
      [[0, 0], [100, 0], [100, 100], [0, 100]],
      [[0, 0], [100, 0], [100, 100]],
      [[0, 0], [100, 0], [50, 50]],
      [[25, 25], [50, 0], [75, 25], [50, 50]]
    ];
    const foldGuides = [
      [[[0, 0], [100, 100]]],
      [[[100, 0], [50, 50]]],
      [[[25, 25], [50, 0]], [[50, 0], [75, 25]]],
      []
    ];
    const process = folded.map((shape, i) => {
      const marks = foldGuides[i].map(points => line(...points, 'stroke="#666" stroke-dasharray="4 3"')).join("");
      return `<g transform="translate(${9 + 62 * i} 5) scale(.49)" stroke-width="1.7">${polygon(shape, fill)}${marks}${i === 3 ? punch(triangle) + punch(square) : ""}</g>`
        + (i < 3 ? arrow([60 + i * 62, 21], [69 + i * 62, 21]) : "");
    }).join("");
    const optionBoard = (holes, n, show = false) => {
      const x = show ? 6 : 7 + (n % 3) * 78;
      const y = show ? 6 : 11 + 76 * Math.floor(n / 3);
      const scale = show ? .77 : .53;
      return `<g transform="translate(${x + 10} ${y}) scale(${scale})">${rect(0, 0, 100, 100, fill)}${holes.map(punch).join("")}</g>`
        + (show ? "" : label([x + 3, y + 4], circled[n], 10));
    };
    return item("정사각형 종이를 점선을 따라 차례로 접고, 마지막에 삼각형과 정사각형 모양의 구멍을 냈습니다. 종이를 완전히 펼쳤을 때의 그림을 고르세요.",
      svg(244, 59, "정사각형을 접어 마름모 모양을 만든 뒤 두 구멍을 낸 순서", process)
        + svg(232, 150, "펼쳤을 때 나타날 수 있는 모양의 보기 ①부터 ⑤까지", alternatives.map((holes, n) => optionBoard(holes, n)).join("")),
      circled[choice - 1], steps("종이를 접은 순서의 반대로 한 단계씩 펼칩니다. 한 번 펼칠 때마다 접힌 선을 축으로 구멍과 그 거울 모양이 생깁니다.",
        "세 번 펼치므로 삼각형과 정사각형이 각각 8개씩 생깁니다. 삼각형의 방향과 정사각형의 위치를 세 접는 선에 맞추어 확인합니다.",
        `이와 같이 배열된 그림은 ${circled[choice - 1]}입니다.`),
      svg(100, 92, "접힌 선마다 두 구멍을 대칭 이동해 펼친 정답 그림", optionBoard(correct, 0, true)));
  }
  add("5-2s-u3-t56", punchedPaper,
    [{ offset: 0, right: false, choice: 1 }, { offset: 1, right: true, choice: 2 }, { offset: 2, right: false, choice: 3 }],
    [{ offset: -3, right: true, choice: 4, hard: true }, { offset: 4, right: false, choice: 5, hard: true }, { offset: 4, right: true, choice: 2, hard: true }]);

  const vadd = (a, b) => a.map((n, i) => n + b[i]);
  const vmul = (a, factor) => a.map(n => n * factor);
  const corners = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const vertex = ([o, u, v], [a, b]) => vadd(vadd(o, vmul(u, a)), vmul(v, b));
  const coordinate = value => Array.from(value, Number);
  const vertexOrder = ["000", "100", "110", "010", "001", "101", "111", "011"];
  const vertexNames = "ㄱㄴㄷㄹㅁㅂㅅㅇ";
  const vertexName = (q, shift) => vertexNames[(vertexOrder.indexOf(q) + shift) % 8];
  const faceVertices = {
    top: ["000", "100", "110", "010"], front: ["000", "100", "101", "001"], right: ["100", "110", "111", "101"],
    back: ["010", "110", "111", "011"], left: ["000", "010", "011", "001"], bottom: ["001", "101", "111", "011"]
  };
  const insideEdge = 'stroke="#222" stroke-width="2.1"';
  const dashedEdge = 'stroke="#666" stroke-width=".65" stroke-dasharray="3 2"';

  function projection([wide, deep, high], origin = [15, 13]) {
    const ratio = 80 / (wide + deep * .52);
    const vertical = Math.min(ratio, 81 / (high + deep * .52));
    return ([x, y, z]) => [origin[0] + ratio * (x * wide + y * deep * .52),
      origin[1] + vertical * ((1 - y) * deep * .52 + z * high)];
  }

  function solidFigure(dimensions, { origin, marks = [], shift = 0, withNames = true, shaded = false } = {}) {
    const project = projection(dimensions, origin);
    const base = ["top", "front", "right"].map((name, i) =>
      polygon(faceVertices[name].map(q => project(coordinate(q))), `fill="${shaded && i === 2 ? "#9a9a9a" : ["#eee", "#fff", "#fff"][i]}"`)).join("");
    const hidden = ["001", "010", "111"].map(q => line(project(coordinate(q)), project([0, 1, 1]), dashedEdge)).join("");
    const offsets = [[-9, -4], [1, -9], [8, -7], [0, -7], [-8, 4], [1, 7], [8, 4], [-9, 2]];
    const labels = withNames ? vertexOrder.map((q, i) =>
      label(vadd(project(coordinate(q)), offsets[i]), vertexName(q, shift), 10)).join("") : "";
    const drawn = marks.map(({ a, b, face }) => line(project(a), project(b), ["top", "front", "right"].includes(face)
      ? insideEdge : 'stroke="#333" stroke-width="1.6" stroke-dasharray="4 3"')).join("");
    return base + hidden + drawn + labels;
  }

  const nets = [
    [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 2]],
    [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [1, 2]],
    [[0, 1], [1, 1], [2, 1], [3, 1], [2, 0], [0, 2]],
    [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0], [2, 2]],
    [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0], [1, 2]],
    [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]]
  ];

  const same = (a, b) => a.join() === b.join();
  const frameMoves = [
    [1, 0, (o, u, v, w) => [vadd(o, u), w, v, vmul(u, -1)]],
    [-1, 0, (o, u, v, w) => [vadd(o, w), vmul(w, -1), v, u]],
    [0, 1, (o, u, v, w) => [vadd(o, v), u, w, vmul(v, -1)]],
    [0, -1, (o, u, v, w) => [vadd(o, w), u, vmul(w, -1), v]]
  ];
  const measure = (axis, lengths) => lengths[axis.findIndex(Boolean)];

  function layoutNet(cells, dimensions) {
    const first = cells.reduce((min, q) => q[1] < min[1] || (q[1] === min[1] && q[0] < min[0]) ? q : min);
    const faces = [{ cell: first, frame: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]], x: 0, y: 0,
      width: dimensions[0], height: dimensions[1] }];
    for (const f of faces) {
      for (const [dx, dy, fold] of frameMoves) {
        const next = vadd(f.cell, [dx, dy]);
        if (!cells.some(cell => same(cell, next)) || faces.some(({ cell }) => same(cell, next))) continue;
        const frame = fold(...f.frame);
        const width = measure(frame[1], dimensions), height = measure(frame[2], dimensions);
        const x = f.x + (dx === 1 ? f.width : dx === -1 ? -width : 0);
        const y = f.y + (dy === 1 ? f.height : dy === -1 ? -height : 0);
        faces.push({ cell: next, frame, x, y, width, height });
      }
    }
    const minX = Math.min(...faces.map(f => f.x)), minY = Math.min(...faces.map(f => f.y));
    for (const face of faces) {
      face.x -= minX;
      face.y -= minY;
      face.vertices = corners.map(q => vertex(face.frame, q).join(""));
    }
    if (faces.length !== 6 || new Set(faces.map(f => f.vertices.slice().sort().join())).size !== 6) {
      throw new Error("The worksheet net must fold into six different faces");
    }
    return faces;
  }

  function flatPoint(face, point3D) {
    const [origin, u, v] = face.frame;
    const fromOrigin = point3D.map((n, i) => n - origin[i]);
    const dot = (a, b) => a.reduce((sum, n, i) => sum + n * b[i], 0);
    return [face.x + dot(fromOrigin, u) * face.width, face.y + dot(fromOrigin, v) * face.height];
  }

  const edgeKey = (a, b) => [a, b].sort().join("/");
  function netEdges(faces) {
    const groups = new Map();
    for (const f of faces) {
      for (let i = 0; i < 4; i++) {
        const a = f.vertices[i], b = f.vertices[(i + 1) % 4];
        const edge = edgeKey(a, b);
        const pair = [flatPoint(f, coordinate(a)), flatPoint(f, coordinate(b))];
        const drawn = edgeKey(...pair.map(q => q.join()));
        if (!groups.has(edge)) groups.set(edge, new Map());
        groups.get(edge).set(drawn, pair);
      }
    }
    return groups;
  }

  function labelsOnNet(faces, blankCount) {
    const taken = new Set();
    const dots = faces.flatMap((f, i) => corners.flatMap(([a, b], j) => {
      const p = [f.x + a * f.width, f.y + b * f.height];
      if (taken.has(p.join())) return [];
      taken.add(p.join());
      return [{ p, q: f.vertices[j], anchor: i === 0 }];
    }));
    const free = dots.filter(dot => !dot.anchor).sort((a, b) => a.p[1] - b.p[1] || a.p[0] - b.p[0]);
    const indexes = new Map(free.slice(0, blankCount).map(({ p }, i) => [p.join(), i + 1]));
    return [...dots.filter(dot => dot.anchor), ...free.filter(dot => indexes.has(dot.p.join()))]
      .map(dot => ({ ...dot, number: indexes.get(dot.p.join()) }));
  }

  function netLabelOffset([x, y], faces) {
    const quadrants = [[1, -1], [-1, -1], [1, 1], [-1, 1]];
    const inside = ([a, b]) => faces.some(f =>
      f.x < x + a * .1 && x + a * .1 < f.x + f.width && f.y < y + b * .1 && y + b * .1 < f.y + f.height);
    const outside = quadrants.filter(q => !inside(q));
    if (outside.length === 1) return vmul(outside[0], 8.5);
    if (outside.length === 3) return vmul(quadrants.find(inside), -8.5);
    return vmul(outside.reduce(vadd, [0, 0]), 4.25);
  }

  function netFigure(faces, { marks = [], edge, labels = [], shift, answer = false } = {}) {
    const width = Math.max(...faces.map(f => f.x + f.width)), height = Math.max(...faces.map(f => f.y + f.height));
    const scale = Math.min(126 / width, 92 / height);
    const project = ([x, y]) => [133 + x * scale, 15 + y * scale];
    const outline = faces.map((f, i) => {
      const [x, y] = project([f.x, f.y]);
      return rect(round(x), round(y), round(f.width * scale), round(f.height * scale), i ? 'fill="#fff"' : 'fill="#eee"');
    }).join("");
    const tracks = marks.map(({ face, a, b }) => {
      const expected = faceVertices[face];
      const f = faces.find(f => f.vertices.every(q => expected.includes(q)));
      return line(project(flatPoint(f, a)), project(flatPoint(f, b)), insideEdge);
    }).join("");
    const edgeMarks = edge ? [...edge.values()].map(([a, b]) => line(project(a), project(b), insideEdge)).join("") : "";
    const letters = labels.map(({ p, q, number }) => {
      const [x, y] = vadd(project(p), netLabelOffset(p, faces));
      return number && !answer
        ? rect(round(x - 5.1), round(y - 5.1), 10.2, 10.2, 'fill="#fff" stroke-width=".65"') + label([x, y], number, 7.4)
        : label([x, y], vertexName(q, shift), 10);
    }).join("");
    return outline + tracks + edgeMarks + letters;
  }

  const facePaths = [
    [["top", "000", "110"], ["right", "110", "101"], ["front", "101", "000"]],
    [["front", "001", "100"], ["right", "100", "111"], ["top", "100", "010"]],
    [["top", "100", "010"], ["left", "010", "001"], ["front", "001", "100"]]
  ];

  function diagonals(which, count) {
    return facePaths[which].slice(0, count).map(([face, a, b]) => ({ face, a: coordinate(a), b: coordinate(b) }));
  }

  function middleTracks(axis) {
    const hits = [];
    for (const [face, verts] of Object.entries(faceVertices)) {
      const points = verts.flatMap((q, i) => {
        const a = coordinate(q), b = coordinate(verts[(i + 1) % 4]);
        return a[axis] !== b[axis] ? [vmul(vadd(a, b), .5)] : [];
      });
      if (points.length === 2) hits.push({ face, a: points[0], b: points[1] });
    }
    return hits;
  }

  function netTransfer(mode, { index, which, shift, hard }) {
    const isCube = ["edge", "combined", "missing", "toSolid"].includes(mode);
    const dimensions = isCube ? [1, 1, 1] : [[5, 3, 3], [7, 4, 3], [4, 3, 6]][which];
    const faces = layoutNet(nets[index], dimensions);
    const blanks = mode === "edge" || mode === "combined" ? (hard ? 6 : 3) : 0;
    const labels = labelsOnNet(faces, blanks);
    const toSolid = mode === "toSolid";
    const count = mode === "vertices" ? hard ? 3 : 2
      : mode === "entire" || mode === "missing" ? 3 : hard ? 3 : 2;
    const marks = mode === "edge" ? [] : mode === "middle" ? middleTracks(which) : diagonals(which, count);
    const shown = mode === "missing" ? marks.slice(0, hard ? 1 : 2)
      : mode === "middle" ? marks.slice(0, hard ? 1 : 2) : [];
    const edgeEntry = mode === "edge"
      ? [...netEdges(faces)].filter(([, copies]) => copies.size === 2)[(index + which) % 7] : null;
    const vertexAnswers = labels.filter(({ number }) => number).map(({ q, number }) => `${number}번 ${vertexName(q, shift)}`);
    const edgeName = edgeEntry ? edgeEntry[0].split("/").map(q => vertexName(q, shift)).join("") : "";
    const missing = marks.filter(m => !shown.includes(m));
    const body = solidFigure(dimensions, { marks: toSolid ? [] : marks, shift })
      + netFigure(faces, { marks: toSolid ? marks : shown, labels, shift });
    const solved = toSolid
      ? solidFigure(dimensions, { marks, shift }) + netFigure(faces, { marks, labels, shift })
      : solidFigure(dimensions, { marks, shift })
        + netFigure(faces, { marks, edge: edgeEntry?.[1], labels, shift, answer: true });
    const questions = {
      edge: `정육면체의 겨냥도와 전개도입니다. 전개도의 □에 알맞은 꼭짓점 이름을 쓰고, 접었을 때 모서리 ${edgeName}이 되는 곳을 모두 표시하세요.`,
      combined: "정육면체의 겨냥도를 보고, 전개도의 □에 알맞은 꼭짓점 이름을 쓰세요. 겨냥도에 그은 선분도 전개도에 옮겨 그리세요.",
      missing: "정육면체 표면에 굵은 선분을 그었습니다. 오른쪽 전개도에 표시된 선분을 보고, 빠진 선분을 더 그리세요.",
      toSolid: "정육면체의 전개도에 굵은 선분을 그었습니다. 이 전개도를 접었을 때 겨냥도에서 선분이 나타날 자리를 그리세요.",
      entire: "직육면체의 표면에 그림과 같이 굵은 선분을 그었습니다. 선분이 지나간 자리를 전개도에 그리세요.",
      vertices: "직육면체의 꼭짓점을 이어 표면에 굵은 선분을 그었습니다. 이 선분을 오른쪽 전개도에 옮겨 그리세요.",
      middle: "직육면체의 모서리 중점을 이어 표면에 굵은 선분을 그었습니다. 오른쪽 전개도에 이미 그려진 부분을 보고, 빠진 선분을 그리세요."
    };
    const segments = mode === "middle" ? "" : missing.map(({ a, b }) => `선분 ${vertexName(a.join(""), shift)}${vertexName(b.join(""), shift)}`).join(", ");
    const answers = [];
    if (vertexAnswers.length) answers.push(vertexAnswers.join(", "));
    if (edgeEntry) answers.push(`모서리 ${edgeName} 2곳`);
    if (segments) answers.push(segments);
    if (mode === "middle") answers.push(`빠진 선분 ${missing.length}개`);
    const detail = edgeEntry
      ? `모서리 ${edgeName}을 사이에 두고 두 면이 만납니다. 전개도에서 이 두 면에 각각 한 번씩 있어 모두 2곳에 표시합니다.`
      : mode === "middle"
        ? `굵은 선분을 모서리의 가운데 점까지 따라갑니다. 맞닿는 면에서 같은 위치의 가운데 점을 이어야 하며, 전개도에 빠진 선분은 ${missing.length}개입니다.`
        : `면에서 먼저 두 끝점을 찾습니다. ${toSolid ? "겨냥도" : "전개도"}에 ${segments}을 표시합니다.`;
    return item(questions[mode] + " 전개도에서 회색 면은 겨냥도의 윗면입니다.", svg(276, 121, "왼쪽 겨냥도와 오른쪽 전개도", body),
      `${answers.join(" / ")} (정답 그림)`, steps(
        "회색 면을 윗면으로 놓고 변을 따라 한 면씩 접어 봅니다. 한 모서리를 함께 쓰는 두 면에서는 그 모서리의 두 꼭짓점이 각각 같아집니다.",
        ...(vertexAnswers.length ? [`□에 들어갈 이름은 ${vertexAnswers.join(", ")}입니다.`] : []), detail),
      svg(276, 121, "겨냥도와 전개도에 대응하는 점과 선을 표시한 정답 그림", solved));
  }

  const netTypes = { t23: "edge", t24: "missing", t27: "entire", t28: "combined", t30: "toSolid", t31: "vertices", t32: "middle" };
  Object.entries(netTypes).forEach(([id, mode], i) => {
    const easy = Array.from({ length: 3 }, (_, j) => ({ index: (i + j) % 3, which: j, shift: i + j }));
    const hard = Array.from({ length: 3 }, (_, j) => ({ index: 3 + (i + j) % 3, which: (j + 1) % 3, shift: (i + j + 4) % 8, hard: true }));
    add(`5-2s-u5-${id}`, config => netTransfer(mode, config), easy, hard);
  });

  function lengthCurve(a, b, bend, value) {
    const x = (a[0] + b[0]) / 2 + bend[0], y = (a[1] + b[1]) / 2 + bend[1];
    const toward = (from, to, factor) => from.map((n, i) => n + factor * (to[i] - n));
    const stopA = toward([x, y], a, .42), stopB = toward([x, y], b, .42);
    return `<path d="M${point(a)}Q${point(toward(a, [x, y], .80))} ${point(stopA)} M${point(stopB)}Q${point(toward(b, [x, y], .80))} ${point(b)}" ${dashedEdge}/>`
      + label([x, y], value, 8.1);
  }

  function netFromPaper({ front, depth, harder }) {
    const tall = depth * 2, total = 2 * tall + front, cutTop = tall + depth;
    const scale = 91 / total;
    const pos = (x, y) => [38 + x * scale, 27 + y * scale];
    const piece = (left, top, width, height, more = "") => {
      const [x, y] = pos(left, top);
      return rect(round(x), round(y), round(width * scale), round(height * scale), more);
    };
    const hatch = (left, top, width, height) => {
      const stroke = [];
      for (let t = 5; t < (width + height) * scale; t += 5) {
        const h = height * scale, w = width * scale;
        const a = [Math.max(0, t - h), Math.min(h, t)];
        const b = [Math.min(w, t), Math.max(0, t - w)];
        stroke.push(line(pos(left + a[0] / scale, top + a[1] / scale), pos(left + b[0] / scale, top + b[1] / scale), 'stroke="#777" stroke-width=".5"'));
      }
      return piece(left, top, width, height, 'fill="#f4f4f4"') + stroke.join("");
    };
    const pack = piece(0, 0, total, total)
      + hatch(0, 0, tall, cutTop) + hatch(tall + front, 0, tall, cutTop)
      + hatch(0, cutTop + depth, tall + front, front)
      + piece(0, cutTop, tall, depth, 'fill="#9a9a9a"')
      + line(pos(tall, depth), pos(tall + front, depth), dashedEdge)
      + line(pos(tall, cutTop), pos(tall + front, cutTop), dashedEdge)
      + line(pos(tall, cutTop + depth), pos(total, cutTop + depth), dashedEdge)
      + line(pos(tall + front, cutTop), pos(tall + front, total), dashedEdge)
      + lengthCurve(pos(0, 0), pos(total, 0), [0, -17], `${total} cm`)
      + lengthCurve(pos(0, 0), pos(0, cutTop), [-17, 0], `${cutTop} cm`)
      + (harder ? lengthCurve(pos(0, total), pos(tall + front, total), [0, 12], `${tall + front} cm`)
        : lengthCurve(pos(tall + front, 0), pos(total, 0), [0, -6], `${tall} cm`));
    const dimensions = [front, depth, tall];
    const project = projection(dimensions, [162, 27]);
    const cube = answer => solidFigure(dimensions, { origin: [162, 27], withNames: false, shaded: true })
      + lengthCurve(project([0, 0, 1]), project([1, 0, 1]), [0, 12], answer ? `${front} cm` : "Ⓐ cm")
      + lengthCurve(project([1, 0, 1]), project([1, 1, 1]), [13, 5], answer ? `${depth} cm` : "Ⓑ cm")
      + lengthCurve(project([1, 1, 0]), project([1, 1, 1]), [18, 0], answer ? `${tall} cm` : "Ⓒ cm");
    return item("정사각형 종이에서 빗금 친 부분을 모두 잘라 내고 남은 부분을 접어 직육면체를 만들었습니다. 그림의 Ⓐ, Ⓑ, Ⓒ에 들어갈 길이를 차례대로 구하세요.",
      svg(278, 140, "정사각형 종이의 잘라 낼 부분과 세 모서리를 표시한 직육면체", pack + arrow([138, 71], [154, 71]) + cube(false)),
      `Ⓐ ${front} cm, Ⓑ ${depth} cm, Ⓒ ${tall} cm`, steps(
        harder ? `맨 아랫줄에서 빗금 친 부분을 빼면 오른쪽 칸의 가로는 ${total}−${tall + front}=${tall}(cm)입니다. 왼쪽 칸도 같은 길이입니다.`
          : `오른쪽 위 빗금 부분의 가로는 ${tall} cm입니다. 왼쪽의 같은 위치도 ${tall} cm입니다.`,
        `가운데 칸의 가로는 ${total}−${tall}−${tall}=${front}(cm)입니다. 오른쪽 맨 아래 면은 접었을 때 그 가로 길이가 있는 면과 마주 보므로, 맨 아랫줄의 세로 길이 역시 ${front} cm입니다.`,
        `가운데 짙은 면이 있는 줄의 세로는 ${total}−${cutTop}−${front}=${depth}(cm)입니다. 이 면은 접었을 때 오른쪽 옆면이므로 Ⓐ, Ⓑ, Ⓒ는 각각 ${front} cm, ${depth} cm, ${tall} cm입니다.`),
      svg(278, 140, "세 모서리에 답을 표시한 직육면체", pack + arrow([138, 71], [154, 71]) + cube(true)));
  }
  add("5-2s-u5-t19", netFromPaper,
    [{ front: 7, depth: 2 }, { front: 5, depth: 3 }, { front: 9, depth: 4 }],
    [{ front: 7, depth: 5, harder: true }, { front: 8, depth: 6, harder: true }, { front: 11, depth: 7, harder: true }]);

  const pipPositions = [[], [[.5, .5]], [[.25, .25], [.75, .75]], [[.25, .25], [.5, .5], [.75, .75]],
    [[.25, .25], [.25, .75], [.75, .25], [.75, .75]],
    [[.25, .25], [.25, .75], [.5, .5], [.75, .25], [.75, .75]],
    [[.25, .22], [.25, .5], [.25, .78], [.75, .22], [.75, .5], [.75, .78]]];

  function outsideDice({ a, b, c, reverse, harder }) {
    function faceNumber(axis, x, y, z) {
      const flip = [(y + z + reverse) % 2, x % 2, reverse][axis];
      const n = [a, b, c][axis];
      return flip ? 7 - n : n;
    }
    const view = projection([1, 1, 1]);
    const faces = [
      { name: "윗면", axis: 2, coords: (u, v) => [u, v, 0], index: (u, v) => [u, v, 0], fill: "#f0f0f0" },
      { name: "앞면", axis: 1, coords: (u, v) => [u, 0, v], index: (u, v) => [u, 0, v], fill: "#fff" },
      { name: "오른쪽 면", axis: 0, coords: (u, v) => [1, u, v], index: (u, v) => [1, u, v], fill: "#ddd" }
    ];
    const visible = [];
    const diagram = answer => faces.map(({ name, axis, coords, index, fill }) => {
      const values = [];
      const side = [0, 1].flatMap(v => [0, 1].map(u => {
        const place = (p, q) => view(coords((u + p) / 2, (v + q) / 2));
        const n = faceNumber(axis, ...index(u, v));
        values.push(n);
        const pips = harder && !answer && axis === 2 && u === 0 && v === 0
          ? label(place(.5, .5), "?", 11)
          : pipPositions[n].map(([p, q]) => circle(place(p, q), 1.45, 'fill="#333" stroke="none"')).join("");
        return polygon(corners.map(([p, q]) => place(p, q)), `fill="${fill}"`) + pips;
      })).join("");
      if (!answer) visible.push({ name, values });
      return side;
    }).join("");
    const questionFigure = diagram(false);
    const covered = faceNumber(2, 0, 0, 0);
    const shownSum = visible.flatMap(f => f.values).reduce((sum, n) => sum + n, 0);
    const extra = harder
      ? ` 윗면의 ?를 제외한 세 눈의 합은 ?의 눈 수를 2배 한 것보다 ${covered}만큼 큽니다.` : "";
    const stepsForCovered = harder ? [`윗면에서 보이는 세 눈의 합은 ${3 * covered}입니다. ?의 눈은 (${3 * covered}−${covered})÷2=${covered}입니다.`] : [];
    return item(`마주 보는 두 면의 눈의 합이 7인 주사위 8개를 붙여 큰 정육면체를 만들었습니다. 맞붙은 면끼리는 눈의 수가 같습니다.${extra} 큰 정육면체의 바깥쪽 면에 있는 눈의 수를 모두 더하세요.`,
      svg(110, 104, "주사위 8개를 붙여 만든 정육면체. 윗면, 앞면과 오른쪽 면의 주사위 눈", questionFigure, 130),
      String(2 * shownSum), steps(...stepsForCovered,
        "한 줄에 붙은 주사위 두 개는 붙인 면의 눈이 같습니다. 그 수를 각각 7에서 빼면 양쪽 바깥 면의 눈도 같음을 알 수 있습니다.",
        `${visible.map(({ name, values }) => `${name} ${values.join("+")}=${values.reduce((s, n) => s + n, 0)}`).join(", ")}입니다.`,
        `보이지 않는 반대쪽 면까지 합하면 ${shownSum}×2=${2 * shownSum}입니다.`),
      harder ? svg(110, 104, "가려졌던 주사위 눈을 표시한 정답 그림", diagram(true), 130) : "");
  }
  add("5-2s-u5-t40", outsideDice,
    [{ a: 2, b: 3, c: 1, reverse: 0 }, { a: 1, b: 3, c: 2, reverse: 0 }, { a: 1, b: 2, c: 3, reverse: 0 }],
    [{ a: 2, b: 3, c: 1, reverse: 1, harder: true }, { a: 1, b: 3, c: 2, reverse: 1, harder: true }, { a: 1, b: 2, c: 3, reverse: 1, harder: true }]);

})(typeof window !== "undefined" ? window : globalThis);
