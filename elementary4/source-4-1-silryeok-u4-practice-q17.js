// 4-1 실력 2단원 확인학습 17번: 본책 89쪽 원문(직선 위 반직선과 직각 표시).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-17-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림: 직선 위의 한 점에서 반직선 5개. 방향 30°·57°·90°·120°·150°, 직각 표시는 30°와 120° 사이 */
  const figure=()=>{
    const K=window.HSE_FIGURE_KIT,O=[168,172];
    const f=K.fmt,seg=(a,b)=>`<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="#222" stroke-width="1.3" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 336 188" role="img" aria-label="직선 위의 한 점에서 위쪽으로 반직선 5개를 그은 그림. 두 반직선 사이에 직각 표시가 하나 있다" style="display:block;width:min(100%,336px);height:auto;margin:8px auto">`
      +seg(K.point(O,146,180),K.point(O,150,0))+[30,57,90,120,150].map(d=>seg(O,K.point(O,147,d))).join("")
      +K.rightMark({v:O,a:30,b:120,size:14.5})
      +`</svg>`;
  };

  const result={prompt:`다음 그림에서 찾을 수 있는 예각의 개수가 최대일 때, 예각은 모두 몇 개인가?<br>${figure()}`,answer:"13개",solution:"각의 변이 될 수 있는 반직선에 오른쪽부터 ①~⑦ 번호를 붙입니다. 직각 표시는 ②와 ⑤ 사이에 있습니다. 반직선 2개를 고르는 방법은 6+5+4+3+2+1=21가지입니다. ①⑦은 직선(180°), ②⑤는 직각이고, ①⑤, ①⑥, ②⑥, ②⑦은 직각 ②⑤보다 더 벌어졌으므로 둔각입니다. 이 6가지는 예각이 아닙니다. ①③과 ③⑦은 합이 180°라서 둘 다 예각일 수는 없고, ①④와 ④⑦도 그렇습니다. 표시가 없는 각은 직각이 아니어도 되므로 나머지는 모두 예각이 될 수 있습니다. 따라서 예각은 가장 많을 때 21−6−2=13개입니다."};
  const type={
    id,number:17,typeNumber:17,book:"silryeok",sourceTier:"silryeok",
    name:"직각 표시를 보고 예각의 최대 개수 구하기",label:"직각 표시를 보고 예각의 최대 개수 구하기",
    sourceItemId:id,sourceItemLabel:"확인학습 17번",sourceSection:"practice",
    sourcePdfPage:89,sourcePrintedPage:89,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:22,questionNumber:17,matchBasis:"본책 89쪽과 정답지 PDF 22쪽 직접 대조(13개 일치)"},
    generatorKey:"silryeok41U2Practice17",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"본책 89쪽 원문. 표시된 직각만 고정하고 예각의 최대 개수를 독립 계산해 13개(답지 PDF 22쪽과 일치).",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  /* 번호 순서 자리에 끼워 넣는다 */
  const after=group.types.findIndex(x=>Number(x.number)>17);
  group.types.splice(after<0?group.types.length:after,0,type);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:true,officialAnswerVerified:true,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();
