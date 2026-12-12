// 4-1 실력 4단원 확인학습 69번: 오목 사각형의 각 관계를 원문·답지와 대조.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-69-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;
  /* 원본 95쪽 69번: 30°·15°는 도형 밖에 쓰고 짧은 선으로 각호에 잇는다. 좌표는 각의 크기대로 계산한다. */
  const D2R=Math.PI/180;
  const go=(p,deg,len)=>[p[0]+len*Math.cos(deg*D2R),p[1]+len*Math.sin(deg*D2R)];
  const meet=(p,a,q,b)=>{const u=[Math.cos(a*D2R),Math.sin(a*D2R)],v=[Math.cos(b*D2R),Math.sin(b*D2R)],t=((q[0]-p[0])*v[1]-(q[1]-p[1])*v[0])/(u[0]*v[1]-u[1]*v[0]);return [p[0]+t*u[0],p[1]+t*u[1]];};
  const make=({left,right,bottom})=>{
    const answer=left+right+bottom,K=window.HSE_FIGURE_KIT,toA=87.5+bottom/2,toC=87.5-bottom/2;
    const B0=[0,0],A0=go(B0,toA,517),C0=go(B0,toC,524),N0=meet(A0,toA+180+left,C0,toC+180-right);
    const list=[A0,B0,C0,N0],minX=Math.min(...list.map(p=>p[0])),maxX=Math.max(...list.map(p=>p[0])),minY=Math.min(...list.map(p=>p[1])),maxY=Math.max(...list.map(p=>p[1])),k=220/(maxX-minX),top=30;
    const screen=p=>[Math.round((24+(p[0]-minX)*k)*10)/10,Math.round((top+(maxY-p[1])*k)*10)/10];
    const [a,b,c,n]=list.map(screen),height=Math.ceil(top+(maxY-minY)*k+10);
    const dir=(p,q)=>(Math.atan2(p[1]-q[1],q[0]-p[0])/D2R+360)%360,at=(p,deg,len)=>K.point(p,len,deg).map(v=>Math.round(v*10)/10);
    const outside=(v,from,to,label,labelAt,pick,r)=>{const e=at(v,pick,r),dx=e[0]-labelAt[0],dy=e[1]-labelAt[1],len=Math.hypot(dx,dy),cut=Math.min(len*.6,10);return K.angleMark({v,from,to,label,font:13,r,labelAt})+`<path d="M${(labelAt[0]+dx/len*cut).toFixed(1)} ${(labelAt[1]+dy/len*cut).toFixed(1)}L${e[0]} ${e[1]}" fill="none" stroke="#222" stroke-width=".7"/>`;};
    const alongA=at(a,dir(a,n),46),alongC=at(c,dir(c,b),42);
    const marks=outside(a,dir(a,b),dir(a,n),`${left}°`,[alongA[0],alongA[1]-24],(dir(a,b)+dir(a,n))/2,34)
      +K.angleMark({v:b,from:dir(b,c),to:dir(b,a),label:`${bottom}°`,font:13,r:15})
      +outside(c,dir(c,n),dir(c,b),`${right}°`,[alongC[0]+24,alongC[1]+4],(dir(c,n)+dir(c,b))/2,36)
      +K.angleMark({v:n,from:dir(n,c),to:dir(n,a),label:"㉠",font:14,r:17});
    const svg=`<svg viewBox="0 0 280 ${height}" role="img" aria-label="오목한 사각형에서 세 각 ${left}도, ${bottom}도, ${right}도와 들어간 꼭짓점 바깥의 각 ㉠을 표시한 흑백 그림" style="display:block;width:min(100%,280px);height:auto;margin:8px auto"><polygon points="${[a,b,c,n].map(p=>p.join(",")).join(" ")}" fill="#d8d8d8" stroke="#222" stroke-width="1.3" stroke-linejoin="round"/>${marks}</svg>`;
    const reflex=360-answer;
    return {prompt:`다음 도형에서 각 ㉠의 크기를 구하여라.<br>${svg}`,answer:`${answer}°`,solution:`오목한 사각형의 네 안쪽각의 합은 360°입니다. 오목한 꼭짓점의 큰 안쪽각은 360°−(${left}°+${bottom}°+${right}°)=${reflex}°입니다. ㉠과 이 큰 안쪽각의 합은 360°이므로 ㉠=360°−${reflex}°=${answer}°입니다.`};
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
