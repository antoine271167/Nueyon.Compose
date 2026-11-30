const fs = require('node:fs');
const path = require('node:path');
const {createHash, randomUUID} = require('node:crypto');
const root = __dirname;
const previous = path.join(root,'../experiment-26-evidence-to-story-development');
process.chdir(root);
const read = file => fs.readFileSync(file,'utf8');
const json = file => JSON.parse(read(file));
const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
function write(file, body) {
  fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.writeFileSync(file,body,{flag:'wx'});
}
const save = (file, value) => write(file,JSON.stringify(value,null,2)+'\n');
const subjects = [];
function add(subject,phase,richness,input,source,risk,provenance) {
  const dir = 'fixtures/'+subject;
  write(dir+'/source.txt',source);
  save(dir+'/article.json',input);
  const content = input.narrative.content;
  const items = [...content.matchAll(/^- \*\*(Context|Development|Endpoint):\*\* (.+)$/gm)];
  save(dir+'/evidence.json',items.map((m,i)=>({id:i+1,text:m[2]})));
  subjects.push({subject,phase,richness,risk,provenance,propositionUnits:items.length,developmentUnits:items.filter(m=>m[1]==='Development').length,endpoint:items.some(m=>m[1]==='Endpoint'),narrativeSha256:createHash('sha256').update(content).digest('hex'),sourceSha256:hash(dir+'/source.txt')});
}
for(const row of read(path.join(previous,'dataset-manifest.csv')).trim().split(/\r?\n/).slice(1)) {
  const [subject,phase,richness,provenance] = row.split(',');
  if(phase==='holdout' && !['python','hubble-optics','tide-range','presidential-election-limit','kilogram-realization','cylinder-recording'].includes(subject)) continue;
  const dir = path.join(previous,'fixtures',subject);
  add(subject,phase,richness,json(path.join(dir,'article.json')),read(path.join(dir,'source.txt')),'Consult subject evidence and archived Experiment 26 adjudication','Experiment 26 / '+provenance);
}
for(const [subject,richness,url,risk,items] of json('fresh.json')) {
  const content = '### Selected Story\n'+subject.replaceAll('-',' ')+'\n\n### Story Progression\n'+items.map((item,i)=>'- **'+(i===0?'Context':i===items.length-1?'Endpoint':'Development')+':** '+item).join('\n');
  add(subject,'holdout',richness,{narrative:{content},composition:{format:'Article'}},url+'\n\nPrimary-source evidence paraphrases\n'+items.join('\n')+'\n',risk,url);
}
if(subjects.filter(s=>s.phase==='development').length!==6 || subjects.filter(s=>s.phase==='holdout').length!==12) throw Error('Unexpected split');
const keys = Object.keys(subjects[0]);
write('dataset-manifest.csv',keys.join(',')+'\n'+subjects.map(s=>keys.map(k=>JSON.stringify(s[k])).join(',')).join('\n')+'\n');
const plan = [];
for(const phase of ['development','holdout']) {
  const cohort = subjects.filter(s=>s.phase===phase);
  for(let rep=1;rep<=(phase==='development'?2:3);rep++) {
    for(let i=0;i<cohort.length;i++) {
      const {subject,richness,narrativeSha256} = cohort[(i+3*(rep-1))%cohort.length];
      for(const condition of (i+rep)%2?['A','B','C']:['B','A','C']) {
        const input = 'fixtures/'+subject+'/article.json';
        plan.push({phase,subject,richness,narrativeSha256,rep,condition,input,inputSha256:hash(input),id:[subject,rep].join('-'),blindId:randomUUID()});
      }
    }
  }
}
save('plan.json',plan);
for(const [source,target] of [['editorial','editorial'],['development','paragraph'],['factual','factual']]) {
  write(target+'.prompt.md',read(path.join(previous,source+'.prompt.md')));
}
const prod = '../../../src/Nueyon.Compose.Application/Prompts';
const frozen = [...fs.readdirSync('.',{recursive:true}).filter(f=>!f.startsWith('preflight')&&fs.statSync(f).isFile()),...fs.readdirSync(prod,{recursive:true}).map(f=>path.join(prod,f)).filter(f=>fs.statSync(f).isFile())];
save('freeze.json',{createdUtc:new Date().toISOString(),sha256:Object.fromEntries(frozen.map(f=>[f.replaceAll('\\','/'),hash(f)]))});
