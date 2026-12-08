// 4-1 실력 3단원 곱셈과 나눗셈 확인학습 50~98번(90번 보류): 본책 109~115쪽·답지 PDF 50~58쪽 대조와 독립 계산이 끝난 문항만 등록한다.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1"),engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===3);
  if(!unit||!engine)return;
  const PUZ={"87":[{"p1":{"A":394,"B":27,"a":"39?","b":"?7","rows":["2758","?88"],"tot":"1?6?8"},"p2":{"A":614,"B":26,"a":"?14","b":"2?","rows":["3684","12?8"],"tot":"1?9?4"}},{"p1":{"A":484,"B":26,"a":"48?","b":"?6","rows":["2904","?68"],"tot":"1?5?4"},"p2":{"A":516,"B":32,"a":"?16","b":"3?","rows":["1032","15?8"],"tot":"1?5?2"}},{"p1":{"A":316,"B":34,"a":"31?","b":"?4","rows":["1264","?48"],"tot":"1?7?4"},"p2":{"A":384,"B":67,"a":"?84","b":"6?","rows":["2688","23?4"],"tot":"2?7?8"}},{"p1":{"A":373,"B":27,"a":"37?","b":"?7","rows":["2611","?46"],"tot":"1?0?1"},"p2":{"A":314,"B":54,"a":"?14","b":"5?","rows":["1256","15?0"],"tot":"1?9?6"}}],"88":[{"A":413,"B":36,"a":"a13","b":"3b","rows":["2c78","1d39"],"tot":"14868"},{"A":535,"B":75,"a":"a35","b":"7b","rows":["2c75","3d45"],"tot":"40125"},{"A":719,"B":26,"a":"a19","b":"2b","rows":["4c14","1d38"],"tot":"18694"},{"A":868,"B":83,"a":"a68","b":"8b","rows":["2c04","6d44"],"tot":"72044"}],"91":[{"A":3785,"B":48,"a":"3?85","b":"??","rows":["3?280","?5?4?"],"tot":"18??80"},{"A":3689,"B":59,"a":"3?89","b":"??","rows":["3?201","?8?4?"],"tot":"21??51"},{"A":7829,"B":29,"a":"7?29","b":"??","rows":["7?461","?5?5?"],"tot":"22??41"},{"A":8737,"B":48,"a":"8?37","b":"??","rows":["6?896","?4?4?"],"tot":"41??76"}],"96":[{"A":5283,"B":49,"a":"????","b":"?9","rows":["?7547","?????"],"tot":"258867"},{"A":4231,"B":65,"a":"????","b":"?5","rows":["?1155","?????"],"tot":"275015"},{"A":7757,"B":58,"a":"????","b":"?8","rows":["?2056","?????"],"tot":"449906"},{"A":8857,"B":32,"a":"????","b":"?2","rows":["?7714","?????"],"tot":"283424"}],"92":[{"a":8,"b":3,"A":"a?ba","B":"ab","rows":["?????","????4"],"tot":"?????4","x":"4"},{"a":4,"b":9,"A":"a?ba","B":"ab","rows":["?????","????6"],"tot":"?????6","x":"6"},{"a":7,"b":8,"A":"a?ba","B":"ab","rows":["?????","????9"],"tot":"?????6","x":"9"},{"a":9,"b":5,"A":"a?ba","B":"ab","rows":["?????","????1"],"tot":"?????5","x":"1"}],"93":[{"N":43,"a":"ab","b":"ab","rows":["??9","??2"],"tot":"1??9"},{"N":37,"a":"ab","b":"ab","rows":["??9","??1"],"tot":"1??9"},{"N":36,"a":"ab","b":"ab","rows":["??6","??8"],"tot":"1??6"},{"N":39,"a":"ab","b":"ab","rows":["??1","??7"],"tot":"1??1"}],"94":[{"N":47,"A":407,"a":"a0b","b":"ab","rows":["???9","???8"],"tot":"1???9"},{"N":43,"A":403,"a":"a0b","b":"ab","rows":["???9","???2"],"tot":"1???9"},{"N":46,"A":406,"a":"a0b","b":"ab","rows":["???6","???4"],"tot":"1???6"},{"N":48,"A":408,"a":"a0b","b":"ab","rows":["???4","???2"],"tot":"1???4"}],"95":[{"N":48,"A":48,"B":84,"a":"ab","b":"ba","rows":["1?2","??4"],"tot":"???2"},{"N":36,"A":36,"B":63,"a":"ab","b":"ba","rows":["1?8","??6"],"tot":"???8"},{"N":46,"A":46,"B":64,"a":"ab","b":"ba","rows":["1?4","??6"],"tot":"???4"},{"N":49,"A":49,"B":94,"a":"ab","b":"ba","rows":["1?6","??1"],"tot":"???6"}],"97":[{"d":27,"n":715,"q":"26","rem":"13","rows":["54","175","162"],"pd":"27","pn":"?15","pq":"??","pr":["?4","1?5","??2"],"pm":"13"},{"d":38,"n":517,"q":"13","rem":"23","rows":["38","137","114"],"pd":"38","pn":"?17","pq":"??","pr":["?8","1?7","??4"],"pm":"23"},{"d":29,"n":564,"q":"19","rem":"13","rows":["29","274","261"],"pd":"29","pn":"?64","pq":"??","pr":["?9","2?4","??1"],"pm":"13"},{"d":45,"n":627,"q":"13","rem":"42","rows":["45","177","135"],"pd":"45","pn":"?27","pq":"??","pr":["?5","1?7","??5"],"pm":"42"}],"98":[{"d":41,"n":802,"q":"19","rem":"23","rows":["41","392","369"],"pd":"4?","pn":"?0?","pq":"?9","pr":["4?","?92","3??"],"pm":"23"},{"d":46,"n":759,"q":"16","rem":"23","rows":["46","299","276"],"pd":"4?","pn":"?5?","pq":"?6","pr":["4?","?99","2??"],"pm":"23"},{"d":36,"n":956,"q":"26","rem":"20","rows":["72","236","216"],"pd":"3?","pn":"?5?","pq":"?6","pr":["7?","?36","2??"],"pm":"20"},{"d":34,"n":594,"q":"17","rem":"16","rows":["34","254","238"],"pd":"3?","pn":"?9?","pq":"?7","pr":["3?","?54","2??"],"pm":"16"}],"83":[{"d":35,"n":755,"q":"21","rem":"20","pd":"35","pn":"7?5","pq":"?1","pr":[],"pm":"20"},{"d":47,"n":676,"q":"14","rem":"18","pd":"47","pn":"6?6","pq":"?4","pr":[],"pm":"18"},{"d":38,"n":945,"q":"24","rem":"33","pd":"38","pn":"9?5","pq":"?4","pr":[],"pm":"33"},{"d":27,"n":455,"q":"16","rem":"23","pd":"27","pn":"4?5","pq":"?6","pr":[],"pm":"23"}]};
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
  // ── 그림(수 카드·공) ──
  const cardsSvg=nums=>{const w=nums.length*40+10;return `<svg viewBox='0 0 ${w} 50' role='img' aria-label='수 카드 ${nums.join(", ")}' style='display:block;width:min(100%,${w}px);height:auto;margin:8px auto;font-family:inherit'>${nums.map((n,i)=>`<rect x='${10+i*40}' y='8' width='30' height='34' fill='none' stroke='${INK}' stroke-width='1.3'/><text x='${25+i*40}' y='32' text-anchor='middle' font-size='20' fill='${INK}'>${n}</text>`).join("")}</svg>`;};
  const ballsSvg=nums=>{const pos=[[70,95],[110,62],[165,60],[120,108],[168,106]];return `<svg viewBox='0 0 230 150' role='img' aria-label='상자 안의 공 5개에 쓰인 수 ${nums.join(", ")}' style='display:block;width:min(100%,230px);height:auto;margin:8px auto;font-family:inherit'><polygon points='30,34 205,26 215,128 22,138' fill='#f2f2f2' stroke='${INK}' stroke-width='1.5'/>${pos.map(([x,y],i)=>`<circle cx='${x}' cy='${y}' r='22' fill='#d0d0d0' stroke='${INK}' stroke-width='1.3'/><text x='${x}' y='${y+7}' text-anchor='middle' font-size='20' font-weight='700' fill='${INK}'>${nums[i]}</text>`).join("")}</svg>`;};
  const data=[
    {n:50,name:"두 문구점의 연필 값 비교하기",page:109,keyPage:50,
      variants:[{p:370,k:12,m:6,d:70,N:78},{p:450,k:9,m:5,d:60,N:60},{p:300,k:15,m:4,d:90,N:64},{p:410,k:11,m:8,d:100,N:72}],
      make:({p,k,m,d,N})=>{
        let q=0;while(q+Math.floor(q/k)<N)q++;
        const a=q*p,h=Math.floor(N/m),b=N*p-h*d,diff=Math.abs(a-b),shop=a<b?"㉮":"㉯",g=N/(k+1);
        return {prompt:`한 자루에 ${p}원 하는 연필이 있다. ㉮ 문구점에서는 연필 ${k}자루를 살 때마다 한 자루씩 더 주고, ㉯ 문구점에서는 ${m}자루를 살 때마다 ${d}원씩 할인하여 준다고 한다. 연필 ${N}자루를 살 때 어느 문구점에서 사는 것이 얼마나 더 싸게 사는 셈인가?`,
          answer:`${shop}문구점, ${diff}원`,
          solution:S(`어느 문구점에서 사는 것이 얼마나 더 싼지 구하는 문제입니다.`,`㉮ 문구점은 ${k}자루를 사면 한 자루를 더 주므로 ${k+1}자루를 ${k}자루 값에 살 수 있습니다.`,`${N}자루는 ${k+1}자루씩 ${g}번이므로 ${k}×${g}=${k*g}(자루) 값만 내면 되고, ${k*g}×${p}=${a}(원)입니다.`,`㉯ 문구점은 ${N}자루 값이 ${N}×${p}=${N*p}(원)입니다.`,`${m}자루마다 ${d}원씩 깎아 주므로 ${N}÷${m}=${h}(번) 할인되어 ${h}×${d}=${h*d}(원)이 깎이고, ${N*p}−${h*d}=${b}(원)입니다.`,`${a}원과 ${b}원을 비교하면 ${shop} 문구점이 ${diff}원 더 쌉니다.`,`따라서 ${shop} 문구점에서 사는 것이 ${diff}원 더 싸게 사는 셈입니다.`)};
      }},
    {n:51,name:"여러 항을 한꺼번에 나눈 몫 구하기",page:109,keyPage:50,
      variants:[{a:2,b:6,n:73,c:10},{a:3,b:5,n:64,c:5},{a:4,b:7,n:58,c:10},{a:5,b:4,n:86,c:5}],
      make:({a,b,n,c})=>{
        const v=a*b+1+c;
        return {prompt:`다음을 ${ro(n)} 나눈 몫을 구하여라.<div style='text-align:center;margin:6px 0'>${a}×${b}×${n}+${n}+${c*n}</div>`,answer:`${v}`,
          solution:S(`식을 ${ro(n)} 나눈 몫을 구하는 문제입니다.`,`${a}×${b}×${n}÷${n}=${a}×${b}=${a*b}입니다.`,`${n}÷${n}=1입니다.`,`${c*n}÷${n}=${c}입니다.`,`세 항이 모두 ${ro(n)} 나누어떨어지므로 몫은 ${a*b}+1+${c}=${v}입니다.`)};
      }},
    {n:52,name:"수 카드로 몫이 가장 작은 나눗셈식 만들기",page:109,keyPage:50,
      variants:[{c:[5,2,7,3,9]},{c:[3,6,1,4,2]},{c:[4,2,6,3,5]},{c:[6,3,7,4,5]}],
      make:({c})=>{
        const sd=[...c].sort((x,y)=>y-x),dv=sd[0]*10+sd[1],rest=sd.slice(2).sort((x,y)=>x-y),nn=rest[0]*100+rest[1]*10+rest[2];
        let best=Infinity;const pm=(arr,pre=[])=>arr.length?arr.flatMap((x,i)=>pm([...arr.slice(0,i),...arr.slice(i+1)],[...pre,x])):[pre];
        for(const p of pm(c)){const q=Math.floor((p[0]*100+p[1]*10+p[2])/(p[3]*10+p[4]));if(q<best)best=q;}
        return {prompt:`다음 5장의 수 카드를 한 번씩 모두 사용하여 (세 자리 수)÷(두 자리 수)의 나눗셈식을 만들려고 한다. 몫이 가장 작은 나눗셈식을 만들었을 때 몫을 구하여라.<br>${cardsSvg(c)}`,answer:`${best}`,
          solution:S(`몫이 가장 작은 나눗셈식을 만들었을 때의 몫을 구하는 문제입니다.`,`몫이 가장 작으려면 나누어지는 수는 작게, 나누는 수는 크게 만들어야 합니다.`,`나누는 두 자리 수는 가장 큰 수 ${sd[0]}, ${sd[1]}로 ${dv}를 만듭니다.`,`나누어지는 세 자리 수는 남은 수 ${lst(rest)}로 만들 수 있는 가장 작은 수 ${nn}입니다.`,`${nn}÷${dv}=${Math.floor(nn/dv)}…${nn%dv}입니다.`,`따라서 몫은 ${best}입니다.`)};
      }},
    {n:53,name:"곱이 어떤 수보다 크게 되는 가장 작은 수",page:109,keyPage:50,
      variants:[{a:278,L:10000},{a:346,L:10000},{a:415,L:20000},{a:523,L:30000}],
      make:({a,L})=>{
        const q=Math.floor(L/a);
        return {prompt:`${gwa(a)} 자연수 ㉠의 곱이 ${L}보다 클 때, ㉠이 될 수 있는 수 중에서 가장 작은 수는 얼마인가?`,answer:`${q+1}`,
          solution:S(`㉠이 될 수 있는 가장 작은 수를 구하는 문제입니다.`,`${L}÷${a}=${q}…${L%a}입니다.`,`${a}×${q}=${a*q}는 ${L}보다 크지 않고, ${a}×${q+1}=${a*(q+1)}은 ${L}보다 큽니다.`,`따라서 ㉠이 될 수 있는 가장 작은 수는 ${q+1}입니다.`)};
      }},
    {n:54,name:"잘못 계산한 값으로 바른 값 구하기",page:109,keyPage:50,
      variants:[{a:254,m:17,r:374},{a:186,m:23,r:713},{a:325,m:14,r:364},{a:412,m:19,r:342}],
      make:({a,m,r})=>{
        const t=r/m,x=t+a,ans=(x+a)*m;
        return {prompt:`어떤 수에 ${eul(a)} 더한 다음 ${eul(m)} 곱해야 할 것을 잘못하여 어떤 수에 ${eul(a)} 뺀 다음 ${eul(m)} 곱하였더니 ${iga(r)} 되었다. 바르게 계산하면 얼마인가?`,answer:`${ans}`,
          solution:S(`바르게 계산한 값을 구하는 문제입니다.`,`잘못 계산한 식은 (어떤 수−${a})×${m}=${r}입니다.`,`어떤 수−${a}=${r}÷${m}=${t}이므로 어떤 수는 ${t}+${a}=${x}입니다.`,`바르게 계산하면 (${x}+${a})×${m}=${x+a}×${m}=${ans}입니다.`,`따라서 바르게 계산한 값은 ${ans}입니다.`)};
      }},
    {n:55,name:"나누어떨어지는 세 자리 수와 네 자리 수의 차",page:110,keyPage:51,
      variants:[{d:67},{d:58},{d:83},{d:91}],
      make:({d})=>{
        const r=999%d,big=999-r,hi=big+d;
        return {prompt:`${ro(d)} 나누어떨어지는 가장 큰 세 자리 자연수와 가장 작은 네 자리 자연수의 차를 구하여라.`,answer:`${hi-big}`,
          solution:S(`두 수의 차를 구하는 문제입니다.`,`999÷${d}=${Math.floor(999/d)}…${r}이므로 ${ro(d)} 나누어떨어지는 가장 큰 세 자리 수는 999−${r}=${big}입니다.`,`${big}보다 ${d} 큰 수 ${big}+${d}=${hi}는 네 자리 수이므로 가장 작은 네 자리 수는 ${hi}입니다.`,`따라서 두 수의 차는 ${hi}−${big}=${hi-big}입니다.`)};
      }},
    {n:56,name:"나눗셈의 몫으로 □ 안에 들어갈 수의 합",page:110,keyPage:51,
      variants:[{h:7,t:9,d:48,q:15},{h:6,t:8,d:37,q:17},{h:5,t:6,d:29,q:18},{h:4,t:7,d:26,q:16}],
      make:({h,t,d,q})=>{
        const xs=range(1,9).filter(x=>Math.floor((h*100+x*10+t)/d)===q),lo=d*q,hi=d*(q+1)-1;
        return {prompt:`다음 나눗셈의 몫은 ${q}이다. 1부터 9까지 숫자 중에서 □ 안에 들어갈 수 있는 수의 합을 구하여라.${bx(`${h}□${t}÷${d}`)}`,answer:`${xs.reduce((a,b)=>a+b,0)}`,
          solution:S(`□ 안에 들어갈 수 있는 수의 합을 구하는 문제입니다.`,`${d}×${q}=${lo}, ${d}×${q+1}=${d*(q+1)}이므로 몫이 ${q}이려면 나누어지는 수는 ${lo} 이상 ${hi} 이하여야 합니다.`,`${h}□${t}가 이 범위에 들어가는 □는 ${lst(xs)}입니다.`,`따라서 합은 ${xs.join("+")}=${xs.reduce((a,b)=>a+b,0)}입니다.`)};
      }},
    {n:57,name:"곱 사이에 들어갈 수 있는 자연수의 개수",page:110,keyPage:51,
      variants:[{a:234,b:21,c:27,d:405,e:18},{a:312,b:15,c:24,d:215,e:36},{a:185,b:34,c:18,d:262,e:27},{a:143,b:52,c:31,d:208,e:47}],
      make:({a,b,c,d,e})=>{
        const X=a*b,Y=d*e,lo=Math.floor(X/c)+1,hi=Math.ceil(Y/c)-1;
        return {prompt:`□ 안에 들어갈 수 있는 자연수는 모두 몇 개인가?${bx(`${a}×${b} &lt; □×${c} &lt; ${d}×${e}`)}`,answer:`${hi-lo+1}개`,
          solution:S(`□ 안에 들어갈 수 있는 자연수의 개수를 구하는 문제입니다.`,`${a}×${b}=${X}, ${d}×${e}=${Y}이므로 ${X} < □×${c} < ${Y}입니다.`,`${X}÷${c}=${Math.floor(X/c)}…${X%c}이므로 □는 ${lo} 이상이어야 합니다.`,`${Y}÷${c}=${Math.floor(Y/c)}…${Y%c}이므로 □는 ${hi} 이하여야 합니다.`,`따라서 □ 안에 들어갈 수 있는 수는 ${lo}부터 ${hi}까지이므로 ${hi}−${lo}+1=${hi-lo+1}(개)입니다.`)};
      }},
    {n:58,name:"나머지가 같은 세 자리 수의 개수",page:110,keyPage:51,
      variants:[{d:27,r:12},{d:34,r:15},{d:45,r:20},{d:19,r:7}],
      make:({d,r})=>{
        const q1=Math.ceil((100-r)/d),q2=Math.floor((999-r)/d);
        return {prompt:`${ro(d)} 나눈 나머지가 ${r}인 세 자리 자연수는 모두 몇 개인가?`,answer:`${q2-q1+1}개`,
          solution:S(`조건에 맞는 세 자리 수의 개수를 구하는 문제입니다.`,`${ro(d)} 나눈 나머지가 ${r}인 수는 ${d}×(몫)+${r}입니다.`,`가장 작은 세 자리 수는 ${d}×${q1}+${r}=${d*q1+r}이고, 가장 큰 세 자리 수는 ${d}×${q2}+${r}=${d*q2+r}입니다.`,`몫이 ${q1}부터 ${q2}까지이므로 ${q2}−${q1}+1=${q2-q1+1}(개)입니다.`,`따라서 모두 ${q2-q1+1}개입니다.`)};
      }},
    {n:59,name:"나머지가 일정한 수 중 가장 가까운 수",page:110,keyPage:51,
      variants:[{d:21,r:5,t:200},{d:17,r:4,t:300},{d:26,r:9,t:500},{d:13,r:8,t:400}],
      make:({d,r,t})=>{
        const b=t-(((t-r)%d)+d)%d,a=b+d,ans=(t-b)<(a-t)?b:a;
        return {prompt:`${ro(d)} 나눈 나머지가 ${r}인 수 중에서 ${t}에 가장 가까운 자연수는 무엇인가?`,answer:`${ans}`,
          solution:S(`${t}에 가장 가까운 수를 구하는 문제입니다.`,`${ro(d)} 나눈 나머지가 ${r}인 수는 ${d}씩 커집니다.`,`${t}보다 작거나 같은 것 중 가장 큰 수는 ${b}이고, ${t}보다 큰 것 중 가장 작은 수는 ${a}입니다.`,`${t}−${b}=${t-b}, ${a}−${t}=${a-t}이므로 ${ans}가 더 가깝습니다.`,`따라서 ${t}에 가장 가까운 수는 ${ans}입니다.`)};
      }},
    {n:60,name:"곱이 어떤 수에 가장 가까운 두 자리 수",page:110,keyPage:51,
      variants:[{a:658,L:10000},{a:527,L:10000},{a:736,L:20000},{a:384,L:15000}],
      make:({a,L})=>{
        const lo=Math.floor(L/a),d1=L-a*lo,d2=a*(lo+1)-L,ans=d1<d2?lo:lo+1;
        return {prompt:`아래 식의 계산 결과가 ${L}에 가장 가까운 수가 되도록 □ 안에 알맞은 두 자리 자연수를 구하여라.${bx(`${a}×□`)}`,answer:`${ans}`,
          solution:S(`□ 안에 알맞은 두 자리 수를 구하는 문제입니다.`,`${L}÷${a}=${lo}…${L%a}이므로 ${a}×${lo}=${a*lo}, ${a}×${lo+1}=${a*(lo+1)}입니다.`,`${L}과의 차는 ${L}−${a*lo}=${d1}, ${a*(lo+1)}−${L}=${d2}입니다.`,`${d1<d2?d1:d2}가 더 작으므로 □ 안에 알맞은 수는 ${ans}입니다.`)};
      }},
    {n:61,name:"몇 배 했을 때 자리 수로 수의 개수 구하기",page:110,keyPage:51,
      variants:[{m:3,k:4},{m:4,k:5},{m:6,k:7},{m:2,k:3}],
      make:({m,k})=>{
        const hi=Math.floor(999/m),lo=Math.ceil(1000/k);
        return {prompt:`어떤 자연수를 ${m}배 하면 세 자리 자연수가 되고, ${k}배 하면 네 자리 자연수가 된다. 어떤 수가 될 수 있는 수는 모두 몇 개인가?`,answer:`${hi-lo+1}개`,
          solution:S(`어떤 수가 될 수 있는 수의 개수를 구하는 문제입니다.`,`${m}배 한 수가 세 자리 수이려면 ${m}배 한 수가 999 이하여야 하므로 어떤 수는 999÷${m}=${Math.floor(999/m)}…${999%m}에서 ${hi} 이하입니다.`,`${k}배 한 수가 네 자리 수이려면 ${k}배 한 수가 1000 이상이어야 하므로 어떤 수는 1000÷${k}=${Math.floor(1000/k)}…${1000%k}에서 ${lo} 이상입니다.`,`따라서 어떤 수는 ${lo}부터 ${hi}까지이므로 ${hi}−${lo}+1=${hi-lo+1}(개)입니다.`)};
      }},
    {n:62,name:"곱과 몫의 자리 수로 수의 개수 구하기",page:110,keyPage:51,
      variants:[{a:6,b:4},{a:7,b:5},{a:8,b:3},{a:9,b:6}],
      make:({a,b})=>{
        const lo=Math.ceil(100000/a),hi=b*10000-1;
        return {prompt:`${a}배 하면 여섯 자리 자연수가 되고 ${ro(b)} 나누면 몫이 네 자리 자연수가 되는 자연수는 모두 몇 개인가?`,answer:`${hi-lo+1}개`,
          solution:S(`조건에 맞는 자연수의 개수를 구하는 문제입니다.`,`${a}배 한 수가 여섯 자리 수이려면 100000 이상이어야 하므로 100000÷${a}=${Math.floor(100000/a)}…${100000%a}에서 어떤 수는 ${lo} 이상입니다.`,`${ro(b)} 나눈 몫이 네 자리 수이려면 몫이 가장 클 때 9999이고 이때 나머지는 가장 큰 ${b-1}이므로 어떤 수는 ${b}×9999+${b-1}=${hi} 이하입니다.`,`따라서 어떤 수는 ${lo}부터 ${hi}까지이므로 ${hi}−${lo}+1=${hi-lo+1}(개)입니다.`)};
      }},
    {n:63,name:"백의 자리가 정해진 수 중 나머지 조건",page:111,keyPage:52,
      variants:[{h:3,d:17,r:13},{h:4,d:19,r:11},{h:2,d:23,r:9},{h:6,d:13,r:5}],
      make:({h,d,r})=>{
        const L=range(h*100,h*100+99).filter(x=>x%d===r);
        return {prompt:`백의 자리 수가 ${h}인 세 자리의 자연수를 ${ro(d)} 나누었더니 나머지가 ${iga(r)} 되었다. 이러한 세 자리의 자연수는 모두 몇 개인가?`,answer:`${L.length}개`,
          solution:S(`조건에 맞는 세 자리 수의 개수를 구하는 문제입니다.`,`${h}00부터 ${h}99까지의 수 중에서 ${ro(d)} 나눈 나머지가 ${r}인 수를 찾습니다.`,`${lst(L)}입니다.`,`따라서 모두 ${L.length}개입니다.`)};
      }},
    {n:64,name:"나눗셈 조건으로 비밀번호 찾기",page:111,keyPage:52,
      variants:[{A:78,S:17},{A:65,S:17},{A:94,S:20},{A:83,S:16}],
      make:({A,S:ds})=>{
        const L=range(10*A,10*A+9).filter(x=>dsum(x)===ds);
        return {prompt:`정희의 보물 상자 비밀번호는 다음 조건을 모두 만족한다. 비밀번호는 무엇일까?${bx(`<div style='text-align:left'>㉠ 세 자리 자연수이다.<br>㉡ 이 수를 ${ro(A)} 나누면 몫은 두 자리 수이고, 이 수를 ${ro(A+1)} 나누면 몫은 한 자리 수이다.<br>㉢ 각 자리 수의 합은 ${ds}이다.</div>`)}`,answer:`${L[0]}`,
          solution:S(`비밀번호를 구하는 문제입니다.`,`${ro(A)} 나눈 몫이 두 자리 수이면 이 수는 ${A}×10=${10*A} 이상입니다.`,`${ro(A+1)} 나눈 몫이 한 자리 수이면 이 수는 ${A+1}×10=${10*A+10}보다 작습니다.`,`따라서 이 수는 ${10*A}부터 ${10*A+9}까지의 수입니다.`,`이 중 각 자리 수의 합이 ${ds}인 수는 ${L[0]}입니다.`,`따라서 비밀번호는 ${L[0]}입니다.`)};
      }},
    {n:65,name:"몫과 나머지가 같은 수 찾기(조건 셋)",page:111,keyPage:52,
      variants:[{lo:450,hi:600,d:59},{lo:500,hi:900,d:53},{lo:500,hi:900,d:61},{lo:400,hi:800,d:73}],
      make:({lo,hi,d})=>{
        const mult=range(lo+1,hi-1).filter(x=>x%(d+1)===0),L=mult.filter(x=>Math.floor(x/100)<Math.floor(x/10)%10);
        return {prompt:`조건을 모두 만족하는 자연수를 구하여라.<br>- ${lo}보다 크고 ${hi}보다 작은 세 자리 수이다.<br>- ${ro(d)} 나누었을 때 몫과 나머지가 같다.<br>- 백의 자리 수가 십의 자리 수보다 작다.`,answer:`${L[0]}`,
          solution:S(`조건에 맞는 자연수를 구하는 문제입니다.`,`${ro(d)} 나누었을 때 몫과 나머지가 같으면 (몫)×${d}+(몫)=(몫)×${d+1}이므로 ${d+1}의 배수입니다.`,`${lo}보다 크고 ${hi}보다 작은 ${d+1}의 배수는 ${lst(mult)}입니다.`,`이 중 백의 자리 수가 십의 자리 수보다 작은 수는 ${L[0]}입니다.`,`따라서 구하는 자연수는 ${L[0]}입니다.`)};
      }},
    {n:66,name:"몫과 나머지가 같은 수들의 합",page:111,keyPage:52,
      variants:[{d:78},{d:69},{d:57},{d:89}],
      make:({d})=>{
        const qmax=Math.floor(999/(d+1)),L=range(10,qmax).map(q=>(d+1)*q),sum=L.reduce((a,b)=>a+b,0);
        return {prompt:`다음 조건을 모두 만족하는 자연수들의 합을 구하여라.<br>- 세 자리의 수이다.<br>- ${ro(d)} 나눈 몫과 나머지가 같다<br>- 나머지가 두 자리의 수이다.`,answer:`${sum}`,
          solution:S(`조건에 맞는 자연수들의 합을 구하는 문제입니다.`,`몫과 나머지가 같으면 (몫)×${d}+(몫)=(몫)×${d+1}이므로 이 수는 ${d+1}의 배수입니다.`,`나머지(=몫)가 두 자리 수이므로 몫은 10 이상이고, 세 자리 수이므로 ${d+1}×(몫)이 999 이하이어야 하여 몫은 ${qmax} 이하입니다.`,`조건에 맞는 수는 ${L.map((x,i)=>`${d+1}×${10+i}=${x}`).join(", ")}입니다.`,`따라서 합은 ${L.join("+")}=${sum}입니다.`)};
      }},
    {n:67,name:"세 곱셈식으로 세 수의 합 구하기",page:111,keyPage:52,
      variants:[{a:8,b:12,c:15},{a:9,b:10,c:12},{a:7,b:15,c:6},{a:10,b:6,c:21}],
      make:({a,b,c})=>{
        const ab=a*b,bc=b*c,abc=a*b*c;
        return {prompt:`다음 세 식을 모두 만족하는 자연수 ㉠, ㉡, ㉢의 합을 구하여라.${bx(`<div style='text-align:left'>• ㉠×㉡=${ab}　　• ㉡×㉢=${bc}<br>• ㉠×㉡×㉢=${abc}</div>`)}`,answer:`${a+b+c}`,
          solution:S(`㉠, ㉡, ㉢의 합을 구하는 문제입니다.`,`㉠×㉡=${ab}이므로 ㉠×㉡×㉢=${abc}에서 ㉢=${abc}÷${ab}=${c}입니다.`,`㉡×㉢=${bc}이므로 ㉡=${bc}÷${c}=${b}입니다.`,`㉠×㉡=${ab}이므로 ㉠=${ab}÷${b}=${a}입니다.`,`따라서 ㉠+㉡+㉢=${a}+${b}+${c}=${a+b+c}입니다.`)};
      }},
    {n:68,name:"공의 수로 나눗셈식을 만들어 몫 구하기",page:111,keyPage:52,
      variants:[{ball:[1,2,8,4,5]},{ball:[5,3,9,6,7]},{ball:[3,2,9,4,6]},{ball:[3,1,9,7,6]}],
      make:({ball})=>{
        const top=[...ball].sort((x,y)=>y-x),big=top[0]*100+top[1]*10+top[2],rest=top.slice(3).sort((x,y)=>x-y),d1=rest[0]*10+rest[1],d2=rest[1]*10+rest[0],e=[d1,d2].map(d=>({d,q:Math.floor(big/d),r:big%d})).sort((x,y)=>x.r-y.r);
        return {prompt:`오른쪽 공에 쓰인 5개의 수 중에서 3개를 골라 한 번씩만 사용하여 만들 수 있는 가장 큰 세 자리 자연수를 남은 2개의 수를 한 번씩만 사용하여 만들 수 있는 두 자리 자연수로 나누려고 한다. 만든 나눗셈식 중에서 나머지가 더 작은 나눗셈식의 몫을 구하여라.<br>${ballsSvg(ball)}`,answer:`${e[0].q}`,
          solution:S(`나머지가 더 작은 나눗셈식의 몫을 구하는 문제입니다.`,`5개의 수 중 큰 수 ${top[0]}, ${top[1]}, ${top[2]}로 만들 수 있는 가장 큰 세 자리 수는 ${big}입니다.`,`남은 수 ${rest[0]}, ${rest[1]}로 만들 수 있는 두 자리 수는 ${Math.min(d1,d2)}와 ${Math.max(d1,d2)}입니다.`,`${big}÷${Math.min(d1,d2)}=${Math.floor(big/Math.min(d1,d2))}…${big%Math.min(d1,d2)}, ${big}÷${Math.max(d1,d2)}=${Math.floor(big/Math.max(d1,d2))}…${big%Math.max(d1,d2)}입니다.`,`나머지가 더 작은 식은 ${big}÷${e[0].d}이므로 몫은 ${e[0].q}입니다.`)};
      }},
    {n:69,name:"수 카드로 만든 수의 개수(몫과 나머지 조건)",page:111,keyPage:52,
      variants:[{c:[5,6,7,8,9],d:36,q:24},{c:[4,5,6,7,8],d:28,q:26},{c:[4,6,7,8,9],d:35,q:25},{c:[5,6,7,8,9],d:33,q:26}],
      make:({c,d,q})=>{
        const L=range(d*q+1,d*q+d-1).filter(x=>{const s=digs(x);return s.length===3&&new Set(s).size===3&&s.every(v=>c.includes(v));});
        return {prompt:`수 카드 ${c.map(chip).join(", ")} 중에서 3장을 한 번씩만 사용하여 세 자리 자연수를 만들려고 한다. 만들 수 있는 수 중에서 ${ro(d)} 나누었을 때 몫이 ${q}이고 나머지가 있는 세 자리 수는 모두 몇 개인가?`,answer:`${L.length}개`,
          solution:S(`조건에 맞는 세 자리 수의 개수를 구하는 문제입니다.`,`${d}×${q}=${d*q}이므로 몫이 ${q}이고 나머지가 있는 수는 ${d*q+1}부터 ${d*q+d-1}까지입니다.`,`이 중 수 카드 ${lst(c)}를 한 번씩만 사용하여 만들 수 있는 수는 ${lst(L)}입니다.`,`따라서 모두 ${L.length}개입니다.`)};
      }},
    {n:70,name:"주사위 눈으로 만든 수의 개수",page:111,keyPage:52,
      variants:[{d:36,q:14},{d:24,q:22},{d:28,q:19},{d:32,q:16}],
      make:({d,q})=>{
        const L=range(d*q,d*q+d-1).filter(x=>x>=100&&x<=999&&digs(x).every(v=>v>=1&&v<=6));
        return {prompt:`주사위 3개를 던져서 나오는 눈의 수를 이용하여 만들 수 있는 세 자리 자연수 중에서 ${ro(d)} 나누었을 때 몫이 ${q}인 수는 모두 몇 개인가? (단, 주사위의 눈의 수는 1부터 6까지이다.)`,answer:`${L.length}개`,
          solution:S(`조건에 맞는 세 자리 수의 개수를 구하는 문제입니다.`,`${ro(d)} 나누었을 때 몫이 ${q}인 수는 ${d}×${q}=${d*q}부터 ${d*q+d-1}까지입니다.`,`이 중 각 자리의 수가 모두 1부터 6까지인 수는 ${lst(L)}입니다.`,`따라서 모두 ${L.length}개입니다.`)};
      }},
    {n:71,name:"계산 결과를 나눈 나머지 구하기",page:112,keyPage:55,
      variants:[{m:13,a:25,b:34,c:179,e:12,f:7},{m:17,a:34,b:25,c:83,e:13,f:9},{m:19,a:21,b:34,c:77,e:14,f:8},{m:11,a:32,b:45,c:58,e:15,f:6}],
      make:({m,a,b,c,e,f})=>{
        const ef=e*f,r=ef%m;
        return {prompt:`다음을 ${ro(m)} 나눈 나머지를 구하여라.<div style='text-align:center;margin:6px 0'>${a}×${b}×${m}+${m*10}×${c}+${e}×${f}</div>`,answer:`${r}`,
          solution:S(`식을 ${ro(m)} 나눈 나머지를 구하는 문제입니다.`,`${a}×${b}×${m}은 ${m}의 배수이므로 ${ro(m)} 나누어떨어집니다.`,`${m*10}×${c}=${m}×${10*c}이므로 이것도 ${ro(m)} 나누어떨어집니다.`,`따라서 나머지는 ${e}×${f}=${ef}를 ${ro(m)} 나눈 나머지와 같습니다.`,`${ef}÷${m}=${Math.floor(ef/m)}…${r}이므로 구하는 나머지는 ${r}입니다.`)};
      }},
    {n:72,name:"몫이 정해진 나눗셈에서 나누어지는 수의 개수",page:112,keyPage:55,
      variants:[{d:25,q:6387},{d:32,q:7149},{d:17,q:5823},{d:45,q:3198}],
      make:({d,q})=>{
        const lo=d*q,hi=d*q+d-1;
        return {prompt:`다음 나눗셈의 몫이 ${q}일 때 □가 될 수 있는 자연수는 모두 몇 개인가?${bx(`□÷${d}`)}`,answer:`${d}개`,
          solution:S(`□가 될 수 있는 자연수의 개수를 구하는 문제입니다.`,`몫이 ${q}이고 나누는 수가 ${d}이므로 나머지는 0부터 ${d-1}까지가 될 수 있습니다.`,`가장 작은 □는 ${d}×${q}=${lo}이고, 가장 큰 □는 ${lo}+${d-1}=${hi}입니다.`,`따라서 □가 될 수 있는 수는 ${lo}부터 ${hi}까지이므로 ${hi}−${lo}+1=${d}(개)입니다.`)};
      }},
    {n:73,name:"나머지가 가장 큰 세 자리 수 찾기",page:112,keyPage:55,
      variants:[{h:9,d:64},{h:7,d:58},{h:8,d:66},{h:6,d:73}],
      make:({h,d})=>{
        const L=range(h*100,h*100+99).filter(x=>x%d===d-1);
        return {prompt:`백의 자리 수가 ${h}인 세 자리 자연수 중에서 ${ro(d)} 나눈 나머지가 가장 큰 수는 무엇인가?`,answer:`${L[0]}`,
          solution:S(`나머지가 가장 큰 수를 구하는 문제입니다.`,`${ro(d)} 나눈 나머지는 가장 클 때 ${d-1}입니다.`,`나머지가 ${d-1}인 수는 ${d}의 배수보다 1 작은 수입니다.`,`${h}00부터 ${h}99까지의 수 중 이런 수는 ${d}×${(L[0]+1)/d}−1=${L[0]}입니다.`,`따라서 구하는 수는 ${L[0]}입니다.`)};
      }},
    {n:74,name:"몫이 두 자리 수인 수의 순서",page:112,keyPage:55,
      variants:[{d:42,big:false},{d:35,big:false},{d:28,big:true},{d:53,big:false}],
      make:({d,big})=>{
        const mx=d*99+d-1,mn=d*10,ans=big?mx-2:mn+2;
        return {prompt:`어떤 자연수를 ${ro(d)} 나누었더니 몫이 두 자리 수가 되었다. 어떤 수 중에서 세 번째로 ${big?"큰":"작은"} 수를 구하여라.`,answer:`${ans}`,
          solution:big?S(`세 번째로 큰 수를 구하는 문제입니다.`,`몫이 가장 큰 두 자리 수 99이고 나머지가 가장 큰 ${d-1}일 때 가장 큰 수가 되므로 ${d}×99+${d-1}=${mx}입니다.`,`큰 수부터 차례로 쓰면 ${mx}, ${mx-1}, ${mx-2}입니다.`,`따라서 세 번째로 큰 수는 ${ans}입니다.`):S(`세 번째로 작은 수를 구하는 문제입니다.`,`몫이 가장 작은 두 자리 수 10일 때 가장 작은 수가 되므로 ${d}×10=${mn}입니다.`,`작은 수부터 차례로 쓰면 ${mn}, ${mn+1}, ${mn+2}입니다.`,`따라서 세 번째로 작은 수는 ${ans}입니다.`)};
      }},
    {n:75,name:"몫이 정해진 수의 가장 큰 수와 가장 작은 수의 합",page:112,keyPage:55,
      variants:[{d:48,q:9},{d:36,q:14},{d:52,q:7},{d:29,q:13}],
      make:({d,q})=>{
        const dq=d*q,lo=dq+1,hi=dq+d-1;
        return {prompt:`어떤 자연수를 ${ro(d)} 나누었더니 몫이 ${q}이고 나머지가 있었다. 어떤 수가 될 수 있는 가장 큰 수와 가장 작은 수의 합을 구하여라.`,answer:`${lo+hi}`,
          solution:S(`가장 큰 수와 가장 작은 수의 합을 구하는 문제입니다.`,`나머지가 있으므로 어떤 수는 ${d}×${q}=${dq}에 1부터 ${d-1}까지의 수를 더한 수입니다.`,`가장 작은 수는 ${dq}+1=${lo}이고, 가장 큰 수는 ${dq}+${d-1}=${hi}입니다.`,`따라서 두 수의 합은 ${lo}+${hi}=${lo+hi}입니다.`)};
      }},
    {n:76,name:"몫이 두 자리 수인 가장 큰 수",page:112,keyPage:55,
      variants:[{d:2019},{d:2023},{d:1845},{d:3014}],
      make:({d})=>{
        const ans=d*99+d-1;
        return {prompt:`어떤 자연수를 ${d}로 나누었더니 몫이 두 자리 수이고 나머지가 있었다. 나누어진 자연수 중에서 가장 큰 수를 구하여라.`,answer:`${ans}`,
          solution:S(`나누어진 자연수 중에서 가장 큰 수를 구하는 문제입니다.`,`몫이 가장 큰 두 자리 수 99이고 나머지가 가장 큰 ${d-1}일 때 가장 큰 수가 됩니다.`,`${d}×99=${d*99}입니다.`,`${d*99}+${d-1}=${ans}입니다.`,`따라서 가장 큰 수는 ${ans}입니다.`)};
      }},
    {n:77,name:"몫과 나머지가 같은 세 자리 수의 개수",page:112,keyPage:55,
      variants:[{d:14},{d:17},{d:23},{d:12}],
      make:({d})=>{
        const q1=Math.ceil(100/(d+1)),q2=Math.min(d-1,Math.floor(999/(d+1)));
        return {prompt:`${ro(d)} 나누었을 때의 몫과 나머지가 같은 세 자리의 자연수는 모두 몇 개인가?`,answer:`${q2-q1+1}개`,
          solution:S(`조건에 맞는 세 자리 수의 개수를 구하는 문제입니다.`,`몫과 나머지가 같으면 (몫)×${d}+(몫)=(몫)×${d+1}이므로 ${d+1}의 배수입니다.`,`나머지는 ${d}보다 작아야 하므로 몫은 ${d-1} 이하입니다.`,`${d+1}×(몫)이 세 자리 수이려면 ${d+1}×${q1}=${(d+1)*q1}부터이고, 몫은 ${q2} 이하이므로 ${d+1}×${q2}=${(d+1)*q2}까지입니다.`,`따라서 몫이 ${q1}부터 ${q2}까지이므로 ${q2}−${q1}+1=${q2-q1+1}(개)입니다.`)};
      }},
    {n:78,name:"범위 안에서 몫과 나머지가 같은 수의 개수",page:112,keyPage:55,
      variants:[{lo:360,hi:600,d:24},{lo:200,hi:800,d:35},{lo:150,hi:350,d:16},{lo:400,hi:900,d:28}],
      make:({lo,hi,d})=>{
        const q1=Math.floor(lo/(d+1))+1,q2=Math.min(d-1,Math.ceil(hi/(d+1))-1);
        return {prompt:`${lo}보다 크고 ${hi}보다 작은 자연수 중에서 ${ro(d)} 나누었을 때 몫과 나머지가 같은 수는 모두 몇 개인가?`,answer:`${q2-q1+1}개`,
          solution:S(`조건에 맞는 수의 개수를 구하는 문제입니다.`,`몫과 나머지가 같으면 (몫)×${d}+(몫)=(몫)×${d+1}이므로 ${d+1}의 배수이고, 나머지가 ${d}보다 작으므로 몫은 ${d-1} 이하입니다.`,`${lo}보다 큰 ${d+1}의 배수 중 가장 작은 수는 ${d+1}×${q1}=${(d+1)*q1}입니다.`,`${hi}보다 작은 ${d+1}의 배수 중 가장 큰 수는 ${d+1}×${q2}=${(d+1)*q2}입니다.`,`따라서 몫이 ${q1}부터 ${q2}까지이므로 ${q2}−${q1}+1=${q2-q1+1}(개)입니다.`)};
      }},
    {n:79,name:"나머지와 각 자리 수의 합으로 수 찾기",page:113,keyPage:56,
      variants:[{S:18,d:80,r:11},{S:18,d:70,r:13},{S:14,d:60,r:17},{S:17,d:75,r:14}],
      make:({S:ds,d,r})=>{
        const qmax=Math.floor((999-r)/d),L=range(10,qmax).map(q=>d*q+r),ans=L.filter(x=>dsum(x)===ds)[0];
        return {prompt:`각 자리 수의 합이 ${ds}인 어떤 세 자리 자연수가 있다. 이 수를 ${ro(d)} 나누었더니 나머지가 ${ieo(r)}고 몫은 두 자리 수였다. 이러한 세 자리 수를 구하여라.`,answer:`${ans}`,
          solution:S(`조건에 맞는 세 자리 수를 구하는 문제입니다.`,`${ro(d)} 나눈 몫이 두 자리 수이고 나머지가 ${r}인 세 자리 수는 ${d}×(몫)+${r}입니다.`,`몫이 10부터 ${qmax}까지이므로 이러한 수는 ${lst(L)}입니다.`,`각 자리 수의 합은 ${L.map(x=>`${digs(x).join("+")}=${dsum(x)}`).join(", ")}입니다.`,`따라서 각 자리 수의 합이 ${ds}인 수는 ${ans}입니다.`)};
      }},
    {n:80,name:"나머지가 주어진 나눗셈에서 가장 작은 수",page:113,keyPage:56,
      variants:[{q:34,r:25},{q:27,r:18},{q:41,r:33},{q:52,r:15}],
      make:({q,r})=>{
        const ans=(r+1)*q+r;
        return {prompt:`다음 식에서 ㉮가 될 수 있는 자연수 중에 가장 작은 수를 구하여라.${bx(`㉮÷㉯=${q}…${r}`)}`,answer:`${ans}`,
          solution:S(`㉮가 될 수 있는 가장 작은 수를 구하는 문제입니다.`,`나머지는 나누는 수보다 작아야 하므로 ㉯는 ${r}보다 큰 수입니다.`,`㉮가 가장 작으려면 ㉯가 가장 작은 ${r+1}이어야 합니다.`,`㉮=${r+1}×${q}+${r}=${(r+1)*q}+${r}=${ans}입니다.`,`따라서 ㉮가 될 수 있는 가장 작은 수는 ${ans}입니다.`)};
      }},
    {n:81,name:"나누어떨어지는 수와 몫 조건으로 수 찾기",page:113,keyPage:56,
      variants:[{d1:76,d2:47,q:12},{d1:58,d2:35,q:14},{d1:68,d2:43,q:17},{d1:95,d2:52,q:10}],
      make:({d1,d2,q})=>{
        const lo=d2*q+1,hi=d2*q+d2-1,L=range(lo,hi).filter(x=>x%d1===0);
        return {prompt:`어떤 자연수를 ${ro(d1)} 나누면 나누어떨어진다. 또 이 수를 ${ro(d2)} 나누면 몫이 ${q}이고 나머지가 있다. 어떤 자연수를 구하여라.`,answer:`${L[0]}`,
          solution:S(`어떤 자연수를 구하는 문제입니다.`,`${ro(d2)} 나누면 몫이 ${q}이고 나머지가 있으므로 어떤 수는 ${d2}×${q}=${d2*q}보다 크고 ${d2*(q+1)}보다 작습니다.`,`이 중 ${ro(d1)} 나누어떨어지는 수, 곧 ${d1}의 배수는 ${L[0]}입니다.`,`따라서 어떤 자연수는 ${L[0]}입니다.`)};
      }},
    {n:82,name:"문자가 든 나눗셈에서 세 자리 수 찾기",page:113,keyPage:56,reviewReason:"답지 PDF p.56의 82번에 ‘수정 ㉠㉡㉢→㉢㉡㉠’ 표시가 있으며 본책 p.113에는 이미 ㉢㉡㉠으로 인쇄되어 있어 그대로 대조했습니다. 800÷23=34…18로 독립 계산해 430을 확인했습니다.",
      variants:[{h:8,t:0,d:23,r:18},{h:9,t:0,d:23,r:6},{h:7,t:0,d:29,r:6},{h:6,t:0,d:26,r:8}],
      make:({h,t,d,r})=>{
        const x=range(0,9).filter(y=>{const v=h*100+t*10+y,q=Math.floor(v/d);return v%d===r&&q>=10&&q<=99;})[0],v=h*100+t*10+x,q=Math.floor(v/d),b=Math.floor(q/10),c=q%10,ans=c*100+b*10+x;
        return {prompt:`세 자리 수 ${h}${t}㉠를 ${ro(d)} 나누었더니 몫은 두 자리 수 ㉡㉢이고 나머지는 ${iga(r)} 되었다. 세 자리 수 ㉢㉡㉠을 구하여라.`,answer:`${ans}`,
          solution:S(`세 자리 수 ㉢㉡㉠을 구하는 문제입니다.`,`${h}${t}㉠에서 나머지 ${eul(r)} 뺀 수는 ${d}로 나누어떨어집니다.`,`${h}${t}0부터 ${h}${t}9까지의 수에서 ${eul(r)} 뺀 수 중 ${d}의 배수는 ${v}−${r}=${v-r}=${d}×${q}입니다.`,`따라서 ㉠=${x}이고, 몫 ㉡㉢=${q}이므로 ㉡=${b}, ㉢=${c}입니다.`,`㉢㉡㉠은 ${ans}입니다.`)};
      }},
    {n:83,name:"나머지를 이용해 나눗셈식 □ 채우기",page:113,keyPage:56,visual:true,
      variants:PUZ["83"],
      make:p=>{
        const u=Number(p.q[1]),cands=range(1,9).filter(a=>{const v=p.d*(10*a+u)+Number(p.rem);return String(v).length===3&&String(v)[0]===String(p.n)[0]&&String(v)[2]===String(p.n)[2];}),ok=cands.length===1;
        const sv=ans=>divSvg(p,LG1,`나눗셈식: ${p.d}로 나누는 세로셈에서 몫과 나누어지는 수에 빈칸이 있는 그림`,ans);
        return {prompt:`다음 나눗셈의 나머지는 ${p.rem}이다. □ 안에 알맞은 숫자를 써라.<br>${sv(false)}`,answer:`위의 □ ${p.q[0]}, 아래의 □ ${String(p.n)[1]}`,answerVisual:sv(true),
          solution:S(`□ 안에 알맞은 숫자를 구하는 문제입니다.`,`나머지가 ${p.rem}이므로 나누어지는 수는 ${p.d}×(몫)+${p.rem}입니다.`,`몫은 □${u} 꼴이므로 □에 1부터 9까지를 넣어 계산합니다.`,ok?`${p.d}×${p.q}+${p.rem}=${p.n}이고, 이 수만 ${String(p.n)[0]}□${String(p.n)[2]} 꼴이 됩니다.`:`${p.d}×${p.q}+${p.rem}=${p.n}이 ${String(p.n)[0]}□${String(p.n)[2]} 꼴입니다.`,`따라서 위의 □에 알맞은 숫자는 ${p.q[0]}, 아래의 □에 알맞은 숫자는 ${String(p.n)[1]}입니다.`)};
      }},
    {n:84,name:"나머지가 몫보다 1 큰 수의 개수",page:113,keyPage:56,
      variants:[{d:27,lo:600},{d:34,lo:700},{d:19,lo:300},{d:45,lo:500}],
      make:({d,lo})=>{
        const qmin=Math.floor((lo-1)/(d+1))+1,qmax=Math.min(d-2,Math.floor(998/(d+1)));
        return {prompt:`${ro(d)} 나눌 때, 나머지가 몫보다 1이 큰 세 자리 수 중에 ${lo}보다 큰 수는 모두 몇 개인가?`,answer:`${qmax-qmin+1}개`,
          solution:S(`조건에 맞는 세 자리 수의 개수를 구하는 문제입니다.`,`몫을 □라 하면 나머지는 □+1이므로 이 수는 ${d}×□+□+1=${d+1}×□+1입니다.`,`나머지는 ${d}보다 작아야 하므로 □+1<${d}에서 □는 ${d-2} 이하입니다.`,`${d+1}×□+1이 ${lo}보다 크려면 □는 ${qmin} 이상이어야 하고, 세 자리 수이려면 □는 ${Math.floor(998/(d+1))} 이하이어야 합니다.`,`따라서 □는 ${qmin}부터 ${qmax}까지이므로 ${qmax}−${qmin}+1=${qmax-qmin+1}(개)입니다.`)};
      }},
    {n:85,name:"더하고 나눈 나머지로 처음 수의 나머지 구하기",page:113,keyPage:56,
      variants:[{add:95,d:50,r:44},{add:68,d:35,r:17},{add:112,d:60,r:23},{add:83,d:40,r:29}],
      make:({add,d,r})=>{
        const rr=add%d,aq=Math.floor(add/d),ans=r>=rr?r-rr:r+d-rr;
        return {prompt:`어떤 세 자리 자연수에 ${eul(add)} 더하고 ${ro(d)} 나누면 몫은 두 자리 수가 되고 나머지는 ${iga(r)} 된다. 처음 세 자리 수를 ${ro(d)} 나눈 나머지는 얼마인가?`,answer:`${ans}`,
          solution:S(`처음 세 자리 수를 ${ro(d)} 나눈 나머지를 구하는 문제입니다.`,`${add}=${d}×${aq}+${rr}이므로 ${eul(add)} 더하는 것은 나머지에 ${eul(rr)} 더하는 것과 같습니다.`,`처음 수를 ${ro(d)} 나눈 나머지를 □라 하면 □+${eul(rr)} ${ro(d)} 나눈 나머지가 ${r}입니다.`,r>=rr?`□+${rr}는 ${d}보다 작으므로 □+${rr}=${r}이고, □=${r}−${rr}=${ans}입니다.`:`${r}은 ${rr}보다 작으므로 □+${rr}는 ${d}보다 크고 □+${rr}=${d}+${r}=${d+r}이며, □=${d+r}−${rr}=${ans}입니다.`,`따라서 구하는 나머지는 ${ans}입니다.`)};
      }},
    {n:86,name:"몫과 나머지의 합이 정해진 가장 작은 수",page:113,keyPage:56,
      variants:[{d:23,lo:200,T:32},{d:19,lo:150,T:27},{d:31,lo:300,T:41},{d:17,lo:250,T:26}],
      make:({d,lo,T})=>{
        const q0=T-d+1,qn=Math.max(q0,Math.floor((lo-T)/(d-1))+1),r=T-qn,ans=d*qn+r,n0=d*q0+(T-q0);
        return {prompt:`${lo}보다 큰 자연수 중에서 ${ro(d)} 나누었을 때 몫과 나머지의 합이 ${iga(T)} 되는 가장 작은 수를 구하여라.`,answer:`${ans}`,
          solution:S(`조건에 맞는 가장 작은 수를 구하는 문제입니다.`,`나머지는 ${d}보다 작아야 하므로 몫은 ${T}−${d-1}=${q0} 이상이어야 합니다.`,qn===q0?`몫이 ${q0}, 나머지가 ${T-q0}인 수는 ${d}×${q0}+${T-q0}=${n0}이고 ${lo}보다 큽니다.`:S(`몫이 ${q0}, 나머지가 ${T-q0}인 수는 ${d}×${q0}+${T-q0}=${n0}으로 ${lo}보다 크지 않습니다.`,`몫이 1 커지고 나머지가 1 작아지면 수는 ${d-1}씩 커지므로 몫이 ${qn}일 때 처음으로 ${lo}보다 커집니다.`,`몫이 ${qn}, 나머지가 ${r}인 수는 ${d}×${qn}+${r}=${ans}입니다.`),`몫이 더 커지면 수도 더 커지므로 가장 작은 수는 ${ans}입니다.`)};
      }},
    {n:87,name:"곱셈식의 □ 안에 알맞은 숫자 (1)·(2)",page:114,keyPage:57,visual:true,
      variants:PUZ["87"],
      make:v=>{
        const P1=v.p1,P2=v.p2,box=s=>s.replace(/\?/g,"□"),sv=ans=>twoSvg({p:P1,A:P1.A,B:P1.B},{p:P2,A:P2.A,B:P2.B},"곱셈식 두 개의 빈칸 채우기 그림",ans);
        const b1=P1.B%10,t1=Math.floor(P1.B/10),r01=P1.A*b1,r11=P1.A*t1,c1=range(1,9).filter(x=>P1.rows[1].length===String(P1.A*x).length&&[...P1.rows[1]].every((ch,i)=>ch==="?"||ch===String(P1.A*x)[i]));
        const tail=P2.A%100,r02=P2.A*(P2.B%10),c2=range(1,9).filter(x=>{const a=x*100+tail,q=r02/a;return Number.isInteger(q)&&q>=1&&q<=9;}),u2=P2.B%10,t2=Math.floor(P2.B/10),r12=P2.A*t2;
        return {prompt:`다음 곱셈식의 □ 안에 알맞은 숫자를 써넣어라.<br>${sv(false)}`,answer:`(1) ${P1.A}×${P1.B}=${P1.A*P1.B}, (2) ${P2.A}×${P2.B}=${P2.A*P2.B}`,answerVisual:sv(true),
          solution:S(`곱셈식의 □ 안에 알맞은 숫자를 구하는 문제입니다.`,
            `(1) 첫째 부분곱 ${r01}은 ${box(P1.a)}×${b1}이므로 ${r01}÷${b1}=${P1.A}에서 □=${P1.A%10}입니다.`,
            c1.length===1?`곱하는 수의 십의 자리 □를 넣어 ${P1.A}×□가 ${box(P1.rows[1])} 꼴이 되는 것은 □=${t1}뿐이므로 ${P1.A}×${t1}=${r11}입니다.`:`${P1.A}×${t1}=${r11}이 둘째 부분곱 ${box(P1.rows[1])}과 맞습니다.`,
            `따라서 (1)의 곱은 ${P1.A}×${P1.B}=${P1.A*P1.B}입니다.`,
            c2.length===1?`(2) 첫째 부분곱 ${r02}를 ${box(P2.a)}로 나누어 몫이 한 자리 수가 되는 경우는 ${P2.A}뿐이므로 □=${Math.floor(P2.A/100)}이고, 곱하는 수의 일의 자리는 ${r02}÷${P2.A}=${u2}입니다.`:`(2) □ 안에 1부터 9까지의 수를 넣어 보면 ${box(P2.a)}=${P2.A}이고 ${P2.A}×${u2}=${r02}입니다.`,
            `둘째 부분곱은 ${P2.A}×${t2}=${r12}이고 곱은 ${P2.A}×${P2.B}=${P2.A*P2.B}입니다.`)};
      }},
    {n:88,name:"곱셈식에서 네 문자의 합",page:114,keyPage:57,visual:true,
      variants:PUZ["88"],
      make:p=>{
        const A=String(p.A),B=String(p.B),r=digs(p.B).reverse().map(d=>String(p.A*d)),a=Number(A[0]),b=Number(B[1]),c=Number(r[0][1]),d=Number(r[1][1]),sv=ans=>mulSvg(p,p.A,p.B,LG1,"문자가 든 곱셈 세로셈 그림",ans);
        return {prompt:`다음 곱셈식에서 ㉠+㉡+㉢+㉣의 값을 구하여라.<br>${sv(false)}`,answer:`${a+b+c+d}`,answerVisual:sv(true),
          solution:S(`㉠+㉡+㉢+㉣의 값을 구하는 문제입니다.`,`곱 ${p.A*p.B}을 만드는 (세 자리 수)×(두 자리 수)에서 세 자리 수의 십의 자리가 ${A[1]}, 일의 자리가 ${A[2]}이고 두 자리 수의 십의 자리가 ${B[0]}인 것은 ${p.A}×${p.B}뿐입니다.`,`따라서 ㉠=${a}, ㉡=${b}입니다.`,`첫째 부분곱 ${p.A}×${b}=${r[0]}에서 ㉢=${c}이고, 둘째 부분곱 ${p.A}×${B[0]}=${r[1]}에서 ㉣=${d}입니다.`,`따라서 ㉠+㉡+㉢+㉣=${a}+${b}+${c}+${d}=${a+b+c+d}입니다.`)};
      }},
    {n:89,name:"곱셈에서 순서가 바뀐 수 찾기",page:114,keyPage:57,visual:true,
      variants:[
        {A:1089,B:9,p:{a:"abcd",b:"9",rows:[],tot:"dcba"},who:"네 자리 수 ㉠㉡㉢㉣",set:"㉠, ㉡, ㉢, ㉣은",
          sol:["㉠㉡㉢㉣×9가 네 자리 수이므로 ㉠은 1입니다.","곱의 일의 자리 ㉠=1이므로 9×㉣의 일의 자리가 1이어야 하고 ㉣=9입니다.","㉡, ㉢에 서로 다른 숫자를 넣어 보면 1089×9=9801이 되어 ㉡=0, ㉢=8일 때 성립합니다."]},
        {A:2178,B:4,p:{a:"abcd",b:"4",rows:[],tot:"dcba"},who:"네 자리 수 ㉠㉡㉢㉣",set:"㉠, ㉡, ㉢, ㉣은",
          sol:["4×㉠㉡㉢㉣이 네 자리 수이므로 ㉠은 1 또는 2입니다.","곱의 일의 자리 ㉠은 4×㉣의 일의 자리이므로 짝수이고 ㉠=2입니다.","곱의 맨 앞자리 ㉣은 4×2=8 이상이고 4×㉣의 일의 자리가 2이므로 ㉣=8입니다.","㉡, ㉢에 서로 다른 숫자를 넣어 보면 2178×4=8712가 되어 ㉡=1, ㉢=7일 때 성립합니다."]},
        {A:21978,B:4,p:{a:"abcde",b:"4",rows:[],tot:"edcba"},who:"다섯 자리 수 ㉠㉡㉢㉣㉤",set:"㉠, ㉡, ㉢, ㉣, ㉤은",
          sol:["4×㉠㉡㉢㉣㉤이 다섯 자리 수이므로 ㉠은 1 또는 2이고, 곱의 일의 자리 ㉠은 짝수이므로 ㉠=2입니다.","곱의 맨 앞자리 ㉤은 8 이상이고 4×㉤의 일의 자리가 2이므로 ㉤=8입니다.","나머지 ㉡, ㉢, ㉣에 서로 다른 숫자를 넣어 보면 21978×4=87912가 되어 ㉡=1, ㉢=9, ㉣=7일 때 성립합니다."]},
        {A:1359,B:7,p:{a:"abcd",b:"7",rows:[],tot:"dcab"},who:"네 자리 수 ㉠㉡㉢㉣",set:"㉠, ㉡, ㉢, ㉣은",
          sol:["7×㉠㉡㉢㉣이 네 자리 수이므로 ㉠은 1입니다.","곱의 일의 자리 ㉡은 7×㉣의 일의 자리입니다.","㉡, ㉢, ㉣에 서로 다른 숫자를 넣어 보면 1359×7=9513이 되어 ㉡=3, ㉢=5, ㉣=9일 때 성립합니다."]}],
      make:v=>{
        const lg={a:"㉠",b:"㉡",c:"㉢",d:"㉣",e:"㉤"},sv=ans=>mulSvg(v.p,v.A,v.B,lg,"문자로 나타낸 수에 한 자리 수를 곱하는 세로셈 그림",ans);
        return {prompt:`다음 곱셈식에서 ${v.set} 서로 다른 숫자를 나타낸다. ${v.who}을 구하여라.<br>${sv(false)}`,answer:`${v.A}`,answerVisual:sv(true),
          solution:S(`${v.who}을 구하는 문제입니다.`,...v.sol,`따라서 ${v.who}은 ${v.A}입니다.`)};
      }},
    {n:91,name:"곱셈식 □ 안에 알맞은 숫자 (네 자리 × 두 자리)",page:114,keyPage:57,visual:true,
      variants:PUZ["91"],
      make:p=>{
        const r=digs(p.B).reverse().map(d=>String(p.A*d)),sv=ans=>mulSvg(p,p.A,p.B,LG1,"네 자리 수와 두 자리 수의 곱셈 세로셈 빈칸 그림",ans),box=s=>s.replace(/\?/g,"□");
        return {prompt:`□안에 알맞은 숫자를 써넣어라.<br>${sv(false)}`,answer:`${p.A}×${p.B}=${p.A*p.B}`,answerVisual:sv(true),
          solution:S(`곱셈식의 □ 안에 알맞은 숫자를 구하는 문제입니다.`,`곱셈식 ${box(p.a)}×${box(p.b)}에서 첫째 부분곱은 ${box(p.rows[0])}, 둘째 부분곱은 ${box(p.rows[1])}, 곱은 ${box(p.tot)}입니다.`,`보이는 숫자와 모두 맞는 (곱해지는 수)×(곱하는 수)를 찾으면 ${p.A}×${p.B}뿐입니다.`,`${p.A}×${p.B%10}=${r[0]}, ${p.A}×${Math.floor(p.B/10)}=${r[1]}이고 ${p.A}×${p.B}=${p.A*p.B}입니다.`,`따라서 □ 안에 알맞은 숫자는 정답 그림에 쓴 수입니다.`)};
      }},
    {n:92,name:"문자로 된 곱셈식에서 두 수의 합",page:114,keyPage:57,
      variants:PUZ["92"],
      make:p=>{
        const form=(a,b)=>({A:a*1000+b*10+a,B:a*10+b}),pr={rows:p.rows,tot:p.tot},info=pairInfo(form,pr),x=p.x,candA=range(1,9).filter(a=>(a*a)%10===Number(x)),pairTxt=l=>l.map(([a,b])=>`(${a}, ${b})`).join(", "),ok=info.st2.length===1;
        return {prompt:`㉮와 ㉯는 서로 다른 숫자이다. 곱셈식에 알맞은 ㉮와 ㉯의 합을 구하여라.<br>${mulSvg({a:"a?ba",b:"ab",rows:p.rows,tot:p.tot},0,10,LG2,"문자와 빈칸이 든 네 자리 수와 두 자리 수의 곱셈 세로셈 그림",false)}`,answer:`${p.a+p.b}`,
          solution:S(`㉮와 ㉯의 합을 구하는 문제입니다.`,`곱셈식은 ㉮□㉯㉮×㉮㉯이고, 첫째 부분곱은 ㉮□㉯㉮×㉯, 둘째 부분곱은 ㉮□㉯㉮×㉮입니다.`,`둘째 부분곱의 일의 자리는 ㉮×㉮의 일의 자리이므로 ㉮×㉮의 일의 자리가 ${x}인 ㉮는 ${lst(candA)}입니다.`,`곱의 일의 자리는 첫째 부분곱의 일의 자리와 같으므로 ㉮×㉯의 일의 자리도 ${x}이고, 이를 만족하는 (㉮, ㉯)는 ${pairTxt(info.st1)}입니다.`,ok?`이 중 첫째·둘째 부분곱이 ${p.rows[0].length}자리, ${p.rows[1].length}자리 수이고 곱이 ${p.tot.length}자리 수가 되는 것은 (㉮, ㉯)=(${p.a}, ${p.b})뿐입니다.`:`이 중 부분곱과 곱의 자릿수가 맞는 것은 (㉮, ㉯)=(${p.a}, ${p.b})입니다.`,`따라서 ㉮+㉯=${p.a}+${p.b}=${p.a+p.b}입니다.`)};
      }},
    {n:93,name:"같은 두 자리 수끼리 곱한 복면산",page:115,keyPage:58,visual:true,
      variants:PUZ["93"],
      make:p=>{
        const form=(a,b)=>({A:a*10+b,B:a*10+b}),info=pairInfo(form,p),a=Math.floor(p.N/10),b=p.N%10,ok=info.st2.length===1,sv=ans=>mulSvg(p,p.N,p.N,LG2,"두 자리 수를 제곱하는 곱셈 세로셈 빈칸 그림",ans);
        return {prompt:`다음 곱셈식에서 ㉮, ㉯는 서로 다른 숫자를 나타낸다. 두 자리 수 ㉮㉯를 구하여라.<br>${sv(false)}`,answer:`${p.N}`,answerVisual:sv(true),
          solution:S(`두 자리 수 ㉮㉯를 구하는 문제입니다.`,`㉮㉯×㉮㉯에서 첫째 부분곱은 ㉮㉯×㉯, 둘째 부분곱은 ㉮㉯×㉮입니다.`,`첫째 부분곱과 곱의 일의 자리는 ㉯×㉯의 일의 자리이고, 둘째 부분곱의 일의 자리는 ㉮×㉯의 일의 자리입니다.`,`일의 자리를 보면 (㉮, ㉯)는 ${info.st1.map(([x,y])=>`(${x}, ${y})`).join(", ")}입니다.`,ok?`이 중 부분곱과 곱의 자릿수, 곱의 맨 앞 숫자 ${p.tot[0]}까지 맞는 것은 (㉮, ㉯)=(${a}, ${b})뿐입니다.`:`이 중 자릿수와 맨 앞 숫자까지 맞는 것은 (㉮, ㉯)=(${a}, ${b})입니다.`,`따라서 ㉮㉯=${p.N}입니다.`)};
      }},
    {n:94,name:"0이 들어 있는 곱셈 복면산",page:115,keyPage:58,visual:true,
      variants:PUZ["94"],
      make:p=>{
        const form=(a,b)=>({A:a*100+b,B:a*10+b}),info=pairInfo(form,p),a=Math.floor(p.N/10),b=p.N%10,ok=info.st2.length===1,sv=ans=>mulSvg(p,p.A,p.N,LG1,"가운데가 0인 세 자리 수와 두 자리 수의 곱셈 세로셈 빈칸 그림",ans);
        return {prompt:`다음 곱셈식에서 ㉠과 ㉡은 서로 다른 숫자이다. 두 자리 수 ㉠㉡을 구하여라.<br>${sv(false)}`,answer:`${p.N}`,answerVisual:sv(true),
          solution:S(`두 자리 수 ㉠㉡을 구하는 문제입니다.`,`㉠0㉡×㉠㉡에서 첫째 부분곱은 ㉠0㉡×㉡, 둘째 부분곱은 ㉠0㉡×㉠입니다.`,`첫째 부분곱과 곱의 일의 자리는 ㉡×㉡의 일의 자리이고, 둘째 부분곱의 일의 자리는 ㉠×㉡의 일의 자리입니다.`,`일의 자리를 보면 (㉠, ㉡)는 ${info.st1.map(([x,y])=>`(${x}, ${y})`).join(", ")}입니다.`,ok?`이 중 부분곱과 곱의 자릿수, 곱의 맨 앞 숫자 ${p.tot[0]}까지 맞는 것은 (㉠, ㉡)=(${a}, ${b})뿐입니다.`:`이 중 자릿수와 맨 앞 숫자까지 맞는 것은 (㉠, ㉡)=(${a}, ${b})입니다.`,`따라서 ㉠㉡=${p.N}입니다.`)};
      }},
    {n:95,name:"자리를 바꾼 두 수의 곱셈 복면산",page:115,keyPage:58,visual:true,
      variants:PUZ["95"],
      make:p=>{
        const form=(a,b)=>({A:a*10+b,B:b*10+a}),info=pairInfo(form,p),a=Math.floor(p.N/10),b=p.N%10,ok=info.st2.length===1,sv=ans=>mulSvg(p,p.A,p.B,LG1,"두 자리 수와 자리를 바꾼 두 자리 수의 곱셈 세로셈 빈칸 그림",ans),ans=(a*11)*(b*11);
        return {prompt:`다음 곱셈에서 ㉠과 ㉡은 서로 다른 숫자를 나타낸다. ㉠㉠×㉡㉡의 값을 구하여라.<br>${sv(false)}`,answer:`${ans}`,answerVisual:sv(true),
          solution:S(`㉠㉠×㉡㉡의 값을 구하는 문제입니다.`,`㉠㉡×㉡㉠에서 첫째 부분곱은 ㉠㉡×㉠, 둘째 부분곱은 ㉠㉡×㉡입니다.`,`첫째 부분곱과 곱의 일의 자리는 ㉠×㉡의 일의 자리이고, 둘째 부분곱의 일의 자리는 ㉡×㉡의 일의 자리입니다.`,`일의 자리를 보면 (㉠, ㉡)는 ${info.st1.map(([x,y])=>`(${x}, ${y})`).join(", ")}입니다.`,ok?`이 중 부분곱과 곱의 자릿수와 첫째 부분곱의 맨 앞 숫자까지 맞는 것은 (㉠, ㉡)=(${a}, ${b})뿐입니다.`:`이 중 자릿수와 맨 앞 숫자까지 맞는 것은 (㉠, ㉡)=(${a}, ${b})입니다.`,`따라서 ㉠㉠×㉡㉡=${a*11}×${b*11}=${ans}입니다.`)};
      }},
    {n:96,name:"곱셈식 □ 안에 알맞은 숫자 (네 자리 × 두 자리)",page:115,keyPage:58,visual:true,
      reviewReason:"답지 PDF p.58의 96번에 ‘중복문제 교체’ 표시가 있으나 본책 p.115의 문제와 답지 그림이 같아 그대로 대조했습니다. 5283×49=258867을 독립 계산했습니다.",
      variants:PUZ["96"],
      make:p=>{
        const r=digs(p.B).reverse().map(d=>String(p.A*d)),sv=ans=>mulSvg(p,p.A,p.B,LG1,"네 자리 수와 두 자리 수의 곱셈 세로셈 빈칸 그림",ans),box=s=>s.replace(/\?/g,"□");
        return {prompt:`다음 곱셈식의 □ 안에 알맞은 숫자를 써넣어라.<br>${sv(false)}`,answer:`${p.A}×${p.B}=${p.A*p.B}`,answerVisual:sv(true),
          solution:S(`곱셈식의 □ 안에 알맞은 숫자를 구하는 문제입니다.`,`곱 ${p.A*p.B}에서 곱하는 수의 일의 자리는 ${p.B%10}이고 첫째 부분곱은 ${box(p.rows[0])}입니다.`,`보이는 숫자와 모두 맞는 (곱해지는 수)×(곱하는 수)를 찾으면 ${p.A}×${p.B}뿐입니다.`,`${p.A}×${p.B%10}=${r[0]}, ${p.A}×${Math.floor(p.B/10)}=${r[1]}이고 ${r[0]}+${r[1]}0=${p.A*p.B}입니다.`,`따라서 □ 안에 알맞은 숫자는 정답 그림에 쓴 수입니다.`)};
      }},
    {n:97,name:"나눗셈식 □ 안에 알맞은 숫자 (1)",page:115,keyPage:58,visual:true,
      variants:PUZ["97"],
      make:p=>{
        const d=p.d,q0=p.q[0],q1=p.q[1],c0=range(1,9).filter(x=>fits(p.pr[0],String(d*x))),c1=range(1,9).filter(x=>fits(p.pr[2],String(d*x))),box=s=>s.replace(/\?/g,"□"),all=divAll(p),ok=all.length===1&&c0.length===1&&c1.length===1;
        const lastD=String(p.n).slice(-1),rem1=(Number(p.rows[1])-Number(lastD))/10,first2=Number(p.rows[0])+rem1,sv=ans=>divSvg(p,LG1,`${d}로 나누는 세로셈 빈칸 그림`,ans);
        return {prompt:`다음 나눗셈식에서 □ 안에 알맞은 숫자를 써넣어라.<br>${sv(false)}`,answer:`${p.n}÷${d}=${p.q}…${p.rem}`,answerVisual:sv(true),
          solution:S(`나눗셈식의 □ 안에 알맞은 숫자를 구하는 문제입니다.`,
            ok?`${d}에 한 자리 수를 곱해 ${box(p.pr[0])} 꼴의 두 자리 수가 되는 경우는 ${d}×${q0}=${p.rows[0]}뿐이므로 몫의 십의 자리는 ${q0}입니다.`:`${d}×${q0}=${p.rows[0]}이므로 몫의 십의 자리는 ${q0}입니다.`,
            ok?`${d}에 한 자리 수를 곱해 ${box(p.pr[2])} 꼴의 세 자리 수가 되는 경우는 ${d}×${q1}=${p.rows[2]}뿐이므로 몫의 일의 자리는 ${q1}입니다.`:`${d}×${q1}=${p.rows[2]}이므로 몫의 일의 자리는 ${q1}입니다.`,
            `나머지가 ${p.rem}이므로 둘째 줄은 ${p.rows[2]}+${p.rem}=${p.rows[1]}입니다.`,
            `${p.rows[1]}의 일의 자리 ${lastD}은 나누어지는 수에서 내려 쓴 수이고, 앞의 ${rem1}은 앞 두 자리에서 첫째 곱 ${p.rows[0]}을 뺀 나머지입니다.`,
            `따라서 나누어지는 수의 앞 두 자리는 ${p.rows[0]}+${rem1}=${first2}이고 나누어지는 수는 ${p.n}입니다.`,
            `나눗셈식은 ${p.n}÷${d}=${p.q}…${p.rem}입니다.`)};
      }},
    {n:98,name:"나눗셈식 □ 안에 알맞은 숫자 (2)",page:115,keyPage:58,visual:true,
      variants:PUZ["98"],
      make:p=>{
        const q1=p.q[1],box=s=>s.replace(/\?/g,"□"),L1=range(10,99).filter(x=>fits(p.pd,String(x))&&fits(p.pr[2],String(x*Number(q1)))),all=divAll(p),ok=all.length===1,sv=ans=>divSvg(p,LG1,`${p.pd.replace(/\?/g,"□")}로 나누는 세로셈 빈칸 그림`,ans);
        return {prompt:`다음 나눗셈식의 □ 안에 알맞은 숫자를 써넣어라.<br>${sv(false)}`,answer:`${p.n}÷${p.d}=${p.q}…${p.rem}`,answerVisual:sv(true),
          solution:S(`나눗셈식의 □ 안에 알맞은 숫자를 구하는 문제입니다.`,
            `몫의 일의 자리가 ${q1}이고 둘째 곱이 ${box(p.pr[2])} 꼴이므로 나누는 수 ${box(p.pd)}는 ${lst(L1)} 중 하나입니다.`,
            ok?`이 중 나머지 ${p.rem}과 나누어지는 수의 모양 ${box(p.pn)}까지 모두 맞는 것은 ${p.d}뿐입니다.`:`이 중 나머지와 나누어지는 수의 모양까지 맞는 것은 ${p.d}입니다.`,
            `${p.d}로 나누면 첫째 곱은 ${p.d}×${p.q[0]}=${p.rows[0]}이고, 이를 뺀 뒤 내려 쓴 수는 ${p.rows[1]}입니다.`,
            `둘째 곱은 ${p.d}×${q1}=${p.rows[2]}이고 ${p.rows[1]}−${p.rows[2]}=${p.rem}입니다.`,
            `따라서 나누어지는 수는 ${p.n}이고 ${p.n}÷${p.d}=${p.q}…${p.rem}입니다.`)};
      }}
  ];
  const custom=new Map(),types=[];
  for(const item of data){
    const id=`4-1s-u3-practice-${item.n}-original`;
    if(unit.subunits.flatMap(g=>g.types).some(t=>t.id===id))continue;
    const pools=item.variants.map(v=>item.make(v)),hasVisual=pools.every(x=>x.answerVisual);
    const type={id,number:item.n,typeNumber:item.n,book:"silryeok",sourceTier:"silryeok",name:item.name,label:item.name,sourceItemId:id,sourceItemLabel:`확인학습 ${item.n}번`,sourceSection:"practice",sourcePdfPage:item.page,sourcePrintedPage:item.page,sourceVerified:true,publisherKeyVerified:true,
      sourceMeta:{answerPdfPage:item.keyPage,questionNumber:item.n,matchBasis:`본책 ${item.page}쪽·답지 PDF ${item.keyPage}쪽 직접 대조`},generatorKey:"silryeok41MulPracticeB",generationMode:"fixed-verified-pool",implementationStatus:"fixed-verified-pool",reviewLocked:false,
      reviewReason:item.reviewReason||`실력 본책 ${item.page}쪽 원문과 답지 PDF ${item.keyPage}쪽을 대조하고 풀이를 독립 확인했습니다.`,difficultyBand:0,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,sameForAllDifficulties:true,automaticGrading:true,
      answerVisualRequired:hasVisual,answerVisualStatus:hasVisual?"verified":"not-required",independentAnswerVerified:true};
    types.push(type);custom.set(id,{type,pools});
  }
  if(types.length){const group=unit.subunits.find(x=>x.name==="확인학습");if(group)group.types.push(...types);else unit.subunits.push({id:`${unit.id}-practice`,number:unit.subunits.length+1,name:"확인학습",types});}
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=type=>{const row=custom.get(type?.id);if(!row)return oldKey(type);return type.sourceItemId===row.type.sourceItemId&&type.generatorKey===row.type.generatorKey&&type.sourceVerified===true&&!type.reviewLocked?row.type.generatorKey:"";};
  engine.generate=(type,levelRank,difficultyOffset,seed,variant=0)=>{const row=custom.get(type?.id);if(!row)return oldGenerate(type,levelRank,difficultyOffset,seed,variant);if(!engine.generatorKey(type))return null;const index=((Number(variant)||0)%row.pools.length+row.pools.length)%row.pools.length;return {...row.pools[index],typeId:row.type.id,sourceItemId:row.type.sourceItemId,sourceExact:index===0,publisherAnswerVerified:row.type.publisherKeyVerified&&index===0,officialAnswerVerified:row.type.publisherKeyVerified&&index===0,independentAnswerVerified:true,generationMode:"fixed-verified-pool",verifiedPoolIndex:index,verifiedVariantCount:row.pools.length,verifiedVariantTarget:row.pools.length};};
})();
