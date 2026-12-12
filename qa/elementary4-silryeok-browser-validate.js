// 4학년 유사문제 은행: 교재 고르기(심화·실력·일품). 실력을 고르면 실력 단원·유형만 보이고, 변형 단계 이름·설명이 실력으로 바뀌며,
// 실력 문제지를 만들고 「내 문제지」에서 다시 열면 같은 문제가 나온다. 테스트 문제은행(같은 app.js)은 교재 칸 없이 그대로다.
// 4학년 밖 학기는 없어야 한다. 실제 서버에는 아무것도 보내지 않는다(저장은 이 기기 저장으로 확인).
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');const ROOT=path.resolve(__dirname,'..');
const T={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg'};
const NAME='이승우';
const OPEN=';(function(D){var F=["승급 복습강의","승급과정 문제은행","승급·편입 자료실"];F.forEach(function(f){D.archiveAccess[f]=["'+NAME+'"];});var q=(D.studentAccessProfiles||{})["'+NAME+'"];if(q){q.folders=(q.folders||[]).concat(F);}})(window.GFIELD_DATA);';
const srv=()=>new Promise(r=>{const s=http.createServer((q,res)=>{const pn=decodeURIComponent(new URL(q.url,'http://x').pathname);const f=path.resolve(ROOT,'.'+(pn.endsWith('/')?pn+'index.html':pn));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);}).listen(0,'127.0.0.1',()=>r(s));});
(async()=>{const h=await srv(),base='http://127.0.0.1:'+h.address().port;const b=await chromium.launch();const errs=[];const shots=process.env.SHOT_DIR;
async function ctxFor(width){const ctx=await b.newContext({viewport:{width,height:width<600?844:950},hasTouch:width<600});
  await ctx.route(/supabase\.co|youtube\.com|ytimg|api\.github\.com/,r=>r.abort());
  await ctx.route('**/data.js*',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text())+OPEN});});
  await ctx.addInitScript(name=>{window.__GFIELD_ELEM4_FORCE__=true;try{localStorage.length}catch(e){return}localStorage.setItem('gfield_student',name);},NAME);
  ctx.on('page',p=>p.on('pageerror',e=>errs.push(String(e))));return ctx;}
