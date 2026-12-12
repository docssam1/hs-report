// 4-1 실력 2단원 확인학습 30번: 본책 90쪽 원문(145°·35°와 ㉠·㉡).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-30-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림: 한 점에서 뻗은 반직선 3개(왼쪽 180°, 오른쪽 아래 325°·290°). ㉠은 위로 도는 큰 각, ㉡은 아래의 작은 호 */
  const figure=()=>{
    const K=window.HSE_FIGURE_KIT,O=[212,60],at=(x,y)=>[O[0]+x,O[1]+y];
    const f=K.fmt,seg=(a,b)=>`<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="#222" stroke-width="1.3" stroke-linecap="round"/>`;
    const tipArrow=(tip,from)=>{const way=Math.atan2(-(tip[1]-from[1]),tip[0]-from[0])*180/Math.PI,a=K.point(tip,5,way+156),b=K.point(tip,5,way+204);
      return `<path d="M${f(a[0])} ${f(a[1])}L${f(tip[0])} ${f(tip[1])}L${f(b[0])} ${f(b[1])}" fill="none" stroke="#222" stroke-width=".8"/>`;};
    const thin=d=>`<path d="${d}" fill="none" stroke="#222" stroke-width=".8" stroke-linecap="round"/>`;
    const mark=(from,to,label,r,x,y)=>K.angleMark({v:O,from,to,label,font:13,r,labelAt:at(x,y)});
    const tipN=K.point(O,20.5,208),tip35=K.point(O,49,307.5),bendN=at(-49,22),tail35=at(60,73);
    return `<svg viewBox="0 0 362 232" role="img" aria-label="한 점에서 왼쪽으로 한 변, 오른쪽 아래로 두 변을 그은 그림. 145°, 35°와 구하는 각 ㉠, ㉡을 호로 표시했다" style="display:block;width:min(100%,362px);height:auto;margin:8px auto">`
      +seg(O,K.point(O,200,180))+seg(O,K.point(O,164,325))+seg(O,K.point(O,164,290))
      +mark(325,180,"㉠",24,27,-40)+mark(180,290,"㉡",20.5,-54,-28)+mark(180,325,"145°",39,-38,61)+mark(290,325,"35°",49,70,87)
      +thin(`M${f(O[0]-54)} ${f(O[1]-19)}Q${f(bendN[0])} ${f(bendN[1])} ${f(tipN[0])} ${f(tipN[1])}`)+tipArrow(tipN,bendN)
      +thin(`M${f(tail35[0])} ${f(tail35[1])}L${f(tip35[0])} ${f(tip35[1])}`)+tipArrow(tip35,tail35)
      +`</svg>`;
  };

  const result={prompt:`다음 그림에서 ㉠과 ㉡의 크기의 차를 구하여라.<br>${figure()}`,answer:"105°",solution:"㉡은 145°에서 35°를 뺀 각이므로 ㉡=145°−35°=110°입니다. ㉠은 한 바퀴 360°에서 145°를 뺀 각이므로 ㉠=360°−145°=215°입니다. 따라서 차는 215°−110°=105°입니다."};
  const type={
    id,number:30,typeNumber:30,book:"silryeok",sourceTier:"silryeok",
    name:"한 바퀴를 이용해 두 각의 차 구하기",label:"한 바퀴를 이용해 두 각의 차 구하기",
    sourceItemId:id,sourceItemLabel:"확인학습 30번",sourceSection:"practice",
    sourcePdfPage:90,sourcePrintedPage:90,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:23,questionNumber:30,matchBasis:"본책 90쪽과 정답지 PDF 23쪽 직접 대조(105° 일치)"},
    generatorKey:"silryeok41U2Practice30",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"본책 90쪽 원문의 각호 범위를 확대해 읽고 ㉠=215°, ㉡=110°, 차 105°를 독립 계산(답지 PDF 23쪽과 일치).",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  /* 번호 순서 자리에 끼워 넣는다 */
  const after=group.types.findIndex(x=>Number(x.number)>30);
  group.types.splice(after<0?group.types.length:after,0,type);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:true,officialAnswerVerified:true,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();
