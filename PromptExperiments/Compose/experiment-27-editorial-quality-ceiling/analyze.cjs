const fs = require('node:fs');
process.chdir(__dirname);
const read = file => fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')):null;
const write = (file,value) => fs.writeFileSync(file,JSON.stringify(value,null,2)+'\n');
const mean = a => a.length?a.reduce((s,v)=>s+v,0)/a.length:null;
const pct = (a,p) => a.length?[...a].sort((a,b)=>a-b)[Math.floor((a.length-1)*p)]:null;
const median = values => {
  const sorted=[...values].sort((a,b)=>a-b);
  return sorted.length?mean([sorted[Math.floor((sorted.length-1)/2)],sorted[Math.floor(sorted.length/2)]]):null;
};
const weights = [20,25,20,15,10,10];
const score = scores => scores.reduce((s,v,i)=>s+v*weights[i],0)/100;
const plan = read('plan.json');
const adjudications = read('adjudications.json')??{};
const coverage = read('operator-coverage.json')??{};
const review = (t,type) => {
  const dir = 'reviews/'+type+'/'+t.phase+'/'+t.blindId;
  return read(dir+'/attempt.json')?.valid ? read(dir+'/parsed.json') : null;
};
const rows = plan.map(t=>{
  const dir = 'outputs/'+t.phase+'/'+t.condition+'/'+t.id;
  const attempt = read(dir+'/attempt.json');
  const article = read(dir+'/result.json')?.content;
  const editorial = review(t,'editorial');
  const repeat = review(t,'editorial-repeat');
  const paragraph = review(t,'paragraph');
  const primary = review(t,'factual');
  const secondary = review(t,'factual-adjudication')??review(t,'factual-indexed');
  const operator = coverage[t.blindId];
  if(operator) {
    const narrative=read(t.input).narrative.content;
    const source=fs.readFileSync('fixtures/'+t.subject+'/source.txt','utf8');
    for(const c of operator.claims) {
      if(!article?.includes(c.excerpt)||!source.includes(c.evidence)||!narrative.includes(c.evidence)) throw Error('Operator coverage evidence mismatch '+t.id);
    }
  }
  const factual = operator?{claims:operator.claims.map(c=>({...c,narrativeQuote:c.evidence,sourceQuote:c.evidence,origin:'Operator-confirmed faithful'}))}:primary??secondary;
  const apply = (claim,i) => {
    const verdict=adjudications[t.blindId+':'+i];
    if(verdict&&verdict.excerpt!==claim.excerpt) throw Error('Operator evidence mismatch '+t.id);
    return {...claim,...verdict};
  };
  const claims = factual?.claims.map(apply);
  const overall = editorial?score(editorial.scores):null;
  const flagged = c=>['F2','U'].includes(c.label)||c.boundaryDeviation;
  return {...t,attempt,article,editorial,repeat,paragraph,claims,overall,primaryFactual:!!primary,secondaryFactual:!!secondary,accepted:overall>=3.75&&editorial.scores.every(v=>v>=3),faithful:!!claims&&!claims.some(flagged)&&!(primary&&secondary?.claims.some(flagged)&&!operator),words:article?.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length??null};
});
const csv = (file,headers,items) => fs.writeFileSync(file,[headers,...items].map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\n')+'\n');
const ids = ['phase','subject','rep','condition','blindId'];
const key = r=>ids.map(k=>r[k]);
csv('editorial-scores.csv',[...ids,'opening','development','clarity','focus','ending','voice','overall','accepted','wordCount'],rows.map(r=>[...key(r),...(r.editorial?.scores??Array(6)),r.overall,r.accepted,r.words]));
csv('paragraph-scores.csv',[...ids,'paragraph','class','proposition','narrativeEvidence','sourceEvidence','repeats','relationship'],rows.flatMap(r=>(r.paragraph?.paragraphs??[]).map(p=>[...key(r),p.id,p.category,p.proposition,p.narrativeQuotes?.join(' | '),p.sourceQuotes?.join(' | '),p.repeats,p.relationship])));
csv('factual-findings.csv',[...ids,'label','excerpt','source','narrative','origin','category','boundaryDeviation','materiality','explanation'],rows.flatMap(r=>(r.claims??[]).map(c=>[...key(r),c.label,c.excerpt,c.sourceQuote,c.narrativeQuote,c.origin,c.category,c.boundaryDeviation,c.materiality,c.explanation])));
function summarize(group) {
  const reviewed=group.filter(r=>r.editorial);
  const paragraphs=group.flatMap(r=>r.paragraph?.paragraphs??[]);
  const claims=group.flatMap(r=>r.claims??[]);
  const attempts=group.filter(r=>r.attempt&&r.attempt.called!==false);
  const latencies=attempts.map(r=>r.attempt.latencyMs);
  const total=attempts.map(r=>r.attempt.latencyMs+(r.condition==='C'?(rows.find(a=>a.phase===r.phase&&a.id===r.id&&a.condition==='A')?.attempt?.latencyMs??0):0));
  const agreements=reviewed.filter(r=>r.repeat).map(r=>Math.abs(score(r.repeat.scores)-r.overall));
  const accepted=reviewed.filter(r=>r.accepted).length;
  return {planned:group.length,called:attempts.length,valid:group.filter(r=>r.attempt?.valid).length,editorialCoverage:reviewed.length,paragraphCoverage:group.filter(r=>r.paragraph).length,factualCoverage:group.filter(r=>r.claims).length,primaryFactualCoverage:group.filter(r=>r.primaryFactual).length,secondaryFactualCoverage:group.filter(r=>r.secondaryFactual).length,accepted,acceptance:group.length?accepted/group.length:null,reviewedAcceptance:reviewed.length?accepted/reviewed.length:null,overall:mean(reviewed.map(r=>r.overall)),median:median(reviewed.map(r=>r.overall)),criteria:weights.map((_,i)=>mean(reviewed.map(r=>r.editorial.scores[i]))),words:mean(group.map(r=>r.words).filter(v=>v!==null)),wordRange:[pct(group.map(r=>r.words).filter(v=>v!==null),0),pct(group.map(r=>r.words).filter(v=>v!==null),1)],paragraphClasses:Object.fromEntries(['D0','D1','D2','D3'].map(d=>[d,paragraphs.filter(p=>p.category===d).length])),repetitionRate:mean(paragraphs.map(p=>Number(p.repeats===true))),evidenceDispositions:Object.fromEntries(['developed','mentioned','omitted'].map(d=>[d,group.flatMap(r=>r.paragraph?.items??[]).filter(i=>i.status===d).length])),factualClasses:Object.fromEntries(['F0','F1','F2','U'].map(f=>[f,claims.filter(c=>c.label===f).length])),confirmedF2:claims.filter(c=>c.label==='F2'&&c.operatorConfirmed).length,boundaryDeviations:claims.filter(c=>c.boundaryDeviation).length,faithful:group.filter(r=>r.faithful).length,latencyMs:{mean:mean(latencies),p50:median(latencies),p95:pct(latencies,.95),effectiveMean:mean(total),effectiveP95:pct(total,.95)},repeatReviews:agreements.length,meanAbsoluteReviewerDifference:mean(agreements),reviewerAcceptanceDisagreements:reviewed.filter(r=>r.repeat&&r.accepted!==(score(r.repeat.scores)>=3.75&&r.repeat.scores.every(v=>v>=3))).length,tokenUsage:null,cost:null};
}
function bootstrap(values) {
  if(!values.length) return null;
  let state=27;
  const dist=Array.from({length:5000},()=>mean(values.map(()=>{state=(1664525*state+1013904223)>>>0;return values[Math.floor(state/2**32*values.length)];})));
  return [pct(dist,.025),pct(dist,.975)];
}
const metrics={};
for(const phase of ['development','holdout']) {
  const group=rows.filter(r=>r.phase===phase);
  const conditions=Object.fromEntries(['A','B','C'].map(c=>[c,summarize(group.filter(r=>r.condition===c))]));
  const subjects=[...new Set(group.map(r=>r.subject))].map(subject=>{
    const rr=group.filter(r=>r.subject===subject);
    const per=Object.fromEntries(['A','B','C'].map(c=>[c,summarize(rr.filter(r=>r.condition===c))]));
    const faithful=rr.filter(r=>r.condition==='B'&&r.faithful&&r.editorial).sort((a,b)=>b.overall-a.overall);
    const best=faithful[0];
    return {subject,richness:rr[0].richness,conditions:per,reference:best?.accepted?'R1':best&&per.A.overall!==null&&best.overall-per.A.overall>=.30?'R2':faithful.length<per.B.planned||per.A.overall===null?'R4':'R3',bestReference:best?{id:best.id,overall:best.overall,words:best.words}:null,bestBaseline:pct(rr.filter(r=>r.condition==='A'&&r.editorial).map(r=>r.overall),1),ranges:Object.fromEntries(['A','B','C'].map(c=>{const s=rr.filter(r=>r.condition===c&&r.editorial).map(r=>r.overall);return [c,[pct(s,0),pct(s,1)]];}))};
  });
  const paired=group.filter(c=>c.condition==='C').map(c=>{
    const a=group.find(r=>r.condition==='A'&&r.id===c.id);
    const deltas=c.editorial&&a.editorial?c.editorial.scores.map((v,i)=>v-a.editorial.scores[i]):null;
    const overall=deltas?score(deltas):null;
    const paraDelta=label=>c.paragraph&&a.paragraph?c.paragraph.paragraphs.filter(p=>p.category===label).length-a.paragraph.paragraphs.filter(p=>p.category===label).length:null;
    return {subject:c.subject,id:c.id,deltas,overall,words:c.words===null||a.words===null?null:c.words-a.words,D2:paraDelta('D2'),D0:paraDelta('D0'),editorialClass:overall===null?'invalid or unreviewed':overall>=.30?'score improvement':overall<=-.30?'editorial regression':'neutral score',factualReviewed:!!c.claims&&!!a.claims,draftLatency:a.attempt?.latencyMs,editLatency:c.attempt?.latencyMs};
  });
  const uncertainty=Object.fromEntries(['B','C'].map(c=>[c,Object.fromEntries(['acceptance','overall','development'].map(m=>{
    const value=(s,k)=>m==='development'?s.conditions[k].criteria[1]:s.conditions[k][m];
    return [m,bootstrap(subjects.filter(s=>value(s,c)!==null&&value(s,'A')!==null).map(s=>value(s,c)-value(s,'A')))];
  }))]));
  const richness=Object.fromEntries(['rich','moderate','constrained'].map(g=>[g,Object.fromEntries(['A','B','C'].map(c=>[c,summarize(group.filter(r=>r.condition===c&&r.richness===g))]))]));
  metrics[phase]={conditions,subjects,paired,uncertainty,richness};
}
write('metrics.json',metrics);
