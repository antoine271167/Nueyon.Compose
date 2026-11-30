const fs=require('node:fs');
const {verify,json,inputs,reviewFile}=require('./study.cjs');
const frozen=verify();
fs.mkdirSync('case-studies',{recursive:true});
for(const note of json('case-notes.json')){
  const spec=frozen.specs.find(s=>s.subject===note.subject);
  const data=inputs(spec);
  const sourceStages=['source','synthesis','narrative','article'];
  const links={synthesis:'upstream',source:'source',narrative:'narrative',article:'article'};
  const lines=sourceStages.map((stage,i)=>{
    const quote=note.quotes[i];
    if(!data[stage].includes(quote)) throw Error('Quote mismatch '+note.subject+' '+stage+': '+quote);
    return '- **'+stage[0].toUpperCase()+stage.slice(1)+'** “'+quote+'” [Archived '+stage+'](../'+spec[links[stage]]+')';
  });
  const reviews=['editorial','sufficiency','narrative','audit'].map(type=>({type,file:reviewFile(type,note.subject)})).filter(r=>fs.existsSync(r.file));
  const reviewLinks=reviews.map(r=>'['+r.type+'](../'+r.file+')').join(' · ');
  fs.writeFileSync('case-studies/'+note.subject+'.md',['# '+note.title,'',...lines,'',note.finding,'','Fresh review records '+reviewLinks,''].join('\n'));
}
