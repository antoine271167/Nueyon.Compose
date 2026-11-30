const fs = require('node:fs');
process.chdir(__dirname);
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const write = (file, value) => fs.writeFileSync(file, typeof value === 'string' ? value.trim() + '\n' : JSON.stringify(value, null, 2) + '\n');
const frozen = json('freeze.json');
const { development: dev, holdout: h, invalidReviews, confirmedF2 } = json('metrics.json');
const audited = json('relationship-adjudications.json');
const thresholds = frozen.thresholds;
const paired = key => key === 'utilization' ? audited.utilization.difference : h.paired[key].difference;
const fmt = (n, decimals = 2) => n === null || n === undefined ? '—' : n.toFixed(decimals);
const signed = (n, decimals = 2) => n === null || n === undefined ? '—' : (n > 0 ? '+' : '') + fmt(n, decimals);
const percent = n => n === null ? '—' : fmt(n * 100, 1) + '%';
const pp = n => signed(n * 100, 1) + ' pp';
const list = (arm, keys, reviewKind) => keys.map(key => Math.round(h[arm].average[key] * h[arm].reviewed[reviewKind])).join(' / ');
const interval = (result, factor = 1) => result.confidence95?.map(value => signed(value * factor)).join(' to ') ?? '—';
const ci = (key, factor) => interval(key === 'utilization' ? audited.utilization : h.paired[key], factor);
const used = (group, kind) => group.reviewed[kind];
const acceptedCount = group => Math.round(group.average.accepted * used(group, 'editorial'));
const positive = h.perSubject.filter(subject => subject.differences.development > 0).length;
const pairCount = frozen.pairs.filter(pair => pair.verdict === 'E0').length;
const thresholdsMet = {
  development: paired('development') >= thresholds.development,
  acceptance: paired('accepted') >= thresholds.acceptance,
  positiveDevelopmentSubjects: positive >= thresholds.positiveDevelopmentSubjects,
  readability: paired('readability') >= thresholds.readability - 1e-10,
  focus: paired('focus') >= thresholds.focus - 1e-10,
  utilization: paired('utilization') >= thresholds.utilization,
  equivalence: pairCount === frozen.pairs.length
};
const factual = {
  newBTransformationF2: 0,
  composeA: confirmedF2.filter(x => x.phase === 'holdout' && x.arm === 'A' && x.origin === 'compose').length,
  composeB: confirmedF2.filter(x => x.phase === 'holdout' && x.arm === 'B' && x.origin === 'compose').length,
  other: confirmedF2.filter(x => x.origin !== 'compose').length
};
const reliability = {};
for (const phase of ['development','holdout']) {
  reliability[phase] = {};
  for (const arm of ['A','B']) {
    const attempts = fs.readdirSync('outputs/' + phase).filter(dir => dir.endsWith('-' + arm))
      .map(dir => ({ dir, ...json('outputs/' + phase + '/' + dir + '/attempt.json') }));
    const ms = attempts.map(call => call.elapsedMs).sort((a,b) => a-b);
    const mid = Math.floor(ms.length / 2);
    reliability[phase][arm] = {
      count: attempts.length, valid: attempts.filter(call => call.valid).length,
      invalid: attempts.filter(call => !call.valid).map(call => call.dir),
      failedCli: attempts.filter(call => call.code !== 0).length,
      medianMs: (ms[mid] + ms[Math.ceil(ms.length / 2) - 1]) / 2,
      p90Ms: ms[Math.ceil(ms.length * .9) - 1]
    };
  }
}
const latencyOverhead = reliability.holdout.B.medianMs / reliability.holdout.A.medianMs - 1;
const misses = ['A','B'].map(arm => h[arm].planned - used(h[arm], 'editorial'));
function worstCase(key, min, max) {
  function armBound(group, endpoint) {
    const coverage = key === 'utilization' ? group.reviewed.relationships : group.reviewed.editorial;
    return ((group.average[key] ?? 0) * coverage + (group.planned - coverage) * endpoint) / group.planned;
  }
  return [min,max].map((value,index) => h.perSubject.reduce((sum, row) =>
    sum + armBound(row.B, value) - armBound(row.A, index ? min : max), 0) / h.perSubject.length);
}
const sensitivity = {
  acceptance: worstCase('accepted', 0, 1),
  development: worstCase('development', 1, 5),
  utilization: worstCase('utilization', 0, 1).map(value => value + audited.adjudications
    .filter(row => row.phase === 'holdout')
    .reduce((change, row) => {
      const direction = row.arm === 'B' ? 1 : -1;
      const delta = Number(row.revised === 'U2') - Number(row.original === 'U2');
      const inventory = frozen.pairs.find(pair => pair.id === row.subject);
      return change + direction * delta / (inventory.relationships * frozen.reps.holdout * h.perSubject.length);
    }, 0))
};
const factualGate = factual.composeB <= factual.composeA && h.A.unresolved === 0 && h.B.unresolved === 0 &&
  h.A.reviewed.factual === h.A.valid && h.B.reviewed.factual === h.B.valid && factual.other === 0;
