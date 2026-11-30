const fs = require('node:fs');
const path = require('node:path');
const {verify,json,exists,out,paragraphs} = require('./run.cjs');
const phase = process.argv[2] || 'holdout';
const plan = verify().filter(task=>task.phase===phase);
const rows = [];
const editorialRows = [];
const developmentRows = [];
const factualRows = [];
const types = ['editorial','development','factual'];
const contractFindings = exists('contract-findings.json')?json('contract-findings.json'):[];
const mean = values => values.length?values.reduce((sum,value)=>sum+value,0)/values.length:null;
const median = values => {
  const sorted = [...values].sort((a,b)=>a-b);
  return sorted.length?mean(sorted.slice(Math.floor((sorted.length-1)/2),Math.floor(sorted.length/2)+1)):null;
};
const weights = [20,25,20,15,10,10];
const categories = ['D0','D1','D2','D3'];
const dispositions = ['developed','mentioned','omitted'];
for (const task of plan) {
  const row = {...task};
  const generation = out(task)+'/attempt.json';
  row.generation = exists(generation)?json(generation):null;
  row.readerContractFailure = contractFindings.some(finding=>finding.id===task.id);
  row.accepted = 0;
  row.review = {};
  if (row.generation?.valid) {
    const content = json(out(task)+'/result.json').content;
    row.words = [...content.matchAll(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)].length;
    row.paragraphs = paragraphs(content).length;
    for (const type of types) {
      const dir = 'reviews/'+type+'/'+phase+'/'+task.blindId;
      row.review[type] = exists(dir+'/attempt.json')?json(dir+'/attempt.json'):null;
      if (!row.review[type]?.valid) continue;
      const parsed = json(dir+'/parsed.json');
      if(type==='editorial') {
        [row.opening,row.development,row.readability,row.focus,row.ending,row.voice] = parsed.scores;
        row.editorial = parsed.scores.reduce((total,score,index)=>total+score*weights[index],0)/100;
        row.accepted = Number(!row.readerContractFailure&&row.editorial>=3.75&&parsed.scores.every(score=>score>=3));
        editorialRows.push([phase,task.id,task.blindId,...parsed.scores,row.editorial,row.accepted,row.words,JSON.stringify(parsed.defects)]);
      }
      if(type==='development') {
        for(const category of categories) {
          row[category] = parsed.paragraphs.filter(p=>p.category===category).length;
          row[category+'Rate'] = row[category]/parsed.paragraphs.length;
        }
        for(const status of dispositions) {
          row[status] = parsed.items.filter(p=>p.status===status).length;
          row[status+'Rate'] = row[status]/parsed.items.length;
        }
        row.distinct = parsed.distinctPropositions;
        row.unsupported = parsed.unsupportedRelationships;
        row.repetitionRate = parsed.paragraphs.filter(p=>p.repeats).length/parsed.paragraphs.length;
        const body = paragraphs(content);
        for(const p of parsed.paragraphs) developmentRows.push([phase,task.id,task.blindId,p.id,p.category,body[p.id-1].text,p.proposition,JSON.stringify(p.narrativeQuotes),JSON.stringify(p.sourceQuotes),p.distinct,p.purpose,p.repeats,p.contributes,p.relationship,p.basis,p.sourceSupports,p.narrativeAuthorizes,row.distinct,row.unsupported,JSON.stringify(parsed.items)]);
      }
      if(type==='factual') {
        row.F2 = Number(parsed.claims.some(c=>c.label==='F2'));
        row.U = Number(parsed.claims.some(c=>c.label==='U'));
        for(const c of parsed.claims) factualRows.push([phase,task.id,task.blindId,c.label,c.excerpt,c.sourceQuote,c.narrativeQuote,c.category,c.origin,c.boundaryDeviation,c.explanation,c.materiality]);
      }
    }
  }
  rows.push(row);
}
const measurements = ['accepted','editorial','opening','development','readability','focus','ending','voice','words','paragraphs',...categories,...categories.map(c=>c+'Rate'),'distinct','repetitionRate',...dispositions,...dispositions.map(c=>c+'Rate'),'unsupported','F2','U'];
function summarize(group) {
  const summary = {planned:group.length,attempted:group.filter(r=>r.generation).length,valid:group.filter(r=>r.generation?.valid).length,contractFailures:group.filter(r=>r.generation?.failure==='Article contract failure').length,runtimeFailures:group.filter(r=>r.generation&&!r.generation.valid&&r.generation.failure!=='Article contract failure').length,reviews:{},medianGenerationMs:median(group.filter(r=>r.generation).map(r=>r.generation.latencyMs)),acceptedCount:group.filter(r=>r.accepted).length};
  summary.readerContractFailures = group.filter(r=>r.readerContractFailure).length;
  for(const type of types) {
    const records = group.map(row=>row.review[type]).filter(Boolean);
    summary.reviews[type] = {attempted:records.length,valid:records.filter(r=>r.valid).length,medianMs:median(records.map(r=>r.latencyMs))};
  }
  for(const key of measurements) summary[key] = mean(group.map(r=>r[key]).filter(Number.isFinite));
  return summary;
}
const groups = {};
for(const richness of ['all','rich','constrained']) {
  groups[richness] = Object.fromEntries(['A','B'].map(condition=>[condition,summarize(rows.filter(row=>row.condition===condition&&(richness==='all'||row.richness===richness)))]));
}
const subjects = [...new Set(rows.map(r=>r.subject))];
const bySubject = Object.fromEntries(subjects.map(subject=>[subject,Object.fromEntries(['A','B'].map(condition=>[condition,summarize(rows.filter(r=>r.subject===subject&&r.condition===condition))]))]));
let seed = 261126;
const random = () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const paired = {};
for(const metric of measurements) {
  const deltas = subjects.map(subject=>bySubject[subject]).filter(pair=>Number.isFinite(pair.A[metric])&&Number.isFinite(pair.B[metric])).map(pair=>pair.B[metric]-pair.A[metric]);
  const nullInterval = {low:null,high:null};
  const samples = deltas.length?Array.from({length:10000},()=>mean(deltas.map(()=>deltas[Math.floor(random()*deltas.length)]))).sort((a,b)=>a-b):[];
  paired[metric] = {subjects:deltas.length,delta:mean(deltas),improved:deltas.filter(d=>d>1e-10).length,ci95:samples.length?{low:samples[250],high:samples[9749]}:nullInterval};
}
const similarLength = rows.filter(b=>b.condition==='B'&&Number.isFinite(b.editorial)).flatMap(b=>{
  const a = rows.find(a=>a.condition==='A'&&a.rep===b.rep&&a.subject===b.subject);
  return Number.isFinite(a.editorial)&&Math.abs(b.words-a.words)/a.words<=0.15?[{subject:a.subject,editorial:b.editorial-a.editorial,development:b.development-a.development}]:[];
});
const lengthSubjects = [...new Set(similarLength.map(pair=>pair.subject))];
const sensitivity = {pairs:similarLength.length,subjects:lengthSubjects.length,editorial:mean(lengthSubjects.map(s=>mean(similarLength.filter(p=>p.subject===s).map(p=>p.editorial)))),development:mean(lengthSubjects.map(s=>mean(similarLength.filter(p=>p.subject===s).map(p=>p.development))))};
const bounds = (key,threshold,operator) => Number.isFinite(paired[key].delta)?operator(paired[key].delta,threshold):null;
const ge = (a,b)=>a+1e-10>=b;
const le = (a,b)=>a-1e-10<=b;
const {A,B} = groups.all;
const adjudications = exists('adjudications.json')?json('adjudications.json'):[];
const confirmedF2 = Object.fromEntries(['A','B'].map(condition=>[condition,adjudications.filter(f=>f.phase===phase&&f.condition===condition&&f.label==='F2')]));
const factualCoverage = A.reviews.factual.valid===A.planned&&B.reviews.factual.valid===B.planned;
const complete = [A,B].every(g=>g.attempted===g.planned&&types.every(t=>g.reviews[t].valid===g.planned));
const gates = {
  acceptance:bounds('accepted',.20,ge), editorial:bounds('editorial',.30,ge), development:bounds('development',.40,ge),
  ending:bounds('ending',-.15,ge), readability:bounds('readability',-.15,ge), focus:bounds('focus',-.15,ge),
  acrossSubjects:paired.editorial.subjects?paired.editorial.improved>=7:null,
  editorialUncertainty:paired.editorial.subjects?paired.editorial.ci95.low>0:null,
  D2Uncertainty:paired.D2Rate.subjects?paired.D2Rate.ci95.low>0:null,
  length:sensitivity.pairs>=12&&sensitivity.subjects>=6&&sensitivity.editorial>0&&sensitivity.development>0,
  D2:bounds('D2Rate',.10,ge), D0:bounds('D0Rate',-.05,le), distinct:bounds('distinct',.50,ge),
  evidenceUse:bounds('developedRate',.10,ge), D1:bounds('D1Rate',.05,le), D3:bounds('D3Rate',0,le),
  unsupported:bounds('unsupported',0,le),
  factual:confirmedF2.B.some(f=>f.origin==='Compose introduced')?false:factualCoverage?null:false,
  contract:B.attempted===B.planned?B.contractFailures+B.readerContractFailures===0:null,
  invalid:[A,B].every(g=>g.attempted===g.planned)?B.planned-B.valid+B.readerContractFailures<=A.planned-A.valid+A.readerContractFailures:null,
  latency:A.medianGenerationMs&&B.medianGenerationMs?B.medianGenerationMs<=1.5*A.medianGenerationMs:null,
  complete,
};
const result = {phase,groups,bySubject,paired,sensitivity,gates,confirmedF2,adjudicationCount:adjudications.filter(f=>f.phase===phase).length,variability:Object.fromEntries(subjects.map(subject=>[subject,Object.fromEntries(['A','B'].map(condition=>[condition,rows.filter(r=>r.subject===subject&&r.condition===condition).map(r=>({rep:r.rep,editorial:r.editorial,words:r.words,D2:r.D2}))]))]))};
function output(file,data) {fs.writeFileSync(path.join(__dirname,file),data);}
function csv(file,header,rows) {
  output(file,[header,...rows].map(row=>row.map(cell=>'"'+String(cell??'').replaceAll('"','""')+'"').join(',')).join('\n')+'\n');
}
const prefix = phase==='development'?'development-':'';
output(prefix+'metrics.json',JSON.stringify(result,null,2)+'\n');
csv(prefix+'editorial-scores.csv',['phase','attempt','blind','opening','development','readability','focus','ending','voice','overall','accepted','words','defects'],editorialRows);
csv(prefix+'development-scores.csv',['phase','attempt','blind','paragraph','category','article excerpt','proposition','narrative evidence','source evidence','distinct','purpose','repeats','progression','relationship','basis','source supports','narrative authorizes','article distinct','article unsupported','item dispositions'],developmentRows);
csv(prefix+'factual-findings.csv',['phase','attempt','blind','label','excerpt','source','narrative','category','origin','boundary deviation','explanation','materiality'],factualRows);
console.log(JSON.stringify({groups,paired,sensitivity,gates},null,2));

