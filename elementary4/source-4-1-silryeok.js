// 2026-11-29: 4-1 실력 교재 유형을 교육과정에 붙이고, 심화와 같은 문항은 심화 생성기를 그대로 쓴다.
// - 데이터: source-4-1-silryeok-data.js(HSE_SILRYEOK_41_DATA). 4-1 학기에 book: "silryeok" 단원 6개를 더한다.
// - copyOfTypeId가 있는 유형: 같은 원문(same)·같은 구조(same-structure)의 심화 유형, 또는 6단원 개념탐구 3·5처럼
//   현행 '심화' 유형이 실제로 실력 책 문항으로 만들어진 경우(silryeok-origin). generatorKey·generate를 그 심화 유형으로 넘긴다.
// - copyOfTypeId가 없는 유형: 실력 전용 검증 3문항(source-4-1-silryeok-pool-u*.js → HSE_SILRYEOK_41_POOLS[원문 id])이 있으면
//   고정 3문항(fixed-verified-pool)으로 내고, 없으면 만들 때까지 검수 대기로 잠근다(출제되지 않음).
// - 모든 생성기 플러그인과 공개 등록 뒤, number-josa.js·app.js 앞에 실어야 한다(복사할 심화 유형의 최종 상태를 본다).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_41 = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const LOCK_REASON = "실력 교재 문항 생성기를 만드는 중입니다(원문 목록·답 대조 완료).";

  function findType(curriculum, id) {
    for (const semester of curriculum.semesters) for (const unit of semester.units) for (const subunit of unit.subunits || []) for (const type of subunit.types || []) if (type.id === id) return type;
    return null;
  }

  const wrap = (id, index, body) => `<div class="source6-original" data-source-item-id="${id}" data-pool-index="${index}">${body}</div>`;
  function poolFor(pools, sourceItemId) {
    const item = pools && pools[sourceItemId];
    return item && Array.isArray(item.pool) && item.pool.length === 3 && item.pool.every(p => p && p.prompt && p.answer !== undefined && p.answer !== "" && p.solution) ? item : null;
  }
  function buildFromPool(type, item, variant) {
    const index = (((variant | 0) % item.pool.length) + item.pool.length) % item.pool.length, entry = item.pool[index], sid = type.sourceItemId;
    return {
      prompt: wrap(sid, index, entry.prompt), answer: entry.answer, solution: wrap(sid, index, entry.solution),
      ...(entry.answerVisual ? { answerVisual: entry.answerVisual, answerKeyVisual: true } : {}),
      automaticGrading: false, resultContract: item.resultContract || "single-value", sourceItemId: sid, typeId: type.id, generator: item.key,
      generationMode: "fixed-verified-pool", verifiedPoolIndex: index, variant: index, verifiedVariantCount: item.pool.length, verifiedVariantTarget: 3,
      sourceStructurePreserved: true, sourceExact: index === 0 && !item.sourceReconstructed, publisherAnswerVerified: false, officialAnswerVerified: false,
      // 2026-11-30: 원문이 판독되지 않아 읽을 수 있는 조건으로 다시 만든 항목(sourceReconstructed)은 세 문항 모두 원문 그대로가 아니다.
      ...(item.sourceReconstructed ? { sourceReconstructed: true, sourceReconstructionNote: item.sourceReconstructionNote || "" } : {}),
      answerVisualRequired: Boolean(item.answerVisualRequired), ...(item.answerAssumption ? { answerAssumption: item.answerAssumption } : {})
    };
  }

  function buildUnits(data, curriculum, pools) {
    return data.units.map(unit => ({
      id: unit.id, number: unit.number, name: unit.name, book: "silryeok",
      subunits: unit.subunits.map(subunit => ({
        id: subunit.id, number: subunit.number, name: subunit.name,
        types: subunit.types.map(item => {
          const original = item.copyOfTypeId ? findType(curriculum, item.copyOfTypeId) : null;
          const usable = Boolean(original) && !original.reviewLocked;
          const pool = usable ? null : poolFor(pools, item.sourceItemId);
          if (pool) return {
            id: item.id, number: item.number, typeNumber: item.number, name: item.label, label: item.label,
            book: "silryeok", sourceTier: "silryeok", difficultyBand: 0, sourceVerified: true,
            sourceItemId: item.sourceItemId, sourceItemLabel: item.sourceItemLabel, sourceSection: item.sourceSection,
            sourcePdfPage: item.sourcePdfPage, sourcePrintedPage: item.sourcePrintedPage,
            copyOfTypeId: null, copyRelation: null, silryeokPoolKey: pool.key,
            reviewLocked: false, reviewReason: "", generationMode: "fixed-verified-pool", verifiedVariantCount: 3, verifiedVariantTarget: 3,
            answerVisualRequired: Boolean(pool.answerVisualRequired), answerVisualStatus: pool.answerVisualRequired ? "verified" : "", status: ""
          };
          return {
            id: item.id, number: item.number, typeNumber: item.number, name: item.label, label: item.label,
            book: "silryeok", sourceTier: "silryeok", difficultyBand: 0,
            // 실력 원문은 목록 단계에서 답지·직접 풀이로 확인했고, 복사한 심화 유형도 원문 확인을 거친 공개 유형이다.
            sourceVerified: usable && original.sourceVerified === true,
            sourceItemId: item.sourceItemId, sourceItemLabel: item.sourceItemLabel, sourceSection: item.sourceSection,
            sourcePdfPage: item.sourcePdfPage, sourcePrintedPage: item.sourcePrintedPage,
            copyOfTypeId: usable ? original.id : null, copyRelation: usable ? item.copyRelation : null,
            reviewLocked: !usable, reviewReason: usable ? "" : LOCK_REASON,
            generationMode: usable ? original.generationMode || "" : "review-locked",
            verifiedVariantCount: usable ? original.verifiedVariantCount || 0 : 0,
            answerVisualRequired: usable ? Boolean(original.answerVisualRequired) : false,
            answerVisualStatus: usable ? original.answerVisualStatus || "" : "locked",
            status: ""
          };
        })
      }))
    }));
  }

  function install(target) {
    // 2026-11-29: 학기마다 데이터가 하나씩(4-1: HSE_SILRYEOK_41_DATA, 그 밖: HSE_SILRYEOK_DATA 배열). 3문항은 원문 id로 한곳에 모은다.
    const curriculum = target && target.HSE_CURRICULUM, generators = target && target.HSE_GENERATORS;
    const datasets = [target && target.HSE_SILRYEOK_41_DATA, ...((target && target.HSE_SILRYEOK_DATA) || [])].filter(Boolean);
    if (!curriculum || !generators || !datasets.length) return false;
    if (generators.__silryeok41Installed) return true;
    const pools = Object.assign({}, target.HSE_SILRYEOK_41_POOLS || {}, target.HSE_SILRYEOK_POOLS || {});
    const units = [];
    for (const data of datasets) {
      const semester = curriculum.semesters.find(item => item.id === data.semesterId);
      if (!semester) continue;
      const built = buildUnits(data, curriculum, pools);
      semester.units.push(...built);
      units.push(...built);
    }
    const copies = new Map(), pooled = new Map();
    for (const unit of units) for (const subunit of unit.subunits) for (const type of subunit.types) {
      if (type.copyOfTypeId) copies.set(type.id, findType(curriculum, type.copyOfTypeId));
      else if (type.silryeokPoolKey) pooled.set(type.id, pools[type.sourceItemId]);
    }
    const original = type => type && copies.get(type.id);
    const previousKey = generators.generatorKey.bind(generators), previousGenerate = generators.generate.bind(generators);
    generators.generatorKey = typeOrName => {
      if (typeOrName && typeof typeOrName === "object" && typeOrName.book === "silryeok") {
        if (pooled.has(typeOrName.id)) return pooled.get(typeOrName.id).key;
        const source = original(typeOrName);
        return source ? previousKey(source) : "";
      }
      return previousKey(typeOrName);
    };
    generators.generate = (type, ...rest) => {
      if (type && typeof type === "object" && type.book === "silryeok") {
        if (pooled.has(type.id)) { const variant = rest[3]; return buildFromPool(type, pooled.get(type.id), variant === undefined ? 0 : variant); }
        const source = original(type);
        return source && !source.reviewLocked ? previousGenerate(source, ...rest) : null;
      }
      return previousGenerate(type, ...rest);
    };
    // 2026-12-07: 심화 생성기를 빌려 쓰는 실력 유형은 기본값이 교재와 다른 수·문제다. 교재 원문(HSE_TEXTBOOK_ORIGINALS)이
    // 있으면 「교재 문제」 자리에서 그것을 쓴다. 난이도·유사문제 생성(generate)은 바꾸지 않는다.
    generators.textbookOriginal = type => {
      if (!type || type.book !== "silryeok" || !type.copyOfTypeId) return null;
      const item = (target.HSE_TEXTBOOK_ORIGINALS || {})[type.sourceItemId], sid = type.sourceItemId;
      if (!item || !item.prompt || item.answer === undefined || item.answer === "" || !item.solution) return null;
      return {
        prompt: wrap(sid, 0, item.prompt), answer: item.answer, solution: wrap(sid, 0, item.solution),
        ...(item.answerVisual ? { answerVisual: item.answerVisual, answerKeyVisual: true } : {}),
        automaticGrading: false, resultContract: "single-value", sourceItemId: sid, typeId: type.id, generator: "textbookOriginal",
        generationMode: "textbook-original", verifiedPoolIndex: 0, sourceStructurePreserved: true, sourceExact: true,
        publisherAnswerVerified: false, officialAnswerVerified: false
      };
    };
    // 교재 원문과 같은 구조로 만들어 둔 유사문제(원문 항목의 similar). 빌려 온 생성기의 유사문제가 원문과 다른 종류이거나
    // 원문과 수가 같은 유형에만 넣는다. 있으면 어드바이저의 「유사문제」가 생성기 대신 이것을 쓴다.
    generators.textbookSimilars = type => {
      if (!generators.textbookOriginal(type)) return [];
      const sid = type.sourceItemId, list = (target.HSE_TEXTBOOK_ORIGINALS || {})[sid].similar || [];
      return list.filter(entry => entry && entry.prompt && entry.answer !== undefined && entry.answer !== "" && entry.solution).map((entry, i) => ({
        prompt: wrap(sid, i + 1, entry.prompt), answer: entry.answer, solution: wrap(sid, i + 1, entry.solution),
        ...(entry.answerVisual ? { answerVisual: entry.answerVisual, answerKeyVisual: true } : {}),
        automaticGrading: false, resultContract: "single-value", sourceItemId: sid, typeId: type.id, generator: "textbookSimilar",
        generationMode: "textbook-similar", practiceIndex: i, sourceStructurePreserved: true, sourceExact: false,
        publisherAnswerVerified: false, officialAnswerVerified: false
      }));
    };
    Object.defineProperty(generators, "__silryeok41Installed", { value: true });
    return true;
  }

  const api = Object.freeze({ install, buildUnits, buildFromPool, poolFor });
  api.install(root);
  return api;
});
