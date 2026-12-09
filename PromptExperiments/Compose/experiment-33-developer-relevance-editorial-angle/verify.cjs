const {verify,plan,article,result,reviewSlot,factualPayload,leftArm,slot,fields}=require('./study.cjs');
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const crypto=require('node:crypto');
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const exists=fs.existsSync;
const frozen=verify();
const lock=read('holdout-lock.json');
if (lock.freeze!==hash('freeze.json')) throw Error('Holdout lock mismatch');
const dev=new Set(plan.filter(x=>x.phase==='development').map(x=>x.id));
const hold=new Set(plan.filter(x=>x.phase==='holdout').map(x=>x.id));
if(dev.size!==4||hold.size!==8||[...dev].some(id=>hold.has(id))||!hold.has('builder-skills')) throw Error('Split mismatch');
const warnings=[];
let calls=0, reviews=0, validatedFactual=0, invalidArticles=0;
for(const t of plan) {
  for(const a of 'ABC') {
    const dir=slot(t,a);
    const input='handoffs/'+a+'/'+t.id+'.json';
    const request=read(dir+'/request.json');
    if(request.inputHash!==hash(input)||request.model!==frozen.model||request.promptFreeze!==lock.freeze) throw Error('Attempt provenance '+dir);
    if(!exists(dir+'/attempt.json')) throw Error('Missing attempt '+dir);
    calls++;
    const body=article(t,a);
    if(!body) {invalidArticles++;continue;}
    for(const k of [...Object.keys(fields),'factual']) {
      const review=reviewSlot(t,a,k);
      const reviewRequest=read(review+'/request.json');
      const expected=k==='factual'?factualPayload(t,a):{article:body};
      if(JSON.stringify(reviewRequest.payload)!==JSON.stringify(expected)) throw Error('Review payload mismatch '+review);
      if(!exists(review+'/attempt.json')) throw Error('Missing review attempt '+review);
      reviews++;
      const parsed=result(t,a,k);
      if(!parsed) warnings.push({review,status:'Invalid review'});
      if(k==='factual'&&parsed) validatedFactual++;
    }
  }
  for(const pair of ['AB','BC']) {
    const left=leftArm(t,pair),right=pair.replace(left,'');
    if(!article(t,left)||!article(t,right)) continue;
    const review=reviewSlot(t,pair,'paired-preference');
    const req=read(review+'/request.json');
    if(JSON.stringify(req.payload)!==JSON.stringify({left:article(t,left),right:article(t,right)})||!exists(review+'/attempt.json')) throw Error('Pair review mismatch '+review);
    reviews++;
    if(!result(t,pair,'paired-preference')) warnings.push({review,status:'Invalid review'});
  }
}
const rules=read('equivalence/adjudications.json');
for(const id of [...dev,...hold]) {
  const b=read('handoffs/B/'+id+'.json'),c=read('handoffs/C/'+id+'.json');
  c.narrative.content=c.narrative.content.replace(/^\*\*Editorial question:\*\* [^\n]+\n\n/m,'');
  if(JSON.stringify(b)!==JSON.stringify(c)||rules[id].verdict!=='E0'||hash('handoffs/A/'+id+'.json')!==hash('sources/'+id+'/compose.json')) throw Error('Handoff validation '+id);
}
const git=execFileSync('git',['status','--porcelain'],{encoding:'utf8'}).trim().split('\n').filter(Boolean);
const report={sourceCommit:frozen.sourceCommit,subjects:{development:[...dev],holdout:[...hold]},calls,invalidArticles,reviews,validatedFactual,warnings,
  branch:execFileSync('git',['branch','--show-current'],{encoding:'utf8'}).trim(),workingTree:git};
fs.writeFileSync('verification.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({calls,invalidArticles,reviews,validatedFactual,warnings:warnings.length},null,2));
