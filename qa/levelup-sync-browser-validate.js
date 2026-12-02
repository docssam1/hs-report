// LEVEL UP 학습 기록의 계정 저장(Supabase 흉내): 정답 확인·힌트·풀이 보기·MISSION에서 고른 문제가 hs_levelup_progress에 올라가고,
// 다른 기기(새 브라우저)에서 같은 계정으로 열면 불러와 이어지는지, 연결이 안 될 때는 이 기기 기록으로 동작하다가 연결되면 올라가는지 확인한다.
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');const ROOT=path.resolve(__dirname,'..');
const T={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png'};
const NAME='이승우';
const OPEN=';(function(D){var F=["승급 복습강의","승급과정 문제은행","승급·편입 자료실"];F.forEach(function(f){D.archiveAccess[f]=["'+NAME+'"];});var q=(D.studentAccessProfiles||{})["'+NAME+'"];if(q){q.folders=(q.folders||[]).concat(F);}})(window.GFIELD_DATA);';
const srv=()=>new Promise(r=>{const s=http.createServer((q,res)=>{const pn=decodeURIComponent(new URL(q.url,'http://x').pathname);const f=path.resolve(ROOT,'.'+(pn.endsWith('/')?pn+'index.html':pn));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);}).listen(0,'127.0.0.1',()=>r(s));});
(async()=>{const h=await srv(),base='http://127.0.0.1:'+h.address().port;const b=await chromium.launch();const errs=[];
const db={rows:new Map(),down:false,posts:0};
async function ctxFor(signed){const ctx=await b.newContext({viewport:{width:1280,height:900}});
  await ctx.route(/youtube\.com|ytimg|api\.github\.com|fonts\.g/,r=>r.abort());
  await ctx.route(/supabase\.co/,async r=>{const q=r.request(),u=new URL(q.url()),m=q.method();const json=(st,body)=>r.fulfill({status:st,contentType:'application/json',body:JSON.stringify(body)});
    if(db.down)return r.abort();
    if(u.pathname==='/auth/v1/user')return json(200,{id:'user-1'});
    if(u.pathname==='/rest/v1/hs_accounts')return json(200,[{student:NAME,active:true}]);
    if(u.pathname==='/rest/v1/hs_levelup_progress'){
      assert.equal(q.headers().authorization,'Bearer test-access','학생 토큰');
      if(m==='POST'){db.posts++;const body=JSON.parse(q.postData());for(const row of [].concat(body)){assert.equal(row.student,NAME);assert.ok(!('owner_id' in row));assert.match(row.item_id,/^(walk:)?u\d+-[\w-]+$/);assert.ok(row.unit>=1);db.rows.set(row.item_id,row);}
        assert.match(u.search,/on_conflict=owner_id,item_id/);return r.fulfill({status:201,body:''});}
      return json(200,[...db.rows.values()]);}
    return json(404,{});});
  await ctx.route('**/data.js*',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text())+OPEN});});
  await ctx.addInitScript(([name,signed])=>{window.__GFIELD_ELEM4_FORCE__=true;try{localStorage.length}catch(e){return}localStorage.setItem('gfield_student',name);
    if(signed)localStorage.setItem('gfield_hs_student_session_v1',JSON.stringify({access_token:'test-access',refresh_token:'test-refresh',expires_at:Math.floor(Date.now()/1000)+86400,login_name:name}));},[NAME,signed]);
  ctx.on('page',p=>p.on('pageerror',e=>errs.push(String(e))));return ctx;}
const first=async p=>p.evaluate(()=>{const u=GFIELD_LEVELUP.merged;const sec=u[2].sections;return {c:sec.find(s=>s.kind==='concept').items[0].id,m:sec.find(s=>s.kind==='mission').items[0].id,m2:sec.find(s=>s.kind==='mission').items[1].id,sid:sec.find(s=>s.kind==='mission').id};});
// ---- 기기 A: 풀면 계정에 올라간다
const a=await ctxFor(true);const pa=await a.newPage();await pa.goto(base+'/levelup/index.html?unit=2');await pa.waitForSelector('.lv-card');
const ids=await first(pa);
await pa.fill('#card-'+ids.c+' input','0');await pa.click('#card-'+ids.c+' .lv-check button');
await pa.click('#card-'+ids.c+' [data-act="hint"]');
pa.once('dialog',d=>d.accept());await pa.click('#card-'+ids.m+' [data-act="walk"]');
await pa.waitForTimeout(1500);
assert.ok(db.rows.has(ids.c),'문제 기록이 계정에 올라감');assert.equal(db.rows.get(ids.c).data.wrong,true);assert.equal(db.rows.get(ids.c).data.hint,true);assert.ok(db.rows.get(ids.c).data.t>0);
assert.ok(db.rows.has(ids.m),'다 풀어보기 기록');assert.ok(db.rows.has('walk:'+ids.sid),'MISSION에서 고른 문제 기록');assert.deepEqual(db.rows.get('walk:'+ids.sid).data.ids,[ids.m]);
// ---- 기기 B: 같은 계정, 비어 있는 새 브라우저 → 불러와서 이어진다
const b2=await ctxFor(true);const pb=await b2.newPage();await pb.goto(base+'/levelup/index.html?unit=2');await pb.waitForSelector('.lv-card');
await pb.waitForFunction(id=>document.querySelector('#card-'+id+' header')&&/다시/.test(document.querySelector('#card-'+id+' header').textContent),ids.c,{timeout:15000});
assert.equal(await pb.$eval('#card-'+ids.m2+' [data-act="walk"]',e=>e.disabled),true,'다른 기기에서도 MISSION 한 쪽 한 문제 규칙이 이어짐');
assert.equal(await pb.$eval('#card-'+ids.m+' [data-act="walk"]',e=>e.disabled),false);
// ---- 연결이 안 될 때: 이 기기 기록으로 동작, 연결되면 계정으로 올라감
db.down=true;db.rows.clear();
const c=await ctxFor(true);const pc=await c.newPage();await pc.goto(base+'/levelup/index.html?unit=2');await pc.waitForSelector('.lv-card');
await pc.fill('#card-'+ids.c+' input','0');await pc.click('#card-'+ids.c+' .lv-check button');assert.match(await pc.innerText('#card-'+ids.c+' header'),/다시/);
await pc.waitForTimeout(800);assert.equal(db.rows.size,0);
db.down=false;await pc.reload();await pc.waitForSelector('.lv-card');await pc.waitForTimeout(1500);
assert.ok(db.rows.has(ids.c),'연결되면 이 기기 기록이 계정으로 올라감');
// ---- 로그인 정보가 없으면 서버 요청 없이 이 기기에만
db.rows.clear();const posts=db.posts;const n=await ctxFor(false);const pn=await n.newPage();await pn.goto(base+'/levelup/index.html?unit=2');await pn.waitForSelector('.lv-card');
await pn.fill('#card-'+ids.c+' input','0');await pn.click('#card-'+ids.c+' .lv-check button');await pn.waitForTimeout(900);assert.equal(db.posts,posts,'로그인 없이 저장 요청 없음');
assert.deepEqual(errs,[],'페이지 오류 없음');await b.close();h.close();console.log('PASS LEVEL UP 계정 저장·불러오기·합치기·연결 끊김 대응');
})().catch(e=>{console.error(e);process.exit(1);});
