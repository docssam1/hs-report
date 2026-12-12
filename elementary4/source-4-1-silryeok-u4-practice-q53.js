// 4-1 실력 2단원 확인학습 53번: 본책 93쪽 원문(두 각을 똑같이 나눈 선이 만나는 사각형).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-53-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림: 일품 27쪽 Mission 3과 같은 도형. 호는 각 ㄱ(118°)·ㅁ의 ㄱ쪽 각·각 ㄷ(66°) */
  const figure=()=>`<svg viewBox="0 0 313.1 219" role="img" aria-label="사각형 ㄱㄴㄷㄹ 안의 점 ㅁ. 각 ㄱ 118도, 각 ㄷ 66도" style="display:block;width:min(100%,300px);height:auto;margin:8px auto;font-family:inherit" fill="none" stroke="#222" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M45.8 74.8L23 204.1L290 204.1L208.9 21.8Z"/><path d="M23 204.1L190.2 63.8L208.9 21.8"/><path d="M43 90.5A16 16 0 0 0 61 69.8" fill="none" stroke="#222" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" data-angle='{"id":"45.8_74.8_260_18","vx":45.8,"vy":74.8,"from":260,"to":378}'/><text x="71.1" y="101.8" text-anchor="middle" font-size="14" font-weight="400" fill="#222" stroke="none" data-angle-label="45.8_74.8_260_18">118°</text><path d="M282.3 186.7A19 19 0 0 0 271 204.1" fill="none" stroke="#222" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" data-angle='{"id":"290_204.1_114_180","vx":290,"vy":204.1,"from":114,"to":180}'/><text x="261.7" y="190.7" text-anchor="middle" font-size="14" font-weight="400" fill="#222" stroke="none" data-angle-label="290_204.1_114_180">66°</text><path d="M195.9 51A14 14 0 0 0 179.5 72.8" fill="none" stroke="#222" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" data-angle='{"id":"190.2_63.8_66_220","vx":190.2,"vy":63.8,"from":66,"to":220}'/><text x="35.4" y="73.6" text-anchor="middle" font-size="13.5" font-weight="400" fill="#222" stroke="none">ㄱ</text><text x="11.7" y="213" text-anchor="middle" font-size="13.5" font-weight="400" fill="#222" stroke="none">ㄴ</text><text x="301.3" y="213" text-anchor="middle" font-size="13.5" font-weight="400" fill="#222" stroke="none">ㄷ</text><text x="208.9" y="15.7" text-anchor="middle" font-size="13.5" font-weight="400" fill="#222" stroke="none">ㄹ</text><text x="201.4" y="75.2" text-anchor="middle" font-size="13.5" font-weight="400" fill="#222" stroke="none">ㅁ</text></svg>`;

  const result={prompt:`다음 도형에서 각 ㄱㄴㅁ과 각 ㅁㄴㄷ의 크기가 같고, 각 ㄱㄹㅁ과 각 ㅁㄹㄷ의 크기가 같다. 각 ㄹㅁㄴ의 크기를 구하여라.<br>${figure()}`,answer:"154°",solution:"사각형 ㄱㄴㄷㄹ의 네 각의 합은 360°이므로 각 ㄴ과 각 ㄹ의 합은 360°−118°−66°=176°입니다. 각 ㄱㄴㅁ과 각 ㄱㄹㅁ의 합은 그 절반이므로 176°÷2=88°입니다. 따라서 사각형 ㄱㄴㅁㄹ에서 각 ㄹㅁㄴ은 360°−118°−88°=154°입니다."};
  const type={
    id,number:53,typeNumber:53,book:"silryeok",sourceTier:"silryeok",
    name:"두 각을 나눈 선이 만든 각",label:"두 각을 나눈 선이 만든 각",
    sourceItemId:id,sourceItemLabel:"확인학습 53번",sourceSection:"practice",
    sourcePdfPage:93,sourcePrintedPage:93,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:28,questionNumber:53,matchBasis:"실력 본책 PDF p.93과 답지 PDF p.28의 같은 문제·그림, 답 154° 직접 대조"},
    generatorKey:"silryeok41U2Practice53",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"176°의 절반 88°를 이용해 360°−118°−88°=154°로 독립 계산했습니다.",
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
