// 홈 화면 과정 카드(home-hub.js): 학생에게 열린 과정만 카드로 보이고, 카드가 해당 화면으로 데려가는지,
// 「내가 만든 문제지」가 계정 기록(Supabase 흉내)에서 최근 3개를 보여 주고 문제은행으로 이어지는지, 교육뉴스 3건이 매거진으로 이어지는지 확인한다.
// 열람 권한(폴더)은 테스트에서만 연다. 실제 서버에는 아무것도 보내지 않는다.
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
require('./email-login-test-stub');
const {chromium}=require('playwright');const ROOT=path.resolve(__dirname,'..');
const T={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};
const UPG=';(function(D){var F=["승급 복습강의","승급과정 문제은행","승급·편입 자료실"];F.forEach(function(f){D.archiveAccess[f]=["이승우","__UPG__"];});var q=(D.studentAccessProfiles||{})["이승우"];if(q){q.folders=(q.folders||[]).concat(F);}})(window.GFIELD_DATA);';
const srv=()=>new Promise(r=>{const s=http.createServer((q,res)=>{const pn=decodeURIComponent(new URL(q.url,'http://x').pathname);const f=path.resolve(ROOT,'.'+(pn.endsWith('/')?pn+'index.html':pn));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);}).listen(0,'127.0.0.1',()=>r(s));});
const SAVED=[
  {id:'row-3',bank:'testbank',title:'초등과정 4-1 일일테스트 2단원 1,2차시',question_count:6,recipe:{},wrong:[2,5],created_at:'2026-12-01T10:20:00+09:00'},
  {id:'row-2',bank:'elementary4',title:'1단원 큰 수, 2단원 각도',question_count:12,recipe:{},wrong:[],created_at:'2026-11-30T19:05:00+09:00'},
  {id:'row-1',bank:'testbank',title:'4-1-1 큰수 단원테스트 12문항',question_count:12,recipe:{},wrong:[],created_at:'2026-11-29T16:40:00+09:00'},
  {id:'row-0',bank:'testbank',title:'네 번째(홈에는 안 보임)',question_count:3,recipe:{},wrong:[],created_at:'2026-11-28T16:40:00+09:00'}];
(async()=>{const h=await srv(),base='http://127.0.0.1:'+h.address().port;const b=await chromium.launch();const errs=[];const shots=process.env.SHOT_DIR;
async function ctxFor(width,opt){opt=opt||{};const ctx=await b.newContext({viewport:{width,height:width<600?844:950},hasTouch:width<600});
  await ctx.route(/youtube\.com|ytimg|api\.github\.com|open-meteo|weather/,r=>r.abort());
  await ctx.route(/supabase\.co/,async r=>{const u=new URL(r.request().url());const json=body=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(body)});
    if(!opt.saved)return r.abort();
    if(u.pathname==='/auth/v1/user')return json({id:'user-1'});
    if(u.pathname==='/rest/v1/hs_accounts')return json([{student:opt.name,active:true}]);
    if(u.pathname==='/rest/v1/hs_bank_worksheets')return json(SAVED.slice(0,Number(u.searchParams.get('limit')||60)));
    return r.abort();});
  await ctx.route('**/data.js*',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text())+UPG+(opt.patch||'')});});
  await ctx.addInitScript(([signed,admin])=>{try{localStorage.length}catch(e){return}
    if(signed)localStorage.setItem('gfield_hs_student_session_v1',JSON.stringify({access_token:'test-access',refresh_token:'test-refresh',expires_at:Math.floor(Date.now()/1000)+86400}));
    if(admin)localStorage.setItem('gfield_hs_admin_session_v1',JSON.stringify({access_token:'a',refresh_token:'b'}));},[!!opt.saved,!!opt.admin]);
  ctx.on('page',p=>p.on('pageerror',e=>errs.push(String(e))));return ctx;}
async function enter(ctx,name){const p=await ctx.newPage();await p.goto(base+'/index.html');await p.waitForFunction(()=>typeof enterAs==='function'&&window.GFIELD_HOME_HUB);
  await p.evaluate(n=>{const v=document.getElementById('video-intro');if(v)v.style.display='none';enterAs(n,false)},name);await p.waitForTimeout(900);return p;}
const cards=p=>p.$$eval('#home-hub .hub-card .nm',e=>e.map(x=>x.textContent));
const noOverflow=async(p,w)=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'가로 넘침 '+w);

