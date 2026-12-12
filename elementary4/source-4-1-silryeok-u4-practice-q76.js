// 4-1 실력 2단원 확인학습 76번: 본책 96쪽 원문(삼각형과 비스듬한 선분의 각 ㉮·㉯·㉰).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-76-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림: 일품 119쪽 109번과 같은 도형 */
  const figure=()=>`<svg viewBox="22 22 266 169" role="img" aria-label="삼각형 안에 두 선분을 그은 그림과 각 ㉮, ㉯, ㉰" style="display:block;width:min(100%,287px);height:auto;margin:8px auto;font-family:inherit" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M101.4 30L30 183"/><path d="M101.4 30L142.4 183"/><path d="M30 183L280 183"/><path d="M74.7 87.3L280 183"/><path d="M94.6 44.5A16 16 0 0 0 105.5 45.5" stroke-width="1.0"/><path d="M36.3 169.4A15 15 0 0 1 45 183" stroke-width="1.0"/><path d="M128.4 183A14 14 0 0 1 138.7 169.5" stroke-width="1.0"/><path d="M111.8 104.6A12 12 0 0 0 125.8 121.3" stroke-width="1.0"/><path d="M69.2 99.1A13 13 0 0 0 86.4 92.8" stroke-width="1.0"/><path d="M260.1 173.7A22 22 0 0 0 258 183" stroke-width="1.0"/><text x="97.9" y="74.5" text-anchor="middle" font-size="13" fill="#222" stroke="none">㉮</text><text x="61.3" y="169.2" text-anchor="middle" font-size="12" fill="#222" stroke="none">65°</text><text x="116.1" y="170.3" text-anchor="middle" font-size="12" fill="#222" stroke="none">75°</text><text x="92.2" y="134.6" text-anchor="middle" font-size="12" fill="#222" stroke="none">130°</text><text x="83.5" y="116.4" text-anchor="middle" font-size="13" fill="#222" stroke="none">㉯</text><text x="237" y="178.2" text-anchor="middle" font-size="13" fill="#222" stroke="none">㉰</text></svg>`;

  const result={prompt:`다음 그림에서 각 ㉮, ㉯, ㉰의 크기의 합을 구하여라.<br>${figure()}`,answer:"155°",solution:"큰 각 ㉮가 있는 삼각형에서 ㉮=180°−65°−75°=40°입니다. 65°, 75°, 130°가 있는 사각형에서 ㉯=360°−65°−75°−130°=90°입니다. 65°와 ㉯가 있는 큰 삼각형에서 ㉰=180°−65°−90°=25°입니다. 따라서 ㉮+㉯+㉰=40°+90°+25°=155°입니다."};
  const type={
    id,number:76,typeNumber:76,book:"silryeok",sourceTier:"silryeok",
    name:"세 각 ㉮·㉯·㉰의 합",label:"세 각 ㉮·㉯·㉰의 합",
    sourceItemId:id,sourceItemLabel:"확인학습 76번",sourceSection:"practice",
    sourcePdfPage:96,sourcePrintedPage:96,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:31,questionNumber:76,matchBasis:"실력 본책 PDF p.96과 답지 PDF p.31의 같은 문제·그림, 답 155° 직접 대조"},
    generatorKey:"silryeok41U2Practice76",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"㉮=40°, ㉯=90°, ㉰=25°로 독립 계산했습니다.",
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
