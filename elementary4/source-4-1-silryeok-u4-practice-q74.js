// 4-1 실력 2단원 확인학습 74번: 본책 96쪽 원문(삼각형 안의 선분과 다섯 각).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-74-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림: 일품 117쪽 95번과 같은 도형. 25°와 40°의 이음선은 본책처럼 굽은 화살표 */
  const figure=()=>`<svg viewBox="0 0 300 215" role="img" aria-label="삼각형 ㄱㄴㄷ 안에 선분 ㄴㄹ, ㄱㅂ, ㅂㄹ을 그어 각도 5개를 표시한 그림" style="display:block;width:min(100%,300px);height:auto;margin:8px auto;font-family:inherit" fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M93.8 12L20 193.8L276.2 193.8Z"/><path d="M20 193.8L186.8 106.2M93.8 12L152 193.8M152 193.8L186.8 106.2"/><path d="M101.7 36.8A26 26 0 0 0 112.2 30.4" stroke-width="1"/><text x="167" y="44.8" text-anchor="middle" font-size="12" fill="#222" stroke="none">25°</text><path d="M159 50.5Q138 62 108.5 37.5M109.9 43.1L108.5 37.5L114.1 38.8" stroke-width="0.9"/><path d="M39.5 183.6A22 22 0 0 0 28.3 173.4" stroke-width="1"/><text x="52.9" y="168.2" text-anchor="middle" font-size="12" fill="#222" stroke="none">40°</text><path d="M173.5 113.2A15 15 0 0 0 181.3 120.1" stroke-width="1"/><text x="141.2" y="104.8" text-anchor="middle" font-size="12" fill="#222" stroke="none">40°</text><path d="M137 109.5Q137 128 175 118M170.1 116.4L175 118L171.6 121.9" stroke-width="0.9"/><path d="M172 193.8A20 20 0 0 0 159.4 175.2" stroke-width="1"/><text x="188.6" y="176.2" text-anchor="middle" font-size="12" fill="#222" stroke="none">68°</text><path d="M260.6 178.3A22 22 0 0 0 254.2 193.8" stroke-width="1"/><text x="228.2" y="185.2" text-anchor="middle" font-size="12" fill="#222" stroke="none">45°</text><text x="93.8" y="10" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄱ</text><text x="10" y="204.8" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄴ</text><text x="287.2" y="204.8" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄷ</text><text x="152" y="213.8" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㅂ</text><text x="198.8" y="106.2" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㄹ</text><text x="120" y="136.5" text-anchor="middle" font-size="13" fill="#222" stroke="none">ㅁ</text></svg>`;

  const result={prompt:`다음 삼각형에서 각 ㄴㄱㅂ의 크기를 구하여라.<br>${figure()}`,answer:"42°",solution:"각 ㄹㅂㄴ은 180°−68°=112°이므로 삼각형 ㄹㄴㅂ에서 각 ㄹㄴㅂ은 180°−112°−40°=28°입니다. 따라서 각 ㄱㄴㄷ은 40°+28°=68°입니다. 삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄷ은 180°−68°−45°=67°입니다. 각 ㄴㄱㅂ은 67°−25°=42°입니다."};
  const type={
    id,number:74,typeNumber:74,book:"silryeok",sourceTier:"silryeok",
    name:"삼각형 안의 각을 차례로 구하기",label:"삼각형 안의 각을 차례로 구하기",
    sourceItemId:id,sourceItemLabel:"확인학습 74번",sourceSection:"practice",
    sourcePdfPage:96,sourcePrintedPage:96,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:31,questionNumber:74,matchBasis:"실력 본책 PDF p.96과 답지 PDF p.31의 같은 문제·그림, 답 42° 직접 대조"},
    generatorKey:"silryeok41U2Practice74",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"각의 합 관계로 28°, 68°, 67°를 차례로 구해 42°이며 답지와 같습니다. 다만 주어진 다섯 각을 모두 만족하는 도형은 정확히 작도되지는 않습니다(삼각법 확인에서 약 2.5° 어긋남). 원문 수치를 그대로 두었습니다.",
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
