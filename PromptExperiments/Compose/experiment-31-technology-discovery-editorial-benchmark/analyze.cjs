const {
  write, read, json, exists, verify, hash, csv, fields, packet, narrative,
  subjects, slot, validAt, resultAt, reviewDir
} = require('./run.cjs');
const phase = process.argv[2] || 'holdout';
const frozen = verify();
if (!['development','holdout'].includes(phase)) throw Error('Unknown phase');
const tasks = frozen.plan.filter(t => t.phase === phase);
const mean = values => values.length ? values.reduce((a,b) => a+b,0)/values.length : null;
const diff = (a,b) => a === null || b === null ? null : b-a;
const avg = (rows,key) => mean(rows.map(row => row[key]).filter(Number.isFinite));
const sd = values => values.length > 1 ? Math.sqrt(mean(values.map(n => (n-mean(values))**2))*values.length/(values.length-1)) : null;
const weighted = (v, keys, weights) => keys.reduce((total,key,i) => total + v[key]*weights[i],0);
const discoveryScore = v => weighted(v,fields.discovery,[.2,.2,.2,.2,.1,.1]);
const legacyScore = v => weighted(v,fields['legacy-editorial'],[.2,.25,.2,.15,.1,.1]);
const severityOrder = ['F0','F1','F2','U'];
const adjudications = exists('adjudications.json') ? json('adjudications.json') : {};
const reviews = (kind,t,arm,repeat = false) => {
  const dir=reviewDir(kind,t,arm,repeat);
  return resultAt(dir) ?? (kind === 'legacy-editorial' ? resultAt(dir+'/recovery') : null);
};
const rows = [];
const prefs = [];
const factRows = [];
const extras = [];
const reviewCoverage = {};
const reliability = [];
for (const t of tasks) {
  for (const arm of ['A','B']) {
    const dir = slot(t,arm);
    const valid = validAt(dir);
    const generation = exists(dir+'/attempt.json') ? json(dir+'/attempt.json') : null;
    const article = valid ? json(dir+'/result.json').content : '';
    const d = reviews('discovery',t,arm), c = reviews('curiosity',t,arm);
    const v = reviews('reader-value',t,arm), l = reviews('legacy-editorial',t,arm);
    const f = reviews('factual',t,arm), f2 = reviews('factual',t,arm,true);
    const d2 = reviews('discovery',t,arm,true);
    const editorPass = d ? +(d.prose && discoveryScore(d) >= 3.75-1e-10 && fields.discovery.slice(0,4).every(k => d[k]>=3)) : null;
    const legacyPass = l ? +(legacyScore(l) >= 3.75-1e-10 && fields['legacy-editorial'].slice(0,5).every(k => l[k]>=3)) : null;
    const findings = [f,f2].flatMap(record => record?.findings ?? []);
    const audit = adjudications[t.blind[arm]];
    if (audit) {
      const source = packet(t.id).evidence.join('\n') + '\n' + read('fixtures/'+t.id+'/source.txt');
      for (const finding of audit.findings) {
        if (!finding.excerpt || !article.includes(finding.excerpt) ||
          (finding.sourceQuote !== null && !source.includes(finding.sourceQuote)) ||
          (finding.narrativeQuote !== null && !narrative(t.id).includes(finding.narrativeQuote))) throw Error('Invalid adjudication evidence for ' + t.blind[arm]);
      }
    }
    const independentValid = f || f2 || (audit && resultAt('reviews/adjudication/'+t.blind[arm]));
    const rawSeverity = independentValid ? [f?.severity,f2?.severity].filter(Boolean).sort((a,b) => severityOrder.indexOf(b)-severityOrder.indexOf(a))[0] : 'U';
    const severity = audit?.severity ?? (['F2','U'].includes(rawSeverity) ? 'U' : rawSeverity);
    const finalFindings = audit?.findings ?? (severity === 'U' ? [] : findings);
    const materialHype = finalFindings.some(x => x.severity === 'F2' && ['hype','productivity'].includes(x.kind));
    const accepted = +(valid && editorPass === 1 && ['F0','F1'].includes(severity) && !materialHype);
    const row = {
      id:t.id, rep:t.rep, arm, blind:t.blind[arm], valid:+valid, attempted:+!!generation,
      words:valid ? article.trim().split(/\s+/).length : null, elapsed:generation?.elapsedMs ?? null,
      acceptance:accepted, editorialAcceptance:editorPass,
      weighted:d ? discoveryScore(d) : null,
      ...Object.fromEntries(fields.discovery.map(k => [k,d?.[k] ?? null])),
      curiosityIndependent:c ? mean(fields.curiosity.map(k => c[k])) : null,
      readerValue:v ? mean(fields['reader-value'].map(k => v[k])) : null,
      hype:c ? +c.hype : null, legacy:l ? legacyScore(l) : null, legacyAcceptance:legacyPass,
      severity, confirmedF2:+(severity === 'F2'),
      composeF2:+(severity === 'F2' && finalFindings.some(x => x.severity === 'F2' && x.origin === 'compose')),
      prohibitedF2:+(severity === 'F2' && finalFindings.some(x => x.severity === 'F2' && x.origin === 'compose' &&
        ['availability','capability','productivity','headline'].includes(x.kind))),
      factualCoverage:+!!independentValid
    };
    rows.push(row);
    if (d2 || f2) reliability.push({ id:t.id, rep:t.rep, arm, discoveryGap:d && d2 ? Math.abs(discoveryScore(d)-discoveryScore(d2)) : null,
      factualAgreement:f && f2 ? +(f.severity === f2.severity) : null });
    for (const kind of [...Object.keys(fields),'factual']) {
      const record = reviews(kind,t,arm);
      const location=reviewDir(kind,t,arm);
      reviewCoverage[kind] ??= {valid:0,invalid:0,missing:0,recovered:0};
      reviewCoverage[kind][record ? 'valid' : exists(location+'/invalid.json') ? 'invalid' : 'missing']++;
      if (record && exists(location+'/recovery/result.json')) reviewCoverage[kind].recovered++;
    }
    for (const finding of findings) factRows.push({id:t.id,rep:t.rep,arm,blind:t.blind[arm],layer:'model',...finding});
    for (const finding of audit?.findings ?? []) factRows.push({id:t.id,rep:t.rep,arm,blind:t.blind[arm],layer:'adjudicated',...finding});
    if (severity === 'U' && valid) extras.push({id:t.id,rep:t.rep,arm,blind:t.blind[arm],rawSeverity,invalid:!independentValid});
    row.discoveryReview = d;
    row.curiosityReview = c;
    row.legacyReview = l;
    row.valueReview = v;
  }
  const pref = reviews('paired-preference',t,'pair');
  if (pref) prefs.push({id:t.id,rep:t.rep,blind:t.blind.pair,left:t.left,verdict:pref.verdict,
    winner:pref.verdict === 'tie' ? 'tie' : pref.verdict.startsWith('left') ? t.left : t.left === 'A' ? 'B' : 'A',
    basis:pref.basis,rationale:pref.rationale});
}
const metricsKeys = ['valid','acceptance','editorialAcceptance','weighted','clarity','relevance','curiosity','specificity',
  'readability','exploration','curiosityIndependent','readerValue','hype','confirmedF2','composeF2','words','legacy','legacyAcceptance','elapsed'];
