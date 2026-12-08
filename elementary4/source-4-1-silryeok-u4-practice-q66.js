// 4-1 실력 4단원 확인학습 66번: 두 삼각형의 각 추적을 원문·답지와 대조.
(() => {
  "use strict";
  const semester = window.HSE_CURRICULUM?.semesters.find(x => x.id === "4-1");
  const engine = window.HSE_GENERATORS;
  const unit = semester?.units.find(x => x.book === "silryeok" && x.number === 2);
  const group = unit?.subunits.find(x => x.name === "확인학습");
  const id = "4-1s-u2-practice-66-original";
  if (!group || !engine || group.types.some(x => x.id === id)) return;

  const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
  const meet = (a, angleA, c, angleC) => {
    const u = [Math.cos(angleA), Math.sin(angleA)], v = [Math.cos(angleC), Math.sin(angleC)];
    const delta = [c[0] - a[0], c[1] - a[1]], t = cross(delta, v) / cross(u, v);
    return [a[0] + t * u[0], a[1] + t * u[1]];
  };
  const point = (origin, angle, radius) => [origin[0] + radius * Math.cos(angle), origin[1] + radius * Math.sin(angle)];
  const arc = (origin, from, to, radius, label, labelRadius = radius + 13) => {
    let sweep = (to - from + Math.PI * 2) % (Math.PI * 2);
    if (sweep > Math.PI) { [from, to] = [to, from]; sweep = Math.PI * 2 - sweep; }
    const mid = from + sweep / 2, tw = [...String(label)].reduce((n, ch) => n + (/[0-9]/.test(ch) ? 0.56 : ch === "°" ? 0.42 : 1), 0) * 12, th = 10.3;
    const fit = label ? Math.max(...[from, to].map(t => tw / 2 * Math.abs(Math.sin(t)) + th / 2 * Math.abs(Math.cos(t)) + 2)) / Math.sin(sweep / 2) : 0;
    const ext = tw / 2 * Math.abs(Math.cos(mid)) + th / 2 * Math.abs(Math.sin(mid));
    const dist = Math.max(labelRadius, fit), rr = Math.max(radius, dist - ext - 2.5);
    const [sx, sy] = point(origin, from, rr), [ex, ey] = point(origin, to, rr);
    const [lx, ly] = point(origin, mid, dist);
    return `<path d="M${sx} ${sy}A${rr} ${rr} 0 0 1 ${ex} ${ey}" fill="none" stroke="#222" stroke-width="1.1"/><text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="central" font-size="12" fill="#222">${label}</text>`;
  };
  const make = ({ aAngle, bAngle, cExterior, dAngle }) => {
    const A = [35, 190], C = [150, 190];
    const cTriangle = 180 - aAngle - bAngle;
    const aSmall = cExterior - dAngle;
    const B = meet(A, -aAngle * Math.PI / 180, C, (180 + cTriangle) * Math.PI / 180);
    const D = meet(A, -aSmall * Math.PI / 180, C, -cExterior * Math.PI / 180);
    const X = meet(A, Math.atan2(D[1] - A[1], D[0] - A[0]), B, Math.atan2(C[1] - B[1], C[0] - B[0]));
    const angle = (o, p) => Math.atan2(p[1] - o[1], p[0] - o[0]);
    const a = angle(A, B), b1 = angle(B, A), b2 = angle(B, C), c = angle(C, B), d1 = angle(D, A), d2 = angle(D, C);
    const xa = angle(X, A), xc = angle(X, C);
    const answer = aAngle + bAngle - cExterior + dAngle;
    const points = [A, B, X, C, D].map(p => p.map(n => n.toFixed(1)).join(",")).join(" ");
    const p = (o, r, t) => point(o, t, r).map(n => n.toFixed(1)).join(",");
    const [boxX, boxY] = [X[0] - 20, X[1] - 74];
    const svg = `<svg viewBox="0 0 300 250" role="img" aria-label="삼각형 두 개가 겹친 그림. 80도, 55도, 40도, 20도가 표시되고 교점의 각을 구한다." style="display:block;width:min(100%,320px);height:auto;margin:8px auto"><polygon points="${A.join(",")} ${B.join(",")} ${C.join(",")}" fill="#f2f2f2" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/><polygon points="${A.join(",")} ${C.join(",")} ${D.join(",")}" fill="#f2f2f2" fill-opacity=".45" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/><line x1="${C[0]}" y1="${C[1]}" x2="286" y2="${C[1]}" stroke="#222" stroke-width="1.2"/><path d="M${p(A,22,a)}A22 22 0 0 1 ${p(A,22,0)}" fill="none" stroke="#222" stroke-width="1.1"/><text x="57" y="164" font-size="12" fill="#222">${aAngle}°</text>${arc(B,b1,b2,17,`${bAngle}°`)}${arc(C,-cExterior*Math.PI/180,0,16,`${cExterior}°`)}${arc(D,d1,d2,16,`${dAngle}°`)}${arc(X,xa,xc,18,"",28)}<circle cx="${X[0]}" cy="${X[1]}" r="2" fill="#222"/><rect x="${boxX}" y="${boxY}" width="40" height="26" fill="white" stroke="#222" stroke-width="1"/><path d="M${X[0]} ${boxY+26}L${X[0]} ${X[1]-20}" fill="none" stroke="#222" stroke-width="1"/></svg>`;
    const solution = `큰 삼각형에서 ∠ACB=180°−${aAngle}°−${bAngle}°=${cTriangle}°입니다. 다른 삼각형에서 ∠CAD=${cExterior}°−${dAngle}°=${aSmall}°이므로 ∠BAX=${aAngle}°−${aSmall}°=${aAngle-aSmall}°입니다. 삼각형 ABX에서 ∠AXB=180°−${bAngle}°−${aAngle-aSmall}°=${180-bAngle-aAngle+aSmall}°입니다. X에서 이 각과 구하려는 각은 한 직선 위의 이웃한 각이므로 ${answer}°입니다.`;
    return { prompt: `다음 그림의 네모 안에 알맞은 각도를 써넣어라.<br>${svg}`, answer: `${answer}°`, solution };
  };
  const variants = [
    {aAngle:80,bAngle:55,cExterior:40,dAngle:20},
    {aAngle:75,bAngle:60,cExterior:45,dAngle:25},
    {aAngle:85,bAngle:50,cExterior:35,dAngle:20},
    {aAngle:70,bAngle:65,cExterior:50,dAngle:20}
  ];
  const pools = variants.map(make);
  const type = {
    id, number:66, typeNumber:66, book:"silryeok", sourceTier:"silryeok",
    name:"겹쳐 놓은 삼각형에서 교점의 각 구하기", label:"겹쳐 놓은 삼각형에서 교점의 각 구하기",
    sourceItemId:id, sourceItemLabel:"확인학습 66번", sourceSection:"practice",
    sourcePdfPage:95, sourcePrintedPage:95, sourceVerified:true, publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:30,questionNumber:66,matchBasis:"실력 본책 PDF p.95의 두 삼각형·네 각 표시와 답지 PDF p.30의 115° 직접 대조"},
    generatorKey:"silryeok41U4Practice66",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"두 삼각형에서 ∠CAD=40°−20°=20°, ∠BAX=80°−20°=60°, ∠AXB=65°를 구한 뒤 이웃한 각의 합이 180°임을 이용해 115°로 계산했습니다.",
    difficultyBand:0,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,
    sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:false,
    answerVisualStatus:"not-required",independentAnswerVerified:true
  };
  group.types.push(type);
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=candidate=>candidate?.id===id?type.generatorKey:oldKey(candidate);
  engine.generate=(candidate,...args)=>{
    if(candidate?.id!==id)return oldGenerate(candidate,...args);
    const index=((Number(args[3])||0)%pools.length+pools.length)%pools.length;
    return {...pools[index],typeId:id,sourceItemId:id,sourceExact:index===0,
      publisherAnswerVerified:index===0,officialAnswerVerified:index===0,
      independentAnswerVerified:true,generationMode:"fixed-verified-pool",
      verifiedPoolIndex:index,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length};
  };
})();
