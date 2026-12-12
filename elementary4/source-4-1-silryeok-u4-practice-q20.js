// 4-1 실력 2단원 확인학습 20번: 본책 89쪽 원문(직선 8개). 답지의 20번은 「문제 교체」된 다른 문제.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-20-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림의 직선 8개(스캔 기울기만 바로잡은 좌표). 세 직선이 한 점에서 만나는 곳 2곳, 직각 표시 2곳 */
  const figure=()=>{
    const K=window.HSE_FIGURE_KIT,sc=p=>[(p[0]-100)*.27+3,(p[1]-45)*.27+3];
    const f=K.fmt,seg=(a,b)=>`<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="#222" stroke-width="1.3" stroke-linecap="round"/>`;
    const lines=[[[115,139.8],[1150,139.8]],[[119,606.8],[1152,606.8]],[[521.2,58],[521.2,764]],[[174.6,56.2],[322.8,762.2]],
      [[749.6,60.1],[855,757.8]],[[1022.6,59],[778.7,760.3]],[[119.4,97.9],[1147.4,690.8]],[[111.5,518.8],[1133.1,286.7]]];
    return `<svg viewBox="0 0 292 200" role="img" aria-label="직선 8개를 그린 그림. 가로 직선 2개와 세로 직선이 만나는 두 곳에 직각 표시가 있다" style="display:block;width:min(100%,292px);height:auto;margin:8px auto">`
      +lines.map(([a,b])=>seg(sc(a),sc(b))).join("")
      +K.rightMark({v:sc([521.2,139.8]),a:180,b:270,size:10.5})
      +K.rightMark({v:sc([521.2,606.8]),a:90,b:180,size:10.5})
      +`</svg>`;
  };

  const result={prompt:`직선 8개를 그린 다음 그림에서 찾을 수 있는 예각과 둔각은 각각 몇 개씩인가? 단, 표시된 각 외에는 어떤 각도 직각이 아니다.<br>${figure()}`,answer:"예각 36개, 둔각 36개",solution:"두 직선만 만나는 점은 14곳이고, 세 직선이 한 점에서 만나는 곳은 2곳입니다. 14곳 중 직각 표시가 있는 2곳에는 예각과 둔각이 없습니다. 남은 14−2=12곳에는 예각이 2개, 둔각이 2개씩 생기므로 12×2=24개씩입니다. 세 직선이 만나는 곳은 두 직선씩 3쌍이 만나는 것과 같아서 예각 3×2=6개, 둔각 6개가 생깁니다. 2곳이므로 6×2=12개씩입니다. 따라서 예각은 24+12=36개, 둔각도 36개입니다."};
  const type={
    id,number:20,typeNumber:20,book:"silryeok",sourceTier:"silryeok",
    name:"직선 8개에서 예각과 둔각 세기",label:"직선 8개에서 예각과 둔각 세기",
    sourceItemId:id,sourceItemLabel:"확인학습 20번",sourceSection:"practice",
    sourcePdfPage:89,sourcePrintedPage:89,sourceVerified:true,publisherKeyVerified:false,
    sourceMeta:{answerPdfPage:22,questionNumber:20,matchBasis:"본책 89쪽 원문 대조(답지 PDF 22쪽은 「문제 교체」된 다른 문제라 답 대조 불가)"},
    generatorKey:"silryeok41U2Practice20",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"본책 89쪽의 20번은 직선 8개 문제입니다. 답지 PDF 22쪽의 20번은 직선 2개와 반직선 5개의 다른 문제(4개)라 적용하지 않았습니다. 본책 기준으로 교차점을 전수 확인해 예각·둔각 36개씩으로 연결하고 출판사 답 확인은 false로 남깁니다.",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  /* 번호 순서 자리에 끼워 넣는다 */
  const after=group.types.findIndex(x=>Number(x.number)>20);
  group.types.splice(after<0?group.types.length:after,0,type);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:false,officialAnswerVerified:false,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();
