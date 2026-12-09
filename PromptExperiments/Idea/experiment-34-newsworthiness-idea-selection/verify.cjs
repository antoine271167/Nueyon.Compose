const fs=require('node:fs');
const {frozen,inventory,source,get,pipelineDir,stageOrder}=require('./study.cjs');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const plan=frozen();
const selected=get('ideas/selections.json');
const lock=get('freeze.json');
const subjects=inventory();
const all=fs.readdirSync('.',{recursive:true}).map(f=>f.replaceAll('\\','/'));
assert.equal(subjects.length,30);
assert.equal(new Set(subjects.map(s=>s.url)).size,30);
for(const s of subjects){
  assert.equal(hash(s.file),s.sha256);
  assert.match(s.published,/^2026-\d{2}-\d{2}$/);
  assert.ok(source(s).includes(s.url)&&source(s).includes(s.published));
  for (const reviewer of ['A','B']){
    const dir='newsworthiness/raw-reviews/'+s.id+'/'+reviewer;
    assert.equal(get(dir+'/request.json').payload.source,source(s));
    assert.equal(get(dir+'/attempt.json').code,0);
    assert.ok(get(dir+'/result.json'));
  }
}
const counts={};
for(const run of plan){
  const dir=pipelineDir(run);
  const subject=subjects.find(s=>s.id===run.subject);
  const idea=selected.find(s=>s.id===run.subject)[run.condition].idea;
  const research=get(dir+'/research/input.json');
  if(research)assert.deepEqual(research,{input:{content:source(subject)},selectedIdea:{idea}});
  const synthesis=get(dir+'/synthesis/input.json');
  if(synthesis)assert.deepEqual(synthesis.selectedIdea,idea);
  const narrative=get(dir+'/narrative/input.json');
  if(narrative)assert.deepEqual(narrative,{selectedIdea:idea,synthesis:{content:get(dir+'/synthesis/result.json').content}});
  const compose=get(dir+'/compose/input.json');
  if(compose)assert.deepEqual(compose,{narrative:{content:get(dir+'/narrative/result.json').content},composition:{format:'Article'}});
  for(const name of stageOrder){
    const folder=dir+'/'+name;
    const runRecord=get(folder+'/attempt.json');
    if(!runRecord)continue;
    assert.equal(get(folder+'/request.json').inputHash,hash(folder+'/input.json'));
    assert.equal(get(folder+'/request.json').alias,'gpt-6-luna');
    if(runRecord.code===0)assert.match(runRecord.stderr,/Prompts: disk /);
    counts[name]??={launched:0,success:0};
    counts[name].launched++;
    counts[name].success+=runRecord.code===0;
  }
}
const requests=all.filter(f=>f.endsWith('/request.json'));
assert.ok(requests.every(f=>get(f.replace(/request\.json$/,'attempt.json'))));
assert.ok(get('source-lock.json').created<get('subject-lock.json').created);
assert.ok(get('subject-lock.json').created<lock.created);
const result={sourceCommit:get('source-lock.json').commit,sources:subjects.length,reviewSessions:60,
  runsPlanned:plan.length,counts,requests:requests.length,checked:['source and prompt hashes','normalized URL/date presence','raw review requests and results','matching source bytes and Idea handoffs','production Article format','CLI request hashes and model alias','no incomplete request records','lock timestamp ordering']};
fs.writeFileSync('verification.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
