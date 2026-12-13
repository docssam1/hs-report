// 문제은행 「내 문제지」: 만든 문제지가 계정(Supabase 흉내)에 저장되고, 다시 보기는 같은 문제를, 유사문제 만들기는 같은 유형의 새 문제를,
// 틀린 번호 표시는 그 유형만 모은 문제지를 만드는지 확인한다. 연결이 안 되면 이 기기에 남기고 다음에 계정으로 옮긴다.
// 테스트 문제은행(testbank/)과 4학년 유사문제 은행(elementary4/) 두 화면, PC·휴대폰 폭을 본다. 실제 서버에는 아무것도 보내지 않는다.
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');const ROOT=path.resolve(__dirname,'..');
const T={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};
const NAME='이승우';
const OPEN=';(function(D){var F=["승급 복습강의","승급과정 문제은행","승급·편입 자료실"];F.forEach(function(f){D.archiveAccess[f]=["'+NAME+'"];});var q=(D.studentAccessProfiles||{})["'+NAME+'"];if(q){q.folders=(q.folders||[]).concat(F);}})(window.GFIELD_DATA);';
const srv=()=>new Promise(r=>{const s=http.createServer((q,res)=>{const pn=decodeURIComponent(new URL(q.url,'http://x').pathname);const f=path.resolve(ROOT,'.'+(pn.endsWith('/')?pn+'index.html':pn));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);}).listen(0,'127.0.0.1',()=>r(s));});
(async()=>{const h=await srv(),base='http://127.0.0.1:'+h.address().port;const b=await chromium.launch();const errs=[];const shots=process.env.SHOT_DIR;
const db={rows:[],seq:0,down:false,calls:[]};
async function ctxFor(width,signedIn){const ctx=await b.newContext({viewport:{width,height:width<600?844:950},hasTouch:width<600});
  await ctx.route(/youtube\.com|ytimg|api\.github\.com/,r=>r.abort());
  await ctx.route(/supabase\.co/,async r=>{const q=r.request(),u=new URL(q.url()),m=q.method();
    const json=(status,body)=>r.fulfill({status,contentType:'application/json',body:JSON.stringify(body)});
    if(db.down)return r.abort();
    if(u.pathname==='/auth/v1/user')return json(200,{id:'user-1'});
    if(u.pathname==='/rest/v1/hs_accounts')return json(200,[{student:NAME,active:true}]);
    if(u.pathname==='/rest/v1/hs_bank_worksheets'){
      db.calls.push(m);
      assert.equal(q.headers().authorization,'Bearer test-access','학생 로그인 토큰으로 요청');
      const id=(u.searchParams.get('id')||'').replace(/^eq\./,''),inIds=(u.searchParams.get('id')||'').match(/^in\.\((.*)\)$/);
      if(m==='POST'){const d=JSON.parse(q.postData());assert.equal(d.student,NAME);assert.ok(!('owner_id' in d),'owner_id는 서버가 채움');
        const row=Object.assign({id:'row-'+(++db.seq),created_at:new Date(Date.now()+db.seq*1000).toISOString()},d);db.rows.unshift(row);return json(201,[row]);}
      if(m==='PATCH'){const row=db.rows.find(x=>x.id===id);if(row)Object.assign(row,JSON.parse(q.postData()));return json(200,row?[row]:[]);}
      if(m==='DELETE'){db.rows=db.rows.filter(x=>inIds?!inIds[1].split(',').includes(x.id):x.id!==id);return r.fulfill({status:204,body:''});}
      const bank=(u.searchParams.get('bank')||'').replace(/^eq\./,''),off=Number(u.searchParams.get('offset')||0),lim=Number(u.searchParams.get('limit')||100);
      return json(200,db.rows.filter(x=>!bank||x.bank===bank).slice(off,off+lim));}
    return json(404,{});});
  await ctx.route('**/data.js*',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text())+OPEN});});
  await ctx.addInitScript(([name,signed])=>{window.__GFIELD_ELEM4_FORCE__=true;try{localStorage.length}catch(e){return}localStorage.setItem('gfield_student',name);
    if(signed)localStorage.setItem('gfield_hs_student_session_v1',JSON.stringify({access_token:'test-access',refresh_token:'test-refresh',expires_at:Math.floor(Date.now()/1000)+86400,login_name:name}));},[NAME,signedIn!==false]);
  ctx.on('page',p=>p.on('pageerror',e=>errs.push(String(e))));return ctx;}
const prompts=p=>p.$$eval('#problemView .problem-prompt, #problemView .question-prompt, #problemView article',e=>e.map(x=>x.innerText.replace(/\s+/g,' ').trim()).filter(Boolean));
const pick=async(p,n)=>{for(let i=0;i<n;i+=1)await p.locator('.tree-type input[type=checkbox]:visible').nth(i).check();};
const built=p=>p.waitForFunction(()=>!document.getElementById('worksheet').hidden);
const toast=async(p,re)=>{await p.waitForFunction(s=>new RegExp(s).test(document.getElementById('svToast').textContent)&&!document.getElementById('svToast').hidden,re.source);};