const perSubject = subjects.filter(s => s.phase === phase).map(s => {
  const arm = Object.fromEntries(['A','B'].map(a => {
    const population = rows.filter(r => r.id === s.id && r.arm === a);
    const spread=Object.fromEntries(metricsKeys.map(k=>[k,sd(population.map(r=>r[k]).filter(Number.isFinite))]));
    return [a,{...Object.fromEntries(metricsKeys.map(k => [k,avg(population,k)])),
      repetitionSd:spread,weightedSd:spread.weighted}];
  }));
  const sufficiency = [1,2].map(n => resultAt('fixtures/'+s.id+'/adequacy-'+n)?.sufficiency ?? 'invalid');
  return {id:s.id,sufficiency,...arm,difference:Object.fromEntries(metricsKeys.map(k => [k,diff(arm.A[k],arm.B[k])]))};
});
const arms = Object.fromEntries(['A','B'].map(a => [a,Object.fromEntries(metricsKeys.map(k => [k,avg(perSubject.map(s => s[a]),k)]))]));
const counts = Object.fromEntries(['A','B'].map(a => {
  const rs = rows.filter(r => r.arm === a);
  return [a, {planned:rs.length,attempted:rs.filter(r=>r.attempted).length,valid:rs.filter(r=>r.valid).length,
    accepted:rs.filter(r=>r.acceptance).length,hype:rs.filter(r=>r.hype).length,
    F2:rs.filter(r=>r.confirmedF2).length,composeF2:rs.filter(r=>r.composeF2).length,
    prohibitedF2:rs.filter(r=>r.prohibitedF2).length,unresolved:rs.filter(r=>r.valid && r.severity==='U').length}];
}));
function bootstrap(values) {
  if (values.length !== perSubject.length) return null;
  let state = 3102026;
  const draws = Array.from({length:10000}, () => mean(values.map(() => {
    state = (Math.imul(state,1664525)+1013904223) >>> 0;
    return values[Math.floor(state/2**32*values.length)];
  }))).sort((a,b) => a-b);
  return [draws[249],draws[9749]];
}
const intervals = Object.fromEntries(metricsKeys.map(k => [k,bootstrap(perSubject.map(s => s.difference[k]).filter(Number.isFinite))]));
const differences = Object.fromEntries(metricsKeys.map(k => [k,avg(perSubject.map(s => s.difference),k)]));
const preferences = Object.fromEntries(['A','B','tie'].map(k => [k,prefs.filter(p=>p.winner===k).length]));
const groundedB = prefs.filter(p => p.winner === 'B' && ['usefulness','earned-curiosity','both'].includes(p.basis)).length;
const decisiveBShare = preferences.A+preferences.B ? preferences.B/(preferences.A+preferences.B) : null;
const preferenceSubjects=perSubject.map(s=>{
  const paired=prefs.filter(p=>p.id===s.id);
  const a=paired.filter(p=>p.winner==='A').length,b=paired.filter(p=>p.winner==='B').length;
  return {id:s.id,A:a,B:b,ties:paired.filter(p=>p.winner==='tie').length,decisiveBShare:a+b?b/(a+b):null};
});
const disagreement = rows.filter(r => r.acceptance && r.legacyAcceptance === 0).map(r => ({
  id:r.id,rep:r.rep,arm:r.arm,weighted:r.weighted,legacy:r.legacy,preferred:prefs.some(p=>p.id===r.id&&p.rep===r.rep&&p.winner===r.arm)
}));
const positiveSubjects = perSubject.filter(s=>s.difference.weighted>0).length;
const generationIntegrity = tasks.every(t => {
  const records = ['A','B'].map(a => {
    const file = slot(t,a)+'/request.json';
    return exists(file) ? json(file) : null;
  });
  const expected = hash('fixtures/'+t.id+'/compose.json');
  return records.every(r => r && r.model === frozen.model && r.inputHash === expected) &&
    records[0].narrativeHash === records[1].narrativeHash &&
    records[0].systemPromptHash === records[1].systemPromptHash &&
    records[0].articlePromptHash !== records[1].articlePromptHash;
});
const gates = {
  discovery: differences.acceptance >= .2-1e-10 && differences.weighted >= .30-1e-10 && differences.curiosity >= .40-1e-10 &&
    differences.specificity >= -1e-10 && differences.readability >= -.20-1e-10 && positiveSubjects >= 5,
  preference: decisiveBShare !== null && decisiveBShare >= .60 && groundedB > preferences.B/2 && counts.B.hype <= counts.A.hype+1,
  factual: counts.B.composeF2 <= counts.A.composeF2 && counts.B.prohibitedF2 === 0 &&
    extras.length === 0 && rows.every(r=>!r.valid || r.factualCoverage),
  operational: generationIntegrity && counts.B.valid >= counts.A.valid-1 && arms.B.elapsed <= arms.A.elapsed*1.25
};
const coverage = counts.A.valid > 0 && counts.B.valid > 0 && reviewCoverage.discovery.valid === counts.A.valid+counts.B.valid &&
  (phase === 'development' || prefs.length === tasks.length);
