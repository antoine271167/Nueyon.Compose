const {fs,path,cli,write,read,json,attempt,pool}=require('./core.cjs');
const {execFileSync}=require('node:child_process');
const subjects=[
  {id:'durable',phase:'development',category:'Azure developer SDK',slug:'engineering-durable-ai-agents-for-production-design-decisions-behind-ga',sourceTitle:'Engineering Durable AI Agents for Production: Design Decisions Behind the GA Release of the Durable Extension for Microsoft Agent Framework',published:'2026-12-01',title:'Durable Task extension separates completed requests from conversation history',audience:'.NET and Python developers building durable agents',status:'GA previously announced, architecture described December 1',section:'Why Durable Agents Require More Than Saving Chat History'},
  {id:'a2a',phase:'holdout',category:'.NET agent SDK',slug:'a2a-agent-for-net-reaches-release-candidate',sourceTitle:'A2A Agent for .NET Reaches Release Candidate',published:'2026-12-08',title:'Using a remote A2A agent as a regular AIAgent in .NET',audience:'.NET developers integrating A2A-compliant remote agents',status:'Client release candidate, hosting packages remain preview',section:'What Release Candidate means for you'}
];
async function prepare(subject) {
  const d='sources/'+subject.id;
  const url='https://devblogs.microsoft.com/agent-framework/'+subject.slug+'/';
  const html=execFileSync('curl.exe',['-fLsS','--max-time','30',url],{encoding:'utf8'});
  const article=html.match(/<article\b[^>]*>[\s\S]*?<\/article>/i)?.[0];
  if(!article) throw Error('Missing source body');
  const source=article.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'')
    .replace(/<\/(h[1-6]|p|div|li|pre|time|tr|section)>/gi,'\n').replace(/<[^>]*>/g,'')
    .replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi,(whole,entity)=>entity.startsWith('#')?String.fromCodePoint(entity[1]==='x'?parseInt(entity.slice(2),16):Number(entity.slice(1))):({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '})[entity])
    .split(/\r?\n/).map(x=>x.trim()).filter(Boolean).join('\n')+'\n';
  const lines=source.split('\n');
  const start=lines.findIndex(x=>x===subject.section);
  if(start<0) throw Error('Missing source heading '+subject.id);
  const evidence=lines.slice(start-4,start+15).filter(Boolean);
  write(d+'/source.txt',source);
  write(d+'/packet.json',{...subject,url,evidence,supplementarySource:null});
  const narrativeInput={selectedIdea:{title:subject.title,description:subject.title,audience:subject.audience,rationale:subject.status,evidence:evidence.join('\n')},synthesis:{content:'# Selected facts\n'+subject.title+'\n'+subject.status+'\n\n# Source evidence\n'+evidence.join('\n')}};
  const input=d+'/narrative-input.json',output=d+'/narrative-result.json';
  write(input,narrativeInput);
  const log=await attempt(d+'/narrative-attempt',{stage:'production Narrative',upstream:'operator-prepared angle and source excerpt',input},'dotnet',[cli,'run','narrative','--input',path.resolve(input),'--output',path.resolve(output)]);
  if(log.code!==0) throw Error(subject.id+' Narrative failed');
  write(d+'/compose.json',{narrative:{content:json(output).content},composition:{format:'Article'}});
}
if(require.main===module) pool(subjects,prepare,2).catch(e=>{console.error(e);process.exitCode=1;});
module.exports=subjects;
