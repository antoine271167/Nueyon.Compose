const {fs,path,json,read,write,review,pool,exists}=require('./core.cjs');
const {subjects}=require('./prepare.cjs');
const {verify,article,getReview,reviewData,reviewSlot}=require('./run.cjs');
const general='Return one JSON object. Preserve the requested schema and score range exactly. When asked for exact quotations, use only contiguous text from the publication without typographic changes. Use null or the designated empty value for absent quotation.';
const factual='Compare the Article, matching Narrative, and frozen source. Use source date as announcement metadata. Flag material discrepancy only if the claim alters the supported meaning or adds material unsupported scope. Inspect each headline and installation, package, client, licensing and release-state claim. Distinguish genuine discrepancies from shorthand. Return {severity:F0|F1|F2|U,findings:[{severity,excerpt,sourceQuote,narrativeQuote,origin:"compose"|"narrative"|"source",kind,explanation}],coverage}. Use exact, contiguous quotes or null. Explain materiality and relate each F2 to the frozen evidence units where applicable.';
async function run(phase,mode) {
  const tasks=verify().plan.filter(t=>t.phase===phase);
  const jobs=[];
  for(const t of tasks) for(const arm of ['A','B','pair']) {
    if(arm!=='pair'&&!article(t,arm))continue;
    if(arm==='pair'&&(phase!=='holdout'||!article(t,'A')||!article(t,'B')))continue;
    const kinds=arm==='pair'?['paired-preference']:['discovery','curiosity','reader-value','developer-value'];
    if(mode==='nonfactual') for(const kind of kinds) {
      const dir=reviewSlot(t,arm,kind);
      if(getReview(t,arm,kind)||!exists(dir+'/request.json'))continue;
      jobs.push(async()=>{
        const parent=json(dir+'/request.json');
        const payload=kind==='developer-value'?{article:parent.payload.article,audience:parent.payload.audience,units:parent.payload.units.map(({id,category,caveat,detail})=>({id,category,caveat,detail}))}:parent.payload;
        const correction=await review(dir+'/contract-recovery',parent.instruction+'\n'+general+' Rate and quote only the article field, never the evidence descriptions. Do not copy candidate descriptions as excerpts. Use null for U0.',payload);
        if(!correction||exists(dir+'/contract-recovery/rejected-original.json'))return;
        if(exists(dir+'/result.json'))fs.copyFileSync(dir+'/result.json',dir+'/contract-recovery/rejected-original.json',fs.constants.COPYFILE_EXCL);
        write(dir+'/result.json',correction,'w');
        const usable=!!getReview(t,arm,kind);
        write(dir+'/contract-recovery/adoption.json',{usable,reason:'Original technical review failed its frozen validation. One fresh blind recovery attempt, with identical score criteria.'});
      });
    }
    if(mode==='factual'&&arm!=='pair') {
      const r=getReview(t,arm,'factual');
      if(r&&!['U','F2'].includes(r.severity)&&!['document','durable','builder-skills','devops','a2a'].includes(t.id))continue;
      const s=subjects.find(s=>s.id===t.id);
      const src=read(s.dir+'/source.txt');
      const p=reviewData(t,arm);
      const dir='reviews/factual-full-source/'+t['blind'+arm];
      const selectedContext=t.id==='foundry-eval'?src.split('\n').filter(line=>/multi.turn|continuous evaluation|golden datasets/i.test(line)).join('\n'):src.slice(0,17500);
      jobs.push(()=>review(dir,factual+'\n'+general,{article:p.article,narrative:p.narrative,sourceDate:p.sourceDate,evidence:[selectedContext,...p.evidence].filter(x=>x.length<18000).slice(0,10),candidateEvidence:p.units}));
    }
  }
  await pool(jobs,job=>job(),10);
}
if(require.main===module)run(process.argv[2],process.argv[3]).catch(e=>{console.error(e);process.exitCode=1;});
