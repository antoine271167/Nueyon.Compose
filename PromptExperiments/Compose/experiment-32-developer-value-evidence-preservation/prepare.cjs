const {fs,path,prompts,old,json,read,hash,write,git,exists,review,pool,csv}=require('./core.cjs');
const plans=require('./evidence-plan.cjs');
const supplemental=require('./supplement.cjs');
const prior=require(old+'/sources.cjs');
process.chdir(__dirname);
const count=text=>text.trim().split(/\s+/).length;
const promptDir=path.join(prompts,'Narrative');
const candidates=Object.keys(plans);
const controls=['visual-studio','union','foundry-eval'];
const subjects=candidates.map(id=>{
  const archived=prior.find(x=>x.id===id);
  const local=supplemental.find(x=>x.id===id);
  return {...(archived||local), archived:!!archived,control:controls.includes(id),dir:archived?old+'/fixtures/'+id:'sources/'+id};
});
function prepare() {
  const inventory={};
  const decisions={};
  const rows=[];
  for(const s of subjects) {
    const packet=json(s.dir+'/packet.json');
    const source=read(s.dir+'/source.txt');
    const manual=json(s.dir+(s.archived?'/upstream/request.json':'/narrative-input.json')).synthesis.content;
    const input=s.dir+'/compose.json';
    const a=json(input);
    const original=a.narrative.content;
    const b=structuredClone(a);
    inventory[s.id]=plans[s.id].map(([category,markers,addition,usefulness,caveat,propositions,survival='absent'],i)=>{
      const quote=[markers].flat().map(mark=>{
        const line=source.split(/\r?\n/).find(x=>x.includes(mark));
        if(!line) throw Error(s.id+' missing quote '+mark);
        return line;
      });
      const inSynthesis=Array.isArray(markers)
        ? [markers].flat().every(marker=>manual.includes(marker))
        : manual.includes(markers);
      return {id:s.id+'-'+(i+1),category,quote,survival,relevant:!!addition||survival!=='absent',usefulness,caveat,supported:!!addition||survival==='intact',selected:!!addition,addition,propositions,qualification:/^V[47]$/.test(category)||s.id==='builder-skills'&&i===1,inManualSynthesis:inSynthesis};
    });
    const selection=inventory[s.id].filter(x=>x.selected);
    if(selection.length>3||s.control!==!selection.length) throw Error('Invalid selection '+s.id);
    if(selection.length) {
      // Preserve every original character. Place additions between progression and constraints.
      const boundary='\n\n### Critical Constraints';
      if(original.split(boundary).length!==2) throw Error('Unexpected narrative structure');
      const [before,after]=original.split(boundary);
      b.narrative.content=before+'\n\n### Supporting Context\n'+selection.map(x=>'- '+x.addition).join('\n')+boundary+after;
    }
    const aFile='handoffs/A/'+s.id+'.json',bFile='handoffs/B/'+s.id+'.json';
    fs.mkdirSync(path.dirname(aFile),{recursive:true});
    fs.mkdirSync(path.dirname(bFile),{recursive:true});
    if(!exists(aFile)) fs.copyFileSync(input,aFile,fs.constants.COPYFILE_EXCL);
    if(!exists(bFile)) {
      if(selection.length) write(bFile,b); else fs.copyFileSync(aFile,bFile,fs.constants.COPYFILE_EXCL);
    }
    if(hash(aFile)!==hash(input)||JSON.stringify(json(bFile))!==JSON.stringify(b)) throw Error('Handoff drift '+s.id);
    decisions[s.id]={source:s.dir+'/source.txt',sourceHash:hash(s.dir+'/source.txt'),originalInput:input,A:hash(aFile),B:hash(bFile),selected:selection.map(x=>x.id),negativeControl:s.control,wordsA:count(original),wordsB:count(b.narrative.content),relativeChange:(count(b.narrative.content)-count(original))/count(original),addedPropositions:selection.reduce((n,x)=>n+x.propositions,0),addedQualifications:selection.filter(x=>x.qualification).length,reordering:false};
    rows.push([s.id,s.phase,s.category,packet.sourceTitle,packet.published,packet.id==='maui'?'May preview; November .NET 11 release':packet.id==='durable'?'GA precedes December engineering announcement; separate date not established':'No separate event date established',packet.url,packet.title,packet.audience,packet.status,s.archived?'Experiment 31 production Narrative from operator-prepared Synthesis':'Experiment 32 production Narrative from operator-prepared Synthesis',git('rev-parse','HEAD:src/Nueyon.Compose.Application/Prompts/Narrative'),decisions[s.id].sourceHash,packet.supplementarySource||'',s.control]);
  }
  write('dataset-manifest.csv',csv([['id','phase','category','title','published','releaseEvent','url','angle','audience','asOfSource','narrativeProvenance','narrativePromptGitTree','sourceSha256','supplementalSource','control'],...rows]));
  write('evidence/developer-value-inventory.json',inventory);
  write('evidence/selection-decisions.json',decisions);
}
async function validate() {
  const inventory=json('evidence/developer-value-inventory.json');
  await pool(subjects,async s=>{
    const revised=['devops','document','maui'].includes(s.id); if(!revised) return; const dir='validation/enrichment-reviews/'+s.id+'-revised';
    const source=read(s.dir+'/source.txt');
    await review(dir,'Independently audit the pair using the source and selected evidence. Check every addition for support, angle relevance, factual and numerical meaning, certainty, entity, compatibility, availability, editorial scope, unchanged original content, and format neutrality. Check controls for identical A and B. Use V0 valid, V1 nonmaterial wording issue, V2 material issue, VU unresolved. Rate each candidate’s usefulness low, medium, or high independently of technical detail and state whether it was already usable in A. Do not penalize inherited issues as newly added, but flag them separately. Return {verdict,findings:[{id,usefulness,survives,reason}],issues:[string],inherited:[string],rationale}.',{A:json('handoffs/A/'+s.id+'.json').narrative.content,B:json('handoffs/B/'+s.id+'.json').narrative.content,inventory:inventory[s.id],source:[json(s.dir+'/packet.json').published,json(s.dir+'/packet.json').url,...(json(s.dir+'/packet.json').evidence||[]),...inventory[s.id].flatMap(x=>x.quote)].join('\n'),angle:json(s.dir+'/packet.json').title});
  });
}
if(require.main===module) (async()=>{if(process.argv[2]==='validate') await validate();else prepare();})().catch(e=>{console.error(e);process.exitCode=1;});
module.exports={subjects};


