/* 문제은행 「내 문제지」: 만든 문제지를 자동으로 저장하고, 목록에서 다시 보거나 유사문제를 만든다.
   4학년 유사문제 은행(elementary4/)과 테스트 문제은행(testbank/)이 함께 쓴다. 저장은 ../bank-saved-store.js가 맡는다.
   주소에 ?saved=<기록 id>&mode=replay|similar|wrong 이 있으면(홈 화면에서 넘어온 경우) 바로 그 문제지를 연다. */
(function (root) {
  'use strict';
  var BANK = root.GFIELD_SAVED_BANK === 'testbank' ? 'testbank' : 'elementary4';
  var store = root.GFIELD_BANK_SAVED;
  if (!store) return;
  var last = null;        // 이 화면에서 방금 저장한 기록 {id, key, at}
  var rows = [], openWrong = '', deviceOnly = false, wrongTimers = {}, restoring = false;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var css = document.createElement('style');
  css.textContent =
    '.sv-open{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border:1.5px solid #1f607d;border-radius:8px;background:#fff;color:#1f607d;font:inherit;font-weight:800;font-size:14px;cursor:pointer;white-space:nowrap}' +
    '.sv-open:hover{background:#eef5f8}.sv-open b{min-width:20px;padding:1px 6px;border-radius:10px;background:#1f607d;color:#fff;font-size:12px;text-align:center}' +
    '.selection-head .sv-open{margin-top:8px}' +
    '#svPanel{position:fixed;inset:0;z-index:9000;display:flex;justify-content:flex-end;background:rgba(15,25,35,.45)}#svPanel[hidden]{display:none}' +
    '#svPanel .sv-box{width:min(100%,460px);height:100%;display:flex;flex-direction:column;background:#f6f8f8;box-shadow:-8px 0 30px rgba(0,0,0,.2);font-family:inherit;color:#1d2b33}' +
    '.sv-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 18px;background:#fff;border-bottom:1px solid #d5dedf}' +
    '.sv-head h2{margin:0;font-size:19px}.sv-head p{margin:3px 0 0;font-size:12.5px;color:#5c6f76}' +
    '.sv-x{width:40px;height:40px;border:0;border-radius:8px;background:#e8eeee;font-size:22px;cursor:pointer}' +
    '.sv-list{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px}' +
    '.sv-empty{padding:40px 10px;text-align:center;color:#5c6f76;font-size:14px;line-height:1.7}' +
    '.sv-item{padding:14px;border:1px solid #d0dadb;border-radius:12px;background:#fff}' +
    '.sv-item h3{margin:0;font-size:15.5px;line-height:1.4}.sv-meta{margin:4px 0 10px;font-size:12.5px;color:#5c6f76}' +
    '.sv-meta em{font-style:normal;padding:1px 6px;border-radius:4px;background:#fff1d6;color:#8a5a00;font-weight:700}' +
    '.sv-btns{display:flex;flex-wrap:wrap;gap:6px}' +
    '.sv-btns button{min-height:38px;padding:0 12px;border:1.5px solid #b8c6c8;border-radius:8px;background:#fff;color:#22363f;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer}' +
    '.sv-btns button.main{border-color:#1f607d;background:#1f607d;color:#fff}.sv-btns button.del{margin-left:auto;border-color:transparent;color:#a04a3a}' +
    '.sv-btns button.on{border-color:#c7533d;color:#c7533d}' +
    '.sv-wrong{margin-top:10px;padding-top:10px;border-top:1px dashed #cdd7d8}.sv-wrong p{margin:0 0 8px;font-size:12.5px;color:#5c6f76}' +
    '.sv-nums{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}' +
    '.sv-nums button{width:38px;height:38px;border:1.5px solid #b8c6c8;border-radius:8px;background:#fff;font:inherit;font-weight:800;font-size:14px;cursor:pointer}' +
    '.sv-nums button.x{border-color:#c7533d;background:#c7533d;color:#fff}' +
    '.sv-wrong .go{width:100%;min-height:42px;border:0;border-radius:8px;background:#c7533d;color:#fff;font:inherit;font-weight:800;font-size:14px;cursor:pointer}.sv-wrong .go:disabled{background:#d9dfe0;color:#7c8a8f;cursor:default}' +
    '#svToast{position:fixed;left:50%;bottom:96px;z-index:9100;transform:translateX(-50%);padding:10px 16px;border-radius:20px;background:#1d2b33;color:#fff;font-size:13.5px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.25)}#svToast[hidden]{display:none}' +
    '@media print{.sv-open,#svPanel,#svToast{display:none!important}}';
  document.head.appendChild(css);

  var panel = document.createElement('section');
  panel.id = 'svPanel'; panel.hidden = true;
  panel.innerHTML = '<div class="sv-box" role="dialog" aria-modal="true" aria-labelledby="svTitle"><header class="sv-head"><div><h2 id="svTitle">내 문제지</h2><p id="svNote"></p></div><button type="button" class="sv-x" aria-label="닫기">×</button></header><div class="sv-list" id="svList"></div></div>';
  document.body.appendChild(panel);
  var toastEl = document.createElement('div');
  toastEl.id = 'svToast'; toastEl.hidden = true; toastEl.setAttribute('role', 'status');
  document.body.appendChild(toastEl);
  var toastTimer = 0;
  function toast(text) {
    toastEl.textContent = text; toastEl.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2600);
  }

  function addButtons() {
    [document.querySelector('.selection-head'), document.querySelector('.toolbar-actions')].forEach(function (host, i) {
      if (!host || host.querySelector('.sv-open')) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'sv-open'; b.innerHTML = '내 문제지 <b hidden></b>';
      if (i === 1) host.insertBefore(b, host.firstChild); else host.appendChild(b);
      b.addEventListener('click', open);
    });
  }
  function badge() {
    document.querySelectorAll('.sv-open b').forEach(function (b) { b.hidden = !rows.length; b.textContent = rows.length; });
  }

  function titleOf(recipe) {
    var parts = BANK === 'testbank' ? (recipe.sheets || []) : (recipe.units || []);
    if (!parts.length) parts = recipe.units || ['문제지'];
    return parts.slice(0, 2).join(', ') + (parts.length > 2 ? ' 외 ' + (parts.length - 2) : '');
  }
  function keyOf(recipe) { return [recipe.selected.join(','), recipe.count, recipe.mix ? recipe.difficulties.join('/') : recipe.difficulty].join('|'); }

  async function onBuilt(event) {
    if (event.detail && event.detail.replayed) return;   // 저장한 문제지를 그대로 다시 연 것은 새로 남기지 않는다
    var recipe = root.HSE_BANK_APP.snapshot();
    if (!recipe) return;
    var key = keyOf(recipe);
    /* 같은 구성으로 「새 문제」를 바로 이어서 누르면(1분 30초 안) 기록을 늘리지 않고 방금 것을 바꿔 쓴다.
       저장한 문제지에서 만든 유사문제는 언제나 새 기록으로 남긴다. */
    var replace = !restoring && last && last.key === key && Date.now() - last.at < 90 * 1000 ? last.id : null;
    var saved = await store.save({ bank: BANK, title: titleOf(recipe), question_count: recipe.questions.length, recipe: recipe, wrong: [] }, replace);
    if (!saved) { toast('문제지를 저장하지 못했습니다.'); return; }
    last = { id: saved.id, key: key, at: Date.now() };
    toast(saved.device ? '이 기기에 문제지를 저장했습니다.' : '내 문제지에 저장했습니다.');
    refresh();
  }

  async function refresh() {
    var result = await store.list({ bank: BANK });
    rows = result.rows; deviceOnly = result.device;
    badge();
    if (!panel.hidden) render();
  }

  function render() {
    document.getElementById('svNote').textContent = deviceOnly
      ? '로그인 정보를 확인하지 못해 이 기기에 저장된 문제지만 보입니다.'
      : '만든 문제지는 자동으로 저장됩니다. 최근 ' + store.KEEP + '개까지 남습니다.';
    var list = document.getElementById('svList');
    if (!rows.length) { list.innerHTML = '<p class="sv-empty">아직 저장된 문제지가 없습니다.<br>유형을 골라 문제지를 만들면 여기에 모입니다.</p>'; return; }
    list.innerHTML = rows.map(function (r) {
      var recipe = r.recipe || {}, wrong = r.wrong || [], n = r.question_count, id = esc(r.id);
      var html = '<article class="sv-item" data-id="' + id + '"><h3>' + esc(r.title) + '</h3>' +
        '<p class="sv-meta">' + esc(store.when(r.created_at)) + ' · ' + n + '문항' + (recipe.label ? ' · ' + esc(recipe.label) : '') +
        (wrong.length ? ' · 틀린 문제 ' + wrong.length + '개' : '') + (r.device ? ' · <em>이 기기에만 저장</em>' : '') + '</p>' +
        '<div class="sv-btns"><button type="button" data-act="replay">다시 보기</button><button type="button" class="main" data-act="similar">유사문제 만들기</button>' +
        '<button type="button" data-act="wrong" class="' + (openWrong === String(r.id) ? 'on' : '') + '">틀린 번호 표시</button><button type="button" class="del" data-act="del">삭제</button></div>';
      if (openWrong === String(r.id)) {
        html += '<div class="sv-wrong"><p>틀린 번호를 누르면 표시됩니다. 표시한 번호의 유형만 모아 유사문제를 만듭니다.</p><div class="sv-nums">';
        for (var i = 1; i <= n; i += 1) {
          var q = (recipe.questions || [])[i - 1] || {};
          html += '<button type="button" data-num="' + i + '" class="' + (wrong.indexOf(i) >= 0 ? 'x' : '') + '" title="' + esc((recipe.names || {})[q.t] || '') + '" aria-pressed="' + (wrong.indexOf(i) >= 0) + '">' + i + '</button>';
        }
        html += '</div><button type="button" class="go" data-act="wrong-go"' + (wrong.length ? '' : ' disabled') + '>' + (wrong.length ? '틀린 ' + wrong.length + '문제 유사문제 만들기' : '틀린 번호를 먼저 표시하세요') + '</button></div>';
      }
      return html + '</article>';
    }).join('');
  }

  function run(record, mode) {
    var recipe = record.recipe || {}, made = 0;
    restoring = true;
    try { made = build(record, recipe, mode); } finally { restoring = false; }
    if (made < 0) return;
    if (!made) { alert('이 문제지의 유형을 지금은 열 수 없습니다. 선생님께 문의해 주세요.'); return; }
    close();
    if (mode === 'replay') toast('저장한 문제지를 다시 열었습니다.');
  }
  function build(record, recipe, mode) {
    if (mode === 'wrong') {
      var types = (record.wrong || []).map(function (n) { return ((recipe.questions || [])[n - 1] || {}).t; }).filter(Boolean);
      if (!types.length) { toast('틀린 번호를 먼저 표시해 주세요.'); return -1; }
      return root.HSE_BANK_APP.restore(recipe, { only: types, count: types.length });
    }
    return root.HSE_BANK_APP.restore(recipe, { fresh: mode === 'similar' });
  }

  function open() { panel.hidden = false; render(); refresh(); panel.querySelector('.sv-x').focus(); }
  function close() { panel.hidden = true; }
  panel.addEventListener('click', function (event) {
    if (event.target === panel || event.target.closest('.sv-x')) { close(); return; }
    var item = event.target.closest('.sv-item');
    if (!item) return;
    var record = rows.find(function (r) { return String(r.id) === item.dataset.id; });
    if (!record) return;
    var num = event.target.closest('[data-num]');
    if (num) {
      var n = Number(num.dataset.num), wrong = (record.wrong || []).slice(), at = wrong.indexOf(n);
      if (at >= 0) wrong.splice(at, 1); else wrong.push(n);
      record.wrong = wrong.sort(function (a, b) { return a - b; });
      render();
      clearTimeout(wrongTimers[record.id]);
      wrongTimers[record.id] = setTimeout(function () {
        store.setWrong(record.id, record.wrong).catch(function () { toast('틀린 번호를 저장하지 못했습니다.'); });
      }, 500);
      return;
    }
    var act = (event.target.closest('[data-act]') || {}).dataset;
    if (!act) return;
    if (act.act === 'replay' || act.act === 'similar') run(record, act.act);
    else if (act.act === 'wrong-go') run(record, 'wrong');
    else if (act.act === 'wrong') { openWrong = openWrong === String(record.id) ? '' : String(record.id); render(); }
    else if (act.act === 'del') {
      if (!confirm('「' + record.title + '」 기록을 지울까요? 지우면 되돌릴 수 없습니다.')) return;
      store.remove(record.id).then(function () { if (last && last.id === record.id) last = null; refresh(); }).catch(function () { toast('지우지 못했습니다.'); });
    }
  });
  addEventListener('keydown', function (event) { if (event.key === 'Escape' && !panel.hidden) close(); });

  async function fromLink() {
    var params = new URLSearchParams(location.search), id = params.get('saved');
    if (!id) return;
    var record = await store.get(id);
    if (!record || record.bank !== BANK) { toast('저장한 문제지를 찾지 못했습니다.'); return; }
    var mode = params.get('mode');
    run(record, mode === 'similar' || mode === 'wrong' ? mode : 'replay');
  }

  function start() {
    addButtons();
    document.addEventListener('hse-worksheet-built', onBuilt);
    refresh().then(fromLink);
  }
  if (root.HSE_BANK_APP) start(); else document.addEventListener('hse-bank-app-ready', start, { once: true });
  root.GFIELD_BANK_SAVED_UI = { open: open, refresh: refresh };
})(window);
