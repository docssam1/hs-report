// 4-1 실력 2단원 확인학습 24번: 본책 89쪽 원문(두 직선과 반직선).
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-24-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  /* 본책 그림: 두 직선 ㄱㄷ·ㄴㄹ과 반직선 ㅁ. 각 ㄷ-ㄹ 55°, ㅁ에서 ㄴ까지 140°, ㉠은 ㄱ-ㅁ, ㉡은 ㄴ-ㄷ */
  const figure=()=>{
    const K=window.HSE_FIGURE_KIT,O=[150,142],R=135,[ga,na,da,ra,ma]=[147.75,202.75,327.75,22.75,62.75];
    const f=K.fmt,seg=(a,b)=>`<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="#222" stroke-width="1.3" stroke-linecap="round"/>`;
    const name=(d,label)=>K.pointLabel(K.point(O,R,d),d,label,{off:13,font:13});
    const mark=(from,to,label,r,x,y)=>K.angleMark({v:O,from,to,label,font:13,r,labelAt:[O[0]+x,O[1]+y]});
    return `<svg viewBox="0 0 306 236" role="img" aria-label="한 점에서 만나는 두 직선과 위쪽 반직선. 각의 크기 140°, 55°와 구하는 각 ㉠, ㉡을 호로 표시했다" style="display:block;width:min(100%,306px);height:auto;margin:8px auto">`
      +[[ga,da],[na,ra]].map(([a,b])=>seg(K.point(O,R,a),K.point(O,R,b))).join("")+seg(O,K.point(O,R,ma))
      +mark(ma,ga,"㉠",26,-11,-41)+mark(ma,na,"140°",19.5,-45,1)+mark(na,da,"㉡",16,-3,31)+mark(da,ra+360,"55°",30,51,5)
      +name(ga,"ㄱ")+name(na,"ㄴ")+name(da,"ㄷ")+name(ra,"ㄹ")+name(ma,"ㅁ")
      +`</svg>`;
  };

  const result={prompt:`다음 그림에서 ㉠과 ㉡의 각도의 차를 구하여라.<br>${figure()}`,answer:"40°",solution:"두 직선이 만날 때 마주 보는 각은 크기가 같으므로 ㄱ 쪽과 ㄴ 쪽 사이의 각은 55°입니다. 140°는 ㅁ 쪽에서 ㄴ 쪽까지의 각이므로 ㉠=140°−55°=85°입니다. 직선 ㄴㄹ에서 ㉡=180°−55°=125°입니다. 따라서 차는 125°−85°=40°입니다."};
  const type={
    id,number:24,typeNumber:24,book:"silryeok",sourceTier:"silryeok",
    name:"교차하는 직선에서 두 각의 차 구하기",label:"교차하는 직선에서 두 각의 차 구하기",
    sourceItemId:id,sourceItemLabel:"확인학습 24번",sourceSection:"practice",
    sourcePdfPage:89,sourcePrintedPage:89,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:22,questionNumber:24,matchBasis:"본책 89쪽과 정답지 PDF 22쪽 직접 대조(40° 일치)"},
    generatorKey:"silryeok41U2Practice24",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"본책 89쪽 원문의 각호 범위를 확대해 읽고 ㉠=85°, ㉡=125°, 차 40°를 독립 계산(답지 PDF 22쪽과 일치).",
    difficultyBand:0,verifiedVariantCount:1,verifiedVariantTarget:1,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  /* 번호 순서 자리에 끼워 넣는다 */
  const after=group.types.findIndex(x=>Number(x.number)>24);
  group.types.splice(after<0?group.types.length:after,0,type);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>candidate?.id===id?{...result,typeId:id,sourceItemId:id,sourceExact:true,
    publisherAnswerVerified:true,officialAnswerVerified:true,independentAnswerVerified:true,
    generationMode:"fixed-verified-pool",verifiedPoolIndex:0,verifiedVariantCount:1,verifiedVariantTarget:1}:oldGenerate(candidate,...args);
})();
