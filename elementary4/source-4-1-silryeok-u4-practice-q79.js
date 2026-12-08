// 4-1 실력 4단원 확인학습 79번: 교차하는 두 선의 맞꼭지각과 사각형 내각합.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-79-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  const angle=(o,p)=>Math.atan2(p[1]-o[1],p[0]-o[0]);
  const point=(o,a,r)=>[o[0]+r*Math.cos(a),o[1]+r*Math.sin(a)];
  const intersect=(a,da,b,db)=>{
    const u=[Math.cos(da),Math.sin(da)],v=[Math.cos(db),Math.sin(db)],cross=(p,q)=>p[0]*q[1]-p[1]*q[0],d=[b[0]-a[0],b[1]-a[1]],t=cross(d,v)/cross(u,v);
    return [a[0]+t*u[0],a[1]+t*u[1]];
  };
  const mark=(o,a,b,r,label,labelR=r+13)=>{
    let sweep=(b-a+Math.PI*2)%(Math.PI*2);
    if(sweep>Math.PI){[a,b]=[b,a];sweep=Math.PI*2-sweep;}
    const mid=(a+b)/2,sx=o[0]+r*Math.cos(a),sy=o[1]+r*Math.sin(a),ex=o[0]+r*Math.cos(b),ey=o[1]+r*Math.sin(b),tx=o[0]+labelR*Math.cos(mid),ty=o[1]+labelR*Math.sin(mid);
    return `<path d="M${sx} ${sy}A${r} ${r} 0 0 1 ${ex} ${ey}" fill="none" stroke="#222" stroke-width="1.2"/><text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="central" font-size="12" fill="#222">${label}</text>`;
  };
  const make=({top,left,right,bottom})=>{
    // 교차점 X를 기준으로 주어진 각을 만족하는 흑백 도식을 계산해 그린다.
    const P=[45,38],Q=[45,164];
    const X=intersect(P,(90-top)*Math.PI/180,Q,(-90+left)*Math.PI/180);
    const rayPX=angle(P,X),rayQX=angle(Q,X),D=point(X,rayPX,105),A=point(X,rayQX,105);
    const rayDC=angle(D,X)+Math.PI+bottom*Math.PI/180;
    const rayCA=rayDC+Math.PI+right*Math.PI/180;
    const C=intersect(A,rayCA+Math.PI,D,rayDC);
    const segments=`<path d="M${P} L${X} L${D} M${Q} L${X} L${A} M${A} L${C} L${D} M${P} L${Q}" fill="none" stroke="#222" stroke-width="1.7" stroke-linejoin="round"/>`;
    const marks=mark(P,angle(P,Q),angle(P,X),13,`${top}°`,27)+mark(Q,angle(Q,P),angle(Q,X),13,`${left}°`,27)+mark(A,angle(A,X),angle(A,C),15,"㉠",29)+mark(C,angle(C,A),angle(C,D),13,`${right}°`,27)+mark(D,angle(D,C),angle(D,X),14,`${bottom}°`,27);
    const svg=`<svg viewBox="0 0 360 215" role="img" aria-label="두 직선이 교차하는 그림에서 왼쪽 삼각형의 각 ${top}도와 ${left}도, 오른쪽 사각형의 각 ${right}도와 ${bottom}도 및 ㉠을 표시한 흑백 도형" style="display:block;width:min(100%,340px);height:auto;margin:8px auto">${segments}${marks}</svg>`;
    const vertical=180-top-left;
    const answer=180+top+left-right-bottom;
    return {prompt:`다음 그림에서 각 ㉠의 크기를 구하여라. 그림의 모양은 각도의 크기를 나타내지 않는다.<br>${svg}`,answer:`${answer}°`,solution:`왼쪽 삼각형의 교차점 각은 180°−${top}°−${left}°=${vertical}°입니다. 이 각과 오른쪽 사각형의 교차점 각은 맞꼭지각이므로 ${vertical}°입니다. 사각형의 내각의 합은 360°이므로 ㉠=360°−${vertical}°−${right}°−${bottom}°=${answer}°입니다.`};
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
