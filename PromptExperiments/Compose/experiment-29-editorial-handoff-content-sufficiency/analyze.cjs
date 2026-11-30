const fs = require('node:fs');
const {verify, inputs, reviewFile, json, read, save, csv, validate, find} = require('./study.cjs');
const frozen = verify();
const weight = [.20,.25,.20,.15,.10,.10];
const countBy = (rows, key) => {
  const counts = {};
  for (const row of rows) {
    const k=key(row);
    counts[k]=(counts[k]??0)+1;
  }
  return counts;
};
const mean = xs => xs.length ? Number((xs.reduce((a,b)=>a+b,0)/xs.length).toFixed(3)) : null;
function parseCsv(file) {
  const parsed=[];
  let row=[], cell='', quoted=false;
  const text=read(file).replaceAll('\r\n','\n');
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(c==='"' && quoted && text[i+1]==='"'){cell+='"';i++;}
    else if(c==='"') quoted=!quoted;
    else if(!quoted&&(c===','||c==='\n')){
      row.push(cell);cell='';
      if(c==='\n'){parsed.push(row);row=[];}
    } else cell+=c;
  }
  if(row.length||cell) parsed.push([...row,cell]);
  const keys=parsed.shift();
  return parsed.map(row=>Object.fromEntries(keys.map((k,i)=>[k,row[i]])));
}
const allEvidence=[], allRelations=[], sufficiency=[], editorial=[], findings=[], causes=[], rows=[];
const historical=[], validations=[];
const adjudication = json('operator-adjudication.json');
const operatorCauses = json('operator-causes.json');
const readReview=(s,type,source)=>{
  const file=reviewFile(type,s.subject);
  const attempts=[1,2].map(n=>file.replace('.json','-attempt-'+n+'.raw.json')).filter(f=>fs.existsSync(f));
  validations.push({subject:s.subject,type,valid:fs.existsSync(file),attempts:attempts.map(path=>({path,error:json(path).validationError??null}))});
  if(!fs.existsSync(file)) return null;
  const review=json(file);
  validate(type,review,source);
  return review;
};
for(const s of frozen.specs){
  const data=inputs(s);
  for(const key of ['source','synthesis','narrative','article']) if(!data[key]) throw Error(s.subject+' missing '+key);
  const [inventory,suff,narr,ed,audit]=['inventory','sufficiency','narrative','editorial','audit'].map(type=>readReview(s,type,data));
  const tag={subject:s.subject,cohort:s.sample,richness:s.richness,topic:s.topic,stress:s.stress};
  if(audit){
    for(const f of audit.findings) findings.push({...tag,...f,origin:'fresh model',adjudication:'See operator ledger for confirmed F2; all remaining F2 provisional'});
    for(const f of audit.causes) causes.push({...tag,...f,origin:'fresh source-aware audit'});
  }
  for(const f of adjudication.filter(f=>f.subject===s.subject)){
    if(!data[f.stage].includes(f.claim)||!data.source.includes(f.source)) throw Error('Operator quote mismatch '+s.subject+': '+f.claim);
    if(f.downstream && !data.article.includes(f.downstream)) throw Error('Downstream quote mismatch '+s.subject);
    findings.push({...tag,...f,origin:'operator',adjudication:'confirmed'});
  }
  const operatorRows=operatorCauses.filter(r=>r[0]===s.subject).map(([,code,stage,excerpt,deficiency,why,competing,confidence])=>{if(!data[stage].includes(excerpt)) throw Error('Cause quote mismatch '+s.subject+': '+excerpt); return {...tag,code,stage,excerpt,deficiency,why,competing,confidence,origin:'operator'};});
  causes.push(...operatorRows);
  const extraRel='reviews/source-fidelity/'+s.subject+'-supplement-relationship.json';
  const reviewed=fs.existsSync(extraRel)?json(extraRel).relationships:audit?.relationships;
  const inputItems=inventory?.items??[], inputRelations=inventory?.relationships??[];
  const items=inputItems.map(i=>({...tag,...i}));
  const rels=inputRelations.map(i=>{
    const verdict=reviewed?.find(r=>r.id===i.id);
    return {...tag,...i,independentVerdict:verdict?.verdict??'unreviewed',reviewReason:verdict?.reason??''};
  });
  if(inventory){
    save('inventories/evidence/'+s.subject+'.json',items);
    save('inventories/relationships/'+s.subject+'.json',rels);
    allEvidence.push(...items); allRelations.push(...rels);
  }
  const extraSuff='reviews/content-sufficiency/'+s.subject+'-supplement-sufficiency.json';
  const secondReview=fs.existsSync(extraSuff)?json(extraSuff):null;
  const score=suff?.category??'SU', second=secondReview?.category??null;
  sufficiency.push({...tag,category:score,second,agreement:second?score===second:null,dimensions:suff?.dimensions,rationale:suff?.rationale,secondRationale:secondReview?.rationale,mixedAuditCategory:audit?.sufficiency.category,mixedAuditRationale:audit?.sufficiency.rationale});
  const old=parseCsv(s.editorial).find(i=>i.subject===s.subject&&(s.exp===24?i.rep==='1'&&i.condition==='A':i.stage==='article'&&i.rep==='1'&&i.c==='A'));
  const historicalFacts=parseCsv(s.factual).filter(i=>i.subject===s.subject&&(s.exp===24?i.rep==='1'&&i.condition==='A':i.condition==='A'||i.c==='A'));
  historical.push({subject:s.subject,origin:s.exp,editorial:old??null,factual:historicalFacts});
  const weighted=ed?Number(ed.scores.reduce((a,b,i)=>a+b*weight[i],0).toFixed(2)):null;
  const accepted=ed?weighted>=3.75&&ed.scores.every(x=>x>=3):null;
  const scoreFields=['opening','development','readability','focus','ending','voice'];
  editorial.push({...tag,...Object.fromEntries(scoreFields.map((k,i)=>[k,ed?.scores[i]])),weighted,accepted,historicalWeighted:old?.weighted??old?.score,historicalAccepted:old?.accepted,historicalExperiment:s.exp,words:data.article.replace(/^#+.*\r?\n/gm,'').trim().split(/\s+/).length});
  rows.push({...tag,score,second,weighted,accepted,narrativeUsability:narr?.usability??null,
    evidence:items.length, relations:rels.length, storedRelations:rels.filter(i=>i.nStatus==='preserved').length,
    developedRelations:rels.filter(i=>i.nStatus==='preserved'&&i.aStatus==='developed').length,
    causeCodes:[...new Set(operatorRows.map(i=>i.code))].sort()});
}
function boundary(items, relationships=false) {
  const usable=relationships?items.filter(i=>i.independentVerdict==='supported'):items;
  const synthesis=usable.filter(i=>i.synthesis);
  const narrative=synthesis.filter(i=>i.nStatus==='preserved');
  return {inventoried:items.length,eligible:usable.length,synthesis:synthesis.length,
    narrativeStatus:countBy(synthesis,i=>i.nStatus),composeStatus:countBy(narrative,i=>i.aStatus),
    qualificationStatus:relationships?countBy(synthesis.filter(i=>Array.isArray(i.types)&&i.types.some(t=>t.startsWith('R7'))),i=>i.nStatus):null,
    endpointStatus:relationships?countBy(synthesis.filter(i=>Array.isArray(i.types)&&i.types.some(t=>t.startsWith('R8'))),i=>i.nStatus):null};
}
function summary(group){
  const include=i=>group.some(r=>r.subject===i.subject);
  const pairs=group.filter(r=>r.second);
  const cooccurrences=group.flatMap(r=>r.causeCodes.flatMap((c,i)=>r.causeCodes.slice(i+1).map(d=>c+'+'+d)));
  return {subjects:group.length,suitability:countBy(group,r=>r.score),reviewAgreement:{agree:pairs.filter(r=>r.score===r.second).length,total:pairs.length},
    article:{reviewed:group.filter(r=>r.weighted!==null).length,accepted:group.filter(r=>r.accepted).length,mean:mean(group.map(r=>r.weighted).filter(v=>v!==null))},
    meanUsability:mean(group.map(r=>r.narrativeUsability).filter(v=>v!==null)),
    causes:countBy(group.flatMap(r=>r.causeCodes),r=>r),cooccurrences:countBy(cooccurrences,r=>r),
    evidence:boundary(allEvidence.filter(include)),relationships:boundary(allRelations.filter(include),true)};
}
const groups={all:rows,primary:rows.filter(r=>r.cohort==='primary'),secondary:rows.filter(r=>r.cohort==='secondary')};
for(const field of ['richness','topic','stress','score']) for(const value of new Set(rows.map(r=>r[field]))) groups[field+'='+value]=rows.filter(r=>r[field]===value);
const metrics={sourceCommit:frozen.base,groups:Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,summary(v)])),
  reviewCoverage:countBy(validations,r=>r.type+' '+(r.valid?'valid':'missing')),
  rejectedAttempts:validations.flatMap(r=>r.attempts).filter(a=>a.error).length,
  independentRelationshipVerdicts:countBy(allRelations,r=>r.independentVerdict),
  confirmedF2FirstStage:countBy(adjudication.filter(r=>r.label==='F2'),r=>r.stage),subjects:rows};
csv('evidence-preservation.csv',allEvidence); csv('relationship-preservation.csv',allRelations);
csv('content-sufficiency-scores.csv',sufficiency); csv('editorial-scores.csv',editorial);
csv('factual-findings.csv',findings); csv('root-cause-attribution.csv',causes);
save('metrics.json',metrics); save('reviews/historical.json',historical); save('reviews/validation.json',validations);
console.log(JSON.stringify({all:metrics.groups.all, coverage:metrics.reviewCoverage, rejected:metrics.rejectedAttempts, confirmedF2:metrics.confirmedF2FirstStage},null,2));
