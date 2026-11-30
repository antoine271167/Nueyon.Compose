// Post-run audit. The frozen primary analysis remains in analyze.cjs.
const fs = require('node:fs');
const path = require('node:path');
const {verify,json,exists,out,reviewDir,kinds,editorialKeys} = require('./run.cjs');
const weights = [.20,.25,.20,.15,.10,.10];
const plan = verify();
const deliveryDefects = [];
const primary = [];
const counts = {generation:0,reviews:0,validReviews:0};
for (const task of plan) {
  const dir = out(task);
  if (!exists(dir+'/started.json') || !exists(dir+'/attempt.json')) throw Error('Generation unaccounted: '+dir);
  counts.generation++;
  const attempt = json(dir+'/attempt.json');
  const log = fs.readFileSync(dir+'/stderr.log','utf8');
  const expected = task.condition==='A'?'prompts/A-production':`prompts/B-reader-question/${task.subject}`;
  if (!log.replaceAll('\\','/').includes('/'+expected+').')) throw Error('Prompt tree unverified: '+dir);
  if (!attempt.valid) continue;
  const article = json(dir+'/result.json').content;
  let nested = false;
  try { nested = typeof JSON.parse(article)?.content==='string'; } catch {}
  if (nested) deliveryDefects.push({phase:task.phase,condition:task.condition,id:task.id,blindId:task.blindId});
  for (const kind of kinds) {
    const review = reviewDir(kind,task);
    if (!exists(review+'/started.json') || !exists(review+'/attempt.json')) throw Error('Review unaccounted: '+review);
    counts.reviews++;
    const reviewAttempt=json(review+'/attempt.json');
    const request=fs.readFileSync(review+'/request.txt','utf8');
    const payload=JSON.parse(request.slice(request.lastIndexOf('\n')+1));
    if (payload.article!==article) throw Error('Article linkage mismatch: '+review);
    if (kind==='editorial' && Object.keys(payload).join()!=='article') throw Error('Editorial blinding mismatch: '+review);
    if (!reviewAttempt.valid) continue;
    counts.validReviews++;
    if (kind==='editorial' && task.phase==='holdout') {
      const score=json(review+'/result.json');
      const weighted=editorialKeys.reduce((sum,key,i)=>sum+weights[i]*score[key],0);
      primary.push({...task,nested,weighted,accepted:weighted+1e-10>=3.75 && editorialKeys.slice(0,5).every(key=>score[key]>=3)});
    }
  }
}
const mean = values => values.reduce((total,x)=>total+x,0)/values.length;
const sensitivity = ['A','B'].map(condition=>{
  const rows=primary.filter(r=>r.condition===condition);
  const clean=rows.filter(r=>!r.nested);
  return {condition,scored:rows.length,readable:clean.length,
    cleanOnlyMean:mean(clean.map(r=>r.weighted)),cleanOnlyAcceptance:mean(clean.map(r=>Number(r.accepted))),
    deliveredAcceptance:mean(rows.map(r=>Number(r.accepted && !r.nested)))};
});
const data={counts,deliveryDefects,sensitivity};
fs.writeFileSync(path.resolve('audit.json'),JSON.stringify(data,null,2)+'\n');
console.log(JSON.stringify(data));
