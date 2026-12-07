'use strict';
/* 성적 화면 → 권장 학습 위치·학습 포인트 → 유사문제 은행 연결을 회차별로 확인한다.
   가상 학생과 가상 성적만 쓰며 외부 쓰기는 모두 차단한다. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
require('./email-login-test-stub');
const {chromium}=require('playwright');

const root=path.resolve(__dirname,'..');
const student='중급회차검수학생';
const mockHtml=fs.readFileSync(path.join(root,'mock.html'),'utf8');
const practiceRounds=JSON.parse(/const MIDDLE_PRACTICE_ROUNDS=Object\.freeze\((\[[^\]]*\])\)/.exec(mockHtml)[1]);
const outputDir=process.env.GFIELD_MIDDLE_QA_DIR?path.resolve(process.env.GFIELD_MIDDLE_QA_DIR):'';
if(outputDir)fs.mkdirSync(outputDir,{recursive:true});
const actualData=fs.readFileSync(path.join(root,'data.js'),'utf8');
let granted=[];
/* 접근 범위를 새로 정한 학생(studentAccessProfiles)은 예전 승인 목록만으로 열리면 안 된다. null 이면 일반 학생 */
let restrictedProducts=null;
const dataBody=()=>actualData+`\n;(function(){var d=window.GFIELD_DATA,n=${JSON.stringify(student)};
  d.students.push(n);d.studentTypes=d.studentTypes||{};d.studentTypes[n]='offline';
  d.archiveProductAccess=d.archiveProductAccess||{};
  for(var r=1;r<=8;r++)d.archiveProductAccess['mock-mid-'+r]=[];
  ${JSON.stringify(granted)}.forEach(function(r){d.archiveProductAccess['mock-mid-'+r]=[n];});
  var p=${JSON.stringify(restrictedProducts)};
  if(p){d.studentAccessProfiles=d.studentAccessProfiles||{};d.studentAccessProfiles[n]={products:p,folders:['중급 모의고사'],attendance:[]};}})();`;
const wrongNos=[2,5,13];
const records=Array.from({length:8},(_,i)=>({student,round:String(i+1),
  ox:Array.from({length:30},(_,q)=>wrongNos.includes(q+1)?'X':'O').join(''),score:91.2,wrong:3,source:'online',updated_at:`2026-09-1${i}T00:00:00.000Z`}));
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost'),file=path.resolve(root,'.'+decodeURIComponent(url.pathname));
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return;}
  res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');
  if(url.pathname==='/data.js')return res.end(dataBody());
  fs.createReadStream(file).pipe(res);
});

