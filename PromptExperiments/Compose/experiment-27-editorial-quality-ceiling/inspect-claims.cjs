const fs=require('node:fs');
process.chdir(__dirname);
const read=file=>fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')):null;
const plan=read('plan.json');
const phase=process.argv[2];
for(const t of plan.filter(t=>t.phase===phase)) {
  for(const kind of ['factual','factual-adjudication','factual-indexed']) {
    const dir='reviews/'+kind+'/'+phase+'/'+t.blindId;
    if(!read(dir+'/attempt.json')?.valid) continue;
    const claims=read(dir+'/parsed.json').claims;
    for(const [i,c] of claims.entries()) {
      if(!['F2','U'].includes(c.label)&&!c.boundaryDeviation) continue;
      console.log(JSON.stringify({id:t.id,condition:t.condition,claimIndex:i,blindId:t.blindId,kind,...c}));
    }
  }
}
