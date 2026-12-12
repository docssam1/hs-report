// 4-1 실력 2단원 확인학습 73번: 본책 96쪽 원문(직선 위의 두 점에서 그은 선분).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-73-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림: 일품 119쪽 108번과 같은 도형. 본책대로 125° 호를 바깥, 140° 호를 안에 그린다 */
  const figure=()=>`<svg viewBox="22 6.9 269.8 185.8" role="img" aria-label="직선 위의 두 점 ㄴ, ㄹ에서 그은 선분들이 교차하는 그림" style="display:block;width:min(100%,291px);height:auto;margin:8px auto;font-family:inherit" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M30 158.6L280 158.6"/><path d="M69.6 64.6L88.1 158.6"/><path d="M69.6 64.6L181.7 158.6"/><path d="M88.1 158.6L271.8 30"/><path d="M271.8 30L181.7 158.6"/><path d="M158.7 158.6A23 23 0 0 1 194.9 139.8" stroke-width="1.0"/><path d="M196.7 158.6A15 15 0 0 0 170.2 149" stroke-width="1.0"/><text x="141.7" y="153.9" text-anchor="middle" font-size="12" fill="#222" stroke="none">125°</text><text x="223.7" y="153.9" text-anchor="middle" font-size="12" fill="#222" stroke="none">140°</text><text x="66.6" y="57.3" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄱ</text><text x="88.1" y="180.3" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄴ</text><text x="181.7" y="180.3" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄹ</text><text x="279.8" y="28.7" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㅁ</text><text x="141.1" y="114.6" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄷ</text></svg>`;

  const result={prompt:`다음 그림에서 각 ㄱㄷㅁ이 직각보다 15° 큰 각일 때, 각 ㄷㅁㄹ의 크기를 구하여라.<br>${figure()}`,answer:"20°",solution:"각 ㄱㄷㅁ은 90°+15°=105°이므로 각 ㅁㄷㄹ은 180°−105°=75°입니다. 각 ㄱㄹㄴ은 180°−140°=40°이므로 각 ㄷㄹㅁ은 125°−40°=85°입니다. 따라서 삼각형 ㄷㄹㅁ에서 각 ㄷㅁㄹ은 180°−75°−85°=20°입니다."};
  const type={
    id,number:73,typeNumber:73,book:"silryeok",sourceTier:"silryeok",
    name:"직선 위의 각과 삼각형의 각",label:"직선 위의 각과 삼각형의 각",
    sourceItemId:id,sourceItemLabel:"확인학습 73번",sourceSection:"practice",
    sourcePdfPage:96,sourcePrintedPage:96,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:31,questionNumber:73,matchBasis:"실력 본책 PDF p.96과 답지 PDF p.31의 같은 문제·그림, 답 20° 직접 대조"},
    generatorKey:"silryeok41U2Practice73",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"75°, 40°, 85°를 차례로 구해 180°−160°=20°로 독립 계산했습니다.",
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
