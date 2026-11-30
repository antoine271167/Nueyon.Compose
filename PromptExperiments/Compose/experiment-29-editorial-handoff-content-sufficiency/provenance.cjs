const fs=require('node:fs');
const {createHash}=require('node:crypto');
const {verify,json,read,find,csv}=require('./study.cjs');
const hash = data=>createHash('sha256').update(data).digest('hex');
const current='../../../src/Nueyon.Compose.Application/Prompts/Compose/';
const composeUser='Compose.article.user.prompt.md';
const composeSystem='Compose.system.prompt.md';
const equivalent=(a,b)=>a.replaceAll('\r\n','\n').trimEnd()===b.replaceAll('\r\n','\n').trimEnd();
const rows=[];
for(const s of verify().specs){
  const exp=find(s.exp);
  const report=json(exp+'/freeze.json').hashes;
  const attemptPath=s.article.replace('result.json','attempt.json');
  const attempt=json(attemptPath);
  const archivedUser=s.exp===24?'prompts/A-production/'+composeUser:'prompts/production/Compose/'+composeUser;
  const systemKey=Object.keys(report).find(k=>k.endsWith('/'+composeSystem));
  const hashes={};
  for(const key of ['source','upstream','narrative','composeInput','article']){
    const file=s[key];
    const raw=hash(fs.readFileSync(file));
    const prior=report[file.slice(exp.length+1)]??(key==='article'?attempt.outputHash:undefined);
    if(prior && prior!==raw && prior!==hash(read(file).replaceAll('\r\n','\n'))) throw Error('Historical hash mismatch '+file);
    hashes[key]={sha256:raw,prior:prior??null};
  }
  const userHash=hash(fs.readFileSync(exp+'/'+archivedUser));
  if(attempt.promptHash && attempt.promptHash!==userHash && attempt.promptHash!==hash(read(exp+'/'+archivedUser).replaceAll('\r\n','\n'))) throw Error('Attempt prompt mismatch');
  rows.push({subject:s.subject,experiment:s.exp,attempt:attemptPath,fixtureType:s.sample,
    narrativeOrigin:s.method,provider:'OpenAI ChatClient through production .NET CLI',alias:attempt.model,
    archivedUserHash:report[archivedUser]??userHash,archivedSystemHash:report[systemKey],
    currentArticleTextEquivalent:equivalent(read(exp+'/'+archivedUser),read(current+composeUser)),
    currentSystemHashMatched:report[systemKey]===hash(fs.readFileSync(current+composeSystem))||report[systemKey]===hash(read(current+composeSystem).replaceAll('\r\n','\n')),
    artifactHashes:hashes});
}
csv('generation-provenance.csv',rows);
console.log(rows.length, 'provenance rows',Object.fromEntries([24,25].map(exp=>[exp,rows.filter(r=>r.experiment===exp).map(r=>[r.currentArticleTextEquivalent,r.currentSystemHashMatched])[0]])));
