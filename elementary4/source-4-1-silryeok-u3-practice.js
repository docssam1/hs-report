// 4-1 실력 3단원 확인학습: 원문·답지 대조와 독립 계산이 끝난 문항만 등록한다.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1"),engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  if(!unit||!engine)return;
  const data=[
    {n:41,name:"삼각형 안에서 표시된 세 각의 합",page:92,keyPage:27,variants:[{a:70,b:60},{a:68,b:55},{a:72,b:50},{a:65,b:65}],make:({a,b})=>{const A={x:40,y:210},F={x:180,y:210},d1={x:Math.cos(a*Math.PI/180),y:-Math.sin(a*Math.PI/180)},d2={x:Math.cos((180-b)*Math.PI/180),y:-Math.sin((180-b)*Math.PI/180)},cross=d1.x*d2.y-d1.y*d2.x,dx=F.x-A.x,dy=F.y-A.y,t=(dx*d2.y-dy*d2.x)/cross,B={x:A.x+t*d1.x,y:A.y+t*d1.y},P={x:A.x+(B.x-A.x)*.38,y:A.y+(B.y-A.y)*.38},C={x:310,y:210},sum=360-2*a-b,mark=(x,y,label)=>`<text x='${x}' y='${y}' font-size='12'>${label}</text>`;return {prompt:`㉠, ㉡, ㉢의 각도의 합을 구하여라.<br><svg viewBox='0 0 340 250' role='img' aria-label='큰 삼각형 안에 한 점에서 오른쪽 밑변 끝으로 선분이 그려져 있고 밑각 ${a}도와 ${b}도가 표시된 도형' style='display:block;width:min(100%,340px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.5'><line x1='20' y1='${A.y}' x2='325' y2='${A.y}'/><path d='M${A.x} ${A.y}L${B.x} ${B.y}L${F.x} ${F.y}'/><line x1='${P.x}' y1='${P.y}' x2='${C.x}' y2='${C.y}'/></g><circle cx='${A.x}' cy='${A.y}' r='2.5' fill='#222'/><text x='${A.x+12}' y='${A.y-8}' font-size='11'>${a}°</text><text x='${F.x-34}' y='${F.y-8}' font-size='11'>${b}°</text>${mark((B.x+A.x+F.x)/3,B.y+22,'㉠')}${mark(P.x+8,P.y+23,'㉡')}${mark(C.x-48,C.y-8,'㉢')}</svg>`,answer:`${sum}°`,solution:`큰 삼각형에서 꼭짓점 각은 180°−${a}°−${b}°=${180-a-b}°입니다. 삼각형 A–P–C에서 A의 각은 ${a}°이므로 ㉡+㉢=180°−${a}°=${180-a}°입니다. 따라서 세 각의 합은 ${180-a-b}°+${180-a}°=${sum}°입니다.`};}},
    {n:42,name:"직사각형의 평행한 변으로 각 구하기",page:92,keyPage:27,variants:[{atP:50,atCorner:35},{atP:55,atCorner:30},{atP:48,atCorner:33},{atP:60,atCorner:45}],make:({atP,atCorner})=>{const theta=atP-atCorner,w=200,top=18,py=top+w*Math.tan(theta*Math.PI/180),bottom=py+w*Math.tan(atCorner*Math.PI/180),height=Math.ceil(bottom+24),left=55,right=left+w;return {prompt:`다음 그림과 같이 직사각형 안에 삼각형을 그렸다. ㉠의 크기는 몇 도인가?<br><svg viewBox='0 0 320 ${height}' role='img' aria-label='직사각형 안에서 왼쪽 변의 한 점과 오른쪽 위·아래 꼭짓점을 이은 두 선분, ${atP}도와 ${atCorner}도가 표시된 그림' style='display:block;width:min(100%,320px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.5'><rect x='${left}' y='${top}' width='${w}' height='${bottom-top}'/><line x1='${left}' y1='${py}' x2='${right}' y2='${top}'/><line x1='${left}' y1='${py}' x2='${right}' y2='${bottom}'/></g><circle cx='${left}' cy='${py}' r='2.5' fill='#222'/><text x='${left+22}' y='${py-12}' font-size='12'>${atP}°</text><text x='${right-62}' y='${bottom-7}' font-size='12'>${atCorner}°</text><text x='${right-48}' y='${top+25}' font-size='12'>㉠</text></svg>`,answer:`${theta}°`,solution:`직사각형의 위·아래 변은 서로 평행합니다. 따라서 아래 변과 선분을 이루는 ${atCorner}°는 점 P를 지나는 수평선과 아래 선분이 이루는 각과 같습니다. 점 P의 두 선분 사이 각은 ${atP}°이므로 위 선분과 수평선 사이 각은 ${atP}°−${atCorner}°=${theta}°입니다. 위쪽 수평선과 평행한 직사각형 윗변을 이용하면 ㉠=${theta}°입니다.`};}},
    {n:43,name:"삼각형의 두 각의 합 구하기",page:92,keyPage:27,variants:[{left:53,right:38},{left:50,right:40},{left:52,right:33},{left:60,right:35}],make:({left,right})=>{const ox=150,oy=150,r=125,rad=d=>d*Math.PI/180,pt=d=>({x:ox+r*Math.cos(rad(d)),y:oy-r*Math.sin(rad(d))}),a=pt(180-left),b=pt(right);return {prompt:`다음 도형에서 ㉠과 ㉡의 합을 구하여라.<br><svg viewBox="0 0 320 220" role="img" aria-label="삼각형의 밑변을 연장하고 바깥각 ${left}도와 ${right}도가 표시된 그림" style="display:block;width:min(100%,320px);height:auto;margin:8px auto"><line x1="25" y1="${oy}" x2="295" y2="${oy}" stroke="#222"/><path d="M${a.x} ${a.y}L${ox} ${oy}L${b.x} ${b.y}L${a.x} ${a.y}" fill="none" stroke="#222"/><circle cx="${ox}" cy="${oy}" r="3" fill="#222"/><text x="${ox-68}" y="${oy-8}" font-size="12">${left}°</text><text x="${ox+45}" y="${oy-8}" font-size="12">${right}°</text><text x="${(a.x+ox)/2+8}" y="${(a.y+oy)/2+14}" font-size="12">㉠</text><text x="${(b.x+ox)/2-18}" y="${(b.y+oy)/2+14}" font-size="12">㉡</text></svg>`,answer:`${left+right}°`,solution:`삼각형의 아래 꼭짓점 안쪽 각은 한 직선의 각에서 바깥각 ${left}°와 ${right}°를 뺀 ${180-left-right}°입니다. 삼각형의 내각의 합은 180°이므로 ㉠+㉡=180°−(${180-left-right}°)=${left+right}°입니다.`};}},
    {n:44,name:"삼각형의 외각으로 꼭짓점 각 구하기",page:92,keyPage:27,variants:[{left:120,right:130},{left:110,right:130},{left:125,right:140},{left:135,right:145}],make:({left,right})=>{const A=180-left,B=180-right,C=left+right-180,rad=d=>d*Math.PI/180,base=210,a={x:45,y:176},b={x:a.x+base,y:a.y},side=base*Math.sin(B*Math.PI/180)/Math.sin(C*Math.PI/180),top={x:a.x+side*Math.cos(A*Math.PI/180),y:a.y-side*Math.sin(A*Math.PI/180)};return {prompt:`다음 삼각형에서 ㉠의 각도를 구하여라.<br><svg viewBox="0 0 300 230" role="img" aria-label="삼각형 밑변 양쪽에 ${left}도와 ${right}도의 바깥각이 표시된 그림" style="display:block;width:min(100%,300px);height:auto;margin:8px auto"><line x1="20" y1="${a.y}" x2="${a.x}" y2="${a.y}" stroke="#222"/><path d="M${a.x} ${a.y}L${top.x} ${top.y}L${b.x} ${b.y}L${a.x} ${a.y}" fill="none" stroke="#222"/><line x1="${b.x}" y1="${b.y}" x2="280" y2="${b.y}" stroke="#222"/><circle cx="${top.x}" cy="${top.y}" r="2.5" fill="#222"/><text x="${top.x-8}" y="${top.y+19}" font-size="12">㉠</text><text x="28" y="${a.y-9}" font-size="12">${left}°</text><text x="${b.x+16}" y="${b.y-9}" font-size="12">${right}°</text></svg>`,answer:`${C}°`,solution:`왼쪽 밑각은 바깥각 ${left}°와 한 직선에 있으므로 ${180-left}°입니다. 오른쪽 밑각은 ${180-right}°입니다. 삼각형의 내각의 합에서 두 밑각을 빼면 ㉠=180°−(${180-left}°+${180-right}°)=${C}°입니다.`};}}
  ];
  data.push({
    n:45,name:"각의 이등분선과 수선이 이루는 각",page:92,keyPage:27,
    variants:[{apex:89,left:48},{apex:90,left:48},{apex:88,left:50},{apex:92,left:50}],
    make:({apex,left})=>{
      const right=180-apex-left,half=left/2,angleTop=90-right,angleCross=90-half,answer=Math.abs(angleTop-angleCross),base=220;
      const A={x:42,y:190},D={x:A.x+base,y:A.y},side=base*Math.sin(right*Math.PI/180)/Math.sin(apex*Math.PI/180);
      const G={x:A.x+side*Math.cos(left*Math.PI/180),y:A.y-side*Math.sin(left*Math.PI/180)},lenAG=Math.hypot(G.x-A.x,G.y-A.y);
      const M={x:(lenAG*D.x+base*G.x)/(lenAG+base),y:(lenAG*D.y+base*G.y)/(lenAG+base)};
      const vx=G.x-A.x,vy=G.y-A.y,wx=M.x-A.x,wy=M.y-A.y,den=vx*wy-vy*wx,t=((A.x-G.x)*wy-(A.y-G.y)*wx)/den;
      const B={x:G.x+t*vx,y:G.y+t*vy},foot={x:G.x,y:A.y};
      return {
        prompt:`다음 그림에서 ∠ㄱㄴㅁ과 ∠ㅁㄴㄷ의 크기가 같습니다. ∠ㄹㄱㄷ과 ∠ㄴㅂㄹ의 크기의 차를 구하여라.<br><svg viewBox='0 0 330 235' role='img' aria-label='꼭짓각 ${apex}도, 왼쪽 밑각 ${left}도인 삼각형에 꼭짓점에서 밑변으로 내린 수선과 왼쪽 밑각의 이등분선이 그려진 그림' style='display:block;width:min(100%,330px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.5'><line x1='20' y1='${A.y}' x2='310' y2='${A.y}'/><path d='M${A.x} ${A.y}L${G.x} ${G.y}L${D.x} ${D.y}Z'/><line x1='${G.x}' y1='${G.y}' x2='${foot.x}' y2='${foot.y}'/><line x1='${A.x}' y1='${A.y}' x2='${M.x}' y2='${M.y}'/><path d='M${foot.x} ${foot.y-9}h9v9'/></g><circle cx='${B.x}' cy='${B.y}' r='2' fill='#222'/><text x='${G.x-4}' y='${G.y-8}' font-size='11'>ㄱ</text><text x='${A.x-12}' y='${A.y+17}' font-size='11'>ㄴ</text><text x='${D.x+3}' y='${D.y+17}' font-size='11'>ㄷ</text><text x='${foot.x-2}' y='${foot.y+17}' font-size='11'>ㄹ</text><text x='${M.x+5}' y='${M.y-2}' font-size='11'>ㅁ</text><text x='${B.x-13}' y='${B.y+10}' font-size='11'>ㅂ</text><text x='${G.x+12}' y='${G.y-13}' font-size='11'>${apex}°</text><text x='${A.x+39}' y='${A.y-5}' font-size='11'>${left}°</text></svg>`,
        answer:`${answer}°`,
        solution:`큰 삼각형에서 오른쪽 밑각은 180°−${apex}°−${left}°=${right}°입니다. ㄱ에서 밑변에 내린 수선은 밑변과 90°를 이루므로 ∠ㄹㄱㄷ=90°−${right}°=${angleTop}°입니다. 왼쪽 밑각 ${left}°는 두 각으로 같게 나뉘므로 각각 ${half}°입니다. 수선과 밑변이 수직이므로 ∠ㄴㅂㄹ=90°−${half}°=${angleCross}°입니다. 두 각의 차는 |${angleCross}°−${angleTop}°|=${answer}°입니다.`
      };
    }
  });
  data.push({
    n:46,name:"수직선과 수선으로 엇각·직각 구하기",page:92,keyPage:27,publisherKeyVerified:false,
    reviewReason:"답지 PDF p.27의 46번에는 ‘문제 교체’ 표시가 있고 그림이 본책 원문과 다릅니다. 원문 그림의 ㉠·㉡은 직각과 각의 관계로 독립 계산했으며 출판사 답지 확인은 false로 남깁니다.",
    variants:[{given:48,between:62},{given:47,between:62},{given:50,between:68},{given:55,between:70}],
    make:({given,between})=>{
      /* 원본 92쪽 46번: 왼쪽 세로 변, 밑변, 두 사선, 수직선, 내려가는 선. 각호·직각 표시는 원본 위치 그대로. */
      const K=window.HSE_FIGURE_KIT,first=90+between-given,second=180-between,rad=d=>d*Math.PI/180;
      const H=215,baseY=240,fall=90-between,P=[36,baseY],F=[P[0]+H/Math.tan(rad(given)),baseY],T=[F[0],baseY-H];
      const R=[F[0]+(F[0]-P[0])*0.5,baseY],Q=[P[0],baseY-(R[0]-P[0])*Math.tan(rad(fall))],M=[F[0]-H/Math.tan(rad(between)),baseY];
      const V=[F[0],baseY-(R[0]-F[0])*Math.tan(rad(fall))];
      const meet=slope=>{const s=Math.tan(rad(slope)),k=Math.tan(rad(fall)),from=slope===given?P:M,x=(s*from[0]+k*R[0])/(s+k);return [x,baseY-s*(x-from[0])];};
      const X=meet(given),N=meet(between),line=(a,b)=>`<line x1='${K.fmt(a[0])}' y1='${K.fmt(a[1])}' x2='${K.fmt(b[0])}' y2='${K.fmt(b[1])}'/>`;
      return {
        prompt:`다음 그림에서 각 ㉠과 각 ㉡의 크기를 각각 구하여라.<br><svg viewBox='0 0 ${Math.ceil(R[0]+20)} 255' role='img' aria-label='밑변 위에 왼쪽 세로 변과 수직선이 있고, 왼쪽 아래에서 ${given}도로 그은 선과 내려가는 선에 수직인 선이 수직선의 위 끝에서 만난다. 내려가는 선은 수직선과 ${between}도를 이룬다' style='display:block;width:min(100%,${Math.ceil(R[0]+20)}px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.3'>${line(P,R)}${line(P,Q)}${line(Q,R)}${line(P,T)}${line(M,T)}${line(F,T)}</g>${K.rightMark({v:P,a:0,b:90})}${K.rightMark({v:F,a:90,b:180})}${K.rightMark({v:N,a:between,b:between-90})}${K.angleMark({v:P,from:0,to:given,label:`${given}°`,font:12,r:18})}${K.angleMark({v:M,from:between,to:180,label:'㉡',font:12,r:14})}${K.angleMark({v:X,from:given,to:90+between,label:'㉠',font:12,r:13})}${K.angleMark({v:V,from:270,to:270+between,label:`${between}°`,font:12,r:15})}</svg>`,
        answer:`㉠ ${first}°, ㉡ ${second}°`,
        solution:`수직선과 밑변이 이루는 각은 90°이므로 내려가는 선과 밑변이 이루는 각은 180°−90°−${between}°=${fall}°입니다. ${given}°인 선, 밑변, 내려가는 선이 만든 삼각형의 남은 각은 180°−${given}°−${fall}°=${first}°이고, ㉠은 이 각의 맞꼭지각이므로 ㉠=${first}°입니다. ㉡이 있는 점에서 그은 선은 내려가는 선과 수직이므로, 두 선과 밑변이 만든 삼각형의 남은 각은 180°−90°−${fall}°=${between}°입니다. 따라서 ㉡=180°−${between}°=${second}°입니다.`
      };
    }
  });
  data.push({
    n:47,name:"두 각의 삼등분선이 만날 때의 각",page:92,keyPage:27,
    variants:[{top:54},{top:57},{top:60},{top:63}],
    make:({top})=>{
      const leftAngle=60,rightAngle=120-top,base=210,N={x:65,y:220},D={x:N.x+base,y:N.y};
      const sideNG=base*Math.sin(rightAngle*Math.PI/180)/Math.sin(top*Math.PI/180);
      const G={x:N.x+sideNG*Math.cos(leftAngle*Math.PI/180),y:N.y-sideNG*Math.sin(leftAngle*Math.PI/180)};
      const lineHit=(p,v,q,w)=>{const den=v.x*w.y-v.y*w.x,t=((q.x-p.x)*w.y-(q.y-p.y)*w.x)/den;return {x:p.x+t*v.x,y:p.y+t*v.y};};
      const ray=(angle)=>({x:Math.cos(angle*Math.PI/180),y:-Math.sin(angle*Math.PI/180)});
      const leftOne=ray(leftAngle/3),leftTwo=ray(2*leftAngle/3);
      const rightOne={x:-Math.cos(rightAngle/3*Math.PI/180),y:-Math.sin(rightAngle/3*Math.PI/180)};
      const rightTwo={x:-Math.cos(2*rightAngle/3*Math.PI/180),y:-Math.sin(2*rightAngle/3*Math.PI/180)};
      const edgeRight={x:D.x-G.x,y:D.y-G.y},edgeLeft={x:N.x-G.x,y:N.y-G.y};
      const L=lineHit(N,leftOne,G,edgeRight),M=lineHit(N,leftTwo,G,edgeRight);
      const B=lineHit(D,rightTwo,G,edgeLeft);
      const O=lineHit(N,leftTwo,D,rightTwo),J=lineHit(N,leftOne,D,rightOne);
      const angleO=180-2*(leftAngle+rightAngle)/3,angleJ=180-(leftAngle+rightAngle)/3;
      return {
        prompt:`선분 ㄴㄹ, 선분 ㄴㅁ은 각 ㄱㄴㄷ을 삼등분한 선이고, 선분 ㄷㅂ, 선분 ㄷㅈ은 각 ㄱㄷㄴ을 삼등분한 선이다. 각 ㄴㄱㄷ의 크기가 ${top}°일 때, 각 ㄴㅇㄷ과 각 ㄴㅈㄷ의 크기를 각각 구하여라.<br><svg viewBox='0 0 340 260' role='img' aria-label='꼭짓각 ${top}도인 삼각형의 양 밑각을 각각 삼등분한 선 네 개가 그려지고 두 교점 ㅇ과 ㅈ을 표시한 그림' style='display:block;width:min(100%,340px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.45'><path d='M${N.x} ${N.y}L${G.x} ${G.y}L${D.x} ${D.y}Z'/><line x1='${N.x}' y1='${N.y}' x2='${L.x}' y2='${L.y}'/><line x1='${N.x}' y1='${N.y}' x2='${M.x}' y2='${M.y}'/><line x1='${D.x}' y1='${D.y}' x2='${B.x}' y2='${B.y}'/><line x1='${D.x}' y1='${D.y}' x2='${J.x}' y2='${J.y}'/></g><circle cx='${O.x}' cy='${O.y}' r='2.2' fill='#222'/><circle cx='${J.x}' cy='${J.y}' r='2.2' fill='#222'/><text x='${G.x-4}' y='${G.y-8}' font-size='11'>ㄱ</text><text x='${N.x-12}' y='${N.y+14}' font-size='11'>ㄴ</text><text x='${D.x+3}' y='${D.y+14}' font-size='11'>ㄷ</text><text x='${L.x-10}' y='${L.y-3}' font-size='11'>ㄹ</text><text x='${M.x-12}' y='${M.y+12}' font-size='11'>ㅁ</text><text x='${B.x+3}' y='${B.y-4}' font-size='11'>ㅂ</text><text x='${O.x+5}' y='${O.y-5}' font-size='11'>ㅇ</text><text x='${J.x+4}' y='${J.y+13}' font-size='11'>ㅈ</text><text x='${G.x+8}' y='${G.y+20}' font-size='11'>${top}°</text></svg>`,
        answer:`∠ㄴㅇㄷ ${angleO}°, ∠ㄴㅈㄷ ${angleJ}°`,
        solution:`삼각형의 두 밑각의 합은 180°−${top}°=${180-top}°입니다. 각 ㄴㅇㄷ은 두 밑각의 각각 3분의 2씩을 합친 각이므로 180°−2×(${180-top}°÷3)=${angleO}°입니다. 각 ㄴㅈㄷ은 두 밑각의 각각 3분의 1씩을 합친 각이므로 180°−(${180-top}°÷3)=${angleJ}°입니다.`
      };
    }
  });
  data.push({
    n:48,name:"여러 직선이 이루는 두 각의 합",page:92,keyPage:27,
    variants:[
      {a:100,b:24,c:53,d:65},
      {a:99,b:25,c:52,d:64},
      {a:101,b:23,c:54,d:65},
      {a:98,b:26,c:49,d:66}
    ],
    make:({a,b,c,d})=>{
      const A={x:180,y:38},x=82,y=42,AD=120,AC=AD*Math.sin(56*Math.PI/180)/Math.sin(y*Math.PI/180);
      const point=(origin,length,deg)=>({x:origin.x+length*Math.cos(deg*Math.PI/180),y:origin.y+length*Math.sin(deg*Math.PI/180)});
      const dirAD=x+c,D=point(A,AD,dirAD),C=point(A,AC,c),dirDA=(dirAD+180)%360,dirDC=(dirDA+56)%360;
      const P=point(D,63,dirDA-a),X=point(D,48,dirDC+b),dirCD=(dirDC+180)%360;
      const E=point(C,58,dirCD+d),F=point(C,58,dirCD+d-180),varA=180-x-c,varC=180-y-d;
      const angle=(p,label,dx,dy)=>`<text x='${p.x+dx}' y='${p.y+dy}' font-size='11'>${label}</text>`;
      return {
        prompt:`다음 그림에서 가와 나의 합은 몇 도인가?<br><svg viewBox='0 0 340 245' role='img' aria-label='수평선 위의 꼭짓점과 삼각형, 왼쪽·오른쪽 바깥선에 각 ${a}도, ${b}도, ${c}도, ${d}도가 표시된 그림' style='display:block;width:min(100%,340px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.45'><line x1='38' y1='38' x2='320' y2='38'/><path d='M${A.x} ${A.y}L${D.x} ${D.y}L${C.x} ${C.y}L${A.x} ${A.y}'/><line x1='${P.x}' y1='${P.y}' x2='${D.x}' y2='${D.y}'/><line x1='${D.x}' y1='${D.y}' x2='${X.x}' y2='${X.y}'/><line x1='${E.x}' y1='${E.y}' x2='${F.x}' y2='${F.y}'/></g>${angle(A,"가",-30,18)}${angle(A,`${c}°`,22,18)}${angle(D,`${a}°`,-2,-12)}${angle(D,`${b}°`,12,24)}${angle(C,`${d}°`,-28,22)}${angle(C,"나",8,-12)}</svg>`,
        answer:`${varA+varC}°`,
        solution:`왼쪽 꼭짓점에서 삼각형의 안쪽 각은 한 직선에서 ${a}°와 ${b}°를 뺀 180°−${a}°−${b}°=${180-a-b}°입니다. 삼각형의 나머지 두 안쪽 각의 합은 180°−${180-a-b}°=${a+b}°입니다. 위쪽 직선에서 가+위 꼭짓점의 안쪽 각+${c}°=180°이고, 오른쪽 바깥 직선에서 나+오른쪽 꼭짓점의 안쪽 각+${d}°=180°입니다. 따라서 가+나는 360°−(${a}°+${b}°+${c}°+${d}°)=${varA+varC}°입니다.`
      };
    }
  });
  data.push({
    n:50,name:"두 각의 이등분선이 만든 각의 합",page:93,keyPage:28,
    variants:[{top:74},{top:70},{top:78},{top:82}],
    make:({top})=>{
      const left=55,right=180-left-top,base=220,N={x:50,y:210},D={x:N.x+base,y:N.y};
      const side=base*Math.sin(right*Math.PI/180)/Math.sin(top*Math.PI/180),G={x:N.x+side*Math.cos(left*Math.PI/180),y:N.y-side*Math.sin(left*Math.PI/180)};
      const ray=deg=>({x:Math.cos(deg*Math.PI/180),y:Math.sin(deg*Math.PI/180)});
      const hit=(p,v,q,w)=>{const den=v.x*w.y-v.y*w.x,t=((q.x-p.x)*w.y-(q.y-p.y)*w.x)/den;return {x:p.x+t*v.x,y:p.y+t*v.y};};
      const lv=ray(-left/2),rv=ray(180+right/2),edgeRight={x:D.x-G.x,y:D.y-G.y},edgeLeft={x:N.x-G.x,y:N.y-G.y};
      const M=hit(N,lv,G,edgeRight),R=hit(D,rv,G,edgeLeft),sum=90+3*top/2;
      const arc=(p,r,a1,a2)=>{const pt=a=>({x:p.x+r*Math.cos(a*Math.PI/180),y:p.y+r*Math.sin(a*Math.PI/180)}),u=pt(a1),v=pt(a2);return `M${u.x} ${u.y}A${r} ${r} 0 0 1 ${v.x} ${v.y}`;};
      return {
        prompt:`다음 그림에서 선분 ㄴㅁ과 선분 ㄷㄹ은 각각 각 ㄱㄴㄷ과 각 ㄴㄷㄱ을 이등분한다. 각 ㄹㄱㅁ의 크기가 ${top}°일 때, 각 ㄴㄹㄷ과 각 ㄴㅁㄷ의 크기의 합을 구하여라.<br><svg viewBox='0 0 330 245' role='img' aria-label='꼭짓각 ${top}도인 삼각형에서 두 밑각의 이등분선이 반대쪽 변과 만나는 그림' style='display:block;width:min(100%,330px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.5'><path d='M${N.x} ${N.y}L${G.x} ${G.y}L${D.x} ${D.y}Z'/><line x1='${N.x}' y1='${N.y}' x2='${M.x}' y2='${M.y}'/><line x1='${D.x}' y1='${D.y}' x2='${R.x}' y2='${R.y}'/></g><g fill='none' stroke='#222' stroke-width='1'><path d='${arc(N,13,-left,-left/2)}'/><path d='${arc(N,16,-left/2,0)}'/><path d='${arc(D,13,180,180+right/2)}'/><path d='${arc(D,16,180+right/2,180+right)}'/></g><text x='${G.x-4}' y='${G.y-8}' font-size='11'>ㄱ</text><text x='${N.x-12}' y='${N.y+15}' font-size='11'>ㄴ</text><text x='${D.x+4}' y='${D.y+15}' font-size='11'>ㄷ</text><text x='${R.x-17}' y='${R.y-3}' font-size='11'>ㄹ</text><text x='${M.x+5}' y='${M.y-3}' font-size='11'>ㅁ</text><text x='${G.x+8}' y='${G.y+20}' font-size='11'>${top}°</text></svg>`,
        answer:`${sum}°`,
        solution:`각 ㄱㄴㄷ을 x°, 각 ㄴㄷㄱ을 y°라 하면 x+y=180°−${top}°=${180-top}°입니다. 삼각형 ㄴㄹㄷ에서 각 ㄴㄹㄷ=180°−x°−y°÷2이고, 삼각형 ㄴㅁㄷ에서 각 ㄴㅁㄷ=180°−x°÷2−y°입니다. 두 각의 합은 360°−3(x+y)÷2=360°−3×(${180-top}°)÷2=${sum}°입니다.`
      };
    }
  });
  data.push({
    n:49,name:"두 밑각의 이등분선이 만나는 각",page:93,keyPage:28,publisherKeyVerified:false,
    reviewReason:"최신 본책 p.93의 49번은 꼭짓각 78°인 삼각형의 두 밑각 이등분선이 만나는 각을 묻는다. 답지 PDF p.28의 49번은 75°와 각의 차 조건을 사용한 다른 그림이며 128°로 기재되어 있어 이 원문에는 적용하지 않았다. 본책 조건에서 독립 계산한 129°로 연결하고 출판사 답 확인은 false로 남긴다.",
    variants:[{top:72},{top:78},{top:84},{top:90}],
    make:({top})=>{
      const left=55,right=180-top-left,base=220,N={x:50,y:210},D={x:N.x+base,y:N.y};
      const side=base*Math.sin(right*Math.PI/180)/Math.sin(top*Math.PI/180),G={x:N.x+side*Math.cos(left*Math.PI/180),y:N.y-side*Math.sin(left*Math.PI/180)};
      const ray=(deg)=>({x:Math.cos(deg*Math.PI/180),y:Math.sin(deg*Math.PI/180)});
      const hit=(p,v,q,w)=>{const den=v.x*w.y-v.y*w.x,t=((q.x-p.x)*w.y-(q.y-p.y)*w.x)/den;return {x:p.x+t*v.x,y:p.y+t*v.y};};
      const lv=ray(-left/2),rv=ray(180+right/2),edgeRight={x:D.x-G.x,y:D.y-G.y},edgeLeft={x:N.x-G.x,y:N.y-G.y};
      const L=hit(N,lv,G,edgeRight),B=hit(D,rv,G,edgeLeft),O=hit(N,lv,D,rv),answer=90+top/2;
      const arc=(p,r,a1,a2)=>{const point=a=>({x:p.x+r*Math.cos(a*Math.PI/180),y:p.y+r*Math.sin(a*Math.PI/180)}),u=point(a1),v=point(a2);return `M${u.x} ${u.y}A${r} ${r} 0 0 1 ${v.x} ${v.y}`;};
      const angleMark=arc(O,14,Math.atan2(D.y-O.y,D.x-O.x)*180/Math.PI,Math.atan2(N.y-O.y,N.x-O.x)*180/Math.PI);
      return {
        prompt:`다음 그림에서 각 ㄱㄴㅇ과 각 ㅇㄴㄷ의 크기가 같고, 각 ㄱㄷㅇ과 각 ㅇㄷㄴ의 크기도 같다. 각 ㉠의 크기를 구하여라.<br><svg viewBox='0 0 330 245' role='img' aria-label='꼭짓각 ${top}도인 삼각형에서 양쪽 밑각의 이등분선이 만나는 점 ㅇ이 표시된 그림' style='display:block;width:min(100%,330px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.5'><path d='M${N.x} ${N.y}L${G.x} ${G.y}L${D.x} ${D.y}Z'/><line x1='${N.x}' y1='${N.y}' x2='${L.x}' y2='${L.y}'/><line x1='${D.x}' y1='${D.y}' x2='${B.x}' y2='${B.y}'/></g><g fill='none' stroke='#222' stroke-width='1'><path d='${arc(N,13,-left,-left/2)}'/><path d='${arc(N,16,-left/2,0)}'/><path d='${arc(D,13,180,180+right/2)}'/><path d='${arc(D,16,180+right/2,180+right)}'/><path d='${angleMark}'/></g><circle cx='${O.x}' cy='${O.y}' r='2.2' fill='#222'/><text x='${G.x-4}' y='${G.y-8}' font-size='11'>ㄱ</text><text x='${N.x-12}' y='${N.y+15}' font-size='11'>ㄴ</text><text x='${D.x+4}' y='${D.y+15}' font-size='11'>ㄷ</text><text x='${O.x+4}' y='${O.y-6}' font-size='11'>ㅇ</text><text x='${O.x+5}' y='${O.y+28}' font-size='11'>㉠</text><text x='${G.x+8}' y='${G.y+20}' font-size='11'>${top}°</text></svg>`,
        answer:`${answer}°`,
        solution:`삼각형 ㄱㄴㄷ에서 ㄱ의 각은 ${top}°이므로 두 밑각의 합은 180°−${top}°=${180-top}°입니다. ㄴㅇ은 ㄴ의 각을 이등분하고 ㄷㅇ은 ㄷ의 각을 이등분하므로 삼각형 ㄴㅇㄷ에서 두 밑각의 합은 (${180-top}°)÷2=${(180-top)/2}°입니다. 따라서 ㉠=180°−${(180-top)/2}°=${answer}°입니다.`
      };
    }
  });
  data.push({
    n:51,name:"삼각형 두 개가 만나는 각",page:93,keyPage:28,
    variants:[{top:65,left:65,small:30},{top:62,left:66,small:30},{top:68,left:64,small:30},{top:70,left:63,small:30}],
    make:({top,left,small})=>{
      const base=185,right=180-top-left,N={x:30,y:205},D={x:N.x+base,y:N.y},side=base*Math.sin(right*Math.PI/180)/Math.sin(top*Math.PI/180);
      const G={x:N.x+side*Math.cos(left*Math.PI/180),y:N.y-side*Math.sin(left*Math.PI/180)},E={x:N.x+base*.56,y:N.y},smallBase=D.x-E.x;
      const T={x:D.x+smallBase*Math.cos(60*Math.PI/180),y:D.y-smallBase*Math.sin(60*Math.PI/180)},answer=top+left-60;
      const arc=(p,r,a1,a2)=>{const pt=a=>({x:p.x+r*Math.cos(a*Math.PI/180),y:p.y+r*Math.sin(a*Math.PI/180)}),u=pt(a1),v=pt(a2);return `M${u.x} ${u.y}A${r} ${r} 0 0 1 ${v.x} ${v.y}`;};
      const topArc=arc(G,12,Math.atan2(D.y-G.y,D.x-G.x)*180/Math.PI,Math.atan2(N.y-G.y,N.x-G.x)*180/Math.PI);
      const dToG=Math.atan2(G.y-D.y,G.x-D.x)*180/Math.PI,dToT=Math.atan2(T.y-D.y,T.x-D.x)*180/Math.PI;
      return {
        prompt:`다음 그림에서 각 ㉠의 크기를 구하여라.<br><svg viewBox='0 0 330 245' role='img' aria-label='삼각형의 두 각이 각각 ${left}도와 ${top}도이고, 오른쪽에 두 각이 ${small}도인 삼각형이 붙은 그림' style='display:block;width:min(100%,330px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.5'><path d='M${N.x} ${N.y}L${G.x} ${G.y}L${D.x} ${D.y}Z'/><path d='M${E.x} ${E.y}L${T.x} ${T.y}L${D.x} ${D.y}'/></g><g fill='none' stroke='#222' stroke-width='1'><path d='${arc(N,13,-left,0)}'/><path d='${topArc}'/><path d='${arc(E,13,-small,0)}'/><path d='${arc(T,13,120,150)}'/><path d='${arc(D,15,dToG,dToT)}'/></g><text x='${G.x-5}' y='${G.y-8}' font-size='11'>ㄱ</text><text x='${N.x-13}' y='${N.y+15}' font-size='11'>ㄴ</text><text x='${D.x+3}' y='${D.y+15}' font-size='11'>ㄷ</text><text x='${N.x+28}' y='${N.y-9}' font-size='11'>${left}°</text><text x='${G.x+7}' y='${G.y+20}' font-size='11'>${top}°</text><text x='${E.x+18}' y='${E.y-9}' font-size='11'>${small}°</text><text x='${T.x-23}' y='${T.y+18}' font-size='11'>${small}°</text><text x='${D.x-12}' y='${D.y-26}' font-size='11'>㉠</text></svg>`,
        answer:`${answer}°`,
        solution:`왼쪽 삼각형에서 오른쪽 밑각은 180°−${left}°−${top}°=${180-left-top}°입니다. 오른쪽 삼각형에서 꼭짓점 ㄷ의 각은 180°−${small}°−${small}°=${180-2*small}°입니다. 따라서 ㉠=${180-2*small}°−${180-left-top}°=${answer}°입니다.`
      };
    }
  });
  data.push({
    n:52,name:"오각형의 대각선과 내각의 합",page:93,keyPage:28,
    variants:[{left:115},{left:110},{left:112},{left:114}],
    make:({left})=>{
      const A={x:50,y:40},B={x:270,y:40},E={x:50,y:140},beta=left-90,s=(E.y-A.y)/(Math.cos(beta*Math.PI/180)-Math.sin(beta*Math.PI/180));
      const D={x:E.x+s*Math.cos(beta*Math.PI/180),y:E.y+s*Math.sin(beta*Math.PI/180)},diag=beta+200,side=diag+95,scale=Math.PI/180,t=(B.x-D.x)/Math.cos(side*scale),C={x:B.x,y:D.y+t*Math.sin(side*scale)},answer=245-left;
      const arc=(p,r,a1,a2)=>{const pt=a=>({x:p.x+r*Math.cos(a*Math.PI/180),y:p.y+r*Math.sin(a*Math.PI/180)}),u=pt(a1),v=pt(a2);return `M${u.x} ${u.y}A${r} ${r} 0 0 1 ${v.x} ${v.y}`;};
      return {
        prompt:`다음 도형에서 각 ㉠의 크기를 구하여라.<br><svg viewBox='0 0 330 300' role='img' aria-label='위쪽 두 각이 직각인 오각형에 대각선이 그어져 있고 ${left}도, 20도, 95도가 표시된 그림' style='display:block;width:min(100%,330px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.5'><path d='M${A.x} ${A.y}L${B.x} ${B.y}L${C.x} ${C.y}L${D.x} ${D.y}L${E.x} ${E.y}Z'/><line x1='${A.x}' y1='${A.y}' x2='${D.x}' y2='${D.y}'/><path d='M${A.x+12} ${A.y}L${A.x+12} ${A.y+12}L${A.x} ${A.y+12}M${B.x-12} ${B.y}L${B.x-12} ${B.y+12}L${B.x} ${B.y+12}'/></g><g fill='none' stroke='#222' stroke-width='1'><path d='${arc(E,14,-90,beta)}'/><path d='${arc(D,12,beta+180,diag)}'/><path d='${arc(D,17,diag,side)}'/><path d='${arc(C,14,Math.atan2(D.y-C.y,D.x-C.x)*180/Math.PI,270)}'/></g><text x='${E.x+15}' y='${E.y-11}' font-size='11'>${left}°</text><text x='${D.x-49}' y='${D.y-7}' font-size='11'>20°</text><text x='${D.x+7}' y='${D.y-25}' font-size='11'>95°</text><text x='${C.x-30}' y='${C.y-8}' font-size='11'>㉠</text></svg>`,
        answer:`${answer}°`,
        solution:`오각형의 내각의 합은 540°입니다. 꼭짓점 ㄷ의 내각은 대각선이 나누어 20°+95°=115°입니다. 따라서 ㉠=540°−(90°+90°+${left}°+115°)=${answer}°입니다.`
      };
    }
  });
  data.push({
    n:54,name:"별 모양에서 교차한 각 구하기",page:93,keyPage:28,
    variants:[{left:39,right:43,bottom:42,cross:108},{left:38,right:42,bottom:40,cross:106},{left:40,right:44,bottom:44,cross:110},{left:37,right:41,bottom:40,cross:107}],
    make:({left,right,bottom,cross})=>{
      const E={x:35,y:215},C={x:300,y:215},L=250,topLength=260,rad=d=>d*Math.PI/180,dir=d=>({x:Math.cos(rad(d)),y:Math.sin(rad(d))});
      const B={x:E.x+topLength*Math.cos(rad(left)),y:E.y-topLength*Math.sin(rad(left))},A={x:C.x-L*Math.cos(rad(right)),y:C.y-L*Math.sin(rad(right))};
      const bd=right+180-cross,ad=right-cross-bottom+180;
      const intersect=(p,v,q,w)=>{const den=v.x*w.y-v.y*w.x,t=((q.x-p.x)*w.y-(q.y-p.y)*w.x)/den;return {x:p.x+t*v.x,y:p.y+t*v.y};};
      const D=intersect(A,dir(ad),B,dir(bd)),P=intersect(A,dir(right),B,dir(bd)),X=intersect(E,dir(-left),A,dir(ad));
      const arc=(p,r,a1,a2)=>{const pt=a=>({x:p.x+r*Math.cos(rad(a)),y:p.y+r*Math.sin(rad(a))}),u=pt(a1),v=pt(a2);return `M${u.x} ${u.y}A${r} ${r} 0 0 1 ${v.x} ${v.y}`;};
      const target=180-(cross-right+bottom-left),da=ad+180,db=bd+180;
      return {
        prompt:`다음 도형에서 ㉠은 몇 도인지 구하여라.<br><svg viewBox='0 0 340 280' role='img' aria-label='다섯 꼭짓점의 별 모양에서 ${left}도, ${right}도, ${bottom}도와 교차각 ${cross}도가 표시된 그림' style='display:block;width:min(100%,340px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.5'><path d='M${A.x} ${A.y}L${C.x} ${C.y}L${E.x} ${E.y}L${B.x} ${B.y}L${D.x} ${D.y}Z'/></g><g fill='none' stroke='#222' stroke-width='1'><path d='${arc(E,13,-left,0)}'/><path d='${arc(C,13,180,180+right)}'/><path d='${arc(D,13,da,db)}'/><path d='${arc(P,17,bd,right+180)}'/><path d='${arc(X,16,180-left,da)}'/></g><text x='${E.x+31}' y='${E.y-10}' font-size='11'>${left}°</text><text x='${C.x-44}' y='${C.y-11}' font-size='11'>${right}°</text><text x='${D.x-7}' y='${D.y+19}' font-size='11'>${bottom}°</text><text x='${P.x+20}' y='${P.y-9}' font-size='11'>${cross}°</text><text x='${X.x+12}' y='${X.y+10}' font-size='12'>㉠</text></svg>`,
        answer:`${target}°`,
        solution:`수평선과 한 선이 이루는 각은 ${right}°입니다. 교차점에서 ${cross}°의 보각은 ${180-cross}°이므로 다른 선은 수평선과 ${right}°+${180-cross}°=${right+180-cross}°를 이룹니다. 아래 꼭짓점의 ${bottom}°를 빼면 ㉠을 이루는 선은 수평선과 ${right+180-cross-bottom}°를 이룹니다. 왼쪽 밑점의 선은 수평선 위쪽과 ${left}°를 이루므로 ㉠=${right+180-cross-bottom}°+${left}°=${target}°입니다.`
      };
    }
  });
  data.push({n:55,name:"이등변삼각형과 사각형의 각 구하기",page:93,keyPage:28,variants:[{bottom:70,corner:84,apex:62},{bottom:68,corner:82,apex:64},{bottom:72,corner:86,apex:60},{bottom:74,corner:80,apex:66}],make:({bottom,corner,apex})=>{
    const base=(180-apex)/2,atM=180-base,answer=270-bottom-corner-apex/2,beta=90-apex/2,rad=x=>x*Math.PI/180,len1=160,len2=110,turn1=beta+180-corner,turn2=turn1+180-bottom;
    const e1={x:Math.cos(rad(turn1)),y:Math.sin(rad(turn1))},e2={x:Math.cos(rad(turn2)),y:Math.sin(rad(turn2))},rhs={x:-len1-len2*Math.cos(rad(beta)),y:-len2*Math.sin(rad(beta))},det=e1.x*e2.y-e1.y*e2.x,len3=(rhs.x*e2.y-rhs.y*e2.x)/det;
    const G={x:40,y:20},M={x:G.x+len1,y:G.y},D={x:M.x+len2*Math.cos(rad(beta)),y:M.y+len2*Math.sin(rad(beta))},N={x:D.x+len3*e1.x,y:D.y+len3*e1.y},R={x:M.x+len2/(2*Math.cos(rad(beta))),y:M.y};
    return {prompt:`각 ㄹㅁㄷ과 각 ㄹㄷㅁ의 크기가 같을 때, 각 ㄴㄱㅁ의 크기를 구하여라.<br><svg viewBox='0 0 340 270' role='img' aria-label='사각형과 이등변삼각형이 이어진 도형, 각 ㄱㄴㄷ ${bottom}도, 각 ㄴㄷㅁ ${corner}도, 각 ㅁㄹㄷ ${apex}도' style='display:block;width:min(100%,340px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.5'><path d='M${G.x} ${G.y}L${M.x} ${M.y}L${D.x} ${D.y}L${N.x} ${N.y}Z'/><path d='M${M.x} ${M.y}L${R.x} ${R.y}L${D.x} ${D.y}'/></g><text x='${G.x-12}' y='${G.y-4}'>ㄱ</text><text x='${M.x-3}' y='${M.y-8}'>ㅁ</text><text x='${R.x+3}' y='${R.y-3}'>ㄹ</text><text x='${D.x+5}' y='${D.y+13}'>ㄷ</text><text x='${N.x-12}' y='${N.y+5}'>ㄴ</text><text x='${R.x-20}' y='${R.y+20}' font-size='10'>${apex}°</text><text x='${D.x-24}' y='${D.y-8}' font-size='10'>${corner}°</text><text x='${N.x+7}' y='${N.y-5}' font-size='10'>${bottom}°</text></svg>`,answer:`${answer}°`,solution:`삼각형 ㅁㄹㄷ에서 밑각은 각각 (180°−${apex}°)÷2=${base}°입니다. 따라서 사각형의 각 ㄱㅁㄷ은 180°−${base}°=${atM}°입니다. 사각형 내각의 합은 360°이므로 각 ㄴㄱㅁ=360°−${bottom}°−${corner}°−${atM}°=${answer}°입니다.`};
  }});
  data.push({n:56,name:"사각형의 두 각 이등분선이 만나는 각",page:93,keyPage:28,variants:[{left:78,right:68},{left:76,right:66},{left:80,right:70},{left:74,right:64}],make:({left,right})=>{
    const answer=(left+right)/2,upper=360-left-right;
    return {prompt:`그림에서 각 ㄴㄱㅁ과 각 ㅁㄱㄹ의 크기가 같고, 각 ㄱㄹㅁ과 각 ㅁㄹㄷ의 크기가 같다. 각 ㄱㅁㄹ의 크기는 몇 도인가?<br><svg viewBox='0 0 340 250' role='img' aria-label='사각형의 위쪽 두 각에서 그은 이등분선이 내부에서 만나는 도형, 아래 각 ${left}도와 ${right}도' style='display:block;width:min(100%,340px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.5'><path d='M55 220L285 220L245 65L95 35Z'/><path d='M95 35L168 145L245 65'/></g><text x='42' y='230'>ㄴ</text><text x='290' y='230'>ㄷ</text><text x='250' y='60'>ㄹ</text><text x='82' y='30'>ㄱ</text><text x='163' y='140'>ㅁ</text><text x='73' y='205'>${left}°</text><text x='255' y='204'>${right}°</text></svg>`,answer:`${answer}°`,solution:`사각형의 네 내각의 합은 360°입니다. 위쪽 두 각의 합은 360°−${left}°−${right}°=${upper}°입니다. 이 두 각의 이등분선이 만드는 삼각형에서 위쪽 두 각은 각각 원래 각의 절반이므로 각 ㄱㅁㄹ=180°−${upper}°÷2=${answer}°입니다.`};
  }});
  data.push({n:57,name:"이어 붙인 도형의 각의 합",page:94,keyPage:29,variants:[{near:15,far:170},{near:14,far:169},{near:16,far:170},{near:13,far:172}],make:({near,far})=>{
    const trianglePair=90+near,sideAngle=far-90,answer=trianglePair+2*sideAngle;
    return {prompt:`도형에서 ㉠, ㉡, ㉢, ㉣의 합은 몇 도인지 구하여라.<br><svg viewBox='0 0 350 270' role='img' aria-label='왼쪽 삼각형과 직사각형, 아래 수평선이 비스듬한 선분으로 이어진 그림' style='display:block;width:min(100%,350px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.5'><path d='M25 160L85 27L120 160Z'/><path d='M120 30L278 30L278 188L120 188Z'/><path d='M120 160L278 188L342 188'/><path d='M120 160L120 188'/><path d='M120 30h12v12h-12M266 30v12h12M120 146h14v14h-14'/></g><text x='75' y='18'>㉠</text><text x='32' y='150'>㉡</text><text x='260' y='174'>㉢</text><text x='128' y='177'>㉣</text>${window.HSE_FIGURE_KIT.angleMark({v:[120,160],from:90,to:90+Math.atan2(35,133)*180/Math.PI,label:`${near}°`,font:11,r:16,labelAt:[150,124],leader:true})}<text x='316' y='178' font-size='11'>${far}°</text></svg>`,answer:`${answer}°`,solution:`삼각형에서 직각과 ${near}°를 이용하면 나머지 두 각의 합은 180°−(90°−${near}°)=${trianglePair}°입니다. 수평선과 비스듬한 선이 이루는 예각은 180°−${far}°=${180-far}°입니다. 직각과 이 예각의 차로 ㉢과 ㉣은 각각 ${sideAngle}°입니다. 따라서 ㉠+㉡+㉢+㉣=${trianglePair}°+${sideAngle}°+${sideAngle}°=${answer}°입니다.`};
  }});
  data.push({n:58,name:"같은 각 표시로 구하는 각의 합",page:94,keyPage:29,variants:[{known:76},{known:74},{known:78},{known:80}],make:({known})=>{
    const right=90,other=180-right-known,answer=(right+known)/2;
    return {prompt:`다음 그림에서 ㉠과 ㉡의 크기가 같고 ㉢과 ㉣의 크기가 같다. ㉠과 ㉢의 크기의 합을 구하여라.<br><svg viewBox='0 0 340 250' role='img' aria-label='직각과 ${known}도인 각이 표시된 사각형의 두 꼭짓점에서 외각을 같은 두 각으로 나눈 그림' style='display:block;width:min(100%,340px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.5'><path d='M70 50L260 70L215 195L70 195Z'/><path d='M70 50L28 120M70 50L102 115M215 195L175 238M215 195L280 226'/><path d='M70 50h11v11h-11M70 184v11h11'/></g><text x='234' y='84'>${known}°</text><text x='39' y='181'>90°</text><text x='37' y='99'>㉠</text><text x='85' y='77'>㉡</text><text x='184' y='231'>㉢</text><text x='239' y='219'>㉣</text></svg>`,answer:`${answer}°`,solution:`사각형의 네 내각의 합은 360°이므로 나머지 두 꼭짓점 각의 합은 360°−90°−${known}°=${360-right-known}°입니다. 각 꼭짓점에서 같은 표시를 한 두 각은 각각 그 꼭짓점의 바깥쪽 각을 이등분하므로 ㉠+㉡과 ㉢+㉣의 합은 360°−(${360-right-known}°)=${right+known}°입니다. ㉠=㉡, ㉢=㉣이므로 ㉠+㉢=(${right+known}°)÷2=${answer}°입니다.`};
  }});
  data.push({n:60,name:"오목 육각형의 두 각의 합",page:94,keyPage:29,variants:[{top:80,left:40,concave1:270,concave2:230},{top:82,left:38,concave1:268,concave2:228},{top:78,left:42,concave1:272,concave2:232},{top:84,left:36,concave1:266,concave2:234}],make:({top,left,concave1,concave2})=>{
    const answer=720-top-left-concave1-concave2,unknown=answer/2,turns=[180-top,180-unknown,180-concave1,180-unknown,180-left,180-concave2],directions=[0];for(let i=1;i<6;i++)directions.push(directions[i-1]+turns[i]);
    const unit=d=>({x:Math.cos(d*Math.PI/180),y:Math.sin(d*Math.PI/180)}),v=directions.map(unit),rhs={x:-100*(v[0].x+v[1].x+v[2].x+v[3].x),y:-100*(v[0].y+v[1].y+v[2].y+v[3].y)},det=v[4].x*v[5].y-v[4].y*v[5].x,l5=(rhs.x*v[5].y-rhs.y*v[5].x)/det,l6=(v[4].x*rhs.y-v[4].y*rhs.x)/det,pts=[{x:0,y:0}];for(let i=0;i<4;i++)pts.push({x:pts[i].x+100*v[i].x,y:pts[i].y+100*v[i].y});pts.push({x:pts[4].x+l5*v[4].x,y:pts[4].y+l5*v[4].y});
    const minX=Math.min(...pts.map(p=>p.x)),maxX=Math.max(...pts.map(p=>p.x)),minY=Math.min(...pts.map(p=>p.y)),maxY=Math.max(...pts.map(p=>p.y)),scale=Math.min(290/(maxX-minX),200/(maxY-minY)),p=q=>({x:25+(q.x-minX)*scale,y:20+(q.y-minY)*scale}),q=pts.map(p),[A,B,C,D,E,F]=q;
    return {prompt:`다음 도형에서 ㉠과 ㉡의 크기의 합을 구하여라.<br><svg viewBox='0 0 340 250' role='img' aria-label='두 꼭짓점이 오목한 육각형에서 ${top}도, ${left}도, ${concave1}도, ${concave2}도가 표시된 도형' style='display:block;width:min(100%,340px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.5'><path d='M${A.x} ${A.y}L${B.x} ${B.y}L${C.x} ${C.y}L${D.x} ${D.y}L${E.x} ${E.y}L${F.x} ${F.y}Z'/></g><text x='${A.x+8}' y='${A.y+17}'>${top}°</text><text x='${E.x+12}' y='${E.y-7}'>${left}°</text><text x='${C.x-30}' y='${C.y-5}'>${concave1}°</text><text x='${F.x-52}' y='${F.y+20}'>${concave2}°</text><text x='${B.x-12}' y='${B.y-7}'>㉠</text><text x='${D.x+8}' y='${D.y-7}'>㉡</text></svg>`,answer:`${answer}°`,solution:`육각형의 내각의 합은 (6−2)×180°=720°입니다. 표시된 네 각의 합은 ${top}°+${left}°+${concave1}°+${concave2}°=${top+left+concave1+concave2}°입니다. 따라서 ㉠+㉡=720°−${top+left+concave1+concave2}°=${answer}°입니다.`};
  }});
  data.push({n:61,name:"별 모양 도형에서 표시한 각의 합",page:94,keyPage:29,variants:[{rotation:-90},{rotation:-86},{rotation:-94},{rotation:-82}],make:({rotation})=>{
    const cx=170,cy=130,outer=105,pts=Array.from({length:5},(_,i)=>{const a=(rotation+i*72)*Math.PI/180;return {x:cx+outer*Math.cos(a),y:cy+outer*Math.sin(a)};}),path=[0,2,4,1,3,0].map(i=>`${pts[i].x},${pts[i].y}`).join(" "),inner=Array.from({length:5},(_,i)=>{const a=(rotation+36+i*72)*Math.PI/180,r=outer*.382;return {x:cx+r*Math.cos(a),y:cy+r*Math.sin(a)};}),tips=pts.map((p,i)=>{const a=pts[(i+2)%5],b=pts[(i+3)%5],ua=Math.hypot(a.x-p.x,a.y-p.y),ub=Math.hypot(b.x-p.x,b.y-p.y),r=16,sa=[(a.x-p.x)/ua,(a.y-p.y)/ua],sb=[(b.x-p.x)/ub,(b.y-p.y)/ub],sweep=sa[0]*sb[1]-sa[1]*sb[0]>0?1:0;return `M${p.x+sa[0]*r} ${p.y+sa[1]*r}A${r} ${r} 0 0 ${sweep} ${p.x+sb[0]*r} ${p.y+sb[1]*r}`;}).join(""),marks=inner.map((p,i)=>{const a=inner[(i+4)%5],b=inner[(i+1)%5],du=Math.hypot(a.x-p.x,a.y-p.y),dv=Math.hypot(b.x-p.x,b.y-p.y),r=12;return `M${p.x+(b.x-p.x)*r/dv} ${p.y+(b.y-p.y)*r/dv}A${r} ${r} 0 0 1 ${p.x+(a.x-p.x)*r/du} ${p.y+(a.y-p.y)*r/du}`;}).join("");
    return {prompt:`다음 그림에서 표시한 각들의 합을 구하여라.<br><svg viewBox='0 0 340 260' role='img' aria-label='다섯 꼭짓점을 잇는 별 모양 도형, 끝의 다섯 각과 가운데 오각형의 각이 표시된 그림' style='display:block;width:min(100%,340px);height:auto;margin:8px auto'><polygon points='${path}' fill='none' stroke='#222' stroke-width='1.6'/><g fill='none' stroke='#222' stroke-width='1'><path d='${tips}'/><path d='${marks}'/></g></svg>`,answer:"720°",solution:"별의 다섯 끝 각의 합은 180°입니다. 별 선분이 교차해 생기는 가운데 오각형의 다섯 각의 합은 (5−2)×180°=540°입니다. 그림에 표시된 끝 각과 가운데 각을 모두 더하면 180°+540°=720°입니다."};
  }});
  data.push({n:62,name:"오목 육각형의 오목한 꼭짓점 각",page:94,keyPage:29,variants:[{top:70,notch:110,bottom:100},{top:72,notch:108,bottom:104},{top:68,notch:112,bottom:102},{top:74,notch:106,bottom:100}],make:({top,notch,bottom})=>{
    const answer=top+notch+bottom-180;
    return {prompt:`다음 도형에서 ㉠의 크기를 구하여라.<br><svg viewBox='0 0 340 250' role='img' aria-label='왼쪽 두 꼭짓점이 직각인 오목 육각형, 위쪽에 ${top}도, 오목한 꼭짓점 바깥각 ㉠, 아래쪽 오목 꼭짓점에 ${notch}도, 오른쪽 아래에 ${bottom}도가 표시된 도형' style='display:block;width:min(100%,340px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.6'><path d='M45 32H278L260 93L300 128L286 208H45Z'/><path d='M45 32h12v12M45 196v12h12'/></g><text x='230' y='54' font-size='12'>${top}°</text><text x='240' y='86' font-size='12'>㉠</text><text x='255' y='177' font-size='12'>${bottom}°</text><text x='301' y='136' font-size='11'>${notch}°</text><text x='53' y='56' font-size='11'>90°</text><text x='53' y='198' font-size='11'>90°</text></svg>`,answer:`${answer}°`,solution:`육각형의 내각의 합은 (6−2)×180°=720°입니다. 오목한 꼭짓점의 안쪽 각은 표시한 작은 바깥각 ㉠의 바깥쪽이므로 360°−㉠입니다. 따라서 90°+${top}°+(360°−㉠)+${notch}°+${bottom}°+90°=720°입니다. 이를 정리하면 ㉠=${top}+${notch}+${bottom}−180=${answer}°입니다.`};
  }});

  /* 그림 안 글자(각도·㉠)가 선에 걸치면, 같은 칸(영역) 안에서 가장 가까운 빈 곳으로 옮긴다.
     선 위 점들을 촘촘히 재서(작은 스텝) 글자 상자와 겹치지 않는 자리를 찾고, 옮기는 길에 선을 넘지 않게 한다. */
  const tidyHost=(()=>{const h=document.createElement("div");h.style.cssText="position:absolute;left:-9999px;top:0;width:700px;visibility:hidden;pointer-events:none";document.body.appendChild(h);return h;})();
  function tidySvg(svgHtml){
    const box=document.createElement("div");box.innerHTML=svgHtml;const svg=box.querySelector("svg");if(!svg)return svgHtml;
    tidyHost.appendChild(box);
    try{
      const vb=(svg.getAttribute("viewBox")||"0 0 300 300").split(/[\s,]+/).map(Number);
      const lines=[...svg.querySelectorAll("line,path,polyline,polygon,rect,circle,ellipse")].filter(el=>{const st=getComputedStyle(el);return st.stroke!=="none"&&parseFloat(st.strokeWidth)>0&&typeof el.getTotalLength==="function";});
      const pts=[];
      for(const el of lines){let len=0;try{len=el.getTotalLength();}catch{continue;}if(!len||!isFinite(len))continue;const m=el.getCTM();if(!m)continue;const step=Math.max(0.6,len/600);for(let at=0;at<=len;at+=step){const p=el.getPointAtLength(at);pts.push([m.a*p.x+m.c*p.y+m.e,m.b*p.x+m.d*p.y+m.f]);}}
      const texts=[...svg.querySelectorAll("text")];
      const boxes=texts.map(t=>{const b=t.getBBox();return {t,x:b.x,y:b.y,w:b.width,h:b.height,dx:0,dy:0};});
      const hit=(b,dx,dy,pad)=>{const l=b.x+dx-pad,r=b.x+dx+b.w+pad,t=b.y+dy-pad*.6,bt=b.y+dy+b.h+pad*.6;for(const p of pts){if(p[0]>l&&p[0]<r&&p[1]>t&&p[1]<bt)return true;}return false;};
      const hitText=(b,dx,dy)=>boxes.some(o=>o!==b&&o.x+o.dx<b.x+dx+b.w+1&&o.x+o.dx+o.w>b.x+dx-1&&o.y+o.dy<b.y+dy+b.h&&o.y+o.dy+o.h>b.y+dy);
      const crosses=(b,dx,dy)=>{const cx=b.x+b.w/2,cy=b.y+b.h/2,n=Math.max(2,Math.ceil(Math.hypot(dx,dy)));for(let i=1;i<=n;i++){const x=cx+dx*i/n,y=cy+dy*i/n;if(i<=3)continue;for(const p of pts){if(Math.abs(p[0]-x)<.8&&Math.abs(p[1]-y)<.8)return true;}}return false;};
      for(const b of boxes){
        if(!b.w||!b.h)continue;
        if(!hit(b,0,0,1.2))continue;
        let best=null;
        for(let r=1;r<=34&&!best;r+=1){
          for(let a=0;a<360;a+=15){
            const dx=r*Math.cos(a*Math.PI/180),dy=-r*Math.sin(a*Math.PI/180);
            if(b.x+dx<1||b.y+dy<1||b.x+dx+b.w>vb[2]-1||b.y+dy+b.h>vb[3]-1)continue;
            if(hit(b,dx,dy,1.8)||hitText(b,dx,dy)||crosses(b,dx,dy))continue;
            best={dx,dy};break;
          }
        }
        if(best){b.dx=best.dx;b.dy=best.dy;const x=parseFloat(b.t.getAttribute("x")||0),y=parseFloat(b.t.getAttribute("y")||0);b.t.setAttribute("x",String(Math.round((x+best.dx)*10)/10));b.t.setAttribute("y",String(Math.round((y+best.dy)*10)/10));}
      }
      return svg.outerHTML;
    }catch(error){return svgHtml;}
    finally{box.remove();}
  }
  const tidyPool=row=>{const out={...row};for(const key of Object.keys(out)){if(typeof out[key]==="string"&&out[key].includes("<svg"))out[key]=out[key].replace(/<svg[\s\S]*?<\/svg>/g,tidySvg);}return out;};
  const custom=new Map(),types=[];
  for(const item of data){const id=`4-1s-u2-practice-${item.n}-original`;if(unit.subunits.flatMap(g=>g.types).some(t=>t.id===id))continue;const pools=item.variants.map(v=>tidyPool(item.make(v)));const type={id,number:item.n,typeNumber:item.n,book:"silryeok",sourceTier:"silryeok",name:item.name,label:item.name,sourceItemId:id,sourceItemLabel:`확인학습 ${item.n}번`,sourceSection:"practice",sourcePdfPage:item.page,sourcePrintedPage:item.page,sourceVerified:true,publisherKeyVerified:item.publisherKeyVerified!==false,sourceMeta:{answerPdfPage:item.keyPage,questionNumber:item.n,matchBasis:item.publisherKeyVerified===false?`본책 ${item.page}쪽 원문과 답지 PDF ${item.keyPage}쪽의 문항 교체 표시 확인`:`본책 ${item.page}쪽·답지 PDF ${item.keyPage}쪽 직접 대조`},generatorKey:"silryeok41U3Practice",generationMode:"fixed-verified-pool",implementationStatus:"fixed-verified-pool",reviewLocked:false,reviewReason:item.reviewReason||`실력 본책 ${item.page}쪽 원문과 답지 PDF ${item.keyPage}쪽을 대조하고 풀이를 독립 확인했습니다.`,difficultyBand:0,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:true,answerVisualStatus:"verified",independentAnswerVerified:true};types.push(type);custom.set(id,{type,pools});}
  if(types.length){const group=unit.subunits.find(x=>x.name==="확인학습");if(group)group.types.push(...types);else unit.subunits.push({id:`${unit.id}-practice`,number:unit.subunits.length+1,name:"확인학습",types});}
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=type=>{const row=custom.get(type?.id);if(!row)return oldKey(type);return type.sourceItemId===row.type.sourceItemId&&type.generatorKey===row.type.generatorKey&&type.sourceVerified===true&&!type.reviewLocked?row.type.generatorKey:"";};
  engine.generate=(type,levelRank,difficultyOffset,seed,variant=0)=>{const row=custom.get(type?.id);if(!row)return oldGenerate(type,levelRank,difficultyOffset,seed,variant);if(!engine.generatorKey(type))return null;const index=((Number(variant)||0)%row.pools.length+row.pools.length)%row.pools.length;return {...row.pools[index],typeId:row.type.id,sourceItemId:row.type.sourceItemId,sourceExact:index===0,publisherAnswerVerified:row.type.publisherKeyVerified&&index===0,officialAnswerVerified:row.type.publisherKeyVerified&&index===0,independentAnswerVerified:true,generationMode:"fixed-verified-pool",verifiedPoolIndex:index,verifiedVariantCount:row.pools.length,verifiedVariantTarget:row.pools.length};};
})();
