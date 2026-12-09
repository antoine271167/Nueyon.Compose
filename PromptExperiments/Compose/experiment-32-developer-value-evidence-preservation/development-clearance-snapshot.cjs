// Reconstruct the exact pre-holdout scoring view without changing historical review files.
const core=require('./core.cjs');
const run=require('./run.cjs');
const originalReview=run.getReview;
run.getReview=(t,arm,kind)=>{
  const dir=run.reviewSlot(t,arm,kind);
  return core.exists(dir+'/contract-recovery/rejected-original.json')?null:originalReview(t,arm,kind);
};
const originalExists=core.exists;
core.exists=f=>f!=='factual-adjudications.json'&&originalExists(f);
const {calculate}=require('./analyze.cjs');
const file='development-analysis/clearance-metrics.json';
const value=calculate('development').result;
if(!originalExists(file))core.write(file,value);
const expected=core.json('holdout-lock.json').developmentMetrics;
if(core.hash(file)!==expected)throw Error('Development clearance metrics did not replay');
console.log(expected);
