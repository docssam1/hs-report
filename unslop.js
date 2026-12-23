/* 첫 화면 배치 조정: 이미 있는 요소의 자리만 옮긴다. 기능·자료·권한 판단은 기존 코드 그대로. */
(function(){
  var I=window.GFIELD_ILLUST||{},$=function(s,r){return (r||document).querySelector(s)};
  var bar=$('.topbar'),acts=$('.topbar-actions'),nv=$('.nav'),home=$('#view-home'),card=$('#home-card'),hub=$('#student-result-hub'),line=$('#timeline');
  if(!bar||!acts||!nv||!home||!card)return; // 틀이 달라지면 원래 화면 그대로 둔다
  bar.insertBefore(nv,acts);
  var m=document.createElement('button');m.type='button';m.className='ux-menu';m.textContent='메뉴';m.setAttribute('aria-expanded','false');bar.insertBefore(m,acts);
  function menu(on){acts.classList.toggle('open',on);m.setAttribute('aria-expanded',String(on))}
  m.onclick=function(e){e.stopPropagation();menu(!acts.classList.contains('open'))};
  document.addEventListener('click',function(){menu(false)});document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
  // 「이번 주」 탭이 없는 학생(온라인)은 성적 카드와 인사 상자를 원래 자리에 둔다
  var homeBtn=$('.nav-btn[data-v="home"]'),slot=document.createComment('hub');if(hub)hub.parentNode.insertBefore(slot,hub);
  function sync(){
    var noHome=!homeBtn||homeBtn.style.display==='none';
    if(hub){if(noHome)slot.parentNode.insertBefore(hub,slot.nextSibling);else if(hub.parentNode!==home)home.appendChild(hub)}
    document.body.classList.toggle('ux-has-trail',!noHome&&!!$('#home-card .ux-trail'));
  }
  if(homeBtn)new MutationObserver(sync).observe(homeBtn,{attributes:true,attributeFilter:['style']});
  var la=$('.hs-login-art svg');if(la)la.setAttribute('preserveAspectRatio','xMinYMax slice');
  var ai=$('.arc-intro');if(ai)ai.textContent='표지를 누르면 교재가 열립니다. 강의 영상이 있는 교재는 영상과 함께 보여요.';
  var vp=$('.vip-hero p');if(vp)vp.textContent='재원생과 학부모님을 위한 공간입니다. 진단 결과와 원장님의 설명회·칼럼, 매일 갱신되는 교육 매거진을 볼 수 있습니다.';
  function trail(){
    var head=$('#home-card .home-head');if(!head||$('.ux-trail',head))return;
    var tag=$('.hh-tag',head),at=tag.textContent,week=function(n){return n.type==='week'},wk=null,now=-1;
    // 화면에 뜬 주차가 어느 과정(11월·2월)의 것인지 보고 그 과정의 길을 그린다
    [window.GFIELD_DATA,window.GFIELD_ROADMAP_FEB].forEach(function(R){if(now>=0||!R||!R.nodes)return;var w=R.nodes.filter(week),i=w.findIndex(function(n){return n.date&&at.replace(/\s+/g,' ').trim().slice(-n.date.length)===n.date});if(i>=0){wk=w;now=i}});if(now<0)return;
    var who=$('#who').textContent;tag.innerHTML='';
    var b=document.createElement('b');b.textContent=who+' 학생';tag.append(b,' · '+wk[now].date+' · '+wk.length+'주 중 '+(now+1)+'주째 · '+$('#dday').textContent);
    var t=document.createElement('div');t.className='ux-trail';t.setAttribute('role','img');t.setAttribute('aria-label',wk.length+'주 가운데 '+(now+1)+'주째');
    t.innerHTML='<svg class="ux-ground" viewBox="0 0 1000 56" preserveAspectRatio="none"><path d="M-20 18 C180 4 360 6 520 14 C700 23 860 8 1020 12 V66 H-20z" fill="#7fc79f" stroke="#1b2340" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>'+
      '<svg class="ux-flag" viewBox="0 0 36 64"><path d="M6 62V4" stroke="#1b2340" stroke-width="3" stroke-linecap="round"/><path d="M7 5h26l-6 8 6 8H7z" fill="#ff9f7a" stroke="#1b2340" stroke-width="2.5" stroke-linejoin="round"/></svg>'+
      '<div class="ux-steps">'+wk.map(function(n,i){return '<i title="'+n.date+'"'+(i<=now?' style="background:var(--'+n.track+')"':'')+'></i>'}).join('')+'<svg class="ux-kids" viewBox="0 0 120 96" style="left:'+(now/(wk.length-1)*100)+'%"><g transform="translate(46,30)">'+(I.pair?I.pair('#3f6fe0'):'')+'</g></svg></div>';
    head.appendChild(t);
    var first=$('#home-card .tb-btn');if(first&&!$('#home-card .notice .ux-primary, #home-card .m-sec>a[href^="mock.html"]'))first.classList.add('ux-primary');
  }
  document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('[data-hub="nov"],[data-hub="feb"]');if(c&&card.innerHTML){e.stopPropagation();card.scrollIntoView({behavior:'smooth',block:'start'})}},true);
  function tidy(){document.querySelectorAll('.last1-node-btn').forEach(function(b){var t=b.textContent.replace(/^[\u23F0-\u23F3\uFE0F\s]+/,'');if(t!==b.textContent)b.textContent=t})}
  if(line)new MutationObserver(tidy).observe(line,{childList:true,subtree:true});tidy();
  new MutationObserver(function(){trail();sync()}).observe(card,{childList:true});trail();sync();
})();
