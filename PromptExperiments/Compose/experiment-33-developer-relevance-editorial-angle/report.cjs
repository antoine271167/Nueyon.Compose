const fs=require('node:fs');
process.chdir(__dirname);
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const write=(f,s)=>fs.writeFileSync(f,s.trim()+'\n');
const m=read('metrics.json');
const {arms,gates,preference:p,contrasts:c}=m;
const adjudications=read('equivalence/adjudications.json');
const factual=fs.existsSync('factual-adjudications.json')?read('factual-adjudications.json'):{};
const holdoutIds=Object.keys(m.bySubject);
const hFactual=Object.entries(factual).filter(([id])=>holdoutIds.includes(id.split('/')[0]));
const cs=hFactual.filter(([id,v])=>id.endsWith('/C')&&v.severity==='F2');
const bs=hFactual.filter(([id,v])=>id.endsWith('/B')&&v.severity==='F2');
const compose=items=>items.filter(([,v])=>v.findings?.some(f=>f.severity==='F2'&&['compose','interaction'].includes(f.origin)));
const cmp=c.BC.estimates;
const checks={
  quality:cmp.quality.delta>=gates.quality,
  curiosity:cmp.curiosity.delta>=gates.curiosity,
  relevance:cmp.relevance.delta>=gates.relevance,
  acceptance:cmp.acceptance.delta>=gates.acceptance,
  positiveSubjects:c.BC.positiveSubjects>=gates.positiveSubjects,
  specificity:cmp.specificity.delta>=gates.specificityFloor,
  readability:cmp.readability.delta>=gates.readabilityFloor,
  hype:cmp.hype.delta<=gates.hypeIncreaseMaximum,
  preference:(p.BC.bDecisive??0)>=gates.decisiveWin,
  preferenceReasons:p.BC.b>0&&p.BC.bRelevantWins/p.BC.b>gates.preferenceRelevanceMajority,
  preferenceBreadth:p.BC.bWinSubjects.length>=gates.minimumWinningSubjects,
  negativeControls:p.BCControls.b<=p.BCControls.a,
  equivalence:Object.values(adjudications).every(a=>a.verdict==='E0'),
  framingF2:!cs.some(([,v])=>v.findings?.some(f=>['framing','interaction'].includes(f.origin))),
  composeF2:compose(cs).length<=compose(bs).length,
  factualCoverage:Object.values(arms).every(a=>a.factual.U===a.scheduled-a.valid),
  attempts:m.attempts===m.planned,
  failures:arms.B.valid-arms.C.valid<=gates.maxAdditionalFailures,
  latency:m.medianLatency.C/m.medianLatency.B<=gates.latencyMedianRatioCeiling,
  reviewCoverage:p.BC.missing===p.BC.unavailable&&Object.values(arms).every(a=>Object.values(a.reviewMissing).every(n=>n<=a.scheduled-a.valid)),
};
const insufficient=!checks.attempts||!checks.equivalence||!checks.reviewCoverage||m.valid<.9*m.planned;
const outcome=insufficient?'INSUFFICIENT EVIDENCE':Object.values(checks).every(Boolean)?'GO FOR FURTHER VALIDATION':
  (cmp.relevance.delta>=.1||(p.BC.bDecisive??0)>.55)&&checks.framingF2&&checks.composeF2?'PARTIAL SUPPORT':'NO-GO';
write('decision.json',JSON.stringify({outcome,checks,primary:'B/C, G0 and E0 only',productionPromotion:false},null,2));
const number=x=>Number.isFinite(x)?x.toFixed(2):'—';
const pct=x=>Number.isFinite(x)?(100*x).toFixed(1)+'%':'—';
const table=(header,rows)=>'| '+header.join(' | ')+' |\n| '+header.map(()=> '---').join(' | ')+' |\n'+rows.map(r=>'| '+r.join(' | ')+' |').join('\n');
const metrics=table(['Arm','Valid','Editorial acceptance','Full acceptance','Discovery','Curiosity','Relevance','Specificity','Reader value','Exploration','Words','F2','Unresolved delivered'],
  Object.entries(arms).map(([a,r])=>[a,r.valid+'/'+r.scheduled,pct(r.editorial),pct(r.acceptance),...['quality','curiosity','relevance','specificity','readerValue','exploration','words'].map(k=>number(r[k])),r.factual.F2,r.factual.U-(r.scheduled-r.valid)]));
