const fs=require('node:fs');
const {inventory,ranked,get}=require('./study.cjs');
const blurb={
  'build-locally-with-azure-sql-database-container-now-in-public-preview':'Azure SQL Database has a public-preview local container for development and testing. It can run without connecting to a deployed database. Some Azure capabilities differ or are absent locally.',
  'a-new-compatibility-model-for-visual-studio-extensions':'Visual Studio 2026 18.12 supports publishing multiple SDK-targeted VSIX payloads under a single Marketplace entry. Visual Studio selects the compatible payload.',
  'nuget-staged-publishing':'NuGet.org can hold uploaded packages in private staging groups until a publisher approves publication. Packages can be reviewed and validated before the public release.',
  'announcing-azure-ai-speech-llm-11-2026':'Azure Speech LLM 11-2026 covers 103 languages across 166 locales. It is offered through enhanced mode on the fast transcription API, which can auto-detect multiple languages when locales are omitted.',
  'ai-cross-platform-decision-matrix':'Microsoft reports rebuilding a .NET MAUI app with platform UI using AI coding agents and compares implementation, maintenance considerations and runtime measurements for that app.',
  'coding-harnesses-hosted-agents':'Microsoft demonstrates coding harnesses on Foundry hosted agents, including headless and interactive test configurations. This is a technical walkthrough with reported demos.',
  'elm':'Enterprise Live Migrations is generally available for moving repositories from Azure DevOps to GitHub. It carries repository data and selected metadata, with other services outside migration scope.',
  'customize-visual-studio-with-our-latest-settings-updates':'Visual Studio’s unified settings offers Fonts & Colors in the November update and a Keyboard Shortcuts experience in Insiders.',
  'new-guidance-to-optimize-git-performance-in-azure-repos':'Microsoft published Azure Repos guidance on repository size and clone costs. It discusses storage and compression, large files and how much history clients download.',
  'live-technical-training-wherever-you-are-a-vslive-benefit-for-visual-studio-subscribers':'Microsoft describes VSLive! courses, including .NET and AI topics, and discounts for eligible Visual Studio subscribers. Availability and savings vary.'
};
const subjects=ranked(get('ideas/selections.json'),'human34');
const lines=['# Technology announcements and editorial Ideas','','Complete the response sheet before opening the official links. Use the same criteria throughout.',''];
const key={};
for(const [i,p] of subjects.entries()){
  const source=inventory().find(s=>s.id===p.id);
  const code='D'+String(i+1).padStart(2,'0');
  const production=p.candidates.find(c=>c.id==='P');
  const eligible=p.candidates.filter(c=>p.validAlternatives.includes(c.token)&&(!production||p.reviews.every(r=>r?.distinct?.some(d=>d.tokens.includes(c.token)&&d.tokens.includes(production.token)))));
  const alternatives=[...(p.Q?[p.Q]:[]),...eligible.filter(c=>c.token!==p.Q?.token)].slice(0,2);
  const list=ranked([...(p.P?[p.P]:[]),...alternatives],code+'human');
  lines.push('## '+code,'',blurb[p.id],'');
  key[code]={subject:p.id,ideas:{}};
  for(const [j,c] of list.entries()){
    const letter='ABC'[j];
    key[code].ideas[letter]=c.id;
    lines.push('**'+letter+' · '+c.idea.title+'**',c.idea.description,'');
  }
  lines.push('[Official announcement]('+source.url+')','');
}
fs.writeFileSync('human-review/blinded-packet.md',lines.join('\n'));
fs.writeFileSync('human-review/analysis-key.json',JSON.stringify(key,null,2)+'\n');
