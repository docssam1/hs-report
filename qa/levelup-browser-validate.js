// LEVEL UP 4-1 학습 도우미(levelup/): 편입·승급 탭의 큰 버튼, 단원 탭(준비 중 단원 잠김), 문제 그림, 정답 확인(맞음·틀림 기록),
// 힌트 1→2, 핵심 설명, 한 문제 다 풀어보기(단계별, 마지막에 정답), MISSION은 한 쪽에 한 문제만 다 풀어보기·정답 보기 버튼 없음,
// 복습할 문제 거르기, 유사문제 연결 주소, 강의 영상 연결, 입장 확인(승급 복습강의 권한), PC·휴대폰 폭을 확인한다.
// 데이터 검사: 모든 문제의 정답이 accept 숫자와 맞고, 그림 파일·유사문제 유형 id가 실제로 있다.
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
require('./email-login-test-stub');
const {chromium}=require('playwright');const ROOT=path.resolve(__dirname,'..');
const T={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2'};
const NAME='이승우';
const OPEN=';(function(D){var F=["승급 복습강의","승급과정 문제은행","승급·편입 자료실"];F.forEach(function(f){D.archiveAccess[f]=["'+NAME+'"];});var q=(D.studentAccessProfiles||{})["'+NAME+'"];if(q){q.folders=(q.folders||[]).concat(F);}})(window.GFIELD_DATA);';
const srv=()=>new Promise(r=>{const s=http.createServer((q,res)=>{const pn=decodeURIComponent(new URL(q.url,'http://x').pathname);const f=path.resolve(ROOT,'.'+(pn.endsWith('/')?pn+'index.html':pn));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);}).listen(0,'127.0.0.1',()=>r(s));});
(async()=>{const h=await srv(),base='http://127.0.0.1:'+h.address().port;const b=await chromium.launch();const errs=[],bad404=[];const shots=process.env.SHOT_DIR;
async function ctxFor(width,force){const ctx=await b.newContext({viewport:{width,height:width<600?844:950},hasTouch:width<600});
  await ctx.route(/supabase\.co|\/functions\/v1|api\.github\.com|youtube\.com|ytimg|fonts\.g/,r=>r.abort());
  await ctx.route('**/data.js*',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text())+OPEN});});
  await ctx.addInitScript(([name,force])=>{if(force)window.__GFIELD_ELEM4_FORCE__=true;try{localStorage.length}catch(e){return}if(name)localStorage.setItem('gfield_student',name);},[NAME,!!force]);
  ctx.on('page',p=>{p.on('pageerror',e=>errs.push(String(e)));p.on('response',r=>{if(r.status()===404&&r.url().startsWith(base))bad404.push(r.url());});});return ctx;}
// ---- 데이터 검사
{const ctx=await ctxFor(1280);const p=await ctx.newPage();await p.goto(base+'/levelup/index.html');await p.waitForSelector('.lv-card');
  const items=await p.evaluate(()=>LEVELUP_DATA.units.flatMap(u=>u.sections.flatMap(s=>s.items.map(it=>({...it,kind:s.kind})))));
  assert.ok(items.length>=130,'문제 수 '+items.length);
  for(const it of items){
    assert.ok(await p.evaluate(([it])=>GFIELD_LEVELUP.correct(it,it.answer),[it]),'정답 글이 accept와 맞음 '+it.id);
    assert.ok(it.hints.length>=2&&it.steps.length>=3&&it.key,'힌트·단계·설명 '+it.id);
    assert.ok(fs.existsSync(path.join(ROOT,'levelup',it.img)),'그림 '+it.img);}
  // 유사문제 유형 id가 4학년 은행에 있다
  const e4=await ctx.newPage();await e4.goto(base+'/elementary4/index.html');await e4.waitForFunction(()=>window.HSE_BANK_APP);
  const ids=await e4.evaluate(()=>{const s=new Set();for(const sem of HSE_CURRICULUM.semesters)for(const u of sem.units)for(const su of u.subunits)for(const t of su.types)if(!t.reviewLocked)s.add(t.id);return [...s];});
  for(const it of items)if(it.bank)assert.ok(ids.includes(it.bank.id),'유사문제 유형 '+it.bank.id);
  await ctx.close();}
