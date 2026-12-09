const {fs,path,json,read,hash,write,git,exists}=require('./core.cjs');
const {subjects}=require('./prepare.cjs');
const {verify,slot,article,getReview,reviewSlot}=require('./run.cjs');
const {calculate}=require('./analyze.cjs');
const frozen=verify();
const decisions=json('evidence/selection-decisions.json');
const inventory=json('evidence/developer-value-inventory.json');
const adjud=exists('factual-adjudications.json')?json('factual-adjudications.json'):{};
const checks={};
function requireCheck(name,value) {
  checks[name]=!!value;
  if(!value)throw Error('Failed verification: '+name);
}
requireCheck('sourceCommit',git('rev-parse',frozen.sourceCommit)===frozen.sourceCommit);
requireCheck('subjectSplit',subjects.length===12&&subjects.filter(s=>s.phase==='holdout').length===8&&subjects.filter(s=>s.phase==='development').length===4&&subjects.find(s=>s.id==='builder-skills').phase==='holdout');
requireCheck('validEnrichment',json('validation/adjudications.json').validation.every(r=>r.verdict==='V0'));
requireCheck('holdoutLock',json('holdout-lock.json').freeze===hash('freeze.json'));
for(const s of subjects) {
  const aFile='handoffs/A/'+s.id+'.json',bFile='handoffs/B/'+s.id+'.json';
  const d=decisions[s.id];
  const a=json(aFile),b=json(bFile);
  const items=inventory[s.id].filter(x=>x.selected);
  requireCheck(s.id+' hashes',hash(aFile)===d.A&&hash(bFile)===d.B&&hash(d.originalInput)===d.A&&hash(d.source)===d.sourceHash);
  requireCheck(s.id+' claims',items.length<=3&&items.every(x=>x.supported&&x.quote.every(q=>read(d.source).includes(q))));
  const block='\n\n### Supporting Context\n'+items.map(x=>'- '+x.addition).join('\n');
  requireCheck(s.id+' original story',items.length?b.narrative.content.replace(block,'')===a.narrative.content:hash(aFile)===hash(bFile));
  requireCheck(s.id+' format',JSON.stringify(a.composition)===JSON.stringify(b.composition)&&a.composition.format==='Article');
}
let attempts=0, usable=0;
for(const t of frozen.plan) {
  for(const arm of ['A','B']) {
    const dir=slot(t,arm),key=t.id+'/r'+t.rep+'/'+arm;
    const generation=json(dir+'/request.json');
    requireCheck(key+' invocation',generation.inputHash===decisions[t.id][arm]&&generation.model===frozen.model&&generation.prompts==='production disk prompt tree'&&exists(dir+'/attempt.json'));
    attempts++;
    if(!article(t,arm))continue;
    usable++;
    for(const kind of ['discovery','curiosity','reader-value','developer-value','factual']) {
      const review=reviewSlot(t,arm,kind), request=json(review+'/request.json');
      requireCheck(key+' '+kind+' blind payload',request.payload.article===article(t,arm)&&!('arm' in request.payload)&&!('condition' in request.payload)&&exists(review+'/attempt.json'));
    }
    const replacement=adjud[key];
    if(replacement)for(const finding of replacement.findings) {
      requireCheck(key+' adjudication exact quote',article(t,arm).includes(finding.excerpt)&&(!finding.narrativeQuote||json('handoffs/'+arm+'/'+t.id+'.json').narrative.content.includes(finding.narrativeQuote))&&(!finding.sourceQuote||read(decisions[t.id].source).includes(finding.sourceQuote)));
    }
  }
  if(t.phase==='holdout'&&article(t,'A')&&article(t,'B')) {
    const d=reviewSlot(t,'pair','paired-preference');
    const {payload}=json(d+'/request.json');
    requireCheck(t.id+'/r'+t.rep+' randomized left and right',payload.left===article(t,t.left)&&payload.right===article(t,t.left==='A'?'B':'A')&&exists(d+'/attempt.json'));
  }
}
requireCheck('generationAttemptCount',attempts===88);
const actual=calculate('holdout').result;
requireCheck('metricsReplay',JSON.stringify(actual)===JSON.stringify(json('metrics.json')));
requireCheck('productionTree',!git('diff','--name-only',frozen.sourceCommit,'--','src','prompts'));
write('verification.json',{checks,counts:{attempts,usable},sourceCommit:frozen.sourceCommit},'w');
console.log(JSON.stringify({attempts,usable,checks:Object.keys(checks).length}));