const prompts=p=>p.$$eval('#problemView article',e=>e.map(x=>x.innerText.replace(/\s+/g,' ').trim()).filter(Boolean));
const units=p=>p.$$eval('.tree-unit-toggle strong',e=>e.map(x=>x.textContent.trim()));
for(const width of [1280,390]){
  const ctx=await ctxFor(width);const p=await ctx.newPage();
  await p.goto(base+'/elementary4/index.html');await p.waitForSelector('#typeList .tree-unit-toggle',{timeout:90000});
  const openAll=async()=>{for(let i=0;i<10;i+=1){const t=p.locator('.tree-unit-toggle[aria-expanded="false"]');if(!await t.count())break;await t.first().click();}};
  assert.equal(await p.$$eval('.tree-type',e=>e.filter(x=>x.offsetParent).length),0,'처음에는 단원이 접혀 있음');
  // 4학년만, 교재 칸이 보인다
  const info=await p.evaluate(()=>{const C=HSE_CURRICULUM;const n=(sem,book)=>sem.units.filter(u=>(u.book||'simwha')===book).reduce((a,u)=>a+u.subunits.reduce((x,s)=>x+s.types.length,0),0);
    return {grades:[...new Set(C.semesters.map(s=>s.grade))],counts:C.semesters.map(s=>[s.id,n(s,'simwha'),n(s,'silryeok')]),
      locked:C.semesters.flatMap(s=>s.units.flatMap(u=>u.subunits.flatMap(x=>x.types))).filter(t=>t.reviewLocked).length};});
  assert.deepEqual(info.grades,[4],'4학년만');assert.deepEqual(info.counts,[['4-1',329,658],['4-2',306,308]],'심화·실력 유형 수 '+JSON.stringify(info.counts));assert.equal(info.locked,0,'잠긴 유형 없음');
  assert.equal(await p.$eval('#bookFilter',e=>e.hidden),false,'교재 칸이 보임');
  assert.deepEqual(await p.$$eval('#bookFilter button',e=>e.map(x=>x.textContent+(x.classList.contains('is-active')?'*':''))),['심화*','실력','일품']);
  const ilpum=await p.evaluate(()=>HSE_CURRICULUM.semesters.map(s=>s.units.filter(u=>u.book==='ilpum').reduce((a,u)=>a+u.subunits.reduce((x,g)=>x+g.types.length,0),0)));
  assert.deepEqual(ilpum,[1154,0],'일품은 4-1에만 1154유형');
  assert.match(await p.innerText('#bankIntro'),/원본 심화 문제/);assert.equal(await p.innerText('#treeStandard'),'심화 문제은행');
  // 2026-12-12: lete-on 「학습지 구성」 화면. 난이도는 유사문제 난이도 한 칸(교재와 상관없이 같은 이름)
  assert.deepEqual(await p.$$eval('#compositionDifficulty option',e=>e.map(x=>x.textContent)),['더 쉽게','그대로','더 어렵게']);
  const simUnits=await units(p);assert.equal(simUnits.length,6);
  // 실력으로 바꾸면 실력 단원·유형만
  await p.click('#bookFilter [data-book="silryeok"]');
  assert.match(await p.innerText('#bankIntro'),/원본 실력 문제/);assert.equal(await p.innerText('#treeStandard'),'실력 문제은행');
  assert.equal((await units(p)).length,6,'실력 6단원');
  assert.equal(await p.$$eval('.tree-type',e=>e.filter(x=>x.offsetParent).length),0,'실력도 접힌 채');await openAll();
  assert.ok(await p.$$eval('.tree-type',e=>e.filter(x=>x.offsetParent).length)>=300,'실력 유형이 보임');
  assert.ok((await p.innerText('#typeList')).includes('실력 원문'),'실력 원문 표시');
  if(shots)await p.screenshot({path:shots+'/silryeok-'+width+'.png'});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'가로 넘침 없음 '+width);
  // 실력 문제지 만들기 → 저장 → 다시 보기는 같은 문제, 유사문제는 다른 문제
  for(let i=0;i<4;i+=1)await p.locator('.tree-type input[type=checkbox]:visible').nth(i*7).check();
  await p.selectOption('#compositionOriginalCount','0');await p.selectOption('#compositionSimilarCount','1');await p.click('#generateButton');await p.waitForFunction(()=>!document.getElementById('worksheet').hidden);
  assert.match(await p.innerText('#worksheetMeta'),/실력 문제은행 · 유사문제 난이도 그대로 · 4문항/);
  const first=await prompts(p);assert.equal(first.length,4);
  await p.waitForFunction(()=>document.querySelector('.sv-open b').textContent==='1');
  const saved=await p.evaluate(n=>JSON.parse(localStorage.getItem('gfield_bank_saved_v1'))[n][0],NAME);
  assert.equal(saved.recipe.book,'silryeok');assert.match(saved.title,/^실력 \d단원/);
  await p.click('#backButton');await p.click('#bookFilter [data-book="simwha"]');   // 심화로 돌아간 뒤에도 실력 문제지를 다시 연다
  await p.click('.selection-head .sv-open');await p.click('.sv-item [data-act="replay"]');await p.waitForFunction(()=>document.getElementById('svPanel').hidden);
  assert.deepEqual(await prompts(p),first,'실력 문제지 다시 보기는 같은 문제');
  assert.equal(await p.$eval('#bookFilter [data-book="silryeok"]',e=>e.classList.contains('is-active')),true,'교재도 실력으로 돌아옴');
  await p.click('.toolbar-actions .sv-open');await p.click('.sv-item [data-act="similar"]');await p.waitForFunction(()=>document.getElementById('svPanel').hidden);
  assert.equal((await prompts(p)).length,4);
  // 2학기에도 실력이 있다
  await p.click('#backButton');await p.click('#termFilter [data-term="2"]');
  assert.equal(await p.$eval('#bookFilter',e=>e.hidden),false);assert.equal(await p.$eval('#bookFilter [data-book="ilpum"]',e=>e.hidden),true,'4-2에는 일품 단추 없음');await p.click('#bookFilter [data-book="silryeok"]');assert.equal((await units(p)).length,6,'4-2 실력 6단원');
  await ctx.close();

  // 테스트 문제은행: 교재 칸 없음, 난이도 이름 그대로
  const ct=await ctxFor(width);const t=await ct.newPage();
  await t.goto(base+'/testbank/index.html');await t.waitForSelector('#typeList .tree-unit-toggle',{timeout:90000});
  assert.equal(await t.$$eval('#bookFilter',e=>e.filter(x=>!x.hidden).length),0,'테스트 문제은행에는 교재 칸이 없음');
  assert.deepEqual(await t.$$eval('#difficultyFilter button',e=>e.map(x=>x.textContent)),['낮춰서','같은 수준','높여서']);
  assert.equal(await t.$eval('#difficultyFilter',e=>e.previousElementSibling.textContent),'난이도');
  assert.equal(await t.innerText('.tree-standard'),'수업 시험지 기준');
  await ct.close();
}
assert.deepEqual(errs,[],'페이지 오류 없음');
await b.close();h.close();console.log('elementary4 silryeok browser validation passed');
})().catch(e=>{console.error(e);process.exit(1);});
