const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawn } = require('node:child_process');
const { write, read, json, exists, verify, packet, narrative, slot, validAt, reviewDir } = require('./run.cjs');
const loader = process.env.EXP31_COPILOT_LOADER || path.join(process.env.APPDATA,'npm/node_modules/@github/copilot/npm-loader.js');
const instruction = 'Independently re-audit the article and the disputed findings. Treat the Narrative and official source evidence as separate requirements. Distinguish conservative action invitations or paraphrases from genuinely added product claims. Check all material claims. Return JSON {severity,findings:[{severity,excerpt,sourceQuote,narrativeQuote,origin,kind,explanation}],reason}. Severity F0 faithful, F1 nonmaterial deviation, F2 material discrepancy, U unresolved. Include only exact contiguous quotes or null for absent source/Narrative text. Keep original unresolved if evidence remains insufficient. Kind availability, capability, timing, productivity, headline, hype or other. Origin compose, narrative or source. Use supplied texts only.';
function loadEvidence(id) {
  const all = read('fixtures/'+id+'/source.txt').split('\n');
  const matchers = {
    document: /single C# file|swap providers|same interface|same API|same flow|common structure|provider contract|different providers|provider and extract/i,
    'visual-studio': /Change Groups|review guidance|grouped changes|review units|stable channel/i,
    'builder-skills': /installation|guidance|builder|gh skill|credentials|configuration/i,
    'cosmos-memory': /provider|preview|memory|credential/i,
    union: /union types|case types|switch expressions|C# 15 is the default/i,
    maui: /preview 4|default runtime|blazor webassembly|build your existing|app flow|diagnostics/i,
    'foundry-eval': /multi-turn evaluation|whole conversations|Human annotation/i,
    devops: /Azure DevOps extension|Copilot app now|Azure Repos through|standalone GitHub Copilot|preview/i
  };
  const selected = all.filter(s => (matchers[id] ?? /./).test(s));
  return [...new Set([...packet(id).evidence,...selected])].join('\n').slice(0,11500);
}
async function check(t, arm) {
  const input = reviewDir('factual',t,arm);
  const replicate = reviewDir('factual',t,arm,true);
  const valid = [input,replicate].flatMap(p=>exists(p+'/result.json') ? [json(p+'/result.json')] : []);
  const invalid = [input,replicate].flatMap(p=>exists(p+'/invalid.json') ? [json(p+'/invalid.json')] : []);
  if (!invalid.length && valid.length && !valid.some(r=>['F2','U'].includes(r.severity))) return;
  const dir = 'reviews/adjudication/'+t.blind[arm];
  if (exists(dir+'/request.json')) return;
  const payload = {
    article:json(slot(t,arm)+'/result.json').content,
    narrative:narrative(t.id), evidence:loadEvidence(t.id), disputed:valid.flatMap(r=>r.findings)
  };
  write(dir+'/request.json',{instruction,payload});
  const started = Date.now();
  await new Promise(resolve => {
    const processCall = spawn(process.execPath,[loader,'--model','gpt-6-luna','--silent','--no-custom-instructions',
      '--disable-builtin-mcps','--available-tools','experiment31_no_tools','-p',instruction+'\n'+JSON.stringify(payload)],
    {cwd:os.tmpdir(),windowsHide:true});
    let stdout='', stderr='', failure=null;
    processCall.stdout.setEncoding('utf8').on('data',data=>stdout+=data);
    processCall.stderr.setEncoding('utf8').on('data',data=>stderr+=data);
    processCall.on('error',error=>failure=error.message);
    const timer=setTimeout(()=>processCall.kill(),180000);
    processCall.on('close',(code,signal)=>{
      clearTimeout(timer);
      write(dir+'/attempt.json',{stdout,stderr,code,signal,failure,elapsedMs:Date.now()-started});
      try {
        if (code !== 0) throw Error('Review CLI failed');
        const value = JSON.parse(stdout.trim().replace(/^```(?:json)?\s*|\s*```$/gi,''));
        if (!['F0','F1','F2','U'].includes(value.severity) || !Array.isArray(value.findings) || !value.reason) throw Error('Invalid verdict');
        if (value.severity !== 'F0' && !value.findings.some(f=>f.severity===value.severity)) throw Error('Missing matching finding');
        if (value.findings.some(f=>!f.excerpt || !payload.article.includes(f.excerpt) ||
            (f.sourceQuote !== null && (!f.sourceQuote || !payload.evidence.includes(f.sourceQuote))) ||
            (f.narrativeQuote !== null && (!f.narrativeQuote || !payload.narrative.includes(f.narrativeQuote))))) throw Error('Unmatched quotation');
        write(dir+'/result.json',value);
      } catch (problem) {
        write(dir+'/invalid.json',{error:problem.message});
      }
      console.log(dir,code);
      resolve();
    });
  });
}
const pending=verify().plan.filter(t=>t.phase===process.argv[2]).flatMap(t=>
  ['A','B'].filter(a=>validAt(slot(t,a)) && exists(reviewDir('factual',t,a)+'/attempt.json')).map(a=>[t,a])).values();
Promise.all(Array.from({length:6},async()=>{
  for (const [t,a] of pending) await check(t,a);
})).catch(error=>{console.error(error);process.exitCode=1;});
