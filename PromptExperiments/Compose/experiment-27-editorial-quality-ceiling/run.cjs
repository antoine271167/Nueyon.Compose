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
const types = ['editorial','paragraph','factual'];

function verify() {
  for (const [file,expected] of Object.entries(json('freeze.json').sha256)) {
    if (hash(file)!==expected) throw Error('Frozen bytes changed: '+file);
  }
  const plan = json('plan.json');
  for (const task of plan) {
    const pair = plan.filter(p => p.subject===task.subject && p.rep===task.rep);
    if (pair.length!==3 || pair.some(p => p.input!==task.input || p.inputSha256!==hash(task.input)) || new Set(pair.map(p=>p.condition)).size!==3) throw Error('Invalid pair '+task.id);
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
const out = task => 'outputs/'+task.phase+'/'+task.condition+'/'+task.id;
const loader = process.env.EXP27_COPILOT_LOADER || path.join(process.env.APPDATA,'npm/node_modules/@github/copilot/npm-loader.js');
const modelCall = request => invoke(process.execPath,[loader,'--model',model,'--silent','--no-custom-instructions','--disable-builtin-mcps','--available-tools','experiment27_no_tools','-p',request],os.tmpdir());
const parse = output => JSON.parse(output.trim().replace(/^```json\s*|```\s*$/gi,'').trim());
function validateArticle(result) {
  if(Object.keys(result).length!==1 || typeof result.content!=='string' || !result.content.trim()) throw Error('Article contract failure');
}
async function generate(tasks) {
  const pairs = tasks.filter(task=>task.condition==='A').map(a=>tasks.filter(t=>t.id===a.id));
  await pool(pairs,8,async pair=>{
    for(const task of pair) {
      const dir = out(task);
      if(exists(dir+'/attempt.json')) continue;
      if(task.condition==='A') {
        await archive(dir,task,()=>invoke('dotnet',[
          path.join(repo,'src/Nueyon.Compose.Host.Console/bin/Debug/net10.0/Nueyon.Compose.Host.Console.dll'),
          'run','compose','--input',absolute(task.input),'--output',absolute(dir+'/result.json')],repo),()=>validateArticle(json(dir+'/result.json')));
        continue;
      }
      const payload = {format:'Article',narrative:json(task.input).narrative.content};
      const a = pair.find(t=>t.condition==='A');
      const draft = out(a)+'/result.json';
      if(task.condition==='C' && !json(out(a)+'/attempt.json').valid) {
        save(dir+'/attempt.json',{...task,valid:false,called:false,failure:'Paired draft invalid'});
        continue;
      }
      if(task.condition==='C') payload.draft=json(draft).content;
      const instruction = task.condition==='B'?'B-editorial-reference':'C-editorial-revision';
      const request = read('instructions/'+instruction+'.md').trim()+'\n\n'+JSON.stringify(payload);
      if(!exists(dir+'/request.txt')) write(dir+'/request.txt',request);
      await archive(dir,{...task,requestSha256:hash(dir+'/request.txt'),pairedDraftSha256:task.condition==='C'?hash(draft):null},()=>modelCall(request),stdout=>{
        const article = parse(stdout);
        validateArticle(article);
        save(dir+'/result.json',article);
      });
    }
  });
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
  const jobs = types.flatMap(type=>validTasks.map(task=>({type,task}))).concat(validTasks.filter(task=>task.rep===1).map(task=>({type:'editorial-repeat',task}))).sort((a,b)=>(a.task.blindId+a.type).localeCompare(b.task.blindId+b.type));
  await pool(jobs,16,async ({type,task})=>{
    const dir = 'reviews/'+type+'/'+task.phase+'/'+task.blindId;
    if (exists(dir+'/attempt.json')) return;
    const content = json(out(task)+'/result.json').content;
    const narrative = json(task.input).narrative.content;
    const source = read('fixtures/'+task.subject+'/source.txt');
    const items = json('fixtures/'+task.subject+'/evidence.json');
    const body = paragraphs(content);
    const payload = type.startsWith('editorial')?{content}:type==='factual'?{content,narrative,source}:{content,paragraphs:body,narrative,source,items};
    const request = read((type==='editorial-repeat'?'editorial':type)+'.prompt.md').trim()+'\n\n'+JSON.stringify(payload);
    if (!exists(dir+'/request.txt')) write(dir+'/request.txt',request);
    await archive(dir,{blindId:task.blindId,type,requestSha256:hash(dir+'/request.txt')},()=>invoke(process.execPath,[loader,'--model',model,'--silent','--no-custom-instructions','--disable-builtin-mcps','--available-tools','experiment26_no_tools','-p',request],os.tmpdir()),stdout=>{
      const parsed = JSON.parse(stdout.trim().replace(/^~~~json\s*|^```json\s*|(?:~~~|```)\s*$/gi,'').trim());
      save(dir+'/parsed.json',parsed);
      let valid;
      if(type.startsWith('editorial')) valid = parsed.scores?.length===6 && parsed.scores.every(value=>Number.isInteger(value)&&value>=1&&value<=5);
      if(type==='factual') valid = parsed.claims?.length && parsed.claims.every(c=>c.excerpt&&content.includes(c.excerpt)&&['F0','F1','F2','U'].includes(c.label)&&narrative.includes(c.narrativeQuote??'')&&source.includes(c.sourceQuote??''));
      if(type==='paragraph') valid = parsed.paragraphs?.length===body.length && body.every(p=>parsed.paragraphs.filter(q=>q.id===p.id&&/^D[0-3]$/.test(q.category)&&q.narrativeQuotes?.every(quote=>narrative.includes(quote))&&q.sourceQuotes?.every(quote=>source.includes(quote))).length===1) && parsed.items?.length===items.length && items.every(p=>parsed.items.filter(q=>q.id===p.id&&['developed','mentioned','omitted'].includes(q.status)).length===1) && Number.isInteger(parsed.distinctPropositions) && Number.isInteger(parsed.unsupportedRelationships);
      if (!valid) throw Error('Review schema or verbatim evidence validation failed');
    });
  });
}
async function main() {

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

