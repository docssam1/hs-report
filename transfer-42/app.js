'use strict'
const app=document.querySelector('#app')
const sheet=document.querySelector('#print')
const names=['일품 선발','실력 이상']
const rounds=['1회','2회','3회','4회','최종회']
const areas=['수와 연산','수와 연산','도형과 측정','도형과 측정','자료와 가능성','변화와 관계']
const ranges=[
 ['4-2','4-1','4-1'],
 ['5-1','4-2','4-1~4-2'],
 ['5-2','5-1','5-1'],
 ['6-1','5-2','5-1~5-2']
]
const scope=()=>'초'+ranges[0][course+1]+' · 한 학기'
const cutSource='https://academy.prompie.com/academies/detail/mzgu8sz/생각하는황소학원/'
const units=[...new Set(courses[0].map(q=>q.unit))]
let key,student
let saved={},previousExams={}
let course=0,round=0,view='home',wrong=[],number=0,variant=0,step=0,onlyWrong=false,amount=2,finish=false
const exams=courses.map((first,c)=>[first,...extraRounds[c]].map((set,r)=>set.concat(additions[c][r])))
const list=()=>exams[course][round]
const points=2.5
const score=misses=>(list().length-misses.length)*points
const title=()=>names[course]+' · '+rounds[round]
const record=()=>round===0?course:course+'-'+round
const historyOf=()=>saved[record()]||[]
const last=()=>historyOf().at(-1)
const all=()=>list().map((_,i)=>i)
const button=(act,label,css='',id='')=>'<button data-act="'+act+'" class="'+css+'" data-id="'+id+'">'+label+'</button>'
const tidy=html=>{const box=document.createElement('template');box.innerHTML=html;return box.innerHTML}
const frac=s=>tidy(s.replace(/(\d+)\/(\d+)/g,'<span class="math-fraction"><span>$1</span><span>$2</span></span>'))
function avatar(end){
 const clip=end?'g4':'t7'
 const audio=end?'':'<audio preload="none" src="assets/welcome-'+(round+1)+'.m4a?v=2"></audio>'
 return '<button class="avatar" data-act="avatar" aria-label="'+(end?'마무리':'시작')+' 인사 듣기"><img alt="" src="assets/'+clip+'.webp"><canvas width="256" height="256" hidden></canvas><video playsinline preload="none" src="assets/'+clip+'.mp4" hidden></video>'+audio+'<span>▷ 인사 듣기</span></button>'
}
function play(){
 const box=app.querySelector('.avatar'),v=box.querySelector('video'),img=box.querySelector('img'),canvas=box.querySelector('canvas')
 const voice=box.querySelector('audio')||v
 if(!voice.paused){voice.pause();return}
 if(voice.ended)voice.currentTime=0
 v.muted=voice!==v
 v.loop=voice!==v
 const status=box.querySelector('span')
 const label=text=>{
  status.textContent=text
  box.setAttribute('aria-label',text)
 }
 const failed=error=>{
  if(!box.isConnected||error.name==='AbortError')return
  if(error.name==='NotAllowedError'){
   box.dataset.blocked='true'
   label('▷ 인사 듣기')
  }else label('재생 불가')
 }
 delete box.dataset.blocked
 voice.onpause=()=>{
  if(!voice.paused)return
  if(voice!==v)v.pause()
  v.hidden=true;img.hidden=false;canvas.hidden=true
  label('▷ 인사 듣기')
 }
 const file=location.protocol==='file:'
 const temp=document.createElement('canvas')
 temp.width=256;temp.height=512
 const g=temp.getContext('2d',{willReadFrequently:true}),out=canvas.getContext('2d')
 function draw(){
  if(!box.isConnected||voice.paused||v.paused)return
  if(v.readyState>=2&&v.videoHeight===v.videoWidth*2){
   g.drawImage(v,0,0,256,512)
   const pic=g.getImageData(0,0,256,256),alpha=g.getImageData(0,256,256,256).data
   for(let i=0;i<alpha.length;i+=4)pic.data[i+3]=alpha[i]
   out.putImageData(pic,0,0)
   img.hidden=true;canvas.hidden=false
  }
  requestAnimationFrame(draw)
 }
 const playback=voice.play()
 if(voice!==v)v.play().catch(()=>{})
 playback.then(()=>{
  if(!box.isConnected||voice.paused)return
  label('Ⅱ 멈추기')
  if(file){img.hidden=true;v.hidden=false}
  else draw()
 }).catch(error=>{v.pause();failed(error)})
}
function home(){
 return '<section class="hero"><div><small>초등 4-1 여섯 단원</small><h1>4-2 편입 모의고사</h1><p>응시할 과정을 골라 주세요.</p></div>'+avatar(false)+'</section><div id="courses">'+courseDetails()+'</div>'
}
function rangeGuide(){
 return '<details class="ranges"><summary>시작반별 편입 시험 범위</summary><table><thead><tr><th>시작반</th><th>일품</th><th>실력·심화</th></tr></thead><tbody>'+
 ranges.map(([start,one,two])=>'<tr><th>'+start+'</th><td>'+one+' · 한 학기</td><td>'+two+' · '+(two===one?'한 학기':'두 학기')+'</td></tr>').join('')+
 '</tbody></table><a href="https://www.gangmom.kr/news/6b200954f4392c9c73e4fb51" target="_blank" rel="noopener">서초 4관 편입 안내 ↗</a></details>'
}
function courseDetails(){
 const previous=previousExams[record()]?.at(-1)
 const oldResult=previous?'<p>이전 20문항 기록 · '+(20-previous.length)+'개 정답'+(previous.length?' · 오답 '+previous.map(i=>i+1+'번').join(', '):'')+'</p>':''
 return '<div class="tabs">'+names.map((n,i)=>button('course',n,i===course?'active':'',i)).join('')+'</div>'+
 '<nav class="tabs rounds" aria-label="회차 선택">'+rounds.map((r,i)=>button('round',r,i===round?'active':'',i)).join('')+'</nav>'+
 '<section class="paper"><div class="row"><div><small>'+names[course]+'</small><h2>'+rounds[round]+' 모의고사</h2></div><strong>'+(last()?score(last())+'점':'100점 만점')+'</strong></div>'+
 '<p>'+scope()+' · 110분 · '+list().length+'문항 · 문항당 '+points+'점'+(last()?' · '+(list().length-last().length)+'개 정답':'')+'</p>'+oldResult+
 '<div class="actions six">'+button('print','시험지 인쇄','primary')+button('key','정답표 인쇄')+button('answers','풀이 인쇄')+button('wrongPrint','유사문제 골라 인쇄')+button('grade','채점·진단')+button('study','그림 판서')+'</div>'+
 (last()?'<div class="links">'+button('result','최근 진단 보기')+'</div>':'')+'<p class="notice" role="status"></p></section>'+
 rangeGuide()+'<section class="extra"><div><small>4-2 미리 공부하기</small><h2>평행선과 각</h2><p>동위각과 엇각을 그림으로 익혀요.</p></div><div class="links"><a href="angles.html">그림 판서·인쇄 ↗</a></div></section>'
}
function nums(ids,act){
 return '<div class="nums">'+ids.map(i=>button(act,i+1,(act==='mark'?wrong.includes(i):i===number)?'active':'',i)).join('')+'</div>'
}
function grade(){
 const pages=[all().slice(0,20),all().slice(20)]
 return '<section class="paper"><small>'+title()+'</small><h1>틀린 번호만 골라 주세요.</h1><p>'+list().length+'문항 중 틀린 번호를 고르면 나머지는 맞은 문제로 채점해요. 한 문제에 '+points+'점이에요.</p>'+pages.map(ids=>'<div class="group"><b>'+(ids[0]+1)+'~'+(ids.at(-1)+1)+'번</b>'+nums(ids,'mark')+'</div>').join('')+
 '<div class="row footer">'+button('clear','선택 지우기')+button('save',wrong.length?'오답 '+wrong.length+'개로 채점':'모두 맞았어요','primary')+'</div><p class="notice" role="status"></p></section>'
}
function diagnosis(misses){
 const groups=units.map((unit,i)=>{
  const ids=all().filter(n=>list()[n].unit===unit)
  return {unit,area:areas[i],total:ids.length,errors:ids.filter(n=>misses.includes(n))}
 }).filter(g=>g.errors.length).sort((a,b)=>b.errors.length/b.total-a.errors.length/a.total)
 const summary=course===1?'<p>대전둔산 2027년 1월 편입 합격선 · <a href="'+cutSource+'" target="_blank" rel="noopener">공지 보기 ↗</a></p>'+
  [['실력',50],['심화',70]].map(([level,cut])=>'<p>'+level+' '+cut+'점 · '+(score(misses)>=cut?'기준 충족':'앞으로 '+(cut-score(misses))/points+'문제 더 맞히면 도달')+'</p>').join(''):''
 const details=groups.map(({unit,area,total,errors})=>'<section class="weak"><b>'+area+' · '+unit+' · '+errors.length+'/'+total+'개 오답</b>'+
  errors.map(n=>'<div>'+button('review',(n+1)+'번','',n)+'<span>'+list()[n].name+'</span></div>').join('')+'</section>').join('')
 return '<section class="diagnosis"><h2>학습 진단</h2><p>'+title()+' · '+scope()+' · '+score(misses)+'점 / 100점 · '+(list().length-misses.length)+'개 정답</p>'+summary+
  (groups.length?'<h2>보완할 영역·단원·유형</h2>'+details:'<p>모든 문항을 맞혔어요.</p>')+'</section>'
}
function similar(misses){
 if(!misses.length)return ''
 const items=misses.flatMap(i=>list()[i].variants.slice(1).map((v,j)=>({v,i,j})))
 return '<section class="paper similar"><h2>오답 유사문제</h2><p>틀린 '+misses.length+'문제와 같은 유형 '+items.length+'문제예요. 먼저 풀고 정답·풀이를 열어 보세요.</p><div class="links">'+button('simAnswers','유사문제 정답·풀이 인쇄')+'</div>'+
 items.map(({v,i,j})=>'<article class="sim"><small>'+(i+1)+'번 · 유사 '+(j+1)+' · '+list()[i].name+'</small><div class="question">'+frac(v.p)+'</div><details><summary>정답·풀이 보기</summary><div class="board">'+v.steps.map(s=>'<div>'+frac(s)+'</div>').join('')+'<strong>답 '+frac(v.a)+'</strong></div></details></article>').join('')+
 '</section>'
}
function result(){
 let misses=last(),previous=historyOf().at(-2)||[]
 let repeat=misses.filter(i=>previous.includes(i))
 let groups=units.map(u=>{
  let ids=all().filter(i=>list()[i].unit===u),bad=ids.filter(i=>misses.includes(i))
  return {u,ids,bad,rate:Math.round((ids.length-bad.length)*100/ids.length)}
 })
 const weakest=groups.slice().sort((a,b)=>a.rate-b.rate)[0]
 return '<section class="hero"><div><small>'+title()+' · 채점 결과</small><h1><em>'+score(misses)+'</em> / 100점</h1><p>'+(list().length-misses.length)+' / '+list().length+' 정답 · '+(misses.length?weakest.u+'부터 복습해 보세요.':'모두 맞았어요!')+'</p></div>'+(finish?avatar(true):'')+'</section>'+
 '<section class="paper"><h2>단원별 정답률</h2>'+groups.map(({u,ids,bad,rate})=>'<div class="rate"><b>'+u+'</b><meter min="0" max="100" value="'+rate+'"></meter><strong>'+rate+'%</strong><span>'+(ids.length-bad.length)+' / '+ids.length+'</span></div>').join('')+
 (previous.length?'<p>지난번에도 틀린 문제 · '+(repeat.length?repeat.map(i=>i+1+'번').join(', '):'없음')+'</p>':'')+
 '<div class="actions">'+(misses.length?button('mistakes','오답+유사문제 인쇄','primary')+button('review','오답 판서 보기','',misses[0])+button('wrongPrint','유사문제 골라 인쇄'):button('study','그림 판서 보기'))+button('diagnosis','진단지 인쇄')+'</div>'+
 diagnosis(misses)+
 '<div class="links">'+button('grade','다시 채점')+button('home','다른 과정 보기')+'</div><p class="notice" role="status"></p></section>'+similar(misses)
}
function study(){
 const t=list()[number],v=t.variants[variant],ids=onlyWrong?last():all(),pos=ids.indexOf(number)
 return '<div class="row head"><div><small>'+title()+'</small><h2>그림 판서</h2></div>'+button(last()?'result':'home',last()?'진단 보기':'시험지로')+'</div>'+
 '<div class="desk"><aside><div class="tabs">'+button('all','전체',onlyWrong?'':'active')+button('wrong','오답만',onlyWrong?'active':'')+'</div>'+nums(ids,'number')+'<p class="notice" role="status"></p></aside>'+
 '<article class="paper"><small>'+t.unit+' · '+(number+1)+'번</small><h2>'+t.name+'</h2><div class="tabs">'+t.variants.map((v,i)=>button('variant',i?'유사 '+i:'시험 문제',i===variant?'active':'',i)).join('')+'</div>'+
 '<div class="question">'+frac(v.p)+'<div class="playback">'+button('playBoard','▷ 판서 재생','primary')+'<span aria-live="polite">'+step+' / '+v.steps.length+' 단계</span></div><div class="board">'+v.steps.slice(0,step).map(s=>'<div>'+frac(s)+'</div>').join('')+(step===v.steps.length?'<strong>답 '+frac(v.a)+'</strong>':'')+'</div></div>'+
 '<div class="tools">'+button('prevStep','이전 단계')+button('nextStep','다음 단계','primary')+button('show','풀이 전체')+button('hide','풀이 가리기')+'</div>'+
 '<div class="row footer">'+button('prev','← 이전 문제')+button('next','다음 문제 →')+'</div></article></div>'
}
let writing=null
const voice=new Audio()
function say(part,done){
 voice.onended=voice.onerror=done||null
 voice.src='voice/'+course+'-'+round+'-'+String(number+1).padStart(2,'0')+'-'+part+'.mp3?v=2'
 voice.play().catch(error=>{if(error.name!=='AbortError'&&done)done()})
}
function sayStep(){
 const v=list()[number].variants[variant]
 if(variant||!step)return
 say(step,step===v.steps.length?()=>say('a'):null)
}
function stopBoard(){
 voice.onended=voice.onerror=null
 voice.pause()
 if(writing)writing.line.cancel()
 writing=null
}
function playBoard(){
 const control=app.querySelector('[data-act="playBoard"]')
 if(writing){
  writing.paused=!writing.paused
  if(!writing.drawn)writing.paused?writing.line.pause():writing.line.play()
  if(!writing.spoken)writing.paused?voice.pause():voice.play().catch(()=>{})
  control.textContent=writing.paused?'▷ 이어서 보기':'Ⅱ 일시정지'
  if(!writing.paused)writing.advance()
  return
 }
 const v=list()[number].variants[variant]
 if(step===v.steps.length||step===1)step=0
 function writeLine(){
  step++
  draw()
  const line=app.querySelector('.board div:last-of-type')
  const answer=app.querySelector('.board strong')
  if(answer)answer.hidden=true
  app.querySelector('[data-act="playBoard"]').textContent='Ⅱ 일시정지'
  line.scrollIntoView({block:'nearest'})
  const duration=Math.min(3200,Math.max(900,line.textContent.length*65))
  const now={line:line.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration, easing:'linear'}),drawn:false,spoken:!!variant,paused:false}
  now.advance=()=>{
   if(writing!==now||now.paused||!now.drawn||!now.spoken)return
   writing=null
   if(step<v.steps.length)return writeLine()
   answer.hidden=false
   answer.scrollIntoView({block:'nearest'})
   app.querySelector('[data-act="playBoard"]').textContent='↻ 다시 재생'
   if(!variant)say('a')
  }
  writing=now
  now.line.onfinish=()=>{now.drawn=true;now.advance()}
  if(!variant)say(step,()=>{now.spoken=true;now.advance()})
 }
 writeLine()
}
function draw(){
 stopBoard()
 app.querySelectorAll('audio,video').forEach(media=>media.pause())
 app.innerHTML=({home,grade,result,study})[view]()
 document.querySelector('.back').hidden=view==='home'
 if(view==='study'){
  const v=list()[number].variants[variant],ids=onlyWrong?last():all()
  const disable=(act,flag)=>app.querySelector('[data-act="'+act+'"]').disabled=flag
  disable('prev',number===ids[0]);disable('next',number===ids.at(-1))
  disable('prevStep',!step);disable('nextStep',step===v.steps.length)
  if(step)annotate(v)
 }
}
function annotate(v){
 const q=app.querySelector('.question')
 const labels=[...q.querySelectorAll('svg text')].filter(t=>/°|㉠|㉡|㉢|㉮|㉯|\?|월|화|수|목|금/.test(t.textContent))
 for(let t of labels){
  const pos=v.steps.findIndex(s=>s.includes(t.textContent)||s.includes(t.textContent.replace('°','')))
  if(pos<0||pos>=step)continue
  const bounds=t.getBBox()
  if(!bounds.width)continue
  const ring=document.createElementNS('http://www.w3.org/2000/svg','ellipse')
  for(let [k,val] of Object.entries({cx:bounds.x+bounds.width/2,cy:bounds.y+bounds.height/2,rx:bounds.width/2+3,ry:bounds.height/2+1,fill:'none',stroke:pos===step-1?'#dd4825':'#1368ba','stroke-width':1.6}))ring.setAttribute(k,val)
  t.after(ring)
 }
 if(step===v.steps.length&&list()[number].unit==='각도'){
  const target=[...q.querySelectorAll('svg text')].find(t=>t.textContent==='?')
  if(target&&round){
   target.textContent=v.a
   target.setAttribute('fill','#1368ba')
   target.setAttribute('font-weight','bold')
   target.setAttribute("font-size","11")
   target.setAttribute('paint-order','stroke')
   target.setAttribute('stroke','#fffcf2')
   target.setAttribute('stroke-width','4')
  }
  const box=q.querySelector('svg rect[width="40"][height="26"]')
  if(box){
   const s=document.createElementNS('http://www.w3.org/2000/svg','text')
   s.setAttribute('x',Number(box.getAttribute('x'))+20);s.setAttribute('y',Number(box.getAttribute('y'))+18)
   s.setAttribute('text-anchor','middle');s.setAttribute('fill','#1368ba');s.textContent=v.a;box.after(s)
  }
 }
}
function notice(s){app.querySelector('.notice').textContent=s}
function openStudy(i,filter){
 view='study';onlyWrong=filter;number=i;variant=0;step=1
}
let picked=new Set()
const chosen=()=>[...picked].sort((a,b)=>a-b)
const similarOf=i=>Math.min(amount,list()[i].variants.length-1)
function stamp(page){
 const mark=document.createElement('span')
 mark.className='student-mark'
 mark.textContent=student
 page.querySelector('header').append(mark)
 const layer=document.createElement('div')
 layer.className='wm'
 layer.setAttribute('aria-hidden','true')
 for(let i=0;i<15;i++){
  const s=document.createElement('span')
  s.textContent=(student?student+' · ':'')+'지필드 영재교육'
  layer.append(s)
 }
 page.append(layer)
}
function printKey(){
 const page=document.createElement('section')
 page.className='page'
 page.innerHTML='<header><b>GFIELD · 황소 4-2 '+title()+'</b><span>정답표</span></header><div class="key">'+list().map((q,i)=>'<div><b>'+(i+1)+'번</b><span>'+frac(q.variants[0].a)+'</span></div>').join('')+'</div>'
 stamp(page)
 sheet.innerHTML=''
 sheet.append(page)
 window.print()
}
function printItems(mode){
 const review=mode==='practice'||mode==='practiceAnswers'
 const answers=mode==='answers'||mode==='practiceAnswers'
 const mistakes=mode==='mistakes'
 let items=[]
 for(let i of review?chosen():mistakes?last():all()){
  let q=list()[i]
  const vs=review?q.variants.slice(1,amount+1):mistakes?q.variants:[q.variants[0]]
  vs.forEach((v,j)=>items.push({v,label:(i+1)+'번'+(review?' · 유사 '+(j+1):mistakes?(j?' · 유사 '+j:' · 틀린 문제'):' · '+points+'점'),unit:q.unit}))
 }
 const label=mistakes?'오답·유사문제':(review?'유사문제 ':'')+(answers?'정답·해설':review?'':'시험지')
 sheet.innerHTML=''
 for(let j=0;j<items.length;j+=4){
  let page=document.createElement('section')
  page.className='page'
  page.innerHTML='<header><b>GFIELD · 황소 4-2 '+title()+'</b><span>'+label+' · '+(j/4+1)+'</span></header><div class="grid">'+items.slice(j,j+4).map(({v,label,unit})=>'<div class="cell"><b>'+label+' · '+unit+'</b><div class="content">'+(answers?'<strong>답 '+frac(v.a)+'</strong>'+v.steps.map(s=>'<p>'+frac(s)+'</p>').join(''):frac(v.p))+'</div></div>').join('')+'</div>'
  stamp(page)
  sheet.append(page)
 }
 window.print()
}
function countPicked(panel){
 const total=chosen().reduce((sum,i)=>sum+similarOf(i),0)
 panel.querySelector('.count').textContent=picked.size?picked.size+'문제 선택 · 유사문제 '+total+'개 · A4 '+Math.ceil(total/4)+'쪽':'번호를 눌러 골라 주세요.'
 panel.querySelectorAll('[data-act="pick"]').forEach(b=>b.setAttribute('aria-pressed',String(picked.has(Number(b.dataset.id)))))
 panel.querySelectorAll('[data-act="practice"],[data-act="practiceAnswers"]').forEach(b=>b.disabled=!total)
}
function practice(){
 picked=new Set(last()||[])
 const panel=document.createElement('dialog')
 panel.className='picker'
 panel.innerHTML='<h2>유사문제 인쇄</h2><p>'+title()+(last()?.length?' · 틀린 번호가 골라져 있어요.':' · 인쇄할 번호를 여러 개 고르세요.')+'</p>'+
  '<div class="quick">'+button('pickAll','전체 선택')+(last()?.length?button('pickWrong','오답만'):'')+button('pickNone','모두 해제')+'</div>'+
  '<div class="nums">'+all().map(i=>button('pick',i+1,'',i)).join('')+'</div>'+
  '<label>문제당 유사문제 <select><option value="1">1개</option><option value="2">2개</option></select></label><p class="count" role="status"></p>'+
  '<div class="tools">'+button('practice','문제지 인쇄','primary')+button('practiceAnswers','정답·풀이 인쇄')+button('close','닫기')+'</div>'
 panel.querySelector('select').value=amount
 panel.querySelector('select').onchange=e=>{amount=Number(e.target.value);countPicked(panel)}
 panel.onclose=()=>panel.remove()
 app.append(panel);countPicked(panel);panel.showModal()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(!b)return
 const act=b.dataset.act,id=Number(b.dataset.id)
 if(act==='avatar')return play()
 if(['print','answers','practice','practiceAnswers','mistakes'].includes(act))return printItems(act)
 if(act==='diagnosis'){
  sheet.innerHTML=diagnosis(last())
  sheet.querySelectorAll('button').forEach(b=>b.replaceWith(b.textContent))
  const mark=document.createElement('p')
  mark.textContent=student
  sheet.querySelector('h2').after(mark)
  return window.print()
 }
 if(act==='wrongPrint')return practice()
 if(act==='simAnswers'){picked=new Set(last());amount=2;return printItems('practiceAnswers')}
 if(act==='key')return printKey()
 if(['pick','pickAll','pickWrong','pickNone'].includes(act)){
  if(act==='pick')picked.has(id)?picked.delete(id):picked.add(id)
  else picked=new Set(act==='pickAll'?all():act==='pickWrong'?last():[])
  return countPicked(b.closest('dialog'))
 }
 if(act==='close')return b.closest('dialog').close()
 if(act==='playBoard')return playBoard()
 if(act==='course'||act==='round'){
  if(act==='course')course=id
  else if(round!==id){
   round=id
   const voice=app.querySelector('audio')
   const restart=!voice.paused
   voice.pause()
   voice.src='assets/welcome-'+(round+1)+'.m4a?v=2'
   if(restart)play()
  }
  app.querySelector('#courses').innerHTML=courseDetails()
  app.querySelector('[data-act="'+act+'"][data-id="'+id+'"]').focus({preventScroll:true})
  if(app.querySelector('.avatar[data-blocked]'))play()
  return
 }
 if(act==='home')view='home'
 if(act==='grade'){view='grade';wrong=[]}
 if(act==='mark'||act==='clear'){
  if(act==='clear')wrong=[]
  else wrong=wrong.includes(id)?wrong.filter(i=>i!==id):[...wrong,id].sort((a,b)=>a-b)
  const focus=act==='mark'?id:null
  draw();app.querySelector(focus===null?'[data-act="clear"]':'[data-act="mark"][data-id="'+focus+'"]').focus({preventScroll:true})
  return
 }
 if(act==='save'){
  saved[record()]=[...historyOf().slice(-1),wrong.slice()]
  try{localStorage.setItem(key,JSON.stringify(saved))}catch{notice('이 브라우저에서는 기록을 저장할 수 없어요.');return}
  view='result';finish=true
 }
 if(act==='result'){view='result';finish=false}
 if(act==='study'||act==='all')openStudy(0,false)
 if(act==='review')openStudy(id,true)
 if(act==='wrong'){
  if(!last()?.length)return notice('채점 후 틀린 번호가 있으면 볼 수 있어요.')
  openStudy(last()[0],true)
 }
 if(act==='number')openStudy(id,onlyWrong)
 if(act==='variant'){variant=id;step=id?0:1}
 if(act==='prev'||act==='next'){
  const ids=onlyWrong?last():all()
  openStudy(ids[ids.indexOf(number)+(act==='prev'?-1:1)],onlyWrong)
 }
 if(act==='prevStep')step--
 if(act==='nextStep')step++
 if(act==='hide')step=0
 if(act==='show')step=list()[number].variants[variant].steps.length
 draw()
 // 문제를 열면 판서와 음성을 바로 시작한다. 유사문제는 음성이 없고 답이 먼저 보이면 안 되므로 제외한다.
 if(view==='study'&&!variant&&['study','all','wrong','review','number','variant','prev','next'].includes(act))playBoard()
 if(act==='save')play()
 if(act==='nextStep')sayStep()
 if(['prevStep','nextStep','show','hide'].includes(act))app.querySelector('.board').lastElementChild?.scrollIntoView({block:'nearest'})
 else if(view==='study'&&['study','all','wrong','review','number','variant','prev','next'].includes(act))app.querySelector('article').scrollIntoView({block:'start'})
 else if(act!=='course')window.scrollTo(0,0)
})
document.addEventListener('DOMContentLoaded',()=>{
 if(document.documentElement.classList.contains('elem4-pending')||!window.GFIELD_ELEM4_GATE)return
 student=window.GFIELD_ELEM4_GATE.studentName()
 key='gfield-42-transfer-v3:'+student
 try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
 try{previousExams=JSON.parse(localStorage.getItem('gfield-42-transfer-v2:'+student))||{}}catch{}
 draw()
 play()
},{once:true})
