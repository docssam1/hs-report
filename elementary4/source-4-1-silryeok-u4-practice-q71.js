// 4-1 실력 4단원 확인학습 71번: 원문 오목사각형을 각의 합으로 검산.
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

  const id = "4-1s-u2-practice-71-original";
  if (group.types.some(x => x.id === id)) return;

  const type = {
    id, number: 71, typeNumber: 71, book: "silryeok", sourceTier: "silryeok",
    name: "오목한 사각형에서 각 ㄱㄴㄷ 구하기", label: "오목한 사각형에서 각 ㄱㄴㄷ 구하기",
    sourceItemId: id, sourceItemLabel: "확인학습 71번", sourceSection: "practice",
    sourcePdfPage: 95, sourcePrintedPage: 95, sourceVerified: true, publisherKeyVerified: true,
    sourceMeta: {
      answerPdfPage: 30, questionNumber: 71,
      matchBasis: "4-1 실력 본책 PDF p.95의 점 ㄱ~ㅁ 그림(45°·110°·25°) 및 답지 PDF p.30의 40° 직접 대조"
    },
    generatorKey: "silryeok41U4Practice71", generationMode: "fixed-verified-pool",
    implementationStatus: "fixed-verified-pool", reviewLocked: false,
    reviewReason: "점 ㄱ은 선분 ㄴㅁ 위, 점 ㄹ은 선분 ㄱㄷ 위의 점입니다. 각 ㅁㄹㄱ=70°, 각 ㅁㄱㄹ=65°, 각 ㄴㄱㄷ=115°이므로 각 ㄱㄴㄷ=180°−115°−25°=40°입니다.",
    difficultyBand: 0, verifiedVariantCount: 1, verifiedVariantTarget: 1,
    sameForAllDifficulties: true, automaticGrading: true, answerVisualRequired: false,
    answerVisualStatus: "not-required", independentAnswerVerified: true
  };

  /* 원본 95쪽 71번: ㅁ에서 45°, ㄹ에서 110°, ㄷ에서 25°. 좌표는 각의 크기대로 계산한 값. */
  const figure = () => {
    const K = window.HSE_FIGURE_KIT, D2R = Math.PI / 180;
    const n = [26, 200], d = [303, 200];
    const meet = (p, a, q, b) => { const u = [Math.cos(a * D2R), -Math.sin(a * D2R)], v = [Math.cos(b * D2R), -Math.sin(b * D2R)], t = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]); return [Math.round((p[0] + t * u[0]) * 10) / 10, Math.round((p[1] + t * u[1]) * 10) / 10]; };
    const g = meet(n, 40, d, 155), m = [Math.round((n[0] + 282 * Math.cos(40 * D2R)) * 10) / 10, Math.round((n[1] - 282 * Math.sin(40 * D2R)) * 10) / 10], r = meet(m, 265, d, 155);
    const line = list => `<path d="${list.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join("")}" fill="none" stroke="#222" stroke-width="1.3" stroke-linejoin="round"/>`;
    return `<svg viewBox="0 0 330 222" role="img" aria-label="선분 ㄴㅁ 위의 점 ㄱ에서 점 ㄷ까지 선분을 긋고 그 위의 점 ㄹ과 점 ㅁ을 이은 그림. 각 ㅁ은 45도, 점 ㄹ의 각은 110도, 각 ㄷ은 25도이며 각 ㄱㄴㄷ을 구한다." style="display:block;width:min(100%,330px);height:auto;margin:8px auto">${line([n, m, r])}${line([g, d])}${line([d, n])}`
      + K.angleMark({ v: m, from: 220, to: 265, label: "45°", font: 13, r: 19 })
      + K.angleMark({ v: r, from: 335, to: 445, label: "110°", font: 13, r: 17 })
      + K.angleMark({ v: d, from: 155, to: 180, label: "25°", font: 13, r: 31, mode: "inside" })
      + K.angleMark({ v: n, from: 0, to: 40, r: 26 })
      + K.pointLabel(m, 70, "ㅁ") + K.pointLabel(g, 130, "ㄱ") + K.pointLabel(n, 205, "ㄴ") + K.pointLabel(d, -25, "ㄷ") + K.pointLabel(r, 120, "ㄹ", { off: 15 })
      + `</svg>`;
  };
  const original = {
    prompt: `다음 도형에서 각 ㄱㄴㄷ의 크기는 몇 도인가?<br>${figure()}`,
    answer: "40°",
    solution: "선분 ㄱㄷ은 곧은 선이므로 각 ㅁㄹㄱ=180°−110°=70°입니다. 삼각형 ㅁㄱㄹ에서 각 ㅁㄱㄹ=180°−45°−70°=65°입니다. 선분 ㄴㅁ도 곧은 선이므로 각 ㄴㄱㄷ=180°−65°=115°입니다. 따라서 삼각형 ㄱㄴㄷ에서 각 ㄱㄴㄷ=180°−115°−25°=40°입니다."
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
