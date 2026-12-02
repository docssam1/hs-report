// LEVEL UP 학습 도우미 데이터 검사: 모든 data-u*.js를 읽어 문제마다 필드·정답 규칙·그림 파일·유사문제 유형 id를 확인한다.
// 사용: node qa/levelup-data-validate.cjs [파일...]  (파일을 주면 그 데이터 파일만 검사)
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const ROOT=path.resolve(__dirname,'..'),LV=path.join(ROOT,'levelup');
const files=process.argv.slice(2).length?process.argv.slice(2).map(f=>path.resolve(f)):fs.readdirSync(LV).filter(f=>/^data-u.*\.js$/.test(f)).map(f=>path.join(LV,f));
const win={};win.window=win;vm.createContext(win);
for(const f of files)vm.runInContext(fs.readFileSync(f,'utf8'),win,{filename:f});
const {correct}=require(path.join(LV,'check.js'));
let ids=null;const tsv=['u12types.tsv'].map(n=>path.join(__dirname,n)).find(p=>fs.existsSync(p));
if(process.env.LEVELUP_TYPES&&fs.existsSync(process.env.LEVELUP_TYPES))ids=new Set(fs.readFileSync(process.env.LEVELUP_TYPES,'utf8').split('\n').map(l=>l.split('\t')[1]).filter(Boolean));
const seen=new Set(),report={items:0,check:[],notes:0};
for(const u of (win.LEVELUP_DATA||{units:[]}).units){assert.ok(u.unit&&u.name&&u.lecture,'단원 정보');
 for(const s of u.sections){assert.ok(['concept','mission'].includes(s.kind)&&s.id&&s.title&&s.page,'쪽 정보 '+s.id);
  for(const it of s.items){const where=s.id+' '+it.id;
   assert.ok(it.id&&it.no&&it.img&&it.answer,'필드 '+where);assert.ok(!seen.has(it.id),'중복 id '+it.id);seen.add(it.id);
   assert.ok(fs.existsSync(path.join(LV,it.img)),'그림 파일 '+it.img);
   assert.ok(Array.isArray(it.accept)&&it.accept.length,'accept '+where);
   assert.ok(correct(it,it.answer),'정답 글이 accept와 맞지 않음 '+where+' '+it.answer);
   assert.ok(Array.isArray(it.hints)&&it.hints.length===2&&it.hints.every(h=>h.length>8),'힌트 2개 '+where);
   assert.ok(it.key&&it.key.length>8,'핵심 설명 '+where);assert.ok(Array.isArray(it.steps)&&it.steps.length>=3&&it.steps.every(h=>h.length>5),'단계 3개 이상 '+where);
   if(s.kind==='mission'){const all=it.hints.concat([it.key,it.note||'']).join(' ');const a=(it.answer.match(/\d+(\.\d+)?/g)||[]);
     if(a.length===1&&a[0].length>=2&&new RegExp('(^|[^\\d])'+a[0]+'(?![\\d])').test(all))report.check.push('과제 힌트·설명·note에 정답 숫자가 들어 있는지 확인: '+where);}
   if(ids&&it.bank)assert.ok(ids.has(it.bank.id),'유사문제 유형 id '+it.bank.id+' '+where);
   if(it.note)report.notes++;if(it.check)report.check.push('선생님 확인: '+where+' '+(it.checkNote||''));
   report.items++;}}}
console.log(JSON.stringify(report,null,1));console.log('PASS levelup data');
