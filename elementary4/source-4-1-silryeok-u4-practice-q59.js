// 4-1 실력 2단원 확인학습 59번: 본책 94쪽 원문(크기가 같은 네 각이 있는 사각형).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-59-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림: 일품 120쪽 119번과 같은 회색 사각형. 호는 84°·68°·각 ㄴㅁㄹ */
  const figure=()=>`<svg viewBox="6 0.9 299.1 251.6" role="img" aria-label="사각형 안에 꺾인 선이 있는 그림과 각 ㄴㅁㄹ" style="display:block;width:min(100%,322px);height:auto;margin:8px auto;font-family:inherit" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M30 56.6L73.7 221.4L280 218.3L200.6 30Z" fill="#e6e6e6"/><path d="M73.7 221.4L150.2 120.5"/><path d="M150.2 120.5L200.6 30"/><path d="M34.6 74A18 18 0 0 0 47.8 53.8" stroke-width="1.0"/><text x="67.5" y="82.8" text-anchor="middle" font-size="12" fill="#222" stroke="none">84°</text><path d="M262 218.6A18 18 0 0 1 273 201.7" stroke-width="1.0"/><text x="240.8" y="199.7" text-anchor="middle" font-size="12" fill="#222" stroke="none">68°</text><path d="M143.5 129.3A11 11 0 0 1 155.5 110.9" stroke-width="1.0"/><text x="18" y="52.3" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄱ</text><text x="70.7" y="240.1" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄴ</text><text x="293" y="229" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄷ</text><text x="200.6" y="22.7" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄹ</text><text x="164.2" y="130.2" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㅁ</text></svg>`;

  const result={prompt:`그림에서 각 ㄱㄹㅁ, 각 ㄱㄴㅁ, 각 ㄷㄹㅁ, 각 ㄷㄴㅁ의 크기가 모두 같을 때 각 ㄴㅁㄹ의 크기를 구하여라.<br>${figure()}`,answer:"172°",solution:"사각형 ㄱㄴㄷㄹ에서 각 ㄴ과 각 ㄹ의 합은 360°−84°−68°=208°입니다. 크기가 같은 네 각의 합이 208°이므로 한 각은 208°÷4=52°입니다. 따라서 사각형 ㄱㄴㅁㄹ에서 각 ㄴㅁㄹ은 360°−84°−52°−52°=172°입니다."};
  const type={
    id,number:59,typeNumber:59,book:"silryeok",sourceTier:"silryeok",
    name:"크기가 같은 네 각과 각 ㄴㅁㄹ",label:"크기가 같은 네 각과 각 ㄴㅁㄹ",
    sourceItemId:id,sourceItemLabel:"확인학습 59번",sourceSection:"practice",
    sourcePdfPage:94,sourcePrintedPage:94,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:29,questionNumber:59,matchBasis:"실력 본책 PDF p.94와 답지 PDF p.29의 같은 문제·그림, 답 172° 직접 대조"},
    generatorKey:"silryeok41U2Practice59",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"한 각 52°, 360°−84°−104°=172°로 독립 계산했습니다.",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  group.types.push(type);
  group.types.sort((a,b)=>a.number-b.number);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:true,officialAnswerVerified:true,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();
