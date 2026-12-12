// 4-1 실력 2단원 확인학습 64번: 본책 94쪽 원문(네 각 사이의 관계).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-64-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림: 일품 26쪽 예제 5-3과 같은 사각형. 네 각에 호와 ㉠~㉣ */
  const figure=()=>`<svg viewBox="0 0 228.3 190.2" role="img" aria-label="네 각이 ㉠, ㉡, ㉢, ㉣인 사각형" style="display:block;width:min(100%,228px);height:auto;margin:8px auto;font-family:inherit" fill="none" stroke="#222" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M23.9 5L5 185.2L168.2 185.2L223.3 106.6Z"/><path d="M22.2 21.9A17 17 0 0 0 39.1 12.7" fill="none" stroke="#222" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" data-angle='{"id":"23.9_5_264_333","vx":23.9,"vy":5,"from":264,"to":333}'/><text x="37.4" y="34.8" text-anchor="middle" font-size="14" font-weight="400" fill="#222" stroke="none" data-angle-label="23.9_5_264_333">㉠</text><path d="M22 185.2A17 17 0 0 0 6.8 168.3" fill="none" stroke="#222" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" data-angle='{"id":"5_185.2_0_84","vx":5,"vy":185.2,"from":0,"to":84}'/><text x="26.4" y="171" text-anchor="middle" font-size="14" font-weight="400" fill="#222" stroke="none" data-angle-label="5_185.2_0_84">㉡</text><path d="M176.8 172.9A15 15 0 0 0 153.2 185.2" fill="none" stroke="#222" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" data-angle='{"id":"168.2_185.2_55_180","vx":168.2,"vy":185.2,"from":55,"to":180}'/><text x="156.2" y="167.1" text-anchor="middle" font-size="14" font-weight="400" fill="#222" stroke="none" data-angle-label="168.2_185.2_55_180">㉢</text><path d="M208.1 98.8A17 17 0 0 0 213.5 120.5" fill="none" stroke="#222" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" data-angle='{"id":"223.3_106.6_153_235","vx":223.3,"vy":106.6,"from":153,"to":235}'/><text x="196.3" y="118.3" text-anchor="middle" font-size="14" font-weight="400" fill="#222" stroke="none" data-angle-label="223.3_106.6_153_235">㉣</text></svg>`;

  const result={prompt:`다음 사각형에서 ㉠은 ㉡보다 15° 더 작고, ㉡은 ㉢보다 41° 더 작다. ㉢은 ㉣보다 43° 더 클 때, ㉢의 각도를 구하여라.<br>${figure()}`,answer:"125°",solution:"㉢과 비교하면 ㉡은 41° 작고, ㉠은 41°+15°=56° 작고, ㉣은 43° 작습니다. 네 각의 합 360°에 모자란 만큼을 더하면 ㉢ 네 개의 합이므로 360°+41°+56°+43°=500°입니다. 따라서 ㉢=500°÷4=125°입니다."};
  const type={
    id,number:64,typeNumber:64,book:"silryeok",sourceTier:"silryeok",
    name:"각 사이의 관계가 주어진 사각형",label:"각 사이의 관계가 주어진 사각형",
    sourceItemId:id,sourceItemLabel:"확인학습 64번",sourceSection:"practice",
    sourcePdfPage:94,sourcePrintedPage:94,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:29,questionNumber:64,matchBasis:"실력 본책 PDF p.94와 답지 PDF p.29(「문제 교체」 표시가 있으나 지문·그림이 본책과 같음), 답 125° 직접 대조"},
    generatorKey:"silryeok41U2Practice64",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"㉠=69°, ㉡=84°, ㉢=125°, ㉣=82°이고 합이 360°임을 확인했습니다.",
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