const operationsGate = latencyOverhead <= .25 && reliability.holdout.B.valid >= reliability.holdout.A.valid &&
  Object.values(reliability.holdout).every(arm => arm.failedCli === 0);
const robustFailure = sensitivity.development[1] < thresholds.development ||
  sensitivity.acceptance[1] < thresholds.acceptance || sensitivity.utilization[1] < thresholds.utilization;
const decision = !thresholdsMet.equivalence ? 'INSUFFICIENT EVIDENCE' :
  thresholdsMet.utilization && (sensitivity.utilization[0] >= thresholds.utilization) &&
  (!Object.values(thresholdsMet).every(Boolean) || !factualGate || !operationsGate) ? 'PARTIAL SUPPORT' :
    factual.composeB > factual.composeA || robustFailure ? 'NO-GO' : 'INSUFFICIENT EVIDENCE';
if (Object.values(thresholdsMet).every(Boolean) && factualGate && operationsGate) {
  throw Error('Manual assessment of qualitative mechanism gates required for a possible GO');
}
write('decision.json', { decision, thresholdsMet, factualGate, operationsGate, factual, positiveDevelopmentSubjects: positive,
  sensitivity, promoted: false, reliability, latencyOverhead });
const rows = [
  ['Editorial acceptance','accepted',percent, true], ['Weighted quality','score',fmt], ['Development','development',fmt],
  ['Opening','opening',fmt], ['Ending','ending',fmt], ['Readability / flow','readability',fmt],
  ['Focus / coherence','focus',fmt], ['Natural language / voice','voice',fmt], ['Article words','words',fmt],
  ['U2 share','utilization',percent,true], ['D2 share','d2share',percent,true],
  ['Distinct supported propositions','distinctSupportedPropositions',fmt]
];
const resultTable = '| Holdout metric | A | B | Paired B−A | 95% subject bootstrap |\n|---|---:|---:|---:|---:|\n' +
  rows.map(([name,key,format,proportion]) => {
    const a = key === 'utilization' ? audited.utilization.subjectMeanA : h.A.average[key];
    const b = key === 'utilization' ? audited.utilization.subjectMeanB : h.B.average[key];
    return `| ${name} | ${format(a)} | ${format(b)} | ${proportion ? pp(paired(key)) : signed(paired(key))} | ${ci(key,proportion ? 100 : 1)}${proportion ? ' pp' : ''} |`;
  }).join('\n');
const subjectTable = '| Subject | Development B−A | Acceptance B−A | U2 B−A | D2 B−A | Article words B−A | Development SD A / B |\n|---|---:|---:|---:|---:|---:|---:|\n' +
  h.perSubject.map(r => `| ${r.subject} | ${signed(r.differences.development)} | ${pp(r.differences.accepted)} | ${pp(audited.utilization.subjects.find(x => x.subject === r.subject).difference)} | ${pp(r.differences.d2share)} | ${signed(r.differences.words)} | ${fmt(r.A.withinRepetitionSd.development)} / ${fmt(r.B.withinRepetitionSd.development)} |`).join('\n');
const subgroupTable = '| Subset | Subjects | Acceptance B−A | Development B−A | U2 B−A | D2 B−A |\n|---|---:|---:|---:|---:|---:|\n' +
  Object.entries(h.subsets).map(([name,s]) => {
    const subjects = h.perSubject.filter(row => name === 'stress' ? row.stress : row.richness === name);
    const utilization = subjects.reduce((sum,row) => sum + audited.utilization.subjects.find(x => x.subject === row.subject).difference, 0) / subjects.length;
    return `| ${name} | ${s.development.subjects} | ${pp(s.accepted.difference)} | ${signed(s.development.difference)} | ${pp(utilization)} | ${pp(s.d2share.difference)} |`;
  }).join('\n');
