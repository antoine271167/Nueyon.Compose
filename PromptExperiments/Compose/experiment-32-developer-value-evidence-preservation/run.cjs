const {fs,path,prompts,old,cli,model,json,read,hash,write,git,exists,attempt,pool,review,crypto}=require('./core.cjs');
const {subjects}=require('./prepare.cjs');
const protocol=require(old+'/review-instructions.json');
const reps={development:3,holdout:4};
const validArms=['A','B'];
const weights={clarity:.2,relevance:.2,curiosity:.2,specificity:.2,readability:.1,exploration:.1};
const fields={'discovery':Object.keys(weights),'curiosity':['opening','opportunity','reason','earned','explore'],'reader-value':['awareness','clarity','relevance','context','economy','invitation'],'developer-value':['DV1','DV2','DV3','DV4','DV5']};
const blind=(id,rep,key)=>crypto.createHash('sha256').update('exp32-review-v1/'+id+'/'+rep+'/'+key).digest('hex').slice(0,20);
function files(dir) {
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
    const f=path.join(dir,entry.name);
    return entry.isDirectory()?files(f):[f];
  });
}
function freeze() {
  const priorRejected=['devops','document','maui'];
  const validation=subjects.map(s=>{
    const revised=priorRejected.includes(s.id);
    const f='validation/enrichment-reviews/'+s.id+(revised?'-revised':'')+'/result.json';
    const result=json(f);
    if(result.verdict!=='V0') throw Error(s.id+' invalid '+result.verdict+' '+JSON.stringify(result.issues));
    return {id:s.id,verdict:result.verdict,review:f,rejected:revised?'validation/rejected/'+s.id+'-handoff.json':null};
  });
  const inventory=json('evidence/developer-value-inventory.json');
  if(subjects.length!==12||new Set(subjects.map(s=>s.id)).size!==12||subjects.filter(s=>s.phase==='development').length!==4||!subjects.some(s=>s.id==='builder-skills'&&s.phase==='holdout')||subjects.filter(s=>s.control).length<2||Object.values(inventory).filter(v=>v.some(x=>x.selected)).length<6) throw Error('Dataset gate failed');
  write('validation/adjudications.json',{validation,notes:'Revised three wording issues before generation. The original snapshots and independent results are preserved. Inherited preview and publication-date questions were checked against archive packet and publication metadata. No structural changes.'});
  const all=[...files('handoffs'),...files('evidence'),...files('validation'),...files(prompts),...subjects.flatMap(s=>['source.txt','packet.json','compose.json',s.archived?'upstream/request.json':'narrative-input.json'].map(f=>s.dir+'/'+f)),...['protocol.md','hypothesis.md','dataset-manifest.csv','model-configuration.json','core.cjs','run.cjs','prepare.cjs','evidence-plan.cjs','analyze.cjs','source-provenance.md',old+'/review-instructions.json',path.join(path.dirname(cli),'appsettings.json'),cli]];
  const plan=subjects.flatMap((s,i)=>Array.from({length:reps[s.phase]},(_,r)=>({id:s.id,phase:s.phase,rep:r+1,order:(i+r)%2?['B','A']:['A','B'],blindA:blind(s.id,r+1,'A'),blindB:blind(s.id,r+1,'B'),blindPair:blind(s.id,r+1,'pair'),left:parseInt(blind(s.id,r+1,'order').slice(0,2),16)%2?'A':'B'})));
  write('freeze.json',{sourceCommit:git('rev-parse','HEAD'),model,plan,files:Object.fromEntries(all.map(f=>[path.relative(__dirname,path.resolve(f)).replaceAll('\\','/'),hash(f)]))});
}
function verify() {
  const frozen=json('freeze.json');
  for(const [f,digest] of Object.entries(frozen.files)) if(hash(f)!==digest) throw Error('Hash drift '+f);
  if(git('diff','--name-only',frozen.sourceCommit,'--','src','prompts')) throw Error('Production drift');
  return frozen;
}
const slot=(t,arm)=>'outputs/'+t.phase+'/'+t.id+'/r'+t.rep+'/'+arm;
const reviewSlot=(t,arm,kind)=>'reviews/'+kind+'/'+(arm==='pair'?t.blindPair:t['blind'+arm]);
const handoff=(t,arm)=>'handoffs/'+arm+'/'+t.id+'.json';
function article(t,arm) {
  const f=slot(t,arm)+'/result.json';
  if(!exists(f)) return null;
  try {
    const value=json(f);
    return Object.keys(value).length===1&&typeof value.content==='string'&&value.content.trim()&&!/^\s*[{[]/.test(value.content)?value.content:null;
  } catch{return null;}
}
async function generate(phase) {
  const frozen=verify();
  if(phase==='holdout'&&(!exists('holdout-lock.json')||json('holdout-lock.json').freeze!==hash('freeze.json'))) throw Error('Development clearance required');
  for(let r=1;r<=reps[phase];r++) await pool(frozen.plan.filter(t=>t.phase===phase&&t.rep===r),async t=>{
    for(const arm of t.order) {
      const dir=slot(t,arm);
      const input=handoff(t,arm);
      const result=await attempt(dir,{input,inputHash:hash(input),prompts:'production disk prompt tree',model},'dotnet',[cli,'run','compose','--input',path.resolve(input),'--output',path.resolve(dir,'result.json'),'--prompts',prompts]);
      if(!exists(dir+'/validation.json')) write(dir+'/validation.json',{valid:result.code===0&&!!article(t,arm)});
    }
  },8);
}
function reviewData(t,arm) {
  const s=subjects.find(s=>s.id===t.id);
  const packet=json(s.dir+'/packet.json');
  const units=json('evidence/developer-value-inventory.json')[t.id].filter(x=>x.selected).map(({id,category,quote,caveat,addition})=>({id,category,quote,caveat,detail:addition}));
  const source=read(s.dir+'/source.txt');
  const selected=new Set([...packet.evidence,...units.flatMap(u=>u.quote)]);
  // Supply the complete announcement where practical. Very long roundups also carry their focused excerpts.
  const evidence=source.length<=21000?[source,...packet.evidence]:[...selected];
  return {article:article(t,arm),narrative:json(handoff(t,arm)).narrative.content,units,evidence,sourceDate:packet.published,audience:packet.audience};
}
const developerValue='Assess DV1 specific useful capability, DV2 recognizable developer task, DV3 credible next step, DV4 relevant compatibility/limitations, DV5 credible factual reason for enthusiasm. Return integer DV1..DV5 from 1 to 5, with "NA" allowed only for DV3 or DV4 when source offers no applicable detail. For each supplied evidence ID return exactly one {id,status,excerpt,reason}. Use U0 omitted (excerpt null), U1 present without clear useful context, U2 accurate meaningful use creating reader value, U3 distorted. Non-null excerpts must be exact and contiguous from the publication. Do not reward filler or unsupported information. Return {DV1,DV2,DV3,DV4,DV5,units,rationale}.';
async function assess(phase) {
  const tasks=verify().plan.filter(t=>t.phase===phase);
  const jobs=[];
  for(const t of tasks) {
    for(const arm of validArms) {
      if(!article(t,arm)) continue;
      const p=reviewData(t,arm);
      for(const kind of ['discovery','curiosity','reader-value','developer-value','factual']) {
        const payload=kind==='factual'?{article:p.article,narrative:p.narrative,evidence:p.evidence,sourceDate:p.sourceDate}:kind==='developer-value'?{article:p.article,units:p.units,audience:p.audience,sourceContext:p.evidence.join('\n').slice(0,5000)}:{article:p.article};
        jobs.push(()=>review(reviewSlot(t,arm,kind),kind==='developer-value'?developerValue:protocol[kind],payload));
      }
    }
    if(phase==='holdout'&&article(t,'A')&&article(t,'B')) {
      const right=t.left==='A'?'B':'A';
      jobs.push(()=>review(reviewSlot(t,'pair','paired-preference'),protocol['paired-preference'],{left:article(t,t.left),right:article(t,right)}));
    }
  }
  await pool(jobs,job=>job(),16);
}
function getReview(t,arm,kind) {
  const dir=reviewSlot(t,arm,kind), f=dir+'/result.json';
  if(!exists(f)) return null;
  const r=json(f), p=json(dir+'/request.json').payload;
  const score=x=>Number.isInteger(x)&&x>=1&&x<=5;
  if(fields[kind]&&!fields[kind].every(key=>score(r[key])||kind==='developer-value'&&['DV3','DV4'].includes(key)&&r[key]==='NA')) return null;
  if(kind==='discovery'&&typeof r.prose!=='boolean') return null;
  if(kind==='curiosity'&&(typeof r.hype!=='boolean'||r.hype&&(!r.hypeQuote||!p.article.includes(r.hypeQuote)))) return null;
  if(kind==='developer-value'&&(!Array.isArray(r.units)||r.units.length!==p.units.length||new Set(r.units.map(u=>u.id)).size!==p.units.length||!r.units.every(u=>p.units.some(x=>x.id===u.id)&&['U0','U1','U2','U3'].includes(u.status)&&(u.status==='U0'?u.excerpt===null:!!u.excerpt&&p.article.includes(u.excerpt))))) return null;
  if(kind==='paired-preference'&&!['left-strong','left-slight','tie','right-slight','right-strong'].includes(r.verdict)) return null;
  if(kind==='factual') {
    const severities=['F0','F1','F2','U'];
    if(!severities.includes(r.severity)||!Array.isArray(r.findings)||!r.coverage||r.severity!=='F0'&&!r.findings.some(f=>f.severity===r.severity)) return null;
    if(r.findings.some(f=>!severities.includes(f.severity)||!f.excerpt||!p.article.includes(f.excerpt)||(f.sourceQuote!==null&&(!f.sourceQuote||!p.evidence.join('\n').includes(f.sourceQuote)))||(f.narrativeQuote!==null&&(!f.narrativeQuote||!p.narrative.includes(f.narrativeQuote))))) return null;
  }
  return r;
}
if(require.main===module) (async()=>{
  const [action,phase]=process.argv.slice(2);
  if(action==='freeze') freeze();
  else if(action==='verify') verify();
  else if(action==='generate'&&reps[phase]) await generate(phase);
  else if(action==='review'&&reps[phase]) await assess(phase);
  else throw Error('Use freeze, verify, generate PHASE or review PHASE');
})().catch(e=>{console.error(e);process.exitCode=1;});
module.exports={verify,slot,article,getReview,reviewData,reviewSlot,weights,fields};
