// 2026-11-30: 심화 4-1 6단원 개념탐구 3·5를 심화 책 원문으로 바로잡는다.
// - 배경: 4-1-u6-t3~t3-11·t5~t5-11(22유형)의 생성기는 대부분 실력 책(인쇄 66·67·70·71쪽) 문항으로 만들어져 있었다(2026-11-29 확인).
//   실력 교재(source-4-1-silryeok.js)는 이 유형들을 "silryeok-origin"으로 복사해 그대로 쓴다.
// - 이 파일: 심화 책 원문과 다른 유형만, 심화 원문 검증 3문항(source-4-1-u6-simhwa-pool-e3·e5.js → HSE_SIMHWA41_U6_POOLS[심화 원문 id])으로 바꾼다.
//   심화 단원의 유형 객체를 새 객체로 갈아 끼우고(이름·생성 방식만 바뀜), 실력 복사가 잡고 있는 옛 객체는 건드리지 않는다.
//   그래서 실력 교재는 옛 생성기를, 심화 교재는 심화 원문 3문항을 낸다.
// - source-4-1-silryeok.js 바로 뒤, number-josa.js·app.js 앞에 실어야 한다.
(function (root) {
  "use strict";
  const TARGET = /^4-1-u6-t[35](-\d+)?$/;

  function install(target) {
    const curriculum = target && target.HSE_CURRICULUM, generators = target && target.HSE_GENERATORS, silryeok = target && target.HSE_SILRYEOK_41;
    const pools = (target && target.HSE_SIMHWA41_U6_POOLS) || {};
    if (!curriculum || !generators || !silryeok) return false;
    if (generators.__simhwa41U6Installed) return true;
    const semester = curriculum.semesters.find(item => item.id === "4-1");
    const unit = semester && semester.units.find(item => item.id === "4-1-u6");
    if (!unit) return false;
    const replaced = new Map(), originals = {};
    for (const subunit of unit.subunits || []) {
      subunit.types = (subunit.types || []).map(type => {
        if (!TARGET.test(type.id)) return type;
        const item = silryeok.poolFor(pools, type.sourceItemId);
        if (!item) return type;
        const next = Object.assign({}, type, {
          label: item.label || type.label, name: item.label || type.name,
          generator: item.key, generationMode: "fixed-verified-pool", verifiedVariantCount: 3,
          answerVisualRequired: Boolean(item.answerVisualRequired), simhwa41U6PoolKey: item.key,
          sourceBookCorrection: "2026-11-30 심화 4-1 원문으로 교체(이전 생성기는 실력 교재가 씀)"
        });
        replaced.set(next.id, item);
        originals[type.id] = type;
        return next;
      });
    }
    const previousKey = generators.generatorKey.bind(generators), previousGenerate = generators.generate.bind(generators);
    const poolOf = type => type && typeof type === "object" && type.book !== "silryeok" && type.simhwa41U6PoolKey ? replaced.get(type.id) : null;
    generators.generatorKey = typeOrName => {
      const item = poolOf(typeOrName);
      return item ? item.key : previousKey(typeOrName);
    };
    generators.generate = (type, ...rest) => {
      const item = poolOf(type);
      if (!item) return previousGenerate(type, ...rest);
      const variant = rest[3];
      return silryeok.buildFromPool(type, item, variant === undefined ? 0 : variant);
    };
    Object.defineProperty(generators, "__simhwa41U6Installed", { value: true });
    root.HSE_SIMHWA41_U6_REPLACED = [...replaced.keys()];
    // 옛(실력 원문) 유형 객체 — 실력 교재와 옛 생성기 감사가 쓴다.
    root.HSE_SIMHWA41_U6_ORIGINALS = Object.freeze(originals);
    return true;
  }

  install(root);
})(typeof window !== "undefined" ? window : globalThis);
