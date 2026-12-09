const {hash,write}=require('./core.cjs');
const {save}=require('./analyze.cjs');
const r=save('development');
for(const [arm,m] of Object.entries(r.aggregate)){
  if(m.attempted!==12||m.valid<11||['discovery','curiosity','reader','dv','factual'].some(k=>m.coverage[k]<10)) throw Error('Insufficient development coverage '+arm);
}
if(r.aggregate.B.evidence.U2===0) throw Error('Mechanism was not observed on development');
write('holdout-lock.json',{freeze:hash('freeze.json'),adjudicationProcedure:hash('adjudicate.cjs'),developmentMetrics:hash('development-analysis/metrics.json'),clearance:'Development contract and score pipeline verified, meaningful U2 observed. No post-development refinement. Carry forward all frozen inputs and thresholds. Targeted factual recheck uses independent Copilot calls with exact-quote validation and operator adjudication.'});