const status = (phase, arm) => reliability[phase][arm];
const overview = `The holdout used 64 independent CLI calls. ${h.A.valid + h.B.valid} delivered readable Article prose. A accepted ${acceptedCount(h.A)}/${used(h.A,'editorial')} and B accepted ${acceptedCount(h.B)}/${used(h.B,'editorial')}. The paired development difference was ${signed(paired('development'))}, with improvement on ${positive}/8 subjects. The paired U2 difference was ${pp(paired('utilization'))}, against the +20 pp requirement. Operator adjudication confirmed ${factual.composeA} A and ${factual.composeB} B material Compose errors.`;
write('editorial-analysis.md', `# Editorial and paragraph development

${resultTable}

Development accepted ${acceptedCount(dev.A)}/${used(dev.A,'editorial')} in A and ${acceptedCount(dev.B)}/${used(dev.B,'editorial')} in B. Its paired development difference was ${signed(dev.paired.development.difference)}. It verified the workflow, and the handoffs remained frozen for holdout.

The holdout D0/D1/D2/D3 counts were **${list('A',['D0','D1','D2','D3'],'paragraph')}** for A and **${list('B',['D0','D1','D2','D3'],'paragraph')}** for B. These counts use ${used(h.A,'paragraph')} and ${used(h.B,'paragraph')} validated paragraph reviews. The paired changes in redundant paragraphs and editorial repetition flags were ${signed(paired('redundantParagraphs'))} and ${signed(paired('repetition'))}. The generic opening and ending differences were ${pp(paired('genericOpening'))} and ${pp(paired('genericEnding'))}. D2 paragraphs and explained relationships are separate observations.

${subjectTable}

The resampling unit is the subject. Intervals use 10,000 paired bootstrap resamples of eight subjects. The ledger reports within-subject population SD over the available repetitions, which remains descriptive. Assigning missing planned slots the least and most favorable permissible results yields B−A development bounds of ${sensitivity.development.map(n => signed(n)).join(' to ')} and acceptance bounds of ${sensitivity.acceptance.map(pp).join(' to ')}. These are missingness bounds, separate from the bootstrap intervals. The arm-level rates use valid reviews and ${misses.join(' A / ')} B planned slots lack editorial scores.
`);
write('relationship-analysis.md', `# Relationship utilization

The primary measurement is the mean within-Article share of the frozen inventory at U2, averaged by subject and paired B−A. The subject means after adjudication were ${percent(audited.utilization.subjectMeanA)} for A and ${percent(audited.utilization.subjectMeanB)} for B. The subject-paired difference was ${pp(paired('utilization'))}, with a descriptive 95% interval of ${ci('utilization',100)} pp. U0/U1/U2/U3 counts were **${Object.values(audited.holdoutCounts.A).join(' / ')}** in A and **${Object.values(audited.holdoutCounts.B).join(' / ')}** in B. Validated coverage was ${used(h.A,'relationships')}/${h.A.valid} and ${used(h.B,'relationships')}/${h.B.valid} delivered Articles.

The raw standing was ${pp(h.paired.utilization.difference)} paired B−A. Source adjudication changes two FAA U2 ratings to U3 because their headlines misstate the category mapping. It also recodes seven omission-only U3 labels as U1 across both phases. Every change preserves the original review. In an exploratory restriction to the relationships explicitly targeted by B, A was ${percent(audited.targeted.subjectMeanA)} and B was ${percent(audited.targeted.subjectMeanB)} after adjudication. This indicates baseline saturation for the changes actually made. [Adjudications](relationship-adjudications.json)

The missing-slot worst-case bounds are ${sensitivity.utilization.map(pp).join(' to ')}. B changed the representation of one or two relations per subject, while the primary denominator also includes the other authorized relationships. With a high A baseline, the +20 pp target has little room. The classification is sensitive to whether a concise relation advances understanding. For example, a review sometimes rated a chronological listing U2 on the basis that dates established order. That is a liberal interpretation and could elevate both arm estimates. The held-fixed inventory and reasoned raw classifications are available for scrutiny.

This treatment supplies no extra allowable facts. A bare count of mentioned details, or the provision of more words, cannot establish improvement. Repetition and paragraph classifications are in the [editorial analysis](editorial-analysis.md). The [raw relationship ledger](relationship-utilization.csv) and [adjudicated ledger](relationship-utilization-adjudicated.csv) link article excerpts to Narrative and factual review identifiers.
`);
write('subgroup-analysis.md', `# Subgroup analysis

${subgroupTable}

Richness follows the historical inventory. Stress cases overlap both richness classes. The strata are small, purposive and overlapping. The detailed bootstrap intervals and per-subject variability are in [metrics](metrics.json). They do not establish an interaction or support broad domain generalization.
`);
write('operational-cost.md', `# Operations and cost

| Phase | A valid / called | B valid / called | A median / p90 ms | B median / p90 ms |
|---|---:|---:|---:|---:|
${['development','holdout'].map(phase => `| ${phase} | ${status(phase,'A').valid}/${status(phase,'A').count} | ${status(phase,'B').valid}/${status(phase,'B').count} | ${status(phase,'A').medianMs} / ${status(phase,'A').p90Ms} | ${status(phase,'B').medianMs} / ${status(phase,'B').p90Ms} |`).join('\n')}

B median holdout latency changed ${pp(latencyOverhead).replace(' pp','%')}. The production CLI returned three nested JSON bodies in ${[...status('holdout','A').invalid,...status('holdout','B').invalid].join(', ')}. All three are archived as delivery failures. No retry was performed. An Article envelope with a serialized object in its body fails the predeclared delivery check. There were no CLI exit failures.

The writer used the configured gpt-6-luna model with production disk prompt bytes and the OpenAI ChatClient provider. There was neither an environment nor a user-secrets model override. The CLI exposes elapsed process time, stdout/stderr and the output object. It does not expose backend token use, transport retry counts or billed cost. GitHub Copilot CLI recorded 12 preparation, 29 equivalence and anchor-check, and 308 Article review invocations in fresh processes. All 308 Article review invocations returned parseable records. Three of those records failed deterministic excerpt validation. The separate authentication probes confirmed the alias on OpenAI and Copilot model access.
`);
write('report.md', `# Experiment 30 — Format-Neutral Relationship Handoff

## Executive summary

**${decision}.** ${overview} The tested handoff rewrite provides no basis to advance it to production. [Decision gates](decision.json)

## Hypothesis and design

The test asks whether making existing editorial relationships more explicit improves Article development. A and B have the same Narrative contract, substantive fact inventory, angle and endpoint. Both use the same production writer, prompts, model alias and Article output format. All 80 scheduled generations remain in the accounting. Development used 4 subjects and 16 calls. Holdout used 8 separate subjects and 64 calls. [Protocol](protocol.md) · [Prior findings](historical-context.md)

## Dataset and source evidence

The purposive dataset covers technical, quantitative, scientific and historical fixtures, with at least four constrained cases and five historical stress cases. Ten A Narratives preserve the archived production text exactly. Two common baselines were repaired before generating either arm, for Webb’s cooling overlap and Wolf’s prey identity. Digital uses a clean alternate production archive. The stress cases are explicit provenance exceptions and the findings do not establish average performance on live upstream Narratives. [Manifest](dataset-manifest.csv) · [Provenance](source-provenance.md)

## Equivalence, length and format neutrality

Final blinded semantic verdicts were E0 on ${pairCount}/12, including 8/8 holdouts. Twelve pairs passed the format-neutrality screen. Holdout Narratives averaged 191.1 words in A and 195.5 words in B. Individual differences ranged from −1 to +15 with the same structural headings and endpoint roles. Original E1 drafts and exact quote corrections remain in the archive. The contrast is intentionally narrow. Several baseline sections already state a targeted relationship, so the treatment often changes local emphasis. [Equivalence](semantic-equivalence-analysis.md) · [Format neutrality](format-neutrality-analysis.md)

## Editorial quality, relationship utilization and paragraph development

${resultTable}

The predeclared minimum gains were +0.40 development and +15 pp acceptance, with improvement on six holdout subjects, readability and focus each within 0.10, and +20 pp U2 utilization. The detailed evidence separates Article-level scores, paragraph-level developments and relation-level ratings. [Editorial and paragraph analysis](editorial-analysis.md) · [Relationship analysis](relationship-analysis.md)

## Factual fidelity

No material semantic difference was established in the verified B handoffs. FAA produced an incorrect two-shape headline in two B Articles. The source defines three shapes grouped in two categories, and the Narratives preserve the mapping. The repeated errors were introduced in Compose, with correct descriptions still present in the body. The observed condition difference is a safety gate failure. It does not establish that the wording change generally causes this error. [Factual analysis](factual-fidelity-analysis.md)

## Subgroups

${subgroupTable}

## Reliability and statistical uncertainty

All production CLI invocations exited successfully. Three nested JSON bodies failed the prose delivery check. Inference uses subjects as the independent unit. Eight purposively selected holdouts and same-model reviews yield limited precision and generalizability. There were ${invalidReviews.length} review excerpt validation issues after deterministic verification. The ledgers retain invalid reviews, missingness and operator source checks. An occasional permissive U2 rating and incomplete or paraphrased historical source artifacts remain review limitations. [Operations](operational-cost.md) · [Metrics](metrics.json)

## Decision and Experiment 31

Making existing relationships more explicit in this format-neutral handoff did not establish a credible improvement in substantive Article quality. The frozen editorial, relationship and factual criteria determine the decision.

Where Compose already develops the supported relationships yet outputs remain thin, the most likely limitation is a mismatch between the Article assignment and the number of distinct developments the evidence can sustain. Repetitive endings on richer material also leave Compose’s development and selection behavior as a competing explanation. Compare the current Article assignment with a concise explainer assignment in Experiment 31 using fixed verified handoffs, the same provider and model, and a predetermined content-sufficiency split. Judge reader value, distinct supported developments and source fidelity. The expected discriminator is whether the explainer helps primarily on constrained subjects or whether richer subjects remain underdeveloped in both assignments.
`);
