const fs = require('node:fs');
process.chdir(__dirname);
let code = fs.readFileSync('../experiment-26-evidence-to-story-development/run.cjs','utf8');
code = code.slice(0,code.indexOf('function freeze()')) + code.slice(code.indexOf('function verify()'));
code = code.replace("pair.length!==2","pair.length!==3").replace(")).size!==2",")).size!==3");
code = code.replace("'development','factual'","'paragraph','factual'").replaceAll("type==='development'","type==='paragraph'");
code = code.replace("const out = task => 'outputs/'+task.phase+'/'+task.id;","const out = task => 'outputs/'+task.phase+'/'+task.condition+'/'+task.id;");
code = code.slice(0,code.indexOf('async function generate(')) + `const loader = process.env.EXP27_COPILOT_LOADER || path.join(process.env.APPDATA,'npm/node_modules/@github/copilot/npm-loader.js');
const modelCall = request => invoke(process.execPath,[loader,'--model',model,'--silent','--no-custom-instructions','--disable-builtin-mcps','--available-tools','experiment27_no_tools','-p',request],os.tmpdir());
const parse = output => JSON.parse(output.trim().replace(/^\x60\x60\x60json\\s*|\x60\x60\x60\\s*$/gi,'').trim());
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
      const request = read('instructions/'+instruction+'.md').trim()+'\\n\\n'+JSON.stringify(payload);
      if(!exists(dir+'/request.txt')) write(dir+'/request.txt',request);
      await archive(dir,{...task,requestSha256:hash(dir+'/request.txt'),pairedDraftSha256:task.condition==='C'?hash(draft):null},()=>modelCall(request),stdout=>{
        const article = parse(stdout);
        validateArticle(article);
        save(dir+'/result.json',article);
      });
    }
  });
}
` + code.slice(code.indexOf('function paragraphs('));
code = code.replace("  if(stage==='freeze') return freeze();","");
code = code.replace("pool(jobs,12","pool(jobs,16");
code = code.replace("const jobs = types.flatMap(type=>validTasks.map(task=>({type,task})))","const jobs = types.flatMap(type=>validTasks.map(task=>({type,task}))).concat(validTasks.filter(task=>task.rep===1).map(task=>({type:'editorial-repeat',task})))");
code = code.replaceAll("type==='editorial'","type.startsWith('editorial')").replace("read(type+'.prompt.md')","read((type==='editorial-repeat'?'editorial':type)+'.prompt.md')");
code = code.replace("const validTasks =","const validTasks =").replace("return reviews(tasks);","return reviews(tasks);");
fs.writeFileSync('run.cjs',code,{flag:'wx'});
