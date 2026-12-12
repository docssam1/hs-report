// 2026-12-01 원장님 제안: 비슷한 문항(원문이 아닌 문항)은 그림의 기준을 바꿔(돌리기·뒤집기) 문항을 다양하게 한다.
// - 원문 문항(고정 3문항의 첫 문항, sourceExact)은 그대로 둔다.
// - 그림 전체를 돌리거나 뒤집되, 글자는 언제나 똑바로(글자 자리만 따라 움직이고 글자 모양은 돌리지 않음).
// - 문제·풀이 글에 방향 말이 있으면 그 방향을 바꾸는 변형은 쓰지 않는다:
//   왼쪽·오른쪽 → 좌우가 바뀌는 변형 금지, 위쪽·아래쪽·윗변·아랫변 → 위아래가 바뀌는 변형 금지,
//   가로·세로·수평 → 90° 돌리기 금지, 시계 방향 → 뒤집기 금지.
// - 같은 문항의 답 그림(같은 viewBox의 그림)에도 같은 변형을 해 문제와 풀이가 어긋나지 않게 한다.
// 범위(2026-12-01 넓힘): 평면도형 단원 — 4-1 각도, 4-2 삼각형·사각형·다각형, 5-1 다각형의 둘레와 넓이, 5-2 합동과 대칭, 6-2 원의 넓이(심화·실력).
// 넣지 않는 단원: 평면도형의 이동(뒤집기·돌리기가 문제 내용), 입체(겨냥도 보는 방향 규칙), 그래프·수직선·표.
(function (root) {
  "use strict";
  const generators = root.HSE_GENERATORS;
  if (!generators || typeof generators.generate !== "function" || typeof root.DOMParser !== "function") return;

  const SCOPE = /^(4-1s?-u2|4-2s?-u[246]|5-1s?-u6|5-2s?-u3|6-2-u5)-/;
  // 시계·방위처럼 방향 자체가 뜻인 문제는 그림을 바꾸지 않는다.
  const NEVER = /(시계|시각|시침|분침|동쪽|서쪽|남쪽|북쪽|동서남북|방위)/;
  // "오른쪽 그림", "아래 그림과 같이"처럼 그림이 놓인 자리를 가리키는 말은 방향 말로 보지 않는다.
  const PLACEMENT = /(오른쪽|왼쪽|아래|위)(의|과|와|에\s*있는)?\s*(그림|표|도형|모양)|(오른쪽|왼쪽|아래|위)(과|와)\s*같이/g;
  const WORDS = {
    leftRight: /(왼쪽|오른쪽)/,
    upDown: /(위쪽|아래쪽|윗변|아랫변|위로|아래로)/,
    axes: /(가로|세로|수평)/,
    clock: /시계/
  };
  // [이름, 선형 부분(a,b,c,d), 좌우 바뀜, 위아래 바뀜, 90° 돌림, 뒤집힘]
  const TRANSFORMS = [
    { name: "flipH", m: [-1, 0, 0, 1], leftRight: true, upDown: false, quarter: false, mirror: true },
    { name: "flipV", m: [1, 0, 0, -1], leftRight: false, upDown: true, quarter: false, mirror: true },
    { name: "rot180", m: [-1, 0, 0, -1], leftRight: true, upDown: true, quarter: false, mirror: false },
    { name: "rot90", m: [0, 1, -1, 0], leftRight: true, upDown: true, quarter: true, mirror: false },
    { name: "rot270", m: [0, -1, 1, 0], leftRight: true, upDown: true, quarter: true, mirror: false }
  ];

  const plain = html => String(html || "").replace(/<[^>]+>/g, " ");
  const hash = text => { let h = 2166136261; for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

  function allowedTransforms(raw) {
    if (NEVER.test(raw)) return [];
    const turning = /(왼쪽|오른쪽|시계|반시계)\s*(방향)?(으로|쪽으로)?\s*(돌|회전)/.test(String(raw));
    const text = String(raw).replace(PLACEMENT, " ");
    return TRANSFORMS.filter(t =>
      !(WORDS.leftRight.test(text) && t.leftRight)
      && !(WORDS.upDown.test(text) && t.upDown)
      && !(WORDS.axes.test(text) && t.quarter)
      && !(WORDS.clock.test(text) && t.mirror)
      // "왼쪽으로 돌려"처럼 돌리는 방향이 문제 글에 있으면 뒤집기(좌우·상하)는 쓰지 않는다 — 그림 속 돌림 방향이 반대로 보인다.
      && !(turning && t.mirror));
  }

  function parseViewBox(svg) {
    const parts = String(svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
    return parts.length === 4 && parts.every(Number.isFinite) && parts[2] > 0 && parts[3] > 0 ? parts : null;
  }

  // 원래 viewBox(x0,y0,w,h)를 변형한 그림이 들어갈 새 viewBox와 전체 행렬
  function placement(transform, [x0, y0, w, h]) {
    switch (transform.name) {
      case "flipH": return { box: [x0, y0, w, h], e: 2 * x0 + w, f: 0 };
      case "flipV": return { box: [x0, y0, w, h], e: 0, f: 2 * y0 + h };
      case "rot180": return { box: [x0, y0, w, h], e: 2 * x0 + w, f: 2 * y0 + h };
      case "rot90": return { box: [x0, y0, h, w], e: x0 + y0 + h, f: y0 - x0 };
      case "rot270": return { box: [x0, y0, h, w], e: x0 - y0, f: y0 + x0 + w };
      default: return null;
    }
  }

  const fmt = n => Number(n.toFixed(3)).toString();

  // 글자 자리(x,y)는 그림과 함께 움직이고, 글자 모양은 그 자리를 중심으로 되돌려 똑바로 둔다.
  function uprightText(text, transform) {
    const x = Number(text.getAttribute("x") || 0), y = Number(text.getAttribute("y") || 0);
    const [a, b, c, d] = transform.m;
    const det = a * d - b * c;
    const inv = [d / det, -b / det, -c / det, a / det];
    const before = text.getAttribute("transform") || "";
    text.setAttribute("transform", `translate(${fmt(x)} ${fmt(y)}) matrix(${inv.map(fmt).join(" ")} 0 0) translate(${fmt(-x)} ${fmt(-y)})${before ? " " + before : ""}`);
    // 좌우가 바뀌면 글자를 붙이는 쪽도 바꾼다(꼭짓점 바깥에 놓인 이름표가 도형 안으로 들어가지 않게).
    const anchor = text.getAttribute("text-anchor");
    if (transform.quarter && (anchor === "start" || anchor === "end")) text.setAttribute("text-anchor", "middle");
    else if (transform.leftRight && anchor === "start") text.setAttribute("text-anchor", "end");
    else if (transform.leftRight && anchor === "end") text.setAttribute("text-anchor", "start");
  }

  function transformSvg(svg, transform) {
    if (svg.querySelector("image, foreignObject")) return false;
    const box = parseViewBox(svg);
    if (!box) return false;
    const [a, b, c, d] = transform.m;
    if (!transform.quarter) {
      // 뒤집기·180° 돌리기: 그림 구조는 그대로 두고 그림 전체에 표시 변형만 건다(viewBox·좌표·자식 순서 유지).
      const style = (svg.getAttribute("style") || "").replace(/;?\s*$/, "");
      svg.setAttribute("style", `${style ? style + ";" : ""}transform:scale(${a},${d});transform-origin:50% 50%`);
      svg.querySelectorAll("text").forEach(text => { if (!text.parentElement.closest("text")) uprightText(text, transform); });
      svg.setAttribute("data-figure-variety", transform.name);
      return true;
    }
    // 90° 돌리기는 가로세로가 거의 같은 그림에만(가로로 긴 그림을 세우면 A4에서 그림이 작아지고 쪽이 넘친다).
    const [, , w, h] = box;
    if (Math.abs(w - h) / Math.max(w, h) > 0.08) return false;
    const place = placement(transform, box);
    const doc = svg.ownerDocument;
    const group = doc.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("transform", `matrix(${[a, b, c, d, place.e, place.f].map(fmt).join(" ")})`);
    group.setAttribute("data-figure-variety", transform.name);
    const keep = new Set(["defs", "style", "title", "desc"]);
    for (const child of [...svg.childNodes]) {
      if (child.nodeType === 1 && keep.has(child.localName)) continue;
      group.appendChild(child);
    }
    svg.appendChild(group);
    group.querySelectorAll("text").forEach(text => { if (!text.parentElement.closest("text")) uprightText(text, transform); });
    svg.setAttribute("viewBox", place.box.map(fmt).join(" "));
    svg.setAttribute("data-figure-variety", transform.name);
    return true;
  }

  // 문제 글의 그림(<svg>…</svg>) 부분만 바꾸고 나머지 HTML은 글자 하나 바꾸지 않는다.
  function topLevelSvgRanges(html) {
    const ranges = [];
    const token = /<svg\b|<\/svg\s*>/gi;
    let depth = 0, start = -1, match;
    while ((match = token.exec(html))) {
      if (match[0][1] !== "/") { if (depth === 0) start = match.index; depth += 1; }
      else if (depth > 0) { depth -= 1; if (depth === 0 && start >= 0) { ranges.push([start, match.index + match[0].length]); start = -1; } }
    }
    return ranges;
  }

  function applyToMarkup(markup, transform, onlyViewBoxes) {
    const html = String(markup || "");
    if (!html.includes("<svg")) return { html, boxes: [] };
    const boxes = [];
    let out = "", last = 0;
    for (const [from, to] of topLevelSvgRanges(html)) {
      const piece = html.slice(from, to);
      const doc = new root.DOMParser().parseFromString(`<body>${piece}</body>`, "text/html");
      const svg = doc.body.firstElementChild;
      let replaced = piece;
      if (svg && svg.localName === "svg") {
        const viewBox = svg.getAttribute("viewBox");
        if ((!onlyViewBoxes || onlyViewBoxes.includes(viewBox)) && transformSvg(svg, transform)) { boxes.push(viewBox); replaced = svg.outerHTML; }
      }
      out += html.slice(last, from) + replaced;
      last = to;
    }
    out += html.slice(last);
    return { html: boxes.length ? out : html, boxes };
  }

  // 변형한 그림을 실제 한 단 너비(A4 한 단 330px, PC 한 단 470px)로 그려 보아 글자가 그림 밖으로 나가거나
  // 서로 조금이라도 겹치면 그 변형은 쓰지 않는다.
  function textProblems(markup) {
    const body = root.document && root.document.body;
    if (!body) return 0;
    let count = 0;
    for (const width of [330, 470]) {
      const probe = root.document.createElement("div");
      probe.setAttribute("aria-hidden", "true");
      probe.style.cssText = `position:absolute;left:-10000px;top:0;width:${width}px;visibility:hidden;pointer-events:none`;
      probe.className = "question-item";
      probe.innerHTML = `<div class="question-prompt">${markup}</div>`;
      body.appendChild(probe);
      try {
        for (const svg of probe.querySelectorAll("svg")) {
          if (svg.parentElement && svg.parentElement.closest("svg")) continue;
          const frame = svg.getBoundingClientRect();
          const boxes = [...svg.querySelectorAll("text")].filter(node => node.textContent.trim()).map(node => node.getBoundingClientRect()).filter(box => box.width);
          for (const box of boxes) if (box.left < frame.left + 1 || box.right > frame.right - 1 || box.top < frame.top + 1 || box.bottom > frame.bottom - 1) count += 1;
          for (let i = 0; i < boxes.length; i += 1) for (let j = i + 1; j < boxes.length; j += 1) {
            const one = boxes[i], two = boxes[j];
            // 웹폰트가 아직 다 불러와지기 전에는 글자가 더 좁게 재지므로, 2px 안으로 닿은 글자도 겹침으로 본다.
            if (Math.min(one.right, two.right) - Math.max(one.left, two.left) > -2 && Math.min(one.bottom, two.bottom) - Math.max(one.top, two.top) > -2) count += 1;
          }
        }
      } finally {
        probe.remove();
      }
    }
    return count;
  }

  function vary(type, question, seed, difficulty, variant) {
    if (!question || typeof question !== "object") return question;
    if (question.sourceExact === true) return question;
    if (type.generationMode === "fixed-verified-pool" && Number(question.verifiedPoolIndex ?? variant) === 0) return question;
    const words = `${plain(question.prompt)} ${plain(question.solution)} ${plain(question.answer)}`;
    const options = allowedTransforms(words);
    if (!options.length) return question;
    // 문항마다 정해진 순서로 허용된 변형을 차례로 시도해, 원래 그림보다 글자 문제가 늘지 않는 첫 변형을 쓴다.
    const start = hash(`${type.id}|${seed}|${difficulty}|${variant}|${question.verifiedPoolIndex ?? ""}`) % options.length;
    // 원래 그림에서 이미 글자가 맞닿거나 겹쳐 있으면(예: 4-2-u6-t3-6 "4cm"와 "➡") 뒤집었을 때 글자 크기 차이로
    // 겹침이 커질 수 있으므로 그 그림은 바꾸지 않는다.
    const baseline = textProblems(question.prompt);
    if (baseline > 0) return question;
    for (let step = 0; step < options.length; step += 1) {
      const transform = options[(start + step) % options.length];
      const prompt = applyToMarkup(question.prompt, transform, null);
      if (!prompt.boxes.length) return question;
      if (textProblems(prompt.html) > baseline) continue;
      const next = { ...question, prompt: prompt.html, figureVariety: transform.name };
      if (question.answerVisual) next.answerVisual = applyToMarkup(question.answerVisual, transform, prompt.boxes).html;
      return next;
    }
    return question;
  }

  const previousGenerate = generators.generate.bind(generators);
  generators.generate = function (type, rank, difficulty, seed, variant) {
    const result = previousGenerate(type, rank, difficulty, seed, variant);
    if (!type || !SCOPE.test(String(type.id || ""))) return result;
    try {
      return Array.isArray(result) ? result.map(item => vary(type, item, seed, difficulty, variant)) : vary(type, result, seed, difficulty, variant);
    } catch (error) {
      return result;
    }
  };
  root.HSE_FIGURE_VARIETY = { scope: SCOPE, transforms: TRANSFORMS.map(t => t.name), allowedTransforms };
})(typeof window !== "undefined" ? window : globalThis);
