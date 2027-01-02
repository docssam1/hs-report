/* 오답노트·시험지 인쇄에서 유사문제를 고른 개수(최대 5)까지 채운다.
   숫자를 바꾼 유사문제(문제은행에 있는 것)를 먼저 쓰고, 모자라면 같은 교재·같은 소단원의 교재 문제로 채운다.
   채운 문제에는 「같은 소단원 문제」라고 적는다. 화면의 「유사문제 풀기」는 바꾸지 않는다. */
(function (root) {
  'use strict'
  var NEED = 6          // 5개 + 원래 문제와 겹치면 앱이 하나 빼므로 하나 더
  var MARK = '<span class="sim-mark" style="display:inline-block;margin:0 6px 2px 0;padding:0 6px;border:1px solid #999;border-radius:6px;font-size:.8em">같은 소단원 문제</span>'
  var filling = false

  function seedFrom(text) { var v = 2166136261; for (var i = 0; i < text.length; i++) v = Math.imul(v ^ text.charCodeAt(i), 16777619); return v >>> 0 }
  function plain(v) { return String(v == null ? '' : v).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim() }
  // 그림만 다른 문제는 글이 같아 보이므로 그림까지 넣어 견준다.
  // 표시를 뗀 글로 견준다(문제은행이 실리는 중에 두 번 연결돼도 같은 문제를 또 넣지 않게).
  function signature(q) { return String(q.prompt).split(MARK).join('').replace(/\s+/g, ' ') + '|' + plain(q.answer) }
  function grams(name) { var s = String(name || '').replace(/[^가-힣0-9A-Za-z]/g, ''), set = {}; for (var i = 0; i + 2 <= s.length; i++) set[s.slice(i, i + 2)] = 1; return set }
  function alike(a, b) { var x = grams(a), y = grams(b), both = 0, all = 0, k; for (k in x) { all++; if (y[k]) both++ } for (k in y) if (!x[k]) all++; return all ? both / all : 0 }

  function original(bank, type) {
    var q = bank.textbookOriginal && bank.textbookOriginal(type)
    return q || bank.generate(type, 1, 0, seedFrom(type.id), type.variant || 0)
  }
  // 앱이 인쇄에서 쓰는 것과 같은 순서의 숫자 바꾼 문제(이미 인쇄하던 것이 그대로 앞에 온다).
  function variants(bank, type, base) {
    var out = [], count = Number((base && base.verifiedVariantCount) || type.verifiedVariantCount || 1)
    if (count <= 1) return out
    var seen = {}; seen[signature(base)] = 1
    for (var offset = 1; offset <= Math.min(count * 2, 32) && out.length < NEED; offset++) {
      var q = bank.generate(type, 1, 0, seedFrom(type.id + ':print:' + offset), offset % count)
      if (!q || seen[signature(q)]) continue
      seen[signature(q)] = 1; out.push(q)
    }
    return out
  }
  // 같은 교재·같은 소단원의 다른 문제. 이름이 비슷한 것, 교재에서 가까운 것부터.
  function neighbours(bank, type) {
    var semesters = (root.HSE_CURRICULUM && root.HSE_CURRICULUM.semesters) || [], found = []
    semesters.forEach(function (sem) {
      if (sem.grade !== Number(type.grade) || sem.term !== Number(type.term)) return
      sem.units.forEach(function (unit) {
        if (type.unitId && unit.id !== type.unitId) return
        unit.subunits.forEach(function (sub) {
          var at = -1
          sub.types.forEach(function (raw, i) { if (raw.id === type.id) at = i })
          if (at < 0 || found.length) return
          sub.types.forEach(function (raw, i) {
            if (i === at) return
            var other = Object.assign({}, raw, { grade: sem.grade, term: sem.term, semesterId: sem.id, unitId: unit.id, unitNumber: unit.number,
              unitName: unit.name, book: unit.book || 'simwha', subunitId: sub.id, subunitNumber: sub.number, subunitName: sub.name })
            found.push({ type: other, score: alike(type.name, raw.name), far: Math.abs(i - at) })
          })
        })
      })
    })
    return found.sort(function (a, b) { return b.score - a.score || a.far - b.far }).map(function (x) { return x.type })
  }

  function fill(bank, type, made) {
    var base = null
    try { base = original(bank, type) } catch (e) { base = null }
    var had = {}, out = made.filter(function (q) { var s = signature(q); if (had[s]) return false; had[s] = 1; return true })
    if (!out.length && base) { try { out = variants(bank, type, base) } catch (e) { out = [] } }
    if (out.length >= NEED) return out
    var seen = {}
    if (base) seen[signature(base)] = 1
    out.forEach(function (q) { seen[signature(q)] = 1 })
    var others = neighbours(bank, type)
    for (var i = 0; i < others.length && out.length < NEED; i++) {
      try {
        others[i].generator = bank.generatorKey(others[i])
        var q = original(bank, others[i])
        if (!q || !q.prompt || q.answer == null || q.answer === '' || seen[signature(q)]) continue
        seen[signature(q)] = 1
        out.push(Object.assign({}, q, { prompt: MARK + q.prompt }))
      } catch (e) { /* 만들 수 없는 문항은 건너뛴다 */ }
    }
    return out
  }

  function wrap() {
    var bank = root.HSE_GENERATORS
    if (!bank || !root.HSE_CURRICULUM || typeof bank.generate !== 'function') return
    var now = bank.textbookSimilars
    if (now && now.hsFilled) return
    var wrapped = function (type) {
      var made = []
      try { made = (now && now.call(bank, type)) || [] } catch (e) { made = [] }
      return filling ? fill(bank, type, made) : made
    }
    wrapped.hsFilled = true
    try { bank.textbookSimilars = wrapped } catch (e) { /* 바꿀 수 없으면 예전처럼 동작한다 */ }
  }

  // 화면을 연 뒤에 부른다(document.write 가 지우지 않도록).
  function watch() {
    document.addEventListener('click', function (event) {
      var t = event.target && event.target.closest ? event.target : null
      if (!t) return
      if (t.closest('#notePrintOpen,#examPrintOpen,[data-notebook-print]')) filling = true
      else if (t.closest('#similarButton')) filling = false
      wrap()
    }, true)
    var tries = 0, timer = setInterval(function () { wrap(); if (++tries > 600) clearInterval(timer) }, 300)
  }

  root.HSSimilar = { watch: watch }
})(window)
