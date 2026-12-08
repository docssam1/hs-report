// 4-1 실력 3단원 곱셈과 나눗셈 확인학습 1~49번: 원문·답지 대조와 독립 계산(전수 탐색)이 끝난 문항만 등록한다.
// 11번·16번은 답지가 「문제 교체」로 본책과 다른 문제라서 등록하지 않았다.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1"),engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===3);
  if(!unit||!engine)return;
  /* 조사: 수를 읽을 때 받침 유무(0·1·3·6·7·8은 받침 있음) */
  const fin=n=>"013678".includes(String(Math.abs(n)%10)),I=n=>fin(n)?"이":"가",E=n=>fin(n)?"을":"를",N=n=>fin(n)?"은":"는",G=n=>fin(n)?"과":"와",RO=n=>"036".includes(String(Math.abs(n)%10))?"으로":"로";
  const S=(...a)=>a.join(" ");
  const mins=t=>`${Math.floor(t/60)}분 ${t%60}초`;
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  /* 그림 안 글자는 stroke 없이 직접 적고, 폭이 필요한 글자는 textLength로 고정해 겹치지 않게 한다 */
  const T=(x,y,s,o={})=>`<text x='${x}' y='${y}' font-size='${o.fs||14}' text-anchor='${o.a||"start"}' font-weight='400' fill='#222' stroke='none'${o.len?` textLength='${o.len}' lengthAdjust='spacingAndGlyphs'`:""}>${s}</text>`;
  const SVG=(w,h,label,body,max)=>`<svg viewBox='0 0 ${w} ${h}' role='img' aria-label='${label}' style='display:block;width:min(100%,${max||w}px);height:auto;margin:8px auto'>${body}</svg>`;
  const tw=(s,fs)=>{let w=0;for(const ch of s)w+=/[0-9]/.test(ch)?.56:ch==="×"?.62:ch==="·"?.34:/[()]/.test(ch)?.36:.5;return Math.round(w*fs);};
  const brace=(x1,x2,y)=>{const m=(x1+x2)/2;return `<path d='M${x1} ${y+5}Q${x1} ${y} ${x1+8} ${y}H${m-6}Q${m} ${y} ${m} ${y-4}Q${m} ${y} ${m+6} ${y}H${x2-8}Q${x2} ${y} ${x2} ${y+5}' fill='none' stroke='#222' stroke-width='1'/>`;};
  const card=n=>`<span style='display:inline-block;border:1px solid #333;padding:0 7px;margin:0 3px;line-height:1.5'>${n}</span>`;
  const cardsRow=a=>`<div style='text-align:center;margin-top:6px'>${a.map(card).join("")}</div>`;
  const cardsInline=a=>a.map(card).join(", ");
  const tdh="border:1px solid #444;padding:4px 12px;background:#e6e6e6;font-weight:600",td="border:1px solid #444;padding:4px 12px";
  const table=(rows,headRow=true)=>`<table style='border-collapse:collapse;text-align:center;font-size:14px;margin:6px auto'>${rows.map((r,i)=>`<tr>${r.map((c,j)=>`<${(headRow&&i===0)||j===0?"th":"td"} style='${(headRow&&i===0)||j===0?tdh:td}'>${c}</${(headRow&&i===0)||j===0?"th":"td"}>`).join("")}</tr>`).join("")}</table>`;
  /* 반복 곱 그림(몇 번 곱했는지 괄호로 표시) */
  const unitCycle=d=>{const out=[];let u=d%10;do{out.push(u);u=(u*d)%10;}while(u!==d%10);return out;};
  const nth=(cycle,n)=>cycle[(n-1)%cycle.length];
  const cycleText=(d,n)=>{const c=unitCycle(d),L=c.length;if(L===1)return {c,text:`${d}${E(d)} 여러 번 곱하면 일의 자리의 수는 늘 ${c[0]}입니다.`,pos:0,unit:c[0]};const q=Math.floor(n/L),r=n%L;return {c,pos:r||L,unit:nth(c,n),text:`${d}${E(d)} 거듭 곱하면 일의 자리의 수는 ${c.join(", ")}${c.length===2?"이":"이"} 되풀이됩니다. ${n}번 곱하면 ${n}÷${L}=${q}…${r}이므로 ${r?`${r}번째`:`${L}번째`}인 ${nth(c,n)}입니다.`};};
  const data=[];
  const add=o=>data.push(o);
  const K1=42,K2=43,K3=44,K4=45,K5=48,K6=49,K7=50;
  /* 1번 */
  add({n:1,name:"몇백×몇백을 100씩 묶어 계산하기",page:103,keyPage:K1,variants:[{a:3,b:6},{a:4,b:5},{a:7,b:8},{a:9,b:6}],make:({a,b})=>{
    const A=a*100,B=b*100,row=(l,r)=>`<span>${l}</span><span>${r}</span>`;
    const grid=rows=>`<div style='display:grid;grid-template-columns:max-content 1fr;column-gap:.5em;margin:4px 0 4px 1em'>${rows.map(([l,r])=>row(l,r)).join("")}</div>`;
    return {prompt:`□ 안에 알맞은 수를 써넣어라.${grid([[`(1) ${A}×${B}`,`= ${A}×${b}×□`],["",`= ${A*b}×□`],["","= □"]])}${grid([[`(2) ${A}×${B}`,`= ${a}×□×${b}×□`],["",`= ${a}×${b}×□×□`],["",`= ${a*b}×□`],["","= □"]])}`,
      answer:`(1) 100, 100, ${A*B}, (2) 100, 100, 100, 100, 10000, ${A*B}`,
      solution:S(`구하는 것은 □ 안에 알맞은 수입니다.`,`${B}은 ${b}×100이므로 ${A}×${B}=${A}×${b}×100입니다.`,`${A}×${b}=${A*b}이므로 ${A*b}×100입니다.`,`${A*b}×100=${A*B}이므로 (1)의 □는 차례로 100, 100, ${A*B}입니다.`,`${A}은 ${a}×100이고 ${B}은 ${b}×100이므로 ${A}×${B}=${a}×100×${b}×100입니다.`,`곱셈은 순서를 바꾸어도 결과가 같으므로 ${a}×${b}×100×100입니다.`,`${a}×${b}=${a*b}이고 100×100=10000이므로 ${a*b}×10000=${A*B}입니다.`,`따라서 (2)의 □는 차례로 100, 100, 100, 100, 10000, ${A*B}입니다.`)};}});
  /* 2번: 세로셈 */
  const vcalc=(a,b,mode,y0)=>{
    const ones=b%10,tens=Math.floor(b/10),p1=a*ones,p2=a*tens,tot=a*b,cx=c=>64+c*17;
    const digits=(str,rightCol,y)=>[...str].map((d,i)=>T(cx(rightCol-str.length+1+i),y,d,{fs:16,a:"middle"})).join("");
    const labelAt=(y,blank,text)=>blank?`${T(168,y,"…(",{fs:15})}${T(250,y,")",{fs:15})}`:T(168,y,`…(${text})`,{fs:15});
    return `${digits(String(a),5,y0+14)}${T(cx(3),y0+37,"×",{fs:16,a:"middle"})}${digits(String(b),5,y0+37)}<line x1='${cx(1)-8}' y1='${y0+45}' x2='${cx(5)+10}' y2='${y0+45}' stroke='#222' stroke-width='1'/>${digits(String(p1),5,y0+65)}${digits(String(p2),4,y0+87)}<line x1='${cx(1)-8}' y1='${y0+95}' x2='${cx(5)+10}' y2='${y0+95}' stroke='#222' stroke-width='1'/>${digits(String(tot),5,y0+117)}${labelAt(y0+65,mode[0],`${a}×${ones}`)}${labelAt(y0+87,mode[1],`${a}×${tens*10}`)}${labelAt(y0+117,mode[2],`${a}×${b}`)}`;
  };
  add({n:2,name:"세로셈의 부분곱을 곱셈식으로 나타내기",page:103,keyPage:K1,variants:[{a1:863,b1:47,a2:736,b2:65},{a1:927,b1:58,a2:648,b2:73},{a1:758,b1:69,a2:592,b2:84},{a1:845,b1:36,a2:674,b2:92}],make:({a1,b1,a2,b2})=>{
    const body=`${T(8,28,"(1)",{fs:15})}${vcalc(a1,b1,[true,true,false],0)}${T(8,178,"(2)",{fs:15})}${vcalc(a2,b2,[true,false,true],150)}`;
    const o1=b1%10,t1=Math.floor(b1/10)*10,o2=b2%10,t2=Math.floor(b2/10)*10;
    return {prompt:`다음 ( ) 안에 알맞은 곱셈식을 써넣어라.${SVG(290,285,`(1) ${a1}×${b1}의 세로셈에서 부분곱 두 개의 곱셈식을 쓰는 빈칸과, (2) ${a2}×${b2}의 세로셈에서 첫째 부분곱과 곱의 곱셈식을 쓰는 빈칸`,body,300)}`,
      answer:`(1) ${a1}×${o1}, ${a1}×${t1}, (2) ${a2}×${o2}, ${a2}×${b2}`,
      solution:S(`구하는 것은 ( ) 안에 알맞은 곱셈식입니다.`,`(1) 곱하는 수 ${b1}의 일의 자리 ${o1}${E(o1)} 곱한 값 ${a1*o1}${N(a1*o1)} ${a1}×${o1}입니다.`,`십의 자리 ${t1/10}${E(t1/10)} 곱한 값은 실제로는 ${t1}${E(t1)} 곱한 것이므로 ${a1}×${t1}=${a1*t1}이고, 세로셈에는 일의 자리의 0을 쓰지 않고 ${a1*t1/10}${RO(a1*t1/10)} 적습니다.`,`(2) 곱하는 수 ${b2}의 일의 자리 ${o2}${E(o2)} 곱한 값 ${a2*o2}${N(a2*o2)} ${a2}×${o2}입니다.`,`맨 아래 ${a2*b2}${N(a2*b2)} ${a2}×${b2}의 값입니다.`,`따라서 (1)은 ${a1}×${o1}, ${a1}×${t1}이고 (2)는 ${a2}×${o2}, ${a2}×${b2}입니다.`)};}});
  /* 3번 */
  add({n:3,name:"곱의 크기를 비교하여 기호 쓰기",page:103,keyPage:K1,variants:[{p:[[6824,15],[772,96],[1790,43],[975,81]]},{p:[[5413,24],[836,87],[2160,58],[1275,72]]},{p:[[7358,12],[695,94],[1840,47],[824,78]]},{p:[[4960,18],[918,99],[1385,51],[2090,36]]}],make:({p})=>{
    const sym="㉠㉡㉢㉣",prods=p.map(([a,b])=>a*b),order=[0,1,2,3].sort((i,j)=>prods[j]-prods[i]),ans=order.map(i=>sym[i]);
    return {prompt:`계산 결과가 큰 것부터 차례로 기호를 써라.<div style='text-align:center;margin-top:4px'>${sym[0]} ${p[0][0]}×${p[0][1]}　${sym[1]} ${p[1][0]}×${p[1][1]}</div><div style='text-align:center'>${sym[2]} ${p[2][0]}×${p[2][1]}　${sym[3]} ${p[3][0]}×${p[3][1]}</div>`,
      answer:ans.join(", "),
      solution:S(`구하는 것은 계산 결과가 큰 것부터 차례로 쓴 기호입니다.`,...p.map(([a,b],i)=>`${sym[i]} ${a}×${b}=${prods[i]}입니다.`),`${order.map(i=>prods[i]).join(" > ")}이므로 큰 것부터 차례로 쓰면 ${ans.join(", ")}입니다.`)};}});
  /* 4번 */
  add({n:4,name:"곱 사이에 들어갈 자연수의 개수",page:103,keyPage:K1,variants:[{a:235,b:45,c:14,d:23,e:38},{a:168,b:36,c:12,d:25,e:27},{a:245,b:52,c:16,d:21,e:39},{a:312,b:28,c:18,d:19,e:27}],make:({a,b,c,d,e})=>{
    const lo=a*b,hi=c*d*e;
    return {prompt:`다음 식의 □에 알맞은 자연수는 모두 몇 개인가?<div style='text-align:center;margin-top:6px'>${a}×${b} &lt; □ &lt; ${c}×${d}×${e}</div>`,answer:`${hi-lo-1}개`,
      solution:S(`구하는 것은 □에 알맞은 자연수의 개수입니다.`,`${a}×${b}=${lo}입니다.`,`${c}×${d}×${e}=${hi}입니다.`,`□는 ${lo}보다 크고 ${hi}보다 작은 자연수입니다.`,`${lo+1}부터 ${hi-1}까지의 자연수이므로 ${hi-1}−${lo+1}+1=${hi-lo-1}(개)입니다.`,`따라서 □에 알맞은 자연수는 모두 ${hi-lo-1}개입니다.`)};}});
  /* 5~8번 */
  add({n:5,name:"하루 24시간을 이용한 생산량",page:103,keyPage:K1,variants:[{per:865,days:3},{per:728,days:4},{per:546,days:5},{per:917,days:2}],make:({per,days})=>{
    return {prompt:`한 시간에 유리병을 ${per}개씩 생산하는 공장이 있다. 이 공장에서 ${days}일 동안 쉬지 않고 유리병을 생산했다. 생산한 유리병은 모두 몇 개인가?`,answer:`${per*24*days}개`,
      solution:S(`구하는 것은 ${days}일 동안 생산한 유리병의 수입니다.`,`하루는 24시간이므로 ${days}일은 24×${days}=${24*days}(시간)입니다.`,`따라서 생산한 유리병은 ${per}×${24*days}=${per*24*days}(개)입니다.`)};}});
  add({n:6,name:"학생 수·날수를 곱해 마신 우유의 양",page:103,keyPage:K1,variants:[{s:28,m:250,d:5},{s:32,m:180,d:6},{s:25,m:240,d:7},{s:36,m:225,d:4}],make:({s,m,d})=>{
    return {prompt:`예진이네 반 학생 ${s}명은 매일 우유를 각각 ${m}mL씩 마신다. 예진이네 반 학생들이 ${d}일 동안 마시는 우유는 모두 몇 mL인가?`,answer:`${s*m*d}mL`,
      solution:S(`구하는 것은 ${d}일 동안 학생들이 마시는 우유의 양입니다.`,`하루에 마시는 우유는 ${m}×${s}=${m*s}(mL)입니다.`,`따라서 ${d}일 동안 마시는 우유는 ${m*s}×${d}=${m*s*d}(mL)입니다.`)};}});
  add({n:7,name:"더 넣은 양까지 합한 요구르트의 양",page:103,keyPage:K1,variants:[{t:5000,a:100,u:2000,e:30},{t:4000,a:150,u:1500,e:20},{t:6000,a:200,u:2500,e:40},{t:3000,a:120,u:800,e:25}],make:({t,a,u,e})=>{
    return {prompt:`어느 요구르트 공장에서 요구르트를 한 병에 ${a}mL씩 넣어 팔고 있다. 오늘 팔 요구르트 ${t}병 중에서 ${u}병에는 요구르트를 ${e}mL씩 더 넣었다. ${t}병에 들어 있는 요구르트는 모두 몇 mL인가?`,answer:`${t*a+u*e}mL`,
      solution:S(`구하는 것은 ${t}병에 들어 있는 요구르트의 양입니다.`,`모든 병에 ${a}mL씩 들어 있으면 ${a}×${t}=${a*t}(mL)입니다.`,`${u}병에 ${e}mL씩 더 넣었으므로 더 넣은 양은 ${e}×${u}=${e*u}(mL)입니다.`,`따라서 ${a*t}+${e*u}=${a*t+e*u}(mL)입니다.`)};}});
  add({n:8,name:"한 달 동안 뛴 거리와 목표의 차",page:103,keyPage:K1,variants:[{mo:10,len:750,goal:30},{mo:8,len:640,goal:25},{mo:5,len:820,goal:28},{mo:12,len:690,goal:24}],make:({mo,len,goal})=>{
    const run=len*31;
    return {prompt:`예림이는 ${mo}월 한 달 동안 매일 아침 길이가 ${len}m인 트랙을 한 바퀴씩 뛰었다. 예림이의 목표가 ${goal}km를 뛰는 것이라면 앞으로 몇 m를 더 뛰어야 하는가?`,answer:`${goal*1000-run}m`,
      solution:S(`구하는 것은 목표까지 더 뛰어야 하는 거리입니다.`,`${mo}월은 31일까지 있으므로 한 달 동안 뛴 거리는 ${len}×31=${run}(m)입니다.`,`${goal}km는 ${goal*1000}m입니다.`,`따라서 더 뛰어야 하는 거리는 ${goal*1000}−${run}=${goal*1000-run}(m)입니다.`)};}});
  /* 9~10번 */
  add({n:9,name:"평일과 주말에 읽은 쪽수의 합",page:104,keyPage:K2,variants:[{w:13,d:87,e:136},{w:12,d:64,e:95},{w:15,d:52,e:118},{w:11,d:78,e:152}],make:({w,d,e})=>{
    const wk=d*5+e;
    return {prompt:`지애는 ${w}주일 동안 책을 읽었다. 월요일부터 금요일까지는 매일 ${d}쪽씩 읽고 토요일과 일요일에는 이틀 동안 ${e}쪽을 읽었다. 지애는 책을 모두 몇 쪽 읽었는가?`,answer:`${wk*w}쪽`,
      solution:S(`구하는 것은 ${w}주일 동안 읽은 쪽수입니다.`,`월요일부터 금요일까지 읽은 쪽수는 ${d}×5=${d*5}(쪽)입니다.`,`한 주일 동안 읽은 쪽수는 ${d*5}+${e}=${wk}(쪽)입니다.`,`따라서 ${w}주일 동안 읽은 쪽수는 ${wk}×${w}=${wk*w}(쪽)입니다.`)};}});
  add({n:10,name:"두 번 나누어 주고 남은 색종이",page:104,keyPage:K2,variants:[{t:10000,n:268,s:27,u:9},{t:10000,n:235,s:36,u:4},{t:9000,n:184,s:40,u:6},{t:12000,n:312,s:35,u:3}],make:({t,n,s,u})=>{
    const first=n*s,left=t-first,second=n*u;
    return {prompt:`${t}장의 색종이를 주현이네 학교 4학년 학생 ${n}명에게 ${s}장씩 나누어 주었더니 몇 장의 색종이가 남았다. 남은 색종이를 다시 학생들에게 ${u}장씩 더 나누어 주었다. 더 나누어 주고 남은 색종이는 모두 몇 장인가?`,answer:`${left-second}장`,
      solution:S(`구하는 것은 더 나누어 주고 남은 색종이의 수입니다.`,`처음에 나누어 준 색종이는 ${s}×${n}=${first}(장)입니다.`,`남은 색종이는 ${t}−${first}=${left}(장)입니다.`,`다시 나누어 준 색종이는 ${u}×${n}=${second}(장)입니다.`,`따라서 더 나누어 주고 남은 색종이는 ${left}−${second}=${left-second}(장)입니다.`)};}});
  /* 12~15번 (11번은 답지 「문제 교체」로 본책과 다른 문제라 제외) */
  add({n:12,name:"사 온 값과 판 값의 차로 구한 이익금",page:104,keyPage:K2,variants:[{a:1140,b:1350,c:760,d:900,x:29,y:12},{a:1260,b:1480,c:540,d:690,x:24,y:15},{a:950,b:1200,c:420,d:560,x:31,y:18},{a:1380,b:1640,c:830,d:1010,x:27,y:22}],make:({a,b,c,d,x,y})=>{
    const p1=(b-a)*x,p2=(d-c)*y;
    return {prompt:`우주 문구점에서는 가위를 한 개에 ${a}원에 사 와서 ${b}원에 팔고, 풀은 한 개에 ${c}원에 사 와서 ${d}원에 판다. 오늘 가위는 ${x}개, 풀은 ${y}개 팔았다면 가위와 풀을 팔았을 때의 이익금은 모두 얼마인가?`,answer:`${p1+p2}원`,
      solution:S(`구하는 것은 가위와 풀을 팔았을 때의 이익금입니다.`,`가위 한 개의 이익은 ${b}−${a}=${b-a}(원)이므로 ${x}개의 이익은 ${b-a}×${x}=${p1}(원)입니다.`,`풀 한 개의 이익은 ${d}−${c}=${d-c}(원)이므로 ${y}개의 이익은 ${d-c}×${y}=${p2}(원)입니다.`,`따라서 이익금은 ${p1}+${p2}=${p1+p2}(원)입니다.`)};}});
  add({n:13,name:"터널을 통과한 트럭의 길이",page:104,keyPage:K2,variants:[{L:158,s:415,t:40},{L:135,s:380,t:40},{L:96,s:325,t:36},{L:240,s:460,t:60}],make:({L,s,t})=>{
    const run=s*t/100;
    return {prompt:`길이가 ${L}m인 터널이 있다. 이 터널을 1초에 ${s}cm씩 달리는 트럭이 완전히 통과하는 데 ${t}초가 걸렸다면 트럭의 길이는 몇 m인가?`,answer:`${run-L}m`,
      solution:S(`구하는 것은 트럭의 길이입니다.`,`트럭이 ${t}초 동안 달린 거리는 ${s}×${t}=${s*t}(cm)입니다.`,`${s*t}cm는 ${run}m입니다.`,`트럭이 터널을 완전히 통과하는 동안 달린 거리는 (터널의 길이)+(트럭의 길이)입니다.`,`따라서 트럭의 길이는 ${run}−${L}=${run-L}(m)입니다.`)};}});
  add({n:14,name:"종이 울리는 횟수를 합으로 구하기",page:104,keyPage:K2,variants:[{unit:"1년",days:365},{unit:"한 달",days:30},{unit:"1년",days:366},{unit:"6개월",days:183}],make:({unit:u,days})=>{
    return {prompt:`어느 마을에 있는 시계탑의 종은 매시간 정각에 종을 울려 시각을 알린다. ${u}을 ${days}일로 계산한다면 이 시계탑의 종은 ${u} 동안 몇 번 울리는지 구하여라.(자정과 정오에 각각 12번씩 울린다.)`,answer:`${156*days}번`,
      solution:S(`구하는 것은 ${u} 동안 종이 울리는 횟수입니다.`,`종은 1시에 1번, 2시에 2번, …, 12시에 12번 울립니다.`,`1+2+3+…+12=78(번)입니다.`,`하루는 오전 12시간과 오후 12시간이므로 하루에 울리는 횟수는 78×2=156(번)입니다.`,`따라서 ${u} 동안 울리는 횟수는 156×${days}=${156*days}(번)입니다.`)};}});
  add({n:15,name:"같은 간격으로 선 학생 사이의 거리",page:104,keyPage:K2,variants:[{N:97,k:5,d:37},{N:41,k:6,d:35},{N:73,k:7,d:48},{N:101,k:5,d:26}],make:({N:n,k,d})=>{
    const ratio=(n-1)/(k-1);
    return {prompt:`1번부터 ${n}번까지 학생 ${n}명이 같은 간격으로 한 줄로 서 있다. 1번 학생부터 ${k}번 학생까지 거리가 ${d}m일 때, 1번 학생부터 ${n}번 학생까지 거리는 얼마인가?`,answer:`${d*ratio}m`,
      solution:S(`구하는 것은 1번 학생부터 ${n}번 학생까지의 거리입니다.`,`1번 학생부터 ${k}번 학생까지는 학생 사이의 간격이 ${k-1}군데이고, 그 거리가 ${d}m입니다.`,`1번 학생부터 ${n}번 학생까지는 학생 사이의 간격이 ${n-1}군데입니다.`,`${n-1}${N(n-1)} ${k-1}의 ${ratio}배입니다.`,`따라서 1번 학생부터 ${n}번 학생까지의 거리는 ${d}×${ratio}=${d*ratio}(m)입니다.`)};}});
  /* 17번 */
  add({n:17,name:"분배법칙과 (몇십몇)×(9가 이어진 수) 계산",page:105,keyPage:K3,variants:[
    {a:37,b:63,c:583,d:1237,e:38,f:18,g:68,h:79,i:68,j:47,k:52,l:57,m:29999,o:22222,q:333,r:44444,s:55555},
    {a:46,b:54,c:724,d:2548,e:47,f:17,g:75,h:64,i:58,j:22,k:73,l:64,m:39999,o:33333,q:222,r:66666,s:33333},
    {a:29,b:71,c:815,d:3164,e:55,f:25,g:56,h:87,i:45,j:32,k:84,l:38,m:49999,o:44444,q:444,r:33333,s:66666},
    {a:58,b:42,c:376,d:1895,e:62,f:42,g:84,h:61,i:78,j:39,k:36,l:82,m:19999,o:55555,q:555,r:22222,s:77777}],make:v=>{
    const {a,b,c,d,e,f,g,h,i,j,k,l,m,o,q,r,s}=v;
    const r1=a*c+b*c,r2=d*e-d*f,r3=g*h+g*i-g*j,r4=k*9999,r5=l*499,r6=m*o,r7=q*r+s*q+q;
    const six=`${m}×${o}=(${m+1}−1)×${o}=${(m+1)*o}−${o}=${r6}`;
    return {prompt:`다음 계산을 하여라.<div>(1) ${a}×${c}+${b}×${c}</div><div>(2) ${d}×${e}−${d}×${f}</div><div>(3) ${g}×${h}+${g}×${i}−${g}×${j}</div><div>(4) ${k}×9999</div><div>(5) ${l}×499</div><div>(6) ${m}×${o}</div><div>(7) ${q}×${r}+${s}×${q}+${q}</div>`,
      answer:`(1) ${r1}, (2) ${r2}, (3) ${r3}, (4) ${r4}, (5) ${r5}, (6) ${r6}, (7) ${r7}`,
      solution:S(`구하는 것은 각 식의 계산 결과입니다.`,`(1) ${c}${I(c)} 같으므로 (${a}+${b})×${c}=${a+b}×${c}=${r1}입니다.`,`(2) ${d}${I(d)} 같으므로 ${d}×(${e}−${f})=${d}×${e-f}=${r2}입니다.`,`(3) ${g}${I(g)} 같으므로 ${g}×(${h}+${i}−${j})=${g}×${h+i-j}=${r3}입니다.`,`(4) ${k}×9999=${k}×(10000−1)=${k*10000}−${k}=${r4}입니다.`,`(5) ${l}×499=${l}×(500−1)=${l*500}−${l}=${r5}입니다.`,`(6) ${six}입니다.`,`(7) 끝의 ${q}${N(q)} ${q}×1이므로 ${q}×(${r}+${s}+1)=${q}×${r+s+1}=${r7}입니다.`)};}});
  /* 18번 */
  add({n:18,name:"0이 붙은 수의 곱과 곱셈의 순서 바꾸기",page:105,keyPage:K3,variants:[
    {h:125,zx:2,k:8,zy:4,nums:[2,7,2,9,5,5],groups:[[2,5],[2,5]],rest:[7,9],u:[7,25,13,4],w:484848},
    {h:375,zx:2,k:4,zy:4,nums:[4,9,5,2,5,3],groups:[[4,5,5]],rest:[9,2,3],u:[9,25,11,4],w:363636},
    {h:625,zx:2,k:48,zy:3,nums:[5,8,3,5,2,7],groups:[[5,8,5,2]],rest:[3,7],u:[6,25,15,4],w:242424},
    {h:875,zx:2,k:24,zy:3,nums:[7,4,5,5,3,9],groups:[[4,5,5]],rest:[7,3,9],u:[11,25,17,4],w:727272}],make:({h,zx,k,zy,nums,groups,rest,u,w})=>{
    const x=h*10**zx,y=k*10**zy,p1=x*y,pr=a=>a.reduce((s,v)=>s*v,1),p2=pr(nums),p3=pr(u),p4=w*25;
    const zeros="0".repeat(zx+zy);
    return {prompt:`다음 계산을 하여라.<div>(1) ${x}×${y}</div><div>(2) ${nums.join("×")}</div><div>(3) ${u.join("×")}</div><div>(4) ${w}×25</div>`,
      answer:`(1) ${p1}, (2) ${p2}, (3) ${p3}, (4) ${p4}`,
      solution:S(`구하는 것은 각 식의 계산 결과입니다.`,`(1) ${x}=${h}×${10**zx}, ${y}=${k}×${10**zy}이므로 ${h}×${k}=${h*k}에 0을 ${zx+zy}개 붙입니다.`,`그러므로 ${x}×${y}=${p1}입니다.`,`(2) 곱셈은 순서를 바꾸어도 결과가 같으므로 곱이 10의 배수가 되는 수끼리 먼저 곱합니다.`,`${groups.map(g=>`(${g.join("×")})`).join("×")}×${rest.join("×")}=${groups.map(g=>pr(g)).join("×")}×${pr(rest)}=${p2}입니다.`,`(3) ${u[1]}×${u[3]}=100이므로 ${u[0]}×${u[2]}×100=${u[0]*u[2]}×100=${p3}입니다.`,`(4) 25×4=100이므로 ${w}×25=${w}÷4×100입니다.`,`${w}÷4=${w/4}이므로 ${w/4}×100=${p4}입니다.`)};}});
  /* 19번 */
  add({n:19,name:"곱의 차로 어떤 수를 구해 다른 곱의 차 구하기",page:105,keyPage:K3,variants:[{a:27,b:24,d:564,p:98,q:94},{a:35,b:31,d:372,p:86,q:81},{a:46,b:43,d:369,p:93,q:87},{a:52,b:48,d:632,p:77,q:69}],make:({a,b,d,p,q})=>{
    const x=d/(a-b);
    return {prompt:`어떤 수 ㉠에 ${a}${E(a)} 곱한 값은 ㉠에 ${b}${E(b)} 곱한 값보다 ${d}만큼 더 크다. ㉠에 ${p}${E(p)} 곱한 값은 ㉠에 ${q}${E(q)} 곱한 값보다 얼마나 더 큰가?`,answer:`${x*(p-q)}`,
      solution:S(`구하는 것은 ㉠×${p}${G(p)} ㉠×${q}의 차입니다.`,`㉠×${a}−㉠×${b}=㉠×(${a}−${b})=㉠×${a-b}이고 이 값이 ${d}입니다.`,`㉠×${a-b}=${d}이므로 ㉠=${d}÷${a-b}=${x}입니다.`,`㉠×${p}−㉠×${q}=㉠×(${p}−${q})=㉠×${p-q}입니다.`,`따라서 ${x}×${p-q}=${x*(p-q)}입니다.`)};}});
  /* 20~21번: 같은 수를 거듭 곱한 수의 일의 자리 */
  const repSvg=(parts,sep,labels,aria)=>{
    /* parts: 식 문자열들, labels: 괄호 위 글자들(같은 수 만큼) */
    const fs=14,ws=parts.map(p=>tw(p,fs)),gap=24;let x=10;const xs=[];
    parts.forEach((p,i)=>{xs.push(x);x+=ws[i]+(i<parts.length-1?gap:0);});
    const W=x+10;
    let body="";
    parts.forEach((p,i)=>{body+=T(xs[i],52,p,{fs,len:ws[i]})+brace(xs[i],xs[i]+ws[i],32)+T(xs[i]+ws[i]/2,22,labels[i],{fs:11,a:"middle"});if(i<parts.length-1)body+=T(xs[i]+ws[i]+gap/2,52,"×",{fs,a:"middle"});});
    return SVG(W,64,aria,body,Math.max(W,300));
  };
  const rep=(b)=>`${b}×${b}×···×${b}`;
  add({n:20,name:"거듭 곱한 두 수의 곱에서 일의 자리의 수",page:105,keyPage:K3,variants:[{a:123,n:123,b:402,m:402},{a:89,n:50,b:347,m:91},{a:329,n:47,b:654,m:38},{a:59,n:38,b:112,m:25}],make:({a,n,b,m})=>{
    const da=a%10,db=b%10,A=cycleText(da,n),B=cycleText(db,m),ans=(A.unit*B.unit)%10;
    return {prompt:`다음 곱의 일의 자리의 수를 구하여라.${repSvg([rep(a),rep(b)],"×",[`${n}개`,`${m}개`],`${a}를 ${n}개 곱한 수와 ${b}를 ${m}개 곱한 수의 곱`)}`,answer:`${ans}`,
      solution:S(`구하는 것은 곱의 일의 자리의 수입니다.`,`곱의 일의 자리의 수는 곱하는 수들의 일의 자리의 수만으로 정해집니다.`,`${a}의 일의 자리의 수는 ${da}입니다. ${A.text}`,`${b}의 일의 자리의 수는 ${db}입니다. ${B.text}`,`따라서 ${A.unit}×${B.unit}=${A.unit*B.unit}이므로 곱의 일의 자리의 수는 ${ans}입니다.`)};}});
  add({n:21,name:"같은 곱을 거듭 곱한 수의 일의 자리의 수",page:105,keyPage:K3,variants:[{f:[11,13,17,23],n:200},{f:[12,13,17,19],n:90},{f:[19,23,27,31],n:77},{f:[14,17,23,29],n:101}],make:({f,n})=>{
    const grp=`(${f.join("×")})`,unitProd=f.reduce((s,v)=>s*(v%10),1),d=unitProd%10,C=cycleText(d,n);
    const pieces=[grp,"",grp];const w1=tw(grp,14),wd=tw("×···×",14),W=10+w1+wd+w1+10;
    const body=T(10,52,grp,{fs:14,len:w1})+T(10+w1,52,"×···×",{fs:14,len:wd})+T(10+w1+wd,52,grp,{fs:14,len:w1})+brace(10,W-10,32)+T(W/2,22,`( )${"가"} ${n}번`,{fs:11,a:"middle"});
    return {prompt:`다음 식의 계산 결과에서 일의 자리 수는 얼마인가?${SVG(W,64,`${f.join("×")}을 ${n}번 곱한 식`,body,Math.max(W,300))}`,answer:`${C.unit}`,
      solution:S(`구하는 것은 계산 결과의 일의 자리 수입니다.`,`${grp} 안의 수의 일의 자리 수만 곱하면 ${f.map(v=>v%10).join("×")}=${unitProd}이므로 ${grp}의 일의 자리 수는 ${d}입니다.`,`그러므로 일의 자리 수가 ${d}인 수를 ${n}번 곱한 수의 일의 자리 수를 구하면 됩니다.`,C.text,`따라서 일의 자리 수는 ${C.unit}입니다.`)};}});
  /* 22번 */
  add({n:22,name:"같은 수를 곱한 횟수를 늘린 값",page:105,keyPage:K3,variants:[{b:3,m:5,p:243,n:11,parts:[243,243,3]},{b:2,m:6,p:64,n:15,parts:[64,64,8]},{b:4,m:5,p:1024,n:8,parts:[1024,64]},{b:5,m:4,p:625,n:9,parts:[625,625,5]}],make:({b,m,p,n,parts})=>{
    const total=b**n,chain=[];let cur=parts[0];for(let i=1;i<parts.length;i++){chain.push(`${cur}×${parts[i]}=${cur*parts[i]}`);cur*=parts[i];}
    const k=parts.filter(v=>v===p).length,rest=n-m*k;
    return {prompt:`${b}${E(b)} ${m}번 곱하면 ${p}${I(p)} 된다. ${b}${E(b)} ${n}번 곱하면 얼마가 되겠는가?`,answer:`${total}`,
      solution:S(`구하는 것은 ${b}${E(b)} ${n}번 곱한 값입니다.`,`${b}${E(b)} ${m}번 곱한 값이 ${p}입니다.`,`${n}번은 ${m}번씩 ${k}묶음에 ${rest}번을 더한 횟수입니다.`,`${b}${E(b)} ${rest}번 곱한 값은 ${b**rest}이므로 ${b}${E(b)} ${n}번 곱한 값은 ${parts.join("×")}${G(parts[parts.length-1])} 같습니다.`,`${chain.join(", ")}입니다.`,`따라서 ${b}${E(b)} ${n}번 곱한 값은 ${total}입니다.`)};}});
  /* 23번 */
  add({n:23,name:"나누어 주고 남은 수를 더해 처음 수 구하기",page:106,keyPage:K4,variants:[{n:856,a:53,b:47,r:8560},{n:644,a:38,b:62,r:6440},{n:725,a:45,b:50,r:7250},{n:468,a:64,b:46,r:3744}],make:({n,a,b,r})=>{
    const per=a+b;
    return {prompt:`기범이네 학교의 남학생 ${n}명에게는 색종이를 ${a}장씩 나누어 주고, 여학생 ${n}명에게는 ${b}장씩 나누어 주었더니 ${r}장이 남았다. 처음에 있었던 색종이 수를 구하여라.`,answer:`${n*per+r}장`,
      solution:S(`구하는 것은 처음에 있었던 색종이의 수입니다.`,`남학생에게 나누어 준 색종이는 ${a}×${n}=${a*n}(장)입니다.`,`여학생에게 나누어 준 색종이는 ${b}×${n}=${b*n}(장)입니다.`,`나누어 준 색종이는 모두 ${a*n}+${b*n}=${n*per}(장)입니다.`,`따라서 처음에 있었던 색종이는 ${n*per}+${r}=${n*per+r}(장)입니다.`)};}});
  /* 24번 */
  add({n:24,name:"1이 이어진 수에 199를 곱한 수의 자리의 수의 합",page:106,keyPage:K4,variants:[{n:99},{n:87},{n:75},{n:63}],make:({n})=>{
    return {prompt:`모든 자리의 숫자가 1로 이루어진 ${n}자리 수에 199를 곱하여 어떤 수를 얻었다. 이 수에 있는 모든 자리의 수의 합은 얼마인가?`,answer:`${n+18}`,
      solution:S(`구하는 것은 곱한 수의 모든 자리의 수의 합입니다.`,`${n}자리 수 11…1에 199를 곱하는 것은 11…1에 200을 곱한 수에서 11…1을 뺀 것과 같습니다.`,`11…1×200은 2가 ${n}개 이어진 뒤에 0이 2개 붙은 수입니다.`,`여기서 11…1을 빼면 앞의 두 자리는 2, 2이고 그다음에 1이 ${n-3}개 이어진 뒤 0, 8, 9로 끝나는 ${n+2}자리 수가 됩니다.`,`따라서 모든 자리의 수의 합은 2+2+1×${n-3}+0+8+9=${n+18}입니다.`)};}});
  /* 25번 */
  add({n:25,name:"수 카드로 곱이 가장 큰 (두 자리 수)×(두 자리 수)",page:106,keyPage:K4,variants:[{c:[2,4,6,7]},{c:[3,5,6,8]},{c:[2,5,7,9]},{c:[3,4,7,8]}],make:({c})=>{
    const s=[...c].sort((x,y)=>y-x),[d1,d2,d3,d4]=s,best=(d1*10+d4)*(d2*10+d3),other=(d1*10+d3)*(d2*10+d4);
    return {prompt:`다음 4장의 수 카드를 한 번씩만 사용하여 곱이 가장 큰 (두 자리 수)×(두 자리 수)를 만들려고 한다. 이때의 곱을 구하여라.${cardsRow(c)}`,answer:`${best}`,
      solution:S(`구하는 것은 곱이 가장 큰 두 자리 수끼리의 곱입니다.`,`곱이 가장 크려면 가장 큰 수 ${d1}${G(d1)} 둘째로 큰 수 ${d2}${E(d2)} 십의 자리에 놓아야 합니다.`,`일의 자리에는 ${d3}${G(d3)} ${d4}${E(d4)} 놓는데, 큰 수 ${d1} 옆에 작은 수 ${d4}${E(d4)} 놓는 것이 곱이 더 큽니다.`,`${d1*10+d4}×${d2*10+d3}=${best}이고 ${d1*10+d3}×${d2*10+d4}=${other}입니다.`,`따라서 가장 큰 곱은 ${best}입니다.`)};}});
  /* 26번 */
  const pairsText=(S0,fx,fy,sym1,sym2,u,v,label)=>{const out=[];for(let a=1;a<=9;a++){const b=S0-a;if(b<1||b>9)continue;out.push({a,b,A:fx(a),B:fy(b),p:fx(a)*fy(b)});}return out;};
  add({n:26,name:"합이 정해진 두 수로 만든 곱의 가장 작은 값",page:106,keyPage:K4,variants:[{S:13,u:5,v:6},{S:12,u:4,v:7},{S:14,u:8,v:3},{S:15,u:3,v:8}],make:({S:sum,u,v})=>{
    const rows=pairsText(sum,a=>10*a+u,b=>10*b+v),min=Math.min(...rows.map(r=>r.p));
    return {prompt:`㉠과 ㉡은 한 자리 수이고, ㉠+㉡=${sum}이다. ㉠${u}×㉡${v}${I(v)} 가장 작을 때 그 곱을 구하여라.`,answer:`${min}`,
      solution:S(`구하는 것은 ㉠${u}×㉡${v}의 가장 작은 값입니다.`,`㉠과 ㉡은 십의 자리의 수이므로 0이 될 수 없고, ㉠+㉡=${sum}입니다.`,...rows.map(r=>`㉠=${r.a}, ㉡=${r.b}이면 ${r.A}×${r.B}=${r.p}입니다.`),`이 중 가장 작은 곱은 ${min}입니다.`)};}});
  add({n:27,name:"수 카드 여섯 장으로 만든 곱의 가장 큰 값과 가장 작은 값의 차",page:106,keyPage:K4,variants:[{c:[2,3,4,5,6,8]},{c:[1,3,4,7,8,9]},{c:[2,4,5,6,7,9]},{c:[3,4,5,6,8,9]}],make:({c})=>{
    const s=[...c].sort((x,y)=>x-y);
    /* 큰 곱: 큰 수부터 놓되 지금까지 만든 두 수 중 작은 쪽에 큰 수를 먼저 놓는다 / 작은 곱: 작은 수부터 놓되 작은 쪽에 작은 수를 먼저 놓는다 */
    const build=(order)=>{let A="",B="";for(let i=0;i<6;i+=2){const hi=order[i],lo=order[i+1];if(i===0){A+=hi;B+=lo;}else if(Number(A)<Number(B)||(A===B)){A+=hi;B+=lo;}else{B+=hi;A+=lo;}}return [Number(A),Number(B)];};
    const mx=build([...s].reverse()),mn=build(s),pmx=mx[0]*mx[1],pmn=mn[0]*mn[1];
    return {prompt:`수 카드 ${cardsInline(c)}${E(c[5])} 모두 사용하여 세 자리 자연수와 세 자리 자연수의 곱셈식을 만들었을 때, 곱이 가장 큰 값과 가장 작은 값의 차를 구하여라.`,answer:`${pmx-pmn}`,
      solution:S(`구하는 것은 곱이 가장 큰 값과 가장 작은 값의 차입니다.`,`곱이 가장 크려면 큰 수부터 높은 자리에 놓되, 두 수 중 작은 쪽에 더 큰 수를 놓아야 합니다.`,`이렇게 만들면 ${Math.max(...mx)}×${Math.min(...mx)}=${pmx}입니다.`,`곱이 가장 작으려면 작은 수부터 높은 자리에 놓되, 두 수 중 작은 쪽에 더 작은 수를 놓아야 합니다.`,`이렇게 만들면 ${Math.max(...mn)}×${Math.min(...mn)}=${pmn}입니다.`,`따라서 곱이 가장 큰 값과 가장 작은 값의 차는 ${pmx}−${pmn}=${pmx-pmn}입니다.`)};}});
  add({n:28,name:"합이 정해진 두 수로 만든 곱의 가장 큰 값",page:106,keyPage:K4,variants:[{S:15,u:5,v:3,w:6},{S:13,u:4,v:7,w:3},{S:14,u:2,v:6,w:4},{S:12,u:6,v:5,w:5}],make:({S:sum,u,v,w})=>{
    const rows=pairsText(sum,a=>100*a+10*u+v,b=>10*b+w),max=Math.max(...rows.map(r=>r.p));
    return {prompt:`㉠과 ㉡은 한 자리 수이고, ㉠+㉡=${sum}이다. ㉠${u}${v}×㉡${w}${I(w)} 가장 클 때 그 곱을 구하여라.`,answer:`${max}`,
      solution:S(`구하는 것은 ㉠${u}${v}×㉡${w}의 가장 큰 값입니다.`,`㉠과 ㉡은 가장 높은 자리의 수이므로 0이 될 수 없고, ㉠+㉡=${sum}입니다.`,...rows.map(r=>`㉠=${r.a}, ㉡=${r.b}이면 ${r.A}×${r.B}=${r.p}입니다.`),`이 중 가장 큰 곱은 ${max}입니다.`)};}});
  add({n:29,name:"수 카드 다섯 장으로 만든 (세 자리 수)×(두 자리 수)의 가장 작은 값",page:106,keyPage:K4,variants:[{c:[1,3,3,5,7]},{c:[1,2,4,4,9]},{c:[2,3,5,5,8]},{c:[1,2,6,7,9]}],make:({c})=>{
    const s=[...c].sort((x,y)=>x-y),two=s[0]*10+s[2],three=s[1]*100+s[3]*10+s[4],p=two*three;
    return {prompt:`5장의 수 카드 ${cardsInline(c)}${E(c[4])} 한 번씩 모두 사용하여 곱이 가장 작은 (세 자리 수)×(두 자리 수)를 만들려고 한다. 이때의 곱을 구하여라.`,answer:`${p}`,
      solution:S(`구하는 것은 곱이 가장 작은 (세 자리 수)×(두 자리 수)의 곱입니다.`,`곱이 가장 작으려면 높은 자리에 작은 수를 놓아야 합니다.`,`가장 작은 수 ${s[0]}${E(s[0])} 두 자리 수의 십의 자리에, 그다음 작은 수 ${s[1]}${E(s[1])} 세 자리 수의 백의 자리에 놓습니다.`,`남은 수 ${s[2]}, ${s[3]}, ${s[4]} 중 가장 작은 ${s[2]}${E(s[2])} 두 자리 수의 일의 자리에, ${s[3]}${G(s[3])} ${s[4]}${E(s[4])} 세 자리 수의 십의 자리와 일의 자리에 차례로 놓습니다.`,`이렇게 만든 곱셈식은 ${three}×${two}입니다.`,`따라서 가장 작은 곱은 ${three}×${two}=${p}입니다.`)};}});
  add({n:30,name:"거듭 곱한 수의 크기 비교",page:106,keyPage:K4,variants:[{r:[[3,400],[5,300],[7,200]]},{r:[[2,600],[3,300],[5,200]]},{r:[[2,500],[3,200],[5,300]]},{r:[[4,300],[2,700],[3,400]]}],make:({r})=>{
    const sym="㉠㉡㉢",vals=r.map(([b,n])=>b**(n/100)),order=[0,1,2].sort((i,j)=>vals[i]-vals[j]),ans=order.map(i=>sym[i]).join(", ");
    const W=290,body=`<rect x='4' y='4' width='${W-8}' height='162' rx='9' fill='none' stroke='#555' stroke-width='1.2'/>`+r.map(([b,n],i)=>{const t=rep(b),w=tw(t,14),y0=12+i*52;return T(22,y0+40,sym[i],{fs:14,a:"middle"})+T(40,y0+40,t,{fs:14,len:w})+brace(40,40+w,y0+20)+T(40+w/2,y0+11,`${n}번`,{fs:11,a:"middle"});}).join("");
    return {prompt:`다음의 수들을 작은 것부터 차례로 나열하여라.${SVG(W,170,`${r.map(([b,n],i)=>`${sym[i]} ${b}를 ${n}번 곱한 수`).join(", ")}`,body,300)}`,answer:ans,
      solution:S(`구하는 것은 세 수를 작은 것부터 차례로 나열한 것입니다.`,`곱한 횟수가 모두 100의 배수이므로 ${r.map(([b,n],i)=>`${sym[i]}은 ${b}${E(b)} ${n/100}번 곱한 ${b**(n/100)}${E(b**(n/100))} 100번 곱한 수`).join(", ")}입니다.`,`곱한 횟수가 같으므로 곱하는 수가 클수록 큰 수입니다.`,`${order.map(i=>`${sym[i]} ${vals[i]}`).join(" < ")}입니다.`,`따라서 작은 것부터 차례로 쓰면 ${ans}입니다.`)};}});
  add({n:31,name:"철사를 자른 뒤 남은 길이",page:107,keyPage:K5,variants:[{a:45,k:19,r:25,b:35},{a:38,k:23,r:19,b:27},{a:52,k:16,r:31,b:45},{a:64,k:14,r:27,b:55}],make:({a,k,r,b})=>{
    const total=a*k+r;
    return {prompt:`어떤 철사를 ${a}cm씩 자르면 ${k}도막이 되고 ${r}cm가 남는다. 이 철사를 ${b}cm씩 자르면 몇 cm가 남겠는가?`,answer:`${total%b}cm`,
      solution:S(`구하는 것은 ${b}cm씩 자르고 남는 철사의 길이입니다.`,`철사의 길이는 ${a}×${k}+${r}=${total}(cm)입니다.`,`${total}÷${b}=${Math.floor(total/b)}…${total%b}입니다.`,`따라서 ${b}cm씩 자르면 ${total%b}cm가 남습니다.`)};}});
  add({n:32,name:"카드를 상자에 나누어 담을 때 필요한 상자 수",page:107,keyPage:K5,variants:[{t:867,b:45},{t:1254,b:36},{t:976,b:52},{t:2003,b:64}],make:({t,b})=>{
    const q=Math.floor(t/b),r=t%b;
    return {prompt:`윤건이는 ${t}장의 포켓몬 카드를 가지고 있다. 작은 상자에 ${b}장씩 담아두려고 할 때 필요한 상자의 개수는 몇 개인가?`,answer:`${q+1}개`,
      solution:S(`구하는 것은 필요한 상자의 개수입니다.`,`${t}÷${b}=${q}…${r}입니다.`,`${q}개의 상자에 ${b}장씩 담으면 ${r}장이 남습니다.`,`남은 ${r}장도 상자에 담아야 하므로 상자가 1개 더 필요합니다.`,`따라서 필요한 상자는 ${q}+1=${q+1}(개)입니다.`)};}});
  add({n:33,name:"남김없이 나누어 주려면 더 필요한 빵의 수",page:107,keyPage:K5,variants:[{t:392,m:26},{t:475,m:38},{t:623,m:45},{t:810,m:63}],make:({t,m})=>{
    const q=Math.floor(t/m),r=t%m;
    return {prompt:`빵 ${t}개를 ${m}명에게 똑같이 나누어 주려고 한다. 빵을 남김없이 모두 나누어 주려면 빵은 적어도 몇 개가 더 있어야 하는가?`,answer:`${m-r}개`,
      solution:S(`구하는 것은 더 있어야 하는 빵의 수입니다.`,`${t}÷${m}=${q}…${r}이므로 ${q}개씩 나누어 주면 ${r}개가 남습니다.`,`한 명에게 1개씩 더 나누어 주려면 ${m}개가 필요합니다.`,`따라서 더 있어야 하는 빵은 ${m}−${r}=${m-r}(개)입니다.`)};}});
  add({n:34,name:"같은 학년끼리 탈 때 필요한 버스 수",page:107,keyPage:K5,variants:[{a:350,d:26,c:45},{a:420,d:38,c:48},{a:275,d:31,c:40},{a:512,d:45,c:55}],make:({a,d,c})=>{
    const b=a+d,ca=Math.ceil(a/c),cb=Math.ceil(b/c);
    return {prompt:`연주네 학교 4학년 학생은 ${a}명이고, 5학년 학생은 4학년보다 ${d}명이 많다. ${c}명이 탈 수 있는 버스를 이용하여 현장 체험 학습을 가려고 하는데, 버스에는 같은 학년끼리만 태우려 한다면 적어도 몇 대의 버스가 필요한가?`,answer:`${ca+cb}대`,
      solution:S(`구하는 것은 필요한 버스의 수입니다.`,`5학년 학생은 ${a}+${d}=${b}(명)입니다.`,`4학년은 ${a}÷${c}=${Math.floor(a/c)}…${a%c}이므로 남은 ${a%c}명도 타야 해서 ${ca}대가 필요합니다.`,`5학년은 ${b}÷${c}=${Math.floor(b/c)}…${b%c}이므로 남은 ${b%c}명도 타야 해서 ${cb}대가 필요합니다.`,`같은 학년끼리만 타므로 필요한 버스는 ${ca}+${cb}=${ca+cb}(대)입니다.`)};}});
  add({n:35,name:"직사각형 도화지에서 만들 수 있는 정사각형 수",page:107,keyPage:K5,variants:[{w:262,h:185,s:18},{w:230,h:157,s:24},{w:315,h:208,s:35},{w:428,h:275,s:32}],make:({w,h,s})=>{
    const x=Math.floor(w/s),y=Math.floor(h/s);
    return {prompt:`가로가 ${w}cm이고 세로가 ${h}cm인 직사각형 모양의 큰 도화지를 오려서 한 변이 ${s}cm인 정사각형 모양의 작은 종이를 될 수 있는 대로 많이 만들려고 한다. 정사각형 모양의 종이는 모두 몇 장까지 만들 수 있겠는가?`,answer:`${x*y}장`,
      solution:S(`구하는 것은 만들 수 있는 정사각형 모양의 종이의 수입니다.`,`가로는 ${w}÷${s}=${x}…${w%s}이므로 ${x}장까지 만들 수 있습니다.`,`세로는 ${h}÷${s}=${y}…${h%s}이므로 ${y}장까지 만들 수 있습니다.`,`따라서 만들 수 있는 종이는 ${x}×${y}=${x*y}(장)입니다.`)};}});
  add({n:36,name:"나누어 준 뒤 남은 장수로 어린이 수 구하기",page:107,keyPage:K5,variants:[{t:850,c:24,r:10},{t:733,c:18,r:13},{t:867,c:26,r:9},{t:917,c:32,r:21}],make:({t,c,r})=>{
    const q=Math.floor(t/c);
    return {prompt:`색종이 ${t}장을 한 줄로 서 있는 어린이들에게 앞에서부터 ${c}장씩 차례로 나누어 주었더니 마지막 어린이는 한 장도 받지 못했고, 그 바로 앞에 선 어린이는 ${r}장을 받았다. 줄을 서 있는 어린이는 모두 몇 명인가?`,answer:`${q+2}명`,
      solution:S(`구하는 것은 줄을 서 있는 어린이의 수입니다.`,`${t}÷${c}=${q}…${t%c}입니다.`,`${c}장씩 받은 어린이가 ${q}명이고 ${t%c}장을 받은 어린이가 1명입니다.`,`마지막 어린이는 한 장도 받지 못했으므로 1명이 더 있습니다.`,`따라서 줄을 서 있는 어린이는 ${q}+1+1=${q+2}(명)입니다.`)};}});
  add({n:37,name:"하루 생산량을 한 시간으로 바꿔 나누어 담기",page:107,keyPage:K5,variants:[{a:950,b:912},{a:1080,b:1296},{a:1170,b:936},{a:884,b:624}],make:({a,b})=>{
    const per=b/24;
    return {prompt:`어느 공장에서 ㉮ 기계는 종이컵을 한 시간 동안에 ${a}개 만들고 ㉯ 기계는 상자를 하루 동안에 ${b}개 만든다. ㉯ 기계가 한 시간 동안에 만든 상자에 ㉮ 기계가 한 시간 동안에 만든 종이컵을 똑같이 나누어 담으려면 한 상자에 몇 개씩 담아야 하는가? 단, 기계는 하루 24시간 동안 작동한다.`,answer:`${a/per}개`,
      solution:S(`구하는 것은 한 상자에 담아야 하는 종이컵의 수입니다.`,`하루는 24시간이므로 ㉯ 기계가 한 시간 동안 만드는 상자는 ${b}÷24=${per}(개)입니다.`,`㉮ 기계가 한 시간 동안 만든 종이컵 ${a}개를 상자 ${per}개에 똑같이 나누어 담습니다.`,`따라서 한 상자에 ${a}÷${per}=${a/per}(개)씩 담아야 합니다.`)};}});
  add({n:38,name:"구슬 한 개의 무게를 추의 개수로 비교하기",page:107,keyPage:K5,variants:[{n1:39,w1:819,n2:27,w2:945},{n1:28,w1:1204,n2:36,w2:1224},{n1:45,w1:1125,n2:32,w2:1056},{n1:24,w1:936,n2:35,w2:1155}],make:({n1,w1,n2,w2})=>{
    const u1=w1/n1,u2=w2/n2,heavy=u2>u1?"빨간":"파란";
    return {prompt:`파란 구슬 ${n1}개의 무게는 추 ${w1}개의 무게와 같고, 빨간 구슬 ${n2}개의 무게는 추 ${w2}개의 무게와 같다. 추의 무게가 모두 같을 때 구슬 한 개의 무게는 어떤 구슬이 추 몇 개 만큼 더 무거운지 구하여라.`,answer:`${heavy} 구슬, ${Math.abs(u2-u1)}개`,
      solution:S(`구하는 것은 구슬 한 개의 무게를 추의 개수로 비교한 값입니다.`,`파란 구슬 한 개의 무게는 추 ${w1}÷${n1}=${u1}(개)의 무게와 같습니다.`,`빨간 구슬 한 개의 무게는 추 ${w2}÷${n2}=${u2}(개)의 무게와 같습니다.`,`따라서 ${heavy} 구슬이 추 ${Math.abs(u2-u1)}개 만큼 더 무겁습니다.`)};}});
  add({n:39,name:"기차가 터널을 완전히 통과하는 시간",page:108,keyPage:K6,variants:[{c:120,s:29,L:634},{c:150,s:24,L:570},{c:200,s:35,L:640},{c:180,s:22,L:524}],make:({c,s,L})=>{
    const d=c+L;
    return {prompt:`길이가 ${c}m인 기차가 1초에 ${s}m를 달린다고 한다. 이 기차가 ${L}m의 터널을 완전히 통과하는 데는 몇 초가 걸리겠는가?`,answer:`${d/s}초`,
      solution:S(`구하는 것은 기차가 터널을 완전히 통과하는 데 걸리는 시간입니다.`,`기차가 터널을 완전히 통과하려면 기차의 길이와 터널의 길이를 더한 거리를 달려야 합니다.`,`달려야 하는 거리는 ${c}+${L}=${d}(m)입니다.`,`따라서 걸리는 시간은 ${d}÷${s}=${d/s}(초)입니다.`)};}});
  add({n:40,name:"1g당 가격이 더 싼 초콜릿 23개의 금액",page:108,keyPage:K6,variants:[{a:[45,720],b:[60,900],k:23},{a:[40,680],b:[25,450],k:26},{a:[35,560],b:[50,750],k:18},{a:[55,770],b:[40,600],k:21}],make:({a,b,k})=>{
    const ua=a[1]/a[0],ub=b[1]/b[0],cheap=ua<ub?a:b,name=ua<ub?"가":"나";
    const tb=table([["초콜릿","가","나"],["무게",`${a[0]}g`,`${b[0]}g`],["가격",`${a[1]}원`,`${b[1]}원`]]);
    return {prompt:`<div style='display:flex;align-items:center;gap:14px;flex-wrap:wrap'><span style='flex:1 1 220px'>오른쪽은 두 초콜릿 가와 나의 한 개당 무게와 가격을 나타낸 표이다. 두 초콜릿 중 1g당 가격이 더 싼 초콜릿을 ${k}개 사고 내야 하는 금액은 얼마인가?</span>${tb}</div>`,answer:`${cheap[1]*k}원`,
      solution:S(`구하는 것은 1g당 가격이 더 싼 초콜릿 ${k}개의 금액입니다.`,`가의 1g당 가격은 ${a[1]}÷${a[0]}=${ua}(원)입니다.`,`나의 1g당 가격은 ${b[1]}÷${b[0]}=${ub}(원)입니다.`,`${ua}원과 ${ub}원을 비교하면 ${name} 초콜릿이 1g당 가격이 더 쌉니다.`,`따라서 ${name} 초콜릿 ${k}개의 금액은 ${cheap[1]}×${k}=${cheap[1]*k}(원)입니다.`)};}});
  add({n:41,name:"입장료 합에서 선생님의 수 구하기",page:108,keyPage:K6,variants:[{s:90,a:900,c:500,pay:60000,chg:600},{s:84,a:1200,c:700,pay:75000,chg:1800},{s:75,a:1000,c:600,pay:55000,chg:1000},{s:120,a:800,c:450,pay:70000,chg:4800}],make:({s,a,c,pay,chg})=>{
    const kids=s*c,fee=pay-chg,tf=fee-kids;
    return {prompt:`지안이네 학교 4학년 학생 ${s}명은 선생님들 몇 명과 함께 박물관에 갔다. 입장료가 어른은 ${a}원, 어린이는 ${c}원일 때, 선생님들과 학생들의 입장료로 ${pay}원을 내고 ${chg}원을 거스름돈으로 받았다. 선생님은 몇 명인가?`,answer:`${tf/a}명`,
      solution:S(`구하는 것은 선생님의 수입니다.`,`학생 ${s}명의 입장료는 ${c}×${s}=${kids}(원)입니다.`,`낸 돈에서 거스름돈을 뺀 입장료의 합은 ${pay}−${chg}=${fee}(원)입니다.`,`선생님들의 입장료는 ${fee}−${kids}=${tf}(원)입니다.`,`따라서 선생님은 ${tf}÷${a}=${tf/a}(명)입니다.`)};}});
  add({n:42,name:"두 번 짝을 지은 뒤 짝을 짓지 못한 학생 수",page:108,keyPage:K6,variants:[{b:268,g:284,k:25,l:32},{b:315,g:372,k:30,l:36},{b:246,g:198,k:20,l:28},{b:352,g:415,k:40,l:35}],make:({b,g,k,l})=>{
    const rb=b%k,rg=g%k,paired=b-rb+g-rg,r2=paired%l,left=rb+rg+r2;
    return {prompt:`남학생 ${b}명과 여학생 ${g}명이 1회에는 남학생은 남학생끼리 여학생은 여학생끼리 ${k}명씩 짝을 지었다. 2회에는 1회에서 짝을 지은 남학생과 여학생이 함께 ${l}명씩 짝을 지었다면 1회와 2회에서 짝을 짓지 못한 학생은 모두 몇 명인가?`,answer:`${left}명`,
      solution:S(`구하는 것은 1회와 2회에서 짝을 짓지 못한 학생의 수입니다.`,`1회에서 남학생은 ${b}÷${k}=${Math.floor(b/k)}…${rb}이므로 ${rb}명이 짝을 짓지 못했습니다.`,`1회에서 여학생은 ${g}÷${k}=${Math.floor(g/k)}…${rg}이므로 ${rg}명이 짝을 짓지 못했습니다.`,`1회에서 짝을 지은 학생은 ${b}−${rb}+${g}−${rg}=${paired}(명)입니다.`,`2회에서 ${paired}÷${l}=${Math.floor(paired/l)}…${r2}이므로 ${r2}명이 짝을 짓지 못했습니다.`,`따라서 짝을 짓지 못한 학생은 ${rb}+${rg}+${r2}=${left}(명)입니다.`)};}});
  /* 43번: 겹친 색 테이프 */
  add({n:43,name:"색 테이프를 겹쳐 이어 붙인 길이",page:108,keyPage:K6,variants:[{L:110,k:21,tot:1510},{L:95,k:16,tot:1295},{L:120,k:25,tot:2160},{L:130,k:13,tot:1426}],make:({L,k,tot})=>{
    const sum=L*k,over=(sum-tot)/(k-1);
    const bar=`<rect x='10' y='38' width='145' height='30' fill='#eeeeee' stroke='#222' stroke-width='1.2'/><rect x='105' y='38' width='50' height='30' fill='#c4c4c4' stroke='#222' stroke-width='1.2'/><rect x='155' y='38' width='91' height='30' fill='#eeeeee' stroke='#222' stroke-width='1.2'/><path d='M246 38L252 45L246 52L252 59L246 68' fill='#eeeeee' stroke='#222' stroke-width='1.2'/><path d='M246 38L246 68' stroke='#eeeeee' stroke-width='1.6'/><line x1='105' y1='38' x2='105' y2='68' stroke='#222' stroke-width='1'/><line x1='155' y1='38' x2='155' y2='68' stroke='#222' stroke-width='1'/>`;
    const arc=(a,b,c)=>`<g fill='none' stroke='#222' stroke-width='1' stroke-dasharray='3 2'><path d='M${a} 38Q${a+6} 20 ${c-24} 20'/><path d='M${c+24} 20Q${b-6} 20 ${b} 38'/></g>${T(c,24,`${L}cm`,{fs:12,a:"middle"})}`;
    const fig=SVG(300,80,`길이가 ${L}cm인 색 테이프를 조금씩 겹쳐 이어 붙인 그림. 첫째와 둘째 테이프의 길이가 각각 ${L}cm로 표시되어 있다.`,bar+arc(10,155,82)+arc(105,246,175)+T(262,62,"······",{fs:14}),300);
    return {prompt:`그림과 같이 길이가 ${L}cm인 색 테이프 ${k}장을 일정한 길이씩 겹쳐서 이어 붙였다. 이어 붙인 색 테이프 전체의 길이가 ${tot}cm일 때 색 테이프를 몇 cm씩 겹쳐서 이어 붙였는지 구하여라.${fig}`,answer:`${over}cm`,
      solution:S(`구하는 것은 색 테이프를 겹쳐서 붙인 길이입니다.`,`색 테이프 ${k}장의 길이를 모두 더하면 ${L}×${k}=${sum}(cm)입니다.`,`색 테이프를 겹쳐서 이어 붙인 곳은 ${k}−1=${k-1}(군데)입니다.`,`겹쳐서 줄어든 길이는 ${sum}−${tot}=${sum-tot}(cm)입니다.`,`따라서 한 군데에서 겹친 길이는 ${sum-tot}÷${k-1}=${over}(cm)입니다.`)};}});
  add({n:44,name:"리본을 도막으로 자르는 데 걸리는 시간",page:108,keyPage:K6,variants:[{L:98,c:14,t1:6,t2:25},{L:96,c:12,t1:5,t2:20},{L:132,c:12,t1:4,t2:35},{L:84,c:12,t1:7,t2:18}],make:({L,c,t1,t2})=>{
    const pieces=L/c,cuts=pieces-1,tot=cuts*t1+(cuts-1)*t2;
    return {prompt:`길이가 ${L}cm인 리본을 한 도막이 ${c}cm씩 되게 자르려고 한다. 한 번 자르는데 ${t1}초가 걸리고, 다음 도막을 자르기 위해 준비하는데 ${t2}초가 걸린다고 한다. 이와 같은 방법으로 리본을 자르기 시작해서 완전히 자르는 데는 몇 분 몇 초가 걸리는가?`,answer:mins(tot),
      solution:S(`구하는 것은 리본을 완전히 자르는 데 걸리는 시간입니다.`,`${L}÷${c}=${pieces}이므로 리본은 ${pieces}도막이 됩니다.`,`${pieces}도막으로 자르려면 ${pieces}−1=${cuts}(번) 잘라야 합니다.`,`자르는 데 걸리는 시간은 ${t1}×${cuts}=${t1*cuts}(초)입니다.`,`준비하는 횟수는 자르는 횟수보다 1번 적은 ${cuts-1}번이므로 ${t2}×${cuts-1}=${t2*(cuts-1)}(초)입니다.`,`따라서 걸리는 시간은 ${t1*cuts}+${t2*(cuts-1)}=${tot}(초)이므로 ${mins(tot)}입니다.`)};}});
  add({n:45,name:"우윳값이 오른 날짜 구하기",page:108,keyPage:K6,variants:[{mo:3,days:31,p:550,q:630,d:18},{mo:5,days:31,p:480,q:560,d:12},{mo:4,days:30,p:620,q:700,d:21},{mo:10,days:31,p:710,q:790,d:8}],make:({mo,days,p,q,d})=>{
    const tot=p*d+q*(days-d),all=q*days,gap=all-tot;
    return {prompt:`혜경이는 ${mo}월 한 달 동안 매일 우유를 배달시켜 먹었다. 우윳값이 처음에는 한 팩에 ${p}원씩이었는데 도중에 올라 ${q}원씩이 되었다. ${mo}월 한 달 동안 배달시켜 먹은 우윳값이 ${tot}원이라면 우윳값은 며칠부터 올랐는가?`,answer:`${mo}월 ${d+1}일`,
      solution:S(`구하는 것은 우윳값이 오른 날짜입니다.`,`${mo}월은 ${days}일까지 있으므로 ${days}일 내내 ${q}원씩이라면 ${q}×${days}=${all}(원)입니다.`,`실제 우윳값 ${tot}원과의 차이는 ${all}−${tot}=${gap}(원)입니다.`,`오르기 전에는 하루에 ${q}−${p}=${q-p}(원)씩 적으므로 오르기 전의 날수는 ${gap}÷${q-p}=${d}(일)입니다.`,`${mo}월 ${d}일까지 ${p}원씩이었으므로 우윳값은 ${mo}월 ${d+1}일부터 올랐습니다.`)};}});
  add({n:46,name:"썩어서 버린 옥수수의 수 구하기",page:108,keyPage:K6,variants:[{c:650,k:120,s:900,pr:7500},{c:480,k:150,s:750,pr:12000},{c:580,k:140,s:800,pr:13200},{c:720,k:110,s:1000,pr:15800}],make:({c,k,s,pr})=>{
    const cost=c*k,rev=cost+pr,sold=rev/s;
    return {prompt:`어느 채소 가게에서 한 자루에 ${c}원 하는 옥수수를 ${k}자루 사 왔다. 그중 몇 자루는 썩어서 버리고 나머지를 한 자루에 ${s}원씩 받고 모두 팔아 ${pr}원의 이익을 얻었다. 썩어서 버린 옥수수는 몇 자루인가?`,answer:`${k-sold}자루`,
      solution:S(`구하는 것은 썩어서 버린 옥수수의 수입니다.`,`옥수수 ${k}자루를 산 값은 ${c}×${k}=${cost}(원)입니다.`,`이익이 ${pr}원이므로 판 값은 ${cost}+${pr}=${rev}(원)입니다.`,`판 옥수수는 ${rev}÷${s}=${sold}(자루)입니다.`,`따라서 썩어서 버린 옥수수는 ${k}−${sold}=${k-sold}(자루)입니다.`)};}});
  add({n:47,name:"모자라는 돈과 남는 돈으로 가진 돈 구하기",page:109,keyPage:K7,variants:[{n1:10,m:300,n2:8,r:160},{n1:12,m:450,n2:9,r:120},{n1:9,m:280,n2:6,r:140},{n1:15,m:360,n2:11,r:120}],make:({n1,m,n2,r})=>{
    const price=(m+r)/(n1-n2);
    return {prompt:`진주가 문구점에서 지우개를 사려고 한다. 지우개를 ${n1}개 사면 ${m}원이 모자라고 ${n2}개를 사면 ${r}원이 남는다고 한다. 진주가 가지고 있는 돈은 모두 얼마인가?`,answer:`${price*n1-m}원`,
      solution:S(`구하는 것은 진주가 가지고 있는 돈입니다.`,`${n1}개를 사면 ${m}원이 모자라고 ${n2}개를 사면 ${r}원이 남으므로, ${n1-n2}개의 값은 ${m}+${r}=${m+r}(원)입니다.`,`지우개 한 개의 값은 ${m+r}÷${n1-n2}=${price}(원)입니다.`,`${n1}개의 값은 ${price}×${n1}=${price*n1}(원)입니다.`,`${m}원이 모자라므로 가지고 있는 돈은 ${price*n1}−${m}=${price*n1-m}(원)입니다.`)};}});
  add({n:48,name:"환율을 이용해 바꿀 수 있는 최대 유로",page:109,keyPage:K7,variants:[{us:1109,jp:895,eu:1238,yen:24400},{us:1180,jp:920,eu:1310,yen:18600},{us:1215,jp:885,eu:1295,yen:31200},{us:1090,jp:905,eu:1180,yen:15700}],make:({us,jp,eu,yen})=>{
    const units=yen/100,won=units*jp,euro=Math.floor(won/eu);
    const tb=table([["다른 나라의 돈","우리나라의 돈"],["미국 1달러",`${us}원`],["일본 100엔",`${jp}원`],["유럽연합 1유로",`${eu}원`]]);
    return {prompt:`어느 날의 환율이 다음과 같다. 인성이는 이날 일본 여행에서 사용하려고 가지고 있던 우리나라 돈 모두를 ${yen}엔으로 바꾸었다. 인성이가 가지고 있던 돈을 유로화로 바꾼다면 최대 몇 유로로 바꿀 수 있겠는가? (단, 환전 수수료는 고려하지 않고 자연수 단위로만 교환 가능하다.)${tb}`,answer:`${euro}유로`,
      solution:S(`구하는 것은 최대 바꿀 수 있는 유로의 수입니다.`,`${yen}엔은 100엔이 ${yen}÷100=${units}(번)이므로 우리나라 돈으로 ${jp}×${units}=${won}(원)입니다.`,`${won}÷${eu}=${euro}…${won%eu}입니다.`,`자연수 단위로만 바꿀 수 있으므로 남는 ${won%eu}원은 바꿀 수 없습니다.`,`따라서 최대 ${euro}유로로 바꿀 수 있습니다.`)};}});
  add({n:49,name:"저금액이 처음으로 많아지는 날",page:109,keyPage:K7,variants:[{a:32600,r:600,b:41600,s:400},{a:28400,r:700,b:37100,s:450},{a:45200,r:500,b:52300,s:350},{a:19800,r:900,b:30400,s:600}],make:({a,r,b,s})=>{
    const gap=b-a,step=r-s,q=Math.floor(gap/step),rem=gap-q*step;
    return {prompt:`어느 날부터 윤아는 ${a}원이 들어 있는 저금통에 하루에 ${r}원씩 저금하고, 도현이는 ${b}원이 들어 있는 저금통에 하루에 ${s}원씩 저금을 시작하였다. 윤아의 저금액이 도현이의 저금액보다 처음으로 많아지는 날은 저금을 시작한 날로부터 며칠째 되는 날인가?`,answer:`${q+1}일`,
      solution:S(`구하는 것은 윤아의 저금액이 처음으로 많아지는 날입니다.`,`처음에는 도현이의 저금액이 ${b}−${a}=${gap}(원) 더 많습니다.`,`하루에 윤아는 ${r}원, 도현이는 ${s}원씩 저금하므로 하루에 ${r}−${s}=${step}(원)씩 차이가 줄어듭니다.`,`${gap}÷${step}=${q}…${rem}입니다.`,rem?`${q}일째에는 도현이의 저금액이 아직 ${rem}원 더 많습니다.`:`${q}일째에는 두 사람의 저금액이 같습니다.`,`${q+1}일째에는 윤아의 저금액이 도현이의 저금액보다 ${(q+1)*step-gap}원 더 많아집니다.`,`따라서 처음으로 많아지는 날은 ${q+1}일째입니다.`)};}});
  /* 11번·16번은 답지가 「문제 교체」로 본책과 다른 문제라 등록하지 않는다. */
  data.sort((x,y)=>x.n-y.n);
  const custom=new Map(),types=[];
  for(const item of data){const id=`4-1s-u3-practice-${item.n}-original`;if(unit.subunits.flatMap(g=>g.types).some(t=>t.id===id))continue;const pools=item.variants.map(v=>item.make(v));const type={id,number:item.n,typeNumber:item.n,book:"silryeok",sourceTier:"silryeok",name:item.name,label:item.name,sourceItemId:id,sourceItemLabel:`확인학습 ${item.n}번`,sourceSection:"practice",sourcePdfPage:item.page,sourcePrintedPage:item.page,sourceVerified:true,publisherKeyVerified:true,sourceMeta:{answerPdfPage:item.keyPage,questionNumber:item.n,matchBasis:`본책 ${item.page}쪽과 답지 PDF ${item.keyPage}쪽 직접 대조`},generatorKey:"silryeok41MulPracticeA",generationMode:"fixed-verified-pool",implementationStatus:"fixed-verified-pool",reviewLocked:false,reviewReason:`실력 본책 ${item.page}쪽 원문과 답지 PDF ${item.keyPage}쪽을 대조하고 풀이를 독립 확인했습니다.`,difficultyBand:0,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,answerVisualStatus:"not-required",independentAnswerVerified:true};types.push(type);custom.set(id,{type,pools});}
  if(types.length){const group=unit.subunits.find(x=>x.name==="확인학습");if(group)group.types.push(...types);else unit.subunits.push({id:`${unit.id}-practice`,number:unit.subunits.length+1,name:"확인학습",types});}
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=type=>{const row=custom.get(type?.id);if(!row)return oldKey(type);return type.sourceItemId===row.type.sourceItemId&&type.generatorKey===row.type.generatorKey&&type.sourceVerified===true&&!type.reviewLocked?row.type.generatorKey:"";};
  engine.generate=(type,levelRank,difficultyOffset,seed,variant=0)=>{const row=custom.get(type?.id);if(!row)return oldGenerate(type,levelRank,difficultyOffset,seed,variant);if(!engine.generatorKey(type))return null;const index=((Number(variant)||0)%row.pools.length+row.pools.length)%row.pools.length;return {...row.pools[index],typeId:row.type.id,sourceItemId:row.type.sourceItemId,sourceExact:index===0,publisherAnswerVerified:row.type.publisherKeyVerified&&index===0,officialAnswerVerified:row.type.publisherKeyVerified&&index===0,independentAnswerVerified:true,generationMode:"fixed-verified-pool",verifiedPoolIndex:index,verifiedVariantCount:row.pools.length,verifiedVariantTarget:row.pools.length};};
})();
