/* 문항 그림 공용 도구 — 각 표시(각호 + 숫자)를 규칙대로 그린다.
   기준: GEOMETRY_VALIDATION.md 「각도 표시」, 스킬 gfield-textbook-design 2·4-3절.
   - 각호는 언제나 꼭짓점을 중심으로 두 변 사이에 그린다(뒤집힌 호가 나올 수 없게 방향을 한 가지로 고정).
   - 숫자·㉠은 그 각의 안쪽(이등분 방향)에서 두 변과 닿지 않는 가장 가까운 자리에 둔다.
     각이 좁으면 숫자가 변 사이에 들어갈 때까지 바깥으로 밀고, 호도 숫자 바로 밑으로 따라간다.
   - 글자는 stroke="none"·굵기 400으로 직접 적어, 그림 맨 위에 stroke가 걸려 있어도 번지지 않는다.
   - 표시마다 꼭짓점·시작 방향·끝 방향을 data-angle에 남긴다(figure-rules-audit.js의 A 검사).
   좌표: v = 화면 좌표 [x, y]. 방향 = 도(°), 오른쪽이 0, 반시계 방향이 +(수학 좌표). from → to 는 반시계 방향. */
(() => {
  "use strict";
  const INK = "#222";
  const rad = degrees => degrees * Math.PI / 180;
  const norm = degrees => ((degrees % 360) + 360) % 360;
  const fmt = value => String(Math.round(value * 10) / 10);
  const point = (v, radius, degrees) => [v[0] + radius * Math.cos(rad(degrees)), v[1] - radius * Math.sin(rad(degrees))];

  /* 글자 상자 크기 어림(숫자 0.56em, ° 0.42em, 한글·원문자 1em) */
  function textSize(label, font) {
    let width = 0;
    for (const ch of String(label)) {
      width += /[0-9]/.test(ch) ? 0.56 : ch === "°" ? 0.42 : /[A-Za-z]/.test(ch) ? 0.58 : /[.,·×+\-−=]/.test(ch) ? 0.5 : 1;
    }
    return { w: width * font, h: font * 0.86 };
  }

  /* (x, y)가 글자 상자의 한가운데가 되게 쓴다 */
  function text(x, y, label, { font = 11, anchor = "middle", id = "" } = {}) {
    return `<text x="${fmt(x)}" y="${fmt(y + font * 0.36)}" text-anchor="${anchor}" font-size="${font}" font-weight="400" fill="${INK}" stroke="none"${id ? ` data-angle-label="${id}"` : ""}>${label}</text>`;
  }

  function arcD(v, radius, from, to) {
    const span = norm(to - from) || 360, a = point(v, radius, from), b = point(v, radius, from + span);
    return `M${fmt(a[0])} ${fmt(a[1])}A${fmt(radius)} ${fmt(radius)} 0 ${span > 180 ? 1 : 0} 0 ${fmt(b[0])} ${fmt(b[1])}`;
  }

  /* 변(반직선) 두 개 사이에 글자 상자가 닿지 않고 들어가는 가장 가까운 거리 */
  function fitDistance(size, from, to, pad) {
    const span = norm(to - from) || 360, half = span / 2;
    if (half >= 90) return 0;
    const need = [from, from + span].map(degrees =>
      (size.w / 2) * Math.abs(Math.sin(rad(degrees))) + (size.h / 2) * Math.abs(Math.cos(rad(degrees))) + pad);
    return Math.max(...need) / Math.sin(rad(half));
  }

  function arrowHead(v, radius, degrees, forward, size) {
    const tip = point(v, radius, degrees);
    /* 호를 따라가는 방향(화면 좌표). forward=true 는 반시계 방향 끝 */
    const t = forward ? [-Math.sin(rad(degrees)), -Math.cos(rad(degrees))] : [Math.sin(rad(degrees)), Math.cos(rad(degrees))];
    const wing = turn => {
      const c = Math.cos(rad(turn)), s = Math.sin(rad(turn));
      return [tip[0] - size * (t[0] * c - t[1] * s), tip[1] - size * (t[0] * s + t[1] * c)];
    };
    const a = wing(26), b = wing(-26);
    return `M${fmt(a[0])} ${fmt(a[1])}L${fmt(tip[0])} ${fmt(tip[1])}L${fmt(b[0])} ${fmt(b[1])}`;
  }

  /* 각 표시 하나.
     v 꼭짓점, from·to 두 변의 방향(반시계), label 숫자나 ㉠,
     r 호 반지름(안 주면 자동), mode "beyond"(호 바깥쪽에 숫자) | "inside"(꼭짓점과 호 사이에 숫자),
     within [from, to] 숫자를 넣을 좁은 구간(각 안에 다른 선이 지나갈 때),
     labelAt [x, y] 숫자 자리를 직접 줄 때(각 밖에 쓸 때는 leader: true 로 이음선),
     minD 숫자를 꼭짓점에서 이만큼은 떨어뜨린다(다른 호 바깥에 쓸 때),
     arrows 호 양 끝 화살표(원본이 그럴 때만), arc false 면 호 없이 숫자만. */
  function angleMark({ v, from, to, label = "", font = 11, r = null, mode = "beyond", within = null, labelAt = null,
    leader = false, arrows = false, arc = true, gap = 2.5, pad = 2, minR = 13, minD = 0, width = 0.9 } = {}) {
    const span = norm(to - from) || 360;
    const size = textSize(label, font);
    const sector = within || [from, from + span];
    const sectorSpan = norm(sector[1] - sector[0]) || 360, mid = sector[0] + sectorSpan / 2;
    const dir = [Math.cos(rad(mid)), -Math.sin(rad(mid))];
    const ext = (size.w / 2) * Math.abs(dir[0]) + (size.h / 2) * Math.abs(dir[1]);
    const fit = label ? fitDistance(size, sector[0], sector[1], pad) : 0;
    let radius = r, distance = 0;
    if (!label || labelAt) radius = radius ?? 16;
    else if (mode === "inside") {
      distance = Math.max(fit, ext + 5);
      radius = Math.max(radius ?? 0, distance + ext + gap);
    } else {
      const base = radius ?? Math.max(minR, 16);
      distance = Math.max(base + gap + ext, fit, minD);
      radius = radius ?? Math.max(base, distance - ext - gap);
    }
    const id = [v[0], v[1], norm(from), norm(from + span)].map(fmt).join("_");
    const spec = `{"id":"${id}","vx":${fmt(v[0])},"vy":${fmt(v[1])},"from":${fmt(norm(from))},"to":${fmt(norm(from) + span)}${labelAt ? ',"out":true' : ""}}`;
    const stroke = `fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;
    let out = "";
    if (arc) {
      out += `<path d="${arcD(v, radius, from, from + span)}" ${stroke} data-angle='${spec}'/>`;
      if (arrows) out += `<path d="${arrowHead(v, radius, from, false, 4.2)}${arrowHead(v, radius, from + span, true, 4.2)}" ${stroke}/>`;
    }
    if (label) {
      const at = labelAt || [v[0] + distance * dir[0], v[1] + distance * dir[1]];
      if (labelAt && leader) {
        const start = point(v, radius + 1.5, from + span / 2), dx = start[0] - at[0], dy = start[1] - at[1], length = Math.hypot(dx, dy) || 1;
        const reach = Math.min(size.w / 2 / (Math.abs(dx) / length || 1e-9), size.h / 2 / (Math.abs(dy) / length || 1e-9)) + 1.5;
        if (length > reach + 3) out += `<path d="M${fmt(at[0] + dx / length * reach)} ${fmt(at[1] + dy / length * reach)}L${fmt(start[0])} ${fmt(start[1])}" fill="none" stroke="${INK}" stroke-width=".7" stroke-linecap="round"/>`;
      }
      out += text(at[0], at[1], label, { font, id });
    }
    return out;
  }

  /* 직각 표시: 두 변 방향 a, b 사이의 작은 네모 */
  function rightMark({ v, a, b, size = 9, width = 0.9 }) {
    const p1 = point(v, size, a), p3 = point(v, size, b), p2 = [p1[0] + p3[0] - v[0], p1[1] + p3[1] - v[1]];
    return `<path d="M${fmt(p1[0])} ${fmt(p1[1])}L${fmt(p2[0])} ${fmt(p2[1])}L${fmt(p3[0])} ${fmt(p3[1])}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linejoin="miter"/>`;
  }

  /* 반직선 끝(또는 점) 이름: 방향 degrees 쪽으로 off 만큼 떨어진 곳에 쓴다 */
  function pointLabel(p, degrees, label, { off = 11, font = 12 } = {}) {
    const at = point(p, off, degrees);
    return text(at[0], at[1], label, { font });
  }

  window.HSE_FIGURE_KIT = { angleMark, rightMark, pointLabel, text, textSize, point, arcD, fitDistance, norm, fmt };
})();