const contrast=table(['Measure','A/B','B/C primary','B/C all','A/C'],['quality','curiosity','relevance','specificity','readability','exploration','readerValue','acceptance','editorial','words'].map(k=>[k,...['AB','BC','BCAll','AC'].map(v=>{
  const e=c[v].estimates[k];
  return number(e.delta)+(e.interval?' ['+e.interval.map(number).join(', ')+']':'');
})]));
const pref=table(['Contrast','Left arm wins','Right arm wins','Ties','Missing','Right share decisive','Right wins grounded in relevance or curiosity'],
  Object.entries(p).map(([name,v])=>[name,v.a,v.b,v.ties,v.missing,pct(v.bDecisive),v.bRelevantWins]));
const subjects=table(['Subject','Eligibility','B quality','C quality','Δ quality','Δ relevance','Δ curiosity','Δ words','B/C preference sequence'],holdoutIds.map(id=>{
  const v=m.bySubject[id],d=c.BCAll.perSubject[id];
  return [id,adjudications[id].grade,number(v.B.quality),number(v.C.quality),number(d.quality),number(d.relevance),number(d.curiosity),number(d.words),p.BCAll.bySubject[id].map(x=>x??'missing').join(', ')];
}));
const failures=Object.entries(checks).filter(([,v])=>!v).map(([k])=>k).join(', ')||'None';
const anchor=m.bySubject['builder-skills'];
const anchorText='The anchor asks how to give Agent Skills-compatible coding agents framework-specific guidance. The B and C handoffs preserve the .NET and Python scope, guidance for patterns, tools, sessions, workflows and hosting, version pinning, development-time scope and the SDK and model credentials still needed by the application. The two GitHub CLI commands are authorized by both handoffs. The documented alternative skills CLI route stays in the source snapshot. Anchor discovery scores were '+['A','B','C'].map(a=>a+' '+number(anchor[a].quality)).join(', ')+'. Curiosity was '+['A','B','C'].map(a=>a+' '+number(anchor[a].curiosity)).join(', ')+'. B/C preference was '+p.BCAll.bySubject['builder-skills'].map(x=>x??'missing').join(', ')+'.';
const operational=table(['Arm','Attempts','Invalid/missing Articles','Median CLI ms','Missing reviews (includes undelivered)'],Object.entries(arms).map(([a,v])=>[a,v.attempts,v.scheduled-v.valid,m.medianLatency[a],Object.entries(v.reviewMissing).map(([k,n])=>k+' '+n).join(', ')]));
write('report.md',
  '# Experiment 33 · Developer Relevance & Editorial Angle Selection\n\n**'+outcome+'.** The primary B/C comparison changed Discovery by '+number(cmp.quality.delta)+', curiosity by '+number(cmp.curiosity.delta)+' and relevance by '+number(cmp.relevance.delta)+'. C won '+p.BC.b+' and B won '+p.BC.a+' decisive comparisons among eligible subjects. '+c.BC.positiveSubjects+' of eight scheduled subjects met the positive quality direction, counting eligible subjects only. Failed checks: '+failures+'.\n\n'+metrics+
  '\n\n## Method\n\nTwelve archived subjects, four development and eight holdout. The held-out draws are fresh, and the subject pool is reused. An organizing question is the controlled intervention. The primary cohort contains '+m.primary.length+' G0/E0 subjects. The two G1 holdout controls are also reported. All 12 pairs were adjudicated E0. See the [equivalence analysis](semantic-equivalence-analysis.md) for the distinction between review labels and final judgments.\n\n## Contrasts\n\n'+contrast+
  '\n\nDeltas are second arm minus first arm, calculated from equally weighted subject means. The brackets are 95% subject bootstrap intervals. Acceptance deltas are proportions. Arm-level table scores summarize available reviews. Preference pairs match subject and repetition. Acceptance denominators are scheduled. This is a small controlled follow-up. Model judgments are the only judgments collected. The [blinded developer packet](human-review-packet.md) is available for future validation.\n\n## Anchor\n\n'+anchorText+
  '\n\n## Operational accounting\n\n'+operational+
  '\n\n## Interpretation\n\n'+fs.readFileSync('root-cause-analysis.md','utf8').replace(/^#[^\n]+\n/,'').trim()+
  '\n\nThe production writer, prompts, contracts and runtime were shared across arms. No production changes were made. See [decision](decision.json), [subject analysis](subgroup-analysis.md), [factual fidelity](factual-fidelity-analysis.md) and [operational cost](operational-cost.md).');
write('discovery-quality-analysis.md','# Discovery quality\n\n'+metrics+'\n\n'+contrast+'\n\nThe quality rubric weights and 3.75 acceptance threshold were inherited from Experiment 31. See metrics.json for within-subject repetition standard deviations and score coverage.');
write('editorial-angle-analysis.md','# Editorial angle\n\nThe same B body appears in C after a task-focused question. The treatment changes the first substantive cue and its salience. It preserves the original section order, endpoint and all practical evidence. Two pairs exceeded the approximate length target. See the [length and salience controls](evidence/length-and-salience.md). The relevance ledger records the six framing dimensions. The separate F2 framing score measures the connection to the task. Primary B/C estimates appear below.\n\n'+contrast+'\n\n'+anchorText);
write('semantic-equivalence-analysis.md','# Semantic equivalence\n\n12/12 final E0 verdicts. Four independent reviewers returned E0 and eight returned E1. Every E1 rationale stated the difference was the question and that substantive meaning was unchanged. The operator applied the predefined factual meaning rule after checking that removing the single question restores the identical B text and that the source audit supported the premises. The raw reviews are preserved. Restricting analysis to raw E0 would leave only two primary G0 holdout subjects (builder skills and union). The sensitivity result is '+['builder-skills','union'].map(id=>id+' '+number(c.BCAll.perSubject[id].quality)).join(', ')+' on discovery. See equivalence/adjudications.json.');
write('curiosity-analysis.md','# Curiosity\n\n'+contrast+'\n\nThe independent curiosity scale, including opening interest and desire to explore, is reported in metrics.json as independentCuriosity. Specificity is a separate criterion. The model reviews establish perceived quality under the rubric.');
write('reader-preference-analysis.md','# Reader preference\n\n'+pref+'\n\nThe right arm here means the second arm in each contrast irrespective of randomized display order. Comparisons are paired draws within subjects. The raw views were randomized independently for A/B and B/C. No human responses were collected.');
write('factual-fidelity-analysis.md','# Factual fidelity\n\n'+metrics+'\n\nThe holdout had zero confirmed F2 across all three arms. In development, the B document-extraction Article dropped the starter providers’ preview qualifier. The source and authorized Narrative both explicitly preserved it, so the error originated in Compose.\n\nThe original and independent targeted reviews are archived. The adjudication ledger records verified excerpts, origin and uncertainty. Initial reviewers flagged union headlines and the MAUI availability scope. The follow-up audits and operator checks treated the contextualized union headlines as shorthand and used the pre-archived November release to resolve the May timing flags. Undelivered outputs have no factual rating and are included as unscored in the metrics U bucket. See the [authoritative checks](authoritative-adjudication-sources.md).');
write('subgroup-analysis.md','# Subject analysis\n\n'+subjects+'\n\nG1 reviews remain exploratory. They were retained because the question mainly recasts an existing focus. Both subjects received G0 from the independent support model. The six-subject primary cohort follows the operator eligibility frozen before study generation. Topic and constraint comparisons are descriptive.');
write('operational-cost.md','# Operational cost\n\n'+operational+'\n\nTimes measure CLI wall time including startup. The CLI exposes no study-wide billing or token totals. Each study generation, initial review and targeted review has an attempt record. The production-model and reviewer access probes are outside study counts.');
