// 4-1 실력 4단원 확인학습 80번: 오각형과 삼각형의 표시각 합.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-80-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  const angle=(o,p)=>Math.atan2(p[1]-o[1],p[0]-o[0]);
  const marked=(points,index,label,segments)=>{
    const p=points[index],before=points[(index+points.length-1)%points.length],after=points[(index+1)%points.length];
    const a=angle(p,before),b=angle(p,after),clockwise=(b-a+Math.PI*2)%(Math.PI*2);
    const center=points.reduce((sum,q)=>[sum[0]+q[0]/points.length,sum[1]+q[1]/points.length],[0,0]);
    const midClockwise=a+clockwise/2,midCounterclockwise=a-(Math.PI*2-clockwise)/2;
    const score=mid=>Math.cos(mid)*(center[0]-p[0])+Math.sin(mid)*(center[1]-p[1]);
    const useClockwise=score(midClockwise)>=score(midCounterclockwise),startAngle=useClockwise?a:b,endAngle=useClockwise?b:a,mid=useClockwise?midClockwise:midCounterclockwise;
    const r=13,start=[p[0]+r*Math.cos(startAngle),p[1]+r*Math.sin(startAngle)],end=[p[0]+r*Math.cos(endAngle),p[1]+r*Math.sin(endAngle)];
    const gap=(x,y,s)=>{const [ax,ay]=s[0],[bx,by]=s[1],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));return Math.hypot(x-ax-t*dx,y-ay-t*dy);};
    let dist=36;
    for(let d=28;d<=60;d+=2){const x=p[0]+d*Math.cos(mid),y=p[1]+d*Math.sin(mid);if(segments.every(s=>gap(x,y,s)>=13)){dist=d;break;}}
    const lx=p[0]+dist*Math.cos(mid),ly=p[1]+dist*Math.sin(mid);
    return `<path d="M${start[0]} ${start[1]} A${r} ${r} 0 0 1 ${end[0]} ${end[1]}" fill="none" stroke="#222" stroke-width="1.4"/><circle cx="${lx}" cy="${ly}" r="10" fill="#fff" stroke="#222" stroke-width="1"/><text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="central" font-size="10" fill="#222">${label}</text>`;
  };
  const pentagon=[[80,46],[195,28],[270,105],[226,218],[92,190]];
  const triangle=[[105,258],[175,78],[356,188]];
  const path=points=>`M${points.map(p=>p.join(" ")).join(" L")} Z`;
  const segmentsOf=points=>points.map((p,i)=>[p,points[(i+1)%points.length]]);
  const segments=[...segmentsOf(pentagon),...segmentsOf(triangle)];
  const marks=[...pentagon.map((_,i)=>marked(pentagon,i,["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ"][i],segments)),...triangle.map((_,i)=>marked(triangle,i,["ㅂ","ㅅ","ㅇ"][i],segments))].join("");
  const svg=`<svg viewBox="0 0 420 300" role="img" aria-label="오각형의 다섯 내각과 삼각형의 세 내각, 모두 여덟 각을 표시한 흑백 도형" style="display:block;width:min(100%,380px);height:auto;margin:8px auto"><rect x="0" y="0" width="420" height="300" fill="#fff"/><path d="${path(pentagon)}" fill="none" stroke="#222" stroke-width="1.8" stroke-linejoin="round"/><path d="${path(triangle)}" fill="none" stroke="#222" stroke-width="1.8" stroke-linejoin="round"/>${marks}</svg>`;
  const result={prompt:`다음 그림과 같은 도형에서 각 ㄱ, 각 ㄴ, 각 ㄷ, 각 ㄹ, 각 ㅁ, 각 ㅂ, 각 ㅅ, 각 ㅇ의 크기의 합은 몇 도인가?<br>${svg}`,answer:"720°",solution:"표시된 각 가운데 다섯 각은 오각형의 내각이므로 그 합은 (5−2)×180°=540°입니다. 나머지 세 각은 삼각형의 내각이므로 그 합은 180°입니다. 따라서 여덟 각의 합은 540°+180°=720°입니다."};
  const type={
    id,number:80,typeNumber:80,book:"silryeok",sourceTier:"silryeok",
    name:"오각형과 삼각형의 표시각 합",label:"오각형과 삼각형의 표시각 합",
    sourceItemId:id,sourceItemLabel:"확인학습 80번",sourceSection:"practice",
    sourcePdfPage:96,sourcePrintedPage:96,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:31,questionNumber:80,matchBasis:"실력 본책 PDF p.96의 문제 교체 후 도형·여덟 표시각 및 답지 PDF p.31의 720° 직접 대조"},
    generatorKey:"silryeok41U4Practice80",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"표시된 여덟 각을 오각형의 다섯 내각과 삼각형의 세 내각으로 나누면 (5−2)×180°+180°=720°입니다.",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  group.types.push(type);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:true,officialAnswerVerified:true,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();
