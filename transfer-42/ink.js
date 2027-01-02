// 필기는 현재 탭에서 문항의 버전과 번호별로 보관한다.
const inkTools=(()=>{
 const records=new Map()
 const ns='http://www.w3.org/2000/svg'
 let mode='move',color='#1368ba'
 const make=(name,attrs={})=>{
  const el=document.createElementNS(ns,name)
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value)
  return el
 }
 function mount(target,key,selector){
  const figures=[...target.querySelectorAll(selector)]
  if(!figures.length)return
  const controls=document.createElement('div')
  controls.className='ink-tools'
  controls.setAttribute('role','group')
  controls.setAttribute('aria-label','그림 필기')
  controls.innerHTML='<button type="button" data-ink="move">이동</button><button type="button" data-ink="pen">펜</button><button type="button" data-ink="erase">지우개</button><button type="button" data-ink="undo">되돌리기</button><button type="button" data-ink="clear">지우기</button><button type="button" data-ink="color" aria-label="펜 색상"></button>'
  const layers=figures.map((figure,i)=>{
   const id=key+':'+i
   if(!records.has(id))records.set(id,{lines:[],undo:[]})
   const record=records.get(id)
   const wrap=document.createElement('span')
   wrap.className='ink-wrap'
   figure.before(wrap)
   wrap.append(figure)
   const layer=make('svg',{class:'ink-layer','aria-hidden':'true',viewBox:'0 0 1000 1000',preserveAspectRatio:'none'})
   wrap.append(layer)
   const paint=()=>{
    layer.replaceChildren(...record.lines.map(line=>make('polyline',{points:line.points.join(' '),stroke:line.color,'stroke-width':2.5,'vector-effect':'non-scaling-stroke',fill:'none','stroke-linejoin':'round','stroke-linecap':'round'})))
   }
   paint()
   let active=null
   const write=e=>{
    const rect=layer.getBoundingClientRect()
    const x=Math.max(0,Math.min(1000,(e.clientX-rect.x)*1000/rect.width))
    const y=Math.max(0,Math.min(1000,(e.clientY-rect.y)*1000/rect.height))
    if(mode==='erase'){
     const remove=new Set(document.elementsFromPoint(e.clientX,e.clientY))
     const kept=record.lines.filter((_,i)=>!remove.has(layer.children[i]))
     if(kept.length!==record.lines.length){record.lines=kept;paint()}
    }else{
     const line=record.lines.at(-1)
     if(!line)return
     line.points.push(x.toFixed(1)+','+y.toFixed(1))
     if(line.points.length===1)line.points.push((x+.1).toFixed(1)+','+y.toFixed(1))
     layer.lastChild.setAttribute('points',line.points.join(' '))
    }
   }
   layer.addEventListener('pointerdown',e=>{
    if(mode==='move'||active!==null||e.button!==0)return
    e.preventDefault()
    active=e.pointerId
    layer.setPointerCapture(active)
    record.undo.push(record.lines.slice())
    if(record.undo.length>50)record.undo.shift()
    if(mode==='pen'){
     record.lines.push({points:[],color})
     paint()
    }
    write(e)
   })
   layer.addEventListener('pointermove',e=>{if(e.pointerId===active)write(e)})
   const finish=e=>{if(e.pointerId===active)active=null}
   layer.addEventListener('pointerup',finish)
   layer.addEventListener('pointercancel',finish)
   return {layer,record,paint}
  })
  target.before(controls)
  const sync=()=>{
   for(const {layer} of layers)layer.dataset.mode=mode
   for(const b of controls.querySelectorAll('button')){
    const action=b.dataset.ink
    if(['pen','erase','move'].includes(action))b.setAttribute('aria-pressed',String(action===mode))
    if(action==='color'){
     b.textContent=color==='#1368ba'?'파랑':'빨강'
     b.style.color=color
    }
   }
  }
  controls.addEventListener('click',e=>{
   const action=e.target.closest('button')?.dataset.ink
   if(!action)return
   if(action==='color'){color=color==='#1368ba'?'#bf392c':'#1368ba';mode='pen'}
   else if(action==='clear'||action==='undo'){
    for(const {record,paint} of layers){
     if(action==='clear'&&record.lines.length){record.undo.push(record.lines);record.lines=[]}
     if(action==='undo'&&record.undo.length)record.lines=record.undo.pop()
     paint()
    }
   }else mode=action
   sync()
  })
  sync()
 }
 return {mount,reset(){records.clear();mode='move'}}
})()
