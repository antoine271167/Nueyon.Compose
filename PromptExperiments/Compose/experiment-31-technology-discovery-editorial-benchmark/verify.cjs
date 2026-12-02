const crypto = require('node:crypto');
const path = require('node:path');
const { write, read, json, exists, verify, hash, git, files, fields,
  subjects, packet, narrative, slot, validAt, reviewDir } = require('./run.cjs');
const f = verify();
if (git(['branch','--show-current']) !== 'main' || git(['diff','--name-only',f.sourceCommit,'--','src'])) throw Error('Production or branch drift');
const digest = value => crypto.createHash('sha256').update(value).digest('hex');
for (const file of files('prompts/A-production')) {
  const relative = file.slice('prompts/A-production/'.length);
  if (hash(file) !== hash(path.join('../../../src/Nueyon.Compose.Application/Prompts',relative))) throw Error('Baseline differs: ' + file);
}
for (const s of subjects) {
  const p = packet(s.id);
  const meta = json('fixtures/'+s.id+'/metadata.json');
  if (p.url !== meta.url || p.published !== meta['article:published_time'] || !Number.isFinite(Date.parse(p.published))) throw Error('Invalid provenance: '+s.id);
  const archive = read('fixtures/'+s.id+'/source.txt') + (p.supplementarySource ? read('fixtures/union/source.txt') : '');
  if (!p.evidence.every(q=>archive.includes(q))) throw Error('Source quote missing: '+s.id);
  if (narrative(s.id) !== json('fixtures/'+s.id+'/upstream/result.json').content) throw Error('Narrative drift: '+s.id);
  const tasks = f.plan.filter(t=>t.id===s.id);
  if (!tasks.every(t=>t.phase===s.phase) || tasks.length!==f.reps[s.phase] ||
    tasks.some((t,i)=>i>0 && t.order[0]===tasks[i-1].order[0])) throw Error('Invalid split/order for '+s.id);
  for (const [arm,folder] of [['A','A-production'],['B','B-technology-discovery']]) {
    const template=read('prompts/'+folder+'/Compose/Compose.article.user.prompt.md');
    const rendered=template.replace(/^\uFEFF/,'').replace(/\{\{(Format|NarrativeContent)\}\}/g,
      (whole,key)=>key==='Format'?'Article':narrative(s.id));
    write('rendered-prompts/'+s.id+'-'+arm+'.md',rendered,'w');
  }
}
const reviewCounts = {valid:0,invalid:0};
const stats = {development:{A:0,B:0},holdout:{A:0,B:0}};
const failures = [];
function check(dir,article) {
  const raw = json(dir+'/attempt.json');
  if (exists(dir+'/invalid.json')) { reviewCounts.invalid++; return; }
  const result = json(dir+'/result.json');
  const parsed = JSON.parse(raw.stdout.trim().replace(/^```(?:json)?\s*|\s*```$/gi,''));
  if (JSON.stringify(parsed)!==JSON.stringify(result)) throw Error('Parsed review differs from raw: '+dir);
  if (article !== undefined && json(dir+'/request.json').payload.article !== article) throw Error('Review article mismatch: '+dir);
  reviewCounts.valid++;
}
const supplemental = {adequacy:0, adjudication:0, legacyRecovery:0, probe:0};
for (const s of subjects) for (const n of [1,2]) {
  check('fixtures/'+s.id+'/adequacy-'+n);
  supplemental.adequacy++;
}
check('preflight/reviewer');
supplemental.probe++;
for (const t of f.plan) {
  for (const a of ['A','B']) {
    const dir=slot(t,a);
    const expected = 'fixtures/'+t.id+'/compose.json';
    const req=json(dir+'/request.json'), log=json(dir+'/attempt.json');
    const arm = a==='A' ? 'A-production' : 'B-technology-discovery';
    const root = 'prompts/'+arm+'/Compose/Compose.';
    if (req.inputHash!==hash(expected) || req.narrativeHash!==digest(narrative(t.id)) ||
        req.articlePromptHash!==hash(root+'article.user.prompt.md') ||
        req.systemPromptHash!==hash(root+'system.prompt.md') || req.model!==f.model) throw Error('Generation mismatch: '+dir);
    if (!validAt(dir)) { failures.push({dir,code:log.code}); continue; }
    stats[t.phase][a]++;
    const article=json(dir+'/result.json').content;
    if (read(dir+'/publication.md')!==article+'\n\n[Source announcement]('+t.url+')\n') throw Error('Bad rendering: '+dir);
    for (const kind of [...Object.keys(fields),'factual']) {
      const location=reviewDir(kind,t,a);
      check(location,article);
      if (exists(location+'/recovery/request.json')) {
        check(location+'/recovery',article);
        supplemental.legacyRecovery++;
      }
      if (t.rep===1 && ['discovery','factual'].includes(kind)) check(reviewDir(kind,t,a,true),article);
    }
    const audit='reviews/adjudication/'+t.blind[a];
    if (exists(audit+'/request.json')) {
      check(audit,article);
      supplemental.adjudication++;
    }
  }
  if (t.phase==='holdout' && ['A','B'].every(a=>validAt(slot(t,a)))) {
    const dir=reviewDir('paired-preference',t,'pair');
    check(dir);
    const {payload}=json(dir+'/request.json');
    const right=t.left==='A'?'B':'A';
    if (payload.left!==json(slot(t,t.left)+'/result.json').content ||
        payload.right!==json(slot(t,right)+'/result.json').content ||
        Object.keys(payload).join(',')!=='left,right') throw Error('Pair ordering mismatch: '+dir);
  }
}
if (json('holdout-lock.json').freeze!==hash('freeze.json')) throw Error('Holdout lock differs');
const rejected=files('preflight/rejected-development-launches').filter(file=>file.endsWith('/attempt.json'));
for (const file of rejected) {
  const log=json(file);
  if (log.code!==2 || !log.stderr.includes('Prompt file is missing')) throw Error('Unexpected rejected launch');
}
const summary={sourceCommit:f.sourceCommit, sourceCount:subjects.length, verifiedNarratives:subjects.length,
  plannedGenerations:f.plan.length*2, validGenerations:stats, generationFailures:failures,
  rejectedBeforeProvider:rejected.length, reviewAttempts:reviewCounts, supplemental, promptDifferenceOnly:true,
  pairedInputIdentity:true, randomizedPairRequestsVerified:true, productionDiff:false};
write('verification.json',summary,'w');
console.log(JSON.stringify(summary,null,2));