for(const width of [1280,390]){
  // ---- 테스트 문제은행
  db.rows=[];db.calls=[];
  const ctx=await ctxFor(width);const p=await ctx.newPage();
  await p.goto(base+'/testbank/index.html');await p.waitForSelector('#typeList .tree-unit-toggle',{timeout:60000});
  await p.waitForSelector('.selection-head .sv-open');
  assert.equal(await p.$eval('.sv-open b',e=>e.hidden),true,'처음에는 개수 표시 없음');
  await p.click('.tree-unit-toggle >> nth=0');await pick(p,3);
  await p.selectOption('#perTypeCountSelect','0');await p.fill('#questionCountInput','3');
  await p.click('#generateButton');await built(p);await toast(p,/내 문제지에 저장/);
  assert.equal(db.rows.length,1,'문제지를 만들면 저장');
  const first=db.rows[0];
  assert.equal(first.bank,'testbank');assert.equal(first.question_count,3);assert.equal(first.recipe.questions.length,3);assert.equal(first.recipe.selected.length,3);
  assert.ok(Number.isInteger(first.recipe.seed));assert.match(first.title,/1단원/);
  assert.ok(JSON.stringify(first.recipe).length<4000,'기록은 가볍게');
  const original=await prompts(p);assert.ok(original.length>=3,'문제 화면 '+original.length);
  // 바로 이어서 「새 문제」: 기록을 늘리지 않고 바꿔 쓴다
  await p.click('#newProblemButton');await p.waitForFunction(n=>n>=1,db.calls.filter(x=>x==='PATCH').length+1).catch(()=>{});
  await p.waitForTimeout(400);assert.equal(db.rows.length,1,'새 문제는 같은 기록');assert.ok(db.calls.includes('PATCH'));
  const rerolled=await prompts(p);assert.notDeepEqual(rerolled,original);
  // 다시 보기: 저장한 문제와 같다
  await p.click('.toolbar-actions .sv-open');await p.waitForSelector('#svPanel .sv-item');
  assert.equal(await p.$$eval('.sv-item',e=>e.length),1);assert.equal(await p.$eval('.sv-open b',e=>e.textContent),'1');
  if(shots)await p.screenshot({path:shots+'/saved-list-'+width+'.png'});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'가로 넘침 없음 '+width);
  await p.click('.sv-item [data-act="replay"]');await p.waitForFunction(()=>document.getElementById('svPanel').hidden);
  assert.deepEqual(await prompts(p),rerolled,'다시 보기는 같은 문제');assert.equal(db.rows.length,1,'다시 보기는 새로 저장하지 않음');
  // 유사문제 만들기: 같은 유형, 다른 문제, 새 기록
  await p.click('.toolbar-actions .sv-open');await p.click('.sv-item [data-act="similar"]');await p.waitForFunction(()=>document.getElementById('svPanel').hidden);
  await p.waitForFunction(n=>true,0);await p.waitForTimeout(400);
  assert.equal(db.rows.length,2,'유사문제는 새 기록');assert.notDeepEqual(await prompts(p),rerolled);
  assert.deepEqual(db.rows[0].recipe.selected,db.rows[1].recipe.selected,'같은 유형');assert.notEqual(db.rows[0].recipe.seed,db.rows[1].recipe.seed);
  // 틀린 번호 표시 → 그 유형만
  await p.click('.toolbar-actions .sv-open');await p.waitForFunction(()=>document.querySelectorAll('.sv-item').length===2);
  const target=db.rows[1].id;
  await p.click('.sv-item[data-id="'+target+'"] [data-act="wrong"]');
  assert.equal(await p.$$eval('.sv-nums button',e=>e.length),3);assert.equal(await p.$eval('.sv-wrong .go',e=>e.disabled),true);
  await p.click('.sv-nums [data-num="2"]');await p.click('.sv-nums [data-num="3"]');await p.click('.sv-nums [data-num="3"]');
  await p.waitForFunction(()=>true);await p.waitForTimeout(900);
  assert.deepEqual(db.rows.find(x=>x.id===target).wrong,[2],'틀린 번호 저장');
  assert.match(await p.innerText('.sv-wrong .go'),/틀린 1문제 유사문제 만들기/);
  if(shots)await p.screenshot({path:shots+'/saved-wrong-'+width+'.png'});
  const wrongType=db.rows.find(x=>x.id===target).recipe.questions[1].t;
  await p.click('.sv-wrong .go');await p.waitForFunction(()=>document.getElementById('svPanel').hidden);await p.waitForTimeout(400);
  assert.equal(db.rows.length,3);assert.deepEqual(db.rows[0].recipe.selected,[wrongType],'틀린 유형만');assert.equal(db.rows[0].question_count,1);
  // 삭제
  await p.click('.toolbar-actions .sv-open');await p.waitForFunction(()=>document.querySelectorAll('.sv-item').length===3);
  p.once('dialog',d=>d.accept());await p.click('.sv-item[data-id="'+db.rows[0].id+'"] [data-act="del"]');
  await p.waitForFunction(()=>document.querySelectorAll('.sv-item').length===2);assert.equal(db.rows.length,2);
  await p.keyboard.press('Escape');assert.equal(await p.$eval('#svPanel',e=>e.hidden),true,'Esc로 닫힘');
  // 홈에서 넘어온 주소: ?saved=<id>&mode=replay
  const again=await ctx.newPage();await again.goto(base+'/testbank/index.html?saved='+target+'&mode=replay');await built(again);
  assert.equal((await prompts(again)).length,original.length);assert.equal(db.rows.length,2,'주소로 다시 열어도 새로 저장하지 않음');
  await again.close();
  // 연결이 안 되면 이 기기에 남기고, 다시 연결되면 계정으로 옮긴다
  db.down=true;
  const off=await ctx.newPage();await off.goto(base+'/testbank/index.html');await off.waitForSelector('#typeList .tree-unit-toggle',{timeout:60000});
  await off.click('.tree-unit-toggle >> nth=1');await pick(off,2);await off.selectOption('#perTypeCountSelect','0');await off.fill('#questionCountInput','2');
  await off.click('#generateButton');await built(off);await toast(off,/이 기기에 문제지를 저장/);
  assert.equal(db.rows.length,2);
  await off.click('.toolbar-actions .sv-open');await off.waitForSelector('.sv-item');
  assert.match(await off.innerText('.sv-item'),/이 기기에만 저장/);assert.match(await off.innerText('#svNote'),/이 기기에 저장된 문제지만/);
  await off.close();db.down=false;
  const back=await ctx.newPage();await back.goto(base+'/testbank/index.html');await back.waitForSelector('.selection-head .sv-open');
  await back.waitForFunction(()=>document.querySelector('.sv-open b').textContent==='3',null,{timeout:15000});
  assert.equal(db.rows.length,3,'기기에 남은 문제지를 계정으로 옮김');
  assert.equal(await back.evaluate(n=>(JSON.parse(localStorage.getItem('gfield_bank_saved_v1'))[n]||[]).length,NAME),0);
  await back.close();await ctx.close();

  // ---- 4학년 유사문제 은행: 같은 저장 기능, 은행별로 따로 보인다
  const c4=await ctxFor(width);const e=await c4.newPage();
  await e.goto(base+'/elementary4/index.html');await e.waitForSelector('#typeList .tree-unit-toggle',{timeout:60000});await e.click('.tree-unit-toggle >> nth=0');
  await e.waitForSelector('.selection-head .sv-open');
  assert.equal(await e.$eval('.sv-open b',x=>x.hidden),true,'테스트 문제은행 기록은 여기에 안 보임');
  // 2026-12-12: 4학년 은행은 lete-on 「학습지 구성」 화면(원본 0/1 + 유사문제 개수)이다. 원본 0 + 유사 2로 만든다.
  await pick(e,2);await e.selectOption('#compositionOriginalCount','0');await e.selectOption('#compositionSimilarCount','2');
  await e.click('#generateButton');await built(e);await toast(e,/내 문제지에 저장/);
  assert.equal(db.rows[0].bank,'elementary4');assert.equal(db.rows[0].recipe.v,2);
  assert.equal(db.rows[0].recipe.original,0);assert.equal(db.rows[0].recipe.similar,2);
  assert.ok(db.rows[0].question_count>=2&&db.rows[0].question_count<=4);assert.equal(db.rows[0].question_count,db.rows[0].recipe.questions.length);
  const e1=await prompts(e);
  await e.click('.toolbar-actions .sv-open');await e.waitForSelector('.sv-item');assert.equal(await e.$$eval('.sv-item',x=>x.length),1);
  await e.click('.sv-item [data-act="replay"]');await e.waitForFunction(()=>document.getElementById('svPanel').hidden);
  assert.deepEqual(await prompts(e),e1,'4학년 은행도 다시 보기는 같은 문제');
  assert.ok(await e.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'가로 넘침 없음(4학년) '+width);
  await c4.close();
}
// 로그인 정보가 없으면 계정에 요청하지 않고 이 기기에만 저장한다
db.rows=[];db.calls=[];
const cn=await ctxFor(1280,false);const n=await cn.newPage();
await n.goto(base+'/testbank/index.html');await n.waitForSelector('#typeList .tree-unit-toggle',{timeout:60000});
await n.click('.tree-unit-toggle >> nth=0');await pick(n,1);await n.selectOption('#perTypeCountSelect','0');await n.fill('#questionCountInput','1');await n.click('#generateButton');await built(n);await toast(n,/이 기기에 문제지를 저장/);
assert.equal(db.calls.length,0,'로그인 없이 서버 요청 없음');await cn.close();

assert.deepEqual(errs,[],'페이지 오류 없음');
await b.close();h.close();console.log('bank saved worksheets browser validation passed');
})().catch(e=>{console.error(e);process.exit(1);});
