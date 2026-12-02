/* 보류 판서 15개: 원본과 최신 풀이 대조 후 수정. 이전 묶음은 그대로 보존. */
(function(B){
'use strict';
const T=B.tools,{text,line,ring,dot,arc,wedge,dir,at,hop,box,BLUE,RED,GREEN}=T;
const get=id=>B.data[id], ts=(x,y,s,o={})=>text(x,y,s,o),
eq=(y,s,o={})=>ts(30,y,s,o), ans=(y,s,a)=>[eq(y,s,{size:48,color:GREEN}),ring(a)];
const drop=(ops,p)=>ops.filter(o=>!p(o));
const change=(ops,p,x)=>ops.map(o=>p(o)?Object.assign({},o,x):o);
let b;
b=get('u1-c2-p4-04'); b.steps=b.steps.map((s,i)=>i<4?drop(s,o=>o.k==='text'&&o.y<b.h).concat([[[140,277],[274,277]],[[445,277],[578,277]],[[140,321],[274,321]],[[445,321],[578,321]]][i]?[line([[[140,277],[274,277]],[[445,277],[578,277]],[[140,321],[274,321]],[[445,321],[578,321]]][i],BLUE,{soft:true,w:4})]:[]):s);
b=get('u1-c4-p8-03'); b.steps=b.steps.map(s=>change(s,o=>o.k==='text'&&o.s==='□',{size:32}));
b=get('u1-c5-p10-02'); b.steps[1]=b.steps[1].map(o=>o.k==='path'?Object.assign({},o,{d:o.d.replaceAll('692','685')}):o);
b=get('u1-m-p17-08'); b.steps[3]=b.steps[3].flatMap(o=>o.k==='text'&&o.s==='8 3□957□'?[ts(105,657,'8',{size:40}),ts(189,657,'3□957□',{size:40,gap:42})]:[o]);
b=get('u2-c2-01'); b.steps[0]=change(b.steps[0],o=>o.k==='text'&&o.s==='7',{x:314,y:417});
b=get('u2-c5-03'); b.more=403;
b=get('u1-m-p21-34'); b.steps[3]=drop(b.steps[3],o=>o.k==='text'&&o.y<b.h);
b=get('u2-c2-02'); b.steps[4]=drop(b.steps[4],o=>o.k==='text'&&o.y<b.h);
b=get('u2-c2-03'); b.steps[2]=change(b.steps[2],o=>o.k==='text'&&o.s==='네 각의 합 360°',{x:480,y:520,size:32,s:'합 360°'});
b=get('u2-c3-01'); // 원본에 표시된 각은 다섯 개가 아니라 여섯 개다.
b.steps[1]=b.steps[1].slice(1); b.steps[2]=b.steps[2].slice(1);
const A=[245.5,250.5],L=[62,375],R=[400.7,311.5],D=[395.4,546.5],C=[94.8,542.4],K=[244.4,550],P=[156.2,423.5],Q=[284.2,489.3];
b.steps[1].unshift(line([A,P,D,A],RED,{soft:true,w:7}));
b.steps[2].unshift(line([L,Q,R,L],GREEN,{soft:true,w:7}));
b=get('u2-c3-04'); b.steps[3]=drop(b.steps[3],o=>o.k==='text'&&o.y<b.h); b.steps[1]=drop(b.steps[1],o=>o.k==='text'&&o.s==='②'); b.steps[2]=drop(b.steps[2],o=>o.k==='text'&&o.s==='②');
b=get('u2-c3-03'); b.steps=b.steps.map(s=>s.map(o=>o.k==='text'&&o.s.includes('ㅅ')?Object.assign({},o,{s:o.s.replaceAll('ㅅ','ㅁ'),sans:true}):o));
b=get('u2-m4-1'); b.steps=[[].concat(b.steps[0],b.steps[1],b.steps[2]),b.steps[3],b.steps[4],b.steps[5]];
b=get('u2-m4-3'); b.steps[2]=[ts(45,669,'61°−43°=18°'),ts(290,669,'18°÷2=9°'),ts(505,669,'b=a+9°',{size:36,color:RED})];
b.steps[3]=[eq(737,'㉠+a=b+43°'),eq(788,'b+43°=a+9°+43°=a+52°',{size:42,color:RED})];
b.steps[4]=ans(886,'㉠+a=a+52°  →  ㉠=52°','52°');
b=get('u2-m4-6'); {
 const A=[269.8,176.2],F=[181.9,341.8],C=[372.7,441.8],R=[429.1,441.4],P=[194,176], ad=dir(F,A), fd=dir(F,C);
 b.more=239;
 const m=at(F,24,ad), n=at(F,24,fd);
 b.steps=[
 [line([P,A,F],BLUE,{soft:true,w:6}),line([m,[m[0]+n[0]-F[0],m[1]+n[1]-F[1]],n],BLUE,{w:3}),eq(527,'접힌 정사각형의 모서리 = 90°')],
 [arc(A,34,dir(A,F),270,RED),line([[75,F[1]],[181,F[1]]],RED,{dash:true}),eq(581,'두 가로선은 평행 → 엇각 62°',{color:RED})],
 [arc(F,37,90,fd,GREEN),line([[130,F[1]],[255,F[1]]],BLUE,{dash:true}),eq(635,'90°−62°=28°')],
 [arc(C,37,dir(C,F),90,GREEN,{w:5}),line([C,R],GREEN,{soft:true,w:5}),...ans(690,'㉠=180°−28°=152°','152°')]
 ]; }
})(window.LEVELUP_BOARD);
