// 4-1 실력 4단원 확인학습 69번: 오목 사각형의 각 관계를 원문·답지와 대조.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-69-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;
  const points=[[50,50],[158.8,100.7],[209,71.7],[124.1,156.6]];
  const direction=(o,p)=>Math.atan2(p[1]-o[1],p[0]-o[0]);
  const polar=(o,r,a)=>[o[0]+r*Math.cos(a),o[1]+r*Math.sin(a)];
  const mark=(o,a,b,r,label,labelR=r+15)=>{
    let sweep=(b-a+Math.PI*2)%(Math.PI*2);
    if(sweep>Math.PI){[a,b]=[b,a];sweep=Math.PI*2-sweep;}
    const mid=a+sweep/2,tw=[...String(label)].reduce((n,ch)=>n+(/[0-9]/.test(ch)?0.56:ch==="°"?0.42:1),0)*12,th=10.3;
    const fit=label?Math.max(...[a,b].map(t=>tw/2*Math.abs(Math.sin(t))+th/2*Math.abs(Math.cos(t))+2))/Math.sin(sweep/2):0;
    const ext=tw/2*Math.abs(Math.cos(mid))+th/2*Math.abs(Math.sin(mid));
    const dist=Math.max(labelR,fit),rr=Math.max(r,dist-ext-2.5);
    const [sx,sy]=polar(o,rr,a),[ex,ey]=polar(o,rr,b),[tx,ty]=polar(o,dist,mid);
    return `<path d="M${sx} ${sy}A${rr} ${rr} 0 0 1 ${ex} ${ey}" fill="none" stroke="#222" stroke-width="1.1"/><text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="central" font-size="12" fill="#222">${label}</text>`;
  };
  const make=({left,right,bottom})=>{
    const answer=left+right+bottom;
    const [a,b,c,d]=points;
    const angleA=mark(a,direction(a,b),direction(a,d),12,`${left}°`,25);
    const angleB=mark(b,direction(b,a),direction(b,c),15,"㉠",35);
    const angleC=mark(c,direction(c,d),direction(c,b),12,"",25);
    const rightLabel=`<text x="249" y="74" text-anchor="middle" font-size="12" fill="#222">${right}°</text>`;
    const angleD=mark(d,direction(d,a),direction(d,c),14,`${bottom}°`,27);
    const svg=`<svg viewBox="0 0 300 220" role="img" aria-label="오목한 사각형에서 세 볼록각 ${left}도, ${right}도, ${bottom}도와 오목 꼭짓점의 바깥각을 표시한 흑백 그림" style="display:block;width:min(100%,300px);height:auto;margin:8px auto"><polygon points="${points.map(p=>p.join(",")).join(" ")}" fill="#d8d8d8" stroke="#222" stroke-width="1.7" stroke-linejoin="round"/>${angleA}${angleB}${angleC}${angleD}${rightLabel}</svg>`;
    const reflex=360-answer;
    return {prompt:`다음 도형에서 각 ㉠의 크기를 구하여라. 그림의 모양은 각도의 크기를 나타내지 않는다.<br>${svg}`,answer:`${answer}°`,solution:`오목한 사각형의 네 안쪽각의 합은 360°입니다. 오목한 꼭짓점의 큰 안쪽각은 360°−(${left}°+${right}°+${bottom}°)=${reflex}°입니다. ㉠과 이 큰 안쪽각의 합은 360°이므로 ㉠=360°−${reflex}°=${answer}°입니다.`};
  };
  const variants=[{left:30,right:15,bottom:80},{left:28,right:18,bottom:75},{left:32,right:14,bottom:78},{left:25,right:20,bottom:85}];
  const pools=variants.map(make);
  const type={
    id,number:69,typeNumber:69,book:"silryeok",sourceTier:"silryeok",
    name:"오목한 사각형의 바깥각 구하기",label:"오목한 사각형의 바깥각 구하기",
    sourceItemId:id,sourceItemLabel:"확인학습 69번",sourceSection:"practice",
    sourcePdfPage:95,sourcePrintedPage:95,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:30,questionNumber:69,matchBasis:"실력 본책 PDF p.95의 30°·15°·80° 오목 사각형 그림 및 답지 PDF p.30의 125° 직접 대조"},
    generatorKey:"silryeok41U4Practice69",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"오목한 사각형의 오목한 안쪽각은 360°에서 세 볼록각의 합을 뺀 값입니다. 표시된 작은 바깥각은 그 보각이므로 30°+15°+80°=125°입니다.",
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
