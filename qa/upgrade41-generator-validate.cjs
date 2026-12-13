'use strict';
// 승급과정 4-1 유사문제 생성기 검사: ① 48개 조합마다 수백 문제를 만들어 검산 불일치·중복·표기 오류가 없는지,
// ② 같은 생성 번호가 같은 문제를 만드는지, ③ 이어 붙인 수·자리 조건 개수·수 카드·단위 개수·단위 환산과 3단원 새 유형은 문제 글에서 정답을 다시 계산한다.
const assert=require('node:assert/strict'),path=require('node:path');
const G=require(path.join(__dirname,'..','upgrade-bank','generators.js'));
const data=require(path.join(__dirname,'..','upgrade-bank','data','upgrade41.json'));
const ruleSources=data.sources.filter(s=>!s.engine);   // 문제은행 유형(engine)은 upgrade41-unit-test-validate.cjs가 검사한다
assert.equal(ruleSources.length,24);assert.deepEqual(G.sources.slice().sort(),ruleSources.map(s=>s.id).sort());assert.deepEqual(G.levels,['lower','same','higher']);
let total=0,mismatches=0,rechecked=0;
const N2=n=>n.toLocaleString('en-US');
const UNIT={'1조':1e12,'1000억':1e11,'100억':1e10,'10억':1e9,'1억':1e8,'1000만':1e7,'100만':1e6,'10만':1e5,'1만':1e4,'1000':1000,'100':100,'10':10,'1':1};
const permsDesc=cards=>{const seen=new Set();const rec=(rest,cur)=>{if(!rest.length){if(cur[0]!==0)seen.add(cur.join(''));return;}rest.forEach((d,i)=>{if(rest.indexOf(d)!==i)return;rec(rest.filter((_,j)=>j!==i),cur.concat(d));});};rec(cards.slice().sort((a,b)=>a-b),[]);return [...seen].sort().reverse();};
for(const src of G.sources)for(const lv of G.levels){
  const R=G.makeRng(31+total),seen={};let n=0;
  for(let i=0;i<150;i++){
    let it;try{it=G.generateOne(src,lv,R,seen);}catch(e){assert.ok(e.exhausted,'생성 오류 '+src+' '+lv+': '+e.message);break;}
    n++;total++;mismatches+=it.mismatches;
    assert.ok(it.text.length>20&&it.answer&&it.steps.length>=3,src+lv);
    assert.ok(!/은\(는\)|과\(와\)|이\(가\)|undefined|NaN|Infinity/.test(it.text+it.steps.join(' ')),'표기 '+it.text);
    assert.ok(!it.text.includes('정답'));
    // 문제 글에서 정답을 다시 계산
    let t=it.text;
    if(src==='u1-3-q1'||src==='u3-34-q10'){const k=Number(/(\d+)자리 수를 만든/.exec(t)[1]);let s='';for(let x=1;s.length<k+10;x++)s+=x;assert.equal(s.slice(0,k).slice(-3),it.answer);rechecked++;}
    else if(src==='u1-3-q2'){const m=/^(\d+)보다 크고 (\d+)보다 작은/.exec(t),a=+m[1],b=+m[2];const gt=t.includes('일의 자리 수가 십의 자리 수보다 큰'),lt=t.includes('일의 자리 수가 십의 자리 수보다 작은');let c=0;for(let x=a+1;x<b;x++){const tt=Math.floor(x/10)%10,h=Math.floor(x/100)%10,o=x%10;if(tt===h&&(!gt&&!lt||gt&&o>tt||lt&&o<tt))c++;}assert.equal(String(c),it.answer);rechecked++;}
    else if(src==='u1-3-q3'){const k=+/(\d+)번째로 큰 수/.exec(t)[1],cards=t.split('\n').pop().trim().split(/\s+/).map(Number);assert.equal(permsDesc(cards.flatMap(d=>[d,d]))[k-1],it.answer);rechecked++;}
    else if(src==='u1-1-q1'){const m=/^(\d+)(?:은|는) (.+)인 수입니다\./.exec(t);let known=0,hid=0;m[2].split(', ').forEach(part=>{const mm=/^(\S+?)(?:이|가) (\(\s*\)|\d+)개$/.exec(part);const u=UNIT[mm[1]];if(mm[2].startsWith('('))hid=u;else known+=u*Number(mm[2]);});assert.equal(String((Number(m[1])-known)/hid),it.answer);rechecked++;}
    else if(src==='u1-1-q2'){const m=/약 (\d+)m를 갑니다\. (\d+)초 동안.*숫자 (\d)(?:이|가) 나타내는 값(을 모두 더하면|은)/.exec(t);const km=m[1]*m[2]/1000,s=String(km);let vals=[];for(let x=0;x<s.length;x++)if(s[x]===m[3])vals.push(Number(m[3])*Math.pow(10,s.length-1-x));const exp=m[4].includes('모두')?vals.reduce((x,y)=>x+y,0):vals[0];assert.equal(String(exp),it.answer);rechecked++;}
    else if(src==='u3-12-q2'){const m=/(\d+)원씩 수고비.*?(\d+)원씩 물어내야.*?모두 (\d+)개였는데.*?(\d+)개를 깼다/.exec(t);const [a,b,N,k]=m.slice(1).map(Number);assert.equal(N2(a*(N-k)-b*k)+'원',it.answer);rechecked++;}
    else if(src==='u3-12-q7'){const m=/어떤 수(에|에서) (\d+)(?:을|를) (?:더한|뺀) 다음 (\d+)(?:을|를) 곱해야/.exec(t),a=+m[2],mm=+m[3],plus=m[1]==='에';let x;
      if(t.includes('나누었더니')){const w=/몫이 (\d+), 나머지가 (\d+)/.exec(t);x=(+w[1])*mm+(+w[2])-a;}else{const v=+/곱하였더니 ([\d,]+)(?:이|가) 되었/.exec(t)[1].replace(/,/g,"");x=v/mm+(plus?a:-a);}
      assert.equal(N2((plus?x+a:x-a)*mm),it.answer);rechecked++;}
    else if(src==='u3-12-q8'){const m=/길이가 (\d+)cm인 색 테이프 (\d+)장.*?전체의 길이가 (?:(\d+)m )?(\d+)cm일/.exec(t);const L=+m[1],n=+m[2],T=(+(m[3]||0))*100+(+m[4]);assert.equal(((L*n-T)/(n-1))+'cm',it.answer);rechecked++;}
    else if(src==='u3-12-q3'){let T;
      if(/길이가 (\d+)m인 터널을 완전히 통과하는 데 (\d+)초, 길이가/.test(t)){const [L1,t1,L2,t2]=/길이가 (\d+)m인 터널을 완전히 통과하는 데 (\d+)초, 길이가 (\d+)m인 터널을 완전히 통과하는 데 (\d+)초/.exec(t).slice(1).map(Number);T=(L2*t1-L1*t2)/(t2-t1);}
      else{const m=/길이가 (\d+)m인 터널.*?1초에 (\d+)(m|cm)씩.*?(\d+)초가 걸렸다면/.exec(t);T=(+m[2])*(+m[4])/(m[3]==='cm'?100:1)-(+m[1]);}
      assert.ok(Number.isInteger(T)&&T>0,t);assert.equal(T+'m',it.answer);rechecked++;}
    else if(src==='u3-12-q4'){const m=/모든 자리의 숫자가 (\d)인 (\d+)자리 수에 (\d+)[을를] 곱하여/.exec(t);
      const sum=[...String(BigInt(m[1].repeat(+m[2]))*BigInt(m[3]))].reduce((s,c)=>s+ +c,0);assert.equal(String(sum),it.answer,t);rechecked++;}
    else if(src==='u3-12-q5'){const terms=t.split('\n')[1].split(' × ').map(x=>x.split('^').map(BigInt));
      const mod=(b,e)=>{let r=1n;b%=10n;while(e){if(e&1n)r=r*b%10n;b=b*b%10n;e>>=1n;}return r;};
      assert.equal(String(terms.reduce((p,[b,e])=>p*mod(b,e)%10n,1n)),it.answer,t);assert.equal((it.html.match(/<sup>/g)||[]).length,terms.length);rechecked++;}
    else if(src==='u3-12-q6'){const cards=/수 카드 ([\d, ]+)[을를] 모두/.exec(t)[1].split(', ').join(''),L={'두':2,'세':3},[,A,B]=/사용하여 (두|세) 자리 수와 (두|세) 자리 수의/.exec(t);
      let hi=0,lo=Infinity;const own=new Set(cards);
      for(let x=10**(L[A]-1);x<10**L[A];x++){const sx=String(x);if(new Set(sx).size!==sx.length||![...sx].every(c=>own.has(c)))continue;
        for(let y=10**(L[B]-1);y<10**L[B];y++){if([...(sx+y)].sort().join('')!==cards)continue;hi=Math.max(hi,x*y);lo=Math.min(lo,x*y);}}
      assert.ok(cards.includes('0'));assert.equal((hi-lo).toLocaleString('en-US'),it.answer,t);rechecked++;}
    else if(src==='u3-34-q4'){const m=/\n㉠ × ㉡ = ([\d,]+), ㉡ ÷ ㉢ = (\d+), ㉡ × ㉣ = ([\d,]+)$/.exec(t),[P,k,Q]=m.slice(1).map(v=>+v.replace(/,/g,''));
      const sols=new Set();for(let b=1;b<=Math.min(P,Q);b++)for(const [a,c,d]of[[P/b,b/k,Q/b]])if([a,c,d].every(Number.isInteger))sols.add(a*b*c*d);
      assert.equal(sols.size,1,'곱이 하나로 정해지지 않음 '+t);assert.equal([...sols][0].toLocaleString('en-US'),it.answer,t);rechecked++;}
    else if(src==='u3-34-q3'){const lines=t.split('\n').slice(1),m=/^- (\d+)보다 크고 (\d+)보다 작은 세 자리 수입니다\.$/.exec(lines[0]),d=+/^- (\d+)(?:으로|로) 나누었을 때 몫과 나머지가 같습니다\.$/.exec(lines[1])[1];
      const place={백:100,십:10,일:1},conds=lines.slice(2).map(s=>/^- (.)의 자리 숫자가 (.)의 자리 숫자보다 (작|큽)/.exec(s).slice(1));assert.ok(conds.length>=1,t);
      const sols=[];for(let n=100;n<1000;n++){if(!(n>+m[1]&&n<+m[2]&&Math.floor(n/d)===n%d))continue;
        if(conds.every(([a,b,w])=>{const x=Math.floor(n/place[a])%10,y=Math.floor(n/place[b])%10;return w==='작'?x<y:x>y;}))sols.push(String(n));}
      assert.deepEqual(sols,[it.answer],'조건을 만족하는 수가 하나가 아님 '+t);
      assert.equal((it.html.match(/<li>/g)||[]).length,lines.length);rechecked++;}
    else if(src==='u3-34-q6'){const rows=t.split('\n').slice(1),[sx,sy]=rows[0].split(' × '),parts=rows.slice(1,-1),total=rows[rows.length-1];
      const re=s=>new RegExp('^'+s.replace(/□/g,'\\d')+'$'),all=s=>{const a=[];for(let v=Math.pow(10,s.length-1);v<Math.pow(10,s.length);v++)if(re(s).test(String(v)))a.push(v);return a;};
      const xs=all(sx),ys=all(sy),px=parts.map(re),tr=re(total),sols=[];
      for(const x of xs)for(const y of ys){const d=String(y).split('').reverse().map(Number);if(d.length===px.length&&px.every((r,i)=>r.test(String(x*d[i])))&&tr.test(String(x*y)))sols.push(x+' × '+y+' = '+x*y);}
      assert.deepEqual(sols,[it.answer],'세로셈 해가 하나가 아님 '+t);
      // 그림(SVG)의 숫자·빈칸 수가 문제 글과 같은지
      assert.equal((it.html.match(/<rect /g)||[]).length,(rows.join('').match(/□/g)||[]).length);
      assert.equal([...it.html.matchAll(/<text [^>]*>(\d)<\/text>/g)].map(m=>m[1]).join(''),rows.join('').replace(/[^\d]/g,''));rechecked++;}
    else if(src==='u3-34-q8'){const seg={};for(const m of it.html.matchAll(/data-seg="(\w\w)" x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g)){seg[m[1][0]]=[+m[2],+m[3]];seg[m[1][1]]=[+m[4],+m[5]];}
      const ang=(v,p,q)=>{const a=[seg[p][0]-seg[v][0],seg[p][1]-seg[v][1]],b=[seg[q][0]-seg[v][0],seg[q][1]-seg[v][1]];return Math.acos((a[0]*b[0]+a[1]*b[1])/Math.hypot(...a)/Math.hypot(...b))*180/Math.PI;};
      const mark=Object.fromEntries([...it.html.matchAll(/data-mark="(\w)"[^>]*>([^<]+)<\/text>/g)].map(m=>[m[1],m[2]]));
      const real={a:ang('A','B','O'),d:ang('D','C','O'),b:ang('B','C','O'),c:ang('C','B','O'),x:ang('O','A','D')};
      let unknown=0;for(const k of Object.keys(real)){if(mark[k]==='㉠'){unknown++;assert.ok(Math.abs(real[k]-parseInt(it.answer,10))<0.2,'㉠ '+k+' '+real[k]+' '+it.answer);}else assert.ok(Math.abs(real[k]-parseInt(mark[k],10))<0.2,'그림 각 '+k+' '+real[k]+' '+mark[k]);}
      assert.equal(unknown,1);
      // 접은 그림: 접기 전 모서리(P, Q)는 아랫변의 연장선 위에 있고, 접은 각과 길이가 같다
      assert.ok(Math.abs(seg.P[1]-seg.B[1])<0.05&&Math.abs(seg.Q[1]-seg.C[1])<0.05);assert.ok(Math.abs(ang('A','P','B')-real.a)<0.2&&Math.abs(ang('D','Q','C')-real.d)<0.2);
      const len=(p,q)=>Math.hypot(seg[p][0]-seg[q][0],seg[p][1]-seg[q][1]);assert.ok(Math.abs(len('B','P')-len('B','O'))<0.1&&Math.abs(len('C','Q')-len('C','O'))<0.1);rechecked++;}
    else if(src==='u3-34-q1'){const q=+/몫은 (\d+)입니다/.exec(t)[1],ex=t.split('\n').pop(),w=/^(\S+) ÷ (\d+)$/.exec(ex);const ok=[];for(let d=1;d<=9;d++)if(Math.floor(Number(w[1].replace('□',d))/Number(w[2]))===q)ok.push(d);assert.equal(ok.join(', '),it.answer);rechecked++;}
    else if(src==='u3-34-q2'){const cards=/수 카드 ([\d, ]+) 중에서/.exec(t)[1].split(', ').map(Number),m=/(\d+)(?:으로|로) 나누었을 때 몫이 (\d+)이고 나머지가 (있는|(\d+)보다 큰)/.exec(t),d=+m[1],q=+m[2],lim=m[4]===undefined?0:+m[4];
      const set=new Set();cards.forEach((x,i)=>cards.forEach((y,j)=>cards.forEach((z,k)=>{if(i!==j&&j!==k&&i!==k&&x)set.add(x*100+y*10+z);})));let c=0;set.forEach(v=>{if(Math.floor(v/d)===q&&v%d>lim)c++;});assert.equal(c+'개',it.answer);rechecked++;}
    else if(src==='u3-34-q5'){const m=/= (\d+) … (\d+)$/.exec(t),q=+m[1],r=+m[2],four=t.includes('네 자리'),lo=four?1000:100,hi=four?9999:999;let c=0;for(let b=r+1;q*b+r<=hi;b++)if(q*b+r>=lo)c++;assert.equal(c+'개',it.answer);rechecked++;}
  }
  assert.ok(n>=60,`${src} ${lv}: 서로 다른 문제 ${n}개`);
}
assert.equal(mismatches,0,'검산이 어긋난 후보가 있었음(버려졌지만 생성기를 점검해야 함)');
// 같은 번호 → 같은 문제, 다른 번호 → 다른 문제
const rq=G.sources.flatMap(s=>G.levels.map(l=>({source:s,level:l,count:2})));
const a=G.generateSet(rq,123456).map(x=>x.text),b=G.generateSet(rq,123456).map(x=>x.text),c=G.generateSet(rq,654321).map(x=>x.text);
assert.deepEqual(a,b);assert.notDeepEqual(a,c);assert.equal(new Set(a).size,a.length,'한 번의 생성 안에서 같은 문제 없음');
// 범위가 좁은 조합은 부족분을 알려 준다
const small=G.generateSet([{source:'u1-3-q5',level:'lower',count:500}],1);assert.ok(small.short.length===1&&small.length<500);
console.log(JSON.stringify({pass:true,generated:total,recomputedFromText:rechecked,mismatchCandidates:mismatches,combos:G.sources.length*3}));
