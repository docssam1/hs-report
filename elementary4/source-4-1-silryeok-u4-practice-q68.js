// 4-1 실력 2단원 확인학습 68번: 본책 95쪽 원문(겹쳐 놓은 두 삼각형).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-68-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  const D2R=Math.PI/180;
  /* 계산은 수학 좌표(위쪽이 +), 그릴 때만 화면 좌표로 바꾼다 */
  const go=(p,deg,len)=>[p[0]+len*Math.cos(deg*D2R),p[1]+len*Math.sin(deg*D2R)];
  const meet=(p,a,q,b)=>{const u=[Math.cos(a*D2R),Math.sin(a*D2R)],v=[Math.cos(b*D2R),Math.sin(b*D2R)],t=((q[0]-p[0])*v[1]-(q[1]-p[1])*v[0])/(u[0]*v[1]-u[1]*v[0]);return [p[0]+t*u[0],p[1]+t*u[1]];};
  const frame=(named,width,pad)=>{const list=Object.values(named),xs=list.map(p=>p[0]),ys=list.map(p=>p[1]),[l,t,r,b]=pad,k=(width-l-r)/(Math.max(...xs)-Math.min(...xs)),out={};for(const [key,p] of Object.entries(named))out[key]=[Math.round((l+(p[0]-Math.min(...xs))*k)*10)/10,Math.round((t+(Math.max(...ys)-p[1])*k)*10)/10];out.height=Math.ceil(t+(Math.max(...ys)-Math.min(...ys))*k+b);return out;};
  const dirOf=(p,q)=>(Math.atan2(p[1]-q[1],q[0]-p[0])/D2R+360)%360;
  const ln=(...pts)=>`<path d="${pts.map((p,i)=>`${i?"L":"M"}${p[0]} ${p[1]}`).join("")}" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const mark=(v,from,to,label,o={})=>window.HSE_FIGURE_KIT.angleMark({v,from,to,label,font:13,...o});
  /* 본책 95쪽 68번(답지 30쪽 그림으로 호 위치 확인): 호는 각 ㄴ(35°)·ㄱ(50°)·각 ㄹㅂㅁ(글자 없음)·ㄷ(25°, 굽은 이음선) */
  const figure=()=>{
    const K=window.HSE_FIGURE_KIT,n0=[0,0],c0=[100,0],e0=[65,0],r0=meet(n0,35,c0,155);
    const f=frame({n:n0,c:c0,e:e0,r:r0,g:meet(n0,35,e0,85),b:meet(e0,85,c0,155)},300,[22,24,22,22]),{n,c,e,r,g,b}=f;
    const label=[c[0]-18,c[1]-44],end=K.point(c,34,167.5);
    return `<svg viewBox="0 0 300 ${f.height}" role="img" aria-label="삼각형 ㄱㄴㅁ과 삼각형 ㄹㄴㄷ을 겹쳐 놓은 그림. 두 선분은 점 ㅂ에서 만난다. 각 ㄴ 35도, 각 ㄱ 50도, 각 ㄷ 25도" style="display:block;width:min(100%,300px);height:auto;margin:8px auto">`
      +ln(n,c)+ln(n,g,e)+ln(r,c)
      +mark(n,0,35,"35°",{r:26})+mark(g,dirOf(g,n),dirOf(g,e),"50°",{r:18})+mark(b,dirOf(b,r),dirOf(b,e),"",{r:15})
      +mark(c,155,180,"25°",{r:34,labelAt:label})
      +`<path d="M${label[0]-14} ${label[1]+1}C${label[0]-30} ${label[1]+3} ${end[0]-18} ${end[1]-16} ${end[0].toFixed(1)} ${end[1].toFixed(1)}" fill="none" stroke="#222" stroke-width=".7" stroke-linecap="round"/>`
      +K.pointLabel(g,70,"ㄱ")+K.pointLabel(n,200,"ㄴ")+K.pointLabel(c,340,"ㄷ")+K.pointLabel(r,135,"ㄹ")+K.pointLabel(e,270,"ㅁ")+K.pointLabel(b,22,"ㅂ")
      +`</svg>`;
  };

  const result={prompt:`다음 그림과 같이 삼각형 ㄱㄴㅁ과 삼각형 ㄹㄴㄷ을 겹쳐 놓았다. 각 ㄹㅂㅁ의 크기를 구하여라.<br>${figure()}`,answer:"110°",solution:"삼각형 ㄱㄴㅁ에서 각 ㄱㅁㄴ은 180°−50°−35°=95°입니다. 삼각형 ㄹㄴㄷ에서 각 ㄴㄹㄷ은 180°−35°−25°=120°입니다. 따라서 사각형 ㄹㄴㅁㅂ에서 각 ㄹㅂㅁ은 360°−120°−35°−95°=110°입니다."};
  const type={
    id,number:68,typeNumber:68,book:"silryeok",sourceTier:"silryeok",
    name:"겹쳐 놓은 두 삼각형의 각",label:"겹쳐 놓은 두 삼각형의 각",
    sourceItemId:id,sourceItemLabel:"확인학습 68번",sourceSection:"practice",
    sourcePdfPage:95,sourcePrintedPage:95,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:30,questionNumber:68,matchBasis:"실력 본책 PDF p.95와 답지 PDF p.30의 같은 문제·그림, 답 110° 직접 대조(50°의 호는 답지 그림에서 꼭짓점 ㄱ에 있음을 확인)"},
    generatorKey:"silryeok41U2Practice68",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"2026-12-06 보류(각 추적 미완료)를 해제합니다. 50°는 각 ㄴㄱㅁ이며 95°, 120°, 360°−250°=110°로 독립 계산해 답지와 일치합니다.",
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
