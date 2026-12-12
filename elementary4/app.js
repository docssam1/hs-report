(() => {
  const curriculum = window.HSE_CURRICULUM;
  const generatorApi = window.HSE_GENERATORS;
  const mathNotation = window.HSE_MATH_NOTATION;
  const mathRender = window.HSE_MATH_RENDER;
  const identityApi = window.HSE_IDENTITY;
  const bankAccess = window.HSE_BANK_ACCESS;
  if (!curriculum || !generatorApi || !mathNotation || !mathRender || !identityApi || !bankAccess) throw new Error("초등 문제은행 데이터를 불러오지 못했습니다.");

  const $ = (id) => document.getElementById(id);
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>'"]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
  const hash = (value) => [...value].reduce((sum, character) => Math.imul(sum ^ character.charCodeAt(0), 16777619), 2166136261) >>> 0;
  const typeDisplayName = type => type.label && type.label !== "핵심 유형" ? type.label : type.name;
  const searchText = value => String(value ?? "").normalize("NFKC").toLocaleLowerCase("ko").replace(/\s+/g, " ").trim();
  const sourceNumberPattern = /^(?:(확인\s*학습|개념\s*탐구|예제|mission|미션)\s*)?(\d+(?:\s*[-–]\s*\d+)*)(?:\s*번)?(?:\s*\((\d+)\))?(?=\s|$|[.·])/u;
  function sourceNumber(value) {
    const label = searchText(value);
    const match = sourceNumberPattern.exec(label);
    if (!match) return null;
    const section = match[1]?.replace(/\s/g, "");
    return {
      section: section === "미션" ? "mission" : section,
      number: match[2].split(/\s*[-–]\s*/).map(part => String(Number(part))).join("-"),
      part: match[3],
      matched: match[0]
    };
  }
  const isSingleDifficultyVariant = question => Boolean(question.difficultyPool && question.verifiedVariantCount === 1);
  function shownQuestionLabel(type, question) {
    const label = typeDisplayName(type);
    if (!isSingleDifficultyVariant(question) || label.includes("유사문항")) return label;
    const shortLabel = label.replace(/ · (?:확인학습 )?원문(?: [^·]*)?$/, "");
    return `${shortLabel} · 유사문항`;
  }
  function worksheetQuestionLabel(type, question) {
    const label = shownQuestionLabel(type, question);
    return question.compositionRole === "original" ? `원본 문제 · ${label}`
      : question.compositionRole === "similar" ? `유사문제 · ${label}` : label;
  }

  // 2026-11-29: 교재(심화·실력). 실력 교재 유형은 단원에 book: "silryeok"이 붙는다(source-4-1-silryeok.js).
  const BOOK_NAMES = { simwha: "심화", silryeok: "실력", ilpum: "일품" };
  const difficultyBandLabel = type => type.book !== "simwha" && BOOK_NAMES[type.book]
    ? `${BOOK_NAMES[type.book]} 교재`
    : ({ "-1": "심화 쉬움", "0": "심화 기준", "1": "심화 어려움" })[String(type.difficultyBand)] || "심화 기준";

  const renderMathNotation = markup => window.HSE_MATH_RENDER.render(markup);

  const types = curriculum.semesters.flatMap(semester => semester.units.flatMap(unit => unit.subunits.flatMap(subunit => subunit.types.map(type => ({
    ...type,
    semesterId: semester.id,
    semesterLabel: semester.label,
    grade: semester.grade,
    term: semester.term,
    unitId: unit.id,
    unitNumber: unit.number,
    unitName: unit.name,
    book: unit.book || "simwha",
    subunitId: subunit.id,
    subunitNumber: subunit.number,
    subunitName: subunit.name,
    sourceNumber: sourceNumber(type.sourceItemLabel),
    generator: generatorApi.generatorKey({ ...type, semesterId: semester.id, unitId: unit.id, unitName: unit.name })
  })))));
  const typeById = new Map(types.map(type => [type.id, type]));
  const difficultySupportCache = new Map();
  const difficultyProbeSeeds = [20261210, 20261211, 20261212];
  function questionContentDiffers(left, right) {
    if (!left?.prompt || !right?.prompt) return false;
    return ["prompt", "answer", "solution", "answerVisual"].some(key => String(left[key] ?? "") !== String(right[key] ?? ""));
  }
  function supportsDifficulty(type, difficulty) {
    if (Number(difficulty) === 0) return true;
    if (!type?.generator || type.reviewLocked) return false;
    const key = `${type.id}|${difficulty}`;
    if (difficultySupportCache.has(key)) return difficultySupportCache.get(key);
    const variant = type.generationMode === "fixed-verified-pool" ? 0 : type.variant ?? 0;
    let supported = false;
    for (const seed of difficultyProbeSeeds) {
      try {
        const baseline = generatorApi.generate(type, 0, 0, seed, variant);
        const candidate = generatorApi.generate(type, 0, Number(difficulty), seed, variant);
        if (questionContentDiffers(baseline, candidate)) { supported = true; break; }
      } catch (error) { /* Unsupported if a safe, comparable pair cannot be generated. */ }
    }
    difficultySupportCache.set(key, supported);
    return supported;
  }
  function effectiveDifficulty(type, requested = state.difficulty) {
    return Number(requested) === 0 || supportsDifficulty(type, requested) ? Number(requested) : 0;
  }
  function sourceQuestionType(type) {
    if (type?.sourceRelationship !== "same-source-compound-skill") return type;
    const owner = typeById.get(type.commonPublicTypeId);
    return owner && owner !== type && owner.sourceRelationship === "same-source-compound-owner"
      && owner.rawSourceItemId && owner.rawSourceItemId === type.rawSourceItemId ? owner : null;
  }
  // 같은 원문 한 문제를 나눈 유형(6-2-u3-e4-mission-3-1·3-2)은 선택 상태를 원문 유형 하나로 본다.
  function isTypeSelected(type) {
    const target = sourceQuestionType(type);
    return Boolean(target) && state.selected.has(target.id);
  }
  function selectedQuestionTypes() {
    return [...new Map([...state.selected].map(id => sourceQuestionType(typeById.get(id))).filter(Boolean).map(type => [type.id, type])).values()];
  }
  function commonQuestionType(type) {
    return type.sourceRelationship === "same-source-compound-skill"
      ? sourceQuestionType(type) : type.commonPublicTypeId && typeById.get(type.commonPublicTypeId);
  }
  let previewPopover = null;
  let previewAnchor = null;
  let previewPinned = false;
  let previewOpenTimer;
  let previewCloseTimer;
  const inlinePreview = matchMedia("(max-width: 700px)");

  let pendingSeed = null; // 자료실: 저장한 학습지를 같은 숫자로 다시 열 때 쓰는 시드
  const state = {
    grade: 4,
    term: 1,
    level: "simwha",
    book: "simwha",
    unitId: "",
    search: "",
    difficulty: 0,
    extraSemesters: new Set(),
    selected: new Set(),
    openUnits: new Set(),
    closedSearchUnits: new Set(),
    originalCount: 1,
    similarCount: 1,
    questions: [],
    view: "problem",
    solutionViewerIndex: 0,
    generation: 0
  };
  let solutionViewerReturnFocus = null;
  let activePrintMode = null;

  function currentLevel() {
    return curriculum.levels.find(level => level.id === state.level) || curriculum.levels[0];
  }

  function currentSemester() {
    return curriculum.semesters.find(item => item.grade === state.grade && item.term === state.term);
  }

  const worksheetDifficultyLabel = value => ({ "-1": "더 쉽게", "0": "그대로", "1": "더 어렵게" })[String(value)] || "그대로";
  const semesterKey = (grade, term) => `${grade}-${term}`;
  function shownSemesters() {
    const primary = currentSemester();
    const extras = curriculum.semesters.filter(item => item !== primary && state.extraSemesters.has(semesterKey(item.grade, item.term)) && bankAccess.canAccess(item.grade, item.term));
    return [primary, ...extras].filter(Boolean).sort((left, right) => left.grade - right.grade || left.term - right.term);
  }
  function isReadyType(type) {
    return Boolean(type?.generator) && !type.reviewLocked && bankAccess.canAccess(type.grade, type.term);
  }

  function questionNumberFilter(text) {
    const query = sourceNumber(text);
    if (query?.matched === text) {
      return type => {
        const source = type.sourceNumber;
        return source?.number === query.number &&
          (!query.section || source.section === query.section) &&
          (!query.part || source.part === query.part);
      };
    }
    const typeNumberMatch = /^유형\s*(\d+)\s*(?:번)?$/u.exec(text);
    if (!typeNumberMatch) return null;
    const typeNumber = Number(typeNumberMatch[1]);
    return type => Number(type.typeNumber || type.number) === typeNumber;
  }

  function catalogSearchFilter(value) {
    const search = searchText(value);
    if (!search) return () => true;
    const terms = /^\d+(?:번)?(?: \d+(?:번)?)+$/u.test(search)
      ? search.split(" ")
      : search.split(/[,、]/u).map(term => term.trim()).filter(Boolean);
    const numberFilters = [...new Set(terms)].map(questionNumberFilter);
    if (numberFilters.length && numberFilters.every(Boolean)) {
      return type => numberFilters.some(matches => matches(type));
    }
    return type => searchText(`${typeDisplayName(type)} ${type.sourceItemLabel || ""} ${type.name} ${type.subunitName} ${type.unitName}`).includes(search);
  }

  function visibleTypes() {
    const matchesSearch = catalogSearchFilter(state.search);
    return types.filter(type => {
      const primary = type.grade === state.grade && type.term === state.term;
      if (!primary && !state.extraSemesters.has(semesterKey(type.grade, type.term))) return false;
      if (!primary && !bankAccess.canAccess(type.grade, type.term)) return false;
      if (type.book !== state.book) return false;
      if (primary && state.unitId && type.unitId !== state.unitId) return false;
      return matchesSearch(type);
    });
  }

  function refreshSegments(containerId, key, value) {
    $(containerId).querySelectorAll("button").forEach(button => {
      const active = String(button.dataset[key]) === String(value);
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderUnitOptions() {
    const semester = currentSemester();
    const units = (semester?.units || []).filter(unit => (unit.book || "simwha") === state.book);
    if (!units.some(unit => unit.id === state.unitId)) state.unitId = "";
    $("unitFilter").innerHTML = `<option value="">전체 대단원</option>${units.map(unit => `<option value="${unit.id}" ${unit.id === state.unitId ? "selected" : ""}>${unit.number}. ${escapeHtml(unit.name)}</option>`).join("")}`;
  }

  function availableAlternative(type) {
    const alternative = type.reviewLocked && type.alternativeTypeId && typeById.get(type.alternativeTypeId);
    return alternative?.generator && !alternative.reviewLocked &&
      alternative.semesterId === type.semesterId && alternative.unitId === type.unitId ? alternative : null;
  }

  function typeTreeRow(type) {
    const ready = Boolean(type.generator) && !type.reviewLocked;
    const commonType = commonQuestionType(type);
    const linked = !ready && Boolean(commonType?.generator && !commonType.reviewLocked);
    const selected = isTypeSelected(type);
    const number = type.sourceNumber?.number || String(type.typeNumber || type.number).padStart(2, "0");
    const numberLabel = type.sourceNumber ? type.sourceItemLabel : `유형 ${number}`;
    const sourcePrefix = type.book === "ilpum" ? "일품 " : type.book === "silryeok" ? "실력 원문 " : "원문 ";
    const sourceLabel = type.creativePractice ? "창작 연습 · " : type.sourceItemLabel ? sourcePrefix + escapeHtml(type.sourceItemLabel) + " · " : "";
    const alternativeHint = !ready && !linked && availableAlternative(type) ? '<span class="tree-alternative-hint">유사문항 있음 · 눌러서 선택</span>' : '';
    return '<div class="tree-type ' + (selected ? "is-selected" : "") + (ready || linked ? "" : " is-pending") + (alternativeHint ? " has-alternative" : "") + '" data-preview-type-id="' + type.id + '" role="button" tabindex="0" aria-label="' + escapeHtml(numberLabel + ' · ' + typeDisplayName(type)) + (alternativeHint ? ' 유사문항 있음' : '') + ' 유형 예시 미리보기" aria-controls="typePreviewPopover" aria-expanded="false">' +
      '<input type="checkbox" data-type-id="' + type.id + '" aria-label="' + escapeHtml(numberLabel + ' · ' + typeDisplayName(type) + ' 선택') + '" ' + (selected ? "checked" : "") + (ready ? "" : " disabled") + '>' +
      '<span class="tree-type-number' + (type.sourceNumber ? '' : ' is-type-index') + '" title="' + escapeHtml(numberLabel) + '">' + (type.sourceNumber ? '' : '유형 ') + escapeHtml(number) + '</span>' +
      '<span class="tree-type-copy"><strong>' + escapeHtml(typeDisplayName(type)) + '</strong><small>' + sourceLabel + type.grade + '학년 ' + type.term + '학기 · <i class="difficulty-band difficulty-band-' + type.difficultyBand + '">' + difficultyBandLabel(type) + '</i>' + (linked ? ' · 공통 유형 연결' : '') + alternativeHint + '</small></span>' +
      '<span class="tree-type-preview-action" aria-hidden="true">미리보기</span>' +
      '<span class="tree-type-state ' + (ready || linked ? "is-ready" : "") + '">' + (ready ? "생성 가능" : linked ? "공통 유형" : "검수 대기") + '</span>' +
    '</div>';
  }

  // 학기·단원·소단원 묶음 체크박스: 묶음 안 생성 가능한 유형이 모두 선택되면 체크, 일부면 중간 표시.
  function groupCheckbox(scope, id, groupTypes, label) {
    const ready = groupTypes.filter(isReadyType);
    if (!ready.length) return "";
    const count = ready.filter(isTypeSelected).length;
    return '<input type="checkbox" class="tree-group-check" data-select-scope="' + scope + '" data-select-id="' + id + '" aria-label="' + escapeHtml(label) + ' 전체 선택"' + (count === ready.length ? " checked" : "") + (count > 0 && count < ready.length ? ' data-indeterminate="true"' : "") + '>';
  }
  function renderSemesterPicker() {
    const pairs = bankAccess.allowedPairs();
    $("semesterPicker").innerHTML = curriculum.semesters.filter(item => pairs.some(pair => pair.grade === item.grade && pair.term === item.term)).map(item => {
      const key = semesterKey(item.grade, item.term);
      const primary = item.grade === state.grade && item.term === state.term;
      const active = primary || state.extraSemesters.has(key);
      return '<button type="button" class="semester-chip' + (active ? " is-active" : "") + (primary ? " is-primary" : "") + '" data-semester-key="' + key + '" aria-pressed="' + active + '"' + (primary ? ' disabled title="지금 보고 있는 학기"' : "") + '>' + item.grade + '-' + item.term + '</button>';
    }).join("");
  }
  function renderCatalog() {
    hideTypePreview();
    renderSemesterPicker();
    const visible = visibleTypes();
    const semesters = shownSemesters();
    const multiple = semesters.length > 1;
    const unitMarkup = unit => {
      const unitTypes = visible.filter(type => type.unitId === unit.id);
      if (!unitTypes.length) return "";
      const isOpen = state.search.trim() ? !state.closedSearchUnits.has(unit.id) : state.openUnits.has(unit.id);
      const readyCount = new Set(unitTypes.flatMap(type => {
        if (type.generator && !type.reviewLocked) return [(sourceQuestionType(type) || type).id];
        const commonType = commonQuestionType(type);
        return commonType?.generator && !commonType.reviewLocked ? [commonType.id] : [];
      })).size;
      return '<section class="tree-unit ' + (isOpen ? "is-open" : "") + '">' +
        '<div class="tree-unit-row">' + groupCheckbox("unit", unit.id, unitTypes, unit.name) +
        '<button class="tree-unit-toggle" type="button" data-tree-unit="' + unit.id + '" aria-expanded="' + isOpen + '" aria-controls="tree-branch-' + unit.id + '">' +
          '<span class="tree-chevron" aria-hidden="true">›</span><span class="tree-unit-number">' + unit.number + '</span>' +
          '<span class="tree-unit-copy"><strong>' + escapeHtml(unit.name) + '</strong><small>' + readyCount + '개 유형 생성 가능</small></span>' +
        '</button></div>' +
        '<div class="tree-branch" id="tree-branch-' + unit.id + '"' + (isOpen ? ">" : " hidden>") + (isOpen ? (unit.subunits || []).map(subunit => {
          const subunitTypes = unitTypes.filter(type => type.subunitId === subunit.id);
          if (!subunitTypes.length) return "";
          return '<section class="tree-subunit"><div class="tree-subunit-head">' + groupCheckbox("subunit", subunit.id, subunitTypes, subunit.name) + '<span>소단원 ' + String(subunit.number).padStart(2, "0") + '</span><strong>' + escapeHtml(subunit.name) + '</strong></div>' + subunitTypes.map(typeTreeRow).join("") + '</section>';
        }).join("") : "") + '</div>' +
      '</section>';
    };
    const markup = semesters.map(semester => {
      const units = (semester.units || []).map(unitMarkup).join("");
      if (!multiple) return units;
      const semesterTypes = visible.filter(type => type.grade === semester.grade && type.term === semester.term);
      if (!semesterTypes.length) return "";
      return '<section class="tree-semester" data-tree-semester="' + semester.id + '"><div class="tree-semester-head">' + groupCheckbox("semester", semester.id, semesterTypes, semester.label) + '<strong>' + escapeHtml(semester.label) + '</strong></div>' + units + '</section>';
    }).join("");
    $("typeList").innerHTML = markup;
    $("typeList").querySelectorAll("input[data-indeterminate]").forEach(input => { input.indeterminate = true; });
    $("catalogEmpty").hidden = visible.length > 0;
    renderSummary();
  }

  function ensurePreviewPopover() {
    if (previewPopover) return previewPopover;
    previewPopover = document.createElement("aside");
    previewPopover.id = "typePreviewPopover";
    previewPopover.className = "type-preview-popover";
    previewPopover.setAttribute("role", "region");
    previewPopover.setAttribute("aria-label", "유형 예시 미리보기");
    previewPopover.setAttribute("aria-live", "polite");
    previewPopover.hidden = true;
    previewPopover.addEventListener("pointerenter", event => {
      if (event.pointerType !== "mouse") return;
      clearTimeout(previewOpenTimer);
      clearTimeout(previewCloseTimer);
    });
    previewPopover.addEventListener("pointerleave", event => {
      if (event.pointerType === "mouse") schedulePreviewClose(event.relatedTarget);
    });
    previewPopover.addEventListener("click", event => {
      const alternativeButton = event.target.closest("button[data-select-alternative-type]");
      if (alternativeButton) {
        const alternative = typeById.get(alternativeButton.dataset.selectAlternativeType);
        const original = typeById.get(previewAnchor?.dataset.previewTypeId);
        if (original?.reviewLocked && original.alternativeTypeId === alternative?.id &&
            alternative.semesterId === original.semesterId && alternative.unitId === original.unitId &&
            alternative.generator && !alternative.reviewLocked) {
          state.selected.add(alternative.id);
          renderCatalog();
        }
        return;
      }
      const commonButton = event.target.closest("button[data-select-common-type]");
      if (commonButton) {
        const commonType = typeById.get(commonButton.dataset.selectCommonType);
        if (commonType?.generator && !commonType.reviewLocked) {
          state.selected.add(commonType.id);
          renderCatalog();
        }
        return;
      }
      if (!event.target.closest("[data-close-type-preview]")) return;
      const anchor = previewAnchor;
      hideTypePreview();
      anchor?.focus({ preventScroll: true });
    });
    document.querySelector(".selection-metrics").insertAdjacentElement("beforebegin", previewPopover);
    return previewPopover;
  }

  function placeTypePreview(anchor, popover) {
    if (inlinePreview.matches) {
      if (anchor.nextElementSibling !== popover) anchor.insertAdjacentElement("afterend", popover);
      return;
    }
    const metrics = document.querySelector(".selection-metrics");
    if (metrics.previousElementSibling !== popover) metrics.insertAdjacentElement("beforebegin", popover);
  }

  function showTypePreview(typeId, anchor) {
    if (previewAnchor === anchor) return;
    const type = typeById.get(typeId);
    if (!type) return;
    const popover = ensurePreviewPopover();
    const sourcePage = type.book !== "ilpum" && type.sourcePrintedPage !== undefined && type.sourcePrintedPage !== null && type.sourcePrintedPage !== ""
      ? ` · 교재 ${escapeHtml(type.sourcePrintedPage)}쪽`
      : "";
    const source = type.creativePractice
      ? "창작 연습 · 원본 교재 문항이 아니며 독립 검산을 거쳤습니다"
      : type.sourceItemLabel
      ? `원문 ${escapeHtml(type.sourceItemLabel)}${sourcePage}`
      : `${type.grade}학년 ${type.term}학기 분류`;
    const sourceLine = type.sourceRelationship === "downstream-number-corrected-adaptation"
      ? `<div class="type-preview-source"><b>조건 보정 유사문항</b><small>원문 ${escapeHtml(type.sourceItemLabel)}의 풀이 구조 · 하류 방향 명시, 물살 수치 보정</small></div>`
      : `<div class="type-preview-source"><b>유형 예시</b><small>대표 문제 · ${source}</small></div>${type.sourceMeta?.publisherKeyNote ? `<div class="type-preview-source-note">${escapeHtml(type.sourceMeta.publisherKeyNote)}</div>` : ""}`;
    const header = title => `<header><div>${title}</div><button type="button" class="type-preview-close" data-close-type-preview aria-label="미리보기 닫기">×</button></header>`;
    const commonType = commonQuestionType(type);
    if (commonType?.generator && !commonType.reviewLocked) {
      const previewDifficulty = effectiveDifficulty(commonType, state.difficulty);
      const generated = generatorApi.generate(commonType, currentLevel().rank, previewDifficulty, hash(`preview:${commonType.id}`), type.commonPublicVariant ?? (commonType.generationMode === "fixed-verified-pool" ? 0 : commonType.variant ?? 0));
      if (!generated) return;
      const compound = type.sourceRelationship === "same-source-compound-skill" && sourceQuestionType(type) === commonType;
      const commonSourceLine = `<div class="type-preview-source"><b>공통 유형 예시</b><small>${source} · ${compound ? "단면 그리기와 개수 구하기가 한 문제에 포함됩니다." : `${escapeHtml(commonType.sourceItemLabel || "공통 유형")}과 같은 풀이 방법`}</small></div>`;
      popover.innerHTML = `${header(`<span>${type.grade}학년 ${type.term}학기 · ${escapeHtml(type.unitName)}</span><strong>${escapeHtml(typeDisplayName(type))}</strong>`)}${commonSourceLine}<div class="type-preview-question">${renderMathNotation(generated.prompt)}</div><footer class="type-preview-common-action"><span>${compound ? "같은 원문의 전체 문항으로 연결됩니다." : "같은 탐구의 양초 예제와 풀이가 같습니다."}</span><button type="button" data-select-common-type="${escapeHtml(commonType.id)}">공통 유형 선택</button></footer>`;
    } else if (!type.generator || type.reviewLocked) {
      const reviewReason = type.reviewReason || "원문 구조와 정답을 더 확인해야 합니다.";
      const alternative = availableAlternative(type);
      const canOfferAlternative = Boolean(alternative);
      const alternativeAction = canOfferAlternative ? `<footer class="type-preview-common-action"><span>선택 가능: ${escapeHtml(typeDisplayName(alternative))}</span><button type="button" data-select-alternative-type="${escapeHtml(alternative.id)}">유사문항 선택</button></footer>` : "";
      const notice = canOfferAlternative ? "이 유형은 준비 중입니다. 검증된 유사문항을 선택할 수 있습니다." : `검수 대기 · ${reviewReason}`;
      popover.innerHTML = `${header(`<span>${type.grade}학년 ${type.term}학기 · ${escapeHtml(type.unitName)}</span><strong>${escapeHtml(typeDisplayName(type))}</strong>`)}${sourceLine}<footer class="${canOfferAlternative ? 'type-preview-alternative-notice' : ''}">${escapeHtml(notice)}</footer>${alternativeAction}`;
    } else {
      const previewDifficulty = effectiveDifficulty(type, state.difficulty);
      const generated = textbookQuestion(type, previewDifficulty) || generatorApi.generate(type, currentLevel().rank, previewDifficulty, hash(`preview:${type.id}`), type.generationMode === "fixed-verified-pool" ? 0 : type.variant ?? 0);
      if (!generated) return;
      const exampleSource = isSingleDifficultyVariant(generated)
        ? `<div class="type-preview-source"><b>유사문항</b><small>${source}</small></div>`
        : sourceLine;
      popover.innerHTML = `${header(`<span>${type.grade}학년 ${type.term}학기 · ${escapeHtml(type.unitName)} · ${difficultyBandLabel(type)}</span><strong>${escapeHtml(shownQuestionLabel(type, generated))}</strong>`)}${exampleSource}<div class="type-preview-question">${renderMathNotation(generated.prompt)}</div><footer>${escapeHtml(worksheetDifficultyLabel(previewDifficulty))} · 고정된 유형 예시</footer>`;
    }
    previewAnchor?.classList.remove("is-previewing");
    previewAnchor?.setAttribute("aria-expanded", "false");
    previewAnchor = anchor;
    anchor.classList.add("is-previewing");
    anchor.setAttribute("aria-expanded", "true");
    placeTypePreview(anchor, popover);
    popover.hidden = false;
    const previewQuestion = popover.querySelector(".type-preview-question");
    if (type.sourceMeta?.figurePalette === "monochrome" && previewQuestion) {
      previewQuestion.classList.add("is-monochrome");
      previewQuestion.querySelectorAll("svg").forEach(thinFigureLines);
    }
    document.body.classList.add("is-type-preview-open");
  }

  function hideTypePreview() {
    clearTimeout(previewOpenTimer);
    clearTimeout(previewCloseTimer);
    if (previewPopover) previewPopover.hidden = true;
    if (previewAnchor) {
      previewAnchor.classList.remove("is-previewing");
      previewAnchor.setAttribute("aria-expanded", "false");
    }
    previewAnchor = null;
    previewPinned = false;
    document.body.classList.remove("is-type-preview-open");
  }

  function schedulePreviewClose(nextTarget) {
    if (previewPinned || !previewAnchor || previewAnchor.contains(nextTarget) || previewPopover.contains(nextTarget)) return;
    clearTimeout(previewCloseTimer);
    previewCloseTimer = setTimeout(hideTypePreview, 400);
  }

  function activateTypePreview(row, fromKeyboard = false) {
    clearTimeout(previewOpenTimer);
    clearTimeout(previewCloseTimer);
    if (previewAnchor === row && previewPinned) {
      hideTypePreview();
      return;
    }
    showTypePreview(row.dataset.previewTypeId, row);
    if (previewAnchor !== row) return;
    previewPinned = true;
    if (fromKeyboard) previewPopover.querySelector("[data-close-type-preview]")?.focus({ preventScroll: true });
  }
  inlinePreview.addEventListener("change", () => {
    if (previewAnchor) placeTypePreview(previewAnchor, previewPopover);
  });

  function distinctQuestionPools(selected) {
    const pools = new Map();
    for (const type of selected.filter(type => type?.generator && !type.reviewLocked)) {
      const canonical = type.book === "ilpum" ? typeById.get(type.copyOfTypeId) || type : type;
      const identity = canonical.generationMode === "fixed-verified-pool" && canonical.sourceItemId
        ? JSON.stringify([canonical.semesterId, canonical.sourceItemId, canonical.generator])
        : JSON.stringify([canonical.id]);
      const existing = pools.get(identity);
      if (!existing || Number(type.verifiedVariantCount) > Number(existing.verifiedVariantCount)) pools.set(identity, type);
    }
    return [...pools.values()];
  }

  function textbookOriginal(type) {
    try {
      const original = generatorApi.textbookOriginal?.(type);
      return original && typeof original.prompt === "string" && original.prompt.trim()
        && original.answer !== undefined && original.answer !== null && String(original.answer).trim()
        && typeof original.solution === "string" && original.solution.trim() ? original : null;
    } catch (error) { return null; }
  }

  function textbookSimilars(type) {
    try {
      return (generatorApi.textbookSimilars?.(type) || []).filter(question => question
        && typeof question.prompt === "string" && question.prompt.trim()
        && question.answer !== undefined && question.answer !== null && String(question.answer).trim()
        && typeof question.solution === "string" && question.solution.trim());
    } catch (error) { return []; }
  }

  function compositionSummary(selected) {
    const targets = distinctQuestionPools(selected);
    const requestedOriginals = targets.length * state.originalCount;
    const requestedSimilars = targets.length * state.similarCount;
    const missingOriginals = [];
    const unsupportedTypes = [];
    let estimatedCount = 0;
    for (const type of targets) {
      if (state.originalCount) {
        if (textbookOriginal(type)) estimatedCount += 1;
        else missingOriginals.push(type);
      }
      if (!state.similarCount) continue;
      const requestedDifficulty = Number(state.difficulty);
      const actualDifficulty = effectiveDifficulty(type, requestedDifficulty);
      if (requestedDifficulty !== 0 && actualDifficulty === 0) unsupportedTypes.push(type);
      const curatedCount = actualDifficulty === 0 ? textbookSimilars(type).length : 0;
      const capacity = type.generationMode === "fixed-verified-pool"
        ? curatedCount + (Number(type.verifiedVariantCount) || 0)
        : Infinity;
      const expected = Math.min(state.similarCount, capacity);
      estimatedCount += expected;
    }
    return {
      requestedOriginals,
      requestedSimilars,
      requestedCount: requestedOriginals + requestedSimilars,
      compositionTypeCount: targets.length,
      duplicatePoolCount: selected.length - targets.length,
      estimatedCount,
      missingOriginals,
      unsupportedTypes
    };
  }

  function renderSummary() {
    const selected = selectedQuestionTypes();
    const summary = compositionSummary(selected);
    $("selectedTypeCount").textContent = selected.length;
    $("selectedQuestionCount").textContent = summary.estimatedCount;
    $("selectedTypeSummary").textContent = `${selected.length}개`;
    $("selectedQuestionSummary").textContent = `${summary.estimatedCount}문항`;
    const notices = [];
    if (summary.missingOriginals.length) notices.push(`원본 기록이 없는 유형 ${summary.missingOriginals.length}개는 원본 문제를 싣지 않습니다.`);
    if (summary.unsupportedTypes.length) notices.push(`난이도 변경 미지원 ${summary.unsupportedTypes.length}개 유형은 그대로 출제합니다.`);
    if (summary.duplicatePoolCount) notices.push(`같은 원문 문항 묶음으로 연결된 유형 ${summary.duplicatePoolCount}개는 한 번만 구성합니다.`);
    if (state.originalCount === 0 && state.similarCount === 0) notices.push("원본 문제와 유사문제를 모두 0개로 만들 수는 없습니다.");
    $("compositionNotice").hidden = notices.length === 0;
    $("compositionNotice").textContent = notices.join(" ");
    const capacityNotice = $("selectionCapacityNotice");
    const isShort = summary.estimatedCount < summary.requestedCount;
    capacityNotice.hidden = !notices.length && !isShort;
    capacityNotice.textContent = [
      ...notices,
      isShort ? `요청한 ${summary.requestedCount}문항 중 현재 만들 수 있는 것으로 확인된 문항은 ${summary.estimatedCount}문항입니다.` : ""
    ].filter(Boolean).join(" ");
    const hasOutput = summary.estimatedCount > 0 && (state.originalCount > 0 || state.similarCount > 0);
    $("generateButton").disabled = !selected.length || !hasOutput || (state.originalCount === 0 && state.similarCount === 0);
    $("selectedTypeList").innerHTML = selected.length ? selected.map(type =>
      '<div><span><b>' + escapeHtml(type.subunitName) + ' · ' + escapeHtml(typeDisplayName(type)) + '</b><small>' + type.grade + '학년 ' + type.term + '학기 · ' + type.unitNumber + '단원 ' + escapeHtml(type.unitName) + ' · ' + difficultyBandLabel(type) + (type.generationMode === "fixed-verified-pool" ? ' · 검증 문항 ' + type.verifiedVariantCount + '개' : '') + '</small></span>' +
      '<button type="button" data-remove-type="' + type.id + '" aria-label="' + escapeHtml(typeDisplayName(type)) + ' 선택 해제">×</button></div>'
    ).join("") : '<p>왼쪽 교육과정 트리에서 유형을 선택하세요.</p>';
  }

  let difficultyStatsPromise = null;
  async function renderDifficultySupportStats() {
    const container = $("difficultySupportStats");
    if (container.dataset.ready === "true" || difficultyStatsPromise) return difficultyStatsPromise;
    container.textContent = "학년·학기·책별 난이도 지원 현황을 계산하고 있습니다.";
    difficultyStatsPromise = (async () => {
      const groups = new Map();
      let processed = 0;
      for (const type of types) {
        if (!type.generator || type.reviewLocked) continue;
        const key = JSON.stringify([type.grade, type.term, type.book]);
        const group = groups.get(key) || { grade: type.grade, term: type.term, book: type.book, total: 0, easy: 0, hard: 0 };
        group.total += 1;
        if (supportsDifficulty(type, -1)) group.easy += 1;
        if (supportsDifficulty(type, 1)) group.hard += 1;
        groups.set(key, group);
        processed += 1;
        if (processed % 40 === 0) await new Promise(resolve => setTimeout(resolve, 0));
      }
      container.innerHTML = [...groups.values()].sort((left, right) => left.grade - right.grade || left.term - right.term || left.book.localeCompare(right.book)).map(group => {
        const bookName = BOOK_NAMES[group.book] || "심화";
        return `<div class="difficulty-support-row"><strong>${group.grade}학년 ${group.term}학기 · ${escapeHtml(bookName)}</strong><span>더 쉽게 ${group.easy}/${group.total} · 더 어렵게 ${group.hard}/${group.total} · 미지원은 그대로</span></div>`;
      }).join("") || "지원 현황이 없습니다.";
      container.dataset.ready = "true";
    })().catch(error => {
      container.textContent = "난이도 지원 현황을 계산하지 못했습니다.";
      difficultyStatsPromise = null;
    });
    return difficultyStatsPromise;
  }

  function updateApprovalButtons() {
    $("gradeFilter").querySelectorAll("button[data-grade]").forEach(button => {
      button.disabled = ![1, 2].some(term => bankAccess.canAccess(Number(button.dataset.grade), term));
    });
    $("termFilter").querySelectorAll("button[data-term]").forEach(button => {
      button.disabled = !bankAccess.canAccess(state.grade, Number(button.dataset.term));
    });
    // 교재 선택에는 현재 학기에 연결된 교재만 표시한다.
    const semester = currentSemester();
    const books = new Set((semester?.units || []).map(unit => unit.book || "simwha"));
    if (!books.has(state.book)) { state.book = "simwha"; state.unitId = ""; }
    const bookFilter = $("bookFilter");
    if (bookFilter) {
      bookFilter.hidden = books.size < 2;
      if ($("bookCaption")) $("bookCaption").hidden = books.size < 2;
      bookFilter.querySelectorAll("button[data-book]").forEach(button => {
        button.hidden = button.disabled = !books.has(button.dataset.book);
      });
      refreshSegments("bookFilter", "book", state.book);
    }

    // 2026-11-30: 맨 위 설명과 유형 목록 머리표도 고른 교재 이름을 따른다(실력을 골라도 "심화"로 남던 것).
    const bookName = BOOK_NAMES[state.book] || "심화";
    if ($("bankIntro")) $("bankIntro").textContent = state.book === "ilpum"
      ? "일품 문항을 개념탐구, 예제, Mission, 확인학습 순서로 보고 문항 번호로 골라 보세요."
      : `원본 ${bookName} 문제를 한 문제 한 유형으로 나누고, 학년·학기와 단원에 맞춰 정리했습니다.`;
    if ($("treeStandard")) $("treeStandard").textContent = `${bookName} 문제은행`;
  }

  function bindSegment(containerId, dataKey, stateKey, transform = value => value) {
    $(containerId).addEventListener("click", event => {
      const button = event.target.closest(`button[data-${dataKey}]`);
      if (!button || button.disabled) return;
      const nextValue = transform(button.dataset[dataKey]);
      if ((stateKey === "grade" && ![1, 2].some(term => bankAccess.canAccess(nextValue, term)))
        || (stateKey === "term" && !bankAccess.canAccess(state.grade, nextValue))) return;
      state[stateKey] = nextValue;
      if (stateKey === "grade" && !bankAccess.canAccess(state.grade, state.term)) {
        state.term = bankAccess.allowedPairs().find(pair => pair.grade === state.grade)?.term ?? state.term;
        refreshSegments("termFilter", "term", state.term);
      }
      refreshSegments(containerId, dataKey, state[stateKey]);
      if (stateKey === "grade" || stateKey === "term") {
        updateApprovalButtons();
        state.unitId = "";
        renderUnitOptions();
        renderCatalog();
      } else if (stateKey === "book") {
        state.unitId = "";
        updateApprovalButtons();
        renderUnitOptions();
        renderCatalog();
      } else if (stateKey === "level") {
        renderCatalog();
      }
    });
    updateApprovalButtons();
  }

  // 인쇄 명조(print-typography.css)는 인쇄 때만 쓰인다. 문제지를 처음 만들 때 한 번 받아 두어야 바로 인쇄·PDF로 저장해도
  // 글자가 빠지거나 대체 글꼴로 찍히지 않는다(목록만 보는 사용자는 받지 않는다).
  let printFontsLoading = null;
  function preloadPrintFonts() {
    if (!printFontsLoading) {
      try {
        printFontsLoading = document.fonts?.load
          ? Promise.all(["400", "600", "700"].map(weight => document.fonts.load(`${weight} 16px "HSE Print Serif"`, "가㉠1").catch(() => [])))
          : Promise.resolve();
      } catch (error) { printFontsLoading = Promise.resolve(); }
    }
    return printFontsLoading;
  }

  // 원본 기록이 있을 때만 정확한 원본 문제를 돌려준다. 난이도 선택은 유사문제에만 적용한다.
  function textbookQuestion(type, difficulty) {
    return Number(difficulty) === 0 ? textbookOriginal(type) : null;
  }

  function buildQuestions() {
    preloadPrintFonts();
    const selected = selectedQuestionTypes().filter(type => type?.generator && !type.reviewLocked && bankAccess.canAccess(type.grade, type.term));
    const targets = distinctQuestionPools(selected);
    if (!selected.length || !targets.length) return;
    if (state.originalCount === 0 && state.similarCount === 0) {
      alert("원본 문제와 유사문제를 모두 0개로 만들 수는 없습니다.");
      return;
    }
    state.generation += 1;
    const level = currentLevel();
    const replayed = Number.isInteger(pendingSeed);
    const baseSeed = replayed ? pendingSeed >>> 0 : (Date.now() + state.generation * 1000003) >>> 0;
    pendingSeed = null;
    state.lastSeed = baseSeed;
    const seenPrompts = new Set();
    const seenPoolIndicesByType = new Map();
    const seenCompoundQuestions = new Set();
    const nextQuestions = [];
    const missingOriginals = [];
    const insufficientSimilars = [];
    const unsupportedTypes = [];
    const generationErrors = [];
    const requestedOriginals = targets.length * state.originalCount;
    const requestedSimilars = targets.length * state.similarCount;
    const appendQuestion = (generated, type, compositionRole, difficulty, fromGenerator = false) => {
      if (!generated || typeof generated.prompt !== "string" || !generated.prompt.trim()
        || generated.answer === undefined || generated.answer === null || !String(generated.answer).trim()
        || typeof generated.solution !== "string" || !generated.solution.trim() || seenPrompts.has(generated.prompt)) return false;
      if (fromGenerator && type.generationMode === "fixed-verified-pool" && generated.generationMode !== "fixed-verified-pool") {
        throw new Error(`${typeDisplayName(type)}의 검증 문항 묶음을 불러오지 못했습니다.`);
      }
      const typePoolIndices = seenPoolIndicesByType.get(type.id) || new Set();
      if (generated.generationMode === "fixed-verified-pool") {
        if (!Number.isInteger(generated.verifiedPoolIndex) || generated.verifiedPoolIndex < 0
          || generated.verifiedPoolIndex >= Number(type.verifiedVariantCount) || typePoolIndices.has(generated.verifiedPoolIndex)) return false;
        if (Number(generated.verifiedVariantCount) !== Number(type.verifiedVariantCount)) {
          throw new Error(`${typeDisplayName(type)}의 검증 문항 수가 분류표와 다릅니다.`);
        }
      }
      if (fromGenerator && type.sourceRelationship === "same-source-compound-owner") {
        if (generated.sourceItemId !== type.sourceItemId || generated.rawSourceItemId !== type.rawSourceItemId
          || generated.generator !== type.generator || generated.generationMode !== "fixed-verified-pool"
          || generated.verifiedVariantId !== `${type.sourceItemId}:v${generated.verifiedPoolIndex}`
          || typeof generated.structuralFingerprint !== "string" || !generated.structuralFingerprint.trim()
          || seenCompoundQuestions.has(generated.structuralFingerprint)) throw new Error(`${typeDisplayName(type)}의 문항 연결이나 검증 식별자가 다릅니다.`);
        seenCompoundQuestions.add(generated.structuralFingerprint);
      }
      if (generated.generationMode === "fixed-verified-pool") {
        typePoolIndices.add(generated.verifiedPoolIndex);
        seenPoolIndicesByType.set(type.id, typePoolIndices);
      }
      seenPrompts.add(generated.prompt);
      nextQuestions.push({
        ...generated,
        number: nextQuestions.length + 1,
        type,
        level,
        difficultyValue: difficulty,
        compositionRole,
        difficulty: worksheetDifficultyLabel(difficulty)
      });
      return true;
    };
    try {
      for (const [typeIndex, type] of targets.entries()) {
        if (state.originalCount) {
          const original = textbookQuestion(type, 0);
          if (!original || !appendQuestion(original, type, "original", 0)) missingOriginals.push(type);
        }
        if (!state.similarCount) continue;
        const requestedDifficulty = Number(state.difficulty);
        const difficulty = effectiveDifficulty(type, requestedDifficulty);
        if (requestedDifficulty !== 0 && difficulty === 0) unsupportedTypes.push(type);
        let actualSimilarCount = 0;
        if (difficulty === 0) {
          for (const candidate of textbookSimilars(type)) {
            if (actualSimilarCount >= state.similarCount) break;
            if (appendQuestion(candidate, type, "similar", difficulty)) actualSimilarCount += 1;
          }
        }
        const fixedPool = type.generationMode === "fixed-verified-pool";
        const attemptLimit = fixedPool
          ? Math.max(0, Number(type.verifiedVariantCount) || 0)
          : Math.max(32, Math.min(2048, state.similarCount * 20));
        for (let attempt = 0; actualSimilarCount < state.similarCount && attempt < attemptLimit; attempt += 1) {
          const seed = (baseSeed + typeIndex * 7919 + attempt * 104729 + hash(type.id)) >>> 0;
          let candidate;
          try { candidate = generatorApi.generate(type, level.rank, difficulty, seed, attempt); }
          catch (error) { generationErrors.push(type); break; }
          if (appendQuestion(candidate, type, "similar", difficulty, true)) actualSimilarCount += 1;
        }
        if (actualSimilarCount < state.similarCount) insufficientSimilars.push({ type, requested: state.similarCount, actual: actualSimilarCount });
      }
    } catch (error) {
      alert(error?.message || "검증 문항을 구성하지 못했습니다. 이전 문제는 그대로 유지됩니다.");
      return;
    }
    if (!nextQuestions.length) {
      alert("원본 기록이 있거나 만들 수 있는 유사문제를 선택해 주세요.");
      return;
    }
    state.questions = nextQuestions;
    state.compositionResult = {
      requestedOriginals,
      requestedSimilars,
      actualOriginals: nextQuestions.filter(question => question.compositionRole === "original").length,
      actualSimilars: nextQuestions.filter(question => question.compositionRole === "similar").length,
      missingOriginals,
      insufficientSimilars,
      unsupportedTypes,
      generationErrors
    };
    state.view = "problem";
    state.solutionViewerIndex = 0;
    renderWorksheet();
    document.querySelector(".bank-layout").hidden = true;
    $("worksheet").hidden = false;
    scrollTo({ top: 0, behavior: "smooth" });
    // 자료실: 만든 문제지를 「내 문제지」에 남긴다(saved.js). 저장본을 그대로 다시 연 것은 replayed로 알린다.
    document.dispatchEvent(new CustomEvent("hse-worksheet-built", { detail: { replayed } }));
  }

  function watermark() {
    if (!$("watermarkToggle").checked) return "";
    const name = escapeHtml($("studentNameInput").value.trim() || "G-FIELD");
    return `<div class="watermark" aria-hidden="true"><span>${name} · 지필드 영재교육</span><span>${name} · 지필드 영재교육</span><span>${name} · 지필드 영재교육</span></div>`;
  }

  function chunk(values, size) {
    const result = [];
    for (let index = 0; index < values.length; index += size) result.push(values.slice(index, index + size));
    return result;
  }

  function isCompactFractionProblem(question) {
    const prompt = String(question?.prompt || "");
    const fractions = (prompt.match(/class="math-fraction"/g) || []).length;
    const blocks = (prompt.match(/<(?:p|li|div|br)\b/gi) || []).length;
    const text = prompt.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const eligibleFractionCount = fractions >= 3 || question?.type?.id === "4-2-u1-t6-2";
    return eligibleFractionCount && fractions <= 6 && blocks <= 4 && text.length <= 180
      && !/<(?:svg|table|img|canvas|style|figure)\b/i.test(prompt);
  }

  function needsWidePrint(question) {
    const prompt = String(question?.prompt || "");
    if (prompt.includes("source62-layer-cut-problem")) return true;
    if (prompt.includes('data-reference-role="source-given-worked-example"')) return true;
    const fractionCount = (prompt.match(/class="math-fraction"/g) || []).length;
    const equations = [...prompt.matchAll(/class="[^"]*equation[^"]*"[^>]*>([\s\S]*?)<\/div>/g)]
      .map(match => match[1].replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/\s+/g, " ").trim());
    return (fractionCount >= 3 && !isCompactFractionProblem(question)) || equations.some(equation => {
      const operatorCount = (equation.match(/[+\-×÷=<>]/g) || []).length;
      return equation.length >= 72 || operatorCount >= 5 || equation.includes("↔");
    });
  }

  function problemWeight(question) {
    // The tagged difficulty prompts have been checked at half-page print width.
    if (question.difficultyPool && /data-r02-geometry|data-four-up-balanced/.test(question.prompt)) return 1;
    if (question.type?.book === "ilpum" && question.prompt.includes("data-four-up-balanced")) return 1;
    // These mixed-calculation prompts fit four-up with the compact print style.
    if (["5-1-u1-t1", "5-1-u1-t1-2", "5-1-u1-t1-3", "5-1-u1-t1-4"].includes(question.type?.id)) return 1;
    // These parallel-line diagrams fit a standard four-up cell.
    if (["4-2-u4-t1-2", "4-2-u4-t1-3", "4-2-u4-t1-7", "4-2-u4-t2-6", "4-2-u4-t1-6"].includes(question.type?.id)) return 1;
    // These four fraction word problems fit the standard four-up cell.
    if (["4-2-u1-t1", "4-2-u1-t1-4", "4-2-u1-t3-10", "4-2-u1-t6"].includes(question.type?.id)) return 1;
    // These compact fraction prompts fit a half-page cell despite having three
    // or more fraction elements. Keep the wide fallback for longer equations.
    if (["5-2-u2-e1-example-4-synthetic", "5-2-u2-e4-mission-2-synthetic"].includes(question.sourceItemId)) return 1;
    // Verified page 17 fraction missions fit the standard four-up cell.
    if (/^5-2-u2-e2-mission-[1-5]-original$/.test(question.sourceItemId || "")) return 1;
    // The four short equations stack within a half-page column in print.
    if (["5-2-u2-practice-71-original", "5-2-u2-practice-71-count-similar"].includes(question.sourceItemId)) return 1; // Four short inline fractions fit the standard column.
    if (question.sourceItemId === "5-2-u2-practice-74-original") return 1; // The three short symbolic fractions fit the standard column.
    if (question.sourceItemId === "5-2-u4-e2-example-1") return 1;
    if (["4-2-u5-t1-2", "4-2-u5-t1-3", "4-2-u5-t1-6", "4-2-u5-t1-9", "4-2-u5-t1-5", "4-2-u5-t1-10", "4-2-u5-t2-2", "4-2-u5-t2-6", "4-2-u5-t2-3", "4-2-u5-t2-4", "4-2-u5-t2-7", "4-2-u5-t2-8", "4-2-u5-t1", "4-2-u5-t2-9", "4-2-u5-t2-10", "4-2-u5-t1-4", "4-2-u5-t1-7", "4-2-u5-t1-8"].includes(question.type?.id)) return 1;
    if (question.sourceItemId?.startsWith("6-2-u4-e2-")) return question.sourceItemId.endsWith("exploration") ? 3 : 1.5;
    if (question.sourceItemId?.startsWith("6-2-u4-e1-")) return question.sourceItemId.endsWith("example-4") ? 3 : 1.5;
    if (question.prompt.includes("source62-final-problem")) return 3;
    if (question.prompt.includes("source62-layer-cut-problem")) return 3;
    if (question.prompt.includes('data-reference-role="source-given-worked-example"')) return 4;
    if (question.prompt.includes("source62-t-pattern-given") && question.difficultyLevel === 0 && question.layerCue?.rows?.length > 26) return 6;
    if (question.prompt.includes("source62-stack-dotgrid")) return 1.5;
    if (question.prompt.includes("source62-exploration-given")) return question.difficultyLevel === 2 ? 3 : 1.5;
    if (question.prompt.includes("source62-three-point-given")) return question.difficultyLevel === 2 ? 3 : 1.5;
    if (question.prompt.includes("source62-t-pattern-given") || question.prompt.includes("source62-stair1-given") || question.prompt.includes("source62-border-given") || question.prompt.includes("source62-notched-given") || question.prompt.includes("source62-opposite-removal-given") || question.prompt.includes("source62-cube-addition-given") || question.prompt.includes("source62-colored-cut-given")) return 3;
    const graphCount = (question.prompt.match(/class="graph-figure"/g) || []).length;
    const hasSource61VolumeE4 = question.prompt.includes("source61-volume-e4-diagram");
    const hasSource61E2Example2 = question.prompt.includes("source61-e2ex2-diagram");
    const hasSource61E2Example4 = question.prompt.includes("source61-e2ex4-diagram");
    const hasSource61E2Mission6 = question.prompt.includes("source61-e2m6-diagram");
    const hasSource61E4Example1 = question.prompt.includes("source61-e4ex1-diagram");
    const hasSource42ParallelAngle = question.prompt.includes("source42-pa");
    const hasSource42PerpendicularParallel = question.prompt.includes("source42-pp");
    return needsWidePrint(question) || hasSource61VolumeE4 || hasSource61E2Example2 || hasSource61E2Example4 || hasSource61E2Mission6 || hasSource61E4Example1
      ? 6
      : hasSource42ParallelAngle || hasSource42PerpendicularParallel || graphCount === 1
        ? 3
        : graphCount > 1
          ? 6
          : 1;
  }

  // 2026-11-30 원장님 기준: 문제 묶음은 언제나 다단. 무거운 문제도 한 쪽을 혼자 차지하지 않고
  // 반쪽(한 단)에 놓이도록 쪽 나누기에서는 무게를 3(한 쪽에 두 문제)까지만 센다.
  function layoutWeight(question) {
    return Math.min(3, problemWeight(question));
  }

  function paginateWeightedProblems(questions) {
    const pages = [];
    let page = [];
    let weight = 0;
    questions.forEach(question => {
      const questionWeight = layoutWeight(question);
      if (page.length && weight + questionWeight > 6) {
        pages.push(page);
        page = [];
        weight = 0;
      }
      page.push(question);
      weight += questionWeight;
    });
    if (page.length) pages.push(page);
    return pages;
  }

  function paginateProblems(questions) {
    if (questions.length && questions.every(question => layoutWeight(question) < 3)) {
      return chunk(questions, 4).map(page => ({ questions: page, paired: true, fourUp: true }));
    }
    // A large question must not disable four-up layout for every other page.
    // Keep the existing larger-question layout, while grouping adjacent short
    // questions into their own four-up pages in the original order.
    if (questions.some(question => layoutWeight(question) < 3)) {
      const runs = [];
      for (const question of questions) {
        const short = layoutWeight(question) < 3;
        if (!runs.length || runs[runs.length - 1].short !== short) runs.push({ short, questions: [] });
        runs[runs.length - 1].questions.push(question);
      }
      return runs.flatMap(run => paginateProblems(run.questions));
    }
    const usesGeometryPairing = question => question.prompt.includes("source42-pa") || question.prompt.includes("source42-pp");
    if (!questions.some(usesGeometryPairing)) {
      return paginateWeightedProblems(questions).map(page => ({ questions: page, paired: false }));
    }
    const pages = [];
    let page = [];
    let height = 0;
    const flushPage = () => {
      if (!page.length) return;
      pages.push({ questions: page, paired: true });
      page = [];
      height = 0;
    };

    for (let index = 0; index < questions.length;) {
      const question = questions[index];
      if (layoutWeight(question) >= 6) {
        flushPage();
        pages.push({ questions: [question], paired: false });
        index += 1;
        continue;
      }

      const row = [question];
      const next = questions[index + 1];
      if (next && layoutWeight(next) < 6) row.push(next);
      const rowHeight = row.every(item => item.prompt.includes("source42-pac2m3")) ? 1.5
        : row.some(item => layoutWeight(item) >= 3) ? 2 : 1;
      if (page.length && height + rowHeight > 3) flushPage();
      page.push(...row);
      height += rowHeight;
      index += row.length;
    }
    flushPage();
    return pages;
  }

  function problemPromptHtml(question) {
    const html = renderMathNotation(question.prompt);
    if (question.type?.id === "5-1-u1-t1") {
      const container = document.createElement("div");
      container.innerHTML = html;
      const equation = container.querySelector('.equation[data-mixed-kind="e1-exploration-set"]');
      for (const node of equation?.childNodes || []) {
        if (node.nodeType !== Node.TEXT_NODE) continue;
        const tail = node.textContent.match(/(\s×\s\d+\s\+\s\d+\s=\s□)$/);
        if (!tail) continue;
        const prefix = document.createElement("span");
        prefix.className = "mixed-calculation-prefix";
        prefix.textContent = node.textContent.slice(0, -tail[1].length);
        const ending = document.createElement("span");
        ending.className = "mixed-calculation-ending";
        ending.textContent = tail[1];
        node.replaceWith(prefix, document.createElement("wbr"), ending);
        break;
      }
      return container.innerHTML;
    }
    if (!["4-2-u5-t1-4", "4-2-u5-t1-7", "4-2-u5-t1-8"].includes(question.type?.id)) return html;
    const container = document.createElement("div");
    container.innerHTML = html;
    const graphs = [...container.children].filter(element => element.classList.contains("graph-figure"));
    if (graphs.length !== 2) return html;
    for (const graph of graphs) {
      const ticks = [...graph.querySelectorAll(".chart-tick")];
      if (ticks.length > 8) ticks.forEach((tick, index) => {
        if ((index % 2 === 1 && index !== ticks.length - 1) || (ticks.length % 2 === 0 && index === ticks.length - 2)) tick.classList.add("paired-dense-hidden");
      });
    }
    const pair = document.createElement("div");
    pair.className = "question-graph-pair";
    graphs[0].before(pair);
    pair.append(...graphs);
    return container.innerHTML;
  }

  // 2026-11-30 원장님 기준: 문제 그림은 책처럼 흑백·가는 선. 그림마다 가장 많이 쓴 선 굵기를 1.2로 맞추고
  // 나머지 선은 같은 비율로 줄인다(강조된 굵은 선은 2.6 이상 유지). 문제 글에 색 이름이 나오면 색을 그대로 둔다.
  const FIGURE_COLOR_WORDS = /(빨간|빨강|파란|파랑|노란|노랑|초록|녹색|주황|보라|분홍|하늘색)/;
  function thinFigureLines(svg) {
    if (svg.parentElement?.closest("svg")) return;
    const shapes = [...svg.querySelectorAll("line,path,polyline,polygon,rect,circle,ellipse")];
    const widths = shapes.map(shape => {
      const style = getComputedStyle(shape);
      return style.stroke === "none" ? 0 : parseFloat(style.strokeWidth) || 0;
    });
    const counts = new Map();
    widths.forEach(width => {
      if (width <= 0) return;
      const key = Math.round(width * 10) / 10;
      counts.set(key, (counts.get(key) || 0) + 1);
    });
    if (!counts.size) return;
    const base = [...counts].sort((a, b) => b[1] - a[1] || b[0] - a[0])[0][0];
    if (base <= 1.3) return;
    const factor = 1.2 / base;
    shapes.forEach((shape, index) => {
      const width = widths[index];
      if (width <= 0) return;
      // 기본 선보다 눈에 띄게 굵은 선은 문제의 "굵은 선"·외곽 강조이므로 2.6 이상으로 남긴다.
      const next = width > base * 1.4 ? Math.max(width * factor, Math.min(width, 2.6)) : width * factor;
      shape.style.setProperty("stroke-width", next.toFixed(2), "important");
    });
  }

  function bookStyleProblemFigures(root) {
    root.querySelectorAll(".question-item").forEach(item => {
      const prompt = item.querySelector(".question-prompt");
      if (!prompt || !prompt.querySelector("svg")) return;
      const palette = typeById.get(item.dataset.typeId)?.sourceMeta?.figurePalette;
      if (palette !== "monochrome" && FIGURE_COLOR_WORDS.test(prompt.textContent)) item.dataset.colorFigure = "true";
      prompt.querySelectorAll("svg").forEach(thinFigureLines);
    });
  }

  function renderProblems() {
    $("problemView").innerHTML = paginateProblems(state.questions).map(({ questions: page, paired, fourUp }, pageIndex) => `<section class="print-page${paired ? " print-page--paired" : page.length === 1 ? " print-page--single" : ""}${fourUp ? " print-page--four-up" : ""}${fourUp && page.every(question => question.prompt.includes("data-r04-geometry")) ? " print-page--equal-rows" : ""}">
      <div class="page-label">문제 ${pageIndex + 1}</div>
      <div class="question-grid">${page.map(question => `<article id="question-${question.number}" class="question-item" data-type-id="${escapeHtml(question.type.id)}"${isCompactFractionProblem(question) ? ' data-compact-fraction="true"' : ""}>
        <header><b>${question.number}</b><span>${question.type.grade}학년 ${question.type.term}학기 · ${escapeHtml(question.type.unitName)} · ${escapeHtml(worksheetQuestionLabel(question.type, question))}</span><em>${escapeHtml(question.difficulty)}</em></header>
        <div class="question-prompt">${problemPromptHtml(question)}</div>
        ${question.type.id === "5-2-u5-e1-exploration" ? `<div class="answer-line p48ex1-answers" aria-label="각 물음의 답"><span>①</span><span>②</span><span>③</span><span>④</span><span>⑤</span><span>⑥</span></div>` : '<div class="answer-line">답</div>'}
      </article>`).join("")}</div>${watermark()}
    </section>`).join("");
    bookStyleProblemFigures($("problemView"));
  }

  function renderSolutions() {
    const solutionPages = [];
    let solutionPage = [];
    let solutionWeight = 0;
    state.questions.forEach(question => {
      const hasVisual = Boolean(question.answerVisual) || /<svg\b|class="(?:graph-figure|diagram-pair|source41-)/.test(question.solution || "");
      const hasSource61E2Example2 = String(question.answerVisual || "").includes("source61-e2ex2-diagram");
      const hasSource61E2Example4 = String(question.answerVisual || "").includes("source61-e2ex4-diagram");
      const hasSource61E2Mission6 = String(question.answerVisual || "").includes("source61-e2m6-diagram");
      const hasSource61E4Example1 = String(question.answerVisual || "").includes("source61-e4ex1-diagram");
      const hasCompactAnswerVisual = String(question.answerVisual || "").includes('data-print-weight="compact"');
      const hasBorderTwoHeightTables = question.generator === "sourceGrade6SecondSpaceE2BorderDifference" && question.difficultyLevel === 2;
      const hasNotchedTwoStates = question.generator === "sourceGrade6SecondSpaceE2NotchedVisibility" && question.difficultyLevel === 2;
      const hasCubeAdditionClasses = question.generator === "sourceGrade6SecondSpaceE4SingleCubeAddition" || question.sourceItemId === "6-2-u3-e4-mission-4";
      const hasColoredCutPair = ["sourceGrade6SecondSpaceE4ColoredPlaneCut", "sourceGrade6SecondSpaceE4ThreePointPrismCut"].includes(question.generator);
      const ratioE2Text = question.sourceItemId?.startsWith("6-2-u4-e2-") && !question.answerKeyVisual;
      const source52RoundingMission = question.sourceItemId?.startsWith("5-2-u1-e2-mission-");
      const source52RoundingApplicationExploration = question.sourceItemId?.startsWith("5-2-u1-e3-exploration-");
      const source52DicePage54 = question.sourceItemId === "5-2-u5-e4-exploration-1" || /^5-2-u5-e4-example-4-[1-4]$/.test(question.sourceItemId || "");
      const source52DicePage55 = /^5-2-u5-e4-mission-[1-6]$/.test(question.sourceItemId || "");
      const source52PackingPractice = question.sourceItemId === "5-2-u5-check108-q8-packing-synthetic";
      const source52GridPractice = question.sourceItemId === "5-2-u5-e1-mission-1-grid-synthetic";
      const source52ArrowPractice = question.sourceItemId === "5-2-u5-check113-q43-arrow-synthetic";
      const source52TrapezoidMission = question.sourceItemId === "5-2-u3-e4-mission-6";
      const source52EquilateralExample = question.sourceItemId === "5-2-u3-e4-example-2";
      const weight = source52RoundingMission ? 2 : ratioE2Text ? question.sourceItemId.endsWith("exploration") ? 4 : 2 : source52DicePage54 || source52DicePage55 || source52ArrowPractice || source52TrapezoidMission || source52EquilateralExample || hasSource61E2Example2 || hasSource61E2Example4 || hasSource61E2Mission6 || hasSource61E4Example1 || hasBorderTwoHeightTables || hasNotchedTwoStates || hasCubeAdditionClasses ? 8 : source52PackingPractice || source52GridPractice || hasColoredCutPair ? 4 : hasCompactAnswerVisual ? 2.5 : hasVisual ? 3 : 1;
      const solutionPageLimit = source52RoundingMission ? 6 : source52RoundingApplicationExploration ? 5 : 8;
      if (solutionPage.length && (solutionPage.length >= 8 || solutionWeight + weight > solutionPageLimit)) {
        solutionPages.push(solutionPage);
        solutionPage = [];
        solutionWeight = 0;
      }
      solutionPage.push(question);
      solutionWeight += weight;
    });
    if (solutionPage.length) solutionPages.push(solutionPage);
    const twoColumnAnswers = page => page.some(question => question.answerPageLayout === "two-column")
      && page.every(question => question.answerPageLayout === "two-column" || question.prompt.includes("source62-operation-picture"));
    $("solutionView").innerHTML = solutionPages.map((page, pageIndex) => `<section class="print-page answer-page">
      <div class="page-label">정답·풀이 ${pageIndex + 1}</div>
      <div class="solution-list${twoColumnAnswers(page) ? " solution-list--two-column" : ""}">${page.map(question => `<article class="solution-item">
        <header><b>${question.number}</b><span>${escapeHtml(worksheetQuestionLabel(question.type, question))}</span><strong>${renderMathNotation(escapeHtml(question.answer))}</strong></header>
        ${question.answerVisual ? `<div class="solution-answer-visual" aria-label="정답 그림">${renderMathNotation(question.answerVisual)}</div>` : ""}
        <p>${renderMathNotation(question.solution)}</p>
      </article>`).join("")}</div>${watermark()}
    </section>`).join("");
  }

  function renderAnswerKey() {
    const pages = chunk(state.questions, 32);
    $("answerKeyView").innerHTML = pages.map((page, pageIndex) => `<section class="answer-key-page">
      <div class="answer-key-title">정답표 ${pageIndex + 1}</div>
      <div class="answer-key-grid">${page.map(question => `<div><b>${question.number}</b><span>${renderMathNotation(escapeHtml(question.answer))}</span></div>`).join("")}</div>
      ${page.some(question => question.answerKeyVisual && question.answerVisual) ? `<div class="answer-key-visuals">${page.filter(question => question.answerKeyVisual && question.answerVisual).map(question => `<figure><figcaption>${question.number}</figcaption>${renderMathNotation(question.answerVisual)}</figure>`).join("")}</div>` : ""}
      ${watermark()}
    </section>`).join("");
  }

  function renderSolutionViewer() {
    const question = state.questions[state.solutionViewerIndex];
    const total = state.questions.length;
    if (!question || !total) return;
    $("solutionViewerPosition").textContent = `${question.number} / ${total}`;
    $("solutionViewerPrevious").disabled = state.solutionViewerIndex === 0;
    $("solutionViewerNext").disabled = state.solutionViewerIndex === total - 1;
    $("solutionViewerJump").innerHTML = state.questions.map((item, index) => `<button type="button" data-solution-index="${index}" class="${index === state.solutionViewerIndex ? "is-active" : ""}" aria-current="${index === state.solutionViewerIndex ? "step" : "false"}"><b>${item.number}</b><span>${escapeHtml(worksheetQuestionLabel(item.type, item))}</span></button>`).join("");
    $("solutionViewerContent").innerHTML = `<div class="solution-viewer-question-meta"><b>${question.number}</b><span>${escapeHtml(question.type.grade)}학년 ${escapeHtml(question.type.term)}학기 · ${escapeHtml(question.type.unitName)} · ${escapeHtml(worksheetQuestionLabel(question.type, question))}</span><em>${escapeHtml(question.difficulty)}</em></div>
      <div class="solution-viewer-prompt">${renderMathNotation(question.prompt)}</div>
      <div class="solution-viewer-answer">정답: ${renderMathNotation(escapeHtml(question.answer))}</div>
      ${question.answerVisual ? `<div class="solution-viewer-answer-visual" aria-label="정답 그림">${renderMathNotation(question.answerVisual)}</div>` : ""}
      <div class="solution-viewer-solution">${renderMathNotation(question.solution)}</div>`;
  }

  function openSolutionViewer() {
    if (!state.questions.length) return;
    solutionViewerReturnFocus = document.activeElement;
    state.solutionViewerIndex = Math.max(0, Math.min(state.solutionViewerIndex, state.questions.length - 1));
    renderSolutionViewer();
    $("solutionViewer").hidden = false;
    document.body.classList.add("has-solution-viewer");
    $("solutionViewerClose").focus();
  }

  function closeSolutionViewer() {
    if ($("solutionViewer").hidden) return;
    $("solutionViewer").hidden = true;
    document.body.classList.remove("has-solution-viewer");
    solutionViewerReturnFocus?.focus?.();
    solutionViewerReturnFocus = null;
  }

  function changeSolutionViewer(index) {
    if (!state.questions.length) return;
    state.solutionViewerIndex = Math.max(0, Math.min(index, state.questions.length - 1));
    renderSolutionViewer();
    $("solutionViewerContent").scrollTo({ top: 0, behavior: "auto" });
  }

  function setPrintMenu(open) {
    $("printMenuList").hidden = !open;
    $("printMenuButton").setAttribute("aria-expanded", open ? "true" : "false");
  }

  function restorePrintView() {
    if (!activePrintMode) return;
    document.body.removeAttribute("data-print-mode");
    $("problemView").hidden = state.view !== "problem";
    $("solutionView").hidden = state.view !== "solution";
    $("answerKeyView").hidden = true;
    activePrintMode = null;
  }

  function applyPrintMode(mode) {
    activePrintMode = mode;
    document.body.dataset.printMode = mode;
    $("problemView").hidden = mode === "answer-key" || mode === "solution";
    $("solutionView").hidden = mode === "problem" || mode === "answer-key";
    $("answerKeyView").hidden = mode !== "answer-key";
  }

  function currentPrintMode() {
    return state.view === "solution" ? "solution" : "problem";
  }

  function canPrintWorksheet() {
    return state.questions.length > 0 && !$("worksheet").hidden;
  }

  async function printWorksheet(mode) {
    setPrintMenu(false);
    if (!state.questions.length || activePrintMode) return;
    applyPrintMode(mode);
    const requestedQuestions = state.questions;
    try {
      try { if (document.fonts?.ready) await document.fonts.ready; } catch (error) {}
      // 인쇄 명조(print-typography.css)는 인쇄할 때만 쓰여 미리 받아 두지 않으면 대체 글꼴로 찍힐 수 있다. 굵기 3개를 먼저 받는다(최대 6초).
      try { await Promise.race([preloadPrintFonts(), new Promise(resolve => setTimeout(resolve, 6000))]); } catch (error) {}
      if (mode === "problem") await rebalanceAllPrintPages();
      const images = [$("problemView"), $("solutionView"), $("answerKeyView")].filter(view => !view.hidden).flatMap(view => [...view.querySelectorAll("img")]);
      await Promise.all(images.map(image => image.decode()));
      if (images.some(image => !image.complete || !image.naturalWidth)) throw new Error("Print image is missing");
      requestAnimationFrame(() => {
        if (state.questions !== requestedQuestions || $("worksheet").hidden) { restorePrintView(); return; }
        try { window.print(); } catch (error) { restorePrintView(); alert("인쇄를 시작하지 못했습니다. 다시 시도해 주세요."); }
      });
    } catch (error) {
      restorePrintView();
      alert("그림을 불러오지 못해 인쇄를 중단했습니다. 다시 시도해 주세요.");
    }
  }

  function renderWorksheet() {
    const student = $("studentNameInput").value.trim();
    const selected = selectedQuestionTypes();
    const result = state.compositionResult || {};
    $("worksheetStudent").textContent = student;
    $("worksheetTitle").textContent = state.view === "problem" ? "학습지" : "학습지 정답·풀이";
    const selectedBooks = new Set(selected.map(type => type.book || "simwha"));
    const bankLabel = curriculum.bankName || (([...selectedBooks].map(book => BOOK_NAMES[book] || "심화").join("·") || "심화") + " 문제은행");
    $("worksheetMeta").textContent = `${bankLabel} · 유사문제 난이도 ${worksheetDifficultyLabel(state.difficulty)} · ${state.questions.length}문항 · 원본 문제 ${result.actualOriginals || 0}개 · 유사문제 ${result.actualSimilars || 0}개 · ${selected.length}개 유형`;
    const compositionNotices = [];
    if (result.missingOriginals?.length) compositionNotices.push(`원본 기록이 없는 유형 ${result.missingOriginals.length}개(${result.missingOriginals.slice(0, 4).map(typeDisplayName).join(", ")}${result.missingOriginals.length > 4 ? " 외" : ""})는 원본 문제로 표시하지 않았습니다.`);
    if (result.insufficientSimilars?.length) {
      const missing = result.insufficientSimilars.reduce((total, item) => total + item.requested - item.actual, 0);
      const names = result.insufficientSimilars.slice(0, 4).map(item => typeDisplayName(item.type)).join(", ");
      compositionNotices.push(`유사문제가 부족해 요청한 ${result.requestedSimilars}개 중 ${result.actualSimilars}개만 실었습니다(${missing}개 부족${names ? ` · ${names}${result.insufficientSimilars.length > 4 ? " 외" : ""}` : ""}).`);
    }
    if (result.unsupportedTypes?.length) compositionNotices.push(`난이도 변경을 지원하지 않는 유형 ${result.unsupportedTypes.length}개는 「그대로」 출제했습니다: ${result.unsupportedTypes.slice(0, 4).map(typeDisplayName).join(", ")}${result.unsupportedTypes.length > 4 ? " 외" : ""}.`);
    if (result.generationErrors?.length) compositionNotices.push(`생성 오류로 유사문제를 채우지 못한 유형이 ${result.generationErrors.length}개 있습니다.`);
    $("worksheetCompositionNotice").hidden = compositionNotices.length === 0;
    $("worksheetCompositionNotice").textContent = compositionNotices.join(" ");
    $("problemView").hidden = state.view !== "problem";
    $("solutionView").hidden = state.view !== "solution";
    $("answerKeyView").hidden = true;
    $("problemTab").classList.toggle("is-active", state.view === "problem");
    $("solutionTab").classList.toggle("is-active", state.view === "solution");
    $("problemTab").setAttribute("aria-selected", state.view === "problem" ? "true" : "false");
    $("solutionTab").setAttribute("aria-selected", state.view === "solution" ? "true" : "false");
    $("reviewStageMeta").textContent = `${state.questions.length}문항 · ${selected.length}개 유형`;
    $("reviewSelectedTypes").innerHTML = selected.map(type =>
      `<div><strong>${escapeHtml(typeDisplayName(type))}</strong><span>${type.unitNumber}단원 · ${escapeHtml(type.unitName)}</span></div>`
    ).join("");
    $("reviewQuestionList").innerHTML = state.questions.map(question =>
      `<a href="#question-${question.number}"><b>${question.number}</b><span>${escapeHtml(worksheetQuestionLabel(question.type, question))}</span></a>`
    ).join("");
    renderProblems();
    renderSolutions();
    renderAnswerKey();
    rebalanceAllPrintPages();
    if (!$("solutionViewer").hidden) renderSolutionViewer();
  }

  // 2026-11-22: 문항 무게 추정만으로 나눈 쪽이 A4 한 장(297mm, 위아래 여백 12mm)을 넘으면
  // 실제 높이를 재서 넘치는 마지막 문항부터 바로 다음 쪽으로 옮긴다. 순서와 문항 번호는 그대로다.
  // 인쇄용 @media print 규칙을 일반 규칙으로 펼친 CSS. 숨은 측정 프레임에서 A4 폭으로 인쇄 배치를 재현한다.
  // Chrome은 인쇄할 때 미디어 질의 폭을 쪽 폭(794px)이 아니라 약 720px로 계산한다(실측: min-width:720 참, 724 거짓).
  // 그래서 (max-width:760px) 같은 규칙이 실제 인쇄에 적용된다. 측정용 틀도 같은 조건으로 규칙을 고른다.
  const PRINT_MEDIA_WIDTH = 720;
  function printMediaMatcher() {
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    frame.style.cssText = `position:fixed;left:-10000px;top:0;width:${PRINT_MEDIA_WIDTH}px;height:1018px;border:0;visibility:hidden;pointer-events:none`;
    document.body.appendChild(frame);
    const cache = new Map();
    return {
      matches(mediaText) {
        if (cache.has(mediaText)) return cache.get(mediaText);
        const query = mediaText.split(",").map(part => /\bprint\b/i.test(part) ? part.replace(/\bprint\b/gi, "all") : /\bscreen\b/i.test(part) ? "not all" : part).join(",");
        let result = false;
        try { result = frame.contentWindow.matchMedia(query).matches; } catch (error) { result = /\bprint\b/i.test(mediaText); }
        cache.set(mediaText, result);
        return result;
      },
      dispose() { frame.remove(); }
    };
  }

  function printLayoutCss() {
    let css = "", imports = "";
    const matcher = printMediaMatcher();
    const walk = rules => {
      for (const rule of rules) {
        // @import는 문서 맨 앞에 있어야 적용된다(본문 글꼴 Pretendard). 중간에 두면 무시되어 대체 글꼴로 재게 된다.
        if (typeof CSSImportRule !== "undefined" && rule instanceof CSSImportRule) { imports += `${rule.cssText}\n`; continue; }
        if (typeof CSSMediaRule !== "undefined" && rule instanceof CSSMediaRule) {
          if (matcher.matches(rule.media.mediaText)) walk(rule.cssRules);
        } else if (!(typeof CSSPageRule !== "undefined" && rule instanceof CSSPageRule)) {
          css += `${rule.cssText}\n`;
        }
      }
    };
    for (const sheet of document.styleSheets) {
      const media = sheet.media?.mediaText || "";
      if (media && !/\b(all|print)\b/.test(media)) continue;
      try { walk(sheet.cssRules); } catch (error) { /* 다른 출처 스타일은 건너뜀 */ }
    }
    matcher.dispose();
    return imports + css;
  }

  function createPrintProbe(view, printMode) {
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    // 고정 위치라 측정 중에 인쇄가 시작돼도 쪽 수에 영향을 주지 않는다.
    frame.style.cssText = "position:fixed;left:-10000px;top:0;width:210mm;height:297mm;border:0;visibility:hidden;pointer-events:none";
    document.body.appendChild(frame);
    const doc = frame.contentDocument;
    doc.open();
    doc.write(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>${printLayoutCss().replace(/<\/style/gi, "<\\/style")}</style><style>html,body{margin:0;padding:0;width:210mm;background:#fff}</style></head><body></body></html>`);
    doc.close();
    doc.body.dataset.printMode = printMode;
    let host = doc.body;
    const chain = [];
    for (let node = view; node && node !== document.body; node = node.parentElement) chain.unshift(node);
    chain.forEach(node => {
      const copy = doc.createElement(node.tagName.toLowerCase());
      if (node.id) copy.id = node.id;
      if (node.className && typeof node.className === "string") copy.className = node.className;
      host.appendChild(copy);
      host = copy;
    });
    host.hidden = false;
    const ruler = doc.createElement("div");
    ruler.style.height = "297mm";
    doc.body.appendChild(ruler);
    const pageHeight = ruler.getBoundingClientRect().height;
    // 이름 붙은 @page(예: 4문항 쪽 hseFourUp은 위아래 8mm 여백)는 쓸 수 있는 높이가 A4보다 작다.
    const pageMargins = new Map();
    const collectPageRules = rules => {
      for (const rule of rules) {
        if (typeof CSSPageRule !== "undefined" && rule instanceof CSSPageRule) {
          const name = (rule.selectorText || "").trim();
          pageMargins.set(name, { top: rule.style.marginTop || pageMargins.get(name)?.top || "", bottom: rule.style.marginBottom || pageMargins.get(name)?.bottom || "" });
        } else if (rule.cssRules && !(typeof CSSImportRule !== "undefined" && rule instanceof CSSImportRule)) {
          if (typeof CSSMediaRule !== "undefined" && rule instanceof CSSMediaRule && /\bscreen\b/.test(rule.media.mediaText) && !/\bprint\b/.test(rule.media.mediaText)) continue;
          collectPageRules(rule.cssRules);
        }
      }
    };
    for (const sheet of document.styleSheets) { try { collectPageRules(sheet.cssRules); } catch (error) {} }
    const usableHeights = new Map();
    const usableHeight = name => {
      const key = name && name !== "auto" ? name : "";
      if (usableHeights.has(key)) return usableHeights.get(key);
      const margins = pageMargins.get(key) || pageMargins.get("") || {};
      const box = doc.createElement("div");
      box.style.height = `calc(297mm - ${margins.top || "0px"} - ${margins.bottom || "0px"})`;
      doc.body.appendChild(box);
      const height = box.getBoundingClientRect().height || pageHeight;
      box.remove();
      usableHeights.set(key, height);
      return height;
    };
    return {
      limit: pageHeight * 0.99,
      limitFor(page) {
        const copy = doc.importNode(page, true);
        host.appendChild(copy);
        const name = frame.contentWindow.getComputedStyle(copy).page;
        copy.remove();
        // 실측 PDF와 비교해 몇 px 차이만 두고 쓴다(0.99배는 4문항 쪽을 불필요하게 나눴다).
        return usableHeight(name) - 4;
      },
      // 실제 인쇄와 같은 글꼴로 재도록, 쪽을 한 번 그려 글꼴을 불러온 뒤(최대 4초) 잰다.
      async ready() {
        const copy = doc.importNode(view, true);
        copy.hidden = false;
        host.appendChild(copy);
        copy.getBoundingClientRect();
        try { await Promise.race([doc.fonts ? doc.fonts.ready : Promise.resolve(), new Promise(resolve => setTimeout(resolve, 4000))]); } catch (error) {}
        copy.remove();
      },
      measure(page) {
        const copy = doc.importNode(page, true);
        host.appendChild(copy);
        // 4문항 쪽처럼 높이가 고정된 쪽은 상자 높이가 늘지 않으므로 실제 내용의 끝(문항·답칸 아래)까지 잰다.
        const top = copy.getBoundingClientRect().top;
        const padBottom = parseFloat(frame.contentWindow.getComputedStyle(copy).paddingBottom) || 0;
        const contentBottom = Math.max(...[...copy.querySelectorAll(".question-item, .solution-item, .answer-line")].map(el => el.getBoundingClientRect().bottom), top);
        const height = Math.max(copy.getBoundingClientRect().height, copy.scrollHeight, contentBottom - top + padBottom);
        copy.remove();
        return height;
      },
      overflowingEquations(page) {
        const copy = doc.importNode(page, true);
        host.appendChild(copy);
        const flags = [...copy.querySelectorAll(".equation")].map(el => {
          // 실제 인쇄와 1~2px 차이가 날 수 있어, 내용 폭이 칸 안쪽 폭에 4px 이내로 붙으면 넘치는 것으로 본다.
          if (el.scrollWidth > el.clientWidth + 1) return true;
          const style = frame.contentWindow.getComputedStyle(el);
          const inner = el.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0);
          const range = doc.createRange();
          range.selectNodeContents(el);
          return range.getBoundingClientRect().width > inner - 4;
        });
        copy.remove();
        return flags;
      },
      dispose() { frame.remove(); }
    };
  }

  async function rebalancePrintPages(view, listSelector, itemSelector, labelPrefix, printMode) {
    if (!view || !document.body) return;
    let probe;
    try { probe = createPrintProbe(view, printMode); } catch (error) { return; }
    const renderedQuestions = state.questions;
    try { await probe.ready(); } catch (error) {}
    const overflows = page => probe.measure(page) > probe.limitFor(page);
    try {
      if (state.questions !== renderedQuestions) return;
      let pages = [...view.children].filter(child => child.classList.contains("print-page"));
      // 인쇄 폭에서 칸을 넘는 긴 식만 줄바꿈되도록 표시한다(다른 식은 한 줄 유지).
      pages.forEach(page => {
        const equations = [...page.querySelectorAll(".equation")];
        if (!equations.length) return;
        const flags = probe.overflowingEquations(page);
        // 이미 줄바꿈된 식은 다시 재면 넘치지 않으므로 표시를 지우지 않는다(다시 그리면 새 DOM이라 초기화된다).
        equations.forEach((equation, index) => { if (flags[index]) equation.classList.add("equation--wrap"); });
      });
      for (let index = 0; index < pages.length; index += 1) {
        const page = pages[index];
        const list = page.querySelector(listSelector);
        if (!list) continue;
        // 2×2 고정 칸(four-up)에서 한 칸이 반 장보다 크면 칸 높이가 같아 나눠도 넘친다. 이 쪽은 자유 높이 2열로 바꾼다.
        if (page.classList.contains("print-page--four-up") && list.querySelectorAll(`:scope > ${itemSelector}`).length > 1 && overflows(page)) page.classList.remove("print-page--four-up");
        const moved = [];
        while (list.querySelectorAll(`:scope > ${itemSelector}`).length > 1 && overflows(page)) {
          const items = list.querySelectorAll(`:scope > ${itemSelector}`);
          moved.unshift(items[items.length - 1]);
          items[items.length - 1].remove();
        }
        if (!moved.length) continue;
        const next = page.cloneNode(true);
        next.classList.remove("print-page--four-up", "print-page--oversize");
        next.querySelector(listSelector).replaceChildren(...moved);
        page.after(next);
        pages = [...view.children].filter(child => child.classList.contains("print-page"));
      }
      pages.forEach((page, index) => {
        const label = page.querySelector(".page-label");
        if (label) label.textContent = `${labelPrefix} ${index + 1}`;
        const list = page.querySelector(listSelector);
        const single = Boolean(list) && list.querySelectorAll(`:scope > ${itemSelector}`).length === 1;
        // 한 문항만 남은 쪽이 4문항 고정 칸(2×2) 때문에 넘치면 일반 쪽으로 되돌린다.
        if (single && page.classList.contains("print-page--four-up") && overflows(page)) page.classList.remove("print-page--four-up");
        // 한 문항이 2열의 반쪽 폭에 있으면 길어지므로 전체 폭으로 펼친다.
        if (single && page.classList.contains("print-page--paired") && overflows(page)) page.classList.remove("print-page--paired");
        // 그림이 커서 한 문항이 A4를 넘으면 먼저 그림을 줄여 한 장에 맞춘다.
        if (single && !page.classList.contains("print-page--fit") && overflows(page)) page.classList.add("print-page--fit");
        if (single && page.classList.contains("print-page--fit") && overflows(page)) page.classList.add("print-page--fit-tight");
        // 그래도 길면 문항 안에서 다음 장으로 이어지게 해 이름표만 남는 빈 장을 막는다.
        page.classList.toggle("print-page--oversize", single && overflows(page));
      });
    } finally {
      probe.dispose();
    }
  }

  // 정답·풀이 쪽은 인쇄에서 이어 흐르도록(break-after:auto) 되어 있어 문제 쪽만 보정한다.
  // 화면을 다시 그릴 때와 인쇄 직전에 차례로 실행해 같은 쪽을 동시에 고치지 않는다.
  let printRebalanceQueue = Promise.resolve();
  function rebalanceAllPrintPages() {
    if (window.HSE_DISABLE_PRINT_REBALANCE) return printRebalanceQueue;
    printRebalanceQueue = printRebalanceQueue
      .then(() => rebalancePrintPages($("problemView"), ".question-grid", ".question-item", "문제", "problem"))
      .catch(error => { window.HSE_PRINT_REBALANCE_ERROR = String(error && error.stack || error); });
    return printRebalanceQueue;
  }

  bindSegment("gradeFilter", "grade", "grade", Number);
  bindSegment("termFilter", "term", "term", Number);
  if ($("bookFilter")) bindSegment("bookFilter", "book", "book");
  function updateCompositionSettings() {
    state.originalCount = $("compositionOriginalCount").value === "1" ? 1 : 0;
    state.similarCount = Math.max(0, Math.min(150, Number($("compositionSimilarCount").value) || 0));
    const difficulty = Number($("compositionDifficulty").value);
    state.difficulty = [-1, 0, 1].includes(difficulty) ? difficulty : 0;
    renderSummary();
  }
  $("compositionOriginalCount").addEventListener("change", updateCompositionSettings);
  $("compositionSimilarCount").addEventListener("change", updateCompositionSettings);
  $("compositionDifficulty").addEventListener("change", updateCompositionSettings);
  $("difficultySupportDetails").addEventListener("toggle", () => {
    if ($("difficultySupportDetails").open) renderDifficultySupportStats();
  });
  $("semesterPicker").addEventListener("click", event => {
    const button = event.target.closest("button[data-semester-key]");
    if (!button || button.disabled) return;
    const key = button.dataset.semesterKey;
    if (state.extraSemesters.has(key)) state.extraSemesters.delete(key); else state.extraSemesters.add(key);
    renderCatalog();
  });

  $("unitFilter").addEventListener("change", event => {
    state.unitId = event.target.value;
    if (state.unitId) {
      state.openUnits.add(state.unitId);
      state.closedSearchUnits.delete(state.unitId);
    }
    renderCatalog();
  });
  $("typeSearchInput").addEventListener("input", event => {
    state.search = event.target.value;
    state.closedSearchUnits.clear();
    renderCatalog();
  });

  $("typeList").addEventListener("click", event => {
    const button = event.target.closest("button[data-tree-unit]");
    if (!button) return;
    const unitId = button.dataset.treeUnit;
    const overrides = state.search.trim() ? state.closedSearchUnits : state.openUnits;
    if (overrides.has(unitId)) overrides.delete(unitId); else overrides.add(unitId);
    renderCatalog();
    $("typeList").querySelector(`[data-tree-unit="${CSS.escape(unitId)}"]`)?.focus({ preventScroll: true });
  });
  $("typeList").addEventListener("pointerover", event => {
    if (event.pointerType !== "mouse" || previewPinned || event.target.closest("#typePreviewPopover")) return;
    const row = event.target.closest("[data-preview-type-id]");
    if (!row || row.contains(event.relatedTarget)) return;
    clearTimeout(previewOpenTimer);
    if (previewAnchor === row) {
      clearTimeout(previewCloseTimer);
      return;
    }
    previewOpenTimer = setTimeout(() => {
      clearTimeout(previewCloseTimer);
      showTypePreview(row.dataset.previewTypeId, row);
    }, 140);
  });
  $("typeList").addEventListener("pointerout", event => {
    if (event.pointerType !== "mouse" || event.target.closest("#typePreviewPopover")) return;
    const row = event.target.closest("[data-preview-type-id]");
    if (!row || row.contains(event.relatedTarget)) return;
    clearTimeout(previewOpenTimer);
    if (previewAnchor === row) schedulePreviewClose(event.relatedTarget);
  });
  $("typeList").addEventListener("click", event => {
    if (event.target.closest("#typePreviewPopover") || event.target.closest("input[data-type-id]")) return;
    const row = event.target.closest("[data-preview-type-id]");
    if (!row) return;
    event.preventDefault();
    activateTypePreview(row);
  });
  $("typeList").addEventListener("keydown", event => {
    if (!['Enter', ' '].includes(event.key) || event.target.matches("input[data-type-id]")) return;
    const row = event.target.closest("[data-preview-type-id]");
    if (!row) return;
    event.preventDefault();
    activateTypePreview(row, true);
  });
  $("typeList").addEventListener("change", event => {
    const group = event.target.closest("input[data-select-scope]");
    if (!group) return;
    const scope = group.dataset.selectScope, id = group.dataset.selectId;
    const field = { semester: "semesterId", unit: "unitId", subunit: "subunitId" }[scope];
    const members = visibleTypes().filter(type => type[field] === id && isReadyType(type));
    for (const type of members) {
      const target = sourceQuestionType(type);
      if (!target) continue;
      if (group.checked) state.selected.add(target.id); else state.selected.delete(target.id);
    }
    renderCatalog();
  });
  $("typeList").addEventListener("change", event => {
    const input = event.target.closest("input[data-type-id]");
    if (!input) return;
    const type = sourceQuestionType(typeById.get(input.dataset.typeId));
    if (!type) return;
    if (input.checked) state.selected.add(type.id); else state.selected.delete(type.id);
    renderCatalog();
  });
  $("selectedTypeList").addEventListener("click", event => {
    const button = event.target.closest("button[data-remove-type]");
    if (!button) return;
    const target = sourceQuestionType(typeById.get(button.dataset.removeType));
    for (const id of state.selected) if (sourceQuestionType(typeById.get(id))?.id === target?.id) state.selected.delete(id);
    renderCatalog();
  });
  $("generateButton").addEventListener("click", buildQuestions);
  $("mobileSettingsButton").addEventListener("click", () => {
    $("workspacePanel").scrollIntoView({ behavior: "auto", block: "start" });
  });
  $("newProblemButton").addEventListener("click", buildQuestions);
  $("backButton").addEventListener("click", () => {
    $("worksheet").hidden = true;
    document.querySelector(".bank-layout").hidden = false;
    scrollTo({ top: 0, behavior: "smooth" });
  });
  $("problemTab").addEventListener("click", () => { state.view = "problem"; renderWorksheet(); });
  $("solutionTab").addEventListener("click", () => { state.view = "solution"; renderWorksheet(); });
  $("solutionViewerButton").addEventListener("click", openSolutionViewer);
  $("solutionViewerClose").addEventListener("click", closeSolutionViewer);
  $("solutionViewer").addEventListener("click", event => {
    if (event.target.matches("[data-solution-viewer-close]")) closeSolutionViewer();
  });
  $("solutionViewerPrevious").addEventListener("click", () => changeSolutionViewer(state.solutionViewerIndex - 1));
  $("solutionViewerNext").addEventListener("click", () => changeSolutionViewer(state.solutionViewerIndex + 1));
  $("solutionViewerJump").addEventListener("click", event => {
    const button = event.target.closest("button[data-solution-index]");
    if (button) changeSolutionViewer(Number(button.dataset.solutionIndex));
  });
  $("printMenuButton").addEventListener("click", () => setPrintMenu($("printMenuList").hidden));
  $("printMenuList").addEventListener("click", event => {
    const button = event.target.closest("button[data-print-mode]");
    if (button) printWorksheet(button.dataset.printMode);
  });
  document.addEventListener("click", event => {
    if (!event.target.closest("#printMenu")) setPrintMenu(false);
    if (!event.target.closest("#typePreviewPopover, [data-preview-type-id]")) hideTypePreview();
  });
  // 브라우저 메뉴로 인쇄해도 화면용 배치가 아닌 A4 인쇄 배치로 나가게 한다.
  addEventListener("beforeprint", () => {
    if (!activePrintMode && canPrintWorksheet()) applyPrintMode(currentPrintMode());
  });
  addEventListener("afterprint", restorePrintView);
  $("watermarkToggle").addEventListener("change", () => { if (state.questions.length) renderWorksheet(); });
  $("studentNameInput").addEventListener("input", () => { if (state.questions.length) renderWorksheet(); });
  addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "p" && canPrintWorksheet() && $("solutionViewer").hidden) {
      event.preventDefault();
      printWorksheet(currentPrintMode());
      return;
    }
    if (!$("solutionViewer").hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSolutionViewer();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        changeSolutionViewer(state.solutionViewerIndex - 1);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        changeSolutionViewer(state.solutionViewerIndex + 1);
        return;
      }
      if (event.key === "Tab") {
        const focusable = [...$("solutionViewer").querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
      return;
    }
    if (event.key === "Escape") {
      setPrintMenu(false);
      const anchor = previewPopover?.contains(document.activeElement) ? previewAnchor : null;
      hideTypePreview();
      anchor?.focus({ preventScroll: true });
    }
  });

  const params = new URLSearchParams(location.search);
  const requestedDifficulty = Number(params.get("difficulty"));
  if ([-1, 0, 1].includes(requestedDifficulty)) state.difficulty = requestedDifficulty;
  $("compositionDifficulty").value = String(state.difficulty);
  const initialPair = bankAccess.firstAllowedPair();
  if (initialPair) {
    state.grade = initialPair.grade;
    state.term = initialPair.term;
    refreshSegments("gradeFilter", "grade", state.grade);
    refreshSegments("termFilter", "term", state.term);
  }
  updateApprovalButtons();
  document.addEventListener("hse-bank-access-ready", () => {
    const pair = bankAccess.firstAllowedPair();
    if (!pair) return;
    state.grade = pair.grade;
    state.term = pair.term;
    refreshSegments("gradeFilter", "grade", state.grade);
    refreshSegments("termFilter", "term", state.term);
    updateApprovalButtons();
    renderUnitOptions();
    renderCatalog();
  });
  const identity = identityApi.resolve({
    session: window.HSELEMENTARY_SESSION || window.GFIELD_SESSION,
    access: window.HSELEMENTARY_ACCESS,
    localStorage,
    sessionStorage,
    search: location.search
  });
  const studentNameInput = $("studentNameInput");
  studentNameInput.value = identity.name;
  studentNameInput.readOnly = !identity.canEditName;
  studentNameInput.setAttribute("aria-readonly", identity.canEditName ? "false" : "true");
  studentNameInput.dataset.identitySource = identity.source || "none";
  studentNameInput.dataset.nameEditPermission = identity.canEditName ? "granted" : "locked";
  studentNameInput.title = identity.canEditName ? "관리자가 학생 이름 변경을 허용했습니다." : "로그인한 이름이 자동으로 적용됩니다.";
  const reviewType = sourceQuestionType(typeById.get(params.get("type")));
  if (reviewType?.generator && !reviewType.reviewLocked && bankAccess.canAccess(reviewType.grade, reviewType.term)) {
    state.level = "simwha";
    state.book = reviewType.book || "simwha";
    state.grade = reviewType.grade;
    state.term = reviewType.term;
    state.unitId = reviewType.unitId;
    state.selected.add(reviewType.id);
    state.originalCount = 0;
    state.similarCount = 3;
    $("compositionOriginalCount").value = "0";
    $("compositionSimilarCount").value = "3";
    refreshSegments("gradeFilter", "grade", state.grade);
    refreshSegments("termFilter", "term", state.term);
    updateApprovalButtons();
  }
  // 자료실(hs-report) 전용: 저장한 학습지·틀린 문제·마우스 예시(saved.js, hover.js)가 쓰는 연결.
  // 2026-12-12 lete-on 학습지 구성(원본 + 유사문제) 방식에 맞춰 다시 붙임. 예전(v1) 저장본은 같은 유형으로 새 숫자를 만든다.
  const setSelectNumber = (id, value) => {
    const select = $(id);
    if (!select) return;
    const text = String(value);
    if (![...select.options].some(option => option.value === text)) select.add(new Option(text, text));
    select.value = text;
  };
  window.HSE_BANK_APP = {
    snapshot() {
      if (!state.questions.length) return null;
      const selected = selectedQuestionTypes();
      return {
        v: 2, seed: state.lastSeed, grade: state.grade, term: state.term, book: state.book,
        original: state.originalCount, similar: state.similarCount, count: state.questions.length,
        difficulty: state.difficulty, mix: false, difficulties: [state.difficulty], semesters: [...state.extraSemesters],
        selected: selected.map(type => type.id),
        questions: state.questions.map(question => ({ t: question.type.id, d: question.difficultyValue, r: question.compositionRole })),
        units: [...new Set(selected.map(type => `${type.book === "silryeok" ? "실력 " : type.book === "ilpum" ? "일품 " : ""}${type.unitNumber}단원 ${type.unitName}`))],
        sheets: [...new Set(selected.map(type => type.subunitName))],
        names: Object.fromEntries(state.questions.map(question => [question.type.id, typeDisplayName(question.type)])),
        label: `원본 ${state.originalCount} + 유사 ${state.similarCount} · ${worksheetDifficultyLabel(state.difficulty)}`
      };
    },
    preview(typeId) {
      const type = typeById.get(typeId);
      if (!type) return null;
      const target = commonQuestionType(type) || type;
      if (!target.generator || target.reviewLocked || !bankAccess.canAccess(target.grade, target.term)) return null;
      const variant = type.commonPublicVariant ?? (target.generationMode === "fixed-verified-pool" ? 0 : target.variant ?? 0);
      const generated = generatorApi.generate(target, currentLevel().rank, state.difficulty, hash(`preview:${target.id}`), variant);
      if (!generated || !generated.prompt) return null;
      return {
        title: typeDisplayName(type),
        meta: `${type.grade}학년 ${type.term}학기 · ${type.unitNumber}단원 ${type.unitName} · ${worksheetDifficultyLabel(state.difficulty)}`,
        html: renderMathNotation(generated.prompt)
      };
    },
    // options.fresh: 같은 유형·난이도로 숫자만 새로 / options.only: 이 유형만(틀린 문제)
    restore(recipe, options = {}) {
      const wanted = (options.only || recipe.selected || []).map(id => sourceQuestionType(typeById.get(id))).filter(isReadyType);
      const ids = [...new Set(wanted.map(type => type.id))];
      if (!ids.length) return 0;
      const first = typeById.get(ids[0]);
      const sameSemester = ids.every(id => typeById.get(id).semesterId === first.semesterId);
      state.grade = sameSemester ? first.grade : (recipe.grade || first.grade);
      state.term = sameSemester ? first.term : (recipe.term || first.term);
      state.extraSemesters = new Set(ids.map(id => typeById.get(id)).filter(type => type.grade !== state.grade || type.term !== state.term).map(type => semesterKey(type.grade, type.term)));
      state.book = first.book || "simwha";
      state.unitId = ""; state.search = ""; $("typeSearchInput").value = "";
      state.selected = new Set(ids);
      state.difficulty = [-1, 0, 1].includes(recipe.difficulty) ? recipe.difficulty : 0;
      const exact = recipe.v === 2 && !options.fresh && !options.only && Number.isInteger(recipe.seed);
      const perType = recipe.v === 2
        ? Math.max(0, Number(recipe.original) || 0) + Math.max(0, Number(recipe.similar) || 0)
        : Math.round((Number(recipe.count) || ids.length) / Math.max(1, (recipe.selected || ids).length));
      if (exact) {
        state.originalCount = recipe.original === 1 ? 1 : 0;
        state.similarCount = Math.max(0, Math.min(150, Number(recipe.similar) || 0));
        if (!state.originalCount && !state.similarCount) state.similarCount = 1;
      } else {
        state.originalCount = 0;
        state.similarCount = options.only ? 1 : Math.max(1, Math.min(150, perType || 1));
      }
      setSelectNumber("compositionOriginalCount", state.originalCount);
      setSelectNumber("compositionSimilarCount", state.similarCount);
      $("compositionDifficulty").value = String(state.difficulty);
      refreshSegments("gradeFilter", "grade", state.grade);
      refreshSegments("termFilter", "term", state.term);
      updateApprovalButtons(); renderUnitOptions(); renderCatalog();
      pendingSeed = exact ? recipe.seed : null;
      state.questions = [];
      buildQuestions();
      pendingSeed = null;
      return state.questions.length;
    }
  };

  ensurePreviewPopover();
  renderUnitOptions();
  renderCatalog();
  if (reviewType?.generator && !reviewType.reviewLocked && params.get("review") === "1") buildQuestions();
  document.dispatchEvent(new CustomEvent("hse-bank-app-ready"));
})();
