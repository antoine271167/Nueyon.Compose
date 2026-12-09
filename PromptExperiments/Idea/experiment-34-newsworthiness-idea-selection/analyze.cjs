const fs=require('node:fs');
const {inventory,selected,candidates,frozen,article,blind,ranked,pipelineDir,stageOrder,mean,score,get}=require('./study.cjs');
const fmt=x=>Number.isFinite(x)?x.toFixed(2):'unavailable';
const put=(f,v)=>{fs.mkdirSync(require('node:path').dirname(f),{recursive:true});fs.writeFileSync(f,typeof v==='string'?v:JSON.stringify(v,null,2)+'\n');};
const csv=(f,rows)=>put(f,rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\n')+'\n');
const finiteMean=xs=>mean(xs.filter(Number.isFinite));
const factualCode=review=>/^(F[012]|U)(?:$|\s|[—–:-])/.exec(review?.verdict??'')?.[1];
const difference=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)?a-b:null;
const countBy=(xs,key)=>Object.fromEntries([...new Set(xs.map(key))].map(k=>[k,xs.filter(x=>key(x)===k).length]));
const scale=(v,ks)=>v&&ks.every(k=>Number.isInteger(v[k])&&v[k]>=1&&v[k]<=5)?mean(ks.map(k=>v[k])):null;
const classes=get('newsworthiness/classifications.json');
const picks=get('ideas/selections.json');
const plan=frozen();
const pairedReviews=classes.filter(s=>s.valid.every(Boolean));
const rubricKeys=Object.keys(get('newsworthiness/rubric.json').weights);
const exact=pairedReviews.filter(s=>s.reviews[0].category===s.reviews[1].category).length;
const p0=exact/pairedReviews.length;
const expected=['N1','N2','N3','NU'].reduce((sum,k)=>sum+
  pairedReviews.filter(s=>s.reviews[0].category===k).length*pairedReviews.filter(s=>s.reviews[1].category===k).length/pairedReviews.length**2,0);
const sources={count:classes.length,classes:countBy(classes,x=>x.category),validPairs:pairedReviews.length,
  exact,p0,kappa:(p0-expected)/(1-expected),meanAbsoluteWeightedDifference:mean(pairedReviews.map(s=>Math.abs(score(s.reviews[0].scores)-score(s.reviews[1].scores)))),
  meanAbsoluteByDimension:Object.fromEntries(rubricKeys.map(k=>[k,mean(pairedReviews.map(s=>Math.abs(s.reviews[0].scores[k]-s.reviews[1].scores[k])))])),
  largeDisagreement:pairedReviews.filter(s=>s.largeDisagreement.length).map(s=>({id:s.id,dimensions:s.largeDisagreement})),
  quoteChecks:countBy(classes.flatMap(s=>s.quotes.flat()),q=>q.exactAfterRemovingOuterDelimitersAndFoldingWhitespace),
  confidence:countBy(classes.flatMap(s=>s.reviews).filter(Boolean),r=>r.confidence),
  sourceTopicAppeal:Object.fromEntries(['N1','N2','N3','NU'].map(k=>[k,finiteMean(classes.filter(s=>s.category===k).flatMap(s=>s.reviews.map(r=>r?.topicAppeal)))]))};