for(const width of [1280,390]){
  // ---- 편입·승급 탭의 큰 버튼
  const ctx=await ctxFor(width);const p=await ctx.newPage();
  await p.goto(base+'/index.html');await p.waitForFunction(()=>typeof enterAs==='function');
  await p.evaluate(n=>{const v=document.getElementById('video-intro');if(v)v.style.display='none';enterAs(n,false)},NAME);await p.waitForTimeout(800);
  await p.evaluate(()=>nav('roadmap'));await p.waitForTimeout(300);await p.click('#rm-tab-upg');await p.waitForTimeout(500);
  assert.deepEqual(await p.$$eval('#rm-upg .up-pbtn b',e=>e.map(x=>x.textContent)),['LEVEL UP 학습 도우미','테스트 문제은행','4학년 유사문제 은행']);
  assert.equal(await p.getAttribute('#rm-upg [data-levelup]','href'),'levelup/index.html');
  const [t]=await Promise.all([ctx.waitForEvent('page'),p.click('#rm-upg [data-levelup]')]);
  await t.waitForSelector('.lv-card');
  // ---- 단원 탭
  assert.deepEqual(await t.$$eval('.lv-ubtn',e=>e.map(x=>x.querySelector('span').textContent+(x.disabled?'(잠김)':''))),['큰 수','각도','곱셈과 나눗셈(잠김)','평면도형의 이동(잠김)','막대그래프(잠김)','규칙 찾기(잠김)']);
  assert.match(await t.innerText('.lv-head h2'),/1단원 · 큰 수/,'처음에는 열린 첫 단원');await t.click('.lv-ubtn[data-unit="2"]');
  assert.match(await t.innerText('.lv-head h2'),/2단원 · 각도/);assert.match(await t.innerText('.lv-stat'),/0\/66 맞힘/);
  assert.match(await t.innerText('.lv-lec'),/각도/,'강의 영상 연결');
  await t.evaluate(()=>document.querySelectorAll('.lv-card img').forEach(i=>i.loading='eager'));await t.waitForTimeout(800);assert.equal(await t.$$eval('.lv-card img',e=>e.every(x=>x.complete&&x.naturalWidth>300)),true,'문제 그림');
  // ---- 개념 이해: 틀림 → 힌트 → 맞음
  const c='#card-u2-c3-03';
  await t.fill(c+' input','90');await t.click(c+' .lv-check button');assert.match(await t.innerText(c+' .lv-msg'),/아직 아니에요/);assert.match(await t.innerText(c+' header'),/다시/);
  await t.click(c+' [data-act="hint"]');await t.click(c+' [data-act="hint"]');assert.equal(await t.$$eval(c+' .lv-hints li',e=>e.length),2);assert.equal(await t.$eval(c+' [data-act="hint"]',e=>e.disabled),true);
  await t.click(c+' [data-act="key"]');assert.match(await t.innerText(c+' .lv-key'),/맞꼭지각/);
  await t.fill(c+' input','97°');await t.click(c+' .lv-check button');assert.match(await t.innerText(c+' .lv-msg'),/정답입니다! 97°/);assert.match(await t.innerText(c+' .lv-answer'),/97°/);
  assert.match(await t.innerText('.lv-stat'),/1\/66 맞힘/);
  // 한 문제 다 풀어보기: 단계별, 마지막에 정답
  const w='#card-u2-c3-04';await t.click(w+' [data-act="walk"]');assert.equal(await t.$$eval(w+' .lv-walk li',e=>e.length),1);
  for(let i=0;i<5;i++)await t.click(w+' [data-act="next"]');assert.equal(await t.$$eval(w+' .lv-walk li',e=>e.length),6);assert.equal(await t.$$eval(w+' .lv-answer',e=>e.length),0);
  await t.click(w+' [data-act="next"]');assert.match(await t.innerText(w+' .lv-answer'),/900°/);
  await t.click(w+' [data-act="back"]');await t.click(w+' [data-act="back"]');assert.equal(await t.$$eval(w+' .lv-walk li',e=>e.length),5,'이전 단계');
  await t.click('#card-u2-c3-05 [data-act="reveal"]');assert.match(await t.innerText('#card-u2-c3-05 .lv-answer'),/360°/);
  assert.match(await t.innerText('#card-u2-c3-05 .lv-note'),/가\+나\+다\+라−ㄱ−ㄴ−ㄷ−ㄹ/);
  // ---- MISSION: 정답 보기 없음, 한 쪽에 한 문제만 다 풀어보기
  assert.equal(await t.$$eval('#card-u2-m1-3 [data-act="reveal"]',e=>e.length),0,'과제는 정답 보기 없음');
  assert.doesNotMatch(await t.innerText('#card-u2-m1-3'),/65|44개/,'과제 답이 미리 보이지 않음');assert.match(await t.innerText('#card-u2-m1-3 .lv-note'),/답안지/);
  t.once('dialog',d=>d.accept());await t.click('#card-u2-m1-4 [data-act="walk"]');assert.equal(await t.$$eval('#card-u2-m1-4 .lv-walk li',e=>e.length),1);
  assert.equal(await t.$eval('#card-u2-m1-2 [data-act="walk"]',e=>e.disabled),true,'다른 문제는 잠김');assert.match(await t.innerText('#card-u2-m1-2 .lv-lock'),/4번을 다 풀어봤어요/);
  await t.click('#card-u2-m1-2 [data-act="hint"]');assert.equal(await t.$$eval('#card-u2-m1-2 .lv-hints li',e=>e.length),1,'힌트는 열림');
  await t.fill('#card-u2-m1-3 input','65');await t.click('#card-u2-m1-3 .lv-check button');assert.match(await t.innerText('#card-u2-m1-3'),/44개는 선을 8개/);
  await t.fill('#card-u2-m1-2 input','34개, 14개');await t.click('#card-u2-m1-2 .lv-check button');assert.match(await t.innerText('#card-u2-m1-2 .lv-answer'),/예각 34개, 둔각 14개/);
  // ---- 복습할 문제
  await t.click('[data-filter="review"]');
  const review=await t.$$eval('.lv-card',e=>e.map(x=>x.dataset.id).sort());
  assert.deepEqual(review,['u2-c3-03','u2-c3-04','u2-c3-05','u2-m1-2','u2-m1-4'].sort());
  await t.click('[data-filter="mission"]');assert.ok((await t.$$eval('.lv-card',e=>e.map(x=>x.dataset.id))).every(x=>/^u2-m/.test(x)));
  await t.click('[data-filter="all"]');
  assert.equal(await t.getAttribute('#card-u2-c3-03 a.sim','href'),'../elementary4/index.html?type=4-1s-u2-t33&review=1');
  // 새로고침해도 기록이 남는다
  await t.reload();await t.waitForSelector('.lv-card');assert.match(await t.innerText('.lv-stat'),/3\/66 맞힘/);assert.equal(await t.$eval('#card-u2-m1-2 [data-act="walk"]',e=>e.disabled),true);
  assert.ok(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'가로 넘침 없음 '+width);
  for(const s of ['.lv-btns button','.lv-check button','.lv-filter button'])assert.ok(await t.$eval(s,e=>e.getBoundingClientRect().height>=38),'누르기 쉬운 크기 '+s);
  if(shots){await t.click('#card-u2-c3-03 [data-act="walk"]');await t.locator('#card-u2-c3-03').scrollIntoViewIfNeeded();await t.screenshot({path:shots+'/levelup-'+width+'.png'});
    await t.locator('.lv-sec.mission').first().scrollIntoViewIfNeeded();await t.screenshot({path:shots+'/levelup-mission-'+width+'.png'});}
  await ctx.close();}
