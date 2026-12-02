/* LEVEL UP 4-1 학습 도우미 (note: 늘 보이는 안내, noteAfter: 정답이 보일 때만 보이는 안내 — MISSION 답이 미리 드러나지 않게): 교재 문제마다 정답 확인·힌트·핵심 설명·한 문제 다 풀어보기·유사문제 연결.
   - 개념 이해: 힌트, 설명, 단계 풀이, 정답 보기를 모두 쓸 수 있다.
   - MISSION(과제): 힌트와 설명은 모두 열리고, 「한 문제 다 풀어보기」는 쪽마다 한 문제만 고를 수 있다. 정답은 맞혔을 때만 보인다.
   - 복습: 틀린 적이 있거나 힌트·풀이를 본 문제를 「복습할 문제」로 모은다. 기록은 이 기기에 학생 이름별로 남는다.
   데이터는 data-u*.js(window.LEVELUP_DATA), 강의 영상은 data.js의 '승급 복습강의' 교재에서 찾는다. */
(function (root) {
  'use strict';
  var DATA = root.LEVELUP_DATA || { units: [] };
  var D = root.GFIELD_DATA || {};
  var UNITS = [[1, '큰 수'], [2, '각도'], [3, '곱셈과 나눗셈'], [4, '평면도형의 이동'], [5, '막대그래프'], [6, '규칙 찾기']];
  var KEY = 'gfield_levelup_v1';
  var MISSION_WALK_LIMIT = 1;   // MISSION 한 쪽에서 「한 문제 다 풀어보기」를 열 수 있는 문제 수
  var state = { unit: 0, filter: 'all', open: {} };   // open[id] = { hint: n, key: bool, walk: n, reveal: bool }

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function student() { try { return String(localStorage.getItem('gfield_student') || '').trim() || '학생'; } catch (e) { return '학생'; } }

  /* ---------- 기록 ---------- */
  function readAll() { try { var v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
  function mine() { var all = readAll(), me = all[student()]; return me && typeof me === 'object' ? me : { items: {}, walk: {} }; }
  function save(me) { var all = readAll(); all[student()] = me; try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {} }
  function rec(id) { var me = mine(); return (me.items || {})[id] || {}; }
  function update(id, change) {
    var me = mine(); me.items = me.items || {}; me.walk = me.walk || {};
    me.items[id] = Object.assign({}, me.items[id] || {}, change(me.items[id] || {}, me), { t: Date.now() });
    save(me); if (root.LEVELUP_STORE) root.LEVELUP_STORE.push(id, me.items[id]);
    return me;
  }
  function needsReview(r) { return !!(r.wrong || r.hint || r.walk || r.reveal); }

  /* ---------- 정답 확인: levelup/check.js ---------- */
  var numbers = root.LEVELUP_CHECK.numbers, correct = root.LEVELUP_CHECK.correct;

  /* ---------- 강의 영상(data.js '승급 복습강의') ---------- */
  function lectures(unit) {
    var code = (unit && unit.lecture) || '';
    return (D.books || []).filter(function (b) { return b && b.folder === '승급 복습강의' && b.video && code && String(b.title || '').indexOf(code) >= 0; });
  }

  /* 같은 단원의 쪽 묶음(data-u*.js가 나뉘어 있어도)을 교재 쪽 순서로 합친다 */
  var MERGED = {};
  DATA.units.forEach(function (u) {
    var m = MERGED[u.unit] = MERGED[u.unit] || { unit: u.unit, name: u.name, lecture: u.lecture, sections: [] };
    m.sections = m.sections.concat(u.sections);
  });
  Object.keys(MERGED).forEach(function (k) { MERGED[k].sections.sort(function (a, b) { return a.page - b.page; }); });
  function unitData(n) { return MERGED[n]; }
  function allItems(unit) { return unit.sections.reduce(function (a, s) { return a.concat(s.items.map(function (it) { return { item: it, section: s }; })); }, []); }

  function renderUnits() {
    $('lvUnits').innerHTML = UNITS.map(function (u) {
      var ready = !!unitData(u[0]);
      return '<button type="button" class="lv-ubtn' + (state.unit === u[0] ? ' on' : '') + '" data-unit="' + u[0] + '"' + (ready ? '' : ' disabled') + '>' +
        '<b>' + u[0] + '단원</b><span>' + esc(u[1]) + '</span>' + (ready ? '' : '<em>준비 중</em>') + '</button>';
    }).join('');
  }

  function summary(unit) {
    var list = allItems(unit), right = 0, review = 0;
    list.forEach(function (x) { var r = rec(x.item.id); if (r.right) right += 1; if (needsReview(r)) review += 1; });
    return { total: list.length, right: right, review: review };
  }

  function renderUnit() {
    var unit = unitData(state.unit), host = $('lvUnit');
    if (!unit) { host.innerHTML = '<p class="lv-empty">단원을 골라 주세요.</p>'; return; }
    var s = summary(unit), lec = lectures(unit);
    var h = '<div class="lv-head"><div><h2>' + unit.unit + '단원 · ' + esc(unit.name) + '</h2>' +
      '<p>문제를 풀고 답을 적어 확인하세요. 막히면 <b>힌트</b> → <b>핵심 설명</b> → <b>한 문제 다 풀어보기</b> 순서로 열어 보세요.</p></div>' +
      '<div class="lv-stat"><span><b>' + s.right + '</b>/' + s.total + ' 맞힘</span><span class="rv"><b>' + s.review + '</b> 복습할 문제</span></div></div>';
    if (lec.length) h += '<div class="lv-lec"><span>강의 다시 보기</span>' + lec.map(function (b) {
      return '<a href="' + esc(b.video) + '" target="_blank" rel="noopener">▶ ' + esc(String(b.title).replace(/^LEVEL UP심화\s*/, '')) + '</a>'; }).join('') + '</div>';
    h += '<div class="lv-filter" role="group" aria-label="문제 거르기">' + [['all', '전체'], ['concept', '개념 이해'], ['mission', 'MISSION 과제'], ['review', '복습할 문제']].map(function (f) {
      return '<button type="button" data-filter="' + f[0] + '" class="' + (state.filter === f[0] ? 'on' : '') + '" aria-pressed="' + (state.filter === f[0]) + '">' + f[1] + '</button>'; }).join('') + '</div>';
    var shown = 0;
    unit.sections.forEach(function (sec) {
      if (state.filter === 'concept' && sec.kind !== 'concept') return;
      if (state.filter === 'mission' && sec.kind !== 'mission') return;
      var items = sec.items.filter(function (it) { return state.filter !== 'review' || needsReview(rec(it.id)); });
      if (!items.length) return;
      shown += items.length;
      h += '<section class="lv-sec ' + sec.kind + '"><h3>' + (sec.kind === 'mission' ? '<em>과제</em>' : '') + esc(sec.title) + '<small>교재 ' + sec.page + '쪽</small></h3>' +
        (sec.kind === 'mission' ? '<p class="lv-rule">MISSION은 과제입니다. 힌트와 설명은 모두 볼 수 있고, <b>한 문제 다 풀어보기</b>는 이 쪽에서 ' + MISSION_WALK_LIMIT + '문제만 고를 수 있어요. 정답은 맞히면 보입니다.</p>' : '') +
        '<div class="lv-grid">' + items.map(function (it) { return card(it, sec); }).join('') + '</div></section>';
    });
    if (!shown) h += '<p class="lv-empty">' + (state.filter === 'review' ? '아직 복습할 문제가 없어요. 틀렸거나 힌트를 본 문제가 여기에 모입니다.' : '문제가 없습니다.') + '</p>';
    host.innerHTML = h;
  }

  function walkOwner(sec) { var me = mine(); return (me.walk || {})[sec.id] || []; }

  function card(it, sec) {
    var r = rec(it.id), o = state.open[it.id] || {}, mission = sec.kind === 'mission';
    var owners = walkOwner(sec), mayWalk = !mission || owners.indexOf(it.id) >= 0 || owners.length < MISSION_WALK_LIMIT;
    var showAnswer = r.right || (!mission && o.reveal) || (o.walk && o.walk > it.steps.length);
    var badge = r.right ? '<span class="ok">맞힘</span>' : r.wrong ? '<span class="ng">다시</span>' : '';
    var h = '<article class="lv-card" id="card-' + it.id + '" data-id="' + it.id + '" data-sec="' + sec.id + '">' +
      '<header><b>' + (mission ? 'MISSION ' : '') + esc(it.no) + '번</b>' + badge + '</header>' +
      '<img src="' + esc(it.img) + '" alt="' + esc(sec.title + ' ' + it.no + '번 문제') + '" loading="lazy">' +
      (it.note ? '<p class="lv-note">' + esc(it.note) + '</p>' : '') +
      '<form class="lv-check" data-act="check"><label><span>내 답</span><input name="a" autocomplete="off" inputmode="text" placeholder="예: ' + esc(placeholder(it)) + '" value="' + esc(r.last || '') + '"></label><button type="submit">확인</button></form>' +
      '<p class="lv-msg" role="status">' + (r.right ? '정답입니다! ' + esc(it.answer) : r.wrong ? '아직 아니에요. 힌트를 열어 보세요.' : '') + '</p>' +
      '<div class="lv-btns">' +
        '<button type="button" data-act="hint"' + (o.hint >= it.hints.length ? ' disabled' : '') + '>힌트' + (it.hints.length > 1 ? ' ' + Math.min((o.hint || 0) + 1, it.hints.length) + '/' + it.hints.length : '') + '</button>' +
        '<button type="button" data-act="key" class="' + (o.key ? 'on' : '') + '">핵심 설명</button>' +
        '<button type="button" data-act="walk" class="main"' + (mayWalk ? '' : ' disabled title="이 쪽에서는 이미 다른 문제를 다 풀어봤어요"') + '>한 문제 다 풀어보기</button>' +
        (!mission ? '<button type="button" data-act="reveal">정답 보기</button>' : '') +
        (it.bank ? '<a class="sim" data-act="sim" href="../elementary4/index.html?type=' + encodeURIComponent(it.bank.id) + '&review=1" target="_blank" rel="noopener" title="' + esc(it.bank.label) + '">유사문제 더 풀기</a>' : '') +
      '</div>';
    if (mission && !mayWalk) h += '<p class="lv-lock">이 쪽에서는 ' + esc(itemNo(sec, owners[0])) + '번을 다 풀어봤어요. 이 문제는 힌트와 설명으로 풀어 보세요.</p>';
    if (o.hint) h += '<ol class="lv-hints">' + it.hints.slice(0, o.hint).map(function (t, i) { return '<li><b>힌트 ' + (i + 1) + '</b> ' + esc(t) + '</li>'; }).join('') + '</ol>';
    if (o.key) h += '<p class="lv-key"><b>핵심</b> ' + esc(it.key) + '</p>';
    if (o.walk) {
      var n = Math.min(o.walk, it.steps.length);
      h += '<div class="lv-walk"><div class="lv-walk-h">한 문제 다 풀어보기 <span>' + n + ' / ' + it.steps.length + ' 단계</span></div><ol>' +
        it.steps.slice(0, n).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' +
        (o.walk <= it.steps.length ? '<p class="lv-think">' + (o.walk < it.steps.length ? '다음 단계를 열기 전에 스스로 이어서 풀어 보세요.' : '마지막 단계까지 봤어요. 답을 확인해 볼까요?') + '</p>' : '') +
        '<div class="lv-walk-b">' + (o.walk > 1 ? '<button type="button" data-act="back">이전 단계</button>' : '') +
        (o.walk < it.steps.length ? '<button type="button" data-act="next" class="main">다음 단계 ▶</button>' : o.walk === it.steps.length ? '<button type="button" data-act="next" class="main">정답 보기</button>' : '') + '</div></div>';
    }
    if (showAnswer) h += '<p class="lv-answer"><b>정답</b> ' + esc(it.answer) + '</p>' + (it.noteAfter ? '<p class="lv-note">' + esc(it.noteAfter) + '</p>' : '');
    return h + '</article>';
  }
  function placeholder(it) { return /°/.test(it.answer) ? '120°' : /개/.test(it.answer) ? '12개' : '답'; }
  function itemNo(sec, id) { var it = sec.items.find(function (x) { return x.id === id; }); return it ? it.no : ''; }

  function find(id) {
    var unit = unitData(state.unit), out = null;
    unit.sections.forEach(function (s) { s.items.forEach(function (it) { if (it.id === id) out = { item: it, section: s }; }); });
    return out;
  }
  function redraw(id) {
    var y = scrollY; renderUnit(); scrollTo(0, y);
    var el = document.getElementById('card-' + id);
    if (el) { var r = el.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) el.scrollIntoView({ block: 'nearest' }); }
  }

  $('lvUnits').addEventListener('click', function (e) {
    var b = e.target.closest('[data-unit]'); if (!b || b.disabled) return;
    state.unit = Number(b.dataset.unit); state.filter = 'all'; renderUnits(); renderUnit();
    try { sessionStorage.setItem('gfield_levelup_unit', String(state.unit)); } catch (err) {}
  });
  $('lvUnit').addEventListener('click', function (e) {
    var f = e.target.closest('[data-filter]');
    if (f) { state.filter = f.dataset.filter; renderUnit(); return; }
    var btn = e.target.closest('[data-act]'), cardEl = e.target.closest('.lv-card');
    if (!btn || !cardEl) return;
    var id = cardEl.dataset.id, found = find(id); if (!found) return;
    var it = found.item, sec = found.section, o = state.open[id] = state.open[id] || {}, act = btn.dataset.act;
    if (act === 'sim') {   // 4학년 유사문제 은행의 입장 확인용 표시(자료실 카드와 같은 방식)
      try { sessionStorage.setItem('gfield_elem4_handoff', JSON.stringify({ student: student(), issuedAt: Date.now() })); } catch (err) {}
      return;
    }
    if (act === 'check') return;
    if (act === 'hint') { o.hint = Math.min((o.hint || 0) + 1, it.hints.length); update(id, function () { return { hint: true }; }); }
    else if (act === 'key') { o.key = !o.key; if (o.key) update(id, function () { return { hint: true }; }); }
    else if (act === 'reveal') { o.reveal = true; update(id, function () { return { reveal: true }; }); }
    else if (act === 'walk') {
      if (o.walk) { o.walk = 0; }
      else {
        if (sec.kind === 'mission') {
          var owners = walkOwner(sec);
          if (owners.indexOf(id) < 0) {
            if (owners.length >= MISSION_WALK_LIMIT) return;
            if (!confirm('MISSION에서는 한 쪽에 ' + MISSION_WALK_LIMIT + '문제만 다 풀어볼 수 있어요. ' + it.no + '번을 고를까요?')) return;
            var me = mine(); me.walk = me.walk || {}; me.walkT = me.walkT || {}; me.walk[sec.id] = owners.concat(id); me.walkT[sec.id] = Date.now(); save(me);
            if (root.LEVELUP_STORE) root.LEVELUP_STORE.push('walk:' + sec.id, { ids: me.walk[sec.id], t: me.walkT[sec.id] });
          }
        }
        o.walk = 1; update(id, function () { return { walk: true }; });
      }
    }
    else if (act === 'next') o.walk = (o.walk || 0) + 1;
    else if (act === 'back') o.walk = Math.max(1, (o.walk || 1) - 1);
    redraw(id);
  });
  $('lvUnit').addEventListener('submit', function (e) {
    var form = e.target.closest('form[data-act="check"]'); if (!form) return;
    e.preventDefault();
    var cardEl = form.closest('.lv-card'), id = cardEl.dataset.id, found = find(id), text = form.elements.a.value.trim();
    if (!found || !text) return;
    var ok = correct(found.item, text);
    update(id, function (r) { return ok ? { right: true, last: text } : { wrong: true, right: r.right || false, last: text }; });
    redraw(id);
    var msg = document.querySelector('#card-' + id + ' .lv-msg');
    if (msg && !ok) msg.textContent = '아직 아니에요. 힌트를 열어 보세요.';
  });

  /* 계정에 저장된 기록과 이 기기 기록을 합친다: 더 늦게 바뀐 쪽이 이기고, 계정에 없는 기록은 계정으로 올린다. */
  function syncFromAccount() {
    var S = root.LEVELUP_STORE; if (!S) return;
    var who = student();
    S.pull().then(function (r) {
      if (!r || student() !== who) return;
      var me = mine(); me.items = me.items || {}; me.walk = me.walk || {}; me.walkT = me.walkT || {};
      var seen = {}, up = [], changed = false;
      r.rows.forEach(function (row) {
        var d = row.data || {}; seen[row.item_id] = true;
        if (/^walk:/.test(row.item_id)) {
          var sid = row.item_id.slice(5);
          if (Array.isArray(d.ids) && (!me.walk[sid] || (d.t || 0) > (me.walkT[sid] || 0))) { me.walk[sid] = d.ids.slice(0, MISSION_WALK_LIMIT + 5); me.walkT[sid] = d.t || 0; changed = true; }
          else if ((me.walkT[sid] || 0) > (d.t || 0)) up.push({ id: row.item_id, data: { ids: me.walk[sid], t: me.walkT[sid] } });
          return;
        }
        var mineRec = me.items[row.item_id];
        if (!mineRec || (d.t || 0) > (mineRec.t || 0)) { me.items[row.item_id] = d; changed = true; }
        else if ((mineRec.t || 0) > (d.t || 0)) up.push({ id: row.item_id, data: mineRec });
      });
      Object.keys(me.items).forEach(function (id) { if (!seen[id]) up.push({ id: id, data: me.items[id] }); });
      Object.keys(me.walk).forEach(function (sid) { if (!seen['walk:' + sid]) up.push({ id: 'walk:' + sid, data: { ids: me.walk[sid], t: me.walkT[sid] || 0 } }); });
      if (changed) { save(me); renderUnits(); renderUnit(); }
      if (up.length) S.pushMany(up);
    });
  }

  function start() {
    $('lvWho').textContent = student() + ' 학생';
    var saved = 0; try { saved = Number(sessionStorage.getItem('gfield_levelup_unit')) || 0; } catch (e) {}
    var first = UNITS.map(function (u) { return u[0]; }).find(function (n) { return !!unitData(n); }) || 0;
    var asked = Number(new URLSearchParams(location.search).get('unit')) || 0;
    state.unit = [asked, saved, first].find(function (n) { return n && unitData(n); }) || 0;
    renderUnits(); renderUnit();
    syncFromAccount();
  }
  root.GFIELD_LEVELUP = { correct: correct, numbers: numbers, merged: MERGED, MISSION_WALK_LIMIT: MISSION_WALK_LIMIT };
  start();
})(window);
