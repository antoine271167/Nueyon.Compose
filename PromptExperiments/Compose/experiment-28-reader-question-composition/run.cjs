const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {createHash, randomUUID} = require('node:crypto');
const {execFile} = require('node:child_process');

process.chdir(__dirname);
const repo = path.resolve('../../..');
const production = path.join(repo, 'src/Nueyon.Compose.Application/Prompts');
const articlePrompt = 'Compose/Compose.article.user.prompt.md';
const baseline = 'bbf5e4527edc508792b450d7ab0c4ddf87f3009f';
const model = 'gpt-6-luna';
const kinds = ['editorial', 'question-resolution', 'paragraph', 'factual'];
const read = file => fs.readFileSync(file, 'utf8');
const json = file => JSON.parse(read(file).replace(/^\uFEFF/, ''));
const files = dir => fs.readdirSync(dir, {recursive:true, withFileTypes:true})
  .filter(entry => entry.isFile()).map(entry => path.join(entry.parentPath, entry.name));
const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
function write(file, data) {
  fs.mkdirSync(path.dirname(file), {recursive:true});
  fs.writeFileSync(file, data, {flag:'wx'});
}
const save = (file, value) => write(file, JSON.stringify(value, null, 2) + '\n');
const input = subject => `fixtures/${subject}/article.json`;
const out = task => `outputs/${task.phase}/${task.condition}/${task.id}`;
const reviewDir = (kind, task) => `reviews/${kind}/${task.phase}/${task.blindId}`;
const exists = fs.existsSync;
const quote = value => '"' + String(value ?? '').replaceAll('"','""') + '"';
const csv = rows => rows.map(row => row.map(quote).join(',')).join('\n') + '\n';
const question = subject => json('questions/reader-questions.json')[subject];
const tree = (condition, subject) => condition === 'A'
  ? 'prompts/A-production' : `prompts/B-reader-question/${subject}`;
function delta(subject) {
  return Buffer.from('\nReader question: ' + question(subject) + '\n', 'utf8');
}
const cases = [
  ['gps','development','rich'], ['golden-record','development','rich'],
  ['hubble-optics','holdout','rich'], ['cylinder-recording','holdout','rich'],
  ['calendar-1752','holdout','rich'], ['http-preconditions','holdout','rich'],
  ['kilogram-realization','holdout','constrained'], ['leap-second','holdout','constrained']
];

function prepare() {
  const fresh = json('new-fixtures.json');
  for (const [subject] of cases) {
    if (fresh[subject]) {
      const {narrative, ...source} = fresh[subject];
      save(input(subject), {narrative:{content:narrative}, composition:{format:'Article'}});
      save(`fixtures/${subject}/source.json`, source);
    } else {
      const old = `../experiment-26-evidence-to-story-development/fixtures/${subject}`;
      for (const name of ['article.json','source.txt','evidence.json']) {
        write(`fixtures/${subject}/${name}`, fs.readFileSync(`${old}/${name}`));
      }
    }
  }
}

function freeze() {
  const validation = json('questions/validation.json');
  const rows = [['subject','phase','richness','provenance','inputSha256','sourceSha256']];
  const plan = [];
  for (const source of files(production)) {
    const relative = path.relative(production, source);
    write(path.join(tree('A'), relative), fs.readFileSync(source));
  }
  for (const [index, [subject, phase, richness]] of cases.entries()) {
    if (validation[subject]?.accepted !== true) throw Error('Question validation missing for ' + subject);
    for (const source of files(tree('A'))) {
      const relative = path.relative(tree('A'), source);
      const bytes = fs.readFileSync(source);
      write(path.join(tree('B', subject), relative), relative.split(path.sep).join('/') === articlePrompt
        ? Buffer.concat([bytes, delta(subject)]) : bytes);
    }
    const source = `fixtures/${subject}/source.${exists(`fixtures/${subject}/source.json`) ? 'json' : 'txt'}`;
    rows.push([subject,phase,richness,source.endsWith('.json')?'new source-derived reference':'Experiment 26 exact replay',hash(input(subject)),hash(source)]);
    for (let repetition = 1; repetition <= (phase === 'development' ? 2 : 4); repetition++) {
      for (const condition of (index + repetition) % 2 ? ['A','B'] : ['B','A']) {
        plan.push({id:`${subject}-r${repetition}`, blindId:randomUUID(), subject, phase,
          richness, repetition, condition, inputSha256:hash(input(subject))});
      }
    }
  }
  write('dataset-manifest.csv', csv(rows));
  save('plan.json', plan);
  const frozen = ['run.cjs','analyze.cjs','protocol.md','hypothesis.md','model-configuration.json',
    'source-provenance.md','new-fixtures.json','dataset-manifest.csv','plan.json',
    ...['fixtures','questions','prompts','instructions'].flatMap(files)];
  save('freeze.json',{baseline, utc:new Date().toISOString(),
    sha256:Object.fromEntries(frozen.map(file => [file.split(path.sep).join('/'),hash(file)]))});
  verify();
}

