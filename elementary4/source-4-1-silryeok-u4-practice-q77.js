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
  const original = {
    prompt: `다음 그림에서 □ 안의 값은 몇 도인가?<br><svg width="410" height="245" viewBox="0 0 410 245" role="img" aria-label="왼쪽 꼭짓점에서 시작하는 사각형의 위쪽과 아래쪽 꼭짓점에 바깥각 60도와 70도가 표시되어 있다. 오른쪽에서 두 대각선이 교차하며, 교차각의 맞꼭지각인 작은 삼각형 두 각은 40도와 50도이다." style="display:block;width:min(100%,410px);height:auto;margin:8px auto"><path d="M34 132L236 76L300 130L236 206Z" fill="none" stroke="#222" stroke-width="1.8" stroke-linejoin="round"/><path d="M236 76L300 130L380 35M236 206L300 130L380 197M380 35L380 197" fill="none" stroke="#222" stroke-width="1.8" stroke-linejoin="round"/><path d="M236 76L260 69M236 206L260 213" fill="none" stroke="#222" stroke-width="1.4"/><path d="M247 72A22 22 0 0 0 257 86" fill="none" stroke="#222" stroke-width="1.2"/><text x="261" y="83" font-size="13" fill="#222">60°</text><path d="M247 210A22 22 0 0 1 257 196" fill="none" stroke="#222" stroke-width="1.2"/><text x="261" y="207" font-size="13" fill="#222">70°</text><path d="M380 60.7A25.7 25.7 0 0 1 363.4 54.7M367.4 186.4A16.5 16.5 0 0 1 380 180.5" fill="none" stroke="#222" stroke-width="1.2"/><text x="367.6" y="73.3" text-anchor="middle" font-size="12" fill="#222">40°</text><text x="368.1" y="175.7" text-anchor="middle" font-size="12" fill="#222">50°</text><path d="M40 132A22 22 0 0 1 45 124" fill="none" stroke="#222" stroke-width="1.2"/><text x="10" y="138" font-size="16" fill="#222">□</text></svg>`,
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
