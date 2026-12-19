/* LEVEL UP 4-1 학습 도우미 — TV 화면 방식 (2026-12-04)
   왼쪽에서 단원 → 쪽 → 문제 번호를 고르면 오른쪽 TV 화면에 문제와 설명이 나온다. 기존 정답 확인도 같은 화면에 둔다.
   - 설명은 한 줄 사다리: 스스로 → 힌트 → 핵심 설명 → 풀이 1단계 … → 정답. 버튼 하나로 한 칸씩 내려가고 「이전 단계」로 한 칸 올라온다.
   - MISSION(과제): 힌트와 핵심은 모두 열리고, 풀이(사다리의 풀이 칸)는 한 쪽에 한 문제만 볼 수 있다. note는 늘 보이고 noteAfter는 정답이 나온 뒤에만 보인다.
   - 복습: 학생이 직접 누르는 「이해했어요 / 다시 볼래요」. 공식 성적이 아니다.
   주소의 #문제id로 그 문제를 바로 연다(휴대폰은 뒤로 가기로 목록에 돌아온다). 데이터는 data-u*.js, 기록은 store.js(계정)와 이 기기. */
(function (root) {
  'use strict';
  var DATA = root.LEVELUP_DATA || { units: [] };
  var D = root.GFIELD_DATA || {};
  var UNITS = [[1, '큰 수'], [2, '각도'], [3, '곱셈과 나눗셈'], [4, '평면도형의 이동'], [5, '막대그래프'], [6, '규칙 찾기']];
  var KEY = 'gfield_levelup_v1';
  var MISSION_WALK_LIMIT = 1;
  /* true면 MISSION 모든 문제에서 풀이 보기가 열린다(쪽당 1문제 제한 해제). 제한을 되살리려면 false. */
  var WALK_ALL = true;
  var wide = root.matchMedia('(min-width: 960px)');
  var landscape = root.matchMedia('(max-width: 959px) and (max-height: 520px) and (orientation: landscape)');
  var BOARD = root.LEVELUP_BOARD || { has: function () { return false; } };

  function $(id) { return document.getElementById(id); }
  function q(s) { return document.querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function no(it) { return String(Number(it.no) || it.no); }
  function student() { try { return String(localStorage.getItem('gfield_student') || '').trim() || '학생'; } catch (e) { return '학생'; } }

  /* 같은 단원의 쪽 묶음을 교재 쪽 순서로 합친다 */
  var MERGED = {}, INDEX = {};
  DATA.units.forEach(function (u) {
    var m = MERGED[u.unit] = MERGED[u.unit] || { unit: u.unit, name: u.name, lecture: u.lecture, sections: [] };
    m.sections = m.sections.concat(u.sections);
  });
  Object.keys(MERGED).forEach(function (k) {
    var u = MERGED[k]; u.order = [];
    u.sections.sort(function (a, b) { return a.page - b.page; });
    u.sections.forEach(function (s) { s.items.forEach(function (it) { INDEX[it.id] = { item: it, section: s, unit: u, at: u.order.length }; u.order.push(it.id); }); });
  });

  /* ---------- 기록 ---------- */
  function readAll() { try { var v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
  function mine() { var me = readAll()[student()]; me = me && typeof me === 'object' ? me : {}; me.items = me.items || {}; me.walk = me.walk || {}; me.walkT = me.walkT || {}; return me; }
  function save(me) { var all = readAll(); all[student()] = me; try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {} }
  function update(id, change) {
    var me = mine();
    me.items[id] = Object.assign({}, me.items[id] || {}, change, { t: Date.now() });
    save(me); if (root.LEVELUP_STORE) root.LEVELUP_STORE.push(id, me.items[id]);
  }
  /* 학생이 누른 표시. 예전 채점 방식의 기록(right/wrong)은 같은 뜻으로 읽는다. */
  function markOf(me, id) { var r = me.items[id] || {}; return r.mark !== undefined ? r.mark : r.wrong ? 'again' : ''; }

  var state = { unit: 0, id: '', hint: 0, key: 0, step: 0, openSec: '', review: false, fresh: false, play: 0 };
  function stopPlay() { clearTimeout(state.play); state.play = 0; }

  /* ---------- 왼쪽 메뉴 ---------- */
  function renderUnits() {
    $('lvUnits').innerHTML = UNITS.map(function (u) {
      var ready = !!MERGED[u[0]];
      return '<button type="button" data-unit="' + u[0] + '"' + (ready ? '' : ' disabled') + ' aria-pressed="' + (state.unit === u[0]) + '"><b>' + u[0] + '</b><span>' + esc(u[1]) + '</span>' + (ready ? '' : '<small>준비 중</small>') + '</button>';
    }).join('');
  }
  function lectures(unit) {
    return (D.books || []).filter(function (b) { return b && b.folder === '승급 복습강의' && b.video && /^LEVEL\s*UP/i.test(String(b.title || '')) && String(b.title || '').indexOf(unit.lecture + ' ') >= 0; });
  }
  function renderList() {
    var unit = MERGED[state.unit], me = mine();
    if (!unit) { $('lvList').innerHTML = ''; return; }
    var again = unit.order.filter(function (id) { return markOf(me, id) === 'again'; }).length, shown = 0;
    var h = '<div class="tv-tools"><button type="button" data-review aria-pressed="' + state.review + '">다시 볼 문제 ' + again + '개</button></div>';
    var lec = lectures(unit);
    if (lec.length) h += '<div class="tv-lec"><h2>강의 영상</h2>' + lec.map(function (b) { return '<a href="' + esc(b.video) + '" target="_blank" rel="noopener">▶ ' + esc(String(b.title).replace(/^LEVEL UP심화\s*/, '')) + '</a>'; }).join('') + '</div>';
    unit.sections.forEach(function (s) {
      var items = s.items.filter(function (it) { return !state.review || markOf(me, it.id) === 'again'; });
      if (!items.length) return;
      shown += items.length;
      var open = state.review || state.openSec === s.id;
      h += '<section class="tv-sec"><h2><button type="button" data-sec="' + s.id + '" aria-expanded="' + open + '"><span>' + esc(s.title) + '</span><small>' + (s.kind === 'mission' ? '과제, ' : '') + '교재 ' + s.page + '쪽</small></button></h2>' +
        (open ? '<div class="tv-nums">' + items.map(function (it) {
          var m = markOf(me, it.id);
          return '<button type="button" data-item="' + it.id + '" class="' + m + '"' + (state.id === it.id ? ' aria-current="true"' : '') + ' aria-label="' + esc(no(it)) + '번' + (m === 'ok' ? ', 이해했어요' : m === 'again' ? ', 다시 볼래요' : '') + '">' + esc(no(it)) + '</button>';
        }).join('') + '</div>' : '') + '</section>';
    });
    if (!shown) h += '<p class="tv-none">다시 볼 문제가 없습니다. 문제 화면에서 「다시 볼래요」를 누르면 여기에 모입니다.</p>';
    $('lvList').innerHTML = h;
  }

  /* ---------- 오른쪽 TV 화면 ---------- */
  function owners(sec) { return mine().walk[sec.id] || []; }
  function mayWalk(f) { var o = owners(f.section); return f.section.kind !== 'mission' || WALK_ALL || f.section.walkAll || o.indexOf(f.item.id) >= 0 || o.length < MISSION_WALK_LIMIT; }

  /* 사다리에서 다음 칸이 무엇인지: 'hint' | 'key' | 'step' | 'answer' | '' (더 없음) */
  function nextRung(it) {
    var n = it.steps.length;
    if (state.hint < it.hints.length) return 'hint';
    if (it.key && !state.key) return 'key';
    if (state.step <= n) return state.step < n ? 'step' : 'answer';
    return '';
  }
  function board(f) {
    var it = f.item, n = it.steps.length, li = function (t, i) { return '<li value="' + (i + 1) + '">' + esc(t) + '</li>'; };
    var can = mayWalk(f), nx = nextRung(it), done = state.step > n, h = '';
    if (state.hint) h += '<h3>힌트</h3><ol class="tv-lines">' + it.hints.slice(0, state.hint).map(li).join('') + '</ol>';
    if (state.key) h += '<h3>핵심 설명</h3><p class="tv-key">' + esc(it.key) + '</p>';
    if (state.step) {
      h += '<h3>풀이 <small>' + Math.min(state.step, n) + ' / ' + n + ' 단계</small></h3><ol class="tv-lines tv-steps">' + it.steps.slice(0, state.step).map(li).join('') + '</ol>' +
        (done ? '<p class="tv-answer">정답 <b>' + esc(it.answer) + '</b></p>' + (it.noteAfter ? '<p class="tv-note">' + esc(it.noteAfter) + '</p>' : '') : '');
    }
    if (!h) h = '<div class="tv-wait"><p>먼저 스스로 풀어 보세요.</p><p>막히면 「힌트 보기」를 눌러 하나씩 열어 보세요.</p></div>';
    /* 풀이가 막힌 MISSION만 이유를 알려 준다 */
    if (it.steps.length && f.section.kind === 'mission' && !state.step && !can) {
      var own = INDEX[owners(f.section)[0]];
      h += '<p class="tv-rule">이 쪽에서는 ' + esc(own ? no(own.item) : '') + '번 풀이를 골랐어요. 이 문제는 힌트와 핵심 설명으로 풀어 보세요.</p>';
    }
    var label = { hint: state.hint ? '힌트 하나 더' : '힌트 보기', key: '핵심 설명 보기', step: state.step ? '다음 단계' : '풀이 보기', answer: '정답 보기' }[nx];
    var canMove = nx && (can || nx === 'hint' || nx === 'key');
    var canBack = state.hint || state.key || state.step;
    /* 힌트를 거치지 않고 바로 풀이를 여는 버튼. 다음 칸이 이미 풀이면 아래 큰 버튼이 같은 일을 한다. */
    var jump = !state.step && (nx === 'hint' || nx === 'key') && it.steps.length;
    return h + '<div class="tv-next">' +
      (jump ? '<button type="button" class="sub play" data-act="walk"' + (can ? '' : ' disabled') + '>풀이 보기</button>' : '') +
      (BOARD.has(it.id) && state.step && !done ? '<button type="button" class="sub play" data-act="play" aria-pressed="' + !!state.play + '">' + (state.play ? '멈추기' : '이어서 보기') + '</button>' : '') +
      (canBack ? '<button type="button" class="sub" data-act="prev-step">이전 단계</button>' : '') +
      (canMove ? '<button type="button" data-act="next-step">' + label + '</button>' : '') + '</div>';
  }
  function renderScreen() {
    var f = INDEX[state.id], el = $('lvScreen');
    if (!f) { el.innerHTML = '<div class="tv-wait"><p>문제 번호를 고르세요.</p></div>'; return; }
    var it = f.item, sec = f.section, m = markOf(mine(), it.id), marks = '';
    for (var i = 0; i < 6; i += 1) marks += '<i>' + esc(student()) + ' 지필드 영재교육</i>';
    var bd = state.step > 0 && BOARD.has(it.id) ? BOARD.render(it.id, it.img, Math.min(state.step, it.steps.length), state.fresh) : null;
    state.drawMs = bd ? bd.ms : 0; state.fresh = false;
    el.innerHTML =
      '<header class="tv-bar"><button type="button" class="tv-back" data-act="list">목록</button><div><small>' + f.unit.unit + '단원 ' + esc(f.unit.name) + '</small><h2>' + esc(sec.title) + ' ' + esc(no(it)) + '번</h2></div></header>' +
      '<div class="tv-body' + (bd ? ' hasboard' : '') + '">' +
        '<div class="tv-problem"><figure>' + (bd ? bd.svg : '<img src="' + esc(it.img) + '" alt="' + esc(sec.title + ' ' + no(it) + '번 문제') + '">') + '<span class="tv-wm" aria-hidden="true">' + marks + '</span></figure>' + (it.note ? '<p class="tv-note">' + esc(it.note) + '</p>' : '') +
          (it.bank ? '<a class="tv-sim" data-act="sim" href="../elementary4/index.html?type=' + encodeURIComponent(it.bank.id) + '&amp;review=1" target="_blank" rel="noopener">유사문제 풀기</a>' : '') + '</div>' +
        '<div class="tv-explain">' +
          '<div class="tv-board" aria-live="polite">' + board(f) + '</div></div>' +
      '</div>' +
      '<footer class="tv-foot"><button type="button" data-go="-1"' + (f.at ? '' : ' disabled') + '>이전 문제</button><div class="tv-mark" role="group" aria-label="내 표시"><button type="button" data-mark="again" aria-pressed="' + (m === 'again') + '">다시 볼래요</button><button type="button" data-mark="ok" aria-pressed="' + (m === 'ok') + '">이해했어요</button></div><button type="button" data-go="1"' + (f.at < f.unit.order.length - 1 ? '' : ' disabled') + '>다음 문제</button></footer>';
    fitBoard();
  }
  function fitBoard() { if (BOARD.finish) BOARD.finish(q('.bd')); }
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', fitBoard);
  /* 방금 쓴 판서(.mv)가 한꺼번에 보이게 칸이나 쪽을 옮긴다. 판서가 칸보다 길면 새 판서의 윗부분이 보이게 한다. */
  function newestRect() {
    var mv = q('.bd') && q('.bd').querySelectorAll('.mv'); if (!mv || !mv.length) return null;
    var top = 1e9, bot = -1e9;
    Array.prototype.forEach.call(mv, function (e) { var r = e.getBoundingClientRect(); if (r.height || r.width) { top = Math.min(top, r.top); bot = Math.max(bot, r.bottom); } });
    return bot > top ? { top: top, bottom: bot } : null;
  }
  function followNewest() {
    var n = newestRect(); if (!n) return false;
    if (wide.matches || landscape.matches) {
      var pr = q('.tv-problem'); if (!pr) return false;
      var box = pr.getBoundingClientRect(), d = n.bottom - (box.bottom - 16);
      if (d > 0) pr.scrollTop += Math.min(d, Math.max(0, n.top - (box.top + 10)));
      return true;
    }
    var bar = q('.tv-bar'), nx = q('.tv-next'), foot = q('.tv-foot');
    var lo = bar ? bar.getBoundingClientRect().bottom : 0;
    var hi = nx && getComputedStyle(nx).position === 'fixed' ? nx.getBoundingClientRect().top : foot ? foot.getBoundingClientRect().top : innerHeight;
    var dy = n.bottom - (hi - 12);
    if (dy > 0) scrollBy(0, Math.min(dy, Math.max(0, n.top - (lo + 10))));
    return true;
  }
  function showNewest() {
    var b = q('.tv-board');
    if (landscape.matches) {
      b.scrollTop = b.scrollHeight;
      followNewest();
      return;
    }
    if (wide.matches) { b.scrollTop = b.scrollHeight; followNewest(); return; }
    if (q('.hasboard')) { scrollTo(0, 0); followNewest(); return; }
    (q('.tv-next') || b).scrollIntoView({ block: 'nearest' });
  }

  /* how: 'push' 목록에서 고름(뒤로 가기로 목록에 돌아옴), 'replace' 이전·다음 문제, '' 주소를 그대로 둠 */
  function pick(id, how) {
    var f = INDEX[id]; if (!f) return;
    stopPlay(); state.id = id; state.unit = f.unit.unit; state.openSec = f.section.id; state.hint = 0; state.key = 0; state.step = 0;
    try { localStorage.setItem(KEY + '_last', id); } catch (e) {}
    if (how && location.hash !== '#' + id) {
      if (how === 'push') history.pushState({ lv: 1 }, '', '#' + id); else history.replaceState(history.state, '', '#' + id);
    }
    document.body.classList.add('watching');
    renderUnits(); renderList(); renderScreen();
    if (!wide.matches) { scrollTo(0, 0); $('lvScreen').focus({ preventScroll: true }); }
  }
  function toList() {
    stopPlay();
    document.body.classList.remove('watching');
    var c = q('#lvList [aria-current]'); if (c && !wide.matches) { c.scrollIntoView({ block: 'center' }); c.focus({ preventScroll: true }); }
  }

  $('lvUnits').addEventListener('click', function (e) {
    var b = e.target.closest('[data-unit]'); if (!b || b.disabled) return;
    state.unit = Number(b.dataset.unit); state.review = false; state.openSec = MERGED[state.unit].sections[0].id;
    renderUnits(); renderList(); q('[data-unit="' + state.unit + '"]').focus();
  });
  $('lvList').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.item) { pick(b.dataset.item, 'push'); var c = q('#lvList [aria-current]'); if (c && wide.matches) c.focus({ preventScroll: true }); return; }
    var key = '[data-review]';
    if (b.dataset.sec) { if (state.review) return; state.openSec = state.openSec === b.dataset.sec ? '' : b.dataset.sec; key = '[data-sec="' + b.dataset.sec + '"]'; }
    else state.review = !state.review;
    renderList(); var again = q(key); if (again) again.focus({ preventScroll: true });
  });

  function openWalk(f) {
    if (!mayWalk(f)) return false;
    if (f.section.kind === 'mission' && !WALK_ALL && !f.section.walkAll && owners(f.section).indexOf(f.item.id) < 0) {
      var me = mine(), sid = f.section.id;
      me.walk[sid] = (me.walk[sid] || []).concat(f.item.id); me.walkT[sid] = Date.now(); save(me);
      if (root.LEVELUP_STORE) root.LEVELUP_STORE.push('walk:' + sid, { ids: me.walk[sid], t: me.walkT[sid] });
    }
    return true;
  }
  /* 판서를 이어서 본다: 펜이 다 그어지고 읽을 시간을 준 뒤 다음 단계로. 정답이 나오면 멈춘다. */
  function playOn(f, now) {
    var n = f.item.steps.length;
    state.play = setTimeout(function () {
      if (state.id !== f.item.id || !state.step) { stopPlay(); return; }
      state.step += 1; state.fresh = state.step <= n;
      if (state.step > n) { stopPlay(); renderScreen(); showNewest(); return; }
      renderScreen(); q('.tv-board').classList.add('fresh'); showNewest(); playOn(f);
    }, now ? 300 : state.drawMs + Math.max(1800, f.item.steps[state.step - 1].length * 70));
    if (now) renderScreen();
  }
  $('lvScreen').addEventListener('click', function (e) {
    var b = e.target.closest('button,a[data-act]'), f = INDEX[state.id]; if (!b || b.disabled || !f) return;
    var d = b.dataset, focus = [];
    if (d.act === 'sim') { try { sessionStorage.setItem('gfield_elem4_handoff', JSON.stringify({ student: student(), issuedAt: Date.now() })); } catch (err) {} return; }
    if (d.act === 'play') { if (state.play) { stopPlay(); renderScreen(); } else playOn(f, true); var pb = q('[data-act="play"]'); if (pb) pb.focus({ preventScroll: true }); return; }
    if (!d.mark) stopPlay();
    if (d.act === 'list') { if (history.state && history.state.lv) history.back(); else { history.replaceState(null, '', location.pathname + location.search); toList(); } return; }
    if (d.go) { pick(f.unit.order[f.at + Number(d.go)], 'replace'); var g = q('[data-go="' + d.go + '"]'); if (wide.matches && g && !g.disabled) g.focus(); return; }
    if (d.act === 'walk') {
      if (!openWalk(f)) return;
      update(f.item.id, { walk: true }); state.step = 1; state.fresh = true;
      focus = ['[data-act="next-step"]', '[data-act="prev-step"]'];
    }
    else if (d.act === 'next-step') {
      var nx = nextRung(f.item);
      if (nx === 'hint') { state.hint += 1; update(f.item.id, { hint: true }); }
      else if (nx === 'key') state.key = 1;
      else if (nx === 'step' || nx === 'answer') {
        if (!openWalk(f)) return;
        if (!state.step) update(f.item.id, { walk: true });
        state.step += 1; state.fresh = state.step <= f.item.steps.length;
      }
      focus = ['[data-act="next-step"]', '[data-act="prev-step"]'];
    }
    else if (d.act === 'prev-step') {
      if (state.step) state.step -= 1; else if (state.key) state.key = 0; else if (state.hint) state.hint -= 1;
      focus = ['[data-act="prev-step"]', '[data-act="next-step"]'];
    }
    else if (d.mark) { update(f.item.id, { mark: markOf(mine(), f.item.id) === d.mark ? '' : d.mark }); focus = ['[data-mark="' + d.mark + '"]']; renderList(); }
    renderScreen();
    focus.some(function (s) { var x = q('#lvScreen ' + s); if (x) x.focus({ preventScroll: true }); return !!x; });
    /* 새로 나온 줄만 살짝 올라오게 한다(정답이 나오거나 되돌아갈 때는 움직이지 않음) */
    if ((d.act === 'walk' || d.act === 'next-step') && state.step && state.step <= f.item.steps.length) q('.tv-board').classList.add('fresh');
    if (!d.mark) showNewest();
  });
  addEventListener('popstate', function () { var id = location.hash.slice(1); if (INDEX[id]) pick(id, ''); else toList(); });

  /* 계정에 저장된 기록과 이 기기 기록을 합친다: 더 늦게 바뀐 쪽이 이기고, 계정에 없는 기록은 계정으로 올린다. */
  function syncFromAccount() {
    var S = root.LEVELUP_STORE, who = student(); if (!S) return;
    S.pull().then(function (r) {
      if (!r || student() !== who) return;
      var me = mine(), seen = {}, up = [], changed = false;
      r.rows.forEach(function (row) {
        var d = row.data || {}, id = row.item_id; seen[id] = true;
        if (id.indexOf('walk:') === 0) {
          var sid = id.slice(5);
          if (Array.isArray(d.ids) && (!me.walk[sid] || (d.t || 0) > (me.walkT[sid] || 0))) { me.walk[sid] = d.ids; me.walkT[sid] = d.t || 0; changed = true; }
          else if ((me.walkT[sid] || 0) > (d.t || 0)) up.push({ id: id, data: { ids: me.walk[sid], t: me.walkT[sid] } });
          return;
        }
        var m = me.items[id];
        if (!m || (d.t || 0) > (m.t || 0)) { me.items[id] = d; changed = true; } else if ((m.t || 0) > (d.t || 0)) up.push({ id: id, data: m });
      });
      Object.keys(me.items).forEach(function (id) { if (!seen[id]) up.push({ id: id, data: me.items[id] }); });
      Object.keys(me.walk).forEach(function (sid) { if (!seen['walk:' + sid]) up.push({ id: 'walk:' + sid, data: { ids: me.walk[sid], t: me.walkT[sid] || 0 } }); });
      if (changed) { save(me); renderList(); renderScreen(); }
      if (up.length) S.pushMany(up);
    });
  }

  /* 문이 좌우로 열리는 동안에도 화면은 이미 쓸 수 있다(문은 눌리지 않는다). 움직임을 줄인 기기에는 문이 없다. */
  setTimeout(function () { $('lvDoors').remove(); }, 1500);

  $('lvWho').textContent = student() + ' 학생';
  var hash = location.hash.slice(1), last = '', asked = Number(new URLSearchParams(location.search).get('unit')) || 0;
  try { last = localStorage.getItem(KEY + '_last') || ''; } catch (e) {}
  state.unit = MERGED[asked] ? asked : INDEX[last] ? INDEX[last].unit.unit : Number(Object.keys(MERGED)[0]) || 0;
  if (!INDEX[last] || INDEX[last].unit.unit !== state.unit) last = MERGED[state.unit] ? MERGED[state.unit].order[0] : '';
  if (INDEX[hash]) pick(hash, '');
  else { pick(last, ''); if (!wide.matches) document.body.classList.remove('watching'); }
  syncFromAccount();
  root.GFIELD_LEVELUP = { merged: MERGED, index: INDEX, MISSION_WALK_LIMIT: MISSION_WALK_LIMIT };
})(window);
