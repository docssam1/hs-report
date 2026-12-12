// 4-1 실력 3단원 확인학습: 원문·답지 대조와 독립 계산이 끝난 문항만 등록한다.
(() => {
  "use strict";
  const semester=window.HSE_CURRICULUM?.semesters.find(x=>x.id==="4-1"),engine=window.HSE_GENERATORS;
  const unit=semester?.units.find(x=>x.book==="silryeok"&&x.number===2);
  if(!unit||!engine)return;
  /* 2026-12-08 원본 그림 다시 그리기용: 좌표는 [x, y](위가 +), 방향은 도(°, 반시계). 각호·직각·점 이름은 figure-kit.js. */
  const D2R=Math.PI/180;
  const go=(p,deg,len)=>[p[0]+len*Math.cos(deg*D2R),p[1]+len*Math.sin(deg*D2R)];
  const meet=(p,a,q,b)=>{const u=[Math.cos(a*D2R),Math.sin(a*D2R)],v=[Math.cos(b*D2R),Math.sin(b*D2R)],t=((q[0]-p[0])*v[1]-(q[1]-p[1])*v[0])/(u[0]*v[1]-u[1]*v[0]);return [p[0]+t*u[0],p[1]+t*u[1]];};
  const toward=(p,q)=>(Math.atan2(q[1]-p[1],q[0]-p[0])/D2R+360)%360;
  /* 점들을 가로 width 칸에 맞춰 화면 좌표로 옮긴다(같은 비율이라 각의 크기는 그대로) */
  const frame=(named,width,pad)=>{const list=Object.values(named),xs=list.map(p=>p[0]),ys=list.map(p=>p[1]),[l,t,r,b]=pad,k=(width-l-r)/(Math.max(...xs)-Math.min(...xs)),out={};for(const [key,p] of Object.entries(named))out[key]=[Math.round((l+(p[0]-Math.min(...xs))*k)*10)/10,Math.round((t+(Math.max(...ys)-p[1])*k)*10)/10];out.height=Math.ceil(t+(Math.max(...ys)-Math.min(...ys))*k+b);return out;};
  const ln=(...pts)=>`<path d='${pts.map((p,i)=>`${i?"L":"M"}${p[0]} ${p[1]}`).join("")}' fill='none' stroke='#222' stroke-width='1.3' stroke-linejoin='round'/>`;
  const figure=(width,height,aria,body)=>`<svg viewBox='0 0 ${width} ${height}' role='img' aria-label='${aria}' style='display:block;width:min(100%,${width}px);height:auto;margin:8px auto'>${body}</svg>`;
  const cross3=(p,r=2.6)=>`<path d='M${p[0]-r} ${p[1]-r}L${p[0]+r} ${p[1]+r}M${p[0]-r} ${p[1]+r}L${p[0]+r} ${p[1]-r}' fill='none' stroke='#222' stroke-width='.9'/>`;
  const dot=(p,r=1.8)=>`<circle cx='${p[0]}' cy='${p[1]}' r='${r}' fill='#222'/>`;
  const ring=(p,r=2.2)=>`<circle cx='${p[0]}' cy='${p[1]}' r='${r}' fill='none' stroke='#222' stroke-width='.9'/>`;
  /* 화면 좌표에서 쓰는 방향·위치 */
  const dirOf=(p,q)=>(Math.atan2(p[1]-q[1],q[0]-p[0])/D2R+360)%360;
  const at=(p,deg,len)=>[Math.round((p[0]+len*Math.cos(deg*D2R))*10)/10,Math.round((p[1]-len*Math.sin(deg*D2R))*10)/10];
  const mark=(v,from,to,label,o={})=>window.HSE_FIGURE_KIT.angleMark({v,from,to,label,font:13,...o});
  /* 각 밖에 쓰는 숫자: 호 위의 지정한 방향까지 가는 이음선으로 잇는다 */
  const outside=(v,from,to,label,labelAt,pick,r=17)=>{const e=at(v,pick,r),dx=e[0]-labelAt[0],dy=e[1]-labelAt[1],len=Math.hypot(dx,dy),cut=Math.min(len*.6,13);return mark(v,from,to,label,{r,labelAt})+`<path d='M${(labelAt[0]+dx/len*cut).toFixed(1)} ${(labelAt[1]+dy/len*cut).toFixed(1)}L${e[0]} ${e[1]}' fill='none' stroke='#222' stroke-width='.7'/>`;};
  /* 원본의 회색 칠(흑백 인쇄용 연한 회색). 선은 따로 그린다. */
  const shade=(...pts)=>`<path d='${pts.map((p,i)=>`${i?"L":"M"}${p[0]} ${p[1]}`).join("")}Z' fill='#e3e3e3' stroke='none'/>`;
  const data=[
    {n:41,name:"삼각형 안에서 표시된 세 각의 합",page:92,keyPage:27,tidy:false,variants:[{a:70,b:60},{a:68,b:55},{a:72,b:50},{a:65,b:65}],make:({a,b})=>{
      const A=[40,210],F=[180,210],C=[310,210],t=140*Math.sin(b*D2R)/Math.sin((a+b)*D2R),B=at(A,a,t),P=[Math.round((A[0]+(B[0]-A[0])*.38)*10)/10,Math.round((A[1]+(B[1]-A[1])*.38)*10)/10],sum=360-2*a-b;
      const body=`<g fill='none' stroke='#222' stroke-width='1.3'><line x1='${A[0]}' y1='${A[1]}' x2='${C[0]}' y2='${C[1]}'/><path d='M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${F[0]} ${F[1]}'/><line x1='${P[0]}' y1='${P[1]}' x2='${C[0]}' y2='${C[1]}'/></g>`
        +mark(A,0,a,`${a}°`,{r:12})+mark(F,180-b,180,`${b}°`,{r:12})+mark(B,dirOf(B,A),dirOf(B,F),"㉠",{r:14})+mark(P,dirOf(P,A),dirOf(P,C),"㉡",{r:11})+mark(C,dirOf(C,P),180,"㉢",{r:22,mode:"inside"});
      return {prompt:`㉠, ㉡, ㉢의 각도의 합을 구하여라.<br>${figure(340,250,`삼각형 안의 한 변 위 점에서 오른쪽 끝까지 선분을 그은 그림. 밑각은 ${a}도와 ${b}도`,body)}`,answer:`${sum}°`,solution:`㉠이 있는 삼각형의 두 밑각은 ${a}°와 ${b}°이므로 ㉠=180°−${a}°−${b}°=${180-a-b}°입니다. ㉡과 ㉢이 있는 삼각형의 남은 한 각은 ${a}°이므로 ㉡+㉢=180°−${a}°=${180-a}°입니다. 따라서 ㉠+㉡+㉢=${180-a-b}°+${180-a}°=${sum}°입니다.`};}},
    {n:42,name:"직사각형의 평행한 변으로 각 구하기",page:92,keyPage:27,tidy:false,variants:[{atP:50,atCorner:35},{atP:55,atCorner:30},{atP:48,atCorner:33},{atP:60,atCorner:45}],make:({atP,atCorner})=>{
      /* 원본 92쪽 42번: 회색 직사각형 ㄱㄴㄷㄹ, 왼쪽 변의 점 ㅁ. 호는 각 ㄱㄹㅁ(글자 없음)·50°·35°. */
      const theta=atP-atCorner,low=100*Math.tan(atCorner*D2R),high=low+100*Math.tan(theta*D2R),K=window.HSE_FIGURE_KIT;
      const f=frame({a:[0,high],b:[0,0],c:[100,0],d:[100,high],m:[0,low]},280,[30,22,30,22]),{a,b,c,d,m}=f;
      const body=shade(a,b,c,d)+ln(a,b,c,d,a)+ln(d,m,c)
        +mark(d,180,dirOf(d,m),"",{r:48})+mark(m,dirOf(m,c),dirOf(m,d),`${atP}°`,{r:20})+mark(c,180-atCorner,180,`${atCorner}°`,{r:28})
        +K.pointLabel(a,135,"ㄱ")+K.pointLabel(b,225,"ㄴ")+K.pointLabel(c,315,"ㄷ")+K.pointLabel(d,45,"ㄹ")+K.pointLabel(m,180,"ㅁ");
      return {prompt:`다음 그림과 같이 직사각형 안에 삼각형 ㅁㄷㄹ을 그렸다. 각 ㄱㄹㅁ의 크기는 몇 도인가?<br>${figure(280,f.height,`직사각형 ㄱㄴㄷㄹ의 변 ㄱㄴ 위의 점 ㅁ을 꼭짓점 ㄷ, ㄹ과 이은 그림. 각 ㄹㅁㄷ은 ${atP}도, 각 ㄴㄷㅁ은 ${atCorner}도`,body)}`,answer:`${theta}°`,solution:`직사각형의 한 각은 90°이므로 삼각형 ㅁㄴㄷ에서 각 ㄴㅁㄷ은 180°−90°−${atCorner}°=${90-atCorner}°입니다. 선분 ㄱㄴ은 곧은 선이므로 각 ㄱㅁㄹ은 180°−${90-atCorner}°−${atP}°=${90+atCorner-atP}°입니다. 따라서 삼각형 ㄱㅁㄹ에서 각 ㄱㄹㅁ은 180°−90°−${90+atCorner-atP}°=${theta}°입니다.`};}},
    {n:43,name:"삼각형의 두 각의 합 구하기",page:92,keyPage:27,tidy:false,variants:[{left:53,right:38},{left:50,right:40},{left:52,right:33},{left:60,right:35}],make:({left,right})=>{
      const V0=[0,0],P0=go(V0,180-left,255),Q0=meet(V0,right,P0,4),f=frame({V:V0,P:P0,Q:Q0,l:[-165,0],r:[313,0]},320,[10,12,10,14]),{V,P,Q,l,r}=f;
      const body=`<path d='M${P[0]} ${P[1]}L${V[0]} ${V[1]}L${Q[0]} ${Q[1]}Z' fill='#e3e3e3' stroke='none'/>`+ln(l,r)+`<path d='M${P[0]} ${P[1]}L${V[0]} ${V[1]}L${Q[0]} ${Q[1]}Z' fill='none' stroke='#222' stroke-width='1.3' stroke-linejoin='round'/>`
        +mark(V,180-left,180,`${left}°`,{r:17})+mark(V,0,right,`${right}°`,{r:20})+mark(P,dirOf(P,V),dirOf(P,Q),"㉠",{r:14})+mark(Q,dirOf(Q,P),dirOf(Q,V),"㉡",{r:22});
      return {prompt:`다음 도형에서 ㉠과 ㉡의 합을 구하여라.<br>${figure(320,f.height,`곧은 선 위에 한 꼭짓점이 놓인 삼각형. 선과 삼각형 사이의 각은 ${left}도와 ${right}도이고 위의 두 각이 ㉠, ㉡`,body)}`,answer:`${left+right}°`,solution:`곧은 선 위의 꼭짓점에서 삼각형의 안쪽 각은 180°−${left}°−${right}°=${180-left-right}°입니다. 삼각형의 세 각의 합은 180°이므로 ㉠+㉡=180°−${180-left-right}°=${left+right}°입니다.`};}},
    {n:44,name:"삼각형의 외각으로 꼭짓점 각 구하기",page:92,keyPage:27,tidy:false,variants:[{left:120,right:130},{left:110,right:130},{left:125,right:140},{left:135,right:145}],make:({left,right})=>{
      /* 원본 92쪽 44번: 회색 삼각형, 밑변을 양쪽으로 늘인 선. 호는 두 바깥각과 ㉠. */
      const answer=left+right-180,a0=[0,0],c0=[100,0];
      const f=frame({a:meet(a0,180-left,c0,right),b:a0,c:c0,l:[-32,0],r:[132,0]},320,[8,12,8,14]),{a,b,c,l,r}=f;
      const body=shade(a,b,c)+ln(l,r)+ln(b,a,c)
        +mark(b,180-left,180,`${left}°`,{r:18})+mark(c,0,right,`${right}°`,{r:18})+mark(a,dirOf(a,b),dirOf(a,c),"㉠",{r:17});
      return {prompt:`삼각형에서 ㉠의 각도를 구하여라.<br>${figure(320,f.height,`삼각형의 밑변을 양쪽으로 늘이고 바깥각 ${left}도와 ${right}도, 위 꼭짓점의 각 ㉠을 표시한 그림`,body)}`,answer:`${answer}°`,solution:`왼쪽 밑각은 바깥각 ${left}°와 한 직선에 있으므로 180°−${left}°=${180-left}°입니다. 오른쪽 밑각은 180°−${right}°=${180-right}°입니다. 삼각형의 세 각의 합에서 두 밑각을 빼면 ㉠=180°−(${180-left}°+${180-right}°)=${answer}°입니다.`};}}
  ];
  data.push({
    n:45,name:"각의 이등분선과 수선이 이루는 각",page:92,keyPage:27,tidy:false,
    variants:[{apex:89,left:48},{apex:90,left:48},{apex:88,left:50},{apex:92,left:50}],
    make:({apex,left})=>{
      const right=180-apex-left,half=left/2,angleTop=90-right,angleCross=90-half,answer=Math.abs(angleTop-angleCross),base=482;
      const N0=[0,0],E0=[base,0],G0=meet(N0,left,E0,180-right),R0=[G0[0],0],M0=meet(N0,half,E0,180-right);
      const f=frame({N:N0,E:E0,G:G0,R:R0,M:M0},320,[48,22,22,22]),{N,E,G,R,M}=f;
      const X=[G[0],Math.round((N[1]-(G[0]-N[0])*Math.tan(half*D2R))*10)/10],K=window.HSE_FIGURE_KIT;
      const body=ln(N,E,G,N)+ln(G,R)+ln(N,M)+K.rightMark({v:R,a:90,b:180,size:10})
        +outside(G,dirOf(G,N),dirOf(G,E),`${apex}°`,[G[0]-42,G[1]+12],dirOf(G,N)+18,19)
        +outside(N,0,left,`${left}°`,[N[0]-6,N[1]-46],left-5,40)
        +mark(N,0,half,"",{r:24})+mark(N,half,left,"",{r:21})+dot(at(N,half/2,31),1.5)+dot(at(N,half*1.5,31),1.5)
        +K.pointLabel(G,90,"ㄱ")+K.pointLabel(N,205,"ㄴ")+K.pointLabel(E,-25,"ㄷ")+K.pointLabel(R,270,"ㄹ")+K.pointLabel(M,45,"ㅁ")+K.pointLabel(X,140,"ㅂ");
      return {
        prompt:`다음 그림에서 각 ㄱㄴㅁ과 각 ㅁㄴㄷ의 크기가 같다. 각 ㄹㄱㄷ과 각 ㄴㅂㄹ의 크기의 차를 구하여라.<br>${figure(320,f.height,`각 ㄴㄱㄷ이 ${apex}도, 각 ㄱㄴㄷ이 ${left}도인 삼각형에 점 ㄱ에서 내린 수선 ㄱㄹ과 각 ㄴ의 이등분선 ㄴㅁ이 점 ㅂ에서 만나는 그림`,body)}`,
        answer:`${answer}°`,
        solution:`삼각형 ㄱㄴㄷ에서 각 ㄱㄷㄴ=180°−${apex}°−${left}°=${right}°입니다. 삼각형 ㄱㄹㄷ에서 각 ㄹ은 직각이므로 각 ㄹㄱㄷ=90°−${right}°=${angleTop}°입니다. 각 ㄱㄴㄷ을 똑같이 둘로 나누면 각 ㅁㄴㄷ=${left}°÷2=${half}°입니다. 삼각형 ㅂㄴㄹ에서 각 ㄴㅂㄹ=90°−${half}°=${angleCross}°입니다. 따라서 두 각의 차는 ${angleCross}°−${angleTop}°=${answer}°입니다.`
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
    n:47,name:"두 각의 삼등분선이 만날 때의 각",page:92,keyPage:27,tidy:false,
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
      const B=lineHit(D,rightTwo,G,edgeLeft),S=lineHit(D,rightOne,G,edgeLeft);
      const O=lineHit(N,leftTwo,D,rightTwo),J=lineHit(N,leftOne,D,rightOne);
      const angleO=180-2*(leftAngle+rightAngle)/3,angleJ=180-(leftAngle+rightAngle)/3;
      return {
        prompt:`선분 ㄴㄹ, 선분 ㄴㅁ은 각 ㄱㄴㄷ을 삼등분한 선이고, 선분 ㄷㅂ, 선분 ㄷㅅ은 각 ㄱㄷㄴ을 삼등분한 선이다. 각 ㄴㄱㄷ의 크기가 ${top}°일 때, 각 ㄴㅇㄷ과 각 ㄴㅈㄷ의 크기를 각각 구하여라.<br><svg viewBox='0 0 340 260' role='img' aria-label='꼭짓각 ${top}도인 삼각형의 양 밑각을 각각 삼등분한 선 네 개가 그려지고 두 교점 ㅇ과 ㅈ을 표시한 그림' style='display:block;width:min(100%,340px);height:auto;margin:8px auto'><g fill='none' stroke='#222' stroke-width='1.45'><path d='M${N.x} ${N.y}L${G.x} ${G.y}L${D.x} ${D.y}Z'/><line x1='${N.x}' y1='${N.y}' x2='${L.x}' y2='${L.y}'/><line x1='${N.x}' y1='${N.y}' x2='${M.x}' y2='${M.y}'/><line x1='${D.x}' y1='${D.y}' x2='${B.x}' y2='${B.y}'/><line x1='${D.x}' y1='${D.y}' x2='${S.x}' y2='${S.y}'/></g>${[leftAngle/6,leftAngle/2,leftAngle*5/6].map(a=>cross3(at([N.x,N.y],a,36))).join('')}${[rightAngle/6,rightAngle/2,rightAngle*5/6].map(a=>dot(at([D.x,D.y],180-a,32))).join('')}<circle cx='${O.x}' cy='${O.y}' r='2.2' fill='#222'/><circle cx='${J.x}' cy='${J.y}' r='2.2' fill='#222'/><text x='${G.x-4}' y='${G.y-8}' font-size='11'>ㄱ</text><text x='${N.x-12}' y='${N.y+14}' font-size='11'>ㄴ</text><text x='${D.x+3}' y='${D.y+14}' font-size='11'>ㄷ</text><text x='${M.x+6}' y='${M.y}' font-size='11'>ㄹ</text><text x='${L.x+6}' y='${L.y+3}' font-size='11'>ㅁ</text><text x='${B.x-15}' y='${B.y+1}' font-size='11'>ㅂ</text><text x='${S.x-15}' y='${S.y+2}' font-size='11'>ㅅ</text><text x='${O.x-4}' y='${O.y-9}' font-size='11'>ㅇ</text><text x='${J.x-4}' y='${J.y-8}' font-size='11'>ㅈ</text></svg>`,
        answer:`∠ㄴㅇㄷ ${angleO}°, ∠ㄴㅈㄷ ${angleJ}°`,
        solution:`삼각형의 두 밑각의 합은 180°−${top}°=${180-top}°입니다. 각 ㄴㅇㄷ은 두 밑각의 각각 3분의 2씩을 합친 각이므로 180°−2×(${180-top}°÷3)=${angleO}°입니다. 각 ㄴㅈㄷ은 두 밑각의 각각 3분의 1씩을 합친 각이므로 180°−(${180-top}°÷3)=${angleJ}°입니다.`
      };
    }
  });
  data.push({
    n:48,name:"여러 직선이 이루는 두 각의 합",page:92,keyPage:27,tidy:false,
    variants:[
      {a:100,b:24,c:53,d:65},
      {a:99,b:25,c:52,d:64},
      {a:101,b:23,c:54,d:65},
      {a:98,b:26,c:49,d:66}
    ],
    make:({a,b,c,d})=>{
      /* 원본 92쪽 48번: 위 직선과 두 비스듬한 직선. 가=40°로 그린다(두 안쪽 각의 합은 a+b). */
      const ga=40,angleA=180-c-ga,angleB=180-a-b,angleC=a+b-angleA,sum=360-a-b-c-d;
      const A0=[0,0],B0=go(A0,180+ga,245),C0=go(A0,360-c,245*Math.sin(angleB*D2R)/Math.sin(angleC*D2R));
      const upB=ga+a,downB=upB-180,qDir=toward(C0,B0)+d,pDir=qDir-180;
      const f=frame({A:A0,B:B0,C:C0,t0:[-338,0],t1:[255,0],u:go(B0,upB,160),v:go(B0,downB,210),p:go(C0,pDir,125),q:go(C0,qDir,150)},330,[8,12,8,10]);
      const {A,B,C,t0,t1,u,v,p,q}=f;
      const body=ln(t0,t1)+ln(A,B,C,A)+ln(u,v)+ln(p,q)
        +mark(A,180,dirOf(A,B),"가",{r:17,font:14})+mark(A,dirOf(A,C),360,`${c}°`,{r:17})
        +mark(B,dirOf(B,A),dirOf(B,u),`${a}°`,{r:15})+mark(B,dirOf(B,v),dirOf(B,C),`${b}°`,{r:30})
        +mark(C,dirOf(C,p),dirOf(C,A),"나",{r:15,font:14})+mark(C,dirOf(C,B),dirOf(C,q),`${d}°`,{r:16});
      return {
        prompt:`다음 그림에서 가와 나의 합은 몇 도인가?<br>${figure(330,f.height,`삼각형의 세 꼭짓점을 지나는 직선 세 개. 각 ${a}도, ${b}도, ${c}도, ${d}도와 가, 나가 표시된 그림`,body)}`,
        answer:`${sum}°`,
        solution:`왼쪽 꼭짓점에서 삼각형의 안쪽 각은 180°−${a}°−${b}°=${angleB}°이므로 나머지 두 안쪽 각의 합은 180°−${angleB}°=${a+b}°입니다. 위쪽 직선에서 180°−${c}°=${180-c}°이므로 가와 위 꼭짓점의 안쪽 각의 합은 ${180-c}°입니다. 오른쪽 직선에서 180°−${d}°=${180-d}°이므로 나와 오른쪽 꼭짓점의 안쪽 각의 합은 ${180-d}°입니다. 따라서 가+나=${180-c}°+${180-d}°−${a+b}°=${sum}°입니다.`
      };
    }
  });
  data.push({
    n:50,name:"두 각의 이등분선이 만든 각의 합",page:93,keyPage:28,tidy:false,
    variants:[{top:74},{top:70},{top:78},{top:82}],
    make:({top})=>{
      /* 원본 93쪽 50번: 회색 삼각형, 각 ㄴ은 × 두 개, 각 ㄷ은 ● 두 개. 호는 ㄱ·ㄹ·ㅁ. */
      const left=42,right=180-left-top,sum=90+3*top/2,N0=[0,0],D0=[100,0],G0=meet(N0,left,D0,180-right),K=window.HSE_FIGURE_KIT;
      const f=frame({N:N0,D:D0,G:G0,M:meet(N0,left/2,D0,180-right),R:meet(D0,180-right/2,N0,left)},300,[26,24,26,24]),{N,D,G,M,R}=f;
      const body=shade(N,G,D)+ln(N,G,D,N)+ln(N,M)+ln(D,R)
        +mark(G,dirOf(G,N),dirOf(G,D),`${top}°`,{r:17})+mark(R,dirOf(R,N),dirOf(R,D),"",{r:12})+mark(M,dirOf(M,N),dirOf(M,D),"",{r:12})
        +cross3(at(N,left/4,48))+cross3(at(N,left*3/4,48))+dot(at(D,180-right/4,34),2.2)+dot(at(D,180-right*3/4,34),2.2)
        +K.pointLabel(G,90,"ㄱ")+K.pointLabel(N,225,"ㄴ")+K.pointLabel(D,315,"ㄷ")+K.pointLabel(R,140,"ㄹ")+K.pointLabel(M,30,"ㅁ");
      return {
        prompt:`다음 그림에서 선분 ㄴㅁ, 선분 ㄷㄹ은 각각 각 ㄹㄴㄷ, 각 ㄴㄷㅁ을 이등분한 선이다. 각 ㄹㄱㅁ이 ${top}°일 때, 각 ㄴㄹㄷ과 각 ㄴㅁㄷ의 크기의 합을 구하여라.<br>${figure(300,f.height,`꼭짓각 ${top}도인 삼각형에서 두 밑각의 이등분선이 마주 보는 변의 점 ㅁ, ㄹ과 만나는 그림`,body)}`,
        answer:`${sum}°`,
        solution:`삼각형 ㄱㄴㄷ에서 × 두 개와 ● 두 개의 합은 180°−${top}°=${180-top}°이므로, × 한 개와 ● 한 개의 합은 ${180-top}°÷2=${(180-top)/2}°입니다. 각 ㄴㄹㄷ과 각 ㄴㅁㄷ의 합은 두 삼각형의 각의 합에서 × 세 개와 ● 세 개를 뺀 것과 같으므로 360°−${(180-top)/2}°×3=${sum}°입니다.`
      };
    }
  });
  data.push({
    n:49,name:"두 밑각의 이등분선이 만나는 각",page:93,keyPage:28,publisherKeyVerified:false,tidy:false,
    reviewReason:"최신 본책 p.93의 49번은 꼭짓각 78°인 삼각형의 두 밑각 이등분선이 만나는 각을 묻는다. 답지 PDF p.28의 49번은 75°와 각의 차 조건을 사용한 다른 그림이며 128°로 기재되어 있어 이 원문에는 적용하지 않았다. 본책 조건에서 독립 계산한 129°로 연결하고 출판사 답 확인은 false로 남긴다.",
    variants:[{top:78},{top:72},{top:84},{top:90}],
    make:({top})=>{
      /* 원본 93쪽 49번: 이등분선은 만나는 점 ㅇ에서 끝난다. 각 ㄴ은 × 두 개, 각 ㄷ은 ○ 두 개. */
      const left=(180-top)/2+1,right=180-top-left,answer=90+top/2,N0=[0,0],E0=[406,0];
      const f=frame({N:N0,E:E0,G:meet(N0,left,E0,180-right),O:meet(N0,left/2,E0,180-right/2)},300,[24,22,24,22]),{N,E,G,O}=f,K=window.HSE_FIGURE_KIT;
      const body=ln(N,E,G,N)+ln(N,O,E)
        +mark(G,dirOf(G,N),dirOf(G,E),`${top}°`,{r:15})
        +mark(O,dirOf(O,N),dirOf(O,E),"㉠",{r:14,font:14})
        +cross3(at(N,left/4,38))+cross3(at(N,left*3/4,38))+ring(at(E,180-right/4,38))+ring(at(E,180-right*3/4,38))
        +K.pointLabel(G,90,"ㄱ")+K.pointLabel(N,205,"ㄴ")+K.pointLabel(E,-25,"ㄷ")+K.pointLabel(O,90,"ㅇ");
      return {
        prompt:`다음 그림에서 각 ㄱㄴㅇ과 각 ㅇㄴㄷ의 크기가 같고, 각 ㄱㄷㅇ과 각 ㅇㄷㄴ의 크기도 같다. 각 ㉠의 크기를 구하여라.<br>${figure(300,f.height,`각 ㄴㄱㄷ이 ${top}도인 삼각형 안에서 두 밑각의 이등분선이 점 ㅇ에서 만나는 그림`,body)}`,
        answer:`${answer}°`,
        solution:`삼각형 ㄱㄴㄷ에서 각 ㄱ은 ${top}°이므로 두 밑각의 합은 180°−${top}°=${180-top}°입니다. ㄴㅇ은 각 ㄴ을, ㄷㅇ은 각 ㄷ을 이등분하므로 삼각형 ㄴㅇㄷ의 두 밑각의 합은 ${180-top}°÷2=${(180-top)/2}°입니다. 따라서 ㉠=180°−${(180-top)/2}°=${answer}°입니다.`
      };
    }
  });
  data.push({
    n:51,name:"삼각형 두 개가 만나는 각",page:93,keyPage:28,tidy:false,
    variants:[{top:65,left:65,small:30},{top:62,left:66,small:30},{top:68,left:64,small:30},{top:70,left:63,small:30}],
    make:({top,left,small})=>{
      /* 원본 93쪽 51번: 점 이름 없음. 밑변 위의 점에서 올린 선과 오른쪽 변은 30°, 30°의 삼각형. */
      const answer=top+left-60,N0=[0,0],D0=[100,0],E0=[42,0];
      const f=frame({N:N0,D:D0,E:E0,G:meet(N0,left,D0,top+left),T:meet(E0,small,D0,60)},300,[12,12,12,16]),{N,D,E,G,T}=f;
      const body=ln(N,G,D,N)+ln(E,T,D)
        +mark(N,0,left,`${left}°`,{r:16})+mark(G,dirOf(G,N),dirOf(G,D),`${top}°`,{r:16})+mark(E,0,small,`${small}°`,{r:28})
        +mark(T,dirOf(T,E),dirOf(T,D),`${small}°`,{r:24})+mark(D,dirOf(D,T),dirOf(D,G),"㉠",{r:15});
      return {
        prompt:`다음 그림에서 각 ㉠의 크기를 구하여라.<br>${figure(300,f.height,`각이 ${left}도, ${top}도인 삼각형과 두 각이 ${small}도인 삼각형이 겹친 그림`,body)}`,
        answer:`${answer}°`,
        solution:`${left}°와 ${top}°가 있는 삼각형의 남은 한 각은 180°−${left}°−${top}°=${180-left-top}°입니다. ${small}°가 두 개 있는 삼각형의 남은 한 각은 180°−${small}°−${small}°=${180-2*small}°입니다. 따라서 ㉠=${180-2*small}°−${180-left-top}°=${answer}°입니다.`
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
    n:54,name:"별 모양에서 교차한 각 구하기",page:93,keyPage:28,tidy:false,
    variants:[{left:39,right:43,bottom:42,cross:108},{left:38,right:42,bottom:40,cross:106},{left:40,right:44,bottom:44,cross:110},{left:37,right:41,bottom:40,cross:107}],
    make:({left,right,bottom,cross})=>{
      /* 원본 93쪽 54번: 밑 선분이 10° 기운 별. 42°·108°는 도형 밖에 쓰고 이음선으로 잇는다. */
      const tilt=10,target=180+left+right-cross-bottom,L0=[0,0],R0=go(L0,tilt,468),U0=go(L0,tilt+left,586),T0=go(R0,180+tilt-right,524);
      const toU=tilt-right+cross,toT=toU+bottom,B0=meet(U0,toU,T0,toT);
      const f=frame({L:L0,R:R0,U:U0,T:T0,B:B0},300,[12,10,24,12]),{L,R,U,T,B}=f;
      const screenMeet=(a,b,c,d)=>{const flip=p=>[p[0],-p[1]],h=meet(flip(a),toward(flip(a),flip(b)),flip(c),toward(flip(c),flip(d)));return [Math.round(h[0]*10)/10,Math.round(-h[1]*10)/10];};
      const X=screenMeet(T,R,U,B),Z=screenMeet(L,U,T,B);
      const body=ln(L,U,B,T,R,L)
        +mark(L,tilt,tilt+left,`${left}°`,{r:18})+mark(R,180+tilt-right,180+tilt,`${right}°`,{r:18})
        +outside(B,toU,toT,`${bottom}°`,[B[0]+36,B[1]-14],(toU+toT)/2,17)
        +outside(X,180+tilt-right,180+toU,`${cross}°`,[X[0]+40,X[1]-32],180+tilt-right+30,15)
        +mark(Z,180+toT,360+tilt+left,"㉠",{r:15,font:14});
      return {
        prompt:`다음 도형에서 ㉠은 몇 도인지 구하여라.<br>${figure(300,f.height,`다섯 선분으로 그린 별 모양에서 ${left}도, ${right}도, ${bottom}도, ${cross}도와 ㉠이 표시된 그림`,body)}`,
        answer:`${target}°`,
        solution:`${left}°와 ${right}°를 밑각으로 하는 큰 삼각형에서 남은 각은 180°−${left}°−${right}°=${180-left-right}°입니다. 가운데에 생긴 사각형의 네 각은 ${180-left-right}°, ${cross}°, ${bottom}°, ㉠이고 합이 360°이므로 ㉠=360°−${180-left-right}°−${cross}°−${bottom}°=${target}°입니다.`
      };
    }
  });
  data.push({n:55,name:"이등변삼각형과 사각형의 각 구하기",page:93,keyPage:28,tidy:false,variants:[{bottom:70,corner:84,apex:62},{bottom:68,corner:82,apex:64},{bottom:72,corner:86,apex:60},{bottom:74,corner:80,apex:66}],make:({bottom,corner,apex})=>{
    /* 원본 93쪽 55번: 회색 도형, 변 ㄱㄹ은 오른쪽이 조금 낮다. 호는 ㄱ·70°·84°·62°. */
    const base=(180-apex)/2,atM=180-base,answer=270-bottom-corner-apex/2,tilt=-2.7,G0=[0,0],M0=go(G0,tilt,160),D0=go(M0,tilt-base,110),R0=go(M0,tilt,110/(2*Math.cos(base*D2R))),K=window.HSE_FIGURE_KIT;
    const f=frame({G:G0,M:M0,D:D0,R:R0,N:meet(D0,tilt+180-base+corner,G0,tilt-answer)},320,[24,22,24,24]),{G,M,D,R,N}=f;
    const body=shade(G,N,D,R)+ln(G,N,D,R,G)+ln(M,D)
      +mark(G,dirOf(G,N),dirOf(G,M),"",{r:17})+mark(N,dirOf(N,D),dirOf(N,G),`${bottom}°`,{r:20})
      +mark(D,dirOf(D,M),dirOf(D,N),`${corner}°`,{r:18})+mark(R,dirOf(R,M),dirOf(R,D),`${apex}°`,{r:18})
      +K.pointLabel(G,135,"ㄱ")+K.pointLabel(M,100,"ㅁ")+K.pointLabel(R,15,"ㄹ")+K.pointLabel(D,320,"ㄷ")+K.pointLabel(N,250,"ㄴ");
    return {prompt:`각 ㄹㅁㄷ과 각 ㄹㄷㅁ의 크기가 같을 때, 각 ㄴㄱㅁ의 크기를 구하여라.<br>${figure(320,f.height,`사각형 ㄱㄴㄷㅁ과 삼각형 ㅁㄷㄹ이 이어진 도형. 각 ㄱㄴㄷ ${bottom}도, 각 ㄴㄷㅁ ${corner}도, 각 ㅁㄹㄷ ${apex}도`,body)}`,answer:`${answer}°`,solution:`삼각형 ㅁㄹㄷ에서 밑각은 각각 (180°−${apex}°)÷2=${base}°입니다. 따라서 사각형의 각 ㄱㅁㄷ은 180°−${base}°=${atM}°입니다. 사각형 내각의 합은 360°이므로 각 ㄴㄱㅁ=360°−${bottom}°−${corner}°−${atM}°=${answer}°입니다.`};
  }});
  data.push({n:56,name:"사각형의 두 각 이등분선이 만나는 각",page:93,keyPage:28,tidy:false,variants:[{left:78,right:68},{left:76,right:66},{left:80,right:70},{left:74,right:64}],make:({left,right})=>{
    /* 원본 93쪽 56번: ㄱ은 낮은 왼쪽 꼭짓점, ㄹ은 위 꼭짓점, ㅁ은 밑변 가까운 안쪽 점. 각 ㄱ은 ● 두 개, 각 ㄹ은 × 두 개. */
    const answer=(left+right)/2,upper=360-left-right,N0=[0,0],D0=[595,0],G0=go(N0,left,215),R0=go(D0,180-right,578),K=window.HSE_FIGURE_KIT;
    const half=(p,from,to)=>((toward(p,to)-toward(p,from))+360)%360/2,gHalf=half(G0,N0,R0),rHalf=half(R0,G0,D0);
    const f=frame({N:N0,D:D0,G:G0,R:R0,M:meet(G0,toward(G0,N0)+gHalf,R0,toward(R0,G0)+rHalf)},300,[28,24,28,24]),{N,D,G,R,M}=f;
    const g1=dirOf(G,N),g2=dirOf(G,M),r1=dirOf(R,G),r2=dirOf(R,M);
    const body=ln(N,D,R,G,N)+ln(G,M,R)
      +mark(N,0,left,`${left}°`,{r:18})+mark(D,180-right,180,`${right}°`,{r:18})+mark(M,dirOf(M,R),dirOf(M,G),"",{r:16})
      +dot(at(G,g1+gHalf/2,17))+dot(at(G,g2+gHalf/2,19))+cross3(at(R,r1+rHalf/2,36),2.4)+cross3(at(R,r2+rHalf/2,36),2.4)
      +K.pointLabel(G,170,"ㄱ")+K.pointLabel(N,215,"ㄴ")+K.pointLabel(D,325,"ㄷ")+K.pointLabel(R,90,"ㄹ")+K.pointLabel(M,270,"ㅁ");
    return {prompt:`그림에서 (각 ㄴㄱㅁ)=(각 ㅁㄱㄹ)이고, (각 ㄱㄹㅁ)=(각 ㅁㄹㄷ)이다. 각 ㄱㅁㄹ의 크기는 몇 도인가?<br>${figure(300,f.height,`사각형 ㄱㄴㄷㄹ의 각 ㄱ과 각 ㄹ의 이등분선이 안쪽의 점 ㅁ에서 만나는 도형. 각 ㄴ ${left}도, 각 ㄷ ${right}도`,body)}`,answer:`${answer}°`,solution:`사각형의 네 각의 합은 360°이므로 각 ㄴㄱㄹ과 각 ㄱㄹㄷ의 합은 360°−${left}°−${right}°=${upper}°입니다. 삼각형 ㄱㅁㄹ에 있는 두 각의 합은 그 절반이므로 ${upper}°÷2=${upper/2}°입니다. 따라서 각 ㄱㅁㄹ=180°−${upper/2}°=${answer}°입니다.`};
  }});
  data.push({n:57,name:"이어 붙인 도형의 각의 합",page:94,keyPage:29,tidy:false,variants:[{near:15,far:170},{near:14,far:169},{near:16,far:170},{near:13,far:172}],make:({near,far})=>{
    /* 원본 94쪽 57번: 사각형의 오른쪽 변은 비스듬한 선에서 끝나고, 왼쪽 변만 아래 직선까지 내려간다. */
    const trianglePair=90+near,sideAngle=far-90,answer=trianglePair+2*sideAngle,slant=180-far,drop=578*Math.tan(slant*D2R),K=window.HSE_FIGURE_KIT;
    const A0=[-240*Math.tan(near*D2R),240],B0=[-157,0],f=frame({A:A0,B:B0,P:[0,0],TL:[0,242],TR:[333,242],Z:[333,-333*Math.tan(slant*D2R)],BL:[0,-drop],E:[578,-drop],X:[683,-drop],
      la:[A0[0]-90,A0[1]-22],lb:[B0[0]-22,95],lf:[88,138],ld:[108,-62]},360,[12,12,6,12]),{A,B,P,TL,TR,Z,BL,E,X,la,lb,lf,ld}=f;
    const body=ln(A,B,P,A)+ln(P,TL,TR,Z)+ln(P,BL,X)+ln(P,E)
      +K.rightMark({v:TL,a:0,b:270,size:10})+K.rightMark({v:TR,a:180,b:270,size:10})+K.rightMark({v:P,a:180,b:270,size:9})+K.rightMark({v:BL,a:0,b:90,size:9})
      +mark(A,dirOf(A,B),dirOf(A,P),"㉠",{r:19,labelAt:la,leader:true})+mark(B,0,dirOf(B,A),"㉡",{r:17,labelAt:lb,leader:true})
      +mark(P,90,90+near,`${near}°`,{r:38,labelAt:lf,leader:true})+mark(P,270,dirOf(P,E),"㉣",{r:15,labelAt:ld,leader:true})
      +mark(Z,90,dirOf(Z,P),"㉢",{r:17})+mark(E,0,far,`${far}°`,{r:14});
    return {prompt:`도형에서 ㉠, ㉡, ㉢, ㉣의 합은 몇 도인지 구하여라.<br>${figure(360,f.height,`왼쪽 삼각형과 직각이 있는 사각형, 아래 직선이 비스듬한 선분으로 이어진 그림. ${near}도와 ${far}도 표시`,body)}`,answer:`${answer}°`,solution:`삼각형의 오른쪽 아래 각은 90°−${near}°=${90-near}°이므로 ㉠+㉡=180°−${90-near}°=${trianglePair}°입니다. 비스듬한 선과 아래 직선이 이루는 작은 각은 180°−${far}°=${slant}°입니다. 직각삼각형에서 ㉢과 ㉣은 각각 90°−${slant}°=${sideAngle}°입니다. 따라서 ㉠+㉡+㉢+㉣=${trianglePair}°+${sideAngle}°+${sideAngle}°=${answer}°입니다.`};
  }});
  data.push({n:58,name:"같은 각 표시로 구하는 각의 합",page:94,keyPage:29,tidy:false,variants:[{known:76},{known:74},{known:78},{known:80}],make:({known})=>{
    /* 원본 94쪽 58번: 직각 꼭짓점과 마주 보지 않는 두 꼭짓점을 각각 곧은 직선이 지난다. */
    const answer=(90+known)/2,corner=(270-known)/2,half=(180-corner)/2,O0=[0,0],P0=go(O0,72,242),Q0=go(O0,-18,240),S0=meet(P0,252+corner,Q0,162-corner);
    const upP=toward(P0,S0)+half,upQ=toward(Q0,S0)-half;
    const f=frame({O:O0,P:P0,S:S0,Q:Q0,u:go(P0,upP+180,205),v:go(P0,upP,200),p:go(Q0,upQ+180,205),q:go(Q0,upQ,240)},300,[10,10,10,10]);
    const {O,P,S,Q,u,v,p,q}=f,K=window.HSE_FIGURE_KIT;
    const body=ln(O,P,S,Q,O)+ln(u,v)+ln(p,q)+K.rightMark({v:O,a:72,b:-18,size:11})
      +mark(P,dirOf(P,u),dirOf(P,O),"㉠",{r:23})+mark(P,dirOf(P,S),dirOf(P,v),"㉡",{r:23})
      +mark(Q,dirOf(Q,O),dirOf(Q,p),"㉢",{r:23})+mark(Q,dirOf(Q,q),dirOf(Q,S),"㉣",{r:23})
      +mark(S,dirOf(S,P),dirOf(S,Q),`${known}°`,{r:17});
    return {prompt:`다음 그림에서 ㉠과 ㉡의 크기가 같고 ㉢과 ㉣의 크기가 같다. ㉠과 ㉢의 크기의 합을 구하여라.<br>${figure(300,f.height,`직각과 ${known}도가 표시된 사각형의 두 꼭짓점을 각각 곧은 직선이 지나는 그림`,body)}`,answer:`${answer}°`,solution:`사각형의 네 각의 합은 360°이므로 직선이 지나는 두 꼭짓점의 안쪽 각의 합은 360°−90°−${known}°=${270-known}°입니다. 두 꼭짓점은 각각 곧은 직선 위에 있으므로 ㉠+㉡+㉢+㉣=180°×2−${270-known}°=${90+known}°입니다. ㉠=㉡, ㉢=㉣이므로 ㉠+㉢=${90+known}°÷2=${answer}°입니다.`};
  }});
  data.push({n:60,name:"오목 육각형의 두 각의 합",page:94,keyPage:29,tidy:false,variants:[{top:80,left:40,concave1:270,concave2:230},{top:82,left:38,concave1:268,concave2:228},{top:78,left:42,concave1:272,concave2:232},{top:84,left:36,concave1:266,concave2:234}],make:({top,left,concave1,concave2})=>{
    /* 원본 94쪽 60번: 위 왼쪽 80°, 오른쪽 위 ㉠, 오목한 곳 270°, 오른쪽 아래 ㉡, 왼쪽 아래 40°, 왼쪽 오목한 곳 230°. */
    const answer=720-top-left-concave1-concave2,unknown=answer/2;
    const A0=[0,0],G0=[452,0],M0=go(G0,180+unknown,331),outM=unknown-360+concave1,N0=go(M0,outM,281);
    const toT=outM+180+unknown,toV=toT+180+left,T0plus=go(N0,toT,0);
    /* 왼쪽 두 변의 길이: 아래 변(ㅇ)과 왼쪽 위 변은 닫히도록 구한다 */
    const side=286,w=go([0,0],toV,side),T0=meet(T0plus,toT,[A0[0]-w[0],A0[1]-w[1]],-top),V0=go(T0,toV,side);
    const f=frame({a:A0,g:G0,m:M0,n:N0,t:T0,v:V0},300,[12,12,12,12]),{a,g,m,n,t,v}=f;
    const body=ln(a,g,m,n,t,v,a)
      +mark(a,360-top,360,`${top}°`,{r:16})+mark(g,180,dirOf(g,m),"㉠",{r:20,font:14})
      +mark(m,dirOf(m,g),dirOf(m,n),`${concave1}°`,{r:11})+mark(n,dirOf(n,m),dirOf(n,t),"㉡",{r:20,font:14})
      +mark(t,dirOf(t,n),dirOf(t,v),`${left}°`,{r:20})+mark(v,dirOf(v,t),dirOf(v,a),`${concave2}°`,{r:11});
    return {prompt:`다음 도형에서 ㉠과 ㉡의 크기의 합을 구하여라.<br>${figure(300,f.height,`두 곳이 안으로 들어간 육각형. 각 ${top}도, ${left}도, ${concave1}도, ${concave2}도와 ㉠, ㉡이 표시된 그림`,body)}`,answer:`${answer}°`,solution:`육각형의 내각의 합은 (6−2)×180°=720°입니다. 표시된 네 각의 합은 ${top}°+${left}°+${concave1}°+${concave2}°=${top+left+concave1+concave2}°입니다. 따라서 ㉠+㉡=720°−${top+left+concave1+concave2}°=${answer}°입니다.`};
  }});
  data.push({n:61,name:"별 모양 도형에서 표시한 각의 합",page:94,keyPage:29,tidy:false,variants:[{turn:0},{turn:5},{turn:-5},{turn:9}],make:({turn})=>{
    /* 원본 94쪽 61번: 뾰족한 각은 ㄱ·ㄷ·ㅁ·ㅅ(ㅈ에는 없음), 가운데는 ㅊ·ㅇ 한 개씩, ㄹ·ㅂ 두 개씩. */
    const spin=([x,y])=>{const c=Math.cos(turn*D2R),n=Math.sin(turn*D2R);return [(x-640)*c-(y-330)*n,(x-640)*n+(y-330)*c];};
    const g0=spin([672,630]),c0=spin([225,460]),m0=spin([300,70]),s0=spin([895,0]),j0=spin([1070,363]);
    const cut=(a,b,c,d)=>meet(a,toward(a,b),c,toward(c,d)),K=window.HSE_FIGURE_KIT;
    const f=frame({g:g0,c:c0,m:m0,s:s0,j:j0,n:cut(g0,m0,c0,j0),r:cut(g0,m0,c0,s0),b:cut(c0,s0,m0,j0),o:cut(g0,s0,m0,j0),h:cut(g0,s0,c0,j0)},320,[22,22,22,22]),{g,c,m,s,j,n,r,b,o,h}=f;
    const arc=(v,p,q,radius)=>mark(v,dirOf(v,p),dirOf(v,q),"",{r:radius});
    const body=ln(g,m,j,c,s,g)
      +arc(g,m,s,22)+arc(c,s,j,34)+arc(m,j,g,28)+arc(s,g,c,26)+arc(h,c,o,14)+arc(o,h,b,14)
      +arc(r,b,n,14)+arc(r,m,b,14)+arc(b,o,r,14)+arc(b,r,m,14)
      +K.pointLabel(g,90,"ㄱ")+K.pointLabel(n,130,"ㄴ")+K.pointLabel(c,180,"ㄷ")+K.pointLabel(r,185,"ㄹ")+K.pointLabel(m,205,"ㅁ")
      +K.pointLabel(b,268,"ㅂ")+K.pointLabel(s,300,"ㅅ")+K.pointLabel(o,335,"ㅇ")+K.pointLabel(j,0,"ㅈ")+K.pointLabel(h,50,"ㅊ");
    return {prompt:`다음 그림에서 표시한 각들의 합을 구하여라.<br>${figure(320,f.height,`꼭짓점 ㄱ, ㄷ, ㅁ, ㅅ, ㅈ인 별 모양 도형에서 열 개의 각을 표시한 그림`,body)}`,answer:"720°",solution:"점 ㄹ에 표시한 두 각은 곧은 선 위에 있으므로 합이 180°이고, 점 ㅂ에 표시한 두 각의 합도 180°입니다. 삼각형 ㄱㅁㅇ의 세 각은 점 ㄱ, ㅁ, ㅇ에 표시한 각이므로 합이 180°입니다. 삼각형 ㄷㅅㅊ의 세 각은 점 ㄷ, ㅅ, ㅊ에 표시한 각이므로 합이 180°입니다. 따라서 표시한 각의 합은 180°×4=720°입니다."};
  }});

  data.push({n:62,name:"오목 육각형의 오목한 꼭짓점 각",page:94,keyPage:29,tidy:false,variants:[{top:70,notch:110,bottom:100},{top:72,notch:108,bottom:104},{top:68,notch:112,bottom:102},{top:74,notch:106,bottom:100}],make:({top,notch,bottom})=>{
    /* 원본 94쪽 62번: ㉠은 오목한 꼭짓점의 도형 바깥쪽 각. 왼쪽 두 꼭짓점은 직각 표시만. */
    const answer=top+notch+bottom-180,tl0=[0,427],u0=[624,427],bl0=[0,0],n0=go(u0,180+top,165),r0=go(n0,top-answer,160),b0=go(r0,360-bottom,r0[1]/Math.sin(bottom*D2R));
    const f=frame({tl:tl0,u:u0,n:n0,r:r0,b:b0,bl:bl0},300,[12,12,22,12]),{tl,u,n,r,b,bl}=f,K=window.HSE_FIGURE_KIT;
    const body=ln(tl,u,n,r,b,bl,tl)+K.rightMark({v:tl,a:0,b:270,size:10})+K.rightMark({v:bl,a:0,b:90,size:10})
      +mark(u,180,180+top,`${top}°`,{r:18})+mark(n,top-answer,top,"㉠",{r:15,font:14})
      +mark(r,dirOf(r,n),dirOf(r,b),`${notch}°`,{r:17})+mark(b,dirOf(b,r),180,`${bottom}°`,{r:17});
    return {prompt:`다음 도형에서 ㉠의 크기를 구하여라.<br>${figure(300,f.height,`왼쪽 두 각이 직각이고 오른쪽이 안으로 들어간 육각형. 각 ${top}도, ${notch}도, ${bottom}도와 들어간 곳의 바깥각 ㉠`,body)}`,answer:`${answer}°`,solution:`육각형의 내각의 합은 (6−2)×180°=720°입니다. 오목한 꼭짓점의 안쪽 각은 360°−㉠입니다. 따라서 90°+${top}°+(360°−㉠)+${notch}°+${bottom}°+90°=720°입니다. 이를 정리하면 ㉠=${top}°+${notch}°+${bottom}°−180°=${answer}°입니다.`};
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
  for(const item of data){const id=`4-1s-u2-practice-${item.n}-original`;if(unit.subunits.flatMap(g=>g.types).some(t=>t.id===id))continue;const pools=item.variants.map(v=>item.tidy===false?item.make(v):tidyPool(item.make(v)));const type={id,number:item.n,typeNumber:item.n,book:"silryeok",sourceTier:"silryeok",name:item.name,label:item.name,sourceItemId:id,sourceItemLabel:`확인학습 ${item.n}번`,sourceSection:"practice",sourcePdfPage:item.page,sourcePrintedPage:item.page,sourceVerified:true,publisherKeyVerified:item.publisherKeyVerified!==false,sourceMeta:{answerPdfPage:item.keyPage,questionNumber:item.n,matchBasis:item.publisherKeyVerified===false?`본책 ${item.page}쪽 원문과 답지 PDF ${item.keyPage}쪽의 문항 교체 표시 확인`:`본책 ${item.page}쪽·답지 PDF ${item.keyPage}쪽 직접 대조`},generatorKey:"silryeok41U3Practice",generationMode:"fixed-verified-pool",implementationStatus:"fixed-verified-pool",reviewLocked:false,reviewReason:item.reviewReason||`실력 본책 ${item.page}쪽 원문과 답지 PDF ${item.keyPage}쪽을 대조하고 풀이를 독립 확인했습니다.`,difficultyBand:0,verifiedVariantCount:pools.length,verifiedVariantTarget:pools.length,sameForAllDifficulties:true,automaticGrading:true,answerVisualRequired:true,answerVisualStatus:"verified",independentAnswerVerified:true};types.push(type);custom.set(id,{type,pools});}
  if(types.length){const group=unit.subunits.find(x=>x.name==="확인학습");if(group)group.types.push(...types);else unit.subunits.push({id:`${unit.id}-practice`,number:unit.subunits.length+1,name:"확인학습",types});}
  const oldKey=engine.generatorKey.bind(engine),oldGenerate=engine.generate.bind(engine);
  engine.generatorKey=type=>{const row=custom.get(type?.id);if(!row)return oldKey(type);return type.sourceItemId===row.type.sourceItemId&&type.generatorKey===row.type.generatorKey&&type.sourceVerified===true&&!type.reviewLocked?row.type.generatorKey:"";};
  engine.generate=(type,levelRank,difficultyOffset,seed,variant=0)=>{const row=custom.get(type?.id);if(!row)return oldGenerate(type,levelRank,difficultyOffset,seed,variant);if(!engine.generatorKey(type))return null;const index=((Number(variant)||0)%row.pools.length+row.pools.length)%row.pools.length;return {...row.pools[index],typeId:row.type.id,sourceItemId:row.type.sourceItemId,sourceExact:index===0,publisherAnswerVerified:row.type.publisherKeyVerified&&index===0,officialAnswerVerified:row.type.publisherKeyVerified&&index===0,independentAnswerVerified:true,generationMode:"fixed-verified-pool",verifiedPoolIndex:index,verifiedVariantCount:row.pools.length,verifiedVariantTarget:row.pools.length};};
})();
