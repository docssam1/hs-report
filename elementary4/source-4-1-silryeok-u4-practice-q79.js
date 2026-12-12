// 4-1 실력 4단원 확인학습 79번: 교차하는 두 선의 맞꼭지각과 사각형 내각합.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-79-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  const D2R=Math.PI/180;
  /* 계산은 수학 좌표(위쪽이 +), 그릴 때만 화면 좌표로 바꾼다 */
  const go=(p,deg,len)=>[p[0]+len*Math.cos(deg*D2R),p[1]+len*Math.sin(deg*D2R)];
  const meet=(p,a,q,b)=>{const u=[Math.cos(a*D2R),Math.sin(a*D2R)],v=[Math.cos(b*D2R),Math.sin(b*D2R)],t=((q[0]-p[0])*v[1]-(q[1]-p[1])*v[0])/(u[0]*v[1]-u[1]*v[0]);return [p[0]+t*u[0],p[1]+t*u[1]];};
  const frame=(named,width,pad)=>{const list=Object.values(named),xs=list.map(p=>p[0]),ys=list.map(p=>p[1]),[l,t,r,b]=pad,k=(width-l-r)/(Math.max(...xs)-Math.min(...xs)),out={};for(const [key,p] of Object.entries(named))out[key]=[Math.round((l+(p[0]-Math.min(...xs))*k)*10)/10,Math.round((t+(Math.max(...ys)-p[1])*k)*10)/10];out.height=Math.ceil(t+(Math.max(...ys)-Math.min(...ys))*k+b);return out;};
  const dirOf=(p,q)=>(Math.atan2(p[1]-q[1],q[0]-p[0])/D2R+360)%360;
  const ln=(...pts)=>`<path d="${pts.map((p,i)=>`${i?"L":"M"}${p[0]} ${p[1]}`).join("")}" fill="none" stroke="#222" stroke-width="1.3" stroke-linejoin="round"/>`;
  const mark=(v,from,to,label,o={})=>window.HSE_FIGURE_KIT.angleMark({v,from,to,label,font:13,...o});
  const make=({top,left,right,bottom})=>{
    /* 원본 96쪽 79번: 두 선분이 X 모양으로 만나 왼쪽은 삼각형, 오른쪽은 사각형. 아래 꼭짓점은 직각 표시(숫자 없음). */
    const vertical=180-top-left,answer=360-vertical-right-bottom,X0=[0,0],down=-31.7,up=down+vertical;
    const P0=go(X0,down+180,335),Q0=go(X0,up+180,335*Math.sin(top*D2R)/Math.sin(left*D2R));
    const D0=go(X0,down,466),A0=go(X0,up,360),C0=meet(D0,down+180-bottom,A0,up+180+answer);
    const f=frame({P:P0,Q:Q0,D:D0,A:A0,C:C0},340,[12,12,12,12]),{P,Q,D,A,C}=f;
    const segments=ln(P,Q,A,C,D,P);
    const marks=mark(P,dirOf(P,Q),dirOf(P,D),`${top}°`,{r:22})+mark(Q,dirOf(Q,A),dirOf(Q,P),`${left}°`,{r:22})
      +mark(A,dirOf(A,Q),dirOf(A,C),"㉠",{r:19})+mark(C,dirOf(C,A),dirOf(C,D),`${right}°`,{r:19})
      +window.HSE_FIGURE_KIT.rightMark({v:D,a:dirOf(D,C),b:dirOf(D,P),size:11});
    const svg=`<svg viewBox="0 0 340 ${f.height}" role="img" aria-label="두 선분이 만나 왼쪽에 삼각형, 오른쪽에 사각형을 만든 도형. ${top}도와 ${left}도, ${right}도, 직각과 ㉠을 표시했다." style="display:block;width:min(100%,340px);height:auto;margin:8px auto">${segments}${marks}</svg>`;
    return {prompt:`다음 그림에서 ㉠의 크기를 구하여라.<br>${svg}`,answer:`${answer}°`,solution:`왼쪽 삼각형에서 두 선분이 만나는 곳의 각은 180°−${top}°−${left}°=${vertical}°입니다. 이 각과 마주 보는 사각형의 안쪽 각도 ${vertical}°입니다. 사각형의 네 각의 합은 360°이므로 ㉠=360°−${vertical}°−${right}°−${bottom}°=${answer}°입니다.`};
  };
  const variants=[{top:65,left:60,right:85,bottom:90},{top:60,left:55,right:80,bottom:90},{top:70,left:50,right:85,bottom:90},{top:64,left:58,right:82,bottom:90}];
  const pools=variants.map(make);
  const type={
    id,number:79,typeNumber:79,book:"silryeok",sourceTier:"silryeok",
    name:"맞꼭지각과 사각형의 내각 구하기",label:"맞꼭지각과 사각형의 내각 구하기",
    sourceItemId:id,sourceItemLabel:"확인학습 79번",sourceSection:"practice",
    sourcePdfPage:96,sourcePrintedPage:96,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:31,questionNumber:79,matchBasis:"실력 본책 PDF p.96의 65°·60°·85°·직각 그림 및 답지 PDF p.31의 130° 직접 대조"},
    generatorKey:"silryeok41U4Practice79",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"교차점의 왼쪽 삼각형 각은 180°−65°−60°=55°입니다. 오른쪽 사각형의 교차점 각은 맞꼭지각 55°이며, 네 내각 합 360°에서 55°·85°·90°를 빼면 130°입니다.",
    difficultyBand:0,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  group.types.push(type);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>{
    if(candidate?.id!==id)return oldGenerate(candidate,...args);
    const index=((Number(args[3])||0)%pools.length+pools.length)%pools.length;
    return {...pools[index],typeId:id,sourceItemId:id,sourceExact:index===0,
      publisherAnswerVerified:index===0,officialAnswerVerified:index===0,
      independentAnswerVerified:true,generationMode:"fixed-verified-pool",
      verifiedPoolIndex:index,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length};
  };
})();
