// 4-1 실력 확인학습 보류분 6문항(곱셈 11·16·90·99, 이동 71·80): 답지의 문제가 본책과 달라 보류했던 것을 사용자 결정(2026-12-07)에 따라 본책 문제 기준으로 등록한다. 정답은 독립 계산(전수 탐색)으로 확인했다.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1"),engine=window.HSE_GENERATORS;
  if(!semester||!engine)return;
  // ── 조사·문장 도우미 ──
  const hasB=n=>[0,1,3,6,7,8].includes(Math.abs(n)%10);
  const eul=n=>n+(hasB(n)?"을":"를"),gwa=n=>n+(hasB(n)?"과":"와"),iga=n=>n+(hasB(n)?"이":"가"),eun=n=>n+(hasB(n)?"은":"는");
  const ro=n=>n+([0,3,6].includes(n%10)?"으로":"로"),ieo=n=>n+(hasB(n)?"이었":"였");
  const S=(...a)=>a.join(" "),lst=a=>a.join(", ");
  const bx=h=>`<div style='border:1px solid #222;display:table;margin:8px auto;padding:6px 18px;text-align:center'>${h}</div>`;
  const chip=n=>`<span style='display:inline-block;border:1px solid #222;padding:0 5px;margin:0 2px;line-height:1.3'>${n}</span>`;
  const digs=n=>String(n).split("").map(Number),dsum=n=>digs(n).reduce((a,b)=>a+b,0);
  const range=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
  // ── 세로셈 그리기(칸 계산식, 글자·선이 겹치지 않게 격자 위에 놓는다) ──
  const CW=26,RH=34,PX=10,PY=8,INK="#222",LG1={a:"㉠",b:"㉡",c:"㉢",d:"㉣"},LG2={a:"㉮",b:"㉯"};
  const cellsOf=(pat,full,lg)=>[...pat].map((ch,i)=>/[0-9]/.test(ch)?{k:"d",t:ch}:ch==="?"?{k:"b",f:full[i]}:{k:"l",t:lg[ch],f:full[i]});
  const itemSvg=(it,X,Y,ans)=>{
    const cx=X(it.c),cy=Y(it.r),txt=(s,bold)=>`<text x='${cx}' y='${cy+7}' text-anchor='middle' font-size='20' fill='${INK}'${bold?" font-weight='700'":""}>${s}</text>`;
    if(it.k==="d"||it.k==="o")return txt(it.t,false);
    if(it.k==="b")return `<rect x='${cx-11}' y='${cy-13}' width='22' height='26' fill='none' stroke='${INK}' stroke-width='1.3'/>`+(ans?txt(it.f,true):"");
    return ans?txt(it.f,true):txt(it.t,false);
  };
  const sheet=({cols,rows,items,lines,gapAt,gap=0,label,paths=[]},ans)=>{
    const W=PX*2+cols*CW+gap,H=PY*2+rows*RH,X=c=>PX+(c+.5)*CW+(gapAt!==undefined&&c>=gapAt?gap:0),Y=r=>PY+(r+.5)*RH;
    let o="";for(const it of items)o+=itemSvg(it,X,Y,ans);
    for(const l of lines)o+=`<line x1='${l.x1??X(l.c1)-CW/2+2}' y1='${PY+(l.r+1)*RH}' x2='${l.x2??X(l.c2)+CW/2-2}' y2='${PY+(l.r+1)*RH}' stroke='${INK}' stroke-width='1.4'/>`;
    for(const p of paths)o+=p(X,Y);
    return `<svg viewBox='0 0 ${W} ${H}' role='img' aria-label='${label}' style='display:block;width:min(100%,${W}px);height:auto;margin:8px auto;font-family:inherit'>${o}</svg>`;
  };
  // 곱셈 세로셈: p={a,b,rows,tot}(패턴 문자열), A·B 실제 수
  const mulLayout=(p,A,B,lg,off=0,r0=0)=>{
    const F={a:String(A),b:String(B),rows:digs(B).reverse().map(d=>String(A*d)),tot:String(A*B)};
    const lines=[[p.a,F.a,0],[p.b,F.b,0],...p.rows.map((r,i)=>[r,F.rows[i],i]),[p.tot,F.tot,0]];
    const m=Math.max(...lines.map(([s,,sh])=>s.length+sh)),cols=m+1,R=cols-1,items=[];
    lines.forEach(([pat,full,sh],ri)=>{const cs=cellsOf(pat,full,lg);cs.forEach((c,i)=>items.push({...c,c:off+R-sh-(pat.length-1-i),r:r0+ri}));});
    items.push({k:"o",t:"×",c:off,r:r0+1});
    const last=1+p.rows.length,rules=[{r:r0+1,c1:off,c2:off+R}];
    if(p.rows.length>1)rules.push({r:r0+last,c1:off,c2:off+R});
    return {cols,items,lines:rules};
  };
  const mulSvg=(p,A,B,lg,label,ans)=>{const L=mulLayout(p,A,B,lg);return sheet({...L,rows:p.rows.length+3,label},ans);};
  // 나눗셈 세로셈
  const divSvg=(p,lg,label,ans)=>{
    const ld=p.pd.length,ln=p.pn.length,d=p.d,nn=String(p.n),first=Number(nn.slice(0,ld))>=d?ld:ld+1,e0=ld+first-1,items=[],lines=[],last=ld+ln-1,gap=14;
    const put=(pat,full,endCol,r)=>{const cs=cellsOf(pat,full,lg);cs.forEach((c,i)=>items.push({...c,c:endCol-(pat.length-1-i),r}));};
    put(p.pd,String(d),ld-1,1);put(p.pn,nn,last,1);put(p.pq,p.q,last,0);
    const spans=[];
    p.pr.forEach((pat,i)=>{const end=i%2===0?e0+i/2:e0+(i+1)/2,r=2+i;put(pat,p.rows[i],end,r);spans.push({r,s:end-pat.length+1,e:end});});
    spans.forEach((sp,i)=>{if(i%2===0){const nx=spans[i+1];const s=nx?Math.min(sp.s,nx.s):sp.s,e=nx?Math.max(sp.e,nx.e):sp.e;lines.push({r:sp.r,c1:s,c2:e});}});
    const remR=2+p.pr.length;
    if(p.pr.length){put(p.pm,p.rem,last,remR);}
    const rows=p.pr.length?3+p.pr.length:2;
    return sheet({cols:ld+ln,rows,items,lines,gapAt:ld,gap,label,paths:[(X,Y)=>{const xb=X(ld)-CW/2-9,yt=PY+RH,yb=PY+2*RH;return `<path d='M${xb} ${yt}Q${xb+11} ${(yt+yb)/2} ${xb} ${yb}' fill='none' stroke='${INK}' stroke-width='1.4'/><line x1='${xb}' y1='${yt}' x2='${X(last)+CW/2}' y2='${yt}' stroke='${INK}' stroke-width='1.4'/>`;}]},ans);
  };
  // 두 소문항 나란히(87)
  const twoSvg=(p1,p2,label,ans)=>{
    const L1=mulLayout(p1.p,p1.A,p1.B,LG1,0,1),L2=mulLayout(p2.p,p2.A,p2.B,LG1,L1.cols+1,1),items=[...L1.items,...L2.items,{k:"o",t:"(1)",c:0,r:0},{k:"o",t:"(2)",c:L1.cols+1,r:0}];
    const rows=Math.max(p1.p.rows.length,p2.p.rows.length)+4;
    return sheet({cols:L1.cols+L2.cols+1,rows,items,lines:[...L1.lines,...L2.lines],label},ans);
  };
  const fits=(pat,s)=>pat.length===s.length&&[...pat].every((c,i)=>!/[0-9]/.test(c)||c===s[i]);
  const lastFits=(pat,s)=>{const c=pat[pat.length-1];return !/[0-9]/.test(c)||c===s[s.length-1];};
  const pairInfo=(form,p)=>{const st1=[],st2=[];for(let a=1;a<=9;a++)for(let b=1;b<=9;b++){if(a===b)continue;const {A,B}=form(a,b),rows=digs(B).reverse().map(d=>String(A*d)),tot=String(A*B);if(!p.rows.every((r,i)=>lastFits(r,rows[i]))||!lastFits(p.tot,tot))continue;st1.push([a,b]);if(p.rows.every((r,i)=>fits(r,rows[i]))&&fits(p.tot,tot))st2.push([a,b]);}return {st1,st2};};
  const divSteps=(d,n)=>{const s=String(n),ld=String(d).length;let i=ld,cur=Number(s.slice(0,i));if(cur<d){i++;cur=Number(s.slice(0,i));}let q="";const rows=[];for(;;){const qd=Math.floor(cur/d);q+=qd;rows.push(String(qd*d));const rem=cur-qd*d;if(i===s.length)return {q,rows,rem:String(rem)};cur=rem*10+Number(s[i]);rows.push(String(cur));i++;}};
  const divAll=p=>{const out=[],ld=p.pd.length,ln=p.pn.length;for(let d=10**(ld-1);d<10**ld;d++){if(!fits(p.pd,String(d)))continue;for(let n=10**(ln-1);n<10**ln;n++){if(!fits(p.pn,String(n)))continue;const s=divSteps(d,n);if(!fits(p.pq,s.q)||s.rows.length!==p.pr.length||!p.pr.every((r,i)=>fits(r,s.rows[i]))||!fits(p.pm,s.rem))continue;out.push([d,n]);}}return out;};
  // ── 일곱 획 숫자(디지털시계) ──
  const SEG={0:"abcdef",2:"abged",5:"afgcd",6:"afgedc",8:"abcdefg"};
  const digitPath=(d,x,y,w,h)=>{
    if(d===1)return `M${x+w/2} ${y}V${y+h}`;
    const m=y+h/2,L={a:[x,y,x+w,y],b:[x+w,y,x+w,m],c:[x+w,m,x+w,y+h],d:[x,y+h,x+w,y+h],e:[x,m,x,y+h],f:[x,y,x,m],g:[x,m,x+w,m]};
    return [...SEG[d]].map(k=>`M${L[k][0]} ${L[k][1]}L${L[k][2]} ${L[k][3]}`).join("");
  };
  // 디지털시계를 아래쪽 거울에 비춘 모습(위아래가 뒤집혀 보인다). 숫자 0~9 중 0·1·2·5·6·8만 쓴다.
  const mirrorClock=(h,m)=>{
    const ds=[Math.floor(h/10),h%10,Math.floor(m/10),m%10],xs=[26,58,114,146],y0=22,H=44,W=22;
    const dig=ds.map((d,i)=>digitPath(d,xs[i],y0,W,H)).join("");
    const dots=[[96,y0+H*0.3],[96,y0+H*0.7]].map(([cx,cy])=>`<rect x='${cx-3}' y='${cy-3}' width='6' height='6' fill='${INK}'/>`).join("");
    const cy=y0+H/2;
    return `<svg viewBox='0 0 192 88' role='img' aria-label='아래쪽 거울에 비친 디지털시계' style='display:block;width:min(100%,260px);height:auto;margin:8px auto;font-family:inherit'><rect x='3' y='3' width='186' height='82' rx='8' fill='#d0d0d0' stroke='${INK}' stroke-width='2.4'/><rect x='12' y='11' width='168' height='66' rx='4' fill='#fff' stroke='#666' stroke-width='1.2'/><g transform='translate(0 ${2*cy}) scale(1 -1)'><path d='${dig}' fill='none' stroke='${INK}' stroke-width='3.6' stroke-linecap='square'/>${dots}</g></svg>`;
  };
  // ── 자석판(5×5) 바둑돌 ──
  const board=(grid,marks)=>{
    const s=28,ox=[8,214],oy=8,svgW=ox[1]+5*s+8,svgH=oy*2+5*s;
    let o="";
    // 왼쪽: 바둑돌이 다 붙은 자석판
    o+=`<rect x='${ox[0]}' y='${oy}' width='${5*s}' height='${5*s}' fill='#fff' stroke='${INK}' stroke-width='1.6'/>`;
    for(let k=1;k<5;k++)o+=`<path d='M${ox[0]+k*s} ${oy}V${oy+5*s}M${ox[0]} ${oy+k*s}H${ox[0]+5*s}' stroke='#555' stroke-width='1'/>`;
    grid.forEach((row,i)=>[...row].forEach((c,j)=>{const cx=ox[0]+(j+.5)*s,cy=oy+(i+.5)*s;o+=`<circle cx='${cx}' cy='${cy}' r='10.5' fill='${c==="B"?INK:"#fff"}' stroke='${INK}' stroke-width='1.3'/>`;}));
    // 화살표
    const ax=ox[0]+5*s+14,ay=oy+2.5*s;
    o+=`<path d='M${ax} ${ay-5}H${ax+18}V${ay-11}L${ax+32} ${ay}L${ax+18} ${ay+11}V${ay+5}H${ax}Z' fill='#fff' stroke='${INK}' stroke-width='1.4' stroke-linejoin='round'/>`;
    // 오른쪽: ○표 한 곳만 바둑돌이 남은 자석판
    o+=`<rect x='${ox[1]}' y='${oy}' width='${5*s}' height='${5*s}' fill='#fff' stroke='${INK}' stroke-width='1.6'/>`;
    for(let k=1;k<5;k++)o+=`<path d='M${ox[1]+k*s} ${oy}V${oy+5*s}M${ox[1]} ${oy+k*s}H${ox[1]+5*s}' stroke='#555' stroke-width='1'/>`;
    for(const [i,j] of marks)o+=`<circle cx='${ox[1]+(j-.5)*s}' cy='${oy+(i-.5)*s}' r='10.5' fill='#fff' stroke='${INK}' stroke-width='1.3'/>`;
    return `<svg viewBox='0 0 ${svgW} ${svgH}' role='img' aria-label='바둑돌이 붙은 자석판과 돌리고 뒤집은 뒤 바둑돌이 남은 자리' style='display:block;width:min(100%,${svgW}px);height:auto;margin:8px auto;font-family:inherit'>${o}</svg>`;
  };
  // 자석판을 시계 방향으로 k번(90°씩) 돌린 뒤 뒤집은 결과: 결과의 (i,j)칸에 오는 처음 칸 [행,열](0부터)
  const turnMap=(k,flip,n=5)=>{
    let g=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>[i,j]));
    for(let t=0;t<k;t++)g=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>g[n-1-j][i]));
    if(flip==="right")g=g.map(r=>[...r].reverse());else g=[...g].reverse();
    return g;
  };
  // ── 등록 자료 ──
  const data3=[],data4=[];
  // 곱셈 11번
  data3.push({n:11,name:"거스름돈으로 받은 동전 중 십 원짜리의 개수",page:104,keyPage:43,
    variants:[{p:850,k:15,paid:13000,c:7},{p:720,k:12,paid:9000,c:7},{p:920,k:16,paid:15000,c:7},{p:920,k:14,paid:13000,c:8}],
    make:({p,k,paid,c})=>{
      const cost=p*k,ch=paid-cost,ext=ch-10*c,sols=[];
      for(let a=0;a<=c;a++)for(let b=0;a+b<=c;b++)for(let d=0;a+b+d<=c;d++){const e=c-a-b-d;if(10*a+50*b+100*d+500*e===ch)sols.push([a,b,d,e]);}
      const [a,x,y]=sols[0],parts=[];
      if(x)parts.push(`40원씩 ${x}번`);if(y)parts.push(`90원씩 ${y}번`);
      return {prompt:`정아는 1봉지에 ${p}원인 과자를 ${k}봉지 사고 ${paid}원을 냈다. 거스름돈으로 받은 동전을 세어 보니 모두 ${c}개였다. 이 중 십 원짜리 동전은 몇 개인가?`,answer:`${a}개`,
        solution:S(`거스름돈으로 받은 십 원짜리 동전의 개수를 구하는 문제입니다.`,`과자 값은 ${p}×${k}=${cost}(원)이므로 거스름돈은 ${paid}−${cost}=${ch}(원)입니다.`,
          `거스름돈이 ${ch}원으로 500원보다 적으므로 500원짜리 동전은 없고 10원, 50원, 100원짜리 동전만 있습니다.`,
          `동전 ${c}개가 모두 10원짜리라면 ${c}×10=${10*c}(원)이므로 실제 거스름돈보다 ${ch}−${10*c}=${ext}(원) 적습니다.`,
          `10원짜리 한 개를 50원짜리로 바꾸면 40원, 100원짜리로 바꾸면 90원이 늘어납니다.`,
          `늘어난 금액 ${ext}원을 40원과 90원으로 만드는 방법은 ${parts.join(", ")}뿐입니다.`,
          `따라서 50원짜리는 ${x}개, 100원짜리는 ${y}개이고 10원짜리는 ${c}−${x}−${y}=${a}(개)입니다.`)};
    }});
  // 곱셈 16번
  data3.push({n:16,name:"깨진 유리병을 뺀 수고비 구하기",page:104,keyPage:43,
    variants:[{N:936,a:30,b:50,m:37},{N:748,a:40,b:60,m:29},{N:925,a:30,b:80,m:45},{N:864,a:50,b:70,m:36}],
    make:({N,a,b,m})=>{
      const ok=N-m,pay=ok*a,fine=m*b,ans=pay-fine;
      return {prompt:`유리병 한 개를 운반하면 ${a}원씩 수고비를 받고, 한 개를 깨면 수고비도 못 받고 오히려 병값으로 ${b}원씩 물어내야 한다. 운반할 유리병은 모두 ${N}개였지만 운반 도중 ${m}개를 깼다고 하면 얼마의 수고비를 받아야 하겠는가?`,answer:`${ans}원`,
        solution:S(`받아야 할 수고비를 구하는 문제입니다.`,`깨뜨리지 않고 운반한 유리병은 ${N}−${m}=${ok}(개)입니다.`,`운반한 ${ok}개의 수고비는 ${ok}×${a}=${pay}(원)입니다.`,`깨뜨린 ${m}개는 ${b}원씩 물어내야 하므로 ${m}×${b}=${fine}(원)입니다.`,`받아야 할 수고비는 ${pay}−${fine}=${ans}(원)입니다.`)};
    }});
  // 곱셈 90번(세 자리 수 × 세 자리 수 복면산)
  const rowsOf=(A,B)=>digs(B).reverse().map(d=>String(A*d));
  const maskOf=(A,B)=>{const a=String(A),b=String(B),r=rowsOf(A,B),t=String(A*B);return {a:`?${a[1]}?`,b:`${b[0]}?${b[2]}`,rows:[`?${r[0][1]}?`,`${r[1][0]}?${r[1][2]}?`,`?${r[2][1]}?${r[2][3]}`],tot:`${t[0]}?${t[2]}?${t[4]}${t[5]}`};};
  const solve90=p=>{const out=[];for(let A=100;A<1000;A++){if(!fits(p.a,String(A)))continue;for(let B=100;B<1000;B++){if(!fits(p.b,String(B)))continue;const r=rowsOf(A,B),t=String(A*B);if(p.rows.every((x,i)=>fits(x,r[i]))&&fits(p.tot,t))out.push([A,B]);}}return out;};
  data3.push({n:90,name:"곱셈식 □ 안에 알맞은 숫자 (세 자리 × 세 자리)",page:114,keyPage:57,visual:true,
    variants:[{A:415,B:382},{A:449,B:552},{A:337,B:352},{A:289,B:682}],
    make:({A,B})=>{
      const p=maskOf(A,B),sols=solve90(p),rows=rowsOf(A,B),b0=B%10,b2=Math.floor(B/100),c=Math.floor(B/10)%10,box=s=>s.replace(/\?/g,"□"),t=String(A*B);
      const us=range(0,9).filter(u=>(u*b0)%10===Number(t[t.length-1]));
      const base=range(100,999).filter(x=>fits(p.a,String(x))&&us.includes(x%10));
      const s2=base.filter(x=>fits(p.rows[0],String(x*b0))),s3=s2.filter(x=>fits(p.rows[2],String(x*b2)));
      const sv=ans=>mulSvg(p,A,B,LG1,"세 자리 수와 세 자리 수의 곱셈 세로셈 빈칸 그림",ans);
      return {prompt:`□ 안에 알맞은 숫자를 써넣어라.<br>${sv(false)}`,answer:`${A}×${B}=${A*B}`,answerVisual:sv(true),
        solution:S(`곱셈식의 □ 안에 알맞은 숫자를 구하는 문제입니다.`,
          `곱의 일의 자리가 ${t[t.length-1]}이고 곱하는 수의 일의 자리가 ${b0}이므로 곱해지는 수의 일의 자리는 ${us.join(" 또는 ")}입니다.`,
          `첫째 줄 ${box(p.rows[0])}은 (곱해지는 수)×${b0}이고 세 자리 수이므로 곱해지는 수는 ${s2.join(", ")} 중 하나입니다.`,
          s3.length===1?`셋째 줄 ${box(p.rows[2])}은 (곱해지는 수)×${b2}이고 네 자리 수이므로 곱해지는 수는 ${A}입니다.`:`셋째 줄 ${box(p.rows[2])}은 (곱해지는 수)×${b2}이므로 곱해지는 수는 ${s3.join(", ")} 중 하나입니다.`,
          s3.length===1?`둘째 줄 ${box(p.rows[1])}은 ${A}×(곱하는 수의 십의 자리)이므로 ${A}×${c}=${A*c}에서 곱하는 수의 십의 자리는 ${c}입니다.`:`둘째 줄 ${box(p.rows[1])}과 곱 ${box(p.tot)}까지 맞는 것은 ${A}×${B}뿐입니다.`,
          `${A}×${B}=${A*B}이고 곱도 ${box(p.tot)}과 같은 모양입니다.`,
          `따라서 □ 안에 알맞은 숫자는 정답 그림에 쓴 수입니다.`)};
    }});
  // 곱셈 99번(나눗셈 ㄱㄴ)
  const LGD={a:"ㄱ",b:"ㄴ"};
  const div99=(d,n)=>{const s=divSteps(d,n);return {d,n,q:s.q,rem:s.rem,rows:[s.rows[0],s.rows[1],s.rows[2]],pd:`${String(d)[0]}?`,pn:"????",pq:"ab",pr:[`?${s.rows[0][1]}?`,"???",s.rows[2]],pm:s.rem};};
  const solve99=p=>{const out=[];for(let d=10;d<100;d++){if(!fits(p.pd,String(d)))continue;for(let n=Math.ceil(1000/d)*d;n<10000;n+=d){const s=divSteps(d,n);if(s.q.length!==2||s.q[0]===s.q[1]||s.rows.length!==3)continue;if(p.pr.every((x,i)=>fits(x,s.rows[i]))&&fits(p.pm,s.rem))out.push([d,n,s.q]);}}return out;};
  data3.push({n:99,name:"나눗셈식에서 서로 다른 숫자 ㄱ과 ㄴ의 합",page:115,keyPage:58,visual:true,
    variants:[{d:46,n:1610},{d:45,n:2070},{d:37,n:2109},{d:53,n:1696}],
    make:({d,n})=>{
      const p=div99(d,n),sols=solve99(p),q0=Number(p.q[0]),q1=Number(p.q[1]),box=s=>s.replace(/\?/g,"□"),sum=q0+q1;
      const dl=range(10,99).filter(x=>fits(p.pd,String(x))&&p.rows[2]%x===0&&p.rows[2]/x<=9);
      const cands=range(1,9).filter(c=>fits(p.pr[0],String(d*c)));
      const sv=ans=>divSvg(p,LGD,`${p.pd.replace(/\?/g,"□")}로 나누는 세로셈의 빈칸과 ㄱ, ㄴ 그림`,ans);
      return {prompt:`ㄱ과 ㄴ이 서로 다른 숫자를 나타낼 때 ㄱ과 ㄴ의 합을 구하여라.<br>${sv(false)}`,answer:`${sum}`,answerVisual:sv(true),
        solution:S(`ㄱ과 ㄴ의 합을 구하는 문제입니다.`,
          `나누어떨어지므로 마지막 곱 ${p.rows[2]}은 (나누는 수)×(몫의 일의 자리 ㄴ)입니다.`,
          `나누는 수는 ${box(p.pd)} 꼴의 두 자리 수이므로 ${p.rows[2]}=${d}×${q1}에서 나누는 수는 ${d}, ㄴ=${q1}입니다.`,
          `나누는 수 ${d}에 한 자리 수를 곱해 ${box(p.pr[0])} 꼴의 세 자리 수가 되는 경우는 ${cands.map(c=>`${d}×${c}=${d*c}`).join(", ")}입니다.`,
          cands.length>1?`ㄱ과 ㄴ은 서로 다른 숫자이고 ㄴ=${q1}이므로 ㄱ=${q0}입니다.`:`이 경우뿐이므로 ㄱ=${q0}입니다.`,
          `나눗셈은 ${n}÷${d}=${p.q}이므로 ㄱ+ㄴ=${q0}+${q1}=${sum}입니다.`)};
    }});
  // 이동 71번(거울에 비친 디지털시계)
  const SH={0:"0",1:"1",2:"5",5:"2",8:"8",6:"e"},FL={0:0,1:1,2:5,5:2,8:8,6:null};
  data4.push({n:71,name:"아래쪽 거울에 비친 디지털시계의 시각",page:124,keyPage:71,
    variants:[{h:5,m:26},{h:10,m:52},{h:12,m:58},{h:6,m:15}],
    make:({h,m})=>{
      const ds=[Math.floor(h/10),h%10,Math.floor(m/10),m%10],shown=ds.map(d=>SH[d]);
      return {prompt:`수정이는 디지털시계의 아래쪽에 거울을 비춰 보았더니 다음과 같았다. 지금 시각은 몇 시 몇 분인가?<br>${mirrorClock(h,m)}`,answer:`${h}시 ${m}분`,
        solution:S(`거울 속 디지털시계를 보고 지금 시각을 구하는 문제입니다.`,`거울을 아래쪽에 놓으면 위아래가 뒤집혀 보이므로 거울 속 모양을 다시 위아래로 뒤집으면 지금 시각의 숫자가 됩니다.`,
          `위아래로 뒤집으면 0, 1, 8은 그대로이고 2와 5는 서로 바뀌며 6은 e 모양이 됩니다.`,
          `거울 속 숫자 모양은 왼쪽부터 차례로 ${shown.join(", ")}이므로 처음 숫자는 ${ds.join(", ")}입니다.`,
          `따라서 지금 시각은 ${h}시 ${m}분입니다.`)};
    }});
  // 이동 80번(자석판의 바둑돌)
  const ORD=["첫째","둘째","셋째","넷째","다섯째"],FLIPW={right:"오른쪽으로",down:"아래쪽으로",up:"위쪽으로"};
  const opText=o=>`시계 ${o.rot==="cw"?"":"반대 "}방향으로 ${o.deg}°만큼 돌리고 ${FLIPW[o.flip]} 뒤집었더니`;
  const GO=[
    {rot:"ccw",deg:270,flip:"right",grid:["WBWBW","BBBWB","WBWBB","WBBBW","BWWBW"],marks:[[1,3],[1,5],[2,2],[2,5],[3,2],[3,3],[3,4],[3,5],[4,1],[4,4],[5,1],[5,3],[5,5]]},
    {rot:"cw",deg:90,flip:"down",grid:["BBBWW","BWWBB","WWWBB","WWWWW","WWWBB"],marks:[[1,1],[1,3],[1,5],[2,2],[2,3],[2,5],[3,1],[3,5],[4,1],[4,2],[4,4],[5,3],[5,5]]},
    {rot:"ccw",deg:90,flip:"up",grid:["WBBWB","WWWBW","BBWWW","WWWBB","BBWWB"],marks:[[1,1],[1,3],[1,4],[1,5],[2,3],[2,5],[3,1],[3,4],[3,5],[4,2],[4,4],[5,1],[5,5]]},
    {rot:"cw",deg:270,flip:"right",grid:["BWWBW","WBBWB","BWWBB","WWWBW","WWWBB"],marks:[[1,1],[1,3],[2,1],[2,2],[2,3],[2,5],[3,1],[3,3],[4,4],[4,5],[5,2],[5,4],[5,5]]}
  ];
  data4.push({n:80,name:"돌리고 뒤집은 자석판에 남은 검은 바둑돌",page:125,keyPage:72,draw:true,variants:GO,
    make:o=>{
      const quarter=(o.rot==="cw"?o.deg/90:4-o.deg/90)%4,mp=turnMap(quarter,o.flip);
      const byRow=[];let black=0;
      for(let r=1;r<=5;r++){
        const cells=o.marks.filter(([i])=>i===r).map(([i,j])=>{const [a,b]=mp[i-1][j-1],col=o.grid[a][b];if(col==="B")black++;return {a:a+1,b:b+1,col};});
        if(cells.length)byRow.push(`오른쪽 그림의 ${ORD[r-1]} 줄의 ○표는 처음 그림의 ${cells.map(x=>`(${x.a}, ${x.b})`).join(", ")}에 있던 바둑돌이고 ${cells.map(x=>x.col==="B"?"검은색":"흰색").join(", ")}입니다.`);
      }
      const transpose=mp[0][1][0]===1&&mp[0][1][1]===0;
      return {prompt:`바둑돌이 자석판에 왼쪽 그림과 같이 붙어 있다. 이 자석판을 ${opText(o)} 바둑돌이 몇 개 떨어져서 오른쪽 그림의 ○표 한 곳에만 남았다. 남은 바둑돌 중에서 검은색 바둑돌은 몇 개인가?<br>${board(o.grid,o.marks)}`,answer:`${black}개`,
        solution:S(`남은 바둑돌 중 검은색 바둑돌의 개수를 구하는 문제입니다.`,
          transpose?`자석판을 돌리고 뒤집으면 처음 그림의 위에서 □째 줄은 오른쪽 그림의 왼쪽에서 □째 세로줄이 되고, 처음 그림의 왼쪽에서 △째 줄은 오른쪽 그림의 위에서 △째 가로줄이 됩니다.`:`자석판을 돌리고 뒤집으면 처음 그림의 위에서 □째 줄은 오른쪽 그림의 오른쪽에서 □째 세로줄이 되고, 처음 그림의 왼쪽에서 △째 줄은 오른쪽 그림의 아래에서 △째 가로줄이 됩니다.`,
          `처음 그림의 칸은 (위에서 몇째 줄, 왼쪽에서 몇째 칸)으로 나타냅니다.`,...byRow,`따라서 남은 검은색 바둑돌은 모두 ${black}개입니다.`)};
    }});
  // ── 등록 ──
  const register=(unitNo,prefix,gkey,data)=>{
    const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===unitNo);
    if(!unit)return;
    const custom=new Map(),types=[];
    for(const item of data){
      const id=`4-1s-u${unitNo}-practice-${item.n}-original`;
      if(unit.subunits.flatMap(g=>g.types).some(t=>t.id===id))continue;
      const pools=item.variants.map(v=>item.make(v)),hasVisual=pools.every(x=>x.answerVisual);
      const type={id,number:item.n,typeNumber:item.n,book:"silryeok",sourceTier:"silryeok",name:item.name,label:item.name,sourceItemId:id,sourceItemLabel:`확인학습 ${item.n}번`,sourceSection:"practice",sourcePdfPage:item.page,sourcePrintedPage:item.page,sourceVerified:true,publisherKeyVerified:false,
        sourceMeta:{answerPdfPage:item.keyPage,questionNumber:item.n,matchBasis:`본책 ${item.page}쪽 기준(답지 PDF ${item.keyPage}쪽과 문제가 달라 본책 문제로 등록)`},generatorKey:gkey,generationMode:"fixed-verified-pool",implementationStatus:"fixed-verified-pool",reviewLocked:false,
        reviewReason:`답지의 문제와 본책 ${item.page}쪽 문제가 달라, 사용자 결정에 따라 본책 문제 기준으로 등록했습니다. 정답은 독립 계산으로 확인했습니다.`,difficultyBand:0,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,sameForAllDifficulties:true,automaticGrading:true,
        answerVisualRequired:hasVisual,answerVisualStatus:hasVisual?"verified":"not-required",independentAnswerVerified:true};
      types.push(type);custom.set(id,{type,pools});
    }
    if(types.length){const group=unit.subunits.find(x=>x.name==="확인학습");if(group)group.types.push(...types);else unit.subunits.push({id:`${unit.id}-practice`,number:unit.subunits.length+1,name:"확인학습",types});}
    const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
    engine.generatorKey=type=>{const row=custom.get(type?.id);if(!row)return oldKey(type);return type.sourceItemId===row.type.sourceItemId&&type.generatorKey===row.type.generatorKey&&type.sourceVerified===true&&!type.reviewLocked?row.type.generatorKey:"";};
    engine.generate=(type,levelRank,difficultyOffset,seed,variant=0)=>{const row=custom.get(type?.id);if(!row)return oldGenerate(type,levelRank,difficultyOffset,seed,variant);if(!engine.generatorKey(type))return null;const index=((Number(variant)||0)%row.pools.length+row.pools.length)%row.pools.length;return {...row.pools[index],typeId:row.type.id,sourceItemId:row.type.sourceItemId,sourceExact:index===0,publisherAnswerVerified:false,officialAnswerVerified:false,independentAnswerVerified:true,generationMode:"fixed-verified-pool",verifiedPoolIndex:index,verifiedVariantCount:row.pools.length,verifiedVariantTarget:row.pools.length};};
  };
  register(3,"mul","silryeok41HoldPracticeMul",data3);
  register(4,"move","silryeok41HoldPracticeMove",data4);
})();
