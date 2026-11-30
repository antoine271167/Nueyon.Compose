const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {randomUUID, createHash} = require('node:crypto');
const {execFile, execFileSync} = require('node:child_process');

const root = __dirname;
const repo = path.resolve(root, '../../..');
const previous = path.resolve(root, '../experiment-25-narrative-evidence-preservation');
const production = 'src/Nueyon.Compose.Application/Prompts';
const article = 'Compose/Compose.article.user.prompt.md';
const model = 'gpt-6-luna';
const absolute = file => path.resolve(root, file);
const exists = file => fs.existsSync(absolute(file));
const read = file => fs.readFileSync(absolute(file), 'utf8');
const json = file => JSON.parse(read(file).replace(/^\uFEFF/,''));
const hash = file => createHash('sha256').update(fs.readFileSync(absolute(file))).digest('hex');
function write(file, value) {
  fs.mkdirSync(path.dirname(absolute(file)), {recursive:true});
  if (stage==='freeze' && exists(file) && fs.readFileSync(absolute(file)).equals(Buffer.from(value))) return;
  fs.writeFileSync(absolute(file), value, {flag:'wx'});
}
const save = (file, value) => write(file, JSON.stringify(value, null, 2)+'\n');
const stage = process.argv[2];
const phase = process.argv[3];
const types = ['editorial','development','factual'];

