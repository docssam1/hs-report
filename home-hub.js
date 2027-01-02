/* 홈(이번 주) 화면 맨 위의 과정 카드: 로그인한 학생에게 열린 과정만 보여 준다.
   11월 대비 · 2월 대비 · 편입·승급 · (관리자 기기에서만) 관리. 그 아래에 「내가 만든 문제지」와 오늘의 교육뉴스 3건.
   권한 판단은 새로 만들지 않고 기존 화면이 쓰는 것(2월 로드맵 명단, 편입·승급 탭, 출석, VIP 메뉴 권한)을 그대로 읽는다.
   index.html의 맨 마지막 쪽에서 불러온다(roadmap-feb.js, upgrade-course.js 뒤). */
(function () {
  'use strict';
  var home = document.getElementById('view-home');
  if (!home || typeof enterAs !== 'function') return;
  var D = window.GFIELD_DATA || {};
  var I = window.GFIELD_ILLUST && window.GFIELD_ILLUST.LINE || {};
  var store = window.GFIELD_BANK_SAVED;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var css = document.createElement('style');
  css.textContent =
    '#home-hub{margin:0 0 18px;display:flex;flex-direction:column;gap:14px}' +
    '.hub-h{display:flex;align-items:baseline;gap:8px;margin:0 2px 8px;font-size:17px;color:#1b2340}.hub-h small{font-family:"Noto Sans KR",sans-serif;font-size:12.5px;color:#5b6482;font-weight:500}' +
    '.hub-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}' +
    '.hub-card{position:relative;display:grid;grid-template-columns:auto 1fr;grid-template-areas:"ic nm" "now now" "go go";grid-template-rows:auto 1fr auto;align-items:center;gap:8px 10px;min-height:132px;padding:16px 16px 14px;border:2px solid #1b2340;border-radius:18px;background:#fff;box-shadow:0 4px 0 #1b2340;color:#1b2340;text-align:left;text-decoration:none;font:inherit;cursor:pointer;transition:transform .12s,box-shadow .12s}' +
    '.hub-card:hover{transform:translateY(-2px);box-shadow:0 6px 0 #1b2340}.hub-card:active{transform:translateY(2px);box-shadow:0 2px 0 #1b2340}' +
    '.hub-card:focus-visible{outline:3px solid #f97316;outline-offset:3px}' +
    '.hub-card .ic{grid-area:ic;display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border:2px solid #1b2340;border-radius:12px;background:var(--tint)}.hub-card .ic svg{width:22px;height:22px}' +
    '.hub-card .nm{grid-area:nm;font-size:20px;line-height:1.2}' +
    '.hub-card .now{grid-area:now;align-self:start;font-size:13.5px;line-height:1.5;color:#3a4366}.hub-card .now b{display:block;color:#1b2340;font-size:14.5px}.hub-card .now i{font-style:normal}' +
    '.hub-card .go{grid-area:go;justify-self:start;white-space:nowrap;display:inline-flex;align-items:center;gap:4px;padding:6px 12px;border-radius:999px;background:var(--main);color:#fff;font-size:13px;font-weight:800}' +
    '.hub-card.nov{--tint:#ffe9d2;--main:#ea580c}.hub-card.feb{--tint:#dfe9ff;--main:#3f6fe0}.hub-card.upg{--tint:#ece3fb;--main:#7b55c7}.hub-card.adm{--tint:#e6ebf0;--main:#1b2340}' +
    '.hub-two{display:grid;grid-template-columns:1fr;gap:14px}' +
    '.hub-box{padding:14px 16px;border:2px solid #1b2340;border-radius:18px;background:#fff}' +
    '.hub-row{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1.5px dashed #d9dfee}.hub-row:first-of-type{border-top:0}' +
    '.hub-row .t{flex:1;min-width:0}.hub-row .t b{display:block;font-size:14.5px;color:#1b2340;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hub-row .t small{font-size:12px;color:#5b6482}' +
    '.hub-row a.b{flex:none;display:inline-flex;align-items:center;min-height:36px;padding:0 11px;border:1.5px solid #1b2340;border-radius:10px;background:#fff;color:#1b2340;font-size:12.5px;font-weight:800;text-decoration:none}' +
    '.hub-row a.b.main{background:#141b5d;color:#fff}' +
    'button.hub-news{display:flex;width:100%;align-items:baseline;gap:8px;padding:9px 0;border:0;border-top:1.5px dashed #d9dfee;background:none;text-align:left;font:inherit;color:#1b2340;cursor:pointer}button.hub-news:first-of-type{border-top:0}' +
    'button.hub-news em{flex:none;font-style:normal;font-size:11.5px;font-weight:800;padding:2px 7px;border-radius:6px;background:#fff1d6;color:#8a5a00}' +
    'button.hub-news span{flex:1;min-width:0;font-size:14px;line-height:1.45;font-weight:600;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}' +
    'button.hub-news:hover span{text-decoration:underline}' +
    '.hub-more{display:inline-block;margin-top:6px;border:0;background:none;color:#3f6fe0;font:inherit;font-size:13px;font-weight:800;cursor:pointer;padding:6px 0}' +
    '.hub-week{margin:4px 2px -4px;font-size:17px;color:#1b2340}' +
    '@media (min-width:900px){.hub-two.both{grid-template-columns:1fr 1fr}}' +
    '.hub-h{flex-wrap:wrap}' +
    '@media (max-width:520px){.hub-cards{grid-template-columns:1fr;gap:10px}' +
    '.hub-card{grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:"ic nm go" "ic now go";grid-template-rows:auto auto;gap:2px 12px;min-height:0;padding:12px 14px}' +
    '.hub-card .nm{font-size:18px;align-self:end;min-width:0}.hub-card .now{align-self:start;font-size:13px;min-width:0}.hub-card .now b{font-size:13px;font-weight:600;color:#3a4366;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hub-card .now i{display:none}' +
    '.hub-card .go{align-self:center;padding:8px 12px}' +
    '.hub-row{flex-wrap:wrap;gap:8px}.hub-row .t{flex-basis:100%}.hub-row:nth-of-type(n+3){display:none}}';
  css.textContent += '.hub-t42-banner .up-t42{margin:8px 0 12px;text-decoration:none;color:#1b2340;text-align:left}';
  /* 홈은 PC에서도 칸이 좁을 수 있어, 화면 너비가 아니라 칸 너비로 위아래 배치를 고른다. */
  css.textContent += '.hub-t42-banner{container-type:inline-size}@container (max-width:640px){.hub-t42-banner .up-t42{flex-direction:column;gap:0;padding:0;min-height:0}' +
    '.hub-t42-banner .up-t42-txt{padding:16px 18px 6px}.hub-t42-banner .up-t42-txt b{font-size:24px}.hub-t42-banner .up-t42-art{flex:none;align-self:stretch}}';
  css.textContent += '.hub-t42-wrap{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;margin:8px 4px 4px}' +
    '.hub-t42{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;width:172px;aspect-ratio:1/1;box-sizing:border-box;padding:12px;border:3px solid #1b2340;border-radius:22px;background:#ffd84d;color:#1b2340;font:inherit;text-align:center;text-decoration:none;cursor:pointer;box-shadow:0 10px 0 #1b2340,0 18px 26px rgba(27,35,64,.25);transform:translateY(-4px);transition:transform .12s,box-shadow .12s}' +
    '.hub-t42:hover{transform:translateY(-7px);box-shadow:0 13px 0 #1b2340,0 22px 30px rgba(27,35,64,.28)}.hub-t42:active{transform:translateY(4px);box-shadow:0 3px 0 #1b2340}' +
    '.hub-t42:focus-visible{outline:3px solid #f97316;outline-offset:4px}' +
    '.hub-t42 em{font-style:normal;font-size:13px;font-weight:800;padding:2px 10px;border-radius:999px;background:#1b2340;color:#fff}.hub-t42 b{font-size:22px;line-height:1.3}.hub-t42 span{font-size:13px;font-weight:800}' +
    '.hub-t42-say{margin:0;font-size:16px;font-weight:800;color:#b42318}';
  document.head.appendChild(css);

  var hub = document.createElement('div');
  hub.id = 'home-hub';
  home.insertBefore(hub, home.firstChild);

  function student() { try { return typeof currentStudent === 'string' ? currentStudent : ''; } catch (e) { return ''; } }
  function demo() { try { return !!isDemo; } catch (e) { return false; } }
  function online() { try { return isOnline(); } catch (e) { return false; } }
  function febNode() { return typeof window.GFIELD_FEB_CURRENT === 'function' ? window.GFIELD_FEB_CURRENT() : null; }
  function upgOpen() { var b = document.getElementById('rm-tab-upg'); return !!b && b.style.display !== 'none'; }
  function novOpen() {
    if (febNode() || online()) return false;
    try { return (D.nodes || []).some(function (n) { return n.type === 'week' && isUnlocked(n); }); } catch (e) { return false; }
  }
  function adminHere() { try { return !!localStorage.getItem('gfield_hs_admin_session_v1'); } catch (e) { return false; } }

  function card(kind, icon, name, now, go) {
    var tag = kind === 'adm' ? 'a' : 'button';
    return '<' + tag + (tag === 'a' ? ' href="admin.html"' : ' type="button"') + ' class="hub-card ' + kind + '" data-hub="' + kind + '">' +
      '<span class="ic">' + (icon || '') + '</span><span class="nm disp">' + esc(name) + '</span>' +
      '<span class="now">' + now + '</span><span class="go">' + esc(go) + ' →</span></' + tag + '>';
  }

  function coursesHtml() {
    var out = [];
    if (novOpen()) {
      var cur = (D.nodes || []).find(function (n) { return n.id === (D.meta || {}).currentWeekId; }) || {};
      out.push(card('nov', I.map, '11월 대비', '<b>' + esc(cur.title || '11월 시험 대비') + '</b><i>' + esc(cur.date ? '이번 주 · ' + cur.date : '') + '</i>', '이번 주 학습'));
    }
    var feb = febNode();
    if (feb) out.push(card('feb', I.flag, '2월 대비', '<b>' + esc(feb.title || '2월 시험 대비') + '</b><i>' + esc(feb.date ? '이번 주 · ' + feb.date : '') + '</i>', '이번 주 학습'));
    if (upgOpen()) out.push(card('upg', I.stairs, '편입·승급', '<b>복습 강의 · 문제은행</b><i>일일테스트·단원테스트 복습과 자료실</i>', '과정 열기'));
    if (adminHere() && !demo()) out.push(card('adm', I.clip, '관리', '<b>관리자 화면</b><i>학생 · 권한 · 출석 · 자료 관리</i>', '관리 열기'));
    return out;
  }

  function newsRows() {
    var ok = false; try { ok = canSeeVipMenu('mag'); } catch (e) {}
    if (!ok || demo()) return [];
    return ((D.vip || {}).magazine || []).filter(function (m) { return m && m.title; }).slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); }).slice(0, 3);
  }

  var savedRows = [], drawn = '';
  function savedHtml() {
    if (!savedRows.length || !store) return '';
    return '<section class="hub-box" aria-label="내가 만든 문제지"><h3 class="hub-h disp">내가 만든 문제지 <small>문제은행·모의고사 생성기의 문제지가 모입니다</small></h3>' +
      savedRows.map(function (r) {
        var bank = store.BANKS[r.bank] || store.BANKS.elementary4, mock = r.bank === 'mock', link = bank.path + '?saved=' + encodeURIComponent(r.id) + (mock ? '' : '&mode=');
        return '<div class="hub-row"><span class="t"><b>' + esc(r.title) + '</b><small>' + esc(store.when(r.created_at)) + ' · ' + r.question_count + '문항 · ' + esc(bank.name) +
          ((r.wrong || []).length ? ' · 틀린 문제 ' + r.wrong.length + '개' : '') + '</small></span>' +
          (mock ? '<a class="b main" target="_blank" rel="noopener" href="' + esc(link) + '">다시 보기</a>' :
          '<a class="b" target="_blank" rel="noopener" href="' + esc(link + 'replay') + '">다시 보기</a><a class="b main" target="_blank" rel="noopener" href="' + esc(link + 'similar') + '">유사문제</a>') + '</div>';
      }).join('') + '</section>';
  }
  function day(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || '')); return m ? Number(m[2]) + '월 ' + Number(m[3]) + '일' : ''; }
  function newsHtml() {
    var rows = newsRows();
    if (!rows.length) return '';
    return '<section class="hub-box" aria-label="교육뉴스"><h3 class="hub-h disp">교육뉴스 <small>' + esc(day(rows[0].date)) + ' 소식</small></h3>' +
      rows.map(function (m) { return '<button type="button" class="hub-news" data-hub="news"><em>' + esc(m.category || '교육') + '</em><span>' + esc(m.title) + '</span></button>'; }).join('') +
      '<button type="button" class="hub-more" data-hub="news">교육 매거진 전체 보기 →</button></section>';
  }

  /* 4-2 편입 모의고사는 홈에 배너로 계속 보인다. 「승급·편입 자료실」 승인 또는 일품 1회 승인으로 연다. */
  function transferFolder() { return !demo() && typeof canSeeArchiveFolder === 'function' && canSeeArchiveFolder('승급·편입 자료실'); }
  function transferIlpum() { return !demo() && typeof canSeeProduct === 'function' && canSeeProduct('transfer-42-ilpum1'); }
  function transferOpen() { return transferFolder() || transferIlpum(); }
  function transferHtml() {
    if (window.GFIELD_T42_BANNER) {
      var open = transferOpen(), only = open && !transferFolder() ? '일품 1회' : '';
      return '<section class="hub-t42-banner" aria-label="황소 4-2 편입 모의고사">' +
        window.GFIELD_T42_BANNER(open, only).replace('data-transfer42', 'data-hub="t42"').replace(' data-e4', '').replace('up-t42-say', 'up-t42-say hub-t42-say') + '</section>';
    }
    var ok = transferOpen(), tag = ok ? 'a' : 'button';
    return '<section class="hub-t42-wrap" aria-label="황소 4-2 편입 모의고사"><' + tag + (ok ? ' href="transfer-42/" target="_blank" rel="noopener"' : ' type="button"') +
      ' class="hub-t42" data-hub="t42"><em>황소</em><b class="disp">4-2 편입<br>모의고사</b><span>' + (ok ? '열기 →' : '승인 필요') + '</span></' + tag + '>' +
      '<p class="hub-t42-say" role="status"></p></section>';
  }
  function draw() {
    if (!student()) { hub.innerHTML = ''; drawn = ''; return; }
    var cards = coursesHtml(), saved = savedHtml(), news = newsHtml();
    var html = transferHtml() + (cards.length ? '<section aria-label="내 과정"><h3 class="hub-h disp">내 과정 <small>열려 있는 과정만 보입니다</small></h3><div class="hub-cards">' + cards.join('') + '</div></section>' : '') +
      (saved || news ? '<div class="hub-two' + (saved && news ? ' both' : '') + '">' + saved + news + '</div>' : '') +
      (cards.length && document.getElementById('home-card') && document.getElementById('home-card').innerHTML ? '<h3 class="hub-week disp">이번 주 학습</h3>' : '');
    if (html !== drawn) { hub.innerHTML = html; drawn = html; }
  }
  function loadSaved() {
    if (!store || demo() || !student()) { savedRows = []; return; }
    var who = student();
    store.list({ limit: 3 }).then(function (r) { if (student() === who) { savedRows = r.rows; draw(); } }).catch(function () {});
  }

  function tab(id) { if (typeof nav === 'function') nav('roadmap'); var b = document.getElementById(id); if (b) b.click(); }
  hub.addEventListener('click', function (event) {
    var el = event.target.closest('[data-hub]');
    if (!el) return;
    var k = el.dataset.hub;
    if (k === 'nov' || k === 'feb') {
      var target = document.getElementById('home-card');
      if (target && target.innerHTML) (hub.querySelector('.hub-week') || target).scrollIntoView({ behavior: 'smooth', block: 'start' });
      else tab(k === 'feb' ? 'rm-tab-feb' : 'rm-tab-nov');
    } else if (k === 'upg') tab('rm-tab-upg');
    else if (k === 't42') {
      if (el.tagName === 'A') { try { sessionStorage.setItem('gfield_elem4_handoff', JSON.stringify({ student: student(), issuedAt: Date.now() })); } catch (e) {} }
      else { hub.querySelector('.hub-t42-say').textContent = '독쌤에게 요청하세요'; if (typeof toast === 'function') toast('독쌤에게 요청하세요'); }
    }
    else if (k === 'news') { if (typeof nav === 'function') nav('vip'); if (typeof openVipSection === 'function') openVipSection('mag'); }
  });

  var origEnter = enterAs;
  enterAs = function () { var r = origEnter.apply(this, arguments); savedRows = []; draw(); loadSaved(); return r; };
  if (typeof nav === 'function') {
    var origNav = nav;
    nav = function (v) { var r = origNav.apply(this, arguments); if (v === 'home') { draw(); loadSaved(); } return r; };
  }
  if (typeof logout === 'function') {
    var origOut = logout;
    logout = function () { var r = origOut.apply(this, arguments); savedRows = []; hub.innerHTML = ''; drawn = ''; return r; };
  }
  addEventListener('pageshow', function () { if (student()) { draw(); loadSaved(); } });
  draw();
  window.GFIELD_HOME_HUB = { draw: draw };
})();
