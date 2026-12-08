// 4-1 실력 4단원 확인학습 75번: 겹친 삼각형의 두 표시각 합.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-75-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
  const angle=(o,p)=>Math.atan2(p[1]-o[1],p[0]-o[0]);
  const point=(o,a,r)=>[o[0]+r*Math.cos(a),o[1]+r*Math.sin(a)];
  const intersect=(a,da,b,db)=>{
    const u=[Math.cos(da),Math.sin(da)],v=[Math.cos(db),Math.sin(db)],d=[b[0]-a[0],b[1]-a[1]],t=cross(d,v)/cross(u,v);
    return [a[0]+t*u[0],a[1]+t*u[1]];
  };
  const mark=(o,a,b,r,label,labelR=r+14)=>{
    let sweep=(b-a+Math.PI*2)%(Math.PI*2);
    if(sweep>Math.PI){[a,b]=[b,a];sweep=Math.PI*2-sweep;}
    const mid=a+sweep/2,sx=o[0]+r*Math.cos(a),sy=o[1]+r*Math.sin(a),ex=o[0]+r*Math.cos(b),ey=o[1]+r*Math.sin(b),tx=o[0]+labelR*Math.cos(mid),ty=o[1]+labelR*Math.sin(mid);
    return `<path d="M${sx} ${sy}A${r} ${r} 0 0 1 ${ex} ${ey}" fill="none" stroke="#222" stroke-width="1.2"/><text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="central" font-size="12" fill="#222">${label}</text>`;
  };
  const make=({left,upper,crossing})=>{
    const top=upper+crossing-180;
    const bottom=180-left-upper;
    const rightBase=180-left-top;
    // 넓은 삼각형의 꼭짓점과 각 표기가 SVG 경계에서 잘리지 않도록
    // 원문 도형 비율을 유지하면서 기준선을 아래로 옮기고 폭을 줄인다.
    const L=[42,340],B=[262,340],
      A=intersect(L,-left*Math.PI/180,B,(180+rightBase)*Math.PI/180),
      P=[L[0]+(A[0]-L[0])*0.66,L[1]+(A[1]-L[1])*0.66],
      rayPQ=(180-left-upper)*Math.PI/180,
      Q=intersect(P,rayPQ,B,angle(B,A)),
      C=intersect(Q,rayPQ,[0,L[1]],0);
    const svg=`<svg viewBox="0 0 380 380" role="img" aria-label="꼭짓각과 밑각이 있는 삼각형을 사선으로 가로지른 흑백 그림. 표시각은 위쪽 ㉯ ${top}도와 오른쪽 아래 ㉮ ${bottom}도" style="display:block;width:min(100%,350px);height:auto;margin:8px auto"><path d="M${L} L${A} L${B} L${L} M${B} L${C} M${P} L${Q} L${C}" fill="none" stroke="#222" stroke-width="1.7" stroke-linejoin="round"/>${mark(L,angle(L,B),angle(L,A),14,`${left}°`,28)}${mark(P,angle(P,L),angle(P,Q),13,`${upper}°`,27)}${mark(A,angle(A,L),angle(A,B),15,"㉯",29)}${mark(Q,angle(Q,A),angle(Q,C),14,`${crossing}°`,29)}${mark(C,angle(C,Q),angle(C,B),13,"㉮",27)}</svg>`;
    const sum=top+bottom;
    return {prompt:`다음 그림에서 각 ㉮와 각 ㉯의 합을 구하여라.<br>${svg}`,answer:`${sum}°`,solution:`P에서 삼각형 APQ의 각은 180°−${upper}°이고, Q에서의 각은 180°−${crossing}°입니다. 따라서 ㉯=180°−(180°−${upper}°)−(180°−${crossing}°)=${top}°입니다. 큰 삼각형의 오른쪽 밑각은 180°−${left}°−${top}°=${rightBase}°이므로, QBC 삼각형의 B각은 ${left+top}°입니다. Q각은 180°−${crossing}°이므로 ㉮=180°−${left+top}°−(180°−${crossing}°)=${bottom}°입니다. 따라서 ㉮+㉯=${bottom}°+${top}°=${sum}°입니다.`};
  };
  const variants=[{left:65,upper:72,crossing:150},{left:62,upper:70,crossing:145},{left:68,upper:75,crossing:155},{left:60,upper:68,crossing:148}];
  const pools=variants.map(make);
  const type={
    id,number:75,typeNumber:75,book:"silryeok",sourceTier:"silryeok",
    name:"겹친 삼각형의 두 각의 합 구하기",label:"겹친 삼각형의 두 각의 합 구하기",
    sourceItemId:id,sourceItemLabel:"확인학습 75번",sourceSection:"practice",
    sourcePdfPage:96,sourcePrintedPage:96,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:31,questionNumber:75,matchBasis:"실력 본책 PDF p.96의 65°·72°·150° 교차 삼각형 그림 및 답지 PDF p.31의 85° 직접 대조"},
    generatorKey:"silryeok41U4Practice75",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"위쪽 각은 72°+150°−180°=42°, 오른쪽 아래 각은 180°−65°−72°=43°입니다. 합은 85°입니다.",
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
