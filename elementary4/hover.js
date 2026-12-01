/* 4학년 유사문제 은행: PC에서 유형 위에 마우스를 올리면 예시 문제를 옆에 띄운다(테스트 문제은행 testbank/hover.js와 같은 모양).
   문항은 app.js의 HSE_BANK_APP.preview가 만든다(누르면 열리는 미리보기와 같은 문항). 휴대폰은 누르는 미리보기를 그대로 쓴다. */
(function (root) {
  'use strict';
  function start() {
    var list = document.getElementById('typeList'), app = root.HSE_BANK_APP;
    if (!list || !app || typeof app.preview !== 'function') return;
    var card = document.createElement('aside');
    card.className = 'tb-hover'; card.hidden = true; card.setAttribute('aria-hidden', 'true');
    document.body.appendChild(card);
    var timer = 0, current = null;
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function hide() { clearTimeout(timer); current = null; card.hidden = true; }
    function show(row) {
      if (!row.isConnected || document.body.classList.contains('is-type-preview-open')) return;
      var q = null;
      try { q = app.preview(row.getAttribute('data-preview-type-id')); } catch (e) { q = null; }
      if (!q) return;
      card.innerHTML = '<header><small>' + esc(q.meta) + '</small><b>' + esc(q.title) + '</b></header><div class="question-prompt">' + q.html + '</div>';
      card.hidden = false;
      /* 줄의 오른쪽 빈 곳에 두고, 화면 밖으로 나가지 않게 한다 */
      var r = row.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight, gap = 12;
      var left = Math.min(innerWidth - w - gap, r.left + Math.min(r.width * 0.5, 430));
      var top = Math.max(gap, Math.min(innerHeight - h - gap, r.top + r.height / 2 - h / 2));
      card.style.left = Math.max(gap, left) + 'px'; card.style.top = top + 'px';
    }
    list.addEventListener('pointerover', function (e) {
      if (e.pointerType !== 'mouse') return;
      var row = e.target.closest && e.target.closest('[data-preview-type-id]');
      if (!row || row === current) return;
      hide(); current = row;
      timer = setTimeout(function () { show(row); }, 150);
    });
    list.addEventListener('pointerout', function (e) {
      if (!current || (e.relatedTarget && current.contains(e.relatedTarget))) return;
      hide();
    });
    list.addEventListener('click', hide);
    addEventListener('scroll', hide, true);
    addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  }
  if (root.HSE_BANK_APP) start(); else document.addEventListener('hse-bank-app-ready', start, { once: true });
})(window);
