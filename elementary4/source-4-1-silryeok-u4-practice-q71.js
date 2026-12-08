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
      matchBasis: "4-1 실력 본책 PDF p.95의 45°·110°·25° 오목사각형 및 답지 PDF p.30의 40° 직접 대조"
    },
    generatorKey: "silryeok41U4Practice71", generationMode: "fixed-verified-pool",
    implementationStatus: "fixed-verified-pool", reviewLocked: false,
    reviewReason: "오목한 꼭짓점의 바깥 작은 각이 110°이므로 안쪽각은 250°입니다. 사각형 내각의 합 360°에서 45°와 250°, 25°를 빼면 ∠ㄱㄴㄷ=40°입니다.",
    difficultyBand: 0, verifiedVariantCount: 1, verifiedVariantTarget: 1,
    sameForAllDifficulties: true, automaticGrading: true, answerVisualRequired: false,
    answerVisualStatus: "not-required", independentAnswerVerified: true
  };

  const original = {
    prompt: `다음 도형에서 ∠ㄱㄴㄷ의 크기는 몇 도인가?<br><svg width="330" height="235" viewBox="0 0 330 235" role="img" aria-label="오목한 사각형 ㄴㄱㄹㄷ. ㄱ의 각은 45도, 오목한 ㄹ에서 바깥 작은 각은 110도, ㄷ의 각은 25도이며 ㄴ의 각을 구한다." style="display:block;width:min(100%,330px);height:auto;margin:8px auto"><path d="M35 195L234 28L221.8 167.5L280.7 195Z" fill="none" stroke="#222" stroke-width="1.7" stroke-linejoin="round"/><text x="240" y="22" text-anchor="middle" font-size="13" fill="#222">ㄱ</text><text x="21" y="207" text-anchor="middle" font-size="13" fill="#222">ㄴ</text><text x="294" y="207" text-anchor="middle" font-size="13" fill="#222">ㄷ</text><text x="208" y="183" text-anchor="middle" font-size="13" fill="#222">ㄹ</text><path d="M53 195A18 18 0 0 0 48.8 183.4" fill="none" stroke="#222" stroke-width="1.1"/><path d="M232.3 47.9A20 20 0 0 1 218.7 40.9" fill="none" stroke="#222" stroke-width="1.1"/><text x="219.7" y="59.9" text-anchor="middle" font-size="12" fill="#222">45°</text><path d="M244.3 195A36.4 36.4 0 0 1 247.7 179.6" fill="none" stroke="#222" stroke-width="1.1"/><text x="232.9" y="188.7" text-anchor="middle" font-size="12" fill="#222">25°</text><path d="M224.4 142.6A25 25 0 0 1 244.5 177.8" fill="none" stroke="#222" stroke-width="1.1"/><text x="247" y="145" font-size="12" fill="#222">110°</text></svg>`,
    answer: "40°",
    solution: "오목한 꼭짓점 ㄹ의 바깥 작은 각이 110°이므로 ㄹ의 안쪽각은 360°−110°=250°입니다. 사각형의 네 내각의 합은 360°이므로 ∠ㄱㄴㄷ=360°−45°−250°−25°=40°입니다."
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
