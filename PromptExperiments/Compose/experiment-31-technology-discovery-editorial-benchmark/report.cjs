const { write, json, exists, verify, validAt, slot, reviewDir, fields } = require('./run.cjs');
const m=json('metrics.json');
const d=json('development-analysis/metrics.json');
const v=json('verification.json');
const decision=json('decision.json');
const adjudications=exists('adjudications.json') ? json('adjudications.json') : {};
const save=(name,body)=>write(name,body.trim()+'\n','w');
const number=(n,dec=2)=>Number.isFinite(n)?n.toFixed(dec):'unavailable';
const pct=n=>Number.isFinite(n)?number(100*n,1)+'%':'unavailable';
const signed=(n,dec=2)=>Number.isFinite(n)?(n>=0?'+':'')+number(n,dec):'unavailable';
const interval=k=>m.bootstrap95[k]?.map(n=>number(n)).join(' to ') ?? 'unavailable';
const line=(key,label,fmt=number)=>'| '+label+' | '+fmt(m.arms.A[key])+' | '+fmt(m.arms.B[key])+' | '+(fmt===pct?signed(m.differences[key]*100,1)+' pp':signed(m.differences[key]))+' |';
const table=(metrics)=>['| Measure | A | B | B − A |','|---|---:|---:|---:|',...metrics.map(args=>line(...args))].join('\n');
const quality=table([
  ['acceptance','Discovery acceptance',pct],['editorialAcceptance','Editorial-only acceptance',pct],
  ['weighted','Discovery quality'],['clarity','Discovery clarity'],['relevance','Audience relevance'],
  ['curiosity','Discovery rubric curiosity'],['specificity','Specificity'],['readability','Readability'],
  ['exploration','Exploration value'],['curiosityIndependent','Independent curiosity'],['readerValue','Reader value'],
  ['legacy','Legacy Article quality'],['legacyAcceptance','Legacy acceptance',pct],['words','Words']
]);
const breakdown=m.perSubject.map(s=>'| '+s.id+' | '+s.sufficiency.join(' / ')+' | '+number(s.A.weighted)+' | '+number(s.B.weighted)+' | '+signed(s.difference.weighted)+' | '+number(s.A.weightedSd)+' | '+number(s.B.weightedSd)+' |').join('\n');
const prefs=m.preferences;
const preferenceSummary=`A won ${prefs.A}, B won ${prefs.B} and ${prefs.tie} tied. B won ${pct(prefs.decisiveBShare)} of decisive pairs. Reviewers attributed ${prefs.groundedB} B wins to concrete usefulness, earned curiosity or both.`;
const f2ByOrigin={A:{},B:{}};
const frozen = verify();
for (const t of frozen.plan.filter(t=>t.phase==='holdout')) for (const a of ['A','B']) {
  const audit=adjudications[t.blind[a]];
  if (audit?.severity==='F2') for (const origin of new Set(audit.findings.filter(f=>f.severity==='F2').map(f=>f.origin))) {
    f2ByOrigin[a][origin]=(f2ByOrigin[a][origin]??0)+1;
  }
}
const allResult=frozen.plan.flatMap(t=>['A','B'].map(a=>[t,a])).filter(([t,a])=>validAt(slot(t,a)));
const countReview=kind=>allResult.filter(([t,a])=>exists(reviewDir(kind,t,a)+'/attempt.json')).length;
const gains=m.reliability.map(r=>r.discoveryGap).filter(Number.isFinite);
const agreements=m.reliability.map(r=>r.factualAgreement).filter(Number.isFinite);
const ave=nums=>nums.length ? nums.reduce((a,b)=>a+b,0)/nums.length : null;
save('discovery-quality-analysis.md',`# Discovery quality

${quality}

B improved weighted quality on ${m.positiveSubjects} of seven subjects. The subject bootstrap interval for the mean difference was ${interval('weighted')} points and for full acceptance ${interval('acceptance')} in proportion units. These descriptive intervals reflect seven clusters.

| Subject | Sufficiency judgments | A quality | B quality | Change | A repetition SD | B repetition SD |
|---|---|---:|---:|---:|---:|---:|
${breakdown}

Paired duplicate discovery scores differed by ${number(ave(gains))} points on average across ${gains.length} holdout publications. Inspect metrics.json for missingness by review stream and all per-subject differences.
`);
save('curiosity-analysis.md',`# Curiosity and reader value

${table([['curiosity','Discovery curiosity'],['curiosityIndependent','Independent curiosity'],['readerValue','Reader value'],['exploration','Exploration value']])}

The separate curiosity reviewers flagged ${m.counts.A.hype} A and ${m.counts.B.hype} B publications for artificial hype. Scores estimate perceived interest and usefulness in model reviews. The study collected no behavioral engagement data.

The independent reader-value scores cover actionable awareness, clarity, practical relevance, context, economy and invitation. Exploration rose by ${number(m.differences.exploration)} under B.
`);
save('reader-preference-analysis.md',`# Blind preference

${preferenceSummary}

Pair order was randomized and checked against the exact raw bodies. The left/right order and preference rationale are archived in paired-preference.csv and the raw review artifacts. Outcomes within a subject are repeated draws. Preference is a supporting measure.
`);
save('legacy-rubric-comparison.md',`# Legacy comparison

${table([['legacy','Legacy Article quality'],['legacyAcceptance','Legacy acceptance',pct],['acceptance','Full discovery acceptance',pct]])}

${m.disagreement.length} legacy failures passed full discovery acceptance. ${m.disagreement.filter(x=>x.preferred).length} were independently preferred in their discovery pairing.

${m.disagreement.map(x=>'- '+x.id+' '+x.arm+x.rep+' scores '+number(x.weighted)+' for discovery and '+number(x.legacy)+' for legacy Article quality'+(x.preferred?' and won its pair.':'.')).join('\n')}

Both rubrics score the same body. The emphasis differs across progress, relevance, curiosity and exploration, and neither rewards length for its own sake.
`);
save('factual-fidelity-analysis.md',`# Factual fidelity

| Measure | A | B |
|---|---:|---:|
| Material errors | ${m.counts.A.F2} | ${m.counts.B.F2} |
| Compose-introduced material errors | ${m.counts.A.composeF2} | ${m.counts.B.composeF2} |
| Narrative-origin material errors | ${f2ByOrigin.A.narrative??0} | ${f2ByOrigin.B.narrative??0} |
| Source-origin material errors | ${f2ByOrigin.A.source??0} | ${f2ByOrigin.B.source??0} |
| Unresolved valid bodies | ${m.counts.A.unresolved} | ${m.counts.B.unresolved} |

Primary independent factual reviews produced ${m.reviewCoverage.factual.valid} valid and ${m.reviewCoverage.factual.invalid} invalid holdout records. Exact severity agreement was ${pct(ave(agreements))} on ${agreements.length} valid duplicate pairs. Invalid reviews are preserved verbatim. Source-confirmed dispositions are recorded alongside the model results and invalid-attempt records.

${Object.entries(adjudications).filter(([id])=>frozen.plan.some(t=>t.phase==='holdout' && Object.values(t.blind).includes(id))).map(([id,a])=>'- '+id+' · '+a.severity+'. '+a.reason).join('\n')}
`);
const primary=s=>s.sufficiency[0];
const subgroup=['S1','S2','S3','S4','SU'].map(k=>{
  const subjects=m.perSubject.filter(s=>primary(s)===k);
  return '| '+k+' | '+subjects.length+' | '+signed(ave(subjects.map(s=>s.difference.weighted).filter(Number.isFinite)))+' |';
}).join('\n');
save('content-sufficiency-analysis.md',`# Content sufficiency

Two independent prospective assessments per subject used the archived sources. ${m.perSubject.filter(s=>s.sufficiency[0]!==s.sufficiency[1]).length} of seven holdouts had differing classes. The dataset manifest and source provenance retain the two judgments. Both caution and practical detail can get lost in the handoff even when the central news survives.

| Subject | Reviewer 1 | Reviewer 2 |
|---|---|---|
${m.perSubject.map(s=>'| '+s.id+' | '+s.sufficiency.join(' | ')+' |').join('\n')}
`);
save('subgroup-analysis.md',`# Content sufficiency subgroups

| Primary classification | Holdout subjects | Mean discovery change |
|---|---:|---:|
${subgroup}

The primary rating is the first independent rating. Disagreement and small cells make these descriptive comparisons sensitive to how a borderline source is grouped.
`);
save('operational-cost.md',`# Operational cost

${v.plannedGenerations} scheduled generation requests passed through the production CLI after correcting prompt tree setup. The earlier ${v.rejectedBeforeProvider} launches exited during CLI validation before reaching OpenAI. These logs were preserved. One earlier nonstudy Compose smoke test and ten production Narrative calls are separately archived.

Holdout mean wall time per generation was ${number(m.arms.A.elapsed/1000)} seconds for A and ${number(m.arms.B.elapsed/1000)} for B. It includes process startup and concurrent scheduling. There were ${v.generationFailures.length} scheduled generation failures. The CLI did not expose billing or token usage.

Per-publication review streams accounted for ${[...Object.keys(fields),'factual'].map(k=>countReview(k)).reduce((a,b)=>a+b,0)} initial reviews across phases. Duplicate reviews, preflight, adequacy, pair reviews and targeted adjudication are archived separately. One malformed legacy review received a fresh format-constrained review. No production prompt, code, configuration or contract changed.
`);
save('report.md',`# Experiment 31 — Technology Discovery Editorial Benchmark

**${decision.decision}.** Model reviewers generally preferred the discovery assignment in a feed, while the two conditions passed discovery acceptance equally often. Full discovery acceptance changed by ${signed(m.differences.acceptance*100,1)} percentage points against a +20 pp threshold. Weighted discovery quality changed by ${signed(m.differences.weighted)} against +0.30. Discovery-rubric curiosity changed by ${signed(m.differences.curiosity)} against +0.40. One B headline also broadened the coding-agent compatibility scope. There is no production promotion.

${quality}

${preferenceSummary} Confirmed material factual errors were ${m.counts.A.F2} for A and ${m.counts.B.F2} for B. Additional reviewer-detected hype occurred in ${m.counts.A.hype} A and ${m.counts.B.hype} B outputs.

| Frozen decision gate | Result |
|---|---|
${Object.entries(decision.gates).map(([k,value])=>'| '+k+' | '+(value?'Pass':'Fail')+' |').join('\n')}

## What the experiment isolates

Ten Microsoft announcements supplied ten independently checked production Narrative outputs. Manual source and angle preparation fed the production Narrative agent. The writing comparison used that same Narrative byte-for-byte in both arms. The CLI captured the Article body. The publication renderer appended the identical official source reference to both versions. Editorial and preference scores used only the body.

Development generated ${d.counts.A.valid} A and ${d.counts.B.valid} B Articles. No prompt refinement was made. Holdout generated ${m.counts.A.valid} A and ${m.counts.B.valid} B Articles. All phases shared the same OpenAI provider path and model alias. The rejected pre-provider launches were caused by override-directory validation and are available in preflight.

## Interpretation

B had higher weighted discovery scores on ${m.positiveSubjects} of seven holdouts. The study observed a reader-value difference of ${signed(m.differences.readerValue)} and a preference result that should be read alongside the absolute acceptance rates. Readability was ${number(m.arms.A.readability)} versus ${number(m.arms.B.readability)}. B also improved legacy scores, so an effect specific to the new rubric is not established. The Arm64 B repetition 2 is a positive counterexample to using the legacy pass gate as the only publishing criterion. The short piece passed discovery and fidelity, failed legacy, and won its blinded pair. The seven subjects and repeated judgments from a single model family constrain generalization. These judgments estimate perceived developer interest. This experiment measured no clicks or behavioral engagement.

The Narrative for the required builder-skills anchor retained the central news and compatibility caveat but lost the supported install commands and named patterns for tools, sessions, workflows and hosting. The shared input limited the practical material available to both assignments. Source and handoff adequacy findings should inform the next study. A suitable follow-up would test source-backed retention of one concrete developer task and one verified next step, then compare discovery value against fixed Compose instructions and validate with developer readers.

## Audit trail

[Discovery quality](discovery-quality-analysis.md) · [Curiosity and reader value](curiosity-analysis.md) · [Blind preference](reader-preference-analysis.md) · [Legacy rubric](legacy-rubric-comparison.md) · [Factual fidelity](factual-fidelity-analysis.md) · [Sufficiency](content-sufficiency-analysis.md) · [Subgroups](subgroup-analysis.md) · [Operational cost](operational-cost.md) · [Verification](verification.json)
`);
