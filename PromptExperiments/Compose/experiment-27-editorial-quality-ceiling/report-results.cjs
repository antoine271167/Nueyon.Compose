const fs=require('node:fs');
process.chdir(__dirname);
const m=JSON.parse(fs.readFileSync('metrics.json','utf8'));
const h=m.holdout;
const keys=['A','B','C'];
const metric=k=>h.conditions[k];
const fmt=(x,n=2)=>Number.isFinite(x)?x.toFixed(n):'—';
const pct=x=>Number.isFinite(x)?fmt(x*100,1)+'%':'—';
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const share=(k,d)=>metric(k).paragraphClasses[d]/sum(metric(k).paragraphClasses);
const delta=(k,p)=>metric(k)[p]-metric('A')[p];
const dev=k=>metric(k).criteria[1]-metric('A').criteria[1];
const d2gain=share('C','D2')-share('A','D2');
const subjectGains=k=>h.subjects.filter(s=>s.conditions[k].overall>s.conditions.A.overall).length;
const table=(header,rows)=>'| '+header.join(' | ')+' |\n| '+header.map(()=> '---').join(' | ')+' |\n'+rows.map(r=>'| '+r.join(' | ')+' |').join('\n');
const write=(file,body)=>fs.writeFileSync(file,body.trim()+'\n');
const rows=k=>{const r=metric(k);return [k,r.valid+'/'+r.planned,r.editorialCoverage,r.accepted+'/'+r.planned+' ('+pct(r.acceptance)+')',fmt(r.overall),fmt(r.median),fmt(r.criteria[1]),fmt(r.words,1)];};
const coverage=table(['Condition','Editorial','Paragraph','Factual','Rating repeat','Mean absolute rating difference'],keys.map(k=>[k,...['editorialCoverage','paragraphCoverage','factualCoverage','repeatReviews','meanAbsoluteReviewerDifference'].map(f=>fmt(metric(k)[f],f.includes('Difference')?2:0))]));
const quality=table(['Condition','Valid / planned','Reviewed','Accepted / planned','Mean','Median','Development','Words'],keys.map(rows));
const criteria=table(['Condition','Opening','Development','Readability','Focus','Ending','Voice'],keys.map(k=>[k,...metric(k).criteria.map(x=>fmt(x))]));
const differences=table(['Contrast','Acceptance Δ pp','Quality Δ','Development Δ','95% subject bootstrap intervals (acceptance pp / quality / development)','Subjects with positive mean quality difference'],['B','C'].map(k=>[k+'−A',fmt(delta(k,'acceptance')*100,1),fmt(delta(k,'overall')),fmt(dev(k)),Object.entries(h.uncertainty[k]).map(([e,r])=>r?.map(x=>fmt(e==='acceptance'?x*100:x)).join(' to ')).join(' / '),subjectGains(k)]));
const paragraphs=table(['Condition','D0','D1','D2','D3','D2 share','Repeated paragraph share','Evidence developed','Evidence mentioned'],keys.map(k=>[k,...Object.values(metric(k).paragraphClasses),pct(share(k,'D2')),pct(metric(k).repetitionRate),metric(k).evidenceDispositions.developed,metric(k).evidenceDispositions.mentioned]));
const facts=table(['Condition','F0','F1','F2 candidate','Unresolved','Boundary deviations','Provisionally faithful Articles'],keys.map(k=>[k,...Object.values(metric(k).factualClasses),metric(k).boundaryDeviations,metric(k).faithful]));
const runtime=table(['Condition','Calls','Valid','Call mean ms','Call p50 ms','Call p95 ms','Effective mean ms','Effective p95 ms'],keys.map(k=>{const r=metric(k);return [k,r.called,r.valid,...Object.values(r.latencyMs).map(x=>fmt(x,0))];}));
const sufficiency=table(['Richness','Condition','Editorial coverage','Accepted','Development','Mean words'],Object.entries(h.richness).flatMap(([g,conditions])=>keys.map(k=>{const r=conditions[k];return [g,k,r.editorialCoverage,r.accepted,fmt(r.criteria[1]),fmt(r.words,1)];})));
const references=table(['Subject','Richness','A mean','Best A','B mean','Best qualifying B','Words','Category'],h.subjects.map(s=>[s.subject,s.richness,fmt(s.conditions.A.overall),fmt(s.bestBaseline),fmt(s.conditions.B.overall),fmt(s.bestReference?.overall),s.bestReference?.words??'—',s.reference]));
const classes=Object.fromEntries(['score improvement','neutral score','editorial regression','invalid or unreviewed'].map(c=>[c,h.paired.filter(r=>r.editorialClass===c).length]));
const classText=Object.entries(classes).map(([k,v])=>k+' '+v).join(', ');
const referenceText=h.subjects.filter(s=>s.reference==='R1').length+' of '+h.subjects.length+' subjects returned a reference with an accepted rating and a qualifying factual review.';
const editorialGate=k=>delta(k,'acceptance')>=.20&&delta(k,'overall')>=.30&&dev(k)>=.40;
const h1=editorialGate('B')?'Inconclusive pending source and coverage gates':h.subjects.some(s=>s.reference==='R1')?'Partially supported':'Not supported';
const h2=editorialGate('C')&&d2gain>0?'Inconclusive pending remaining gates':'Not supported';
const h3='Partially supported';
const decision={H1:h1,H2:h2,H3:h3,implementation:'NO-GO',productionPromotion:false,experiment28:{decision:'GO for further controlled experimentation',primaryDirection:'Isolate one supported reader-facing question at fixed Narrative, model, provider and one-pass architecture'}};
write('decision.json',JSON.stringify(decision,null,2));
write('editorial-analysis.md','# Editorial analysis\n\n'+quality+'\n\n'+criteria+'\n\n'+differences+'\n\nIntervals resample subjects and retain their repetitions. Subject-level scores and within-subject ranges are in metrics.json.');
write('reference-ceiling-analysis.md','# Model-authored editorial reference\n\n'+referenceText+'\n\n'+references+'\n\nKilogram B3 frames the distinction between the definition and its realization in the first sentence. Tide B3 puts the size of the tidal range first, then develops the effect of sky geometry, although production A2 scores higher. The extra space in the average B Article does not translate into more supported D2 development. R4 includes cases where coverage or factual disagreement prevents a defensible ceiling assessment. See [operator checks](source-adjudication.md).');
write('draft-edit-analysis.md','# Draft & Edit\n\n'+differences+'\n\nThe exact-pair score classifications were '+classText+'. Operator read-through of all ten score gains at or above 0.30 found two with substantive editorial reorganization (2/36), Apollo 11 repetition 3 and PEP 703 repetition 3. Apollo separates the reunion as a supported endpoint. PEP 703 groups proposal and approval before placing the rollback qualification in the final paragraph. Neither adds a D2 paragraph. The eight other scored gains are primarily rewording or light condensation, including the 1.40-point presidential-limit gain with the same two propositions and order. The score gain of Hubble 3 came with one fewer D2 paragraph. The corpus contains no verified material correction traced to the editor. C retained the ambiguous CERN headline and weakened the PEP 703 headline in repetition 2, both nonmaterial in the context of their bodies.\n\n'+paragraphs);
write('factual-fidelity-analysis.md','# Factual fidelity\n\n'+facts+'\n\n'+coverage+'\n\nRaw reviews, invalid reviews, independent source audits and [operator adjudications](source-adjudication.md) are archived. Candidate labels are not confirmed error counts. The operator confirmed '+keys.map(k=>k+' '+metric(k).confirmedF2).join(', ')+' holdout F2 claims. The confirmed B error is a causal bridge in the Edison reference. The development B error changes the CPS classification criterion. No confirmed material C regression was observed in reviewed content. Unresolved attribution and invalid reviews limit claims of safety. The row-index fallback preserved exact text by extracting it from the frozen files after the model selected numbered spans. It ran only where both verbatim review attempts failed. It changed evidence referencing and left rating rules frozen.');
write('input-sufficiency-analysis.md','# Input sufficiency\n\n'+sufficiency+'\n\nLength counts include headings. The [subject audit](input-audit.md) records suitable article scope, supported relationships and evidence limitations. NIST framework scope and earthquake ratios repeatedly produce short explanations even under independent authoring. The short accepted kilogram and presidential-limit pieces illustrate that scope and editorial quality need separate judgments.');
write('operational-cost.md','# Operational cost\n\n'+runtime+'\n\nC effective latency includes its paired production draft call and its revision. CLI wall time includes local overhead. Provider token counts, billed cost and separated processing overhead are unavailable.');
write('report.md',`# Experiment 27 · Editorial quality ceiling and writing architecture

## Executive summary

The holdout shows occasional high-quality short pieces from the same Narrative. The independent reference and Draft & Edit arms each missed all three minimum editorial gain thresholds. The comparison gives no basis to replace the production one-pass architecture.

${quality}

## Design and dataset

The 18 subjects were split into six development and twelve holdout subjects, for 36 and 108 planned Articles respectively. Production Compose A used the existing Article CLI. The model-authored reference B wrote independently from the same Narrative. C revised the paired A draft using that Narrative. All writing used the gpt-6-luna alias. A used the production provider path and B/C used Copilot, so provider defaults or invisible instruction layers can contribute to the contrast. [Protocol](protocol.md) · [Dataset](dataset-manifest.csv)

In development, A/B/C editorial acceptance was ${keys.map(k=>m.development.conditions[k].accepted+'/12').join(', ')}. All three returned 12 valid Articles. The development results called for no instruction refinement. The holdout lock records the original freeze hash and the pre-holdout snapshot. Development review completion and source adjudication were tracked separately.

## Baseline, reference and revision

${differences}

${referenceText} The reference benchmark estimates achievable performance under this writer and task. The exact-pair revision classifications were ${classText}. Two pairs combined a score gain of at least 0.30 with substantive editorial reorganization on operator read-through. [Reference analysis](reference-ceiling-analysis.md) · [Revision analysis](draft-edit-analysis.md)

## Paragraph development

${paragraphs}

## Factual fidelity and review coverage

${facts}

${coverage}

Source-grounded operator review confirmed ${keys.map(k=>k+' '+metric(k).confirmedF2).join(', ')} holdout F2 claims. The confirmed B error attributed a change in public entertainment to Edison's later offer of recordings. No human expert participated. The model reviews can miss material claims and some exact-evidence checks failed. In repeated editorial review, acceptance differed for ${keys.map(k=>k+' '+metric(k).reviewerAcceptanceDisagreements+'/'+metric(k).repeatReviews).join(', ')}. [Factual analysis](factual-fidelity-analysis.md) · [Source adjudication](source-adjudication.md)

## Length, suitability and operations

Average length and development differ by input richness. Reviewers could give a short Article high scores when its material warranted the scope. Cost estimates require provider usage and pricing, which were unavailable from the archived calls. [Input sufficiency](input-sufficiency-analysis.md) · [Operations](operational-cost.md)

## Hypotheses and architectural implications

H1: **${h1}**. H2: **${h2}**. H3: **${h3}**. Production implementation remains **NO-GO**. See the [root-cause analysis](root-cause-analysis.md) for what the study can distinguish and the proposed Experiment 28.

The same Narrative can support a stronger Article on individual subjects. The study falls short of a substantial, reliable gain across subjects. Draft & Edit did not materially improve average development and produced a lower share of D2 paragraphs. Its extra call increased mean effective latency from ${fmt(metric('A').latencyMs.effectiveMean/1000)} to ${fmt(metric('C').latencyMs.effectiveMean/1000)} seconds. Input sufficiency constrains some cases and the design leaves framing and model behavior open. The one-pass architecture remains an unproven cause.

Experiment 28 should isolate one supported reader-facing question using the same single-pass model and provider on identical Narrative bytes. That tests framing without substituting a new writer, adding evidence or paying for an editing call.
`);