function freeze() {
  const fixtures = [];
  const previousManifest = fs.readFileSync(path.join(previous, 'dataset-manifest.csv'), 'utf8').trim().split(/\r?\n/);
  function fixture(subject, cohort, richness, provenance, source, narrative) {
    const prefix = 'fixtures/'+subject+'/';
    const items = [...narrative.matchAll(/^-\s+\*\*(?:Context|Development|Endpoint):\*\*\s+(.+)$/gm)].map((match,index) => ({id:index+1,text:match[1]}));
    write(prefix+'source.txt',source);
    save(prefix+'article.json',{narrative:{content:narrative},composition:{format:'Article'}});
    save(prefix+'evidence.json',items);
    fixtures.push({subject,phase:cohort,richness,provenance});
  }
  for (const row of previousManifest.slice(1,13)) {
    const [subject,cohort,richness] = row.split(',');
    const source = fs.readFileSync(path.join(previous,'fixtures',subject,'source.txt'),'utf8');
    const archived = JSON.parse(fs.readFileSync(path.join(previous,'narratives/C-reference',subject,'result.json'),'utf8')).content;
    let narrative = archived;
    if (subject === 'acid') narrative = archived.replace('Its phase I','The sulfur dioxide component’s phase I').replace('Phase II began','Sulfur dioxide phase II began');
    if (subject === 'webb') narrative = archived.replace('**Endpoint:** Mirror alignment took place in months two through four, followed by instrument-mode calibration in months five and six. Webb','**Endpoint:** Webb');
    fixture(subject,cohort,richness,narrative===archived?'Exp25 reference':'Exp25 adapted reference',source,narrative);
  }
  for (const [subject,richness,first,second,items] of json('fresh.json')) {
    const source = [first,second].filter(Boolean).join('\n')+'\n\nSource evidence paraphrases\n'+items.join('\n');
    const narrative = '### Selected Story\n'+subject.replaceAll('-',' ')+'\n\n### Story Progression\n'+items.map((item,index) => '- **'+(index===0?'Context':index===items.length-1?'Endpoint':'Development')+':** '+item).join('\n');
    fixture(subject,'holdout',richness,'fresh source reference',source,narrative);
  }
  write('dataset-manifest.csv','subject,phase,richness,provenance,inputSha256,sourceSha256\n'+fixtures.map(f => [f.subject,f.phase,f.richness,f.provenance,hash('fixtures/'+f.subject+'/article.json'),hash('fixtures/'+f.subject+'/source.txt')].join(',')).join('\n')+'\n');
  const prompt = fs.readFileSync(path.join(repo,production,article));
  const guard = 'Every sentence should either:';
  const base = prompt.toString();
  const start = base.indexOf(guard);
  const end = base.indexOf('---',start);
  if (start<0 || end<0) throw Error('Production quality section changed');
  const replacement = 'Every substantive paragraph must contribute a distinct development of the central story that the Narrative supports. In revision, match each paragraph’s concrete detail to the exact distinction, qualification or relationship it makes clearer. If the paragraph only lists the detail, show that connection when the Narrative establishes it. If an earlier paragraph already makes the same contribution, merge or cut the repetition. Keep a standalone fact when it serves the story and the Narrative gives no relationship to explain. Return only the finished Article.\n\n';
  const newline = base.includes('\r\n')?'\r\n':'\n';
  const candidate = base.slice(0,start)+replacement.replaceAll('\n',newline)+base.slice(end);
  write('prompts/A-production/'+path.basename(article),prompt);
  write('prompts/B-evidence-to-story/'+path.basename(article),candidate);
  const promptFiles = fs.readdirSync(path.join(repo,production),{recursive:true}).map(file => production+'/'+file.split(path.sep).join('/')).filter(file => fs.statSync(path.join(repo,file)).isFile());
  const system = promptFiles.find(file => /Compose\/Compose\.system/.test(file));
  write('prompts/A-production/'+path.basename(system),fs.readFileSync(path.join(repo,system)));
  save('model-configuration.json',{model,generation:'Production .NET CLI, OpenAI provider defaults',review:'GitHub Copilot CLI 1.0.116, independent noninteractive processes',providerBuild:null,baseline:execFileSync('git',['rev-parse','HEAD'],{cwd:repo,encoding:'utf8'}).trim(),preflight:{build:'pass',tests:303,generationProbe:'pass',reviewProbe:'pass'}});
  const plan = [];
  for (const cohort of ['development','holdout']) {
    const subjects = fixtures.filter(f => f.phase===cohort);
    for (let rep=1; rep<=(cohort==='development'?2:3); rep++) {
      const offset = (rep-1)*3;
      const rotated = [...subjects.slice(offset),...subjects.slice(0,offset)];
      for (const [index,f] of rotated.entries()) {
        for (const condition of (index+rep)%2===0?['A','B']:['B','A']) {
          const input = 'fixtures/'+f.subject+'/article.json';
          plan.push({...f,rep,condition,input,inputSha256:hash(input),id:[f.subject,rep,condition].join('-'),blindId:randomUUID()});
        }
      }
    }
  }
  save('plan.json',plan);
  const files = fs.readdirSync(root,{recursive:true}).filter(file => fs.statSync(path.join(root,file)).isFile()).sort();
  const frozen = Object.fromEntries([...files.map(file => file.split(path.sep).join('/')),...promptFiles.map(file => path.relative(root,path.join(repo,file)))].map(file => [file,hash(file)]));
  save('freeze.json',{createdUtc:new Date().toISOString(),sha256:frozen});
}
function verify() {
  for (const [file,expected] of Object.entries(json('freeze.json').sha256)) {
    if (hash(file)!==expected) throw Error('Frozen bytes changed: '+file);
  }
  const plan = json('plan.json');
  for (const task of plan) {
    const pair = plan.filter(p => p.subject===task.subject && p.rep===task.rep);
    if (pair.length!==2 || pair.some(p => p.input!==task.input || p.inputSha256!==hash(task.input)) || new Set(pair.map(p=>p.condition)).size!==2) throw Error('Invalid pair '+task.id);
  }
  return plan;
}
function invoke(program,args,cwd) {
  return new Promise(resolve => {
    const start = Date.now();
    execFile(program,args,{cwd,timeout:180000,maxBuffer:2**21,windowsHide:true},(error,stdout,stderr) => {
      resolve({exit:error?.code??0,killed:error?.killed??false,latencyMs:Date.now()-start,stdout,stderr});
    });
  });
}
async function archive(dir,metadata,invokeCall,validate) {
  if (exists(dir+'/attempt.json')) return;
  if (exists(dir+'/started.json')) throw Error('Interrupted attempt: '+dir);
  save(dir+'/started.json',{...metadata,utc:new Date().toISOString(),model});
  const {stdout,stderr,...result} = await invokeCall();
  const scrub = log => log.replace(/sk-[a-zA-Z0-9_-]{12,}/g,'[REDACTED]');
  write(dir+'/stdout.log',scrub(stdout));
  write(dir+'/stderr.log',scrub(stderr));
  let valid = false;
  let failure = null;
  try {
    if (result.exit!==0 || result.killed) throw Error('CLI failure');
    validate(stdout);
    valid = true;
  } catch (error) {
    failure = error.message;
  }
  save(dir+'/attempt.json',{...metadata,model,...result,valid,failure,tokenUsage:null,cost:null});
  console.log(dir,valid?'valid':failure,result.latencyMs);
}
async function pool(items,limit,operation) {
  const pending = items.values();
  await Promise.all(Array.from({length:limit},async () => {
    for (const item of pending) await operation(item);
  }));
}
const out = task => 'outputs/'+task.phase+'/'+task.id;
async function generate(tasks) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(),'exp26-'));
  for (const condition of ['A','B']) {
    const destination = path.join(temp,condition);
    fs.cpSync(path.join(repo,production),destination,{recursive:true});
    const snapshot = condition==='A'?'A-production':'B-evidence-to-story';
    fs.copyFileSync(absolute('prompts/'+snapshot+'/'+path.basename(article)),path.join(destination,article));
  }
  try {
    for (let index=0;index<tasks.length;index+=6) {
      const batch = tasks.slice(index,index+6);
      await pool(batch,6,task => archive(out(task),task,()=>invoke('dotnet',[
        path.join(repo,'src/Nueyon.Compose.Host.Console/bin/Debug/net10.0/Nueyon.Compose.Host.Console.dll'),
        'run','compose','--input',absolute(task.input),'--output',absolute(out(task)+'/result.json'),
        '--prompts',path.join(temp,task.condition)],repo),()=> {
          const result = json(out(task)+'/result.json');
          if (Object.keys(result).length!==1 || typeof result.content!=='string' || !result.content.trim()) throw Error('Article contract failure');
        }));
      if (batch.length>=4 && batch.every(task=>!json(out(task)+'/attempt.json').valid)) throw Error('Systemic generation failure');
    }
  } finally {
    fs.rmSync(temp,{recursive:true,force:true});
  }
}
function paragraphs(content) {
  return content.split(/\r?\n\s*\r?\n/).flatMap(block => {
    const lines = block.split(/\r?\n/).filter(line=>!/^\s*#{1,6}\s/.test(line));
    const text = lines.join('\n').trim();
    return text?[text]:[];
  }).map((text,index)=>({id:index+1,text}));
}
async function reviews(tasks) {
  const loader = process.env.EXP26_COPILOT_LOADER || path.join(process.env.APPDATA,'npm/node_modules/@github/copilot/npm-loader.js');
  const validTasks = tasks.filter(task=>exists(out(task)+'/attempt.json')&&json(out(task)+'/attempt.json').valid);
  const jobs = types.flatMap(type=>validTasks.map(task=>({type,task}))).sort((a,b)=>(a.task.blindId+a.type).localeCompare(b.task.blindId+b.type));
  await pool(jobs,12,async ({type,task})=>{
    const dir = 'reviews/'+type+'/'+task.phase+'/'+task.blindId;
    if (exists(dir+'/attempt.json')) return;
    const content = json(out(task)+'/result.json').content;
    const narrative = json(task.input).narrative.content;
    const source = read('fixtures/'+task.subject+'/source.txt');
    const items = json('fixtures/'+task.subject+'/evidence.json');
    const body = paragraphs(content);
    const payload = type==='editorial'?{content}:type==='factual'?{content,narrative,source}:{content,paragraphs:body,narrative,source,items};
    const request = read(type+'.prompt.md').trim()+'\n\n'+JSON.stringify(payload);
    if (!exists(dir+'/request.txt')) write(dir+'/request.txt',request);
    await archive(dir,{blindId:task.blindId,type,requestSha256:hash(dir+'/request.txt')},()=>invoke(process.execPath,[loader,'--model',model,'--silent','--no-custom-instructions','--disable-builtin-mcps','--available-tools','experiment26_no_tools','-p',request],os.tmpdir()),stdout=>{
      const parsed = JSON.parse(stdout.trim().replace(/^~~~json\s*|^```json\s*|(?:~~~|```)\s*$/gi,'').trim());
      save(dir+'/parsed.json',parsed);
      let valid;
      if(type==='editorial') valid = parsed.scores?.length===6 && parsed.scores.every(value=>Number.isInteger(value)&&value>=1&&value<=5);
      if(type==='factual') valid = parsed.claims?.length && parsed.claims.every(c=>c.excerpt&&content.includes(c.excerpt)&&['F0','F1','F2','U'].includes(c.label)&&narrative.includes(c.narrativeQuote??'')&&source.includes(c.sourceQuote??''));
      if(type==='development') valid = parsed.paragraphs?.length===body.length && body.every(p=>parsed.paragraphs.filter(q=>q.id===p.id&&/^D[0-3]$/.test(q.category)&&q.narrativeQuotes?.every(quote=>narrative.includes(quote))&&q.sourceQuotes?.every(quote=>source.includes(quote))).length===1) && parsed.items?.length===items.length && items.every(p=>parsed.items.filter(q=>q.id===p.id&&['developed','mentioned','omitted'].includes(q.status)).length===1) && Number.isInteger(parsed.distinctPropositions) && Number.isInteger(parsed.unsupportedRelationships);
      if (!valid) throw Error('Review schema or verbatim evidence validation failed');
    });
  });
}
async function main() {
  if(stage==='freeze') return freeze();
  const plan = verify();
  if(stage==='verify') return console.log(plan.length+' frozen slots verified');
  if(!['development','holdout'].includes(phase)) throw Error('Invalid phase');
  const tasks = plan.filter(t=>t.phase===phase);
  if(stage==='generate') return generate(tasks);
  if(stage==='review') return reviews(tasks);
  throw Error('Invalid stage');
}
if(require.main===module) main().catch(error=>{console.error(error.message);process.exitCode=1;});
module.exports = {verify,json,exists,read,hash,out,paragraphs};