for(const width of [1280,390]){
  // 2월 대비 + 편입·승급 학생, 관리자 기기, 저장한 문제지 있음
  const ctx=await ctxFor(width,{saved:true,admin:true,name:'이승우'});const p=await enter(ctx,'이승우');
  await p.waitForSelector('#home-hub .hub-row');
  assert.deepEqual(await cards(p),['2월 대비','편입·승급','관리'],'열린 과정만 카드로');
  assert.match(await p.innerText('.hub-card.feb .now'),/THINKING CORE|이번 주/);
  assert.equal(await p.$eval('.hub-card.adm',e=>e.getAttribute('href')),'admin.html');
  // 내가 만든 문제지: 최근 3개, 은행별 주소
  assert.deepEqual(await p.$$eval('#home-hub .hub-row .t b',e=>e.map(x=>x.textContent)),SAVED.slice(0,3).map(x=>x.title));
  assert.equal(await p.$$eval('#home-hub .hub-row',e=>e.filter(x=>x.offsetParent).length),width<600?2:3,'휴대폰은 최근 2개만');
  if(width<600)assert.ok(await p.$eval('.hub-cards',e=>e.getBoundingClientRect().height)<290,'휴대폰 과정 카드는 낮게');
  assert.deepEqual(await p.$$eval('#home-hub .hub-row a.b',e=>e.map(x=>x.getAttribute('href'))),[
    'testbank/index.html?saved=row-3&mode=replay','testbank/index.html?saved=row-3&mode=similar',
    'elementary4/?saved=row-2&mode=replay','elementary4/?saved=row-2&mode=similar',
    'testbank/index.html?saved=row-1&mode=replay','testbank/index.html?saved=row-1&mode=similar']);
  assert.match(await p.innerText('#home-hub .hub-row >> nth=0'),/12월 1일 10:20 · 6문항 · 테스트 문제은행 · 틀린 문제 2개/);
  // 교육뉴스 3건(최신 날짜부터)
  const news=await p.$$eval('#home-hub button.hub-news span',e=>e.map(x=>x.textContent));assert.equal(news.length,3);
  const expect=await p.evaluate(()=>(GFIELD_DATA.vip.magazine||[]).filter(m=>m&&m.title).slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).slice(0,3).map(m=>m.title));
  assert.deepEqual(news,expect);
  // 배치: 과정 카드 → 문제지·뉴스 → 이번 주 학습
  const y=s=>p.$eval(s,e=>e.getBoundingClientRect().top+scrollY);
  assert.ok(await y('.hub-cards')<await y('.hub-two')&&await y('.hub-two')<await y('#home-card'),'순서');
  if(width>=900){const a=await p.$eval('.hub-two .hub-box >> nth=0',e=>e.getBoundingClientRect()),c=await p.$eval('.hub-two .hub-box >> nth=1',e=>e.getBoundingClientRect());assert.ok(Math.abs(a.top-c.top)<2,'PC는 문제지와 뉴스가 나란히');}
  for(const s of ['.hub-card','.hub-row a.b','button.hub-news'])assert.ok(await p.$eval(s,e=>e.getBoundingClientRect().height>=36),'누르기 쉬운 크기 '+s);
  await noOverflow(p,width);
  if(shots)await p.screenshot({path:shots+'/hub-'+width+'.png',fullPage:false});
  if(shots)await p.locator('#home-hub').screenshot({path:shots+'/hub-only-'+width+'.png'});
  // 카드 동작
  await p.click('.hub-card.upg');await p.waitForTimeout(400);
  assert.equal(await p.$eval('#view-roadmap',e=>e.classList.contains('hidden')),false);assert.equal(await p.$eval('#rm-tab-upg',e=>e.getAttribute('aria-selected')),'true','편입·승급 탭으로');
  await p.evaluate(()=>nav('home'));await p.waitForTimeout(300);assert.deepEqual(await cards(p),['2월 대비','편입·승급','관리'],'홈으로 돌아와도 그대로');
  await p.click('.hub-card.feb');await p.waitForTimeout(700);
  assert.equal(await p.$eval('#view-home',e=>e.classList.contains('hidden')),false,'2월 대비 카드는 이번 주 학습으로');
  assert.ok(await p.$eval('#home-card',e=>e.getBoundingClientRect().top<innerHeight),'이번 주 학습이 화면에 들어옴');
  await p.click('#home-hub button.hub-news >> nth=0');await p.waitForTimeout(400);
  assert.equal(await p.$eval('#view-vip',e=>e.classList.contains('hidden')),false);assert.match(await p.innerText('#vip-list'),/교육 매거진/);
  // 로그아웃하면 비운다
  await p.evaluate(()=>logout());assert.equal(await p.$eval('#home-hub',e=>e.innerHTML),'');
  await ctx.close();

  // 과정이 하나뿐인 학생(2월 대비만), 관리자 기기 아님, 저장한 문제지 없음
  const c2=await ctxFor(width,{});const name2=await (async()=>{const t=await enter(c2,'이승우');const n=await t.evaluate(()=>{const D=GFIELD_DATA,F=window.GFIELD_UPGRADE_FOLDERS||[];
    return (D.febRoadmap.members||[]).find(m=>m!=='이승우'&&D.students.includes(m)&&!F.some(f=>(D.archiveAccess[f]||[]).includes(m)||(((D.studentAccessProfiles||{})[m]||{}).folders||[]).includes(f)));});await t.close();return n;})();
  assert.ok(name2,'2월 대비만 듣는 학생');
  const q=await enter(c2,name2);
  assert.deepEqual(await cards(q),['2월 대비'],'과정 하나면 카드 하나');
  assert.equal(await q.$$eval('#home-hub .hub-row',e=>e.length),0,'문제지가 없으면 상자도 없음');
  if(width>=900)assert.ok(await q.$eval('.hub-card.feb',e=>e.getBoundingClientRect().width>600),'카드 하나는 넓게');
  await noOverflow(q,width+' 하나');
  if(shots)await q.locator('#home-hub').screenshot({path:shots+'/hub-one-'+width+'.png'});
  await c2.close();
}
// 데모(체험)에는 과정 카드·문제지·뉴스가 없다
const cd=await ctxFor(1280,{});const d=await cd.newPage();await d.goto(base+'/index.html');await d.waitForFunction(()=>typeof enterAs==='function'&&window.GFIELD_HOME_HUB);
await d.evaluate(()=>{const v=document.getElementById('video-intro');if(v)v.style.display='none';enterAs('체험',true)});await d.waitForTimeout(600);
assert.equal(await d.$$eval('#home-hub .hub-card.adm,#home-hub .hub-row,#home-hub button.hub-news',e=>e.length),0);await cd.close();

assert.deepEqual(errs,[],'페이지 오류 없음');
await b.close();h.close();console.log('home hub browser validation passed');
})().catch(e=>{console.error(e);process.exit(1);});
