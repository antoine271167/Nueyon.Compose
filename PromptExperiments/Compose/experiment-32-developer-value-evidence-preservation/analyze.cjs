const {json,hash,write,exists,csv}=require('./core.cjs');
const {subjects}=require('./prepare.cjs');
const {verify,slot,article,getReview,weights,fields}=require('./run.cjs');
const sum=a=>a.reduce((x,y)=>x+y,0);
const mean=a=>a.length?sum(a)/a.length:null;
const present=a=>a.filter(x=>x!==null&&x!==undefined);
const median=a=>a.length?a.sort((x,y)=>x-y)[Math.floor(a.length/2)]:null;
const difference=(a,b)=>a===null||b===null?null:b-a;
const average=(r,keys)=>r?mean(keys.map(k=>r[k])):null;
const signs=(v)=>v.startsWith('left')?'left':v.startsWith('right')?'right':'tie';
const ci=values=>{
  if(values.length<2)return null;
  let state=32026;
  const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/2**32;};
  const draws=Array.from({length:10000},()=>mean(values.map(()=>values[Math.floor(rand()*values.length)]))).sort((a,b)=>a-b);
  return [draws[250],draws[9749]];
};
function calculate(phase) {
  const plan=verify().plan.filter(t=>t.phase===phase);
  const decisions=json('evidence/selection-decisions.json');
  const adjud=exists('factual-adjudications.json')?json('factual-adjudications.json'):{};
  const rows=[];
  const prefs=[];
  for(const t of plan) {
    for(const arm of ['A','B']) {
      const pub=article(t,arm);
      const dir=slot(t,arm);
      const log=exists(dir+'/attempt.json')?json(dir+'/attempt.json'):null;
      const valid=!!pub&&log?.code===0;
      const discovery=getReview(t,arm,'discovery'), curiosity=getReview(t,arm,'curiosity'), reader=getReview(t,arm,'reader-value'), dv=getReview(t,arm,'developer-value');
      const rawFactual=getReview(t,arm,'factual');
      const key=t.id+'/r'+t.rep+'/'+arm;
      const factual=adjud[key]||rawFactual;
      const quality=discovery?Object.entries(weights).reduce((n,[k,w])=>n+discovery[k]*w,0):null;
      const editorial=valid&&quality!==null&&quality>=3.75-1e-9&&discovery.prose&&['clarity','relevance','curiosity','specificity'].every(k=>discovery[k]>=3);
      const full=editorial&&['F0','F1'].includes(factual?.severity)&&!factual.findings.some(f=>f.severity==='F2'||f.severity==='U');
      rows.push({id:t.id,rep:t.rep,arm,eligible:!!decisions[t.id].selected.length,log:!!log,valid,words:pub?pub.trim().split(/\s+/).length:null,ms:log?.elapsedMs??null,quality,editorial,full,discovery,curiosity,reader,dv,factual,rawFactual,readerValue:average(reader,fields['reader-value']),interest:average(curiosity,fields.curiosity)});
    }
    const p=getReview(t,'pair','paired-preference');
    if(p) {
      const side=signs(p.verdict);
      prefs.push({id:t.id,rep:t.rep,left:t.left,winner:side==='tie'?'tie':side==='left'?t.left:t.left==='A'?'B':'A',...p});
    }
  }
  const metrics={};
  const accessors={quality:r=>r.quality,acceptance:r=>+r.full,editorial:r=>+r.editorial,curiosity:r=>r.discovery?.curiosity,interest:r=>r.interest,readerValue:r=>r.readerValue,specificity:r=>r.discovery?.specificity,exploration:r=>r.discovery?.exploration,readability:r=>r.discovery?.readability,words:r=>r.words,hype:r=>r.curiosity?+r.curiosity.hype:null};
  function pairSummary(pairs) {
    return Object.fromEntries(Object.entries(accessors).map(([k,fn])=>{
      const comparable=pairs.map(([a,b])=>[fn(a),fn(b)]).filter(x=>present(x).length===2);
      const A=mean(comparable.map(x=>x[0])), B=mean(comparable.map(x=>x[1]));
      return [k,{A,B,delta:difference(A,B),n:comparable.length,sdDelta:comparable.length>1?Math.sqrt(sum(comparable.map(x=>(x[1]-x[0]-(B-A))**2))/(comparable.length-1)):null}];
    }));
  }
  const pairs=rows.filter(r=>r.arm==='A').map(a=>[a,rows.find(r=>r.arm==='B'&&r.id===a.id&&r.rep===a.rep)]);
  const subjectStats=Object.fromEntries([...new Set(rows.map(r=>r.id))].map(id=>[id,pairSummary(pairs.filter(([a])=>a.id===id))]));
  for(const key of Object.keys(accessors)) {
    const subjects=Object.values(subjectStats).map(s=>s[key]).filter(s=>s.n);
    metrics[key]={A:mean(subjects.map(s=>s.A)),B:mean(subjects.map(s=>s.B)),delta:mean(subjects.map(s=>s.delta)),ci:ci(subjects.map(s=>s.delta)),n:subjects.length};
  }
  const aggregate={};
  const evidenceInventory=json('evidence/developer-value-inventory.json');
  for(const arm of ['A','B']) {
    const rr=rows.filter(r=>r.arm===arm);
    const eligible=rr.filter(r=>r.eligible&&r.dv);
    const units=eligible.flatMap(r=>r.dv.units.map(u=>({...u,category:evidenceInventory[r.id].find(e=>e.id===u.id).category})));
    const utilization=u=>({total:u.length,U0:u.filter(x=>x.status==='U0').length,U1:u.filter(x=>x.status==='U1').length,U2:u.filter(x=>x.status==='U2').length,U3:u.filter(x=>x.status==='U3').length,rate:mean(u.map(x=>+(x.status==='U2')))});
    aggregate[arm]={attempted:rr.filter(r=>r.log).length,valid:rr.filter(r=>r.valid).length,n:rr.length,full:rr.filter(r=>r.full).length,editorial:rr.filter(r=>r.editorial).length,latencyMedian:median(present(rr.map(r=>r.ms))),coverage:Object.fromEntries(['discovery','curiosity','reader','dv','factual','rawFactual'].map(k=>[k,rr.filter(r=>r[k]).length])),evidence:utilization(units),evidenceByCategory:Object.fromEntries([...new Set(units.map(u=>u.category))].map(cat=>[cat,utilization(units.filter(u=>u.category===cat))])),eligibleOutputs:eligible.length,outputUse:mean(eligible.map(r=>+r.dv.units.some(u=>u.status==='U2'))),developerValue:Object.fromEntries(fields['developer-value'].map(k=>[k,mean(rr.map(r=>r.dv?.[k]).filter(Number.isInteger))])),factual:Object.fromEntries(['F0','F1','F2','U'].map(k=>[k,rr.filter(r=>r.factual?.severity===k).length])),composeF2:rr.filter(r=>r.factual?.findings.some(f=>f.severity==='F2'&&f.origin==='compose')).length};
  }
  const group=filter=>pairSummary(pairs.filter(([a,b])=>filter(a,b)));
  const controls=group(a=>!a.eligible);
  const similar=group((a,b)=>a.eligible&&a.words&&b.words&&b.words<=a.words*1.05);
  const longer=group((a,b)=>a.eligible&&a.words&&b.words&&b.words>a.words*1.05);
  const similarSubjects=new Set(pairs.filter(([a,b])=>a.eligible&&a.words&&b.words&&b.words<=a.words*1.05&&a.reader&&b.reader).map(([a])=>a.id)).size;
  const preference={A:prefs.filter(p=>p.winner==='A').length,B:prefs.filter(p=>p.winner==='B').length,tie:prefs.filter(p=>p.winner==='tie').length,usefulBWins:prefs.filter(p=>p.winner==='B'&&['usefulness','earned-curiosity','both'].includes(p.basis)).length};
  preference.BDecisive=preference.A+preference.B?preference.B/(preference.A+preference.B):null;
  const result={phase,aggregate,metrics,subjectStats,controls,similar,similarSubjects,longer,preference};
  return {result,rows,prefs};
}
function save(phase) {
  const {result,rows,prefs}=calculate(phase);
  const p=phase==='development'?'development-analysis/':'';
  const save=(file,value)=>write(p+file,value,'w');
  save('metrics.json',result);
  save('discovery-scores.csv',csv([['id','repeat','arm','valid','quality','editorial','full',...Object.keys(weights),'words'],...rows.map(r=>[r.id,r.rep,r.arm,r.valid,r.quality,r.editorial,r.full,...Object.keys(weights).map(k=>r.discovery?.[k]),r.words])]));
  save('reader-value-scores.csv',csv([['id','repeat','arm','readerValue','independentCuriosity',...fields['reader-value']],...rows.map(r=>[r.id,r.rep,r.arm,r.readerValue,r.interest,...fields['reader-value'].map(k=>r.reader?.[k])])]));
  save('developer-value-utilization.csv',csv([['id','repeat','arm','unit','status','excerpt','reason'],...rows.flatMap(r=>(r.dv?.units||[]).map(u=>[r.id,r.rep,r.arm,u.id,u.status,u.excerpt,u.reason]))]));
  if(prefs.length) save('paired-preference.csv',csv([['id','repeat','left','winner','verdict','basis','rationale'],...prefs.map(r=>[r.id,r.rep,r.left,r.winner,r.verdict,r.basis,r.rationale])]));
  save('factual-findings.csv',csv([['id','repeat','arm','overall','severity','excerpt','source','narrative','origin','kind','explanation'],...rows.flatMap(r=>(r.factual?.findings.length?r.factual.findings:[{}]).map(f=>[r.id,r.rep,r.arm,r.factual?.severity||'UNREVIEWED',f.severity,f.excerpt,f.sourceQuote,f.narrativeQuote,f.origin,f.kind,f.explanation]))]));
  console.log(JSON.stringify({aggregate:result.aggregate,metrics:result.metrics,preference:result.preference}));
  return result;
}
if(require.main===module)save(process.argv[2]||'holdout');
module.exports={calculate,save};
