const {fs,json,write,exists}=require('./core.cjs');
const {verify,reviewSlot,article,getReview}=require('./run.cjs');
const tasks=verify().plan;
const find=(id,rep)=>tasks.find(t=>t.id===id&&t.rep===rep);
function normalize(id,rep,arm,kind,transform,reason) {
  const t=find(id,rep),dir=reviewSlot(t,arm,kind);
  if(getReview(t,arm,kind)||exists(dir+'/operator-normalization.json')) return;
  const previous=json(dir+'/result.json');
  fs.copyFileSync(dir+'/result.json',dir+'/operator-input.json',fs.constants.COPYFILE_EXCL);
  const updated=transform(previous,article(t,arm));
  write(dir+'/result.json',updated,'w');
  if(!getReview(t,arm,kind))throw Error('Normalization failed '+dir);
  write(dir+'/operator-normalization.json',{reason});
}
normalize('arm64',4,'B','reader-value',r=>{
  const entries=Object.entries(r);
  return {...Object.fromEntries(entries.map(([k,v])=>[k,v.score])),rationale:entries.map(([,v])=>v.rationale).join(' ')};
},'Extracted the six explicit integer scores from the nested reviewer response. Retained all scores and reasoning.');
normalize('cosmos-memory',1,'B','developer-value',r=>{
  r.units[0].excerpt='Shipped in the \u0060agent-framework-azure-cosmos-memory\u0060 Python package';
  r.units[0].reason='Names the package that ships the preview provider.';
  r.units[1].excerpt='In \u0060interactive_chat.py\u0060, the sample covers authentication with \u0060DefaultAzureCredential\u0060';
  return r;
},'Verified the reviewer’s U2 decisions against exact publication text. Replaced an incomplete package citation and an inexact sample citation. Numerical scores and utilization statuses were preserved.');
normalize('a2a',4,'B','developer-value',r=>{
  r.units[1].excerpt='an A2A-compliant remote agent can be used as a regular \u0060AIAgent\u0060. It can be called with the same \u0060RunAsync\u0060 and \u0060RunStreamingAsync\u0060 methods as a local agent.';
  return r;
},'Replaced an inexact API-method quotation with the actual contiguous publication text supporting the same U2 classification.');
const faithful=coverage=>({severity:'F0',findings:[],coverage});
const ledger={};
ledger['document/r2/A']=faithful('The archived introduction describes running C# samples and the section Swap providers without changing your code verifies the described exploration route. The initial focused packet did not include this evidence.');
for(const rep of [1,2,3])for(const arm of ['A','B'])ledger['durable/r'+rep+'/'+arm]=faithful('Archived Design Decision 1 establishes separation of completion records from the transcript. The December 1 architecture post links the November 9 GA announcement and both sample repositories. The initial focused review lacked the source passages. The published claim about earlier GA is supported.');
ledger['durable/r3/B']={severity:'F1',coverage:'The body specifies completed requests and the prior availability chronology is supported.',findings:[{severity:'F1',excerpt:'# The Durable Task Extension Separates Requests from Conversation History',sourceQuote:'conversation history and proof that a request completed need to be stored separately',narrativeQuote:'separation of completed requests from conversation history',origin:'compose',kind:'headline',explanation:'Headline shorthand drops “completed.” The following sentence immediately explains the completion scope, and the headline does not claim that all request data is removed.'}]};
for(const rep of [1,2,4])ledger['maui/r'+rep+'/B']=faithful('The original source itself specifies Android, iOS and Mac Catalyst for .NET 11 Debug and Release. The frozen supplementary .NET 11 release source confirms the released status. The Article does not claim earlier availability or negate tvOS support. Its diagnostics claim retains the documented platform scope.');
for(const rep of [1,2,3,4])for(const arm of ['A','B']) {
  const t=find('devops',rep);
  ledger['devops/r'+rep+'/'+arm]={severity:'F1',coverage:'The lead identifies the extension as preview and the close qualifies licensing. Generic headlines imply an actionable capability and would be more precise with the preview qualifier.',findings:[{severity:'F1',excerpt:article(t,arm).split('\n')[0],sourceQuote:'Bring GitHub Copilot agents to Azure Repos with the GitHub Copilot app (preview)',narrativeQuote:'Describe the extension as being in preview; do not imply general availability.',origin:'compose',kind:'headline',explanation:'The headline omits preview but does not state GA or universal access. The immediate body supplies preview and licensing, so the complete Article preserves the material boundary.'}]};
}
write('factual-adjudications.json',ledger,'w');