// ---- 입장 확인: 승급 복습강의 권한이 있는 학생만
for(const [name,ok] of [[NAME,true],['정준우',false]]){
  const ctx=await b.newContext();await ctx.route(/supabase\.co|youtube|fonts\.g/,r=>r.abort());
  await ctx.route('**/data.js*',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text())+OPEN});});
  await ctx.addInitScript(n=>{window.__GFIELD_ELEM4_FORCE__=true;try{localStorage.setItem('gfield_student',n);}catch(e){}},name);
  const p=await ctx.newPage();await p.goto(base+'/levelup/index.html');await p.waitForTimeout(1200);
  const pending=await p.evaluate(()=>document.documentElement.classList.contains('elem4-pending'));assert.equal(pending,!ok,name);
  if(!ok)assert.match(await p.innerText('#elem4Gate'),/승급 복습강의 권한/);await ctx.close();}
assert.deepEqual(errs,[],'페이지 오류 없음');assert.deepEqual(bad404,[],'없는 파일 없음');
await b.close();h.close();console.log('PASS LEVEL UP 학습 도우미: 큰 버튼·단원·정답 확인·힌트·설명·한 문제 다 풀어보기·MISSION 규칙·복습·유사문제·강의·입장 확인');
})().catch(e=>{console.error(e);process.exit(1);});
