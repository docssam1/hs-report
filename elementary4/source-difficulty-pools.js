// 2026-12-02 원장님 결정("다 만들어"): 난이도를 바꿔도 같은 문제가 나오던 유형에 쉬움·어려움 문항 묶음을 둔다.
// - 보통(난이도 0)은 지금 문항(원문 pool 0과 비슷한 문항 pool 1·2) 그대로 — 이 파일은 손대지 않는다.
// - 쉬움(-1)·어려움(1)을 고르면 그 유형의 쉬움·어려움 묶음(고정 유형은 분류표 수량)에서 낸다. 묶음이 없는 유형은 지금처럼.
// - 데이터: source-difficulty-<묶음>.js가 window.HSE_DIFFICULTY_POOLS[유형 id] = { easy: [...], hard: [...] }로 넣는다.
//   문항: { prompt, answer, solution, answerVisual? } (원문 문항과 같은 HTML 틀).
// - 실력 복사 유형(copyOfTypeId)은 심화 유형의 묶음을 함께 쓴다.
(function (root) {
  "use strict";
  const generators = root.HSE_GENERATORS;
  if (!generators || typeof generators.generate !== "function") return;
  const POOLS = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  // 쉬움·어려움 그림에서 글자가 서로 겹쳐(자동 검사 poollint) 쓰지 않는 유형 — 그림을 새로 그린 뒤 이 목록에서 뺀다.
  // 4-1s-u2-t16·t20(각도 라벨 35°↔25°·150°↔140°), 6-1s-u6-t18(치수 글자), 6-1s-u6-t34, 6-1-u2-e2-mission-3(길이↔꼭짓점 글자).
  const SKIP = new Set(["4-1s-u2-t16", "4-1s-u2-t20", "6-1s-u6-t18", "6-1s-u6-t34", "6-1-u2-e2-mission-3"]);

  const hash = text => { let h = 2166136261; for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const valid = item => item && typeof item.prompt === "string" && item.prompt.trim() && item.answer !== undefined && item.answer !== null && String(item.answer).trim() && typeof item.solution === "string";

  function poolFor(type, difficulty) {
    // 실력 복사 유형은 심화 유형과 같은 문제를 내야 하므로 복사한 심화 유형이 제외되면 함께 제외한다.
    if (!type || !Number(difficulty) || SKIP.has(type.id) || (type.copyOfTypeId && SKIP.has(type.copyOfTypeId))) return null;
    const entry = POOLS[type.id] || (type.copyOfTypeId ? POOLS[type.copyOfTypeId] : null);
    if (!entry) return null;
    const items = entry[Number(difficulty) < 0 ? "easy" : "hard"];
    if (!Array.isArray(items) || !items.length || !items.every(valid)) return null;
    // 고정 문항 유형은 앱이 문항 수를 분류표(verifiedVariantCount)와 맞춰 보므로 수가 같을 때만 쓴다.
    if (type.generationMode === "fixed-verified-pool" && items.length !== Number(type.verifiedVariantCount)) return null;
    return items;
  }

  const previousGenerate = generators.generate.bind(generators);
  generators.generate = function (type, rank, difficulty, seed, variant) {
    const items = poolFor(type, difficulty);
    if (!items) return previousGenerate(type, rank, difficulty, seed, variant);
    const fixed = type.generationMode === "fixed-verified-pool";
    const index = fixed ? Number(variant) : hash(`${(!POOLS[type.id] && type.copyOfTypeId) || type.id}|${seed}|${variant}`) % items.length; // 복사 유형이 심화 묶음을 쓰면 심화와 같은 id로 골라 같은 문항을 낸다
    if (!Number.isInteger(index) || index < 0 || index >= items.length) return null;
    const base = previousGenerate(type, rank, 0, seed, fixed ? 0 : variant);
    if (!base || typeof base !== "object") return base;
    const item = items[index];
    const level = Number(difficulty) < 0 ? "easy" : "hard";
    const next = {
      ...base,
      prompt: item.prompt,
      answer: String(item.answer),
      solution: item.solution,
      answerVisual: item.answerVisual || "",
      difficultyPool: level,
      sourceExact: false
    };
    if (fixed) {
      next.verifiedPoolIndex = index;
      next.verifiedVariantCount = Number(type.verifiedVariantCount);
      if (base.verifiedVariantId) next.verifiedVariantId = `${type.sourceItemId || base.sourceItemId}:v${index}`;
      if (next.verifiedVariantCount === 1) {
        next.variantProvenance = "synthetic-verified-difficulty";
        next.answerVerification = "independent-variant-verification";
        next.answerVisualStatus = item.answerVisual ? item.answerVisualStatus || "verified-reconstruction" : "not-required";
        delete next.answerModel;
        delete next.answerAssumption;
      }
    }
    if (typeof base.structuralFingerprint === "string") next.structuralFingerprint = `${base.structuralFingerprint}|${level}|${index}`;
    return next;
  };
  root.HSE_DIFFICULTY_POOL_API = { poolFor };
})(typeof window !== "undefined" ? window : globalThis);
