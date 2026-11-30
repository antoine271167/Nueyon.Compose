const fs = require('node:fs');
const {createHash} = require('node:crypto');
const {execFileSync} = require('node:child_process');
process.chdir(__dirname);
execFileSync(process.execPath,['run.cjs','verify'],{stdio:'inherit'});
const read = file=>fs.readFileSync(file,'utf8');
const json = file=>JSON.parse(read(file).replace(/^\uFEFF/,''));
const hash = body=>createHash('sha256').update(body).digest('hex');
if(fs.existsSync('holdout-lock.json')&&hash(fs.readFileSync('freeze.json'))!==json('holdout-lock.json').freezeSha256) throw Error('Holdout lock differs from the frozen manifest');
const plan=json('plan.json');
const output=t=>'outputs/'+t.phase+'/'+t.condition+'/'+t.id;
let reviewed=0;
let invalidReviews=0;
const phase=process.argv.slice(2).find(arg=>['development','holdout'].includes(arg));
for(const t of plan.filter(t=>!phase||t.phase===phase)) {
  const dir=output(t);
  const attempt=json(dir+'/attempt.json');
  const input=json(t.input);
  if(hash(input.narrative.content)!==t.narrativeSha256) throw Error(t.id+' Narrative mismatch');
  if(attempt.called!==false && (!fs.existsSync(dir+'/stdout.log')||!fs.existsSync(dir+'/stderr.log'))) throw Error(dir+' absent call logs');
  if(attempt.valid) {
    const body=json(dir+'/result.json').content.trim();
    if(/^(?:\x60\x60\x60json|\{\s*"content")/i.test(body)) throw Error(dir+' nested serialized content');
  }
  if(process.argv.includes('--reviews')&&attempt.valid) {
    const types=['editorial','paragraph','factual',...(t.rep===1?['editorial-repeat']:[])];
    for(const type of types) {
      const review='reviews/'+type+'/'+t.phase+'/'+t.blindId;
      const record=json(review+'/attempt.json');
      if(hash(read(review+'/request.txt'))!==record.requestSha256) throw Error(review+' request byte mismatch');
      if(!['stdout.log','stderr.log','started.json'].every(f=>fs.existsSync(review+'/'+f))) throw Error(review+' incomplete archive');
      reviewed++;
      if(!record.valid) invalidReviews++;
    }
  }
  if(t.condition==='A'||attempt.called===false) continue;
  const instruction=read('instructions/'+(t.condition==='B'?'B-editorial-reference':'C-editorial-revision')+'.md').trim();
  const payload={format:'Article',narrative:input.narrative.content};
  if(t.condition==='C') {
    const paired=plan.find(a=>a.phase===t.phase&&a.id===t.id&&a.condition==='A');
    const draft=output(paired)+'/result.json';
    payload.draft=json(draft).content;
    if(hash(fs.readFileSync(draft))!==attempt.pairedDraftSha256) throw Error(dir+' paired draft mismatch');
  }
  const request=read(dir+'/request.txt');
  if(request!==instruction+'\n\n'+JSON.stringify(payload)||hash(request)!==attempt.requestSha256) throw Error(dir+' writing request mismatch');
}
console.log('Verified archived writing requests and paired draft hashes');
if(reviewed) console.log({reviewed,invalidReviews});