(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base=`http://127.0.0.1:${server.address().port}`;
  const executablePath=process.env.GFIELD_QA_BROWSER_EXECUTABLE||'';
  const browser=await chromium.launch(executablePath?{executablePath}:{});
  const errors=[],writes=[],results={};
  try{
    const context=await browser.newContext({viewport:{width:1280,height:900}});
    await context.route(/^https?:\/\//,async route=>{
      const request=route.request(),url=new URL(request.url());
      if(url.pathname==='/rest/v1/mock_results'){
        if(request.method()!=='GET')writes.push(request.method()+' mock_results');
        return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(records)});
      }
      if(url.origin===base)return route.continue();
      if(!['GET','HEAD','OPTIONS'].includes(request.method()))writes.push(request.method()+' '+url.pathname);
      return route.abort();
    });
    const open=async url=>{
      const page=await context.newPage();page.on('pageerror',error=>errors.push(url+' :: '+error.message));
      await page.addInitScript(name=>localStorage.setItem('gfield_student',name),student);
      await page.goto(url);return page;
    };
    const report=async round=>{
      const page=await open(`${base}/mock.html?round=${round}&go=report&name=${encodeURIComponent(student)}`);
      await page.locator('.card',{hasText:'분석 결과'}).first().waitFor();
      return page;
    };
    for(let round=1;round<=8;round++){
      const ready=practiceRounds.includes(round);
      granted=[];
      let page=await report(round);
      assert.equal(await page.locator('.middle-study').count(),0,`${round}회: 회차 권한이 없으면 권장 학습 위치를 보이지 않는다`);
      assert.equal(await page.locator('a[href*="bank=middle'+round+'"]').count(),0,`${round}회: 권한 없는 은행 링크 없음`);
      await page.close();
      granted=[round];
      page=await report(round);
      if(!ready){
        assert.equal(await page.locator('.middle-study').count(),0,`${round}회: 승인 전 초안 회차는 권한이 있어도 연결하지 않는다`);
        assert.equal(await page.locator('a[href*="bank=middle'+round+'"]').count(),0);
        results[round]='locked';await page.close();continue;
      }
      const links=await page.locator('.middle-study a').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href')));
      assert.deepEqual(links.map(href=>new URL(href,base+'/').searchParams.get('gens')),
        wrongNos.map(no=>`mid${round}-q${String(no).padStart(2,'0')}`),`${round}회: 오답마다 원문별 연결`);
      assert.equal(await page.locator('.middle-study',{hasText:'학습 포인트'}).count(),mockHtml.includes(`bank/middle${round}-learning-map.js`)?3:0,`${round}회: 학습 포인트는 승인된 학습 지도가 있는 회차만`);
      const multi=page.locator('.middle-review-practice a',{hasText:'오답 3유형 · 유사문제 9문항'});
      assert.equal(await multi.count(),1,`${round}회: 오답 묶음 연결`);
      const multiUrl=new URL(await multi.getAttribute('href'),base+'/');
      assert.equal(multiUrl.searchParams.get('bank'),'middle'+round);
      assert.equal(multiUrl.searchParams.get('view'),'mixed');
      assert.equal(multiUrl.searchParams.get('layout'),'compact');
      await page.setViewportSize({width:390,height:844});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${round}회: 390px 가로 넘침 없음`);
      if(outputDir)await page.screenshot({path:path.join(outputDir,`middle${round}-report-mobile.png`),fullPage:true});
      for(const [href,expected] of [[multiUrl.href,[1,2,3].flatMap(v=>wrongNos.map(no=>`mid${round}-q${String(no).padStart(2,'0')}-v${v}`))],
        [new URL(links[0],base+'/').href,[1,2,3].map(v=>`mid${round}-q02-v${v}`)]]){
        const bank=await open(href);
        await bank.waitForFunction(()=>document.querySelector('#final1Worksheet #btnPrint')?.disabled===false);
        assert.deepEqual(await bank.locator('#final1Worksheet .qcard .fixed-item[data-item-id]').evaluateAll(items=>items.map(item=>item.dataset.itemId)),expected,`${round}회: 은행 문항`);
        assert.equal(await bank.locator('#final1Worksheet [data-answer-id]').count(),expected.length,`${round}회: 답안 수`);
        if(outputDir&&expected.length===9)await bank.screenshot({path:path.join(outputDir,`middle${round}-practice.png`),fullPage:true});
        await bank.close();
      }
      results[round]='linked';await page.close();
    }
    /* 예전 승인 목록에는 있어도 새 접근 범위에 없으면 7회 성적과 유사문제 링크가 열리지 않는다 */
    granted=[7];restrictedProducts=[];
    let blocked=await open(`${base}/mock.html?round=7&go=report&name=${encodeURIComponent(student)}`);
    await blocked.waitForLoadState('load');await blocked.waitForTimeout(2500);
    assert.equal(await blocked.locator('.middle-study').count(),0,'접근 범위 밖: 권장 학습 위치 없음');
    assert.equal(await blocked.locator('a[href*="bank=middle7"]').count(),0,'접근 범위 밖: 은행 링크 없음');
    await blocked.close();
    restrictedProducts=['mock-mid-7'];
    const scoped=await report(7);
    assert.equal(await scoped.locator('.middle-study a').count(),3,'접근 범위에 있으면 연결');
    await scoped.close();
    restrictedProducts=null;
    assert.deepEqual(errors,[]);
    assert.deepEqual(writes,[]);
    console.log(JSON.stringify({pass:true,practiceRounds,results,externalWrites:writes.length,browserErrors:errors.length}));
  }finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
