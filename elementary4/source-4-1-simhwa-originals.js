// 2026-12-08: 4-1 심화 「교재 문제」를 교재 원문 그대로 보여 준다(어드바이저).
// 단원별 파일이 HSE_SIMHWA41_ORIGINALS[유형 id] = { prompt, answer, solution, answerVisual?, similar? } 를 채운다.
// 문제은행의 난이도 생성(generate)과 유사문제 생성은 바꾸지 않는다. 항목이 없는 유형은 전처럼 생성기를 쓴다.
(function (root) {
  "use strict";
  root.HSE_SIMHWA41_ORIGINALS = root.HSE_SIMHWA41_ORIGINALS || {};
  const generators = root.HSE_GENERATORS;
  if (!generators || generators.__simhwa41Originals) return;
  const previousOriginal = generators.textbookOriginal, previousSimilars = generators.textbookSimilars;
  const complete = item => item && item.prompt && item.answer !== undefined && item.answer !== "" && item.solution;
  const find = type => {
    if (!type || type.book === "silryeok" || type.book === "ilpum" || !/^4-1-u\d-t\d/.test(type.id || "")) return null;
    const item = root.HSE_SIMHWA41_ORIGINALS[type.id];
    return complete(item) ? item : null;
  };
  const wrap = (id, index, body) => `<div class="source6-original" data-source-item-id="${id}" data-pool-index="${index}">${body}</div>`;
  const question = (type, entry, index) => {
    const id = type.sourceItemId || type.id;
    return {
      prompt: wrap(id, index, entry.prompt), answer: entry.answer, solution: wrap(id, index, entry.solution),
      ...(entry.answerVisual ? { answerVisual: entry.answerVisual, answerKeyVisual: true } : {}),
      automaticGrading: false, resultContract: "single-value", sourceItemId: id, typeId: type.id,
      sourceStructurePreserved: true, publisherAnswerVerified: false, officialAnswerVerified: false
    };
  };
  generators.textbookOriginal = type => {
    const item = find(type);
    if (!item) return previousOriginal ? previousOriginal(type) : null;
    return { ...question(type, item, 0), generator: "textbookOriginal", generationMode: "textbook-original", verifiedPoolIndex: 0, sourceExact: true };
  };
  generators.textbookSimilars = type => {
    const item = find(type);
    if (!item) return previousSimilars ? previousSimilars(type) : [];
    return (item.similar || []).filter(complete).map((entry, i) => ({ ...question(type, entry, i + 1), generator: "textbookSimilar", generationMode: "textbook-similar", practiceIndex: i, sourceExact: false }));
  };
  Object.defineProperty(generators, "__simhwa41Originals", { value: true });
})(window);
