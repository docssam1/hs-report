// 4-1 실력 4단원 확인학습 80번: 본책 96쪽 원문(세 삼각형의 표시각 ㉠~㉥).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-80-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림을 그대로 옮긴 좌표. 세 직선이 가운데 삼각형을 만들고, 끝마다 선분으로 닫혀 작은 삼각형 셋이 된다.
     k1·k2 위 삼각형, k3·k4 오른쪽 삼각형, k5·k6 왼쪽 아래 삼각형(각 이름 ㉠~㉥의 꼭짓점). */
  const figure=()=>{
    const K=window.HSE_FIGURE_KIT,D2R=Math.PI/180,sc=p=>[Math.round((p[0]*.4+6)*10)/10,Math.round((p[1]*.4+4)*10)/10];
    const [k2,k1,k4,k3,k5,k6]=[[250,40],[522,120],[793,355],[793,635],[45,682],[290,682]].map(sc);
    const dir=(p,q)=>(Math.atan2(p[1]-q[1],q[0]-p[0])/D2R+360)%360,at=(p,deg,len)=>K.point(p,len,deg).map(v=>Math.round(v*10)/10);
    const line=(a,b)=>`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round"/>`;
    const inner=(v,from,to,label,r)=>K.angleMark({v,from,to,label,font:14,r});
    const outer=(v,from,to,label,labelAt,r)=>{
      const sweep=K.norm(to-from),e=at(v,from+sweep/2,r),dx=e[0]-labelAt[0],dy=e[1]-labelAt[1],len=Math.hypot(dx,dy);
      return K.angleMark({v,from,to,label,font:14,r,labelAt})+`<path d="M${(labelAt[0]+dx/len*9).toFixed(1)} ${(labelAt[1]+dy/len*9).toFixed(1)}L${e[0]} ${e[1]}" fill="none" stroke="#222" stroke-width=".7"/>`;
    };
    return `<svg viewBox="0 0 332 286" role="img" aria-label="세 직선이 가운데 삼각형을 만들고 끝을 선분으로 이어 생긴 작은 삼각형 세 개. 여섯 각 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥을 표시한 흑백 그림" style="display:block;width:min(100%,332px);height:auto;margin:8px auto">`
      +line(k2,k3)+line(k1,k6)+line(k5,k4)+line(k2,k1)+line(k3,k4)+line(k5,k6)
      +inner(k1,dir(k1,k2),dir(k1,k6),"㉠",15)
      +outer(k2,dir(k2,k3),dir(k2,k1),"㉡",[k2[0]-6,k2[1]+48],22)
      +inner(k3,dir(k3,k4),dir(k3,k2),"㉢",21)
      +inner(k4,dir(k4,k5),dir(k4,k3),"㉣",16)
      +outer(k5,dir(k5,k6),dir(k5,k4),"㉤",[k5[0]+8,k5[1]-38],24)
      +outer(k6,dir(k6,k1),dir(k6,k5),"㉥",[k6[0]+36,k6[1]-28],15)
      +`</svg>`;
  };
  const result={prompt:`다음 그림과 같은 도형에서 각 ㉠, 각 ㉡, 각 ㉢, 각 ㉣, 각 ㉤, 각 ㉥의 크기의 합은 몇 도인가?<br>${figure()}`,answer:"360°",solution:"세 직선이 만나 가운데에 삼각형이 생깁니다. 작은 삼각형 하나에서 표시한 두 각의 합은 180°에서 나머지 한 각을 뺀 크기이고, 나머지 한 각은 가운데 삼각형의 한 각과 마주 보는 각(맞꼭지각)이라 크기가 같습니다. 작은 삼각형 세 개의 각의 합은 180°×3=540°이고, 마주 보는 세 각의 합은 가운데 삼각형의 세 각의 합 180°입니다. 따라서 ㉠+㉡+㉢+㉣+㉤+㉥=540°−180°=360°입니다."};
  const type={
    id,number:80,typeNumber:80,book:"silryeok",sourceTier:"silryeok",
    name:"세 삼각형의 표시각 합",label:"세 삼각형의 표시각 합",
    sourceItemId:id,sourceItemLabel:"확인학습 80번",sourceSection:"practice",
    sourcePdfPage:96,sourcePrintedPage:96,sourceVerified:true,publisherKeyVerified:false,
    sourceMeta:{answerPdfPage:31,questionNumber:80,matchBasis:"실력 본책 PDF p.96의 ㉠~㉥ 원문 대조(답지 PDF p.31은 「문제 교체」된 다른 문제라 답 대조 불가)"},
    generatorKey:"silryeok41U4Practice80",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"본책 p.96의 80번은 각 ㉠~㉥의 합을 묻습니다. 답지 PDF p.31의 80번은 ‘문제 교체’ 표시가 있는 여덟 각 문제(720°)라 본책 원문에는 적용하지 않았습니다. 본책 기준으로 독립 계산한 360°(같은 문제인 일품 31쪽 Mission 2의 답과 같음)로 연결하고 출판사 답 확인은 false로 남깁니다.",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  group.types.push(type);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:false,officialAnswerVerified:false,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();
