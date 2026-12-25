/* 단원평가 자료실: unit-test/data.js의 시험 목록을 그리고, 문제를 누르면 같은 화면에서 강의를 튼다.
   강의가 끝나거나 「유사문제」를 누르면 같은 창에서 유사문제를 푼다(기록은 창이 열려 있는 동안만).
   자리와 열람 권한은 upgrade-course.js가 정한다(「승급·편입 자료실」 폴더 권한). */
(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function icon(n) { var I = window.GFIELD_ILLUST; return I && I.icon ? I.icon(n) : ''; }
  function tests() { return (Array.isArray(window.UPG_UNIT_TESTS) ? window.UPG_UNIT_TESTS : []).filter(Boolean); }

  /* 영상 주소: 유튜브면 영상 번호, mp4면 그대로. 그 밖은 '준비 중' */
  function source(video) {
    var v = String(video || '').trim(), y = /^https?:\/\/(?:www\.|m\.)?(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/.exec(v);
    if (y) return { yt: y[1] };
    if (/\.mp4(?:[?#].*)?$/i.test(v) && !/^(?!https?:)[a-z][\w+.-]*:/i.test(v)) return { mp4: v };
    return null;
  }
  function safeLink(u) { u = String(u || '').trim(); return /^(?!https?:)[a-z][\w+.-]*:/i.test(u) ? '' : u; }
  function name(item, i) { return (item.no || i + 1) + '번'; }

  function simSrc(q) { return safeLink(q && q.sim); }

  /* sim.js는 유사문제를 처음 열 때만 불러온다. 실패하면 다음에 다시 시도한다. */
  var loads = {};
  function loadSim(src) {
    if (!loads[src]) loads[src] = new Promise(function (ok, no) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = ok;
      s.onerror = function () { s.remove(); delete loads[src]; no(); };
      document.head.appendChild(s);
    });
    return loads[src];
  }

  /* 문제 그림용 css를 유사문제 화면(.ut-scope) 안에만 걸리게 선택자 앞에 붙인다 */
  function splitSelectors(s) {
    var out = [], depth = 0, quote = '', from = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (c === '\\') { i++; continue; }
      if (quote) { if (c === quote) quote = ''; continue; }
      if (c === '"' || c === "'") quote = c;
      else if (c === '(' || c === '[') depth++;
      else if (c === ')' || c === ']') depth--;
      else if (c === ',' && !depth) { out.push(s.slice(from, i)); from = i + 1; }
    }
    out.push(s.slice(from));
    return out;
  }
  function scopeRules(rules) {
    return Array.prototype.map.call(rules, function (r) {
      if (r.selectorText) {
        var sel = splitSelectors(r.selectorText).map(function (x) {
          x = x.trim();
          return /^(:root|html|body)(?![\w-])/.test(x) ? x.replace(/^(?:(?::root|html|body)(?![\w-])\s*)+/, '.ut-scope ') : '.ut-scope ' + x;
        }).join(',');
        return sel + '{' + r.style.cssText + '}';
      }
      var text = r.cssText;
      if (r.cssRules && !/^@(-\w+-)?keyframes/.test(text)) return text.slice(0, text.indexOf('{') + 1) + scopeRules(r.cssRules) + '}';
      return /^@(-\w+-)?(keyframes|font-face)/.test(text) ? text : '';
    }).join('\n');
  }
  var styled = {};
  function addSimCss(id, css) {
    if (styled[id] === css || !css) return;
    var s = document.createElement('style');
    s.media = 'not all';                 // 읽는 동안에는 화면에 걸리지 않게
    s.textContent = css;
    document.head.appendChild(s);
    var out = scopeRules(s.sheet.cssRules);
    s.textContent = out;
    s.media = 'all';
    s.setAttribute('data-ut-sim', id);
    styled[id] = css;
  }

  /* 답 비교: 쉼표·띄어쓰기를 빼고, 만·억·조 표기는 수로 바꿔 견준다 */
  function small(s) {
    var m = /^(?:(\d*)(천))?(?:(\d*)(백))?(?:(\d*)(십))?(\d*)$/.exec(s), n = BigInt(m[7] || 0);
    [[1, 1000], [3, 100], [5, 10]].forEach(function (u) { if (m[u[0] + 1]) n += BigInt(m[u[0]] || 1) * BigInt(u[1]); });
    return n;
  }
  function number(s) {
    var P = '((?:\\d*천)?(?:\\d*백)?(?:\\d*십)?\\d*)';
    var m = new RegExp('^(?:' + P + '조)?(?:' + P + '억)?(?:' + P + '만)?' + P + '$').exec(s);
    if (!s || !m || typeof BigInt !== 'function') return null;
    return String((m[1] ? small(m[1]) * BigInt('1000000000000') : BigInt(0)) + (m[2] ? small(m[2]) * BigInt(100000000) : BigInt(0)) +
      (m[3] ? small(m[3]) * BigInt(10000) : BigInt(0)) + small(m[4]));
  }
  function plain(s) { return String(s == null ? '' : s).replace(/[,\s]/g, ''); }
  function sameNum(typed, field) {
    function norm(x) {
      x = plain(x);
      var pre = plain(field.pre), post = plain(field.post);
      if (pre && x.indexOf(pre) === 0 && x.length > pre.length) x = x.slice(pre.length);
      if (post && x.slice(-post.length) === post && x.length > post.length) x = x.slice(0, -post.length);
      var n = number(x);
      return n === null ? x : n;
    }
    return norm(typed) === norm(field.v);
  }

  var style = document.createElement('style');
  style.textContent =
    '.ut-list{display:grid;gap:10px;}body .ut-list .up-fold-sum{padding-left:8px;padding-right:8px;}' +
    '.ut-tools{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin:0 0 4px;}' +
    '.ut-paper{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid var(--line2,#8d99b8);border-radius:10px;background:#fff;color:#141b5d;font-size:14px;font-weight:700;text-decoration:none;}' +
    '.ut-mode{display:inline-flex;padding:3px;border-radius:12px;background:#e8ecf4;}' +
    '.ut-mode button{min-height:44px;padding:0 18px;border:0;border-radius:9px;background:none;color:#4e5878;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;}' +
    '.ut-mode button[aria-pressed="true"]{background:#141b5d;color:#fff;}' +
    '.ut-unit{display:flex;align-items:baseline;gap:8px;margin:20px 0 8px;font-size:16px;font-weight:700;color:#1b2340;}.ut-unit small{font-size:13px;font-weight:400;color:#5f6a86;}' +
    '.ut-items{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(196px,1fr));gap:8px;}.ut-items li{display:flex;}' +
    '.ut-q{display:grid;grid-template-columns:34px minmax(0,1fr);align-items:center;gap:8px;width:100%;min-height:64px;padding:8px 12px;border:1px solid var(--line,#d6e2f5);border-radius:10px;background:#fff;color:#1b2340;font-family:inherit;text-align:left;cursor:pointer;}' +
    '.ut-q b{font-size:22px;font-weight:700;font-variant-numeric:tabular-nums;color:#141b5d;}.ut-q span{font-size:13px;line-height:1.4;word-break:keep-all;overflow-wrap:anywhere;}' +
    '@media (hover:hover){.ut-q:not(:disabled):hover{border-color:#141b5d;background:var(--raise,#f3f7ff);}}' +
    '.ut-q:disabled{cursor:default;background:#f4f5f8;}.ut-q:disabled b,.ut-q:disabled span{color:#5f6a86;}.ut-q em{display:none;font-style:normal;}.ut-q:disabled em{display:block;}' +
    '@media (max-width:560px){.ut-items{grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;}.ut-q{display:flex;justify-content:center;min-height:52px;padding:0;}.ut-q b{font-size:19px;}.ut-q span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;}.ut-items li{position:relative;}.ut-mode{width:100%;}.ut-mode button{flex:1;padding:0 6px;}.ut-paper{width:100%;justify-content:center;}}' +
    '.ut-mode button:focus-visible,.ut-q:focus-visible,.ut-paper:focus-visible,.utp button:focus-visible{outline:3px solid #2456c4;outline-offset:2px;}' +
    '.utp{position:fixed;inset:0;z-index:2100;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(10,14,36,.82);}' +
    '.utp[hidden]{display:none;}' +
    '.utp-box{display:flex;flex-direction:column;width:min(960px,100%);max-height:100%;border-radius:16px;background:#fff;color:#1b2340;overflow:hidden;}' +
    '.utp-bar{display:flex;align-items:center;gap:10px;padding:8px 8px 8px 16px;}' +
    '.utp-t{flex:1;min-width:0;margin:0;font-size:15px;font-weight:700;line-height:1.4;overflow-wrap:anywhere;}' +
    '.utp button{min-height:44px;min-width:44px;padding:0 16px;border:1px solid #8d99b8;border-radius:10px;background:#fff;color:#141b5d;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;}' +
    '.utp button:disabled{opacity:.4;cursor:default;}' +
    '.utp-stage{flex:1;min-height:0;background:#000;display:flex;justify-content:center;}' +
    '.utp-stage video,.utp-stage iframe{display:block;width:100%;aspect-ratio:16/9;max-height:calc(100vh - 160px);max-height:calc(100dvh - 160px);border:0;}' +
    '.utp-msg{margin:0;padding:8px 16px 0;font-size:13.5px;color:#a3261b;}.utp-msg:empty{display:none;}' +
    '.utp-nav{display:flex;justify-content:space-between;gap:10px;padding:10px 12px;}.utp-nav button{flex:1;max-width:220px;padding:0 6px;}' +
    '.utp [hidden]{display:none!important;}' +
    '.utp button.utp-main{background:#141b5d;border-color:#141b5d;color:#fff;}' +
    '.utp-box{position:relative;}.utp-view{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;}' +
    '.utp-end{position:absolute;inset:0;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:10px;padding:12px;background:rgba(10,14,36,.84);}' +
    '.utp .utp-end button.utp-main{flex:0 0 min(320px,100%);min-height:52px;font-size:16px;background:#fff;border-color:#fff;color:#141b5d;}' +
    '.utp-end button:not(.utp-main){flex:0 1 155px;}' +
    '.utp-box.sim{height:100%;width:min(720px,100%);}.utp-box.sim .utp-view{display:none;}' +
    '.utp-sim{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 16px 24px;border-top:1px solid #d6e2f5;font-size:16px;line-height:1.65;}' +
    '.ut-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin:8px 0;}' +
    '.ut-head h5{margin:0;font-size:18px;font-weight:700;}.ut-head h5:focus{outline:none;}' +
    '.ut-scope{max-width:100%;overflow-x:auto;font-size:16px;}.ut-scope svg,.ut-scope img{max-width:100%;height:auto;}.ut-scope .ad-layer{display:none;}' +
    '.ut-ans{display:grid;gap:10px;margin:14px 0 0;}' +
    '.ut-f{display:flex;align-items:center;gap:8px;font-weight:700;}' +
    '.ut-f input{flex:1;min-width:0;max-width:280px;min-height:48px;padding:0 12px;border:2px solid #8d99b8;border-radius:10px;background:#fff;color:#1b2340;font-family:inherit;font-size:18px;scroll-margin:80px 0;}' +
    '.ut-f input:focus{outline:3px solid #2456c4;outline-offset:1px;}.ut-f input[readonly]{background:#eef1f7;}' +
    '.ut-opts{display:flex;flex-wrap:wrap;gap:8px;}' +
    '.utp .ut-opts button{min-width:56px;min-height:48px;font-size:16px;}' +
    '.utp .ut-opts button[aria-pressed="true"]{background:#141b5d;border-color:#141b5d;color:#fff;}' +
    '.ut-opts i{display:inline-block;min-width:22px;margin-right:6px;border-radius:999px;background:#fff;color:#141b5d;font-style:normal;text-align:center;}' +
    '.ut-hint{margin:0;font-size:16px;color:#4e5878;}' +
    '.ut-say{min-height:27px;margin:10px 0 6px;font-weight:700;}.ut-say.good{color:#17663a;}.ut-say.again{color:#a3261b;}' +
    '.ut-acts{display:flex;flex-wrap:wrap;gap:8px;}.utp .ut-acts button{flex:1 1 140px;min-height:48px;font-size:16px;}' +
    '.ut-sol{margin-top:16px;border-top:1px solid #d6e2f5;padding-top:12px;}' +
    '.utp .ut-pic{display:block;width:100%;height:auto;padding:0;overflow:hidden;cursor:zoom-in;}.ut-pic img{display:block;width:100%;height:auto;}' +
    '.ut-sol ol{margin:12px 0 0;padding-left:22px;}.ut-sol li{margin:0 0 8px;}' +
    '.utp .utp-sim button{font-size:16px;}' +
    '.ut-result{font-size:20px;font-weight:700;margin:24px 0 4px;}' +
    '.ut-zoom{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;background:#fff;}' +
    '.ut-zoom-bar{display:flex;justify-content:flex-end;padding:8px;}' +
    '.ut-zoom-pan{flex:1;min-height:0;overflow:auto;}.ut-zoom-pan:focus-visible{outline:3px solid #2456c4;outline-offset:-3px;}' +
    '.ut-zoom-pan img{display:block;width:max(100%,900px);max-width:none;height:auto;}';
  document.head.appendChild(style);

  /* ---------- 목록 ---------- */
  function draw(host) {
    var list = tests();
    if (!list.length) { host.innerHTML = '<div class="up-empty">단원평가를 준비하고 있습니다.</div>'; return; }
    host.innerHTML = '<div class="ut-list">' + list.map(function (t, ti) {
      var items = (t.items || []).filter(Boolean), paper = safeLink(t.paper);
      var sub = [t.unit, t.date, items.length ? items.length + '문제' : ''].filter(Boolean).join(' · ');
      return '<details class="up-fold"><summary class="up-fold-sum"><span class="up-fold-ic">' + icon('clipboard') + '</span>' +
        '<span class="up-fold-t"><b class="disp">' + esc(t.title || '단원평가') + '</b><small>' + esc(sub) + '</small></span>' +
        '<span class="up-fold-chev">' + icon('chevron') + '</span></summary><div class="up-fold-body">' +
        '<div class="ut-tools">' + (items.some(simSrc) ? '<div class="ut-mode" role="group" aria-label="번호를 누르면 열릴 것">' +
          '<button type="button" data-mode="q" aria-pressed="true">풀이 강의</button><button type="button" data-mode="s" aria-pressed="false">유사문제</button></div>' : '') +
        (paper ? '<a class="ut-paper" href="' + esc(paper) + '" target="_blank" rel="noopener">시험지 보기</a>' : '') + '</div>' +
        (items.length ? units(items).map(function (u) {
          var a = items[u.from], z = items[u.to];
          return (u.name ? '<h4 class="ut-unit">' + esc(u.name) + '<small>' + esc((a.no || u.from + 1) + '~' + (z.no || u.to + 1) + '번') + '</small></h4>' : '') +
            '<ol class="ut-items">' + items.slice(u.from, u.to + 1).map(function (q, n) {
              var qi = u.from + n;
              return '<li><button type="button" class="ut-q" data-ut="' + ti + '" data-q="' + qi + '"' + (source(q.video) ? '' : ' disabled') + '><b>' + esc(String(q.no || qi + 1)) + '</b><span>' + esc(q.title || '') + '<em>준비 중</em></span></button></li>';
            }).join('') + '</ol>';
        }).join('') : '<div class="up-empty">문제를 준비하고 있습니다.</div>') +
        '</div></details>';
    }).join('') + '</div>';
    host.onclick = function (e) {
      var m = e.target.closest && e.target.closest('[data-mode]'), b = e.target.closest && e.target.closest('.ut-q');
      if (m) {
        var fold = m.closest('details'), sim = m.getAttribute('data-mode') === 's';
        Array.prototype.forEach.call(fold.querySelectorAll('[data-mode]'), function (x) { x.setAttribute('aria-pressed', String(x === m)); });
        Array.prototype.forEach.call(fold.querySelectorAll('.ut-q'), function (x) {
          var q = list[Number(x.getAttribute('data-ut'))].items.filter(Boolean)[Number(x.getAttribute('data-q'))];
          x.disabled = !(sim ? simSrc(q) : source(q.video));
        });
        return;
      }
      if (!b || b.disabled) return;
      var on = b.closest('details').querySelector('[data-mode="s"]');
      open(list[Number(b.getAttribute('data-ut'))], Number(b.getAttribute('data-q')), b, !!on && on.getAttribute('aria-pressed') === 'true');
    };
  }
  /* 이어진 문항을 단원끼리 묶는다 */
  function units(items) {
    var out = [];
    items.forEach(function (q, i) {
      var n = q.unit || '', last = out[out.length - 1];
      if (last && last.name === n) last.to = i; else out.push({ name: n, from: i, to: i });
    });
    return out;
  }

  /* ---------- 강의·유사문제 창 ---------- */
  var box, cur = null;
  function $(s) { return box.querySelector(s); }
  function build() {
    box = document.createElement('div');
    box.className = 'utp'; box.hidden = true;
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'utp-t');
    box.innerHTML = '<div class="utp-box"><div class="utp-bar"><h4 class="utp-t" id="utp-t" aria-live="polite"></h4><button type="button" data-act="close">닫기</button></div>' +
      '<div class="utp-view"><div class="utp-stage"></div>' +
      '<div class="utp-end" hidden><button type="button" class="utp-main" data-act="sim">유사문제 3문제 풀기</button><button type="button" data-act="again">다시 보기</button><button type="button" data-act="next">다음 문제</button></div></div>' +
      '<div class="utp-sim" hidden></div><p class="utp-msg" role="alert"></p>' +
      '<div class="utp-nav"><button type="button" data-act="prev">‹ 이전 문제</button><button type="button" class="utp-main" data-act="sim">유사문제 풀기</button><button type="button" data-act="next">다음 문제 ›</button></div></div>';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-act]');
      if (e.target === box) { close(); return; }
      if (!t || t.disabled || !cur) return;
      var a = t.getAttribute('data-act');
      if (a === 'close') close();
      else if (a === 'prev') move(-1);
      else if (a === 'next') move(1);
      else if (a === 'sim') openSim();
      else if (a === 'again') replay();
      else if (a === 'lecture') show(cur.i);
      else if (a === 'retry') openSim();
      else if (a === 'pick') pick(Number(t.getAttribute('data-o')));
      else if (a === 'solve') solution();
      else if (a === 'more') { cur.run.at++; drawSim(); }
      else if (a === 'zoom') zoom();
      else if (a === 'unzoom') unzoom();
    });
    box.addEventListener('submit', function (e) { e.preventDefault(); check(); });
    box.addEventListener('input', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-f');
      if (k != null && cur && cur.run) cur.run.st[cur.run.at].typed[Number(k)] = e.target.value;
    });
    box.addEventListener('focusin', function (e) {   // 휴대폰 자판이 올라온 뒤 답 칸을 가운데로
      var el = e.target;
      if (el.tagName === 'INPUT') setTimeout(function () { if (document.activeElement === el) el.scrollIntoView({ block: 'center' }); }, 350);
    });
    document.addEventListener('keydown', function (e) {
      if (!cur || e.isComposing) return;
      var z = $('.ut-zoom');
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (z) unzoom(); else close(); return; }
      if (e.key !== 'Tab') return;   // 대화상자 안에서만 초점 이동
      var f = Array.prototype.filter.call((z || box).querySelectorAll('button,video,iframe,input,[tabindex="0"]'), function (x) { return !x.disabled && x.getClientRects().length; });
      var first = f[0], last = f[f.length - 1], a = document.activeElement;
      if (!(z || box).contains(a)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
    }, true);
    if (window.visualViewport) {   // 자판이 화면을 덮으면 창을 보이는 높이에 맞춘다
      var fit = function () {
        var v = window.visualViewport, up = cur && v.scale <= 1.01 && window.innerHeight - v.height > 120;
        box.style.top = up ? v.offsetTop + 'px' : ''; box.style.bottom = up ? 'auto' : ''; box.style.height = up ? v.height + 'px' : '';
      };
      window.visualViewport.addEventListener('resize', fit);
      window.visualViewport.addEventListener('scroll', fit);
    }
  }
  /* 강의는 영상이 있는 문제만 앞뒤로 오간다 */
  function neighbor(step) {
    var items = cur.items;
    for (var i = cur.i + step; i >= 0 && i < items.length; i += step) if (source(items[i].video)) return i;
    return -1;
  }
  function move(step) { var i = neighbor(step); if (i >= 0) show(i); }
  function stop() {
    var stage = $('.utp-stage'), v = stage.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    stage.innerHTML = '';
    $('.utp-end').hidden = true;
  }
  function label(i) { var q = cur.items[i]; return name(q, i) + (q.title ? ' ' + q.title : ''); }
  function replay() {
    var v = $('.utp-stage video');
    if (!v) return;
    $('.utp-end').hidden = true; v.currentTime = 0;
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    v.focus();
  }
  function ended(v) {
    if (!cur || !simSrc(cur.items[cur.i])) return;
    if (document.fullscreenElement === v && document.exitFullscreen) document.exitFullscreen();
    else if (v.webkitDisplayingFullscreen && v.webkitExitFullscreen) v.webkitExitFullscreen();
    $('.utp-end').hidden = false;
    $('.utp-end [data-act="next"]').disabled = neighbor(1) < 0;
    $('.utp-end .utp-main').focus();
  }
  /* 강의 화면 */
  function show(i) {
    cur.i = i; cur.mode = 'video'; cur.token++;
    var q = cur.items[i], s = source(q.video);
    var stage = $('.utp-stage'), msg = $('.utp-msg');
    stop(); msg.textContent = '';
    $('.utp-box').classList.remove('sim'); $('.utp-sim').hidden = true; $('.utp-sim').innerHTML = ''; $('.utp-nav').hidden = false;
    $('.utp-t').textContent = cur.title + ' · ' + label(i);
    if (s.yt) {
      stage.innerHTML = '<iframe src="https://www.youtube.com/embed/' + s.yt + '?autoplay=1&rel=0&playsinline=1" title="' + esc(label(i)) + ' 강의" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    } else {
      var v = document.createElement('video');
      v.controls = true; v.autoplay = true; v.preload = 'metadata'; v.setAttribute('playsinline', ''); v.setAttribute('controlsList', 'nodownload');
      v.setAttribute('aria-label', label(i) + ' 강의');
      v.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      v.addEventListener('error', function () { if (v.getAttribute('src')) msg.textContent = '영상을 불러오지 못했습니다. 선생님께 알려 주세요.'; });
      v.addEventListener('ended', function () { ended(v); });
      v.addEventListener('play', function () { $('.utp-end').hidden = true; });
      v.addEventListener('seeking', function () { if (!v.ended) $('.utp-end').hidden = true; });
      v.src = s.mp4;
      stage.appendChild(v);
    }
    var prev = $('.utp-nav [data-act="prev"]'), next = $('.utp-nav [data-act="next"]');
    prev.disabled = neighbor(-1) < 0; next.disabled = neighbor(1) < 0;
    $('.utp-nav [data-act="sim"]').hidden = !simSrc(q);
    var a = document.activeElement;
    if (!box.contains(a) || a.disabled || !a.getClientRects().length) $('[data-act="close"]').focus();
  }

  /* ---------- 유사문제 ---------- */
  function openSim() {
    var i = cur.i, q = cur.items[i], host = $('.utp-sim'), token = ++cur.token;
    stop(); cur.mode = 'sim'; $('.utp-msg').textContent = '';
    $('.utp-box').classList.add('sim'); $('.utp-nav').hidden = true; host.hidden = false;
    $('.utp-t').textContent = cur.title + ' · ' + label(i);
    host.innerHTML = '<p class="ut-hint" role="status">유사문제를 불러오고 있습니다.</p>';
    $('[data-act="close"]').focus();
    loadSim(simSrc(q)).then(function () {
      if (!cur || cur.token !== token) return;
      var set = window.UPG_SIM && window.UPG_SIM[cur.id];
      var list = set && set.q && set.q[String(q.no || i + 1)];
      if (!list || !list.length) { fail('유사문제를 준비하고 있습니다.'); return; }
      addSimCss(cur.id, set.css);
      var run = cur.runs[i];
      if (!run || run.at >= run.list.length) {
        run = cur.runs[i] = { at: 0, list: list.slice(0, 3) };
        run.st = run.list.map(function () { return { typed: [], picks: [], tries: 0, first: false, done: false, open: false, say: '' }; });
      }
      cur.run = run; drawSim();
    }).catch(function () { if (cur && cur.token === token) fail('유사문제를 불러오지 못했습니다.', true); });
    function fail(text, retry) {
      host.innerHTML = '<p class="ut-result">' + text + '</p><div class="ut-acts">' +
        (retry ? '<button type="button" class="utp-main" data-act="retry">다시 불러오기</button>' : '') +
        (source(q.video) ? '<button type="button" data-act="lecture">강의 보기</button>' : '') + '</div>';
    }
  }
  function prob() { return cur.run.list[cur.run.at]; }
  function state() { return cur.run.st[cur.run.at]; }
  function drawSim() {
    var host = $('.utp-sim'), run = cur.run, q = cur.items[cur.i], no = name(q, cur.i), lecture = !!source(q.video);
    host.scrollTop = 0;
    if (run.at >= run.list.length) {
      var hit = run.st.filter(function (x) { return x.first; }).length;
      host.innerHTML = '<div class="ut-head"><h5 tabindex="-1">' + esc(no) + ' 유사문제를 마쳤어요</h5></div>' +
        '<p class="ut-result">' + run.list.length + '문제 중 ' + hit + '문제를 맞혔어요</p><p class="ut-hint">처음 「정답 확인」에서 맞힌 문제를 셌어요.</p>' +
        '<div class="ut-acts">' + (lecture ? '<button type="button" data-act="lecture">강의 다시 보기</button>' : '') +
        (neighbor(1) >= 0 ? '<button type="button" class="utp-main" data-act="next">다음 문제 강의</button>' : '') + '</div>';
      host.querySelector('h5').focus();
      return;
    }
    var p = prob(), s = state(), k = p['in'] || { t: 'num', f: [{ v: p.answer }] }, ans = '';
    if (k.t === 'num') {
      ans = k.f.map(function (f, n) {
        return '<label class="ut-f">' + (f.pre ? '<span>' + esc(f.pre) + '</span>' : '') +
          '<input type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" data-f="' + n + '" value="' + esc(s.typed[n] || '') + '"' +
          (f.pre || f.post ? '' : ' aria-label="답' + (k.f.length > 1 ? ' ' + (n + 1) : '') + '"') + (s.done ? ' readonly' : '') + '>' +
          (f.post ? '<span>' + esc(f.post) + '</span>' : '') + '</label>';
      }).join('');
    } else {
      ans = '<p class="ut-hint">' + (k.t === 'order' ? '순서대로 눌러 주세요. 다시 누르면 빠집니다.' : '답을 모두 골라 주세요.') + '</p><div class="ut-opts" role="group" aria-label="답 고르기">' +
        k.o.map(function (o, n) { return '<button type="button" data-act="pick" data-o="' + n + '">' + esc(o) + '</button>'; }).join('') + '</div>';
    }
    host.innerHTML = '<div class="ut-head"><h5 tabindex="-1">' + esc(no) + ' 유사문제 ' + (run.at + 1) + ' / ' + run.list.length + '</h5>' +
      (lecture ? '<button type="button" data-act="lecture">강의 보기</button>' : '') + '</div>' +
      '<div class="ut-scope"><div class="question-prompt">' + p.html + '</div></div>' +
      '<form novalidate><div class="ut-ans">' + ans + '</div><p class="ut-say" role="status"></p>' +
      '<div class="ut-acts"><button type="submit" class="utp-main" data-check>정답 확인</button><button type="button" data-act="solve">풀이 보기</button>' +
      '<button type="button" data-act="more">' + (run.at + 1 < run.list.length ? '다음 유사문제' : '결과 보기') + '</button></div></form><div class="ut-sol" hidden></div>';
    marks(); status();
    if (s.open) solution(true);
    host.querySelector('h5').focus();
  }
  function marks() {
    var k = prob()['in'], s = state();
    Array.prototype.forEach.call(box.querySelectorAll('.ut-opts button'), function (b) {
      var o = k.o[Number(b.getAttribute('data-o'))], at = s.picks.indexOf(o);
      b.setAttribute('aria-pressed', String(at >= 0));
      if (k.t === 'order') {
        b.innerHTML = (at >= 0 ? '<i>' + (at + 1) + '</i>' : '') + esc(o);
        b.setAttribute('aria-label', o + (at >= 0 ? ', ' + (at + 1) + '번째' : ''));
      }
    });
  }
  function pick(n) {
    var k = prob()['in'], s = state(), o = k.o[n], at = s.picks.indexOf(o);
    if (s.done) return;
    if (at >= 0) s.picks.splice(at, 1); else s.picks.push(o);
    marks();
  }
  function status() {
    var s = state(), say = $('.ut-say');
    say.textContent = s.say; say.className = 'ut-say' + (s.done ? ' good' : s.tries ? ' again' : '');
    $('[data-check]').hidden = s.done;
    $('[data-act="solve"]').hidden = !s.tries || s.open;
    $('[data-act="more"]').hidden = !s.tries;
    $('[data-act="more"]').classList.toggle('utp-main', s.done);
  }
  function check() {
    if (!cur || cur.mode !== 'sim' || !cur.run || state().done) return;
    var p = prob(), s = state(), k = p['in'] || { t: 'num', f: [{ v: p.answer }] }, right, need = '';
    if (k.t === 'num') {
      if (k.f.some(function (f, n) { return !plain(s.typed[n]); })) need = '답을 모두 써 주세요';
      right = k.f.every(function (f, n) { return sameNum(s.typed[n], f); });
    } else if (k.t === 'order') {
      if (s.picks.length < k.v.length) need = '순서대로 모두 눌러 주세요';
      right = s.picks.join('\u0001') === k.v.join('\u0001');
    } else {
      if (!s.picks.length) need = '답을 골라 주세요';
      right = s.picks.length === k.v.length && k.v.every(function (x) { return s.picks.indexOf(x) >= 0; });
    }
    if (need) { $('.ut-say').textContent = need; $('.ut-say').className = 'ut-say'; return; }
    s.tries++;
    if (s.tries === 1) s.first = right;
    s.done = right;
    s.say = right ? '맞았어요' : '다시 생각해 볼까요?';
    if (right) Array.prototype.forEach.call(box.querySelectorAll('.ut-ans input'), function (x) { x.readOnly = true; });
    status();
    if (right) $('[data-act="more"]').focus();
  }
  function solution(again) {
    var p = prob(), s = state(), host = $('.ut-sol');
    if (!s.tries) return;
    s.open = true;
    host.innerHTML = (p.img ? '<button type="button" class="ut-pic" data-act="zoom" aria-label="풀이 그림 크게 보기"><img src="' + esc(safeLink(p.img)) + '" alt="손글씨 풀이"></button>' : '') +
      '<ol>' + (p.steps || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>';
    var img = host.querySelector('img');
    if (img) img.onerror = function () { img.parentNode.outerHTML = '<p class="ut-hint">풀이 그림을 불러오지 못했습니다.</p>'; };
    host.hidden = false;
    $('[data-act="solve"]').hidden = true;
    if (again !== true) { var h = $('.utp-sim'); h.scrollTop += host.getBoundingClientRect().top - h.getBoundingClientRect().top; (host.querySelector('button') || $('[data-act="more"]')).focus({ preventScroll: true }); }
  }
  function zoom() {
    var img = $('.ut-pic img'), z = document.createElement('div');
    if (!img) return;
    z.className = 'ut-zoom';
    z.innerHTML = '<div class="ut-zoom-bar"><button type="button" data-act="unzoom">작게 보기</button></div><div class="ut-zoom-pan" tabindex="0" aria-label="크게 본 풀이 그림. 밀어서 볼 수 있습니다."><img src="' + esc(img.getAttribute('src')) + '" alt="손글씨 풀이 크게 보기"></div>';
    $('.utp-box').appendChild(z);
    z.querySelector('button').focus();
  }
  function unzoom() {
    var z = $('.ut-zoom');
    if (!z) return;
    z.remove();
    var b = $('.ut-pic'); if (b) b.focus({ preventScroll: true });
  }

  function open(test, i, from, sim) {
    if (!box) build();
    cur = { id: test.id, title: test.title || '단원평가', items: (test.items || []).filter(Boolean), i: i, from: from, overflow: document.body.style.overflow, runs: {}, run: null, token: 0, mode: '' };
    box.hidden = false; document.body.style.overflow = 'hidden';
    $('[data-act="close"]').focus();
    if (sim) openSim(); else show(i);
  }
  function close() {
    if (!cur) return;
    var from = cur.from;
    unzoom(); stop(); $('.utp-sim').innerHTML = ''; box.style.top = box.style.bottom = box.style.height = '';
    box.hidden = true; document.body.style.overflow = cur.overflow; cur = null;
    if (from && document.contains(from)) from.focus();
  }
  window.GFIELD_UNIT_TEST = { draw: draw, close: close };
})();
