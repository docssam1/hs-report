// 4-1 실력 4단원 확인학습 70번: 겹친 삼각형의 각을 원문·답지와 대조.
(() => {
  "use strict";
  const semester = window.HSE_CURRICULUM?.semesters.find(x => x.id === "4-1");
  const engine = window.HSE_GENERATORS;
  const unit = semester?.units.find(x => x.book === "silryeok" && x.number === 2);
  if (!unit || !engine) return;
  let group = unit.subunits.find(x => x.name === "확인학습");
  if (!group) {
    group = { id: `${unit.id}-practice`, number: unit.subunits.length + 1, name: "확인학습", types: [] };
    unit.subunits.push(group);
  }

  const id = "4-1s-u2-practice-70-original";
  if (group.types.some(x => x.id === id)) return;

  const intersect = (p, angleP, q, angleQ) => {
    const u = [Math.cos(angleP), Math.sin(angleP)], v = [Math.cos(angleQ), Math.sin(angleQ)];
    const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
    const d = [q[0] - p[0], q[1] - p[1]];
    const t = cross(d, v) / cross(u, v);
    return [p[0] + t * u[0], p[1] + t * u[1]];
  };
  const point = (origin, angle, radius) => [origin[0] + radius * Math.cos(angle), origin[1] + radius * Math.sin(angle)];
  const makeAngle = (origin, a, b, label, radius = 14, labelRadius = radius + 15) => {
    let from = Math.atan2(a[1] - origin[1], a[0] - origin[0]);
    let to = Math.atan2(b[1] - origin[1], b[0] - origin[0]);
    let sweep = (to - from + Math.PI * 2) % (Math.PI * 2);
    if (sweep > Math.PI) { [from, to] = [to, from]; sweep = Math.PI * 2 - sweep; }
    const mid = from + sweep / 2, tw = [...String(label)].reduce((n, ch) => n + (/[0-9]/.test(ch) ? 0.56 : ch === "°" ? 0.42 : 1), 0) * 12, th = 10.3;
    const fit = Math.max(...[from, to].map(t => tw / 2 * Math.abs(Math.sin(t)) + th / 2 * Math.abs(Math.cos(t)) + 2)) / Math.sin(sweep / 2);
    const ext = tw / 2 * Math.abs(Math.cos(mid)) + th / 2 * Math.abs(Math.sin(mid));
    const dist = Math.max(labelRadius, fit), rr = Math.max(radius, dist - ext - 2.5);
    const s = point(origin, from, rr), e = point(origin, to, rr);
    const at = point(origin, mid, dist);
    return `<path d="M${s[0].toFixed(1)} ${s[1].toFixed(1)}A${rr.toFixed(1)} ${rr.toFixed(1)} 0 0 1 ${e[0].toFixed(1)} ${e[1].toFixed(1)}" fill="none" stroke="#222" stroke-width="1.1"/><text x="${at[0].toFixed(1)}" y="${at[1].toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="12" fill="#222">${label}</text>`;
  };

  const L0 = [70, 0], C0 = [160, 0], R0 = [250, 0];
  const B0 = intersect(L0, 45 * Math.PI / 180, C0, 70 * Math.PI / 180);
  const A0 = intersect(C0, 135 * Math.PI / 180, R0, 150 * Math.PI / 180);
  const screen = ([x, y]) => [x, 230 - y];
  const [L, C, R, B, A] = [L0, C0, R0, B0, A0].map(screen);
  const polygonOne = `M${L.join(" ")}L${B.join(" ")}L${C.join(" ")}Z`;
  const polygonTwo = `M${A.join(" ")}L${C.join(" ")}L${R.join(" ")}Z`;
  const svg = `<svg width="320" height="260" viewBox="0 0 320 260" role="img" aria-label="삼각형 두 개가 겹친 도형. 왼쪽 밑각 45도, 위쪽 각 25도, 왼쪽 끝 각 15도, 오른쪽 밑각 30도이며 가운데 각 ㄱ을 구한다." style="display:block;width:min(100%,320px);height:auto;margin:8px auto"><path d="${polygonOne}" fill="none" stroke="#222" stroke-width="1.7" stroke-linejoin="round"/><path d="${polygonTwo}" fill="none" stroke="#222" stroke-width="1.7" stroke-linejoin="round"/>${makeAngle(L, C, B, "45°")}${makeAngle(B, L, C, "25°")}${makeAngle(A, C, R, "15°")}${makeAngle(R, C, A, "30°")}${makeAngle(C, A, B, "㉠", 17, 33)}</svg>`;
  const original = {
    prompt: `다음 도형에서 각 ㉠의 크기를 구하여라.<br>${svg}`,
    answer: "65°",
    solution: "삼각형 ACR에서 ∠ACR=180°−15°−30°=135°입니다. 삼각형 LBC에서 ∠LCB=180°−45°−25°=110°입니다. 한 직선 위에서 ∠LCB와 ∠ACR을 더하면 가운데 각 ㉠이 한 번 더해지고 나머지 두 각의 합은 180°이므로 ㉠=110°+135°−180°=65°입니다."
  };
  const type = {
    id, number: 70, typeNumber: 70, book: "silryeok", sourceTier: "silryeok",
    name: "겹친 삼각형의 가운데 각 구하기", label: "겹친 삼각형의 가운데 각 구하기",
    sourceItemId: id, sourceItemLabel: "확인학습 70번", sourceSection: "practice",
    sourcePdfPage: 95, sourcePrintedPage: 95, sourceVerified: true, publisherKeyVerified: true,
    sourceMeta: {
      answerPdfPage: 30, questionNumber: 70,
      matchBasis: "4-1 실력 본책 PDF p.95의 15°·25°·45°·30°가 표시된 겹친 삼각형과 답지 PDF p.30의 65° 직접 대조"
    },
    generatorKey: "silryeok41U4Practice70", generationMode: "fixed-verified-pool",
    implementationStatus: "fixed-verified-pool", reviewLocked: false,
    reviewReason: "두 삼각형의 공통 밑변 쪽 각은 135°와 110°입니다. 두 각의 합에서 직선각 180°를 빼면 가운데 각은 65°입니다.",
    difficultyBand: 0, verifiedVariantCount: 1, verifiedVariantTarget: 1,
    sameForAllDifficulties: true, automaticGrading: true, answerVisualRequired: false,
    answerVisualStatus: "not-required", independentAnswerVerified: true
  };
  group.types.push(type);
  group.types.sort((a, b) => a.number - b.number);
  const oldKey = engine.generatorKey.bind(engine), oldGenerate = engine.generate.bind(engine);
  engine.generatorKey = candidate => candidate?.id === id ? type.generatorKey : oldKey(candidate);
  engine.generate = (candidate, ...args) => {
    if (candidate?.id !== id) return oldGenerate(candidate, ...args);
    return { ...original, typeId: id, sourceItemId: id, sourceExact: true,
      publisherAnswerVerified: true, officialAnswerVerified: true,
      independentAnswerVerified: true, generationMode: "fixed-verified-pool",
      verifiedPoolIndex: 0, verifiedVariantCount: 1, verifiedVariantTarget: 1 };
  };
})();
