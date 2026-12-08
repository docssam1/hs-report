(() => {
  "use strict";

  const { HSE_CURRICULUM: curriculum, HSE_GENERATORS: generators,
    HSE_ILPUM_41_DATA: source, HSE_ILPUM_41_FIXED: fixed = [], HSE_ILPUM_41_SOLVED: solved = [], HSE_ILPUM_41_ADDITIONAL: additional = [] } = window;
  const semester = curriculum?.semesters.find(item => item.id === "4-1");
  if (!semester || !generators || !source || semester.units.some(unit => unit.book === "ilpum")) return;
  const sectionNames = { "개념탐구": "exploration", "예제": "example", "Mission": "mission", "확인학습": "practice" };
  const locator = (page, label) => `${page}:${label.replace(/ 본문$/u, "")}`;
  const abilityTypes = new Map(semester.units.filter(unit => unit.book === "silryeok")
    .flatMap(unit => unit.subunits.flatMap(group => group.types.map(type => [locator(type.sourcePrintedPage, type.sourceItemLabel), type]))));
  const linkedTypes = new Map();
  const fixedById = new Map();
  const fixedForSource = new Map(fixed.filter(item => item.label)
    .map(item => [locator(item.page, item.label), item]));
  const solvedForSource = new Map(solved.map(item => [locator(item.page, item.label), item]));
  const generatorKey = generators.generatorKey.bind(generators);
  const generate = generators.generate.bind(generators);

  function typeSource(unitId, page, sourceItemLabel, matchingPrintedPage, matchingItemLabel, keyPdfPage, keyBook, sourceNote, sourcePdfPageOverride, sourceEvidence) {
    const [section, numberLabel] = sourceItemLabel.split(" ");
    const sourceSection = sectionNames[section];
    const itemNumber = numberLabel.replace(/번$/u, "");
    const id = `${unitId}-p${page}-${sourceSection}-${itemNumber}`;
    return {
      id,
      book: "ilpum",
      sourceTier: "ilpum",
      sourceItemId: id,
      sourceItemLabel,
      sourceSection,
      sourcePrintedPage: page,
      sourcePdfPage: sourcePdfPageOverride === undefined ? page - 2 : sourcePdfPageOverride,
      sourceVerified: true,
      publisherKeyVerified: Boolean(keyPdfPage),
      sourceMeta: {
        ...(matchingPrintedPage ? { matchingPrintedPage, matchingItemLabel } : {}),
        figurePalette: "monochrome",
        ...(keyPdfPage ? { keyBook, keyPdfPage } : {}),
        ...(sourceNote ? { sourceNote } : {}),
        ...(sourceEvidence ? { sourceEvidence } : {})
      }
    };
  }

  function buildType(unitId, [page, sourceItemLabel, abilityPage, abilityLabel, keyPdfPage, keyBook = "ilpum", holdReason, sourcePdfPageOverride, sourceEvidence]) {
    const original = abilityPage && abilityLabel ? abilityTypes.get(locator(abilityPage, abilityLabel)) : null;
    const sourceLocator = locator(page, sourceItemLabel);
    const independentlySolved = solvedForSource.get(sourceLocator);
    if (!original && !holdReason && !independentlySolved) throw new Error(`일품 4-1의 실력 출처를 찾을 수 없습니다. ${abilityPage}쪽 ${abilityLabel}`);
    const type = typeSource(unitId, page, sourceItemLabel, original ? abilityPage : null,
      original ? original.sourceItemLabel : "", keyPdfPage, keyBook, holdReason, sourcePdfPageOverride, sourceEvidence);
    if (original) type.sourceMeta.matchingTypeId = original.id;
    if (independentlySolved) return buildFixedType(type, independentlySolved, true);
    const replacement = fixedForSource.get(sourceLocator);
    if (replacement && keyPdfPage) return buildFixedType(type, replacement);
    if (!original) return {
      ...type,
      name: sourceItemLabel,
      label: sourceItemLabel,
      difficultyBand: 0,
      reviewLocked: true,
      reviewReason: holdReason,
      generationMode: "review-locked",
      verifiedVariantCount: 0,
      answerVisualRequired: false,
      answerVisualStatus: ""
    };
    const key = original.sourceVerified && !original.reviewLocked && generatorKey(original);
    if (keyPdfPage && key && !holdReason) linkedTypes.set(type.id, original);
    const ready = linkedTypes.has(type.id);
    return {
      ...type,
      name: original.name,
      label: original.label,
      difficultyBand: original.difficultyBand,
      ...(ready ? { copyOfTypeId: original.id, copyRelation: "same" } : {}),
      reviewLocked: !ready,
      reviewReason: holdReason || (!keyPdfPage ? "일품과 실력 원문이 일치합니다. 답지에서 이 번호의 답은 확인되지 않았습니다."
        : ready ? "" : "연결할 실력 문항이 검수 대기 상태입니다."),
      generationMode: ready ? original.generationMode : "review-locked",
      verifiedVariantCount: ready ? original.verifiedVariantCount : 0,
      answerVisualRequired: ready && original.answerVisualRequired,
      answerVisualStatus: ready ? original.answerVisualStatus : ""
    };
  }

  function buildFixedType(type, item, independentlyVerified = false) {
    const publisherVerified = type.publisherKeyVerified && !item.keyDiscrepancy;
    fixedById.set(type.id, { item, independentlyVerified, publisherVerified });
    return {
      ...type,
      publisherKeyVerified: publisherVerified,
      ...(item.keyDiscrepancy ? { sourceMeta: { ...type.sourceMeta, keyDiscrepancy: true } } : {}),
      name: item.name,
      label: item.name,
      difficultyBand: 0,
      reviewLocked: false,
      generationMode: "fixed-verified-pool",
      verifiedVariantCount: item.similarVariants ? item.similarVariants.length + 1 : 1,
      sameForAllDifficulties: true,
      ...(independentlyVerified ? { independentAnswerVerified: true } : {}),
      answerVisualRequired: Boolean(item.answerVisual),
      answerVisualStatus: item.answerVisual ? "verified" : ""
    };
  }

  const units = source.map(({ number, name, groups }) => {
    const id = `4-1i-u${number}`;
    const subunitTypes = groups.map(([groupName, items]) => [groupName, items.map(item => buildType(id, item))]);
    const practiceTypes = fixed.filter(item => item.unit === number && !item.label).map(item =>
      buildFixedType(typeSource(id, item.page, `확인학습 ${item.number}번`, item.abilityPage, `확인학습 ${item.abilityNumber}번`, item.keyPage, "ilpum"), item));
    const supplemental = additional.filter(item => item.unit === number)
      .sort((a, b) => a.page - b.page || a.label.localeCompare(b.label, "ko", { numeric: true }))
      .map(item =>
      buildFixedType(typeSource(id, item.page, item.label, item.abilityPage, item.abilityLabel, item.keyPage, "ilpum", undefined, undefined, "source-pdf"), item, true));
    const allTypes = [
      ...subunitTypes.flatMap(([, types]) => types),
      ...practiceTypes,
      ...supplemental
    ];
    const orderedSections = [];
    const compareItemNumber = (a, b) => a.sourceItemLabel.localeCompare(b.sourceItemLabel, "ko", { numeric: true });
    // Mission은 차시마다 1번부터 다시 시작하므로 쪽수 → 번호 순으로 놓는다.
    const missions = allTypes.filter(type => type.sourceSection === "mission")
      .sort((a, b) => a.sourcePrintedPage - b.sourcePrintedPage || compareItemNumber(a, b));
    const firstMission = missions.filter(type => Number(type.sourceItemLabel.match(/\d+/u)?.[0]) === 1);
    const hasLessonOneStart = allTypes.some(type =>
      (type.sourceSection === "exploration" && Number(type.sourceItemLabel.match(/\d+/u)?.[0]) === 1)
      || (type.sourceSection === "example" && /^예제 1-1$/u.test(type.sourceItemLabel)));
    const missionOneFirst = firstMission.length > 0 && !hasLessonOneStart;
    if (missionOneFirst) orderedSections.push(["Mission 1", firstMission]);
    const lessonNumbers = [...new Set(allTypes
      .filter(type => type.sourceSection === "exploration" || type.sourceSection === "example")
      .map(type => Number(type.sourceItemLabel.match(/\d+/u)?.[0]))
      .filter(Number.isFinite))].sort((a, b) => a - b);
    for (const lessonNumber of lessonNumbers) {
      const concepts = allTypes.filter(type => type.sourceSection === "exploration"
        && Number(type.sourceItemLabel.match(/\d+/u)?.[0]) === lessonNumber)
        .sort(compareItemNumber);
      const examples = allTypes.filter(type => type.sourceSection === "example"
        && Number(type.sourceItemLabel.match(/\d+/u)?.[0]) === lessonNumber)
        .sort(compareItemNumber);
      const exampleRange = examples.length
        ? `${examples[0].sourceItemLabel}${examples.length > 1 ? `~${examples[examples.length - 1].sourceItemLabel.replace(/^예제\s*/u, "")}` : ""}`
        : "";
      const sectionLabel = concepts.length
        ? `개념탐구 ${lessonNumber}${exampleRange ? ` · ${exampleRange}` : ""}`
        : exampleRange;
      orderedSections.push([sectionLabel, [...concepts, ...examples]]);
    }
    const remainingMissions = missions.filter(type => !missionOneFirst || Number(type.sourceItemLabel.match(/\d+/u)?.[0]) !== 1);
    if (remainingMissions.length) orderedSections.push(["Mission", remainingMissions]);
    const practiceTypesInSource = allTypes.filter(type => type.sourceSection === "practice").sort(compareItemNumber);
    if (practiceTypesInSource.length) orderedSections.push(["확인학습", practiceTypesInSource]);
    const otherTypes = allTypes.filter(type => !["exploration", "example", "mission", "practice"].includes(type.sourceSection))
      .sort((a, b) => a.sourceItemLabel.localeCompare(b.sourceItemLabel, "ko", { numeric: true }));
    if (otherTypes.length) orderedSections.push(["추가 문항", otherTypes]);

    return {
      id, number, name, book: "ilpum",
      subunits: orderedSections.map(([groupName, types], index) => ({
        id: `${id}-s${index + 1}`,
        number: index + 1,
        name: groupName,
        types: types.map((type, order) => ({ ...type, number: order + 1 }))
      }))
    };
  });
  semester.units.push(...units);

  const fixedGenerator = "source41IlpumFixed";
  generators.generatorKey = type => {
    if (type?.book !== "ilpum") return generatorKey(type);
    if (fixedById.has(type.id)) return fixedGenerator;
    const original = linkedTypes.get(type.id);
    return original ? generatorKey(original) : "";
  };
  generators.generate = (type, ...args) => {
    if (type?.book !== "ilpum") return generate(type, ...args);
    const fixedEntry = fixedById.get(type.id);
    if (fixedEntry) {
      const { item, independentlyVerified, publisherVerified } = fixedEntry;
      const variantIndex = Math.max(0, Math.trunc(Number(args[3]) || 0));
      const variant = variantIndex > 0 ? item.similarVariants?.[(variantIndex - 1) % item.similarVariants.length] : null;
      const selected = variant || item;
      return {
        prompt: selected.prompt,
        answer: selected.answer,
        solution: selected.solution,
        ...((variant ? variant.answerVisual : item.answerVisual) ? { answerVisual: variant ? variant.answerVisual : item.answerVisual, answerKeyVisual: true, automaticGrading: false } : {}),
        typeId: type.id,
        sourceItemId: type.sourceItemId,
        generator: fixedGenerator,
        generationMode: "fixed-verified-pool",
        verifiedPoolIndex: variant ? variantIndex : 0,
        verifiedVariantCount: item.similarVariants ? item.similarVariants.length + 1 : 1,
        verifiedVariantTarget: item.similarVariants ? item.similarVariants.length + 1 : 1,
        difficulty: "일품 기준",
        sourceStructurePreserved: item.sourceStructurePreserved !== false,
        sourceExact: item.sourceExact === false ? false : !variant,
        publisherAnswerVerified: publisherVerified && !variant,
        officialAnswerVerified: publisherVerified && !variant,
        ...(independentlyVerified ? { independentAnswerVerified: true } : {})
      };
    }
    const original = linkedTypes.get(type.id);
    if (!original) return null;
    const question = generate(original, ...args);
    return question && {
      ...question,
      typeId: type.id,
      sourceItemId: type.sourceItemId,
      publisherAnswerVerified: question.sourceExact === true,
      officialAnswerVerified: question.sourceExact === true
    };
  };
})();
