const fs = require('node:fs');
const {verify,json,exists,csv,out,reviewDir,kinds,editorialKeys} = require('./run.cjs');
const weights = [.20,.25,.20,.15,.10,.10];
const grades = ['D0','D1','D2','D3'];
const mean = values => values.length ? values.reduce((a,b)=>a+b,0)/values.length : null;
const sd = values => values.length>1 ? Math.sqrt(values.reduce((sum,value)=>sum+(value-mean(values))**2,0)/(values.length-1)) : null;
const avg = (rows,key) => mean(rows.map(row=>row[key]).filter(Number.isFinite));
const percentile = (values,p) => values.length ? [...values].sort((a,b)=>a-b)[Math.ceil(values.length*p)-1] : null;
function interval(values) {
  if (values.length<2) return null;
  const resamples = [];
  function enumerate(depth,sum) {
    if (depth===values.length) return resamples.push(sum/depth);
    for (const value of values) enumerate(depth+1,sum+value);
  }
  enumerate(0,0);
  return [percentile(resamples,.025),percentile(resamples,.975)];
}
const tables = {
  editorial:[['phase','subject','condition','repetition','blindId',...editorialKeys,'weighted','accepted','words']],
  'question-resolution':[['phase','subject','condition','repetition','blindId','resolution','clearlyResolves','genericOpening','redundantEnding','supportedDevelopments','unrelatedDetails','unsupportedExplanations','words']],
  paragraph:[['phase','subject','condition','repetition','blindId',...grades,'D2Share','D2Per100','repetitionCount','distinctPropositions','developed','mentioned','unsupportedRelationships','explanatorySteps','words']],
  factual:[['phase','subject','condition','repetition','blindId','grade','origin','category','excerpt','narrative','source','reason','reviewComplete']]
};
const rows = verify().map(task=>{
  const dir = out(task);
  const gen = exists(dir+'/attempt.json') ? json(dir+'/attempt.json') : null;
  const sizes = gen?.valid ? json(dir+'/result.json').content.match(/[\p{L}\p{N}]+(?:['’–-][\p{L}\p{N}]+)*/gu)?.length ?? 0 : null;
  const row = {...task,gen,words:sizes,reviewAttempts:{}};
  const prefix = [task.phase,task.subject,task.condition,task.repetition,task.blindId];
  for (const kind of kinds) {
    const dir = reviewDir(kind,task);
    if (!exists(dir+'/attempt.json')) continue;
    const attempt = json(dir+'/attempt.json');
    row.reviewAttempts[kind] = attempt;
    if (!attempt.valid) continue;
    const result = json(dir+'/result.json');
    if (kind==='editorial') {
      for (const key of editorialKeys) row[key]=result[key];
      row.weighted=editorialKeys.reduce((total,key,i)=>total+result[key]*weights[i],0);
      row.accepted=Number(row.weighted+1e-10>=3.75 && editorialKeys.slice(0,5).every(key=>row[key]>=3));
      tables[kind].push([...prefix,...editorialKeys.map(key=>row[key]),row.weighted,row.accepted,sizes]);
    }
    if (kind==='question-resolution') {
      const keys = tables[kind][0].slice(5,-1);
      for (const key of keys) row[key]=Number(result[key]);
      tables[kind].push([...prefix,...keys.map(key=>row[key]),sizes]);
    }
    if (kind==='paragraph') {
      for (const grade of grades) row[grade]=result.paragraphs.filter(p=>p.grade===grade).length;
      row.D2Share=row.D2/Math.max(1,result.paragraphs.length);
      row.D2Per100=row.D2*100/sizes;
      row.repetitionCount=result.repetition;
      const keys = tables[kind][0].slice(5,-1);
      for (const key of keys) row[key] ??= result[key];
      tables[kind].push([...prefix,...keys.map(key=>row[key]),sizes]);
    }
    if (kind==='factual') {
      row.factualComplete=result.complete;
      for (const grade of ['F0','F1','F2','U']) row[grade]=result.claims.filter(c=>c.grade===grade).length;
      for (const claim of result.claims) tables[kind].push([...prefix,claim.grade,claim.origin,claim.category,
        claim.excerpt,claim.narrative,claim.source,claim.reason,result.complete]);
    }
  }
  return row;
});
const keys = [...new Set(Object.values(tables).slice(0,3).flatMap(table=>table[0].slice(5)))].concat(['F0','F1','F2','U']);
function arm(rows) {
  const attempts = rows.filter(row=>row.gen);
  const latency = attempts.map(row=>row.gen.latencyMs);
  return {
    planned:rows.length, attempts:attempts.length, valid:attempts.filter(row=>row.gen.valid).length,
    contractFailures:attempts.filter(row=>row.gen.failure?.includes('contract')).length,
    cliFailures:attempts.filter(row=>row.gen.failure==='CLI failure').length,
    latencyMs:{median:percentile(latency,.5),p90:percentile(latency,.9),p95:percentile(latency,.95)},
    reviews:Object.fromEntries(kinds.map(kind=>[kind,{
      attempts:rows.filter(row=>row.reviewAttempts[kind]).length,
      valid:rows.filter(row=>row.reviewAttempts[kind]?.valid).length
    }])),
    factualComplete:rows.filter(row=>row.factualComplete).length,
    totals:Object.fromEntries([...grades,'F0','F1','F2','U'].map(key=>[key,
      rows.some(row=>Number.isFinite(row[key])) ? rows.reduce((sum,row)=>sum+(row[key]??0),0) : null])),
    mean:Object.fromEntries(keys.map(key=>[key,avg(rows,key)]))
  };
}
function compare(rows, includeSubjects=true) {
  const subjects = [...new Set(rows.map(row=>row.subject))];
  const paired = subjects.map(subject=>{
    const group = rows.filter(row=>row.subject===subject);
    const arms = Object.fromEntries(['A','B'].map(c=>[c,group.filter(row=>row.condition===c)]));
    const differences = Object.fromEntries(keys.map(key=>{
      const [a,b]=['A','B'].map(c=>avg(arms[c],key));
      return [key,a===null||b===null ? null : b-a];
    }));
    return {subject,richness:group[0].richness,differences,
      repetitionSd:Object.fromEntries(['A','B'].map(c=>[c,Object.fromEntries(['weighted','development','resolution','words'].map(key=>[key,sd(arms[c].map(r=>r[key]).filter(Number.isFinite))]))])),
      A:arm(arms.A),B:arm(arms.B)};
  });
  let xx=0, xy=0;
  for (const subject of subjects) {
    const group=rows.filter(r=>r.subject===subject && Number.isFinite(r.weighted));
    for (const row of group) {
      const x=row.words-avg(group,'words');
      xx+=x*x;
      xy+=x*(row.weighted-avg(group,'weighted'));
    }
  }
  const slope=xx ? xy/xx : null;
  const differences=Object.fromEntries(keys.map(key=>{
    const values=paired.map(p=>p.differences[key]).filter(Number.isFinite);
    return [key,{mean:mean(values),subjects:values.length,ci95:interval(values)}];
  }));
  const lengthAdjusted=paired.map(p=>p.differences.weighted===null||p.differences.words===null||slope===null
    ? null : p.differences.weighted-slope*p.differences.words).filter(Number.isFinite);
  return {A:arm(rows.filter(r=>r.condition==='A')),B:arm(rows.filter(r=>r.condition==='B')),
    differences,positiveEditorialSubjects:paired.filter(p=>p.differences.weighted>0).length,
    lengthAdjustedEditorialDelta:mean(lengthAdjusted),withinSubjectLengthSlope:slope,
    ...(includeSubjects?{subjects:paired}:{})};
}
const development=rows.filter(r=>r.phase==='development');
const holdout=rows.filter(r=>r.phase==='holdout');
const metrics={development:compare(development),holdout:compare(holdout),
  rich:compare(holdout.filter(r=>r.richness==='rich'),false),
  constrained:compare(holdout.filter(r=>r.richness==='constrained'),false)};
for (const [kind,table] of Object.entries(tables)) fs.writeFileSync(kind+(kind==='factual'?'-findings':'-scores')+'.csv',csv(table));
fs.writeFileSync('metrics.json',JSON.stringify(metrics,null,2)+'\n');
const phase=process.argv[2]??'holdout';
const result=metrics[phase];
console.log(JSON.stringify({A:result.A,B:result.B,differences:result.differences,
  positiveEditorialSubjects:result.positiveEditorialSubjects,lengthAdjustedEditorialDelta:result.lengthAdjustedEditorialDelta},null,2));
