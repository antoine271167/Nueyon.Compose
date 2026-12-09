const fs=require('node:fs');
const {plan,result,article,reviewSlot,factualPayload,blind,verify}=require('./study.cjs');
const exists=fs.existsSync;
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const actions=exists('operator-factual-decisions.json')?read('operator-factual-decisions.json'):{};
verify();
const output={}, pending=[];
const validLevels=['F0','F1','F2','U'];
for(const t of plan) for(const a of 'ABC') {
  if(!article(t,a)) continue;
  const initial=result(t,a,'factual');
  if(initial&&['F0','F1'].includes(initial.severity)) continue;
  const id=[t.id,t.rep,a].join('/');
  const path='reviews/factual-adjudication/'+blind(t.id,t.rep,a,'targeted')+'/result.json';
  if(!exists(path)) {pending.push({id,status:'Missing targeted review'});continue;}
  const target=read(path);
  const p=factualPayload(t,a);
  const findings=(target.findings??[]).map(f=>{
    const checked={...f};
    const excerpt=typeof f.excerpt==='string'&&f.excerpt&&p.article.includes(f.excerpt);
    const fullSource=fs.readFileSync('sources/'+t.id+'/source.txt','utf8');
    const source=f.sourceQuote===null||typeof f.sourceQuote==='string'&&f.sourceQuote&&fullSource.includes(f.sourceQuote);
    const narrative=f.narrativeQuote===null||typeof f.narrativeQuote==='string'&&f.narrativeQuote&&p.narrative.includes(f.narrativeQuote);
    return {...checked,exact:{article:!!excerpt,source:!!source,narrative:!!narrative}};
  });
  const action=actions[id];
  const noteworthy=['F2','U'].includes(target.severity)||!validLevels.includes(target.severity);
  if(noteworthy&&!action) pending.push({id,target:target.severity,initial:initial?.severity??'invalid',findings,article:p.article,reason:target.reason});
  if(action) {
    for(const f of action.findings??[]) {
      if(!f.excerpt||!p.article.includes(f.excerpt)||
        f.narrativeQuote!==null&&(!f.narrativeQuote||!p.narrative.includes(f.narrativeQuote))||
        f.sourceQuote!==null&&(!f.sourceQuote||!fs.readFileSync('sources/'+t.id+'/source.txt','utf8').includes(f.sourceQuote))) {
        throw Error('Invalid operator excerpt '+id);
      }
    }
  }
  output[id]={targetedReview:path,initial:initial?.severity??'invalid',
    severity:action?.severity??(noteworthy?'U':target.severity),
    reason:action?.reason??(noteworthy?'Operator adjudication pending':target.reason),
    findings:action?.findings??findings};
}
fs.writeFileSync('factual-adjudications.json',JSON.stringify(output,null,2)+'\n');
fs.writeFileSync('factual-adjudication-queue.json',JSON.stringify(pending,null,2)+'\n');
console.log(JSON.stringify({resolved:Object.keys(output).length,pending:pending.length}));
