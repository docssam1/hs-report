// 4-1 실력 4단원 확인학습 78번: 맞꼭지각이 만들어지는 두 삼각형의 각 구하기.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits?.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-78-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  const angle=(o,p)=>Math.atan2(p[1]-o[1],p[0]-o[0]);
  const intersect=(a,da,b,db)=>{
    const u=[Math.cos(da),Math.sin(da)],v=[Math.cos(db),Math.sin(db)],cross=(p,q)=>p[0]*q[1]-p[1]*q[0],d=[b[0]-a[0],b[1]-a[1]],t=cross(d,v)/cross(u,v);
    return [a[0]+t*u[0],a[1]+t*u[1]];
  };
  const mark=(o,a,b,r,label,labelR=r+13)=>{
    let sweep=(b-a+Math.PI*2)%(Math.PI*2);
    if(sweep>Math.PI){[a,b]=[b,a];sweep=Math.PI*2-sweep;}
    const mid=a+sweep/2,tw=[...String(label)].reduce((n,ch)=>n+(/[0-9]/.test(ch)?0.56:ch==="°"?0.42:1),0)*12,th=10.3;
    const fit=label?Math.max(...[a,b].map(t=>tw/2*Math.abs(Math.sin(t))+th/2*Math.abs(Math.cos(t))+2))/Math.sin(sweep/2):0;
    const ext=tw/2*Math.abs(Math.cos(mid))+th/2*Math.abs(Math.sin(mid));
    const dist=Math.max(labelR,fit),rr=Math.max(r,dist-ext-2.5);
    const sx=o[0]+rr*Math.cos(a),sy=o[1]+rr*Math.sin(a),ex=o[0]+rr*Math.cos(b),ey=o[1]+rr*Math.sin(b),tx=o[0]+dist*Math.cos(mid),ty=o[1]+dist*Math.sin(mid);
    return `<path d="M${sx} ${sy}A${rr} ${rr} 0 0 1 ${ex} ${ey}" fill="none" stroke="#222" stroke-width="1.2"/><text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="central" font-size="12" fill="#222">${label}</text>`;
  };
  const make=({topLeft,topRight,bottomLeft,bottomRight})=>{
    // 두 위쪽 변은 한 직선이다. 네 주어진 각으로 두 아래 꼭짓점을 교차해 그린다.
    const A=[100,48],B=[190,48],C=[280,48];
    const a=topLeft*Math.PI/180,c=topRight*Math.PI/180;
    const leftB=180-topLeft-bottomRight,rightB=180-topRight-bottomLeft;
    const D=intersect(B,rightB*Math.PI/180,C,(180-topRight)*Math.PI/180);
    const E=intersect(A,a,B,(180-leftB)*Math.PI/180);
    const lines=`<path d="M${A} L${C} M${A} L${E} M${C} L${D} M${B} L${D} M${B} L${E}" fill="none" stroke="#222" stroke-width="1.7" stroke-linejoin="round"/>`;
    const marks=mark(A,angle(A,B),angle(A,E),14,`${topLeft}°`,27)
      +mark(C,angle(C,B),angle(C,D),14,`${topRight}°`,27)
      +mark(D,angle(D,B),angle(D,C),13,`${bottomLeft}°`,25)
      +mark(E,angle(E,A),angle(E,B),13,`${bottomRight}°`,25)
      +mark(B,angle(B,D),angle(B,E),14,"㉠",28);
    const svg=`<svg viewBox="0 0 380 330" role="img" aria-label="한 직선 위의 세 점에서 아래로 두 삼각형을 만든 흑백 도형. 왼쪽 위 ${topLeft}도, 오른쪽 위 ${topRight}도, 아래 왼쪽 ${bottomLeft}도, 아래 오른쪽 ${bottomRight}도와 가운데 각 ㉠을 표시했다." style="display:block;width:min(100%,350px);height:auto;margin:8px auto">${lines}${marks}</svg>`;
    const leftAtB=180-topLeft-bottomRight;
    const rightAtB=180-topRight-bottomLeft;
    const answer=leftAtB+rightAtB-180;
    return {prompt:`다음 도형에서 ㉠는 몇 도인지 구하여라.<br>${svg}`,answer:`${answer}°`,solution:`왼쪽 삼각형의 꼭짓점 각은 180°−${topLeft}°−${bottomRight}°=${leftAtB}°입니다. 오른쪽 삼각형의 꼭짓점 각은 180°−${topRight}°−${bottomLeft}°=${rightAtB}°입니다. 위쪽 점들을 잇는 선은 일직선이므로 두 꼭짓점 각의 합에서 180°를 빼면 가운데 각 ㉠입니다. 따라서 ㉠=${leftAtB}°+${rightAtB}°−180°=${answer}°입니다.`};
  };
  const variants=[
    {topLeft:46,topRight:44,bottomLeft:13,bottomRight:18},
    {topLeft:45,topRight:43,bottomLeft:14,bottomRight:17},
    {topLeft:47,topRight:45,bottomLeft:12,bottomRight:19},
    {topLeft:44,topRight:46,bottomLeft:15,bottomRight:16}
  ];
  const pools=variants.map(make);
  const type={
    id,number:78,typeNumber:78,book:"silryeok",sourceTier:"silryeok",
    name:"두 삼각형의 각으로 가운데 각 구하기",label:"두 삼각형의 각으로 가운데 각 구하기",
    sourceItemId:id,sourceItemLabel:"확인학습 78번",sourceSection:"practice",
    sourcePdfPage:96,sourcePrintedPage:96,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:31,questionNumber:78,matchBasis:"실력 본책 PDF p.96의 46°·44°·13°·18° 두 삼각형 도형 및 답지 PDF p.31의 59° 직접 대조"},
    generatorKey:"silryeok41U4Practice78",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"왼쪽 삼각형의 B각은 180°−46°−18°=116°, 오른쪽 삼각형의 B각은 180°−44°−13°=123°입니다. 직선 위 두 각의 합 관계로 ㉠=116°+123°−180°=59°입니다.",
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