function verify() {
  for (const [file, digest] of Object.entries(json('freeze.json').sha256)) {
    if (hash(file) !== digest) throw Error('Frozen bytes changed: ' + file);
  }
  for (const file of files(tree('A'))) {
    const relative = path.relative(tree('A'), file);
    if (hash(file) !== hash(path.join(production, relative))) throw Error('Production mismatch: ' + relative);
    for (const [subject] of cases) {
      const expected = relative.split(path.sep).join('/') === articlePrompt
        ? Buffer.concat([fs.readFileSync(file), delta(subject)]) : fs.readFileSync(file);
      if (!fs.readFileSync(path.join(tree('B',subject),relative)).equals(expected)) throw Error('A/B mismatch: ' + subject);
    }
  }
  const plan = json('plan.json');
  for (const task of plan) {
    if (hash(input(task.subject)) !== task.inputSha256) throw Error('Input mismatch: ' + task.id);
  }
  return plan;
}

function invoke(program, args, cwd) {
  return new Promise(resolve => {
    const start = Date.now();
    execFile(program,args,{cwd,timeout:180000,maxBuffer:2**21,windowsHide:true},(error,stdout,stderr) =>
      resolve({exit:error?.code ?? 0,killed:error?.killed ?? false,latencyMs:Date.now()-start,stdout,stderr}));
  });
}
async function archive(dir, call, validate) {
  if (exists(dir+'/attempt.json')) return;
  if (exists(dir+'/started.json')) throw Error('Interrupted attempt: ' + dir);
  save(dir+'/started.json',{utc:new Date().toISOString(),model});
  const {stdout,stderr,...result} = await call();
  const scrub = value => value.replace(/(?:sk-|ghp_|github_pat_)[a-zA-Z0-9_-]{12,}/g,'[REDACTED]');
  write(dir+'/stdout.log',scrub(stdout));
  write(dir+'/stderr.log',scrub(stderr));
  let failure = null;
  try {
    if (result.exit !== 0 || result.killed) throw Error('CLI failure');
    validate(scrub(stdout));
  } catch (error) {
    failure = error.message;
  }
  save(dir+'/attempt.json',{...result,valid:!failure,failure,tokenUsage:null,cost:null});
  console.log(dir, failure ?? 'valid', result.latencyMs);
}
async function pool(items, size, operation) {
  const pending = items.values();
  await Promise.all(Array.from({length:size}, async () => {
    for (const item of pending) await operation(item);
  }));
}
async function generate(tasks) {
  const pairs = tasks.filter(task=>task.condition==='A').map(a=>tasks.filter(t=>t.id===a.id));
  await pool(pairs, 8, async pair => {
    for (const task of pair) {
      const dir = out(task);
      await archive(dir, () => invoke('dotnet',[
        path.join(repo,'src/Nueyon.Compose.Host.Console/bin/Debug/net10.0/Nueyon.Compose.Host.Console.dll'),
        'run','compose','--input',path.resolve(input(task.subject)),
        '--output',path.resolve(dir+'/result.json'),'--prompts',path.resolve(tree(task.condition,task.subject))
      ],repo), () => {
        const result = json(dir+'/result.json');
        if (Object.keys(result).length!==1 || typeof result.content!=='string' || !result.content.trim()) throw Error('Article contract failure');
      });
    }
  });
}

const loader = process.env.EXP28_COPILOT_LOADER || path.join(process.env.APPDATA,'npm/node_modules/@github/copilot/npm-loader.js');
const modelCall = request => invoke(process.execPath,[loader,'--model',model,'--silent',
  '--no-custom-instructions','--disable-builtin-mcps','--available-tools','experiment28_no_tools','-p',request],os.tmpdir());