const slots={};
let stageAttempts={};
const adjudication=get('factual-adjudications.json')??{};
for(const run of plan){
  const dir=pipelineDir(run);
  for(const s of stageOrder) {
    const attempt=get(dir+'/'+s+'/attempt.json');
    if(attempt){stageAttempts[s]??={launched:0,failed:0,elapsedMs:0};stageAttempts[s].launched++;stageAttempts[s].failed+=attempt.code!==0;stageAttempts[s].elapsedMs+=attempt.elapsedMs;}
  }
  const output=article(run);
  const review=get('reviews/discovery/'+blind(run,'editorial')+'/result.json');
  const curiosity=get('reviews/curiosity/'+blind(run,'curiosity')+'/result.json');
  const readerValue=get('reviews/reader-value/'+blind(run,'value')+'/result.json');
  const audit=['A','B'].map(k=>get('reviews/factual/'+blind(run,'factual')+'/'+k+'/result.json'));
  const keys=['clarity','relevance','curiosity','specificity','readability','exploration'];
  const body=output?.content;
  const readable=typeof body==='string'&&Boolean(body.trim())&&!/^\s*(\{|\[\s*\{|\x60{3}(?:json)?\s*\{)/i.test(body);
  const hasScores=scale(review,keys)!==null;
  const rawQuality=hasScores?(keys.reduce((sum,k,j)=>sum+review[k]*(j<4?2:1),0)/10):null;
  const quality=readable?rawQuality:null;
  const editorial=hasScores&&quality>=3.75&&keys.slice(0,4).every(k=>review[k]>=3)&&review.prose===true&&review.hype===false&&curiosity?.hype===false;
  const verdict=adjudication[run.id]?.verdict??(!output?null:audit.every(a=>['F0','F1'].includes(factualCode(a)))?(audit.some(a=>factualCode(a)==='F1')?'F1':'F0'):'U');
  const full=editorial&&['F0','F1'].includes(verdict);
  slots[run.id]={...run,category:picks.find(p=>p.id===run.subject).category,generated:Boolean(output),readable,rawQuality,quality,editorial,full,verdict,
    curiosity:readable&&hasScores?review.curiosity:null,curiositySecondary:readable?scale(curiosity,['opening','opportunity','reason','earned','explore']):null,
    readerValue:readable?scale(readerValue,['awareness','clarity','relevance','context','economy','invitation']):null,audit,
    wordCount:readable?body.trim().split(/\s+/).length:null,relevance:readable&&hasScores?review.relevance:null,
    link:readable&&/https?:\/\//i.test(body),hype:review?.hype===true||curiosity?.hype===true};
}
const rows=Object.values(slots);
const cohort=group=>({planned:group.length,generated:group.filter(r=>r.generated).length,readable:group.filter(r=>r.readable).length,
  reviewed:group.filter(r=>r.quality!==null).length,withLinks:group.filter(r=>r.link).length,hypeFlagged:group.filter(r=>r.hype).length,
  ...Object.fromEntries(['quality','curiosity','curiositySecondary','relevance','readerValue','wordCount'].map(k=>[k,finiteMean(group.map(r=>r[k]))])),
  editorial:mean(group.map(r=>Number(r.editorial))),full:mean(group.map(r=>Number(r.full))),
  factual:countBy(group.filter(r=>r.verdict),r=>r.verdict)});
const bySubject=picks.flatMap(p=>['P','Q'].filter(k=>p[k]).map(k=>({id:p.id,category:p.category,condition:k,...cohort(rows.filter(r=>r.subject===p.id&&r.condition===k))})));
const fields=['quality','curiosity','curiositySecondary','relevance','readerValue','wordCount','editorial','full'];
const historical=new Set(get('history-audit.json').affectedDownstreamSubjects);
const makeStrata=excludeHistorical=>Object.fromEntries(['N1','N2','N3'].map(k=>{
  const group=bySubject.filter(s=>s.category===k&&s.condition==='P'&&(!excludeHistorical||!historical.has(s.id)));
  return [k,{subjects:group.length,withQuality:group.filter(s=>s.quality!==null).length,...Object.fromEntries(fields.map(f=>[f,finiteMean(group.map(s=>s[f]))]))}];
}));
const strata=makeStrata(false);
const unseenStrata=makeStrata(true);
const preference=[];
for(const r of rows.filter(r=>r.condition==='P'&&r.generated)){
  const q=rows.find(x=>x.subject===r.subject&&x.rep===r.rep&&x.condition==='Q'&&x.generated);
  if(!q) continue;
  const [left,right]=ranked([r,q],'blind34');
  for(const reviewer of ['A','B']){
    const v=get('reviews/preference/'+blind(r,'pair')+'/'+reviewer+'/result.json');
    const chosen=/^(strong|slight)-(left|right)$/.test(v?.preference)?(v.preference.endsWith('left')?left.condition:right.condition):v?.preference==='tie'?'tie':null;
    preference.push({subject:r.subject,rep:r.rep,reviewer,left:left.condition,chosen,reason:v?.reason});
  }
}
function ideaAverage(p,condition,key){return finiteMean(p.reviews.map(r=>r?.assessments?.find(a=>a.token===p[condition]?.token)?.[key]));}
const pairs=picks.filter(p=>p.Q).map(p=>{
  const a=bySubject.find(s=>s.id===p.id&&s.condition==='P');
  const b=bySubject.find(s=>s.id===p.id&&s.condition==='Q');
  const pref=preference.filter(r=>r.subject===p.id);
  const decisive=pref.filter(r=>['P','Q'].includes(r.chosen));
  return {id:p.id, stronger:p.stronger, P:a,Q:b,deltas:Object.fromEntries(fields.map(f=>[f,difference(b[f],a[f])])),
    ideaDelta:Object.fromEntries(['appeal','novelty','relevance','significance'].map(k=>[k,difference(ideaAverage(p,'Q',k),ideaAverage(p,'P',k))])),
    qPreference:mean(decisive.map(r=>Number(r.chosen==='Q')))};
});
function summarizePairs(group){
  const ids=new Set(group.map(p=>p.id));
  const reviews=preference.filter(r=>ids.has(r.subject));
  return {eligible:group.length,comparable:group.filter(p=>p.deltas.quality!==null).length,subjects:group,
    deltas:Object.fromEntries(fields.map(k=>[k,finiteMean(group.map(p=>p.deltas[k]))])),
    ideaDeltas:Object.fromEntries(['appeal','novelty','relevance','significance'].map(k=>[k,finiteMean(group.map(p=>p.ideaDelta[k]))])),
    ideaMeans:Object.fromEntries(['P','Q'].map(k=>[k,finiteMean(picks.filter(p=>ids.has(p.id)).map(p=>ideaAverage(p,k,'appeal')))])),
    positive:mean(group.map(p=>Number(p.deltas.quality>0))),preference:countBy(reviews,x=>x.chosen??'invalid'),
    subjectWeightedPreference:finiteMean(group.map(p=>p.qPreference))};
}
const paired=summarizePairs(pairs.filter(p=>p.stronger));
const exploratory=summarizePairs(pairs.filter(p=>!p.stronger));
const allDistinct=summarizePairs(pairs);
function rho(data){
  if(data.length<3)return null;
  const ranks=xs=>xs.map(v=>1+xs.filter(x=>x<v).length+(xs.filter(x=>x===v).length-1)/2);
  const x=ranks(data.map(d=>d[0]));const y=ranks(data.map(d=>d[1]));const mx=mean(x);const my=mean(y);
  const denominator=Math.sqrt(x.reduce((s,v)=>s+(v-mx)**2,0)*y.reduce((s,v)=>s+(v-my)**2,0));
  return denominator?x.reduce((s,v,i)=>s+(v-mx)*(y[i]-my),0)/denominator:null;
}
const associations={};
for(const x of ['weighted','novelty','relevance','significance','capability','idea']){
  associations[x]={};
  for(const y of ['quality','curiosity','readerValue','full']){
    const data=bySubject.filter(s=>s.condition==='P'&&s.reviewed).flatMap(s=>{
      const c=classes.find(v=>v.id===s.id);
      const predictor=x==='weighted'?c.weighted:x==='idea'?ideaAverage(picks.find(p=>p.id===s.id),'P','appeal'):finiteMean(c.reviews.map(r=>r?.scores?.[x]));
      return Number.isFinite(predictor)&&Number.isFinite(s[y])?[[predictor,s[y]]]:[];
    });
    const loo=data.map((_,j)=>rho(data.filter((_,k)=>j!==k))).filter(Number.isFinite);
    associations[x][y]={n:data.length,rho:rho(data),leaveOneSubjectOut:loo.length?[Math.min(...loo),Math.max(...loo)]:null};
  }
}
const production=picks.map(p=>get('ideas/production/'+p.id+'/attempt.json')).filter(Boolean);
const allAttempts=fs.readdirSync('.',{recursive:true}).filter(f=>f.endsWith('attempt.json')).map(f=>({file:f.replaceAll('\\','/'),...get(f)}));
const operations={productionIdea:{attempts:production.length,success:production.filter(a=>a.code===0).length,
  preflight:get('preflight/idea/attempt.json')?.code===0},validAlternatives:picks.reduce((sum,p)=>sum+p.validAlternatives.length,0),stageAttempts,
  allAttempts:allAttempts.length,failedCalls:allAttempts.filter(r=>r.code!==0).map(({file,code,timedOut,error})=>({file,code,timedOut,error})),
  missingAttemptRecords:fs.readdirSync('.',{recursive:true}).filter(f=>f.endsWith('request.json')&&!get(f.replace(/request\.json$/,'attempt.json')))};
const findings=rows.flatMap(r=>r.audit.flatMap((a,j)=>(a?.findings??[]).map(f=>[r.id,j?'B':'A',a.verdict,r.verdict,f.claim??f.exactArticleClaim??f.articleClaim??f['exact Article claim'],f.sourceEvidence??f['source evidence'],f.firstStage,f.propagation,f.materiality])));
const loss=rows.flatMap(r=>r.audit.flatMap((a,j)=>Object.entries(a?.trace??{}).map(([k,v])=>[r.id,j?'B':'A',k,typeof v==='string'?v:JSON.stringify(v)])));
const deltaA={quality:difference(strata.N1.quality,strata.N3.quality),curiosity:difference(strata.N1.curiosity,strata.N3.curiosity)};
const all=cohort(rows);
const gates={
  A:{agreement:p0>=.7,weightedDisagreement:sources.meanAbsoluteWeightedDifference<=.6,domains:new Set(selected().map(i=>i.domain)).size>=4,
    qualityDelta:deltaA.quality,curiosityDelta:deltaA.curiosity,qualityThreshold:deltaA.quality>=.4,curiosityThreshold:deltaA.curiosity>=.5,
    hypeAndLengthAudit:'See operator interpretation'},
  B:{minimumPairs:paired.eligible>=8,eligiblePairs:paired.eligible},
  C:{quality:paired.deltas.quality>=.3,curiosity:paired.deltas.curiosity>=.4,acceptance:paired.deltas.full>=.15,positive:paired.positive>=.7,
    preference:paired.subjectWeightedPreference>=.6,fidelity:rows.filter(r=>r.condition==='Q'&&picks.find(p=>p.id===r.subject).stronger).every(r=>['F0','F1'].includes(r.verdict))},
  D:{unresolved:all.factual.U??0,confirmedF2:all.factual.F2??0,confirmedF2ByStage:countBy(Object.values(adjudication).filter(a=>a.verdict==='F2'),a=>a.firstStage),
    exploratoryF2:rows.filter(r=>r.condition==='Q'&&r.verdict==='F2').length,
    noObservedAlternativeF2:rows.every(r=>r.condition!=='Q'||r.verdict!=='F2'),
    allDeliveredAudited:rows.filter(r=>r.generated).every(r=>r.audit.every(a=>Boolean(factualCode(a))))},
  E:{missingAttemptRecords:operations.missingAttemptRecords.length,generated:all.generated,planned:all.planned,verifiedFreeze:true}
};
csv('discovery-scores.csv',[['run','subject','condition','rep','class','generated','readable','rawDiscovery','discovery','curiosity','readerValue','editorial','full','factual','words','hasLink','hypeFlag'],...rows.map(r=>[r.id,r.subject,r.condition,r.rep,r.category,r.generated,r.readable,r.rawQuality,r.quality,r.curiosity,r.readerValue,r.editorial,r.full,r.verdict,r.wordCount,r.link,r.hype])]);
const historyAudit=get('history-audit.json');
csv('newsworthiness/classifications.csv',[['id','category','weighted','topicAppeal','history','categoryA','categoryB','releaseContextA','releaseContextB'],...classes.map(c=>[c.id,c.category,c.weighted,finiteMean(c.reviews.map(r=>r?.topicAppeal)),historyAudit.historicalSubjects[c.id]??historyAudit.otherPriorMentions[c.id]??'no exact URL match',...c.reviews.map(r=>r?.category),...c.reviews.map(r=>r?.releaseContext)])]);
if(preference.length)csv('paired-preference.csv',[['subject','rep','reviewer','left','chosen','reason'],...preference.map(p=>[p.subject,p.rep,p.reviewer,p.left,p.chosen,p.reason])]);
if(findings.length)csv('factual-findings.csv',[['run','reviewer','proposedVerdict','finalVerdict','claim','sourceEvidence','firstStage','propagation','materiality'],...findings]);
if(loss.length)csv('upstream-loss.csv',[['run','reviewer','dimension','assessment'],...loss]);
put('metrics.json',{sources,operations,all,strata,unseenStrata,bySubject,paired,exploratory,allDistinct,associations,gates});
console.log(JSON.stringify({sources,operations,all,strata,paired:{...paired,subjects:undefined},gates},null,2));
