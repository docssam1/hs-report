// 4-1 실력 4단원 확인학습 78번: 맞꼭지각이 만들어지는 두 삼각형의 각 구하기.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1");
  const engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  const group=unit?.subunits?.find(x=>x.name==="확인학습");
  const id="4-1s-u2-practice-78-original";
  if(!group||!engine||group.types.some(x=>x.id===id))return;

  const D2R=Math.PI/180;
  /* 계산은 수학 좌표(위쪽이 +), 그릴 때만 화면 좌표로 바꾼다 */
  const go=(p,deg,len)=>[p[0]+len*Math.cos(deg*D2R),p[1]+len*Math.sin(deg*D2R)];
  const meet=(p,a,q,b)=>{const u=[Math.cos(a*D2R),Math.sin(a*D2R)],v=[Math.cos(b*D2R),Math.sin(b*D2R)],t=((q[0]-p[0])*v[1]-(q[1]-p[1])*v[0])/(u[0]*v[1]-u[1]*v[0]);return [p[0]+t*u[0],p[1]+t*u[1]];};
  const frame=(named,width,pad)=>{const list=Object.values(named),xs=list.map(p=>p[0]),ys=list.map(p=>p[1]),[l,t,r,b]=pad,k=(width-l-r)/(Math.max(...xs)-Math.min(...xs)),out={};for(const [key,p] of Object.entries(named))out[key]=[Math.round((l+(p[0]-Math.min(...xs))*k)*10)/10,Math.round((t+(Math.max(...ys)-p[1])*k)*10)/10];out.height=Math.ceil(t+(Math.max(...ys)-Math.min(...ys))*k+b);return out;};
  const dirOf=(p,q)=>(Math.atan2(p[1]-q[1],q[0]-p[0])/D2R+360)%360;
  const ln=(...pts)=>`<path d="${pts.map((p,i)=>`${i?"L":"M"}${p[0]} ${p[1]}`).join("")}" fill="none" stroke="#222" stroke-width="1.3" stroke-linejoin="round"/>`;
  const mark=(v,from,to,label,o={})=>window.HSE_FIGURE_KIT.angleMark({v,from,to,label,font:13,...o});
  /* 원본의 화살표 이음선: 각 밖의 숫자에서 호까지 굽은 선을 긋고 끝에 화살촉을 단다 */
  const pointer=(from,bend,to)=>{
    const a=Math.atan2(to[1]-bend[1],to[0]-bend[0]),wing=d=>`${(to[0]-4.6*Math.cos(a+d)).toFixed(1)} ${(to[1]-4.6*Math.sin(a+d)).toFixed(1)}`;
    return `<path d="M${from[0].toFixed(1)} ${from[1].toFixed(1)}Q${bend[0].toFixed(1)} ${bend[1].toFixed(1)} ${to[0].toFixed(1)} ${to[1].toFixed(1)}M${wing(.45)}L${to[0].toFixed(1)} ${to[1].toFixed(1)}L${wing(-.45)}" fill="none" stroke="#222" stroke-width=".7" stroke-linecap="round"/>`;
  };
  const make=({topLeft,topRight,bottomLeft,bottomRight})=>{
    /* 원본 96쪽 78번: 위 직선 위의 점에서 두 선분이 내려가고, 46°·44°·13°·18°는 각 밖에 쓰고 화살표로 가리킨다. */
    const TL0=[0,0],M0=[227,0],TR0=[473,0];
    const BL0=meet(TR0,180+topRight,M0,180+topRight+bottomLeft),BR0=meet(TL0,-topLeft,M0,-(topLeft+bottomRight));
    const f=frame({a:TL0,m:M0,b:TR0,q:BL0,p:BR0,ta:[-14,-122],tb:[462,-138],tq:[BL0[0]+262,BL0[1]+112],tp:[BR0[0]-172,BR0[1]+62]},320,[22,28,16,12]);
    const {a,m,b,q,p,ta,tb,tq,tp}=f;
    const onArc=(v,deg,r)=>[v[0]+(r+1)*Math.cos(deg*D2R),v[1]-(r+1)*Math.sin(deg*D2R)];
    const lines=ln(a,b)+ln(a,p)+ln(b,q)+ln(m,q)+ln(m,p);
    const given=(v,from,to,r,label,at,start,bend)=>mark(v,from,to,label,{r,labelAt:at})+pointer(start,bend,onArc(v,(from+to)/2,r));
    const mid=(u,w,dx,dy)=>[(u[0]+w[0])/2+dx,(u[1]+w[1])/2+dy];
    const eTL=onArc(a,360-topLeft/2,31),eTR=onArc(b,180+topRight/2,31);
    const qMid=(dirOf(q,b)+dirOf(q,m))/2,pMid=(dirOf(p,m)+dirOf(p,a))/2,eBL=onArc(q,qMid,54),eBR=onArc(p,pMid,46);
    const sTA=[ta[0]+15,ta[1]-2],sTB=[tb[0]-13,tb[1]-3],sTQ=[tq[0]-15,tq[1]-2],sTP=[tp[0]-6,tp[1]-10];
    const marks=given(a,360-topLeft,360,31,`${topLeft}°`,ta,sTA,mid(sTA,eTL,8,6))
      +given(b,180,180+topRight,31,`${topRight}°`,tb,sTB,mid(sTB,eTR,-8,4))
      +given(q,dirOf(q,b),dirOf(q,m),54,`${bottomLeft}°`,tq,sTQ,mid(sTQ,eBL,0,-11))
      +given(p,dirOf(p,m),dirOf(p,a),46,`${bottomRight}°`,tp,sTP,mid(sTP,eBR,-4,-12))
      +mark(m,dirOf(m,q),dirOf(m,p),"㉮",{r:27});
    const svg=`<svg viewBox="0 0 320 ${f.height}" role="img" aria-label="위 직선 위의 점에서 내려간 두 선분과 양 끝에서 내려간 두 선분이 만든 도형. 왼쪽 위 ${topLeft}도, 오른쪽 위 ${topRight}도, 아래 왼쪽 ${bottomLeft}도, 아래 오른쪽 ${bottomRight}도와 위 가운데 각 ㉮를 표시했다." style="display:block;width:min(100%,320px);height:auto;margin:8px auto">${lines}${marks}</svg>`;
    const leftAtB=180-topLeft-bottomRight;
    const rightAtB=180-topRight-bottomLeft;
    const answer=leftAtB+rightAtB-180;
    return {prompt:`다음 도형에서 ㉮는 몇 도인지 구하여라.<br>${svg}`,answer:`${answer}°`,solution:`${topLeft}°와 ${bottomRight}°가 있는 삼각형의 위쪽 각은 180°−${topLeft}°−${bottomRight}°=${leftAtB}°입니다. ${topRight}°와 ${bottomLeft}°가 있는 삼각형의 위쪽 각은 180°−${topRight}°−${bottomLeft}°=${rightAtB}°입니다. 위의 선은 곧은 선이므로 두 위쪽 각을 더한 값에서 180°를 빼면 ㉮=${leftAtB}°+${rightAtB}°−180°=${answer}°입니다.`};
  };
  const variants=[
    {topLeft:46,topRight:44,bottomLeft:13,bottomRight:18},
    {topLeft:45,topRight:43,bottomLeft:14,bottomRight:17},
    {topLeft:47,topRight:45,bottomLeft:12,bottomRight:19},
    {topLeft:44,topRight:46,bottomLeft:15,bottomRight:16}
  ];
  const pools=variants.map(make);
  const type={
    id,number:78,typeNumber:78,book:"silryeok",sourceTier:"silryeok",
    name:"두 삼각형의 각으로 가운데 각 구하기",label:"두 삼각형의 각으로 가운데 각 구하기",
    sourceItemId:id,sourceItemLabel:"확인학습 78번",sourceSection:"practice",
    sourcePdfPage:96,sourcePrintedPage:96,sourceVerified:true,publisherKeyVerified:true,
    sourceMeta:{answerPdfPage:31,questionNumber:78,matchBasis:"실력 본책 PDF p.96의 46°·44°·13°·18° 두 삼각형 도형 및 답지 PDF p.31의 59° 직접 대조"},
    generatorKey:"silryeok41U4Practice78",generationMode:"fixed-verified-pool",
    implementationStatus:"fixed-verified-pool",reviewLocked:false,
    reviewReason:"왼쪽 삼각형의 위쪽 각은 180°−46°−18°=116°, 오른쪽 삼각형의 위쪽 각은 180°−44°−13°=123°입니다. 직선 위 두 각의 합 관계로 ㉮=116°+123°−180°=59°입니다.",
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
