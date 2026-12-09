const fs=require('node:fs');
const {frozen,article,blind,get}=require('./study.cjs');
const q=[];
for(const run of frozen()){
  const a=article(run);
  if(!a)continue;
  const reviews=['A','B'].map(k=>get('reviews/factual/'+blind(run,'factual')+'/'+k+'/result.json'));
  for(const [j,review] of reviews.entries()){
    if(!/^(F2|U)(?:$|\s|[—–:-])/.test(review?.verdict??''))continue;
    q.push({id:run.id,reviewer:j?'B':'A',verdict:review.verdict,findings:review.findings});
  }
}
fs.writeFileSync('factual-adjudication-queue.json',JSON.stringify(q,null,2)+'\n');
console.log(q.map(r=>r.id+' '+r.reviewer+' '+r.verdict+' '+JSON.stringify(r.findings)).join('\n'));
