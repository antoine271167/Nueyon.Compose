const {plan,article,result,reviewSlot,factualPayload,blind,verify} = require('./study.cjs');
const {review,pool} = require('../experiment-32-developer-value-evidence-preservation/core.cjs');
const fs=require('node:fs');
process.chdir(__dirname);
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const exists=fs.existsSync;
const phase=process.argv[2];
verify();
const items=plan.filter(t=>t.phase===phase).flatMap(t=>[...'ABC'].map(a=>[t,a])).filter(([t,a])=>article(t,a));
function candidate(t,a) {
  const validated=result(t,a,'factual');
  return !validated || ['F2','U'].includes(validated.severity);
}
const instruction='Independently resolve suspected material factual discrepancies, treating previous review as fallible. Use historical source and authorized Narrative. Check title, dates, status, compatibility, scope, prerequisites, pain points, and productivity. For each F2 require exact contiguous Article, source and Narrative excerpts where available (null for genuinely absent). Identify origin as source-interpretation, authorized-handoff, compose, interaction or unresolved. Return {severity:F0|F1|F2|U,findings:[{severity,excerpt,sourceQuote,narrativeQuote,origin,explanation}],reason}. F0 faithful, F1 nonmaterial, F2 material, U genuinely unresolved. If the source evidence is partial and missing context is decision-critical, use U.';
async function main() {
  await pool(items.filter(([t,a])=>candidate(t,a)),async ([t,a])=>{
    const f=reviewSlot(t,a,'factual')+'/result.json';
    const p=factualPayload(t,a);
    await review('reviews/factual-adjudication/'+blind(t.id,t.rep,a,'targeted'),instruction,{...p,firstReview:exists(f)?read(f):null});
  },12);
  for(const [t,a] of items.filter(([t,a])=>candidate(t,a))) {
    const key=t.id+'/'+t.rep+'/'+a;
    const f='reviews/factual-adjudication/'+blind(t.id,t.rep,a,'targeted')+'/result.json';
    if(exists(f)) console.log(key,JSON.stringify(read(f)));
    else console.log(key,'U — targeted review unavailable');
  }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
