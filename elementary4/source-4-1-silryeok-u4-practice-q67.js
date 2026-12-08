// 4-1 실력 4단원 확인학습 67번: 원문·답지 대조 및 외각 합으로 검증.
(() => {
  "use strict";
  const semester = window.HSE_CURRICULUM?.semesters.find(x => x.id === "4-1");
  const engine = window.HSE_GENERATORS;
  const unit = semester?.units.find(x => x.book === "silryeok" && x.number === 2);
  const group = unit?.subunits.find(x => x.name === "확인학습");
  if (!group || !engine || group.types.some(x => x.id === "4-1s-u2-practice-67-original")) return;

  const make = known => {
    const answer = 360 - known;
    const points = [[62, 65], [182, 65], [250, 112], [210, 190], [62, 190]];
    const at = (index, length, angle) => {
      const [x, y] = points[index];
      return [x + length * Math.cos(angle), y + length * Math.sin(angle)];
    };
    const external = index => {
      const previous = points[(index + points.length - 1) % points.length];
      const current = points[index], next = points[(index + 1) % points.length];
      const incoming = Math.atan2(current[1] - previous[1], current[0] - previous[0]);
      const outgoing = Math.atan2(next[1] - current[1], next[0] - current[0]);
      const sweep = (outgoing - incoming + Math.PI * 2) % (Math.PI * 2);
      const [sx, sy] = at(index, 15, incoming), [ex, ey] = at(index, 15, outgoing);
      const [mx, my] = at(index, 37, incoming + sweep / 2);
      const [lx, ly] = at(index, 28, incoming);
      const [rx, ry] = at(index, 28, outgoing);
      return `<path d="M${current[0]} ${current[1]}L${lx} ${ly} M${current[0]} ${current[1]}L${rx} ${ry} M${sx} ${sy}A15 15 0 0 1 ${ex} ${ey}" fill="none" stroke="#222" stroke-width="1.1"/><text x="${mx}" y="${my}" font-size="13" text-anchor="middle" dominant-baseline="central" fill="#222">${["", "㉠", "㉡", "㉢", "㉣"][index]}</text>`;
    };
    const [ax, ay] = points[0];
    const rightAngle = `<path d="M${ax} ${ay - 13}L${ax + 12} ${ay - 13}L${ax + 12} ${ay}" fill="none" stroke="#222" stroke-width="1.2"/>`;
    const given = known === 90
      ? rightAngle
      : `<path d="M${ax} ${ay}L${ax} ${ay - 28} M${ax} ${ay}L${ax + 28} ${ay} M${ax} ${ay - 15}A15 15 0 0 1 ${ax + 15} ${ay}" fill="none" stroke="#222" stroke-width="1.1"/><text x="${ax + 22}" y="${ay - 22}" font-size="13" text-anchor="middle" fill="#222">${known}°</text>`;
    const labels = [1, 2, 3, 4].map(external).join("");
    return {
      prompt: `다음 그림에서 ㉠, ㉡, ㉢, ㉣의 각도의 합을 구하여라.<br><svg viewBox="0 0 300 245" role="img" aria-label="한 외각이 ${known}도인 오각형과 나머지 네 외각 ㉠, ㉡, ㉢, ㉣" style="display:block;width:min(100%,300px);height:auto;margin:8px auto"><polygon points="62,65 182,65 250,112 210,190 62,190" fill="#f5f5f5" stroke="#222" stroke-width="1.7" stroke-linejoin="round"/>${given}${labels}</svg>`,
      answer: `${answer}°`,
      solution: `오각형의 한 바퀴를 도는 외각의 합은 360°입니다. 네 외각의 합은 360°−${known}°=${answer}°입니다.`
    };
  };
  const variants = [90, 75, 105, 120];
  const pools = variants.map(make);
  const id = "4-1s-u2-practice-67-original";
  const type = {
    id, number: 67, typeNumber: 67, book: "silryeok", sourceTier: "silryeok",
    name: "다각형의 네 외각의 합 구하기", label: "다각형의 네 외각의 합 구하기",
    sourceItemId: id, sourceItemLabel: "확인학습 67번", sourceSection: "practice",
    sourcePdfPage: 95, sourcePrintedPage: 95, sourceVerified: true, publisherKeyVerified: true,
    sourceMeta: { answerPdfPage: 30, questionNumber: 67, matchBasis: "실력 본책 PDF p.95의 오각형 외각 그림 및 답지 PDF p.30의 정답 270 직접 대조" },
    generatorKey: "silryeok41U4Practice67", generationMode: "fixed-verified-pool",
    implementationStatus: "fixed-verified-pool", reviewLocked: false,
    reviewReason: "원문은 오각형에서 직각으로 표시된 한 외각을 제외한 네 외각의 합을 구합니다. 외각의 합 360°에서 90°를 빼 270°로 독립 계산해 답지와 대조했습니다.",
    difficultyBand: 0, verifiedVariantCount: pools.length, verifiedVariantTarget: pools.length,
    sameForAllDifficulties: true, automaticGrading: true, answerVisualRequired: false,
    answerVisualStatus: "not-required", independentAnswerVerified: true
  };
  group.types.push(type);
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