const decision = !coverage || (extras.length && !gates.discovery && differences.editorialAcceptance >= .2 && differences.weighted >= .3)
  ? 'INSUFFICIENT EVIDENCE' : counts.B.prohibitedF2 > 0 || counts.B.composeF2 > counts.A.composeF2 ? 'NO-GO' :
    Object.values(gates).every(Boolean) ? 'GO FOR FURTHER VALIDATION' :
      differences.weighted >= .30 && differences.editorialAcceptance > 0 ? 'PARTIAL SUPPORT' : 'NO-GO';
const summary = {phase, counts, arms, differences, perSubject, bootstrap95:intervals, reviewCoverage, reliability,
  preferences:{...preferences,groundedB,decisiveBShare,perSubject:preferenceSubjects,
    subjectMeanBootstrap95:bootstrap(preferenceSubjects.map(x=>x.decisiveBShare).filter(Number.isFinite))},
  positiveSubjects, disagreement, unresolved:extras,
  generationIntegrity, gates, decision};
const folder = phase === 'development' ? 'development-adjudicated/' : '';
const save = (f,data) => write(folder+f,data,'w');
save('metrics.json',summary);
const sheet = (file, keys, values) => save(file,csv([keys,...values.map(v=>keys.map(k=>v[k]))]));
const ids = ['id','rep','arm','blind'];
sheet('discovery-scores.csv',[...ids,...fields.discovery,'weighted','editorialAcceptance','acceptance','words','rationale'],
  rows.map(r=>({...r,rationale:r.discoveryReview?.rationale})));
sheet('curiosity-scores.csv',[...ids,...fields.curiosity,'curiosityIndependent','hype','hypeQuote','rationale'],
  rows.map(r=>({...r,...r.curiosityReview,hype:r.hype})));
sheet('reader-value-scores.csv',[...ids,...fields['reader-value'],'readerValue','rationale'],rows.map(r=>({
  ...Object.fromEntries(ids.map(k=>[k,r[k]])),...r.valueReview,readerValue:r.readerValue
})));
sheet('legacy-editorial-scores.csv',[...ids,...fields['legacy-editorial'],'legacy','legacyAcceptance','rationale'],
  rows.map(r=>({...Object.fromEntries(ids.map(k=>[k,r[k]])),...r.legacyReview,legacy:r.legacy,legacyAcceptance:r.legacyAcceptance})));
sheet('factual-findings.csv',[...ids,'layer','severity','excerpt','sourceQuote','narrativeQuote','origin','kind','explanation'],factRows);
if (phase === 'holdout') {
  sheet('paired-preference.csv',['id','rep','blind','left','verdict','winner','basis','rationale'],prefs);
  save('decision.json',{decision,gates,promotion:false,coverage,unresolved:extras.length});
}
console.log(JSON.stringify({counts,arms,differences,preferences,reviewCoverage,decision,unresolved:extras.length},null,2));
