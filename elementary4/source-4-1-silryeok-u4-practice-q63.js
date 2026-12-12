// 4-1 실력 2단원 확인학습 63번: 본책 94쪽 원문(이등변삼각형이 붙은 사각형).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-63-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  const D2R=Math.PI/180;
  /* 계산은 수학 좌표(위쪽이 +), 그릴 때만 화면 좌표로 바꾼다 */
  const go=(p,deg,len)=>[p[0]+len*Math.cos(deg*D2R),p[1]+len*Math.sin(deg*D2R)];
  const meet=(p,a,q,b)=>{const u=[Math.cos(a*D2R),Math.sin(a*D2R)],v=[Math.cos(b*D2R),Math.sin(b*D2R)],t=((q[0]-p[0])*v[1]-(q[1]-p[1])*v[0])/(u[0]*v[1]-u[1]*v[0]);return [p[0]+t*u[0],p[1]+t*u[1]];};
  const frame=(named,width,pad)=>{const list=Object.values(named),xs=list.map(p=>p[0]),ys=list.map(p=>p[1]),[l,t,r,b]=pad,k=(width-l-r)/(Math.max(...xs)-Math.min(...xs)),out={};for(const [key,p] of Object.entries(named))out[key]=[Math.round((l+(p[0]-Math.min(...xs))*k)*10)/10,Math.round((t+(Math.max(...ys)-p[1])*k)*10)/10];out.height=Math.ceil(t+(Math.max(...ys)-Math.min(...ys))*k+b);return out;};
  const dirOf=(p,q)=>(Math.atan2(p[1]-q[1],q[0]-p[0])/D2R+360)%360;
  const ln=(...pts)=>`<path d="${pts.map((p,i)=>`${i?"L":"M"}${p[0]} ${p[1]}`).join("")}" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const mark=(v,from,to,label,o={})=>window.HSE_FIGURE_KIT.angleMark({v,from,to,label,font:13,...o});
  /* 원본의 화살표 이음선: 각 밖의 숫자에서 호까지 굽은 선을 긋고 끝에 화살촉을 단다 */
  const pointer=(from,bend,to)=>{
    const a=Math.atan2(to[1]-bend[1],to[0]-bend[0]),wing=d=>`${(to[0]-4.6*Math.cos(a+d)).toFixed(1)} ${(to[1]-4.6*Math.sin(a+d)).toFixed(1)}`;
    return `<path d="M${from[0].toFixed(1)} ${from[1].toFixed(1)}Q${bend[0].toFixed(1)} ${bend[1].toFixed(1)} ${to[0].toFixed(1)} ${to[1].toFixed(1)}M${wing(.45)}L${to[0].toFixed(1)} ${to[1].toFixed(1)}L${wing(-.45)}" fill="none" stroke="#222" stroke-width=".7" stroke-linecap="round"/>`;
  };
  /* 본책 94쪽 63번: 회색 사각형 ㄱㄴㄷㄹ, 변 ㄱㄹ 위의 점 ㅁ. 106°는 각 밖에 쓰고 화살표로 가리킨다. */
  const figure=()=>{
    const K=window.HSE_FIGURE_KIT,n0=[0,0],c0=[100,0],g0=go(n0,95,137.3);
    const f=frame({g:g0,n:n0,c:c0,r:meet(g0,327,c0,73),m:meet(g0,327,c0,110)},250,[24,22,32,22]),{g,n,c,r,m}=f;
    const label=[r[0]+6,r[1]-46],end=K.point(r,15,200);
    return `<svg viewBox="0 0 250 ${f.height}" role="img" aria-label="사각형 ㄱㄴㄷㄹ의 변 ㄱㄹ 위의 점 ㅁ과 꼭짓점 ㄷ을 이은 그림. 각 ㄴ 95도, 각 ㄴㄷㅁ 70도, 각 ㄹ 106도, 각 ㄱ은 ㉠" style="display:block;width:min(100%,250px);height:auto;margin:8px auto">`
      +`<path d="M${g[0]} ${g[1]}L${n[0]} ${n[1]}L${c[0]} ${c[1]}L${r[0]} ${r[1]}Z" fill="#e3e3e3" stroke="none"/>`
      +ln(g,n,c,r,g)+ln(m,c)
      +mark(g,dirOf(g,n),dirOf(g,r),"㉠",{r:16})+mark(n,0,dirOf(n,g),"95°",{r:15})+mark(c,dirOf(c,m),180,"70°",{r:15})
      +mark(r,dirOf(r,g),dirOf(r,c),"106°",{r:15,labelAt:label})+pointer([label[0]-14,label[1]+4],[label[0]-24,label[1]+26],end)
      +K.pointLabel(g,110,"ㄱ")+K.pointLabel(n,250,"ㄴ")+K.pointLabel(c,290,"ㄷ")+K.pointLabel(r,355,"ㄹ")+K.pointLabel(m,60,"ㅁ")
      +`</svg>`;
  };

  const result={prompt:`각 ㄹㅁㄷ과 각 ㄹㄷㅁ의 크기가 같을 때 ㉠의 각도를 구하여라.<br>${figure()}`,answer:"52°",solution:"삼각형 ㅁㄷㄹ에서 각 ㄹㅁㄷ과 각 ㄹㄷㅁ의 크기가 같으므로 한 각은 (180°−106°)÷2=37°입니다. 각 ㄴㄷㄹ은 70°+37°=107°입니다. 따라서 사각형 ㄱㄴㄷㄹ에서 ㉠은 360°−95°−107°−106°=52°입니다."};
  const type={
    id,number:63,typeNumber:63,book:"silryeok",sourceTier:"silryeok",
    name:"이등변삼각형이 붙은 사각형의 한 각",label:"이등변삼각형이 붙은 사각형의 한 각",
    sourceItemId:id,sourceItemLabel:"확인학습 63번",sourceSection:"practice",
    sourcePdfPage:94,sourcePrintedPage:94,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:29,questionNumber:63,matchBasis:"실력 본책 PDF p.94와 답지 PDF p.29의 같은 문제·그림, 답 52° 직접 대조"},
    generatorKey:"silryeok41U2Practice63",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"37°, 107°를 차례로 구해 360°−95°−107°−106°=52°로 독립 계산했습니다.",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  group.types.push(type);
  group.types.sort((a,b)=>a.number-b.number);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:true,officialAnswerVerified:true,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();
