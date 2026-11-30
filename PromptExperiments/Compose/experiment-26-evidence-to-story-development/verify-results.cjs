const fs = require('node:fs');
const {verify,json,exists,hash,out} = require('./run.cjs');
const plan = verify();
const fixtures = json('fresh.json').map(row=>row[0]);
const phases = ['development','holdout'];
const reviewTypes = ['editorial','development','factual'];
const counts = {};
const baseline = Object.entries(json('freeze.json').sha256).find(([file])=>file.endsWith('Prompts\\Compose\\Compose.article.user.prompt.md')||file.endsWith('Prompts/Compose/Compose.article.user.prompt.md'));
if(!baseline || baseline[1]!==hash('prompts/A-production/Compose.article.user.prompt.md')) throw Error('A differs from production');
const bound = Object.entries(json('freeze.json').sha256).filter(([file])=>/^\.\.[\\/]/.test(file));
const system = bound.find(([file])=>/Compose\.system\.prompt\.md$/.test(file));
if(!system || system[1]!==hash('prompts/A-production/Compose.system.prompt.md')) throw Error('System snapshot differs from production');
if(new Set(plan.map(task=>task.blindId)).size!==96||new Set(plan.map(task=>task.id)).size!==96) throw Error('Duplicate attempt IDs');
const allSubjects = new Set(plan.map(task=>task.subject));
if(allSubjects.size!==18 || !fixtures.every(subject=>plan.some(task=>task.subject===subject&&task.phase==='holdout'))) throw Error('Invalid subject count');
for(const phase of phases) {
  const phaseTasks = plan.filter(task=>task.phase===phase);
  const subjects = new Set(phaseTasks.map(task=>task.subject));
  if(subjects.size!==(phase==='development'?6:12)||phaseTasks.length!==(phase==='development'?24:72)) throw Error('Invalid split');
  for(const subject of subjects) {
    if(plan.some(task=>task.subject===subject&&task.phase!==phase)) throw Error('Subject leaks across phases');
    for(const condition of ['A','B']) if(phaseTasks.filter(task=>task.subject===subject&&task.condition===condition).length!==(phase==='development'?2:3)) throw Error('Invalid repetition count');
  }
  counts[phase] = {generation:0,reviews:0,invalidReviews:0};
  for(const task of phaseTasks) {
    const dir = out(task);
    const attempt = json(dir+'/attempt.json');
    if(attempt.model!=='gpt-6-luna'||attempt.inputSha256!==hash(task.input)||attempt.id!==task.id) throw Error('Invalid generation linkage: '+task.id);
    for(const file of ['started.json','stdout.log','stderr.log']) if(!exists(dir+'/'+file)) throw Error('Missing generation log');
    counts[phase].generation++;
    if(!attempt.valid) continue;
    for(const type of reviewTypes) {
      const review = 'reviews/'+type+'/'+phase+'/'+task.blindId;
      const record = json(review+'/attempt.json');
      if(record.requestSha256!==hash(review+'/request.txt')||record.model!==attempt.model||record.blindId!==task.blindId||record.type!==type) throw Error('Invalid review linkage: '+review);
      for(const file of ['started.json','stdout.log','stderr.log']) if(!exists(review+'/'+file)) throw Error('Missing review log');
      counts[phase].reviews++;
      counts[phase].invalidReviews+=Number(!record.valid);
    }
  }
  const readdir = file=>fs.readdirSync(__dirname+'/'+file,{withFileTypes:true}).filter(entry=>entry.isDirectory()).length;
  if(readdir('outputs/'+phase)!==counts[phase].generation||reviewTypes.reduce((sum,type)=>sum+readdir('reviews/'+type+'/'+phase),0)!==counts[phase].reviews) throw Error('Orphan records');
}
console.log(JSON.stringify({frozenFiles:Object.keys(json('freeze.json').sha256).length,productionFiles:bound.length,counts},null,2));
