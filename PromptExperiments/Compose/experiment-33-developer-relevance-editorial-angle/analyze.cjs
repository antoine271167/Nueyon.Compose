const {plan,article,result,fields,weights,leftArm,slot,reviewSlot,verify,wc} = require('./study.cjs');
const fs=require('node:fs');
const {csv}=require('../experiment-32-developer-value-evidence-preservation/core.cjs');
process.chdir(__dirname);
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const exists=fs.existsSync;
const save=(f,v)=>fs.writeFileSync(f,typeof v==='string'?v:JSON.stringify(v,null,2)+'\n');
const mean=x=>x.length?x.reduce((a,b)=>a+b,0)/x.length:null;
const average=(o,keys)=>mean(keys.map(k=>o[k]));
const sd=x=>x.length>1?Math.sqrt(mean(x.map(v=>(v-mean(x))**2))):null;
const validNumber=Number.isFinite;
const phase=process.argv[2]||'holdout';
const prefix=phase==='development'?'development-analysis/':'';
fs.mkdirSync(prefix||'.',{recursive:true});
const frozen=verify(), adjudication=read('equivalence/adjudications.json');
const resolved=exists('factual-adjudications.json')?read('factual-adjudications.json'):{};
const tasks=plan.filter(t=>t.phase===phase);
const rows=[],pairs=[],factual=[];
const keys=['quality','curiosity','relevance','specificity','readability','exploration','framingRelevance','readerValue','independentCuriosity','words','acceptance','editorial','hype','latency'];
for(const t of tasks) {
  for(const a of 'ABC') {
    const body=article(t,a);
    const reviews=Object.fromEntries([...Object.keys(fields),'factual'].map(k=>[k,result(t,a,k)]));
    const {discovery:d,curiosity:c,relevance:r,'reader-value':v,factual:f}=reviews;
    const id=t.id+'/'+t.rep+'/'+a;
    const adjudicated=resolved[id];
    const severity=adjudicated?.severity??(f?.severity==='F0'||f?.severity==='F1'?f.severity:'U');
    const quality=d?Object.entries(weights).reduce((s,[k,w])=>s+d[k]*w,0):null;
    const editorial=d&&c?Number(quality>=3.75-1e-10&&['clarity','relevance','curiosity','specificity'].every(k=>d[k]>=3)&&d.prose&&!c.hype):0;
    const attemptPath=slot(t,a)+'/attempt.json';
    const attempt=exists(attemptPath)?read(attemptPath):null;
    rows.push({id:t.id,rep:t.rep,arm:a,valid:!!body,attempt:!!attempt,exit:attempt?.code??null,
      quality,curiosity:d?.curiosity??null,relevance:d?.relevance??null,specificity:d?.specificity??null,
      readability:d?.readability??null,exploration:d?.exploration??null,framingRelevance:r?.F2??null,
      readerValue:v?average(v,fields['reader-value']):null,independentCuriosity:c?average(c,fields.curiosity):null,
      words:body?wc(body):null,acceptance:Number(editorial&&['F0','F1'].includes(severity)),editorial,
      hype:c?Number(c.hype):null,latency:attempt?.elapsedMs??null,severity,
      missing:Object.entries(reviews).filter(([,x])=>!x).map(([k])=>k),
      discovery:d,relevanceReview:r,readerReview:v});
    const rawPath=reviewSlot(t,a,'factual')+'/result.json';
    const raw=exists(rawPath)?read(rawPath):null;
    for(const finding of raw?.findings??[]) factual.push({id:t.id,rep:t.rep,arm:a,reviewValidated:!!f,final:severity,...finding,adjudication:adjudicated?.reason??''});
    if(!raw?.findings?.length) factual.push({id:t.id,rep:t.rep,arm:a,reviewValidated:!!f,final:severity,severity:raw?.severity??'U',adjudication:adjudicated?.reason??''});
  }
  for(const contrast of ['AB','BC']) {
    const review=result(t,contrast,'paired-preference');
    const left=leftArm(t,contrast),right=contrast.replace(left,'');
    pairs.push({id:t.id,rep:t.rep,contrast,left,right,winner:review?(review.verdict==='tie'?'tie':review.verdict.startsWith('left')?left:right):null,
      verdict:review?.verdict??null,basis:review?.basis??null,rationale:review?.rationale??null,grade:adjudication[t.id].grade,
      available:!!(article(t,left)&&article(t,right))});
  }
}
function table(filename,records,columns) {
  save(prefix+filename,csv([columns,...records.map(r=>columns.map(k=>r[k]))]));
}
const basic=['id','rep','arm'];
table('discovery-scores.csv',rows.map(r=>({...r,...r.discovery})),[...basic,...fields.discovery,'prose','quality','editorial','acceptance','words','severity']);
table('relevance-scores.csv',rows.map(r=>({...r,...r.relevanceReview})),[...basic,...fields.relevance,'rationale']);
table('reader-value-scores.csv',rows.map(r=>({...r,...r.readerReview})),[...basic,...fields['reader-value'],'readerValue','rationale']);
table('paired-preference.csv',pairs,Object.keys(pairs[0]));
table('factual-findings.csv',factual,[...basic,'reviewValidated','final','severity','excerpt','sourceQuote','narrativeQuote','origin','kind','explanation','adjudication']);
const ids=[...new Set(tasks.map(t=>t.id))];
function summarize(items) {
  const values=Object.fromEntries(keys.map(k=>[k,mean(items.map(r=>r[k]).filter(validNumber))]));
  return {...values,valid:items.filter(r=>r.valid).length,attempts:items.filter(r=>r.attempt).length,scheduled:items.length,
    reviewMissing:Object.fromEntries([...Object.keys(fields),'factual'].map(k=>[k,items.filter(r=>r.missing.includes(k)).length])),
    factual:Object.fromEntries(['F0','F1','F2','U'].map(k=>[k,items.filter(r=>r.severity===k).length])),
    outputQualitySd:sd(items.map(r=>r.quality).filter(validNumber))};
}
const bySubject=Object.fromEntries(ids.map(id=>[id,Object.fromEntries([... 'ABC'].map(a=>[a,summarize(rows.filter(r=>r.id===id&&r.arm===a))]))]));
const primary=ids.filter(id=>adjudication[id].grade==='G0'&&adjudication[id].verdict==='E0');
const controls=ids.filter(id=>!primary.includes(id));
let rng=33;
function random() {rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296;}
function interval(values) {
  if(values.length<2) return null;
  const draws=Array.from({length:5000},()=>mean(values.map(()=>values[Math.floor(random()*values.length)]))).sort((a,b)=>a-b);
  return [draws[125],draws[4874]];
}
function change(cohort,contrast) {
  const [a,b]=contrast;
  const perSubject=Object.fromEntries(cohort.map(id=>[id,Object.fromEntries(keys.map(k=>{
    const x=bySubject[id][a][k], y=bySubject[id][b][k];
    return [k,validNumber(x)&&validNumber(y)?y-x:null];
  }))]));
  const estimates=Object.fromEntries(keys.map(k=>{
    const values=Object.values(perSubject).map(r=>r[k]).filter(validNumber);
    return [k,{delta:mean(values),interval:interval(values),subjects:values.length}];
  }));
  return {perSubject,estimates,positiveSubjects:Object.values(perSubject).filter(r=>r.quality>0).length};
}
function preference(cohort,contrast) {
  const [a,b]=contrast;
  const chosen=pairs.filter(r=>cohort.includes(r.id)&&r.contrast===contrast);
  const winB=chosen.filter(r=>r.winner===b), winA=chosen.filter(r=>r.winner===a);
  return {scheduled:chosen.length,a:winA.length,b:winB.length,ties:chosen.filter(r=>r.winner==='tie').length,
    missing:chosen.filter(r=>r.winner===null).length,unavailable:chosen.filter(r=>!r.available).length,
    bDecisive:winA.length+winB.length?winB.length/(winA.length+winB.length):null,
    bWinSubjects:[...new Set(winB.map(r=>r.id))],bRelevantWins:winB.filter(r=>['relevance','earned-curiosity','both'].includes(r.basis)).length,
    bySubject:Object.fromEntries(cohort.map(id=>[id,chosen.filter(r=>r.id===id).map(r=>r.winner)]))};
}
const arms=Object.fromEntries([... 'ABC'].map(a=>[a,summarize(rows.filter(r=>r.arm===a))]));
const m={phase,arms,bySubject,primary,controls,contrasts:{AB:change(ids,'AB'),BC:change(primary,'BC'),BCAll:change(ids,'BC'),BCControls:change(controls,'BC'),AC:change(ids,'AC')},
  preference:{AB:preference(ids,'AB'),BC:preference(primary,'BC'),BCAll:preference(ids,'BC'),BCControls:preference(controls,'BC')},
  planned:rows.length,attempts:rows.filter(r=>r.attempt).length,valid:rows.filter(r=>r.valid).length,
  medianLatency:Object.fromEntries([... 'ABC'].map(a=>{const values=rows.filter(r=>r.arm===a).map(r=>r.latency).filter(validNumber).sort((a,b)=>a-b);return [a,values[Math.floor(values.length/2)]??null];})),
  gates:frozen.gates};
save(prefix+'metrics.json',m);
