/* 로드맵 화면의 세 번째 탭 "승급과정".
   세 영역은 각각 자료실 폴더 하나를 그대로 쓴다(어드민 교재 편집기로 넣고, 폴더 권한으로 연다).
   1) 복습용 강의  : 폴더 '승급 복습강의'   · 교재의 course(예: 4-1 Level Up 심화)로 묶고, 교재+복습영상을 함께 연다.
   2) 문제은행 program: 테스트 문제은행(폴더 '승급과정 문제은행', testbank/)과 4학년 유사문제 은행(elementary4/), 그 아래 시험지·답안·해설강의 목록.
   3) 승급·편입 자료실(ebook): 폴더 '승급·편입 자료실' · 워터마크가 들어간 양면 책넘김 뷰어, 인쇄도 워터마크.
   세 폴더는 일반 자료실 목록에서는 빼고, 자료실에는 이 탭으로 가는 안내만 남긴다. */
(function () {
  'use strict';
  var view = document.getElementById('view-roadmap');
  var tabs = view && view.querySelector('.rm-tabs');
  if (!view || !tabs) return;
  var D = window.GFIELD_DATA || {};
  var I = window.GFIELD_ILLUST || null;
  var F = { lec: '승급 복습강의', bank: '승급과정 문제은행', book: '승급·편입 자료실' };
  var FOLDERS = [F.lec, F.bank, F.book];
  window.GFIELD_UPGRADE_FOLDERS = FOLDERS.slice();

  function student() { return typeof currentStudent !== 'undefined' && currentStudent ? currentStudent : ''; }
  function demo() { return typeof isDemo !== 'undefined' && isDemo; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function canFolder(f) { return !!student() && !demo() && typeof canSeeArchiveFolder === 'function' && canSeeArchiveFolder(f); }
  /* HS 어드바이저는 폴더가 아니라 따로 주는 승인이다(어드민의 'HS 어드바이저 승인', 데이터베이스에서 확인). */
  var advisorFor = '', advisorOk = false;
  function canAdvisor() {
    var name = student();
    if (!name || demo()) return false;
    if (advisorFor !== name) { advisorFor = name; advisorOk = false; checkAdvisor(name); }
    return advisorOk;
  }
  function checkAdvisor(name) {
    var A = window.GFIELD_AUTH;
    if (!A || !A.rest) return;
    A.rest('rpc/hs_can_use_advisor', {}, 'student')
      .then(function (r) { return r.ok ? r.json() : false; })
      .then(function (ok) {
        if (ok !== true || advisorFor !== name) return;
        advisorOk = true; refreshTab();
        if (!panel.classList.contains('hidden')) render();
      })
      .catch(function () { if (advisorFor === name) advisorFor = ''; });
  }
  function allowed() { var advisor = canAdvisor(); return FOLDERS.some(canFolder) || advisor; }
  function booksOf(f) {
    return (D.books || []).filter(function (b) {
      return b && b.folder === f && (typeof canSeeBook !== 'function' || canSeeBook(b)) && (b.pdf || b.video || (b.imgdir && b.pages) || (b.links && b.links.length));
    });
  }

  var style = document.createElement('style');
  style.textContent =
    /* 승급과정: 외곽선 #1b2340 · 라일락 #7b55c7 · 남색 #141b5d (그림은 hs-illust.js) */
    '.up-hero{position:relative;border:2.5px solid #1b2340;border-radius:24px;overflow:hidden;background:#e9e0fb;box-shadow:0 5px 0 #1b2340;margin:0 0 20px;}' +
    '.up-hero .hs-scene{display:block;width:100%;height:auto;}' +
    '.up-hero-c{position:absolute;left:22px;top:18px;max-width:46%;}' +
    '.up-hero-c h2{font-size:27px;font-weight:400;color:#1b2340;line-height:1.2;}' +
    '.up-manual{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:10px;padding:0 14px;border:2px solid #1b2340;border-radius:12px;background:#fff;color:#1b2340;font-weight:800;font-size:14px;text-decoration:none;box-shadow:0 3px 0 #1b2340;}' +
    '.up-manual:hover{background:#f7f3ff;}' +
    '.up-manual:focus-visible{outline:3px solid #2456c4;outline-offset:3px;}' +
    '.up-manual .hs-li{width:18px;height:18px;}' +
    '.up-hero-c p{margin-top:6px;font-size:13.5px;font-weight:500;line-height:1.6;color:#2e2850;}' +
    '.up-sec{margin:0 0 20px;padding:16px 16px 18px;background:#fff;border:2.5px solid #1b2340;border-radius:22px;}' +
    '.up-top{display:flex;align-items:center;gap:12px;margin:0 0 12px;}' +
    '.up-top .hs-ic{flex:none;width:50px;height:50px;}' +
    '.up-h{font-size:20px;font-weight:400;color:#1b2340;margin:0;}' +
    '.up-d{font-size:13px;color:#4e5878;line-height:1.55;margin:2px 0 0;font-weight:500;}' +
    '.up-empty{padding:14px;border:2px dashed #8d99b8;border-radius:14px;color:#4e5878;font-size:13.5px;line-height:1.6;}' +
    '.up-course{display:inline-block;font-size:13px;font-weight:700;color:#1b2340;margin:12px 0 4px;padding:3px 10px;border-radius:8px;border:1.5px solid #1b2340;background:#ece3fb;}' +
    '.up-lock{padding:28px 18px;text-align:center;color:#1b2340;font-size:14.5px;line-height:1.7;background:#fff;border:2.5px solid #1b2340;border-radius:20px;}' +
    '.up-bank .shelf-h{display:none;}' +
    '.up-t42{display:flex;align-items:stretch;justify-content:space-between;gap:16px;width:100%;box-sizing:border-box;min-height:172px;margin:0 0 20px;padding:0 0 0 28px;overflow:hidden;border:3px solid #1b2340;border-radius:22px;background:#ffd84d;box-shadow:0 8px 0 #1b2340;color:#1b2340;font:inherit;text-align:left;text-decoration:none;cursor:pointer;transition:transform .15s,box-shadow .15s}' +
    '.up-t42:hover{transform:translateY(-3px);box-shadow:0 11px 0 #1b2340}.up-t42:active{transform:translateY(4px);box-shadow:0 3px 0 #1b2340}.up-t42:focus-visible{outline:3px solid #f97316;outline-offset:4px}' +
    '.up-t42-txt{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:8px;padding:18px 0;min-width:0}' +
    '.up-t42-txt b{font-size:30px;line-height:1.25;font-weight:400;word-break:keep-all}.up-t42-txt small{font-size:14px;font-weight:700;line-height:1.5;word-break:keep-all}' +
    '.up-t42-go{display:inline-flex;align-items:center;min-height:44px;margin-top:4px;padding:0 22px;border-radius:999px;background:#141b5d;color:#fff;font-size:15px;font-weight:800}' +
    '.up-t42-art{align-self:flex-end;flex:0 1 520px;min-width:0}.up-t42-art svg{display:block;width:100%;height:auto}.up-t42-art text{font-family:Jua,sans-serif}' +
    '.up-t42-say{margin:-8px 0 16px;font-size:16px;font-weight:800;color:#b42318}.up-t42-say:empty{display:none}' +
    '@media(max-width:700px){.up-t42{flex-direction:column;gap:0;padding:0}.up-t42-txt{padding:16px 18px 6px}.up-t42-txt b{font-size:25px}.up-t42-art{flex:none;align-self:stretch}}' +
    '@media(prefers-reduced-motion:reduce){.up-t42{transition:none}}' +
    '.up-t42.up-adv{background:#cfe2ff}' +
    '.up-prog{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px;margin:0 0 16px;}' +
    '.up-pbtn{display:flex;align-items:center;gap:14px;min-height:112px;padding:16px 18px;border:2.5px solid #1b2340;border-radius:20px;text-align:left;text-decoration:none;font-family:inherit;cursor:pointer;box-shadow:0 5px 0 #1b2340;}' +
    '.up-pbtn:active{transform:translateY(3px);box-shadow:0 2px 0 #1b2340;}.up-pbtn:focus-visible{outline:3px solid #2456c4;outline-offset:4px;}' +
    '#rm-upg .up-pbtn.t1{background:#141b5d;color:#fff;}#rm-upg .up-pbtn.t1:hover{background:#1f2a80;}' +
    '#rm-upg .up-pbtn.t2{background:#3f6fe0;color:#fff;}#rm-upg .up-pbtn.t2:hover{background:#3561cc;}' +
    '#rm-upg .up-pbtn.t3{background:#7b55c7;color:#fff;}#rm-upg .up-pbtn.t3:hover{background:#6a46b3;}' +
    '.up-pbtn-ic{display:grid;place-items:center;width:56px;height:56px;border-radius:16px;border:2px solid #1b2340;background:#fff;color:#141b5d;flex:none;}' +
    '.up-pbtn-ic .hs-li{width:30px;height:30px;}' +
    '.up-pbtn-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;}' +
    '.up-pbtn-t b{font-family:Jua,sans-serif;font-weight:400;font-size:22px;line-height:1.25;word-break:keep-all;}' +
    '.up-pbtn-t small{font-size:13px;font-weight:500;line-height:1.5;color:#fff;word-break:keep-all;}' +
    '.up-pbtn-go{flex:none;font-weight:800;font-size:14px;background:#f6cf47;color:#1b2340;border:2px solid #1b2340;border-radius:12px;padding:8px 13px;}' +
    '@media (max-width:600px){.up-pbtn{min-height:96px;gap:10px;padding:12px;}.up-pbtn-ic{width:44px;height:44px;}.up-pbtn-t b{font-size:19px;}.up-pbtn-go{padding:6px 9px;font-size:13px;}}' +
    /* 복습 강의: 왼쪽 단원 메뉴 + 오른쪽 강의 목록 */
    '.up-lecwrap{display:grid;grid-template-columns:168px minmax(0,1fr);gap:14px;align-items:start;margin-top:6px;}' +
    '.up-unav{display:flex;flex-direction:column;gap:8px;}' +
    '.up-ubtn{display:flex;flex-direction:column;align-items:flex-start;gap:1px;min-height:58px;padding:8px 14px;border:2px solid #1b2340;border-radius:14px;background:#fff;color:#1b2340;font-family:inherit;text-align:left;cursor:pointer;}' +
    '.up-ubtn b{font-family:Jua,sans-serif;font-weight:400;font-size:18px;}.up-ubtn small{font-size:12px;font-weight:600;color:#4e5878;}' +
    '.up-ubtn[aria-pressed="true"]{background:#141b5d;color:#fff;}.up-ubtn[aria-pressed="true"] small{color:#fff;}' +
    '.up-ubtn:focus-visible{outline:3px solid #2456c4;outline-offset:3px;}' +
    '#rm-upg .up-lecwrap .up-rows{margin-top:0;}#rm-upg .up-rows[hidden]{display:none;}' +
    '@media (max-width:600px){.up-lecwrap{grid-template-columns:1fr;gap:10px;}.up-unav{flex-direction:row;flex-wrap:wrap;}.up-ubtn{flex:1 1 96px;min-height:52px;padding:6px 10px;}}' +
    '.up-fold,.arc-fold{border:2px solid #1b2340;border-radius:18px;background:#fff;overflow:hidden;}' +
    '.up-fold-sum,.arc-fold-sum{display:flex;align-items:center;gap:12px;padding:12px 14px;cursor:pointer;list-style:none;min-height:56px;}' +
    '.up-fold-sum::-webkit-details-marker,.arc-fold-sum::-webkit-details-marker{display:none;}' +
    '.up-fold-sum:focus-visible,.arc-fold-sum:focus-visible{outline:3px solid #2456c4;outline-offset:-3px;border-radius:16px;}' +
    '.up-fold-ic,.arc-fold-ic{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;border:2px solid #1b2340;background:#ece3fb;color:#1b2340;flex:none;}' +
    '.arc-fold-ic{background:#dfe9ff;}' +
    '.up-fold-ic .hs-li,.arc-fold-ic .hs-li{width:22px;height:22px;}' +
    '.up-fold-t,.arc-fold-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}' +
    '.up-fold-t b,.arc-fold-t b{font-size:17px;font-weight:400;color:#1b2340;}' +
    '.up-fold-t small,.arc-fold-t small{font-size:12.5px;color:#4e5878;font-weight:500;line-height:1.45;}' +
    '.up-fold-chev,.arc-fold-chev{flex:none;color:#1b2340;transition:transform .2s;display:grid;}' +
    '.up-fold-chev .hs-li,.arc-fold-chev .hs-li{width:22px;height:22px;}' +
    '.up-fold[open] .up-fold-chev,.arc-fold[open] .arc-fold-chev{transform:rotate(180deg);}' +
    '.up-fold[open] .up-fold-sum{border-bottom:2px solid #d6e2f5;background:#f7f3ff;}' +
    '.arc-fold[open] .arc-fold-sum{border-bottom:2px solid #d6e2f5;background:#f3f7ff;}' +
    '.up-fold-body,.arc-fold-body{padding:12px 14px 14px;}' +
    '.arc-fold{margin:0 0 22px;}' +
    '.arc-fold .bank-launch{margin:0 0 14px;border:0;box-shadow:none;padding:0;border-radius:0;}' +
    '.arc-gen{border-top:2px dashed #d6e2f5;padding-top:14px;}' +
    '.arc-gen-h{font-family:Jua,sans-serif;font-weight:400;font-size:17px;color:#1b2340;margin:0 0 6px;}' +
    '.arc-gen-b p{font-size:13px;line-height:1.6;margin:0 0 10px;color:#4e5878;}' +
    '.arc-gen-go{display:inline-flex;align-items:center;min-height:44px;background:#141b5d;color:#fff;padding:10px 15px;border-radius:12px;text-decoration:none;font-size:13.5px;font-weight:800;margin-right:12px;box-shadow:0 3px 0 #070b33;}' +
    '.arc-gen-guide{display:inline-flex;align-items:center;min-height:44px;color:#243184;text-decoration:underline;text-underline-offset:3px;font-size:13.5px;font-weight:800;}' +
    '@media (prefers-reduced-motion: reduce){.up-fold-chev,.arc-fold-chev{transition:none;}}' +
    /* 강의: 한 줄 카드(썸네일 + 제목) */
    '#rm-upg .up-rows{display:grid;gap:10px;margin-top:6px;}' +
    '#rm-upg .book.up-row{flex-direction:row;align-items:center;gap:12px;width:100%;padding:10px;border:2px solid #d6e2f5;border-radius:16px;background:#fff;text-align:left;}' +
    '#rm-upg .book.up-row:hover{border-color:#1b2340;}' +
    '#rm-upg .up-row .hs-thumb,#rm-upg .up-row .up-thumb{flex:none;width:96px;height:64px;border:2px solid #1b2340;border-radius:10px;overflow:hidden;display:block;object-fit:cover;}' +
    '#rm-upg .up-row .up-rt{display:flex;flex-direction:column;gap:2px;min-width:0;}' +
    '#rm-upg .up-row .label{text-align:left;font-size:14.5px;}' +
    '#rm-upg .up-row .desc{text-align:left;font-size:12px;color:#4e5878;}' +
    '#rm-upg .book .pages{color:#5b3ea3;font-size:11.5px;font-weight:700;}' +
    /* 책장: 그린 표지 */
    '#rm-upg .shelf{grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:18px 14px;}' +
    '#rm-upg .book .cover.drawn{transform:none;box-shadow:none;aspect-ratio:120/160;width:100%;}' +
    '#rm-upg .book .cover.drawn::before,#rm-upg .book .cover.drawn::after{display:none;}' +
    '#rm-upg .book .cover.drawn svg{display:block;width:100%;height:100%;}' +
    '#rm-upg .book:hover .cover.drawn{transform:translateY(-4px);}' +
    '#rm-upg .book .label{color:#1b2340;}' +
    '#rm-upg .book:focus-visible{outline:3px solid #2456c4;outline-offset:3px;border-radius:12px;}' +
    '@media (min-width:1100px){.up-hero{display:flex;flex-direction:row-reverse;align-items:stretch;}' +
    '.up-hero .hs-scene{flex:1;min-width:0;border-left:2.5px solid #1b2340;}' +
    '.up-hero-c{position:static;flex:0 0 360px;max-width:none;align-self:center;padding:20px 22px;}}' +
    '@media (max-width:600px){.up-hero-c{position:static;max-width:none;padding:14px 16px 16px;background:#e9e0fb;border-top:2.5px solid #1b2340;}' +
    '.up-hero .hs-scene{height:190px;}.up-hero-c h2{font-size:24px;}}' +
    '@media (prefers-reduced-motion: reduce){#rm-upg .book:hover .cover.drawn{transform:none;}}' +
    /* 책넘김 뷰어 */
    '.ufb{position:fixed;inset:0;z-index:2200;background:#2b2d31;display:none;flex-direction:column;color:#fff;}' +
    '.ufb.open{display:flex;}' +
    '.ufb-bar{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#141b5d;}' +
    '.ufb-t{flex:1;min-width:0;font-weight:800;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
    '.ufb-pg{font-size:13px;opacity:.9;white-space:nowrap;}' +
    '.ufb-b .hs-li{width:16px;height:16px;vertical-align:-3px;margin-right:4px;}' +
    '.ufb-b{min-height:44px;min-width:44px;padding:8px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.12);color:#fff;font-size:14px;font-weight:700;}' +
    '.ufb-b:disabled{opacity:.35;}' +
    '.ufb-b[data-act="printkey"],.ufb-b[data-act="printsol"]{background:#ffd43b;border-color:#ffd43b;color:#141b4d;font-weight:800;}' +
    '.ufb-prints{display:flex;gap:8px;}' +
    '@media (max-width:640px){.ufb.has-keys .ufb-bar{flex-wrap:wrap;}.ufb.has-keys .ufb-prints{order:1;width:100%;}.ufb.has-keys .ufb-prints .ufb-b{flex:1;padding:8px 4px;white-space:nowrap;}}' +
    '@media (max-width:360px){.ufb.has-keys .ufb-prints{gap:6px;}.ufb.has-keys .ufb-prints .hs-li{display:none;}}' +
    '.ufb-b:focus-visible{outline:3px solid #ffd27a;outline-offset:2px;}' +
    '.ufb-stage{flex:1;display:flex;align-items:center;justify-content:center;padding:14px;overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none;}' +
    '.ufb-book{position:relative;display:flex;height:100%;max-height:100%;max-width:100%;perspective:2400px;}' +
    '.ufb-p{position:relative;height:100%;aspect-ratio:var(--ufb-ar,0.707);background:#fff;overflow:hidden;box-shadow:0 4px 18px rgba(0,0,0,.45);}' +
    '.ufb-p.blank{background:transparent;box-shadow:none;}' +
    '.ufb-book.spread .ufb-p.l{box-shadow:-4px 4px 18px rgba(0,0,0,.45),inset -18px 0 24px -18px rgba(0,0,0,.35);}' +
    '.ufb-book.spread .ufb-p.r{box-shadow:4px 4px 18px rgba(0,0,0,.45),inset 18px 0 24px -18px rgba(0,0,0,.35);}' +
    '.ufb-p img{width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;-webkit-user-drag:none;}' +
    '.ufb-wm{position:absolute;inset:0;pointer-events:none;overflow:hidden;}' +
    '.ufb-wm span{position:absolute;left:-15%;width:130%;text-align:center;color:#000;opacity:.07;font-size:clamp(12px,2.2vh,24px);font-weight:800;white-space:nowrap;transform:rotate(-30deg);}' +
    '.ufb-wm span:nth-child(1){top:20%}.ufb-wm span:nth-child(2){top:48%}.ufb-wm span:nth-child(3){top:76%}' +
    '.ufb-leaf{position:absolute;top:0;height:100%;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.3,.1,.25,1);z-index:5;}' +
    '.ufb-leaf .ufb-p{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;}' +
    '.ufb-leaf .back{transform:rotateY(180deg);}' +
    '.ufb-nav{display:flex;justify-content:center;align-items:center;gap:12px;padding:10px 14px 14px;}' +
    '.ufb-range{flex:1;max-width:420px;}' +
    '@media (prefers-reduced-motion: reduce){.ufb-leaf{transition:none;}}';
  document.head.appendChild(style);

  /* ---------- 탭과 패널 ---------- */
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'rm-tab'; btn.id = 'rm-tab-upg';
  btn.setAttribute('role', 'tab'); btn.setAttribute('aria-selected', 'false'); btn.setAttribute('aria-controls', 'rm-upg');
  btn.innerHTML = '<span class="rm-dot">' + (I ? I.LINE.stairs : '') + '</span>편입·승급과정';
  btn.style.display = 'none';
  tabs.appendChild(btn);
  var panel = document.createElement('div');
  panel.id = 'rm-upg'; panel.className = 'hidden';
  panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', 'rm-tab-upg');
  view.appendChild(panel);

  function select(on) {
    var others = [view.querySelector('.legend'), document.getElementById('timeline'), document.getElementById('rm-feb')];
    if (on) {
      others.forEach(function (el) { if (el) el.classList.add('hidden'); });
      tabs.querySelectorAll('.rm-tab').forEach(function (t) { t.setAttribute('aria-selected', String(t === btn)); });
      render();
    } else {
      btn.setAttribute('aria-selected', 'false');
    }
    panel.classList.toggle('hidden', !on);
  }
  btn.addEventListener('click', function () { select(true); });
  ['rm-tab-nov', 'rm-tab-feb'].forEach(function (id) {
    var t = document.getElementById(id);
    if (t) t.addEventListener('click', function () { select(false); });
  });

  function cardHtml(b, tag) {
    var i = (D.books || []).indexOf(b);
    var cover = b.cover ? '<span class="cover"><img loading="lazy" src="' + esc(b.cover) + '" alt="' + esc(b.title || '교재') + '"></span>'
      : I ? '<span class="cover drawn">' + I.cover(b.title) + '</span>'
      : '<span class="cover noimg"><span class="cv-title">' + esc(b.title || '교재') + '</span></span>';
    return '<button class="book" data-up="' + i + '">' + cover + '<span class="label">' + esc(b.title || '교재') + '</span>' +
      (b.desc ? '<span class="desc">' + esc(b.desc) + '</span>' : '') + '<span class="pages">' + tag + '</span></button>';
  }
  function rowHtml(b, tag) {
    var i = (D.books || []).indexOf(b);
    var th = b.cover ? '<img class="up-thumb" loading="lazy" src="' + esc(b.cover) + '" alt="">' : (I ? I.lecThumb(b.title) : '');
    return '<button class="book up-row" data-up="' + i + '">' + th + '<span class="up-rt"><span class="label">' + esc(b.title || '교재') + '</span>' +
      (b.desc ? '<span class="desc">' + esc(b.desc) + '</span>' : '') + '<span class="pages">' + tag + '</span></span></button>';
  }
  function head(key, id, title, desc) {
    return '<div class="up-top">' + (I ? I.ICON[key] : '') + '<div><h3 class="up-h disp" id="' + id + '">' + title + '</h3><p class="up-d">' + desc + '</p></div></div>';
  }
  /* 강의의 단원: 교재에 적힌 unit, 없으면 제목의 "4-1-2"나 "2단원"에서 읽는다. 알 수 없으면 기타(0) */
  var UNIT_NAMES = { 1: '큰 수', 2: '각도', 3: '곱셈과 나눗셈', 4: '평면도형의 이동', 5: '막대그래프', 6: '규칙 찾기' };
  var lecUnit = {};
  function unitOf(b) {
    if (b.unit) return Number(b.unit);
    var t = String(b.title || ''), m = /\d\s*-\s*\d\s*-\s*(\d+)/.exec(t) || /(\d+)\s*단원/.exec(t);
    return m ? Number(m[1]) : 0;
  }
  function lecHtml() {
    var list = booksOf(F.lec);
    var h = '<section class="up-sec" aria-labelledby="up-h-lec">' + head('lec', 'up-h-lec', '복습용 강의', '교재를 옆에 펴 놓고 영상으로 다시 봐요. 영상과 교재가 나란히 열립니다.');
    if (!list.length) return h + '<div class="up-empty">아직 올라온 복습 강의가 없습니다.</div></section>';
    /* 과정 이름은 대소문자·공백 차이를 무시하고 한 묶음으로 본다(처음 입력된 표기를 보여 준다). */
    var courses = [], names = {};
    function courseKey(b) { return String(b.course || '').replace(/\s+/g, ' ').trim().toLowerCase() || '기타'; }
    list.forEach(function (b) {
      var k = courseKey(b);
      if (!(k in names)) { names[k] = String(b.course || '').replace(/\s+/g, ' ').trim() || '기타'; courses.push(k); }
    });
    courses.forEach(function (k) {
      var mine = list.filter(function (b) { return courseKey(b) === k; });
      var units = [];
      mine.forEach(function (b) { var u = unitOf(b); if (units.indexOf(u) < 0) units.push(u); });
      units.sort(function (a, b) { return (a || 99) - (b || 99); });
      if (units.indexOf(lecUnit[k]) < 0) lecUnit[k] = units[0];
      h += '<div class="up-course">' + esc(names[k]) + '</div><div class="up-lecwrap"><div class="up-unav" role="group" aria-label="' + esc(names[k]) + ' 단원 선택">' + units.map(function (u) {
        var n = mine.filter(function (b) { return unitOf(b) === u; }).length;
        return '<button type="button" class="up-ubtn" data-lecunit="' + u + '" data-course="' + esc(k) + '" aria-pressed="' + (lecUnit[k] === u) + '"><b>' + (u ? u + '단원' : '기타') + '</b><small>' + esc((UNIT_NAMES[u] ? UNIT_NAMES[u] + ' · ' : '') + n + '강') + '</small></button>';
      }).join('') + '</div><div>' + units.map(function (u) {
        return '<div class="up-rows" data-lecpanel="' + u + '" data-course="' + esc(k) + '"' + (lecUnit[k] === u ? '' : ' hidden') + '>' + mine.filter(function (b) { return unitOf(b) === u; })
          .map(function (b) { return rowHtml(b, b.video ? '교재 + 복습영상' : (b.links && b.links.length ? '영상 링크' : '교재')); }).join('') + '</div>';
      }).join('') + '</div></div>';
    });
    return h + '</section>';
  }
  function bookHtml() {
    var list = booksOf(F.book);
    var h = '<section class="up-sec" aria-labelledby="up-h-book">' + head('book', 'up-h-book', '승급·편입 자료실', '책처럼 양쪽으로 넘겨 봐요. 화면과 인쇄물에 ' + esc(student()) + ' 님의 이름이 워터마크로 들어갑니다.');
    if (!list.length) return h + '<div class="up-empty">아직 올라온 교재가 없습니다.</div></section>';
    return h + '<div class="shelf">' + list.map(function (b) { return cardHtml(b, b.imgdir && b.pages ? b.pages + '쪽 · 책넘김' : '교재'); }).join('') + '</div></section>';
  }
  /* 문제은행 program: 큰 버튼 두 개. 테스트 문제은행은 '승급과정 문제은행' 권한, 4학년 은행은 '승급·편입 자료실' 권한 */
  function progButton(tag, attrs, cls, icon, title, desc) {
    return '<' + tag + ' class="up-pbtn ' + cls + '" ' + attrs + '><span class="up-pbtn-ic">' + (I ? I.icon(icon) : '') + '</span>' +
      '<span class="up-pbtn-t"><b>' + title + '</b><small>' + desc + '</small></span><span class="up-pbtn-go">열기 ›</span></' + tag + '>';
  }
  function programHtml(test, elem, level) {
    var h = '<section class="up-sec up-program' + (test ? ' up-bank' : '') + '" aria-labelledby="up-h-bank">' +
      head('bank', 'up-h-bank', '문제은행 program', '수업 시험지와 같은 유형을 연습하거나, 4학년 전체 유형에서 문제를 만들어요.') + '<div class="up-prog">';
    /* 2026-12-02: LEVEL UP 교재 문제마다 힌트·설명·한 문제 다 풀어보기(MISSION 과제 도움). 입장은 '승급 복습강의' 폴더 권한 */
    if (level) h += progButton('a', 'href="levelup/index.html" target="_blank" rel="noopener" data-e4 data-levelup', 't3', 'clipboard', 'LEVEL UP 학습 도우미', '교재 문제를 풀고 힌트·핵심 설명·한 문제 다 풀어보기로 복습해요. MISSION 과제 도움도 있어요.');
    if (test) h += progButton('a', 'href="testbank/index.html" target="_blank" rel="noopener" data-e4 data-testbank', 't1', 'pencil', '테스트 문제은행', '수업 시험지에서 시험지·유형을 골라 유사문제를 만들어요.');
    if (elem) h += progButton('a', 'href="elementary4/index.html" target="_blank" rel="noopener" data-e4', 't2', 'book', '4학년 유사문제 은행', '4-1·4-2 단원과 유형을 골라 심화 유사문제를 만들어요.');
    return h + '</div>' + (test ? dailyBox() : '') + '</section>';
  }
  /* 시험지 목록(보기·인쇄)은 길어서 접히는 상자 하나에 넣는다. 열림 상태는 기기에 기억 */
  function dailyBox() {
    var open = false;
    try { open = localStorage.getItem('gfield_upg_daily_open') === '1'; } catch (e) {}
    return '<details class="up-fold" id="up-daily"' + (open ? ' open' : '') + '><summary class="up-fold-sum">' +
      '<span class="up-fold-ic">' + (I ? I.icon('calendar') : '') + '</span><span class="up-fold-t"><b class="disp">일일테스트·단원테스트 복습</b></span><span class="up-fold-chev">' + (I ? I.icon('chevron') : '') + '</span></summary>' +
      '<div class="up-fold-body"><div class="up-bank-host"></div></div></details>';
  }
  /* 4-2 편입 모의고사 배너. 여는 권한은 「승급·편입 자료실」 승인이고, 승인이 없으면 누를 때 요청 안내를 보인다.
     그림: 1회부터 최종회까지 다섯 계단을 두 학생이 오른다(학생 모양은 hs-illust.js의 것) */
  function t42Art() {
    var ink = '#1b2340', kids = window.GFIELD_ILLUST && window.GFIELD_ILLUST.pair;
    var steps = ['1회', '2회', '3회', '4회', '최종'].map(function (label, i) {
      var x = 170 + i * 68, top = 132 - i * 20;
      return '<rect x="' + x + '" y="' + top + '" width="68" height="' + (160 - top) + '" rx="6" fill="' + (i === 4 ? '#ff9f7a' : '#fff') + '" stroke="' + ink + '" stroke-width="3"/>' +
        '<text x="' + (x + 34) + '" y="' + (top + 22) + '" font-size="17" text-anchor="middle" fill="' + ink + '">' + label + '</text>';
    }).join('');
    return '<svg viewBox="0 0 540 172" aria-hidden="true">' + steps +
      '<path d="M476 52V10" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/><path d="M478 12h48l-10 13 10 13h-48z" fill="#fff" stroke="' + ink + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<text x="497" y="31" font-size="16" text-anchor="middle" fill="' + ink + '">4-2</text>' +
      '<path d="M0 160c90-9 180-9 270 0s180 9 270 0v12H0z" fill="#7fc6a0" stroke="' + ink + '" stroke-width="3"/>' +
      (kids ? '<g transform="translate(62,85) scale(1.3)">' + kids('#7b55c7') + '</g>' : '') + '</svg>';
  }
  function t42Html(ok, only) {
    var tag = ok ? 'a' : 'button';
    return '<' + tag + (ok ? ' href="transfer-42/" target="_blank" rel="noopener" data-e4' : ' type="button"') + ' class="up-t42" data-transfer42>' +
      '<span class="up-t42-txt"><b class="disp">황소 4-2 편입 모의고사</b><small>' + (only ? only + '가 열렸어요 · 40문항 · 100점 만점' : '일품 선발 · 실력 이상 각 5회 · 40문항 · 100점 만점') + '</small>' +
      '<span class="up-t42-go">' + (ok ? (only ? only + ' 열기 →' : '모의고사 열기 →') : '승인이 필요합니다') + '</span></span><span class="up-t42-art">' + t42Art() + '</span></' + tag + '>' +
      (ok ? '' : '<p class="up-t42-say" role="status"></p>');
  }
  window.GFIELD_T42_BANNER = t42Html;   // 홈 화면에도 같은 배너를 둔다(home-hub.js)
  /* HS 어드바이저 배너. 편입 배너와 같은 모양이고, 여는 권한은 어드민의 'HS 어드바이저 승인'이다.
     그림: 칠판에 풀이가 한 단계씩 적히고 두 학생이 따라 본다 */
  function advArt() {
    var ink = '#1b2340', kids = window.GFIELD_ILLUST && window.GFIELD_ILLUST.pair;
    var rows = ['1', '2', '3'].map(function (n, i) {
      var y = 36 + i * 36, w = [170, 210, 140][i];
      return '<circle cx="216" cy="' + y + '" r="12" fill="#f6cf47"/><text x="216" y="' + (y + 6) + '" font-size="16" text-anchor="middle" fill="' + ink + '">' + n + '</text>' +
        '<path d="M240 ' + y + 'h' + w + '" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + ['34 12 52 12 60', '58 12 30 12 98', '44 12 84'][i] + '"/>';
    }).join('');
    return '<svg viewBox="0 0 540 172" aria-hidden="true">' +
      '<rect x="190" y="10" width="318" height="134" rx="12" fill="#2f6b55" stroke="' + ink + '" stroke-width="4"/>' + rows +
      '<path d="M428 104l10 10 20-24" fill="none" stroke="#ffb3a7" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M206 148h286" stroke="' + ink + '" stroke-width="7" stroke-linecap="round"/><path d="M448 144h22" stroke="#fff" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M0 160c90-9 180-9 270 0s180 9 270 0v12H0z" fill="#7fc6a0" stroke="' + ink + '" stroke-width="3"/>' +
      (kids ? '<g transform="translate(62,85) scale(1.3)">' + kids('#3f6fe0') + '</g>' : '') + '</svg>';
  }
  function advHtml(ok) {
    var tag = ok ? 'a' : 'button';
    return '<' + tag + (ok ? ' href="advisor/" target="_blank" rel="noopener"' : ' type="button"') + ' class="up-t42 up-adv" data-advisor>' +
      '<span class="up-t42-txt"><b class="disp">HS 어드바이저</b><small>단원별 문제를 선생님 판서로 한 단계씩 풀어요.</small>' +
      '<span class="up-t42-go">' + (ok ? '어드바이저 열기 →' : '승인이 필요합니다') + '</span></span><span class="up-t42-art">' + advArt() + '</span></' + tag + '>' +
      (ok ? '' : '<p class="up-t42-say" role="status"></p>');
  }
  function render() {
    if (!allowed()) {
      panel.innerHTML = '<div class="up-lock"><b>편입·승급과정 학생에게 열리는 공간입니다.</b><br>선생님이 열어 주시면 이곳에서 볼 수 있습니다.</div>';
      return;
    }
    var h = '<section class="up-hero">' + (I ? I.upgScene('남학생과 여학생이 복습 강의, 문제은행, 편입 자료실 계단을 차례로 올라가는 그림') : '') +
      '<div class="up-hero-c"><h2 class="disp">' + (student() ? esc(student()) + '의 ' : '') + '편입·승급과정</h2><p>강의로 복습하고, 시험지로 확인하고,<br>자료실 책으로 다져서 한 칸씩 올라가요.</p>' +
        '<a class="up-manual" href="manual-upg.html" target="_blank" rel="noopener">' + (I ? I.icon('clipboard') : '') + '사용법 보기</a></div></section>';
    h += t42Html(canFolder(F.book));
    h += advHtml(canAdvisor());
    if (canFolder(F.lec)) h += lecHtml();
    if (canFolder(F.bank) || canFolder(F.book) || canFolder(F.lec)) h += programHtml(canFolder(F.bank), canFolder(F.book), canFolder(F.lec));
    if (canFolder(F.book)) h += '<section class="up-sec" aria-labelledby="up-h-unit">' + head('book', 'up-h-unit', '단원평가 자료실', '시험을 누르고 문제를 고르면 힌트, 풀이 강의, 유사문제가 나와요.') + '<div class="up-unit-host"></div></section>';
    if (canFolder(F.book)) h += bookHtml();
    panel.innerHTML = h;
    var fold = panel.querySelector('#up-daily');
    if (fold) fold.addEventListener('toggle', function () { try { localStorage.setItem('gfield_upg_daily_open', fold.open ? '1' : '0'); } catch (e) {} });
    var unit = panel.querySelector('.up-unit-host');
    if (unit) {
      if (window.GFIELD_UNIT_TEST) window.GFIELD_UNIT_TEST.draw(unit);
      else unit.innerHTML = '<div class="up-empty">단원평가를 불러오지 못했습니다. 새로고침해 주세요.</div>';
    }
    var host = panel.querySelector('.up-bank-host');
    if (host) {
      if (window.GFIELD_UPGRADE_BANK) window.GFIELD_UPGRADE_BANK.draw(host);
      else host.innerHTML = '<div class="up-empty">문제은행을 불러오지 못했습니다. 새로고침해 주세요.</div>';
    }
  }
  panel.addEventListener('click', function (e) {
    var lu = e.target.closest && e.target.closest('[data-lecunit]');
    if (lu) {
      var course = lu.getAttribute('data-course'), u = Number(lu.getAttribute('data-lecunit'));
      lecUnit[course] = u;
      panel.querySelectorAll('[data-lecunit]').forEach(function (b) { if (b.getAttribute('data-course') === course) b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-lecunit')) === u)); });
      panel.querySelectorAll('[data-lecpanel]').forEach(function (p) { if (p.getAttribute('data-course') === course) p.hidden = Number(p.getAttribute('data-lecpanel')) !== u; });
      return;
    }
    var locked = e.target.closest && e.target.closest('button.up-t42');
    if (locked) { locked.nextElementSibling.textContent = '독쌤에게 요청하세요'; if (typeof toast === 'function') toast('독쌤에게 요청하세요'); return; }
    var e4 = e.target.closest && e.target.closest('[data-e4]');
    if (e4) {   // 새 탭의 입장 확인용 표시(같은 학생·12시간)
      try { sessionStorage.setItem('gfield_elem4_handoff', JSON.stringify({ student: student(), issuedAt: Date.now() })); } catch (err) {}
      return;
    }
    var el = e.target.closest && e.target.closest('[data-up]');
    if (!el || !panel.contains(el)) return;
    var b = (D.books || [])[Number(el.getAttribute('data-up'))];
    if (!b) return;
    if (b.folder === F.book && b.imgdir && b.pages) openFlip(b);
    else if (typeof openBook === 'function') openBook(b);
  });

  /* ---------- 양면 책넘김 뷰어 ---------- */
  var fb = document.createElement('div');
  fb.className = 'ufb'; fb.setAttribute('role', 'dialog'); fb.setAttribute('aria-modal', 'true'); fb.setAttribute('aria-labelledby', 'ufb-t');
  fb.innerHTML = '<div class="ufb-bar"><span class="ufb-t" id="ufb-t"></span><span class="ufb-pg" aria-live="polite"></span>' +
    '<span class="ufb-prints"><button type="button" class="ufb-b" data-act="print">' + (I ? I.LINE.print : '') + '<span>인쇄</span></button>' +
    '<button type="button" class="ufb-b" data-act="printkey" hidden>' + (I ? I.LINE.print : '') + '답안 인쇄</button><button type="button" class="ufb-b" data-act="printsol" hidden>' + (I ? I.LINE.print : '') + '풀이 인쇄</button></span>' +
    '<button type="button" class="ufb-b" data-act="close" aria-label="닫기">✕</button></div>' +
    '<div class="ufb-stage"><div class="ufb-book"></div></div>' +
    '<div class="ufb-nav"><button type="button" class="ufb-b" data-act="prev" aria-label="이전 쪽">‹ 이전</button>' +
    '<input type="range" class="ufb-range" min="0" value="0" aria-label="쪽 이동"><button type="button" class="ufb-b" data-act="next" aria-label="다음 쪽">다음 ›</button></div>';
  document.body.appendChild(fb);
  fb.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  fb.addEventListener('dragstart', function (e) { e.preventDefault(); });
  var stage = fb.querySelector('.ufb-stage'), bookEl = fb.querySelector('.ufb-book'), range = fb.querySelector('.ufb-range');
  var cur = { b: null, idx: 0, busy: false, spread: true, lastFocus: null, ar: 0.707 };
  /* 화면 안에 쪽 전체가 들어가도록 높이를 정한다(넓이와 높이 중 작은 쪽 기준) */
  function size() {
    var cs = getComputedStyle(stage), w = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight),
      h = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    var across = cur.spread ? 2 : 1;
    bookEl.style.height = Math.max(120, Math.floor(Math.min(h, w / (across * cur.ar)))) + 'px';
    bookEl.style.setProperty('--ufb-ar', String(cur.ar));
  }

  function src(n) { return 'materials/' + cur.b.imgdir + '/' + String(n).padStart(3, '0') + '.jpg'; }
  function wm() { var t = esc(student() + ' · 지필드 영재교육'); return '<div class="ufb-wm"><span>' + t + '</span><span>' + t + '</span><span>' + t + '</span></div>'; }
  function pageHtml(n, cls) {
    if (!n) return '<div class="ufb-p blank ' + cls + '"></div>';
    return '<div class="ufb-p ' + cls + '"><img src="' + src(n) + '" alt="' + n + '쪽" draggable="false">' + wm() + '</div>';
  }
  /* 펼침면: 1쪽은 오른쪽 혼자(표지), 그다음은 2-3, 4-5 … 좁은 화면은 한 쪽씩 */
  function views() {
    var n = cur.b.pages, out = [];
    if (!cur.spread) { for (var i = 1; i <= n; i++) out.push([i]); return out; }
    out.push([0, 1]);
    for (var p = 2; p <= n; p += 2) out.push([p, p + 1 <= n ? p + 1 : 0]);
    return out;
  }
  function draw() {
    var v = views()[cur.idx];
    bookEl.classList.toggle('spread', cur.spread);
    size();
    bookEl.innerHTML = cur.spread ? pageHtml(v[0], 'l') + pageHtml(v[1], 'r') : pageHtml(v[0], 'one');
    var shown = v.filter(Boolean);
    fb.querySelector('.ufb-pg').textContent = shown.join('–') + ' / ' + cur.b.pages + '쪽';
    range.max = String(views().length - 1); range.value = String(cur.idx);
    fb.querySelector('[data-act="prev"]').disabled = cur.idx <= 0;
    fb.querySelector('[data-act="next"]').disabled = cur.idx >= views().length - 1;
    var nx = views()[cur.idx + 1] || [];
    nx.forEach(function (p) { if (p) { var im = new Image(); im.src = src(p); } });
  }
  function reduced() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function go(step) {
    var list = views(), to = cur.idx + step;
    if (cur.busy || to < 0 || to >= list.length) return;
    if (!cur.spread || reduced()) { cur.idx = to; draw(); return; }
    var from = list[cur.idx], next = list[to];
    var pages = bookEl.querySelectorAll(':scope > .ufb-p'), half = pages[0].getBoundingClientRect().width;
    var leaf = document.createElement('div');
    leaf.className = 'ufb-leaf';
    leaf.style.width = half + 'px';
    if (step > 0) {
      leaf.style.left = half + 'px'; leaf.style.transformOrigin = 'left center';
      leaf.innerHTML = pageHtml(from[1], 'r front') + pageHtml(next[0], 'l back');
      pages[1].outerHTML = pageHtml(next[1], 'r');
    } else {
      leaf.style.left = '0px'; leaf.style.transformOrigin = 'right center';
      leaf.innerHTML = pageHtml(from[0], 'l front') + pageHtml(next[1], 'r back');
      pages[0].outerHTML = pageHtml(next[0], 'l');
    }
    bookEl.appendChild(leaf);
    cur.busy = true;
    void leaf.offsetWidth;
    leaf.style.transform = 'rotateY(' + (step > 0 ? -180 : 180) + 'deg)';
    var done = false;
    function end() { if (done) return; done = true; cur.idx = to; cur.busy = false; draw(); }
    leaf.addEventListener('transitionend', end);
    setTimeout(end, 900);
  }
  function fit() {
    var page = cur.b && cur.spread != null ? ((views()[cur.idx] || []).filter(Boolean)[0] || 1) : 1;   // 같은 쪽을 계속 보이게
    cur.spread = stage.clientWidth >= 760 && stage.clientWidth > stage.clientHeight * cur.ar * 1.3;
    if (!cur.b) return;
    var t = views().findIndex(function (v) { return v.indexOf(page) >= 0; });
    cur.idx = t < 0 ? 0 : t;
    draw();
  }
  function openFlip(b) {
    if (!student()) { if (typeof toast === 'function') toast('로그인이 필요합니다'); return; }
    cur.b = b; cur.idx = 0; cur.busy = false; cur.lastFocus = document.activeElement; cur.overflow = document.body.style.overflow;
    fb.querySelector('.ufb-t').textContent = b.title || '교재';
    /* 답안·풀이 쪽이 있는 시험지(단원평가)만 「답안 인쇄」「풀이 인쇄」를 보인다 */
    var keys = !!(b.key || b.sol);
    fb.classList.toggle('has-keys', keys);
    fb.querySelector('[data-act="print"] span').textContent = keys ? '시험지 인쇄' : '인쇄';
    fb.querySelector('[data-act="printkey"]').hidden = !b.key;
    fb.querySelector('[data-act="printsol"]').hidden = !b.sol;
    fb.classList.add('open');
    document.body.style.overflow = 'hidden';
    var probe = new Image();
    probe.onload = function () { if (probe.naturalWidth && probe.naturalHeight && cur.b) { cur.ar = probe.naturalWidth / probe.naturalHeight; fit(); } };
    probe.src = src(1);
    cur.spread = null; fit();
    fb.querySelector('[data-act="close"]').focus();
  }
  window.GFIELD_FLIP = openFlip;   // 단원평가 시험지도 같은 창(이름 워터마크)으로 연다
  function closeFlip() {
    fb.classList.remove('open'); bookEl.innerHTML = ''; cur.b = null;
    document.body.style.overflow = cur.overflow || '';
    if (cur.lastFocus && cur.lastFocus.focus) cur.lastFocus.focus();
  }
  fb.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-act]');
    if (!t) return;
    var a = t.getAttribute('data-act');
    if (a === 'close') closeFlip();
    else if (a === 'prev') go(-1);
    else if (a === 'next') go(1);
    else if (a === 'print' && cur.b && typeof printMaterial === 'function') printMaterial(cur.b.imgdir, cur.b.pages, cur.b.title || '교재', cur.b.copyrightMissingPages || []);
    else if ((a === 'printkey' || a === 'printsol') && cur.b && typeof printMaterial === 'function') {
      var extra = a === 'printkey' ? cur.b.key : cur.b.sol;
      if (extra) printMaterial(extra.dir, extra.pages, (cur.b.title || '교재') + (a === 'printkey' ? ' 답안' : ' 풀이'), []);
    }
  });
  range.addEventListener('input', function () { if (!cur.busy) { cur.idx = Number(range.value); draw(); } });
  document.addEventListener('keydown', function (e) {
    if (!fb.classList.contains('open')) return;
    if (e.key === 'Escape') { e.stopImmediatePropagation(); closeFlip(); }   // 아래에 열린 단원평가 창까지 닫히지 않게
    else if (e.key === 'ArrowRight' && e.target !== range) go(1);
    else if (e.key === 'ArrowLeft' && e.target !== range) go(-1);
    else if (e.key === 'Tab') {   // 대화상자 안에서만 초점 이동
      var f = Array.prototype.filter.call(fb.querySelectorAll('button,input'), function (x) { return !x.disabled && !x.hidden; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  }, true);
  var sx = null;
  stage.addEventListener('pointerdown', function (e) { sx = e.clientX; });
  stage.addEventListener('pointerup', function (e) {
    if (sx == null) return;
    var dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    else {   // 짧게 누르면 누른 쪽으로 넘긴다
      var r = stage.getBoundingClientRect();
      go(e.clientX > r.left + r.width / 2 ? 1 : -1);
    }
  });
  window.addEventListener('resize', function () { if (fb.classList.contains('open')) fit(); });
  window.GFIELD_UPGRADE_FLIP = { open: openFlip, close: closeFlip };

  /* ---------- 자료실: 세 폴더는 빼고 안내만 ---------- */
  if (typeof renderArchive === 'function') {
    var origArchive = renderArchive;
    renderArchive = function () {
      var r = origArchive.apply(this, arguments);
      var wrap = document.getElementById('archive-list');
      if (!wrap || demo()) return r;
      var removed = false;
      Array.prototype.slice.call(wrap.querySelectorAll('.shelf-sec')).forEach(function (sec) {
        var head = sec.querySelector('.shelf-h');
        var txt = head ? head.textContent : '';
        if (FOLDERS.some(function (f) { return txt.indexOf(f) >= 0; })) { sec.parentNode.removeChild(sec); removed = true; }
      });
      if (removed || allowed()) {
        var box = document.createElement('div');
        box.className = 'shelf-sec';
        box.innerHTML = '<div class="shelf-h disp">' + (I ? '<span style="display:inline-flex;width:20px;height:20px">' + I.LINE.stairs + '</span>' : '') + '편입·승급과정</div><div class="up-empty" style="border:2px solid #1b2340;background:#ece3fb;color:#1b2340">' +
          '복습용 강의 · 문제은행 program · 승급·편입 자료실은 <b>로드맵 → 편입·승급과정</b> 탭에 모여 있습니다. ' +
          '<button type="button" class="ub-btn" data-go-upg style="margin-top:8px">편입·승급과정으로 가기</button></div>';
        wrap.insertBefore(box, wrap.firstChild);
        box.querySelector('[data-go-upg]').addEventListener('click', function () { if (typeof nav === 'function') nav('roadmap'); select(true); });
        var empty = wrap.querySelector(':scope > .empty-note');
        if (empty) empty.parentNode.removeChild(empty);
      }
      return r;
    };
  }

  /* ---------- 탭 표시: 승급과정 학생에게만, 온라인 학생도 로드맵 메뉴가 보이게 ---------- */
  function refreshTab() {
    var ok = allowed();
    btn.style.display = ok ? '' : 'none';
    if (ok) document.querySelectorAll('.nav-btn').forEach(function (b) { if (b.dataset.v === 'roadmap') b.style.display = ''; });
    if (!ok && !panel.classList.contains('hidden')) { select(false); var nov = document.getElementById('rm-tab-nov'); if (nov) nov.click(); }
  }
  if (typeof applyMemberTabs === 'function') {
    var origTabs = applyMemberTabs;
    applyMemberTabs = function () { var r = origTabs.apply(this, arguments); refreshTab(); return r; };
  }
  function febMember() {
    var R = window.GFIELD_ROADMAP_FEB, cfg = D.febRoadmap || {};
    var m = Array.isArray(cfg.members) ? cfg.members : (R && R.meta && R.meta.members) || [];
    return !!(R && R.meta && R.meta.status === 'published' && m.indexOf(student()) >= 0);
  }
  var opened = false;
  if (typeof nav === 'function') {
    var origNav = nav;
    nav = function (v) {
      var r = origNav.apply(this, arguments);
      if (v === 'roadmap') {
        refreshTab();
        if (!opened && allowed() && !febMember()) { opened = true; select(true); }
        else if (!panel.classList.contains('hidden')) render();
      }
      return r;
    };
  }
  refreshTab();
})();
