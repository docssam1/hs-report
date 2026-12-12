// 4-1 실력 4단원 확인학습 77번: 맞꼭지각과 사각형 내각의 합으로 검산.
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
  const id = "4-1s-u2-practice-77-original";
  if (group.types.some(x => x.id === id)) return;
  const type = {
    id, number: 77, typeNumber: 77, book: "silryeok", sourceTier: "silryeok",
    name: "삼각형과 사각형에서 각 구하기", label: "삼각형과 사각형에서 각 구하기",
    sourceItemId: id, sourceItemLabel: "확인학습 77번", sourceSection: "practice",
    sourcePdfPage: 96, sourcePrintedPage: 96, sourceVerified: true, publisherKeyVerified: true,
    sourceMeta: {
      answerPdfPage: 31, questionNumber: 77,
      matchBasis: "4-1 실력 본책 PDF p.96의 두 경계각 60°·70°와 오른쪽 삼각형의 40°·50° 및 답지 PDF p.31의 40° 직접 대조"
    },
    generatorKey: "silryeok41U4Practice77", generationMode: "fixed-verified-pool",
    implementationStatus: "fixed-verified-pool", reviewLocked: false,
    reviewReason: "오른쪽 삼각형의 나머지 각은 180°−40°−50°=90°입니다. 이 각과 사각형의 두 보각 120°, 110°를 이용하면 왼쪽 각은 360°−120°−90°−110°=40°입니다.",
    difficultyBand: 0, verifiedVariantCount: 1, verifiedVariantTarget: 1,
    sameForAllDifficulties: true, automaticGrading: true, answerVisualRequired: false,
    answerVisualStatus: "not-required", independentAnswerVerified: true
  };
  /* 원본 96쪽 77번: □는 왼쪽 꼭짓점의 각 안에 있다. 좌표는 각의 크기대로 계산한 값. */
  const figure = () => {
    const K = window.HSE_FIGURE_KIT, D2R = Math.PI / 180;
    const round = v => Math.round(v * 10) / 10;
    const go = (p, deg, len) => [round(p[0] + len * Math.cos(deg * D2R)), round(p[1] - len * Math.sin(deg * D2R))];
    const meet = (p, a, q, b) => { const u = [Math.cos(a * D2R), -Math.sin(a * D2R)], v = [Math.cos(b * D2R), -Math.sin(b * D2R)], t = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]); return [round(p[0] + t * u[0]), round(p[1] + t * u[1])]; };
    const o = [16, 118], a = go(o, 20, 236), b = go(o, -20, 255), x = meet(a, -40, b, 50);
    const c = [round(x[0] + 66), round(x[1] - 66 * Math.tan(50 * D2R))], d = [c[0], round(x[1] + 66 * Math.tan(40 * D2R))];
    const ea = go(a, 20, 62), eb = go(b, -20, 62);
    const line = list => `<path d="${list.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join("")}" fill="none" stroke="#222" stroke-width="1.3" stroke-linejoin="round"/>`;
    return `<svg viewBox="0 0 ${Math.ceil(c[0] + 16)} 232" role="img" aria-label="왼쪽 꼭짓점의 각이 □인 사각형과 오른쪽 삼각형이 맞닿은 그림. 두 연장선의 각은 60도와 70도, 오른쪽 삼각형의 두 각은 40도와 50도" style="display:block;width:min(100%,${Math.ceil(c[0] + 16)}px);height:auto;margin:8px auto">${line([ea, o, eb])}${line([a, d, c, b])}`
      + K.angleMark({ v: a, from: 320, to: 380, label: "60°", font: 13, r: 17 })
      + K.angleMark({ v: b, from: 340, to: 410, label: "70°", font: 13, r: 17 })
      + K.angleMark({ v: c, from: 230, to: 270, label: "40°", font: 12, r: 33, mode: "inside" })
      + K.angleMark({ v: d, from: 90, to: 140, label: "50°", font: 12, r: 31, mode: "inside" })
      + K.angleMark({ v: o, from: 340, to: 380, label: "□", font: 19, r: 38 })
      + `</svg>`;
  };
  const original = {
    prompt: `다음 그림에서 □ 안의 값은 몇 도인가?<br>${figure()}`,
    answer: "40°",
    solution: "오른쪽 삼각형의 세 각의 합은 180°이므로 두 사선이 이루는 각은 180°−40°−50°=90°입니다. 사각형에서 위쪽 표시각 60°와 이루는 안쪽각은 180°−60°=120°, 아래쪽 안쪽각은 180°−70°=110°입니다. 사각형의 내각의 합은 360°이므로 □=360°−120°−90°−110°=40°입니다."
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
