/* 단원평가 자료실: HS 어드바이저와 같은 틀. 시험을 누르면 화면 전체가 열리고
   왼쪽에서 문제를 고르면 오른쪽에 문제와 힌트 · 풀이 강의 · 유사문제가 나온다(기록은 창이 열려 있는 동안만).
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
    ".ut-list{display:grid;gap:10px;}" +
    ".ut-card{display:flex;align-items:center;gap:10px;}" +
    ".ut-open{display:flex;align-items:center;gap:14px;flex:1;min-width:0;min-height:72px;padding:12px 18px;border:1px solid var(--line,#d6e2f5);border-radius:16px;background:#fff;color:#1b2340;font-family:inherit;text-align:left;cursor:pointer;}" +
    ".ut-open span{flex:1;min-width:0;}.ut-open b{display:block;font-size:16px;line-height:1.4;word-break:keep-all;}.ut-open small{display:block;margin-top:2px;font-size:13px;color:#5f6a86;}" +
    ".ut-open em{flex:none;font-style:normal;font-size:14px;font-weight:700;color:var(--link,#2456c4);}.ut-open:disabled{cursor:default;background:#f4f5f8;}.ut-open:disabled em{color:#5f6a86;}" +
    "@media (hover:hover){.ut-open:not(:disabled):hover{border-color:#141b5d;background:var(--raise,#f3f7ff);}}" +
    ".ut-paper{flex:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border:1px solid var(--line2,#8d99b8);border-radius:10px;background:#fff;color:#141b5d;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;}" +
    "@media (max-width:560px){.ut-card{flex-direction:column;align-items:stretch;}}" +
    ".ut-open:focus-visible,.ut-paper:focus-visible,.utp button:focus-visible,.utp a:focus-visible{outline:3px solid #2456c4;outline-offset:2px;}" +
    ".utp{position:fixed;inset:0;z-index:2100;background:#f3f3f4;color:#1a1a1a;}.utp[hidden],.utp [hidden]{display:none!important;}" +
    ".utp h4,.utp h5,.utp p{margin:0;}.utp button{font-family:inherit;color:inherit;cursor:pointer;}" +
    ".utp-box{position:relative;display:grid;grid-template-columns:330px minmax(0,1fr);gap:12px;height:100%;padding:12px;box-sizing:border-box;}" +
    ".utp-lib,.utp-les{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;border-radius:24px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.05);}" +
    ".utp-eye{font-size:13px;font-weight:700;color:#b8430f;line-height:1.4;}" +
    ".utp-lh{display:flex;align-items:flex-start;gap:10px;padding:18px 18px 10px;}.utp-lh div{flex:1;min-width:0;}.utp-lh h4{font-size:18px;font-weight:800;line-height:1.4;word-break:keep-all;}" +
    ".utp .utp-pill,.utp a.utp-pill{flex:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;padding:0 16px;border:0;border-radius:999px;background:#f1f1f1;color:#1a1a1a;font-size:14px;font-weight:700;text-decoration:none;}" +
    ".utp .utp-pill:disabled{opacity:.4;cursor:default;}" +
    ".utp-lp{padding:0 18px 12px;}.utp-lp .utp-pill{width:100%;box-sizing:border-box;}" +
    ".utp-list{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 14px 16px;display:grid;align-content:start;grid-auto-rows:max-content;gap:10px;}" +
    ".utp-unit{border-radius:20px;background:#f7f7f7;overflow:hidden;}" +
    ".utp-unit>button{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:0 16px;border:0;background:none;text-align:left;}" +
    ".utp-unit>button span{font-size:12px;font-weight:700;color:#b8430f;}.utp-unit>button b{flex:1;font-size:16px;font-weight:800;}.utp-unit>button small{font-size:13px;color:#6b6b6b;}" +
    ".utp-unit>button i{width:8px;height:8px;border:solid #8a8a8a;border-width:0 2px 2px 0;transform:rotate(-45deg);transition:transform .15s;}.utp-unit>button[aria-expanded=\"true\"] i{transform:rotate(45deg);}" +
    ".utp-unit ol{list-style:none;margin:0;padding:0 8px 8px;display:grid;gap:6px;}" +
    ".utp-row{display:grid;grid-template-columns:42px minmax(0,1fr);gap:6px;align-items:baseline;width:100%;min-height:48px;padding:12px;border:0;border-radius:14px;background:#fff;text-align:left;}" +
    ".utp-row b{font-size:14px;font-weight:700;color:#b8430f;white-space:nowrap;}.utp-row span{font-size:14px;font-weight:600;line-height:1.45;word-break:keep-all;overflow-wrap:anywhere;}" +
    ".utp-row small{grid-column:2;font-size:12px;color:#6b6b6b;}" +
    "@media (hover:hover){.utp-row:not(:disabled):hover{box-shadow:0 0 0 1.5px #d0d0d0;}}" +
    ".utp-row[aria-current=\"true\"]{box-shadow:0 0 0 2px #111;}.utp-row:disabled{background:none;cursor:default;}.utp-row:disabled b,.utp-row:disabled span{color:#6b6b6b;}" +
    ".utp-bar{display:flex;align-items:center;gap:8px;padding:12px 14px 10px;}.utp-tt{flex:1;min-width:0;}" +
    ".utp-t{font-size:18px;font-weight:800;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.utp-t:focus{outline:none;}" +
    ".utp-back{display:none!important;}" +
    ".utp-cols{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:10px;padding:0 12px 12px;}" +
    ".utp-q,.utp-b{display:flex;flex-direction:column;min-width:0;min-height:0;border-radius:22px;padding:12px 16px;box-sizing:border-box;}" +
    ".utp-q{background:#f7f7f7;}.utp-b{background:#fff;box-shadow:inset 0 0 0 1.5px #e6e6e6;}" +
    ".utp-cl{padding-bottom:10px;border-bottom:1px solid #e3e3e3;}.utp-badge{display:inline-block;padding:5px 12px;border-radius:999px;background:#fff;font-size:13px;font-weight:700;}" +
    ".utp[data-mode=\"sim\"] .utp-badge{background:#b8430f;color:#fff;}" +
    ".utp-qs{flex:1;min-height:0;overflow:auto;padding:12px 0 4px;}" +
    ".utp[data-mode=\"video\"] .utp-q,.utp[data-mode=\"done\"] .utp-q{display:none;}.utp[data-mode=\"video\"] .utp-cols,.utp[data-mode=\"done\"] .utp-cols{grid-template-columns:minmax(0,1fr);}" +
    ".utp-tabs{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;padding:4px;border-radius:999px;background:#f1f1f1;}" +
    ".utp-tabs button{min-height:44px;padding:0 4px;border:0;border-radius:999px;background:none;color:#5c5c5c;font-size:15px;font-weight:800;white-space:nowrap;}" +
    ".utp-tabs button[aria-pressed=\"true\"]{background:#fff;color:#111;box-shadow:0 1px 3px rgba(0,0,0,.14);}" +
    ".utp-hint{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px;padding-top:12px;}" +
    ".utp-hs{flex:1;min-height:0;overflow-y:auto;}.utp-wait{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;height:100%;min-height:150px;text-align:center;}" +
    ".utp-wait b{font-size:17px;}.utp-wait span{font-size:15px;color:#5c5c5c;}" +
    ".utp-hs ol{list-style:none;margin:0;padding:0;display:grid;gap:8px;}.utp-hs li{display:grid;grid-template-columns:28px minmax(0,1fr);gap:10px;padding:14px;border-radius:16px;background:#f7f7f7;}" +
    ".utp-hs i{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#111;color:#fff;font-style:normal;font-size:13px;font-weight:700;}" +
    ".utp-hs strong{display:block;font-size:13.5px;color:#b8430f;}.utp-hs li p{margin-top:2px;font-size:16.5px;line-height:1.6;white-space:pre-line;word-break:keep-all;}" +
    ".utp-ha{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:14px;color:#5c5c5c;}" +
    ".utp button.utp-main{min-height:48px;padding:0 22px;border:0;border-radius:999px;background:#16161c;color:#fff;font-size:16px;font-weight:800;}" +
    ".utp-view{position:relative;flex:1;min-height:0;margin-top:12px;border-radius:16px;overflow:hidden;background:#f3f6f6;}" +
    ".utp-stage{height:100%;display:flex;align-items:center;justify-content:center;}.utp-stage video,.utp-stage iframe{display:block;width:100%;height:100%;border:0;object-fit:contain;}" +
    ".utp-end{position:absolute;inset:0;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:10px;padding:12px;background:rgba(16,16,20,.86);}" +
    ".utp .utp-end button{min-height:48px;padding:0 20px;border:1px solid #fff;border-radius:999px;background:none;color:#fff;font-size:15px;font-weight:700;}" +
    ".utp .utp-end button.utp-main{flex:0 0 min(320px,100%);background:#fff;color:#111;}.utp .utp-end button:disabled{opacity:.4;}" +
    ".utp-msg{padding-top:8px;font-size:14px;color:#a3261b;}.utp-msg:empty{display:none;}" +
    ".utp-sim{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:14px 2px 6px;font-size:16px;line-height:1.65;}" +
    ".utp-sim h5{font-size:17px;font-weight:800;}.utp-sim h5:focus{outline:none;}" +
    ".ut-scope{max-width:100%;font-size:17px;line-height:1.7;}.ut-scope svg,.ut-scope img{max-width:100%;height:auto;}.ut-scope .ad-layer{display:none;}" +
    ".ut-ans{display:grid;gap:10px;margin:14px 0 0;}.ut-f{display:flex;align-items:center;gap:8px;font-weight:700;}" +
    ".ut-f input{flex:1;min-width:0;max-width:280px;min-height:48px;padding:0 14px;box-sizing:border-box;border:2px solid #8a8a8a;border-radius:14px;background:#fff;color:#1a1a1a;font-family:inherit;font-size:18px;scroll-margin:80px 0;}" +
    ".ut-f input:focus{outline:3px solid #2456c4;outline-offset:1px;}.ut-f input[readonly]{background:#f1f1f1;}" +
    ".ut-opts{display:flex;flex-wrap:wrap;gap:8px;}.utp .ut-opts button{min-width:52px;min-height:48px;padding:0 14px;border:1px solid #8a8a8a;border-radius:14px;background:#fff;font-size:16px;font-weight:700;}" +
    ".utp .ut-opts button[aria-pressed=\"true\"]{background:#16161c;border-color:#16161c;color:#fff;}.ut-opts i{display:inline-block;min-width:22px;margin-right:6px;border-radius:999px;background:#fff;color:#111;font-style:normal;text-align:center;}" +
    ".ut-hint{font-size:16px;color:#5c5c5c;}" +
    ".utp .ut-say{min-height:27px;margin:10px 0 6px;font-weight:700;}.ut-say.good{color:#17663a;}.ut-say.again{color:#a3261b;}" +
    ".ut-acts{display:flex;flex-wrap:wrap;gap:8px;}.utp .ut-acts button{flex:1 1 130px;min-height:48px;padding:0 14px;border-radius:999px;font-size:16px;font-weight:800;}" +
    ".utp .ut-acts button:not(.utp-main){border:0;background:#f1f1f1;}" +
    ".ut-sol{margin-top:16px;border-top:1px solid #e3e3e3;padding-top:12px;}" +
    ".utp .ut-pic{display:block;width:100%;padding:0;border:1px solid #e3e3e3;border-radius:14px;background:#fff;overflow:hidden;cursor:zoom-in;}.ut-pic img{display:block;width:100%;height:auto;}" +
    ".ut-sol ol{margin:12px 0 0;padding-left:22px;}.ut-sol li{margin:0 0 8px;white-space:pre-line;}" +
    ".utp .ut-result{font-size:20px;font-weight:800;margin:20px 0 4px;}.ut-hint+.ut-acts,.ut-result+.ut-acts{margin-top:16px;}" +
    ".ut-zoom{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;background:#fff;}.ut-zoom-bar{display:flex;justify-content:flex-end;padding:8px;}" +
    ".ut-zoom-pan{flex:1;min-height:0;overflow:auto;}.ut-zoom-pan:focus-visible{outline:3px solid #2456c4;outline-offset:-3px;}.ut-zoom-pan img{display:block;width:max(100%,900px);max-width:none;height:auto;}" +
    "@media (min-width:1101px){.ut-scope{font-size:19px;}}@media (max-width:1100px){.utp-box{grid-template-columns:270px minmax(0,1fr);}}" +
    "@media (max-width:860px){" +
    ".utp-box{display:block;padding:0;}.utp-lib,.utp-les{height:100%;border-radius:0;box-shadow:none;}" +
    ".utp[data-pane=\"list\"] .utp-les,.utp[data-pane=\"lesson\"] .utp-lib{display:none;}" +
    ".utp-back{display:inline-flex!important;}.utp-bar{padding:8px 10px;}.utp-t{font-size:16px;}.utp .utp-pill{padding:0 12px;}.utp-step span{display:none;}" +
    ".utp-cols,.utp[data-mode] .utp-cols{display:block;overflow-y:auto;padding:0 10px 16px;overscroll-behavior:contain;}" +
    ".utp-q{margin-bottom:10px;border-radius:18px;padding:10px 12px;}.utp-b{border-radius:18px;padding:10px 12px;}.utp-qs,.utp-sim,.utp-hs{overflow:visible;}.utp-qs{overflow-x:auto;}" +
    ".utp-view{aspect-ratio:16/9;}}" +
    "@media (max-width:860px) and (orientation:landscape) and (max-height:480px){.utp-view{aspect-ratio:auto;height:calc(100dvh - 130px);}}" +
    "@media (prefers-reduced-motion:reduce){.utp-unit>button i{transition:none;}}";
  style.textContent += '#ut-print{display:none}' +
    '@media print{html.ut-printing,html.ut-printing body{height:auto!important;overflow:visible!important;background:#fff!important}' +
    'html.ut-printing body>*:not(#ut-print){display:none!important}' +
    'html.ut-printing #ut-print{display:block;color:#000;font-size:15px;line-height:1.7}' +
    '#ut-print header{display:flex;justify-content:space-between;gap:12px;padding-bottom:6px;margin-bottom:10px;border-bottom:2px solid #000}' +
    '#ut-print .utpr-q{break-inside:avoid;margin:0 0 14px}#ut-print h6{margin:0 0 4px;font-size:16px}#ut-print .ut-scope{font-size:15px}' +
    '#ut-print .utpr-a{margin:34px 0 0;padding-top:4px;border-top:1px solid #999;width:45%;margin-left:auto}' +
    '#ut-print footer{margin-top:8px;font-size:11px;text-align:center}' +
    '#ut-print .utpr-wm{position:fixed;inset:0;display:grid;grid-template-columns:repeat(3,1fr);align-content:space-around;justify-items:center;pointer-events:none;overflow:hidden}' +
    '#ut-print .utpr-wm span{transform:rotate(-30deg);white-space:nowrap;font-size:17px;font-weight:700;color:#000;opacity:.08}}';
  document.head.appendChild(style);

  /* ---------- 자료실에 보이는 시험 ---------- */
  function ready(q, t) { return !!(source(q.video) || simSrc(q) || (t && safeLink(t.page))); }
  /* 시험지는 학생 이름 워터마크가 들어가는 자료실 책넘김 창으로만 연다(보기·인쇄 모두). 파일을 바로 여는 링크는 두지 않는다 */
  function hasPaper(t) { return !!(t.paper && t.paper.dir && t.paper.pages); }
  function openPaper(t) { if (window.GFIELD_FLIP) window.GFIELD_FLIP({ title: t.title, imgdir: t.paper.dir, pages: t.paper.pages, key: t.paper.key, sol: t.paper.sol }); }
  function draw(host) {
    var list = tests();
    if (!list.length) { host.innerHTML = '<div class="up-empty">단원평가를 준비하고 있습니다.</div>'; return; }
    host.innerHTML = '<div class="ut-list">' + list.map(function (t, ti) {
      var items = (t.items || []).filter(Boolean), paper = hasPaper(t), ok = items.some(function (q) { return ready(q, t); });
      var sub = [t.unit, t.date, items.length ? items.length + '문제' : ''].filter(Boolean).join(' · ');
      return '<div class="ut-card"><button type="button" class="ut-open" data-ut="' + ti + '"' + (ok ? '' : ' disabled') + '><span><b>' + esc(t.title || '단원평가') + '</b><small>' + esc(sub) + '</small></span><em>' + (ok ? '문제 고르기 ›' : '준비 중') + '</em></button>' +
        (paper ? '<button type="button" class="ut-paper" data-paper="' + ti + '">시험지 보기</button>' : '') + '</div>';
    }).join('') + '</div>';
    host.onclick = function (e) {
      var b = e.target.closest && e.target.closest('.ut-open'), s = e.target.closest && e.target.closest('[data-paper]');
      if (s) openPaper(list[Number(s.getAttribute('data-paper'))]);
      if (b && !b.disabled) open(list[Number(b.getAttribute('data-ut'))], b);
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

  /* ---------- 어드바이저 창 ---------- */
  var box, cur = null;
  function $(s) { return box.querySelector(s); }
  function narrow() { return window.matchMedia('(max-width:860px)').matches; }
  function build() {
    box = document.createElement('div');
    box.className = 'utp'; box.hidden = true;
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'utp-lt');
    box.innerHTML = '<div class="utp-box"><aside class="utp-lib"><div class="utp-lh"><div><p class="utp-eye">단원평가</p><h4 id="utp-lt"></h4></div><button type="button" class="utp-pill" data-act="close">닫기</button></div>' +
      '<div class="utp-lp"><button type="button" class="utp-pill" data-act="paper">시험지 보기</button></div><div class="utp-list" role="group" aria-label="문제 고르기"></div></aside>' +
      '<section class="utp-les" aria-labelledby="utp-t"><header class="utp-bar"><button type="button" class="utp-pill utp-back" data-act="list" aria-label="문제 목록으로">←</button><div class="utp-tt"><p class="utp-eye"></p><h4 class="utp-t" id="utp-t" tabindex="-1"></h4></div>' +
      '<button type="button" class="utp-pill utp-step" data-act="prev" aria-label="이전 문제">‹<span>&nbsp;이전</span></button><button type="button" class="utp-pill utp-step" data-act="next" aria-label="다음 문제"><span>다음&nbsp;</span>›</button></header>' +
      '<div class="utp-cols"><article class="utp-q" aria-label="문제"><div class="utp-cl"><span class="utp-badge"></span></div><div class="utp-qs"></div></article>' +
      '<article class="utp-b" aria-label="풀이"><div class="utp-tabs"><button type="button" data-act="hint">힌트</button><button type="button" data-act="lecture">풀이 강의</button><button type="button" data-act="sim">유사문제</button></div>' +
      '<div class="utp-hint"><div class="utp-hs" aria-live="polite"></div><div class="utp-ha"><span></span><button type="button" class="utp-main" data-act="morehint"></button></div></div>' +
      '<div class="utp-view"><div class="utp-stage"></div><div class="utp-end" hidden><button type="button" class="utp-main" data-act="sim">유사문제 3문제 풀기</button><button type="button" data-act="again">다시 보기</button><button type="button" data-act="next">다음 문제</button></div></div>' +
      '<div class="utp-sim"></div><p class="utp-msg" role="alert"></p></article></div></section></div>';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-act]');
      if (!t || t.disabled || !cur) return;
      var a = t.getAttribute('data-act');
      if (a === 'close') close();
      else if (a === 'paper') { var v = $('video'); if (v) v.pause(); openPaper(cur.test); }
      else if (a === 'list') toList();
      else if (a === 'fold') fold(Number(t.getAttribute('data-u')), t.getAttribute('aria-expanded') !== 'true');
      else if (a === 'go') go(Number(t.getAttribute('data-q')));
      else if (a === 'prev') move(-1);
      else if (a === 'next') move(1);
      else if (a === 'printsim') printSim();
      else if (a === 'hint') showHint();
      else if (a === 'morehint') moreHint();
      else if (a === 'lecture') show(true);
      else if (a === 'sim' || a === 'retry') openSim();
      else if (a === 'repage') showHint();
      else if (a === 'again') replay();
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
      if (!cur || e.isComposing || document.querySelector('.ufb.open')) return;   // 시험지 창이 위에 떠 있으면 그 창이 받는다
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
  function item() { return cur.items[cur.i]; }
  function label(i) { var q = cur.items[i]; return name(q, i) + (q.title ? ' ' + q.title : ''); }
  function neighbor(step) {
    for (var i = cur.i + step; i >= 0 && i < cur.items.length; i += step) if (ready(cur.items[i], cur)) return i;
    return -1;
  }
  function move(step) { var i = neighbor(step); if (i >= 0) go(i); }
  function mode(m) {
    cur.mode = m; box.setAttribute('data-mode', m);
    $('.utp-hint').hidden = m !== 'hint'; $('.utp-view').hidden = m !== 'video'; $('.utp-sim').hidden = m !== 'sim' && m !== 'done';
    [['hint', m === 'hint'], ['lecture', m === 'video'], ['sim', m === 'sim' || m === 'done']].forEach(function (x) { $('.utp-tabs [data-act="' + x[0] + '"]').setAttribute('aria-pressed', String(x[1])); });
    $('.utp-msg').textContent = '';
    $('.utp-cols').scrollTop = 0; $('.utp-qs').scrollTop = 0;
  }

  /* 왼쪽: 단원별 문제 목록. 단원은 하나씩 펼친다 */
  function drawList() {
    var us = units(cur.items);
    $('.utp-list').innerHTML = us.map(function (u, n) {
      return '<section class="utp-unit">' + (u.name ? '<button type="button" data-act="fold" data-u="' + n + '" aria-expanded="false"><span>단원 ' + (n + 1) + '</span><b>' + esc(u.name) + '</b><small>' + (u.to - u.from + 1) + '문제</small><i aria-hidden="true"></i></button>' : '') +
        '<ol' + (u.name ? ' hidden' : ' style="padding-top:8px"') + '>' + cur.items.slice(u.from, u.to + 1).map(function (q, k) {
          var i = u.from + k, ok = ready(q, cur);
          return '<li><button type="button" class="utp-row" data-act="go" data-q="' + i + '"' + (ok ? '' : ' disabled') + '><b>' + esc(name(q, i)) + '</b><span>' + esc(q.title || '') + '</span>' + (ok ? '' : '<small>준비 중</small>') + '</button></li>';
        }).join('') + '</ol></section>';
    }).join('');
  }
  function fold(n, on) {
    Array.prototype.forEach.call(box.querySelectorAll('.utp-unit'), function (s, k) {
      var b = s.querySelector('[data-act="fold"]'); if (!b) return;
      var yes = on && k === n; b.setAttribute('aria-expanded', String(yes)); s.querySelector('ol').hidden = !yes;
    });
  }
  function toList() {
    stop(); box.setAttribute('data-pane', 'list');
    var r = $('.utp-row[aria-current="true"]'); if (r) { r.focus({ preventScroll: true }); r.scrollIntoView({ block: 'center' }); }
  }
  /* 문제 하나 열기: 먼저 스스로 풀도록 문제와 힌트부터 보인다 */
  function go(i, quiet) {
    cur.i = i; cur.token++; stop();
    var q = item(), n = units(cur.items).findIndex(function (u) { return i >= u.from && i <= u.to; });
    fold(n, true);
    Array.prototype.forEach.call(box.querySelectorAll('.utp-row'), function (r) {
      var on = Number(r.getAttribute('data-q')) === i;
      if (on) { r.setAttribute('aria-current', 'true'); var L = $('.utp-list'), a = r.getBoundingClientRect(), b = L.getBoundingClientRect(); if (a.height && (a.top < b.top || a.bottom > b.bottom)) L.scrollTop += a.top - b.top - b.height / 2; }
      else r.removeAttribute('aria-current');
    });
    if (!quiet) box.setAttribute('data-pane', 'lesson');
    $('.utp-bar .utp-eye').textContent = [q.unit, name(q, i)].filter(Boolean).join(' · ');
    $('.utp-t').textContent = q.title || name(q, i);
    $('.utp-bar [data-act="prev"]').disabled = neighbor(-1) < 0; $('.utp-bar [data-act="next"]').disabled = neighbor(1) < 0;
    $('.utp-tabs [data-act="hint"]').hidden = !cur.page; $('.utp-tabs [data-act="lecture"]').hidden = !source(q.video); $('.utp-tabs [data-act="sim"]').hidden = !simSrc(q);
    if (cur.page) showHint(); else if (source(q.video)) show(!quiet); else openSim();
    if (!quiet) $('.utp-t').focus({ preventScroll: true });
  }

  /* ---------- 문제와 힌트 ---------- */
  function page() { var p = window.UPG_PAGE && window.UPG_PAGE[cur.id]; return p && p[String(item().no || cur.i + 1)]; }
  function showHint() {
    var token = ++cur.token, q = item();
    stop(); mode('hint'); $('.utp-badge').textContent = '시험 문제';
    if (!page() || !styled[cur.id]) $('.utp-qs').innerHTML = '<p class="ut-hint" role="status">문제를 불러오고 있습니다.</p>';
    $('.utp-hs').innerHTML = ''; $('.utp-ha').hidden = true;
    Promise.all([loadSim(cur.page), simSrc(q) ? loadSim(simSrc(q)) : null]).then(function () {
      if (!cur || cur.token !== token) return;
      var set = window.UPG_SIM && window.UPG_SIM[cur.id], p = page();
      if (set) addSimCss(cur.id, set.css);
      if (p) problem(p.html); else $('.utp-qs').innerHTML = '<p class="ut-hint">문제를 준비하고 있습니다. 시험지를 함께 봐 주세요.</p>';
      drawHints();
    }).catch(function () {
      if (!cur || cur.token !== token) return;
      $('.utp-qs').innerHTML = '<p class="ut-hint">문제를 불러오지 못했습니다.</p><div class="ut-acts"><button type="button" class="utp-main" data-act="repage">다시 불러오기</button></div>';
    });
  }
  /* 문제를 그린다. 긴 수 카드처럼 칸보다 넓은 것은 너비에 맞게 줄인다 */
  function problem(html) {
    var q = $('.utp-qs'), s;
    q.innerHTML = '<div class="ut-scope"><div class="question-prompt">' + html + '</div></div>';
    s = q.firstChild;
    for (var z = .95; z >= .6 && q.clientWidth && q.scrollWidth > q.clientWidth; z -= .05) s.style.zoom = z;
  }
  function drawHints() {
    var H = (page() || {}).hints || [], n = Math.min(cur.hints[cur.i] || 0, H.length), last = n >= H.length, video = !!source(item().video);
    $('.utp-hs').innerHTML = n ? '<ol>' + H.slice(0, n).map(function (h, k) { return '<li><i>' + (k + 1) + '</i><div><strong>' + esc(h.t) + '</strong><p>' + esc(h.x) + '</p></div></li>'; }).join('') + '</ol>'
      : '<div class="utp-wait"><b>먼저 스스로 풀어 보세요</b><span>막히면 힌트를 하나씩 열어 보세요</span></div>';
    $('.utp-ha').hidden = last && !video;
    $('.utp-ha span').textContent = n ? '힌트 ' + n + ' / ' + H.length : '';
    $('.utp-ha button').textContent = last ? '풀이 강의 보기' : n ? '힌트 하나 더' : '힌트 보기';
  }
  function moreHint() {
    var H = (page() || {}).hints || [], n = cur.hints[cur.i] || 0;
    if (n >= H.length) { show(true); return; }
    cur.hints[cur.i] = n + 1; drawHints();
    var li = $('.utp-hs li:last-child'); if (li) li.scrollIntoView({ block: 'nearest' });
  }

  /* ---------- 풀이 강의 ---------- */
  function stop() {
    var stage = $('.utp-stage'), v = stage.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    stage.innerHTML = '';
    $('.utp-end').hidden = true;
  }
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
    if ($('.utp-stage').contains(document.activeElement) || document.activeElement === document.body) $('.utp-end .utp-main').focus();
  }
  function show(play) {
    var i = cur.i, q = item(), s = source(q.video), stage = $('.utp-stage'), msg = $('.utp-msg');
    if (!s) return;
    cur.token++; stop(); mode('video');
    if (s.yt) {
      stage.innerHTML = '<iframe src="https://www.youtube.com/embed/' + s.yt + '?autoplay=' + (play ? 1 : 0) + '&rel=0&playsinline=1" title="' + esc(label(i)) + ' 강의" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    } else {
      var v = document.createElement('video');
      v.controls = true; v.autoplay = !!play; v.preload = 'metadata'; v.setAttribute('playsinline', ''); v.setAttribute('controlsList', 'nodownload');
      v.setAttribute('aria-label', label(i) + ' 강의');
      v.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      v.addEventListener('error', function () { if (v.getAttribute('src')) msg.textContent = '영상을 불러오지 못했습니다. 선생님께 알려 주세요.'; });
      v.addEventListener('ended', function () { ended(v); });
      v.addEventListener('play', function () { $('.utp-end').hidden = true; });
      v.addEventListener('seeking', function () { if (!v.ended) $('.utp-end').hidden = true; });
      v.src = s.mp4;
      stage.appendChild(v);
    }
  }

  /* 유사문제 인쇄: 지금 3문제를 답 없이, 학생 이름 워터마크를 넣어 인쇄한다. */
  function printSim() {
    var run = cur && cur.run; if (!run) return;
    var q = cur.items[cur.i], who = '';
    try { who = typeof currentStudent === 'string' ? currentStudent : ''; } catch (e) {}
    var old = document.getElementById('ut-print'); if (old) old.remove();
    var sheet = document.createElement('div'), mark = esc((who ? who + ' · ' : '') + '지필드 영재교육');
    sheet.id = 'ut-print';
    sheet.innerHTML = '<div class="utpr-wm" aria-hidden="true">' + new Array(22).join('<span>' + mark + '</span>') + '</div>' +
      '<header><b>' + esc(cur.test.title || '단원평가') + ' · ' + esc(name(q, cur.i)) + ' 유사문제</b><span>이름 ' + esc(who) + '</span></header>' +
      run.list.map(function (p, n) { return '<section class="utpr-q"><h6>' + (n + 1) + '</h6><div class="ut-scope"><div class="question-prompt">' + p.html + '</div></div><p class="utpr-a">답</p></section>'; }).join('') +
      '<footer>© 지필드 영재교육 · 무단 복제·배포 금지</footer>';
    document.body.appendChild(sheet);
    document.documentElement.classList.add('ut-printing');
    window.addEventListener('afterprint', function done() {
      window.removeEventListener('afterprint', done);
      document.documentElement.classList.remove('ut-printing'); sheet.remove();
    });
    window.print();
  }

  /* ---------- 유사문제 ---------- */
  function openSim() {
    var i = cur.i, q = item(), host = $('.utp-sim'), token = ++cur.token;
    stop(); mode('sim'); $('.utp-badge').textContent = '유사문제'; $('.utp-qs').innerHTML = '';
    host.innerHTML = '<p class="ut-hint" role="status">유사문제를 불러오고 있습니다.</p>';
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
      mode('done'); host.innerHTML = '<p class="ut-result">' + text + '</p><div class="ut-acts">' +
        (retry ? '<button type="button" class="utp-main" data-act="retry">다시 불러오기</button>' : '')  + '</div>';
    }
  }
  function prob() { return cur.run.list[cur.run.at]; }
  function state() { return cur.run.st[cur.run.at]; }
  function drawSim() {
    var host = $('.utp-sim'), run = cur.run, q = cur.items[cur.i], no = name(q, cur.i), lecture = !!source(q.video);
    mode(run.at >= run.list.length ? 'done' : 'sim'); host.scrollTop = 0;
    if (run.at >= run.list.length) {
      var hit = run.st.filter(function (x) { return x.first; }).length;
      host.innerHTML = '<h5 tabindex="-1">' + esc(no) + ' 유사문제를 마쳤어요</h5>' +
        '<p class="ut-result">' + run.list.length + '문제 중 ' + hit + '문제를 맞혔어요</p><p class="ut-hint">처음 「정답 확인」에서 맞힌 문제를 셌어요.</p>' +
        '<div class="ut-acts">' + (lecture ? '<button type="button" data-act="lecture">강의 다시 보기</button>' : '') +
        '<button type="button" data-act="printsim">유사문제 인쇄</button>' +
        (neighbor(1) >= 0 ? '<button type="button" class="utp-main" data-act="next">다음 문제</button>' : '') + '</div>';
      host.querySelector('h5').focus({ preventScroll: true });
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
    $('.utp-badge').textContent = '유사문제 ' + (run.at + 1) + ' / ' + run.list.length;
    problem(p.html);
    host.innerHTML = '<h5 tabindex="-1">' + esc(no) + ' 유사문제 ' + (run.at + 1) + ' / ' + run.list.length + '</h5>' +
      '<form novalidate><div class="ut-ans">' + ans + '</div><p class="ut-say" role="status"></p>' +
      '<div class="ut-acts"><button type="submit" class="utp-main" data-check>정답 확인</button><button type="button" data-act="solve">풀이 보기</button>' +
      '<button type="button" data-act="more">' + (run.at + 1 < run.list.length ? '다음 유사문제' : '결과 보기') + '</button>' +
      '<button type="button" data-act="printsim">유사문제 인쇄</button></div></form><div class="ut-sol" hidden></div>';
    marks(); status();
    if (s.open) solution(true);
    host.querySelector('h5').focus({ preventScroll: true });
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
    if (again !== true) { host.scrollIntoView({ block: 'start' }); (host.querySelector('button') || $('[data-act="more"]')).focus({ preventScroll: true }); }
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

  function open(test, from) {
    if (!box) build();
    var first;
    cur = { test: test, id: test.id, title: test.title || '단원평가', page: safeLink(test.page), items: (test.items || []).filter(Boolean), i: 0, from: from, overflow: document.body.style.overflow, runs: {}, hints: {}, run: null, token: 0, mode: '' };
    box.hidden = false; document.body.style.overflow = 'hidden';
    $('#utp-lt').textContent = cur.title; $('.utp-lp').hidden = !hasPaper(test);
    $('.utp-list').scrollTop = 0; box.setAttribute('data-pane', 'list'); drawList();
    first = cur.items.findIndex(function (q) { return ready(q, cur); });
    go(first, true);   // 넓은 화면은 첫 문제가 함께 보이고, 좁은 화면은 목록부터 보인다
    $('[data-act="close"]').focus();
  }
  function close() {
    if (!cur) return;
    var from = cur.from;
    unzoom(); stop(); $('.utp-sim').innerHTML = $('.utp-qs').innerHTML = ''; box.style.top = box.style.bottom = box.style.height = '';
    box.hidden = true; document.body.style.overflow = cur.overflow; cur = null;
    if (from && document.contains(from)) from.focus();
  }
  window.GFIELD_UNIT_TEST = { draw: draw, close: close };
})();
