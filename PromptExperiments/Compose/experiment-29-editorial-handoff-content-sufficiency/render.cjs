const fs=require('node:fs');
const {verify,json,save}=require('./study.cjs');
const metrics=json('metrics.json');
const {groups,subjects}=metrics;
const all=groups.all;
const root=Object.entries(all.causes).sort((a,b)=>b[1]-a[1]).map(([code,n])=>code+' '+n).join(', ');
const second=Object.entries(subjects.reduce((x,r)=>({...x,[r.second]:(x[r.second]??0)+1}),{})).map(([k,n])=>k+' '+n).join(', ');
const f=verify();
const write=(file,lines)=>fs.writeFileSync(file,lines.join('\n')+'\n');
const nb=all.evidence.narrativeStatus;
const nc=all.evidence.composeStatus;
const rb=all.relationships.narrativeStatus;
const rc=all.relationships.composeStatus;
const labels={all:'All',primary:'Primary archival',secondary:'Secondary prepared upstream','richness=rich':'Historically rich','richness=constrained':'Historically constrained','topic=technical':'Technical','topic=nontechnical':'Nontechnical','stress=true':'Fidelity stress','stress=false':'Ordinary','score=S2':'S2','score=S3':'S3'};
const paired=(a,b)=>a+'/'+b;
const format=(row)=>{
  const e=row.evidence,r=row.relationships,n=r.narrativeStatus.preserved??0;
  return [row.subjects,row.suitability.S2??0,row.suitability.S3??0,paired(e.narrativeStatus.preserved??0,e.synthesis),paired(n,r.synthesis),paired(r.composeStatus.developed??0,n),row.article.mean,paired(row.article.accepted,row.article.reviewed),paired(row.reviewAgreement.agree,row.reviewAgreement.total)].join(' | ');
};
write('cross-subject-analysis.md',[
  '# Cross-subject analysis','',
  '| Cohort | Subjects | S2 | S3 | Facts preserved in Narrative | Relationships preserved in Narrative | Relationships developed from Narrative | Mean editorial | Editorial accepts | Sufficiency agreement |',
  '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
  ...Object.entries(labels).map(([k,label])=>'| '+label+' | '+format(groups[k])+' |'),'',
  'Sources contribute at most one A repetition. The richness labels are historical. The frozen protocol anticipated a 10/12 split, but the verified manifests yield 11/11 using the same subject selection rule. Technical includes software, standards, physical mechanisms and engineering. Nontechnical includes institutional, social, historical and policy subjects where the selected angle is primarily descriptive. These labels support descriptive grouping and are not treatments. The mean score differs by provenance more than by original richness. Four confirmed errors occur among the five selected stress subjects. No incidence estimate for the wider product follows from stress enrichment.','',
  'The relationship depth counts below are inventory observations. Discovery and validation favor directly quotable relationships, and each subject is weighted once for article and cause analysis. Boundary counts pool evidence and relationship items with their individual denominators. [Metrics with per-cohort co-occurrences](metrics.json)','',
  '| Subject | Facts sampled | Candidate relationships | Preserved relationships before support filter | Developed relationships before support filter | Primary / second suitability | Operator factors |',
  '| --- | ---: | ---: | ---: | ---: | --- | --- |',
  ...subjects.map(s=>'| '+[s.subject,s.evidence,s.relations,s.storedRelations,s.developedRelations,s.score+' / '+(s.second??'missing'),s.causeCodes.join(', ')].join(' | ')+' |'),'',
  'C3 and C7 co-occur on three subjects. C1 and C6 co-occur on two. C2 and C3 co-occur on two. These are observations in a purposive archive. No significance test was performed and competing explanations were retained per subject. [Attribution ledger](root-cause-attribution.csv)'
]);
save('decision.json',{
  experiment:29, sourceCommit:f.base, outcome:'GO for a specific next experiment',
  editorialHandoffSufficiency:'Partially supported',
  contentSufficiency:'Sufficient only for shorter content on the primary rating; higher potential remains disputed on some subjects',
  bottleneck:'Mixed / uncertain', firstStageConfirmedF2:metrics.confirmedF2FirstStage,
  nextExperiment:30,
  objective:'Test whether a format-neutral handoff that makes already-authorized editorial relationships and their limitations explicit improves Article development under fixed evidence, writer, format, prompt and provider.',
  productionPromotion:false,productionChanges:false
});
write('report.md',[
  '# Experiment 29 · Editorial handoff and content sufficiency','',
  '**GO for a controlled format-neutral relationship handoff diagnostic.** The current handoff is partially sufficient. It supports many focused pieces, but sometimes loses useful qualifiers, denominators or temporal relationships. Compose usually develops the central relationships that make it through the measured inventory, while some Articles still read as recitals or close by repeating the premise. Deliverable scope is a separate limitation. None of the observed boundaries establishes a single cause across subjects. [Decision](decision.json) · [Experiment 30 design](recommendation.md)','',
  '## Dataset and verification','',
  'We examined 22 distinct subjects, including 14 primary archival chains and eight secondary chains with operator-prepared Idea and Synthesis. All 22 have Source → Synthesis → Narrative → production Article, and none is partial at those measured boundaries. All 22 lack a separately archived Research result, so none can be represented as a complete five-agent execution. Both experiment baselines used the current Compose prompt text and production CLI with the gpt-6-luna model alias. One first baseline Article represents each subject. Five deliberately selected subjects test historical fidelity regressions, and the remaining 17 are ordinary sampled subjects. [Manifest](dataset-manifest.csv) · [Provenance](generation-provenance.csv) · [Historical context](historical-context.md)','',
  '## Where information changes','',
  '- **Source to Synthesis.** '+all.evidence.synthesis+' of '+all.evidence.inventoried+' inventoried items appear in Synthesis. The inventory favors traceable items, so this is not source coverage. Webb loses explicit overlap and Wolf loses the numerical anchors for its reversal before Narrative. AI RMF and some historical digests supply limited development to begin with. [Boundary A](source-to-synthesis-analysis.md)',
  '- **Synthesis to Narrative.** '+nb.preserved+' of '+all.evidence.synthesis+' inventoried Synthesis items survive intact. '+nb.weakened+' weaken, '+nb.absent+' are absent and '+nb.distorted+' is distorted. '+rb.preserved+' of '+all.relationships.synthesis+' independently supported Synthesis relationships survive intact. '+rb.weakened+' weaken and '+rb.absent+' is absent. The observed brief can score well on usability while losing the exact relationship. [Boundary B](synthesis-to-narrative-analysis.md)',
  '- **Narrative to Compose.** Of '+nb.preserved+' surviving factual items, '+nc.developed+' are developed, '+nc.mentioned+' merely mentioned and '+nc.absent+' absent. Of '+rb.preserved+' preserved relationships, '+rc.developed+' are developed and '+rc.mentioned+' mentioned. Relation use is more favorable than evidence-item use because a single explanation can develop a relationship while its surrounding facts remain listed. The measured set is selected and excludes disputed relationships. [Boundary C](narrative-to-compose-analysis.md)','',
  '## Content suitability and finished Article quality','',
  'The primary sufficiency review rated **12 S2 focused short Articles and 10 S3 concise explainers or brief updates**. It assigned zero S1, S4 or SU. A second independent Synthesis-only pass agreed in '+all.reviewAgreement.agree+'/'+all.reviewAgreement.total+' cases and classified '+second+'. A broader mixed audit leaned toward S1 more often. Preserve these ratings separately. The narrow Stonewall and 19th Amendment digests support short accounts. FAA and EIA support focused technical explanations. Fusion delivers a substantive distinction in very few words. [Suitability analysis](content-sufficiency-analysis.md)','',
  all.article.accepted+'/'+all.article.reviewed+' Articles pass the fresh editorial gate with a mean of '+all.article.mean.toFixed(2)+'/5. S2 averages '+groups['score=S2'].article.mean+' and S3 '+groups['score=S3'].article.mean+'. These are fresh model ratings on one draw per subject. Historical results reflect different draws, reviewer procedures and sample mixes. Editorial acceptance is separate from factual fidelity. [Editorial scores](editorial-scores.csv) · [Cross-subject tables](cross-subject-analysis.md)','',
  '## Attribution and factual integrity','',
  'Operator factor counts are '+root+'. Narrative preservation (C3) leads overall and is concentrated in the stress cohort. Deliverable mismatch (C6) is the most frequent scope issue. Compose development (C5) appears on Acid Rain, GRACE, Mount St. Helens and the Hope Diamond. Acid Rain and the Hope Diamond show ways to develop a supported comparison or endpoint without adding new source claims. This is diagnostic attribution with competing explanations, and does not identify a causal prompt effect. [Root cause](root-cause-analysis.md) · [Eight traced cases](case-studies)','',
  'Three material discrepancies first appear in Narrative and reach the Articles. Digital changes the sprint cadence, Webb changes chronology and Wolf substitutes the prey species. One originates in Compose, where FAA’s headline changes the symbol count. No Synthesis-origin F2 is confirmed on this ledger. The fresh factual audit missed three of the four discrepancies and downgraded the fourth. Operator confirmation uses exact archived excerpts, prior adjudication and authoritative evidence. [Fidelity analysis](factual-fidelity-analysis.md) · [Operator ledger](operator-adjudication.json)','',
  '## Limits and decision','',
  'All 22 subjects have distinct model sessions for all five review tasks, plus the focused second sufficiency pass. The relationship inventory has '+all.relationships.inventoried+' candidates, of which '+all.relationships.eligible+' meet the independent support inclusion criterion. Original runs produced '+metrics.rejectedAttempts+' rejected attempts. Recovered records include operator normalization of response labels, conservative treatment of ambiguous uses and exclusion of failed quotes. These steps likely favor simpler and easier-to-quote relationships. Source fidelity confirmation is stronger for the known stress set than for ordinary cases. No human expert review was performed. [Validation](reviews/validation.json) · [Inventory recovery](reviews/inventory-normalization.json) · [Supplemental protocol](supplement-protocol.md)','',
  'The production Article decision remains unchanged. Experiment 30 should test whether making already-authorized editorial relationships and limitations explicit in a format-neutral handoff improves substantive Article development with the same evidence, Compose prompt, provider and writer. The experiment keeps a fixed fact and qualification inventory, uses independent review and requires development and relationship gains with no new confirmed material errors. [Production contracts](contract-and-prompt-analysis.md) · [Intervention and gates](recommendation.md)',''
]);
