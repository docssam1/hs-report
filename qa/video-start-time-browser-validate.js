// 학습영상 링크의 시작 위치(t=)가 재생 주소까지 유지되는지, 2월 3주차가 이번 주에 진행한 Algebra 두 영상을 보여 주고
// SEMI·리뷰·과제 영상은 그대로인지 확인한다. 유튜브 연결은 막고 주소만 본다.
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
require('./email-login-test-stub');
const {chromium}=require('playwright');const ROOT=path.resolve(__dirname,'..');
const T={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.json':'application/json'};
const srv=()=>new Promise(r=>{const s=http.createServer((q,res)=>{const pn=decodeURIComponent(new URL(q.url,'http://x').pathname);const f=path.resolve(ROOT,'.'+(pn.endsWith('/')?pn+'index.html':pn));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);}).listen(0,'127.0.0.1',()=>r(s));});
(async()=>{const h=await srv(),base='http://127.0.0.1:'+h.address().port;const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push(String(e)));
await p.route(/supabase\.co|\/functions\/v1|api\.github\.com|youtube\.com|ytimg/,r=>r.abort());
/* 3주차를 "이번 주"로 두고 본다(다음 주로 넘어가도 검사가 유지되도록) */
await p.route('**/data.js*',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text())+';window.GFIELD_DATA.febRoadmap.currentWeekId="feb-w03";'});});
await p.goto(base+'/index.html');await p.waitForFunction(()=>typeof enterAs==='function');
const times=await p.evaluate(()=>['https://youtu.be/abcdefghijk?si=x&t=848','https://youtu.be/abcdefghijk?t=848s','https://www.youtube.com/watch?v=abcdefghijk&t=14m8s','https://youtu.be/abcdefghijk?start=652','https://youtu.be/abcdefghijk?t=1h2m3s','https://youtu.be/abcdefghijk?si=t848','https://youtu.be/abcdefghijk','https://youtu.be/abcdefghijk?t=abc'].map(ytStart));
assert.deepEqual(times,[848,848,848,652,3723,0,0,0]);
assert.match(await p.evaluate(()=>vidEmbed('https://youtu.be/abcdefghijk?t=90')),/autoplay=1&rel=0&start=90$/);
assert.ok(!(await p.evaluate(()=>infoEmbed('https://youtu.be/abcdefghijk'))).includes('start='));
await p.evaluate(()=>{const v=document.getElementById('video-intro');if(v)v.style.display='none';enterAs('이승우',false)});await p.waitForTimeout(1500);
const read=scope=>p.$eval(scope,e=>[...e.querySelectorAll('.lnk.yt[data-embed]')].map(x=>{const line=x.closest('.nl-p,li,.nl-h');return{label:line?line.textContent.replace('▶ 영상 재생','').trim():'',src:x.dataset.embed};}));
const check=list=>{const by=s=>list.find(x=>x.label.startsWith(s));
  assert.match(by('(2) 거리·속력·시간').src,/embed\/TxEkE7zNu8I\?autoplay=1&rel=0&start=848$/);
  assert.match(by('(4) 수 배열 규칙').src,/embed\/NaSevfhXMHs\?autoplay=1&rel=0&start=652$/);
  assert.equal(list.filter(x=>/TxEkE7zNu8I/.test(x.src)).length,1,'단원 전체 영상 줄은 두 링크로 바뀜');
  assert.match(by('SEMI 테스트 영상').src,/W6GnRtzez24/);assert.match(by('리뷰 강의').src,/Ax0R3oKGz50/);assert.ok(list.some(x=>/U5Kk7reqz4Q/.test(x.src)),'과제 영상');
  assert.equal(list.length,5,JSON.stringify(list));};
await p.evaluate(()=>nav('home'));await p.waitForTimeout(600);check(await read('#home-card'));
await p.locator('#home-card .lnk.yt').first().click();await p.waitForTimeout(300);assert.match(await p.getAttribute('#home-iframe','src'),/start=848/);
await p.evaluate(()=>nav('roadmap'));await p.waitForTimeout(400);await p.click('#rm-tab-feb',{force:true});await p.waitForTimeout(600);await p.click('[data-feb-node="feb-w03"]',{force:true});await p.waitForTimeout(800);check(await read('#overlay'));
await p.locator('#overlay .lnk.yt').nth(1).click();await p.waitForTimeout(300);
assert.ok(await p.$$eval('#overlay iframe',e=>e.some(x=>/NaSevfhXMHs.*start=652/.test(x.getAttribute('src')||''))),'주차 창에서도 시작 위치 유지');
/* 다른 주차는 전과 같이 단원 학습영상 */
const w2=await p.evaluate(()=>{const n=GFIELD_ROADMAP_FEB.nodes.find(x=>x.id==='feb-w02');return n.lessons||null;});assert.equal(w2,null);
assert.deepEqual(errs,[]);await b.close();h.close();console.log('PASS 3주차 Algebra 두 영상(848초·652초부터), SEMI·리뷰·과제 그대로, 시작 시간 읽기');
})().catch(e=>{console.error('FAIL',e.stack.split('\n').slice(0,6).join('\n'));process.exit(1);});
