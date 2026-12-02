const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');
const { json, write, exists, verify, reviewDir, fields } = require('./run.cjs');
const loader = process.env.EXP31_COPILOT_LOADER || path.join(process.env.APPDATA,'npm/node_modules/@github/copilot/npm-loader.js');
for (const t of verify().plan) for (const a of ['A','B']) {
  const dir=reviewDir('legacy-editorial',t,a);
  if (!exists(dir+'/invalid.json') || exists(dir+'/recovery/request.json')) continue;
  const original=json(dir+'/request.json');
  const instruction=original.instruction+' Return flat integer fields and one rationale string. Return only JSON.';
  write(dir+'/recovery/request.json',{...original,instruction});
  const started=Date.now();
  const call=spawnSync(process.execPath,[loader,'--model','gpt-6-luna','--silent','--no-custom-instructions',
    '--disable-builtin-mcps','--available-tools','experiment31_no_tools','-p',instruction+'\n'+JSON.stringify(original.payload)],
    {encoding:'utf8',cwd:os.tmpdir(),windowsHide:true,timeout:180000});
  write(dir+'/recovery/attempt.json',{stdout:call.stdout,stderr:call.stderr,code:call.status,elapsedMs:Date.now()-started});
  try {
    if (call.status!==0) throw Error('Review process failed');
    const result=JSON.parse(call.stdout.trim().replace(/^```(?:json)?\s*|\s*```$/gi,''));
    if (!result.rationale || !fields['legacy-editorial'].every(k=>Number.isInteger(result[k]) && result[k]>=1 && result[k]<=5)) throw Error('Invalid flat scores');
    write(dir+'/recovery/result.json',result);
  } catch (problem) {
    write(dir+'/recovery/invalid.json',{error:problem.message});
  }
}
