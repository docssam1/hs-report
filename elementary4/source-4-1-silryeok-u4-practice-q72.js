// 4-1 실력 2단원 확인학습 72번: 본책 95쪽 원문(네 직선 둘레의 표시각 ㉠~㉩).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-72-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  const D2R=Math.PI/180;
  /* 계산은 수학 좌표(위쪽이 +), 그릴 때만 화면 좌표로 바꾼다 */
  const go=(p,deg,len)=>[p[0]+len*Math.cos(deg*D2R),p[1]+len*Math.sin(deg*D2R)];
  const meet=(p,a,q,b)=>{const u=[Math.cos(a*D2R),Math.sin(a*D2R)],v=[Math.cos(b*D2R),Math.sin(b*D2R)],t=((q[0]-p[0])*v[1]-(q[1]-p[1])*v[0])/(u[0]*v[1]-u[1]*v[0]);return [p[0]+t*u[0],p[1]+t*u[1]];};
  const frame=(named,width,pad)=>{const list=Object.values(named),xs=list.map(p=>p[0]),ys=list.map(p=>p[1]),[l,t,r,b]=pad,k=(width-l-r)/(Math.max(...xs)-Math.min(...xs)),out={};for(const [key,p] of Object.entries(named))out[key]=[Math.round((l+(p[0]-Math.min(...xs))*k)*10)/10,Math.round((t+(Math.max(...ys)-p[1])*k)*10)/10];out.height=Math.ceil(t+(Math.max(...ys)-Math.min(...ys))*k+b);return out;};
  const dirOf=(p,q)=>(Math.atan2(p[1]-q[1],q[0]-p[0])/D2R+360)%360;
  const ln=(...pts)=>`<path d="${pts.map((p,i)=>`${i?"L":"M"}${p[0]} ${p[1]}`).join("")}" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const mark=(v,from,to,label,o={})=>window.HSE_FIGURE_KIT.angleMark({v,from,to,label,font:13,...o});
  /* 본책 95쪽 72번: 네 직선이 만든 가운데 사각형 둘레에 삼각형 2개, 사각형 2개. 좌표는 본책 그림을 옮긴 값 */
  const figure=()=>{
    const s=p=>[Math.round(((p[0]-130)*.38+10)*10)/10,Math.round(((p[1]-42)*.38+10)*10)/10];
    const [p1,p2,q1,q2,a,a2,t,t2,tr,bl]=[[205,257],[803,255],[140,500],[845,440],[450,48],[350,728],[545,42],[650,730],[852,90],[130,683]].map(s);
    const cut=(u,v,w,z)=>{const d=(v[0]-u[0])*(z[1]-w[1])-(v[1]-u[1])*(z[0]-w[0]),k=((w[0]-u[0])*(z[1]-w[1])-(w[1]-u[1])*(z[0]-w[0]))/d;return [Math.round((u[0]+k*(v[0]-u[0]))*10)/10,Math.round((u[1]+k*(v[1]-u[1]))*10)/10];};
    const j1=cut(p1,p2,a,a2),j2=cut(p1,p2,t,t2),j3=cut(q1,q2,t,t2),j4=cut(q1,q2,a,a2);
    const inner=(v,u,w,label)=>{let from=dirOf(v,u),to=dirOf(v,w);if((to-from+360)%360>180)[from,to]=[to,from];return mark(v,from,to,label,{r:13,font:12});};
    return `<svg viewBox="0 0 294 282" role="img" aria-label="네 직선이 가운데 사각형을 만들고 둘레에 삼각형 두 개와 사각형 두 개가 있는 그림. 열 개의 각 ㉠부터 ㉩까지 표시" style="display:block;width:min(100%,294px);height:auto;margin:8px auto">`
      +ln(p1,p2)+ln(q1,q2)+ln(a,a2)+ln(t,t2)+ln(p1,a)+ln(t,tr,p2)+ln(q1,bl,a2)+ln(q2,t2)
      +inner(a,p1,j1,"㉠")+inner(p1,a,j1,"㉡")
      +inner(q1,bl,j4,"㉢")+inner(bl,q1,a2,"㉣")+inner(a2,bl,j4,"㉤")
      +inner(t2,q2,j3,"㉥")+inner(q2,t2,j3,"㉦")
      +inner(p2,tr,j2,"㉧")+inner(tr,t,p2,"㉨")+inner(t,tr,j2,"㉩")
      +`</svg>`;
  };

  const result={prompt:`다음 그림에서 각 ㉠ ~ 각 ㉩의 합을 구하여라.<br>${figure()}`,answer:"720°",solution:"표시한 각은 삼각형 2개와 사각형 2개에 있습니다. 네 도형의 각을 모두 더하면 180°×2+360°×2=1080°입니다. 표시하지 않은 네 각은 가운데 사각형의 네 각과 각각 마주 보는 각이므로 합이 360°입니다. 따라서 ㉠부터 ㉩까지의 합은 1080°−360°=720°입니다."};
  const type={
    id,number:72,typeNumber:72,book:"silryeok",sourceTier:"silryeok",
    name:"네 직선 둘레의 표시각 합",label:"네 직선 둘레의 표시각 합",
    sourceItemId:id,sourceItemLabel:"확인학습 72번",sourceSection:"practice",
    sourcePdfPage:95,sourcePrintedPage:95,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:30,questionNumber:72,matchBasis:"실력 본책 PDF p.95와 답지 PDF p.30의 같은 문제·그림, 답 720° 직접 대조"},
    generatorKey:"silryeok41U2Practice72",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"네 도형의 각의 합 1080°에서 가운데 사각형과 마주 보는 네 각 360°를 뺀 720°로 독립 계산했습니다.",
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