const parse = output => JSON.parse(output.trim().replace(/^```json\s*|```\s*$/gi,'').trim());
const score = value => Number.isInteger(value) && value>=1 && value<=5;
const count = value => Number.isInteger(value) && value>=0;
const editorialKeys = ['opening','development','readability','focus','ending','voice'];
function paragraphs(content) {
  return content.split(/\r?\n\s*\r?\n/).map(block=>block.split(/\r?\n/)
    .filter(line=>!/^\s*#{1,6}\s/.test(line)).join('\n').trim()).filter(Boolean);
}
function validateReview(kind, value, payload) {
  if (kind==='editorial' && !editorialKeys.every(key=>score(value[key]))) throw Error('Invalid editorial scoring');
  if (kind==='question-resolution' && (!score(value.resolution) ||
      !['clearlyResolves','genericOpening','redundantEnding','natural','selfContained','needRecognizable','openingEstablishesNeed','progressive','relevant','endingReflects','avoidsRepetition'].every(key=>typeof value[key]==='boolean') ||
      !['supportedDevelopments','unrelatedDetails','unsupportedExplanations'].every(key=>count(value[key])))) throw Error('Invalid resolution scoring');
  if (kind==='paragraph' && (!Array.isArray(value.paragraphs) || value.paragraphs.length!==payload.paragraphs.length ||
      value.paragraphs.some((entry,i)=>entry.id!==i+1 || !['D0','D1','D2','D3'].includes(entry.grade)) ||
      !['repetition','distinctPropositions','developed','mentioned','unsupportedRelationships','explanatorySteps'].every(key=>count(value[key])))) throw Error('Invalid paragraph coverage');
  if (kind==='factual' && (!Array.isArray(value.claims) || !value.claims.length ||
      value.claims.some(claim=>!['F0','F1','F2','U'].includes(claim.grade) || !claim.excerpt ||
        !payload.article.includes(claim.excerpt) || (claim.narrative && !payload.narrative.includes(claim.narrative)) ||
        (claim.source && !payload.source.includes(claim.source)) ||
        !['none','narrative','compose','question-assumption','question-stimulated','amplified','unresolved'].includes(claim.origin) ||
        typeof claim.reason!=='string' || typeof claim.category!=='string') ||
      typeof value.complete!=='boolean')) throw Error('Invalid factual coverage or excerpt');
}
async function reviews(tasks) {
  const valid = tasks.filter(task=>exists(out(task)+'/attempt.json') && json(out(task)+'/attempt.json').valid);
  const jobs = kinds.flatMap(kind=>valid.map(task=>({kind,task}))).sort((a,b)=>
    (a.task.blindId+a.kind).localeCompare(b.task.blindId+b.kind));
  await pool(jobs,12,async ({kind,task})=>{
    const dir = reviewDir(kind,task);
    if (exists(dir+'/attempt.json')) return;
    const article = json(out(task)+'/result.json').content;
    const payload = {article};
    if (kind==='question-resolution' || kind==='factual') {
      payload.question = question(task.subject);
      payload.narrative = json(input(task.subject)).narrative.content;
    }
    if (kind==='paragraph') {
      payload.paragraphs = paragraphs(article).map((text,index)=>({id:index+1,text}));
      payload.narrative = json(input(task.subject)).narrative.content;
    }
    if (kind==='factual') {
      const source = `fixtures/${task.subject}/source`;
      payload.source = read(source+(exists(source+'.json')?'.json':'.txt'));
    }
    const request = read('instructions/'+kind+'.md') + '\n' + JSON.stringify(payload);
    if (!exists(dir+'/request.txt')) write(dir+'/request.txt',request);
    await archive(dir,()=>modelCall(request),stdout=>{
      const value = parse(stdout);
      validateReview(kind,value,payload);
      save(dir+'/result.json',value);
    });
  });
}
async function validateQuestions() {
  const payload = Object.fromEntries(cases.map(([subject])=>[subject,{
    narrative:json(input(subject)).narrative.content, question:question(subject)
  }]));
  const dir = 'questions/independent';
  const request = read('instructions/question-validation.md') + '\n' + JSON.stringify(payload);
  if (!exists(dir+'/request.txt')) write(dir+'/request.txt',request);
  await archive(dir,()=>modelCall(request),stdout=>{
    const value = parse(stdout);
    if (!cases.every(([subject])=>typeof value[subject]?.accepted==='boolean' &&
      Array.isArray(value[subject]?.checks) && value[subject].checks.length===7 &&
      typeof value[subject]?.rationale==='string')) throw Error('Invalid validation response');
    save('questions/validation.json',value);
  });
}

async function main() {
  const [stage,phase] = process.argv.slice(2);
  if (stage==='prepare') return prepare();
  if (stage==='validate-questions') return validateQuestions();
  if (stage==='freeze') return freeze();
  const plan = verify();
  if (stage==='verify') return console.log('Verified '+plan.length+' planned attempts');
  if (!['development','holdout'].includes(phase)) throw Error('Invalid phase');
  const tasks = plan.filter(task=>task.phase===phase);
  if (stage==='generate') return generate(tasks);
  if (stage==='review') return reviews(tasks);
  throw Error('Invalid stage');
}
module.exports = {verify,json,exists,write,save,csv,out,reviewDir,kinds,editorialKeys};
if (require.main===module) main().catch(error=>{console.error(error);process.exitCode=1;});
