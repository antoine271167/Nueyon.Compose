const prev = '../experiment-32-developer-value-evidence-preservation';
const {fs,path,crypto,repo,old,cli,prompts,model,read,json,hash,exists,write,git,attempt,pool,review} = require(prev+'/core.cjs');
const {subjects} = require(prev+'/prepare.cjs');
process.chdir(__dirname);
const rubric = json(old+'/review-instructions.json');
const priorEvidence = json(prev+'/evidence/developer-value-inventory.json');
const angles = {
  document: ['R3','How can .NET developers compare extraction providers through a common API?'],
  'visual-studio': ['R2','How can reviewers get oriented in a large pull request?','G1'],
  nuget: ['R2','How can package maintainers stage a package before making it public?'],
  durable: ['R3','How does the Durable extension separate completed requests from conversation history?','G1'],
  'builder-skills': ['R2','How can developers give compatible coding agents framework-specific guidance when building Microsoft Agent Framework applications?'],
  'cosmos-memory': ['R2','How can Python agent developers try recalling derived memories across sessions?'],
  union: ['R3','How can C# developers model a fixed set of case types and check switch expressions for exhaustiveness?'],
  maui: ['R1','What can developers check when validating an existing app under the new CoreCLR default?'],
  arm64: ['R1','How can .NET developers start assessing a Windows project for Arm64 migration blockers?'],
  'foundry-eval': ['R3','How can developers evaluate a conversational agent across a whole conversation?','G1'],
  devops: ['R2','How can developers start a Copilot agent session against Azure Repos?','G1'],
  a2a: ['R2','How can .NET developers call a remote A2A agent through the same methods as a local AIAgent?'],
};
const weights = {clarity:.2,relevance:.2,curiosity:.2,specificity:.2,readability:.1,exploration:.1};
const relevance = 'Independently assess developer-focused technology discovery. Score integer 1 (poor) through 5 (exceptional) for F1 recognizable developer task, F2 relevance connection (framing score, separate from factual severity), F3 earned curiosity, F4 concrete specificity, F5 coherent editorial focus, F6 factual restraint as perceived from text. Return {F1,F2,F3,F4,F5,F6,rationale}.';
const pair = rubric['paired-preference']+' Use basis relevance, earned-curiosity, both, usefulness or other. Consider naturalness as well.';
const fields = {discovery:Object.keys(weights),relevance:['F1','F2','F3','F4','F5','F6'],curiosity:['opening','opportunity','reason','earned','explore'],'reader-value':['awareness','clarity','relevance','context','economy','invitation']};
const wc = s => s.trim().split(/\s+/).length;
const blind = (...parts) => crypto.createHash('sha256').update(JSON.stringify(['experiment33-v1',...parts])).digest('hex').slice(0,20);
const handoff = (id, arm) => 'handoffs/'+arm+'/'+id+'.json';
const narrative = (id,arm) => json(handoff(id,arm)).narrative.content;
const packet = id => json('sources/'+id+'/packet.json');
const source = id => read('sources/'+id+'/source.txt');
const decisions = () => json('evidence/angle-selection.json');
const plan = subjects.flatMap((s,i)=>Array.from({length:s.phase==='holdout'?4:3},(_,r)=>({
  id:s.id,phase:s.phase,rep:r+1,order:['ABC','BCA','CAB'][(i+r)%3].split('')
})));
const slot = (t,a) => 'outputs/'+t.phase+'/'+t.id+'/r'+t.rep+'/'+a;
const reviewSlot = (t,a,k) => 'reviews/'+k+'/'+blind(t.id,t.rep,a,k);
const article = (t,a) => {
  const name=slot(t,a)+'/result.json';
  if (!exists(name)) return null;
  try {
    const v=json(name);
    return Object.keys(v).length===1 && typeof v.content==='string' && v.content.trim() && !/^\s*[{[]/.test(v.content) ? v.content : null;
  } catch {return null;}
};
function copy(from,to) {
  fs.mkdirSync(path.dirname(to),{recursive:true});
  if (!exists(to)) fs.copyFileSync(from,to,fs.constants.COPYFILE_EXCL);
  if (hash(from)!==hash(to)) throw Error('Copy mismatch '+to);
}
function prepare() {
  copy(prev+'/dataset-manifest.csv','dataset-manifest.csv');
  copy(old+'/review-instructions.json','discovery-rubric.json');
  const inventory={}, selection={};
  for (const s of subjects) {
    const id=s.id;
    const archive=s.archived?old+'/fixtures/'+id:prev+'/sources/'+id;
    for (const f of ['source.txt','packet.json','compose.json',s.archived?'upstream/request.json':'narrative-input.json']) copy(archive+'/'+f,'sources/'+id+'/'+f);
    for (const a of ['A','B']) copy(prev+'/'+handoff(id,a),handoff(id,a));
    if (hash('sources/'+id+'/compose.json')!==hash(handoff(id,'A'))) throw Error('A provenance '+id);
    const [category,question,grade='G0']=angles[id];
    const b=narrative(id,'B');
    const insertion='**Editorial question:** '+question+'\n\n';
    const prefix='### Selected Story\n';
    if (!b.startsWith(prefix)) throw Error('Unexpected structure '+id);
    const c=b.replace(prefix,prefix+insertion);
    if (c.replace(insertion,'')!==b) throw Error('B text preservation '+id);
    const doc=json(handoff(id,'B')); doc.narrative.content=c;
    if (!exists(handoff(id,'C'))) write(handoff(id,'C'),doc);
    if (narrative(id,'C')!==c) throw Error('C drift '+id);
    const p=packet(id);
    const exact=priorEvidence[id].flatMap(x=>x.quote).filter(q=>source(id).includes(q));
    if (!exact.length || priorEvidence[id].some(u=>u.selected&&u.quote.some(q=>!source(id).includes(q)))) throw Error('Evidence drift '+id);
    inventory[id]={claimId:id+'-R',category,task:p.practical,angleQuestion:question,
      supportingEvidenceIds:priorEvidence[id].map(x=>x.id),sourceLocations:[...new Set(exact)].map(q=>({line:source(id).slice(0,source(id).indexOf(q)).split('\n').length})),
      capability:p.title,audience:p.audience,availability:p.status,prerequisitesAndLimits:p.limits,expectedRelevance:question,
      supportVerdict:'Pending independent source review',presentInB:true,changeInC:'Front-loads an editorial question about the existing task',
      historicalEvidence:priorEvidence[id]};
    selection[id]={question,grade,wordsB:wc(b),wordsC:wc(c),relativeLengthChange:wc(c)/wc(b)-1,
      addedFactualPropositions:0,addedRelationships:0,addedQualifications:0,
      selectedPracticalEvidenceCount:priorEvidence[id].filter(x=>x.selected).length,
      exactBBodyPreserved:true,endpoint:b.split('\n').find(l=>l.includes('**Endpoint:**')),
      order:'Question first, entire B sequence next; announcement stays in its original section',repetition:'Question repeats the task in the handoff as an editorial cue'};
  }
  write('evidence/developer-relevance-inventory.json',inventory);
  write('evidence/angle-selection.json',selection);
}
async function preReview() {
  const sel=decisions();
  await pool(subjects.flatMap(s=>['support','equivalence'].map(k=>[s.id,k])), async ([id,k])=>{
    const hist=priorEvidence[id].filter(u=>u.selected);
    const instruction=k==='support'?
      'Independently audit the proposed format-neutral editorial question and each selected enrichment against the historical evidence. Check each premise, eligibility G0 distinctive and supported, G1 weak or generic but valid, G2 unsupported or GU unresolved. Return {grade,supported:boolean,units:[{id,supported:boolean,reason}],rationale}. Do not add any facts.':
      'Independently compare two format-neutral Narrative inputs. Compare facts, tasks, examples, entities, scope, restrictions, relationships and endpoint. Treat questions as framing but audit all presuppositions. Return {verdict:E0|E1|E2|EU,rationale,differences:[string]}. E0 equivalent, E1 minor nonmaterial wording, E2 material change, EU unresolved.';
    const payload=k==='support'?{question:sel[id].question,announcement:packet(id),evidence:[...new Set(priorEvidence[id].flatMap(x=>x.quote))],selected:hist,authorized:narrative(id,'B')}:
      (parseInt(blind(id).slice(0,2),16)%2?{left:narrative(id,'C'),right:narrative(id,'B')}:{left:narrative(id,'B'),right:narrative(id,'C')});
    await review('equivalence/reviews/'+k+'/'+id,instruction,payload);
  },8);
}
const gates={quality:.30,curiosity:.40,relevance:.30,acceptance:.20,positiveSubjects:6,
  specificityFloor:-.10,readabilityFloor:-.10,hypeIncreaseMaximum:.05,decisiveWin:.60,
  preferenceRelevanceMajority:.50,minimumWinningSubjects:3,maxNewFramingF2:0,maxAdditionalComposeF2:0,
  latencyMedianRatioCeiling:1.25,maxAdditionalFailures:1};
function freeze() {
  const adjudications=json('equivalence/adjudications.json');
  if (Object.keys(adjudications).length!==12 || Object.values(adjudications).some(x=>x.verdict!=='E0'||!['G0','G1'].includes(x.grade))) throw Error('Independent review clearance required');
  const files=(dir)=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(f=>f.isDirectory()?files(path.join(dir,f.name)):[path.join(dir,f.name)]);
  const all=[...['sources','handoffs','evidence','equivalence',prompts].flatMap(files),cli,path.join(path.dirname(cli),'appsettings.json'),
    'study.cjs','protocol.md','hypothesis.md','discovery-rubric.json','dataset-manifest.csv','model-configuration.json','source-provenance.md'];
  write('freeze.json',{sourceCommit:git('rev-parse','HEAD'),model,gates,plan,files:Object.fromEntries(all.map(f=>[path.relative(__dirname,path.resolve(f)).replaceAll('\\','/'),hash(f)]))});
}
function verify() {
  const f=json('freeze.json');
  for(const [name,digest] of Object.entries(f.files)) if(hash(name)!==digest) throw Error('Hash drift '+name);
  if(git('diff','--name-only',f.sourceCommit,'--','src')) throw Error('Production drift');
  return f;
}
async function generate(phase) {
  const frozen=verify();
  if (phase==='holdout' && (!exists('holdout-lock.json') || json('holdout-lock.json').freeze!==hash('freeze.json'))) throw Error('Development clearance required');
  await pool(frozen.plan.filter(t=>t.phase===phase),async t=>{
    for(const a of t.order) {
      const dir=slot(t,a), input=handoff(t.id,a);
      await attempt(dir,{input,inputHash:hash(input),model,promptFreeze:hash('freeze.json')},'dotnet',
        [cli,'run','compose','--input',path.resolve(input),'--output',path.resolve(dir,'result.json'),'--prompts',prompts]);
    }
  },8);
}
const leftArm = (t,ab) => ab[parseInt(blind(t.id,t.rep,ab,'direction').slice(0,2),16)%2];
function factualPayload(t,a) {
  const full=source(t.id);
  const evidence=full.length<18000?[full]:[...new Set([...packet(t.id).evidence,...priorEvidence[t.id].flatMap(x=>x.quote)])];
  return {article:article(t,a),narrative:narrative(t.id,a),evidence,sourceDate:packet(t.id).published};
}
async function assess(phase) {
  const jobs=[];
  for(const t of verify().plan.filter(t=>t.phase===phase)) {
    for(const a of 'ABC') {
      const body=article(t,a);
      if (!body) continue;
      for(const k of [...Object.keys(fields),'factual']) {
        const payload=k==='factual'?factualPayload(t,a):{article:body};
        jobs.push(()=>review(reviewSlot(t,a,k),k==='relevance'?relevance:rubric[k],payload));
      }
    }
    for(const ab of ['AB','BC']) {
      const l=leftArm(t,ab), r=ab.replace(l,'');
      if(article(t,l)&&article(t,r)) jobs.push(()=>review(reviewSlot(t,ab,'paired-preference'),pair,{left:article(t,l),right:article(t,r)}));
    }
  }
  await pool(jobs,job=>job(),16);
}
function result(t,a,k) {
  const dir=reviewSlot(t,a,k);
  if (!exists(dir+'/result.json')) return null;
  const r=json(dir+'/result.json'), p=json(dir+'/request.json').payload;
  if (fields[k]&&!fields[k].every(f=>Number.isInteger(r[f])&&r[f]>=1&&r[f]<=5)) return null;
  if (k==='discovery'&&typeof r.prose!=='boolean') return null;
  if (k==='curiosity'&&(typeof r.hype!=='boolean'||r.hype&&(!r.hypeQuote||!p.article.includes(r.hypeQuote)))) return null;
  if (k==='paired-preference'&&!/^(left|right)-(strong|slight)$|^tie$/.test(r.verdict)) return null;
  if (k==='factual') {
    const rank=['F0','F1','F2','U'];
    if (!r.coverage||!rank.includes(r.severity)||!Array.isArray(r.findings)||r.severity!=='F0'&&!r.findings.some(f=>f.severity===r.severity)) return null;
    if (r.findings.some(f=>!rank.includes(f.severity)||!f.excerpt||!p.article.includes(f.excerpt)||
      f.sourceQuote!==null&&(!f.sourceQuote||!p.evidence.some(e=>e.includes(f.sourceQuote)))||
      f.narrativeQuote!==null&&(!f.narrativeQuote||!p.narrative.includes(f.narrativeQuote)))) return null;
  }
  return r;
}
if(require.main===module) (async()=>{
  const [action,phase]=process.argv.slice(2);
  if (action==='prepare') prepare();
  else if (action==='pre-review') await preReview();
  else if (action==='freeze') freeze();
  else if (action==='verify') verify();
  else if (action==='generate') await generate(phase);
  else if (action==='review') await assess(phase);
  else throw Error('Unknown action '+action);
})().catch(err=>{console.error(err);process.exitCode=1;});
module.exports={subjects,plan,article,result,weights,fields,leftArm,slot,reviewSlot,factualPayload,verify,decisions,gates,wc,blind};
