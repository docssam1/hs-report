// 4-1 실력 4단원 확인학습: 원문·답지 대조 후 독립 계산한 유형만 등록한다.
(() => {
  "use strict";
  const semester = window.HSE_CURRICULUM?.semesters.find(x => x.id === "4-1");
  const engine = window.HSE_GENERATORS;
  const unit = semester?.units.find(x => x.book === "silryeok" && x.number === 2);
  if (!unit || !engine || unit.subunits.some(group => group.types.some(x => x.id === "4-1s-u2-practice-65-original"))) return;

  const intersect = (a, angleA, c, angleC) => {
    const u = [Math.cos(angleA * Math.PI / 180), -Math.sin(angleA * Math.PI / 180)];
    const v = [Math.cos(angleC * Math.PI / 180), -Math.sin(angleC * Math.PI / 180)];
    const cross = (p, q) => p[0] * q[1] - p[1] * q[0];
    const d = [c[0] - a[0], c[1] - a[1]];
    const t = cross(d, v) / cross(u, v);
    return [a[0] + t * u[0], a[1] + t * u[1]];
  };
  const pointOn = (origin, angle, radius) => {
    const r = angle * Math.PI / 180;
    return [origin[0] + radius * Math.cos(r), origin[1] + radius * Math.sin(r)];
  };
  /* 각 안쪽(이등분 방향)에서 두 변에 닿지 않는 가장 가까운 자리에 숫자를 두고, 호도 숫자 밑으로 따라간다 */
  const arc = (o, from, to, radius, text = "") => {
    const sweep = ((to - from) % 360 + 360) % 360, mid = from + sweep / 2, rad = x => x * Math.PI / 180;
    const w = [...text].reduce((n, ch) => n + (/[0-9]/.test(ch) ? 0.56 : ch === "°" ? 0.42 : 1), 0) * 12, h = 10.3;
    const fit = sweep >= 180 ? 0 : Math.max(...[from, to].map(t => w / 2 * Math.abs(Math.sin(rad(t))) + h / 2 * Math.abs(Math.cos(rad(t))) + 2)) / Math.sin(rad(sweep / 2));
    const ext = w / 2 * Math.abs(Math.cos(rad(mid))) + h / 2 * Math.abs(Math.sin(rad(mid)));
    const dist = Math.max(radius + 13, fit), r = Math.max(radius, dist - ext - 2.5);
    const a = pointOn(o, from, r), b = pointOn(o, to, r), label = pointOn(o, mid, dist);
    return `<path d="M${a[0]} ${a[1]} A${r} ${r} 0 ${sweep > 180 ? 1 : 0} 1 ${b[0]} ${b[1]}" fill="none" stroke="#222" stroke-width="1.1"/><text x="${label[0]}" y="${label[1]}" text-anchor="middle" dominant-baseline="central" font-size="12">${text}</text>`;
  };
  const make = ({ left, right }) => {
    const a = [30, 190], b = [145, 75], c = [260, 190];
    const d = intersect(a, 45 - left, c, 135 + right);
    const da = Math.atan2(a[1] - d[1], a[0] - d[0]) * 180 / Math.PI;
    const dc = Math.atan2(c[1] - d[1], c[0] - d[0]) * 180 / Math.PI;
    const smallStart = Math.min(da, dc), smallEnd = Math.max(da, dc);
    const A = arc(a, 360 - 45, 360 - (45 - left), 14, `${left}°`);
    const C = arc(c, 360 - (135 + right), 360 - 135, 14, `${right}°`);
    const D = arc(d, smallStart, smallEnd, 19, "㉠");
    const coords = [a, b, c, d].map(p => p.join(",")).join(" ");
    const answer = left + 90 + right;
    return {
      prompt: `다음 도형에서 ㉠은 몇 도인지 구하여라.<br><svg viewBox="0 0 290 235" role="img" aria-label="30도와 25도, 직각이 표시된 오목한 사각형에서 오목한 꼭짓점 바깥의 작은 각을 구하는 그림" style="display:block;width:min(100%,300px);height:auto;margin:8px auto"><polygon points="${coords}" fill="none" stroke="#222" stroke-width="1.7" stroke-linejoin="round"/>${A}${C}${D}<path d="M${b[0]-8} ${b[1]+8} l8 8 l8 -8" fill="none" stroke="#222" stroke-width="1.1"/></svg>`,
      answer: `${answer}°`,
      solution: `오목한 사각형의 네 안쪽각의 합은 360°입니다. 오목한 꼭짓점의 큰 안쪽각은 360°−(${left}°+90°+${right}°)=${360-answer}°입니다. 그림의 ㉠은 그 큰 안쪽각과 한 바퀴를 이루는 작은 각이므로 360°−${360-answer}°=${answer}°입니다.`
    };
  };
  const variants = [{ left: 30, right: 25 }, { left: 25, right: 30 }, { left: 28, right: 24 }, { left: 32, right: 27 }];
  const pools = variants.map(make);
  const id = "4-1s-u2-practice-65-original";
  const type = {
    id, number: 65, typeNumber: 65, book: "silryeok", sourceTier: "silryeok",
    name: "오목한 사각형에서 꼭짓점 바깥각 구하기", label: "오목한 사각형에서 꼭짓점 바깥각 구하기",
    sourceItemId: id, sourceItemLabel: "확인학습 65번", sourceSection: "practice",
    sourcePdfPage: 95, sourcePrintedPage: 95, sourceVerified: true, publisherKeyVerified: true,
    sourceMeta: { answerPdfPage: 30, questionNumber: 65, matchBasis: "실력 본책 PDF p.95와 답지 PDF p.30의 도형·번호 직접 대조" },
    generatorKey: "silryeok41U4Practice", generationMode: "fixed-verified-pool",
    implementationStatus: "fixed-verified-pool", reviewLocked: false,
    reviewReason: "원문은 30°, 직각, 25°가 표시된 오목한 사각형입니다. 큰 안쪽각 215°를 구한 뒤 그림의 작은 바깥각 ㉠=145°를 독립 계산해 답지와 대조했습니다.",
    difficultyBand: 0, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
    sameForAllDifficulties: true, automaticGrading: true, answerVisualRequired: false,
    answerVisualStatus: "not-required", independentAnswerVerified: true
  };
  { const group = unit.subunits.find(x => x.name === "확인학습"); if (group) group.types.push(type); else unit.subunits.push({ id: `${unit.id}-practice`, number: unit.subunits.length + 1, name: "확인학습", types: [type] }); }
  const oldKey = engine.generatorKey.bind(engine), oldGenerate = engine.generate.bind(engine);
  engine.generatorKey = candidate => candidate?.id === id ? type.generatorKey : oldKey(candidate);
  engine.generate = (candidate, ...args) => {
    if (candidate?.id !== id) return oldGenerate(candidate, ...args);
    const index = ((Number(args[3]) || 0) % pools.length + pools.length) % pools.length;
    return { ...pools[index], typeId: id, sourceItemId: id, sourceExact: index === 0,
      publisherAnswerVerified: index === 0, officialAnswerVerified: index === 0,
      independentAnswerVerified: true, generationMode: "fixed-verified-pool",
      verifiedPoolIndex: index, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length };
  };
})();
