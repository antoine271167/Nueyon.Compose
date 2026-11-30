const fs=require('node:fs');
const {verify,inputs,reviewFile,json,save,validate}=require('./study.cjs');
const log={};
for(const spec of verify().specs) {
  const file=reviewFile('inventory',spec.subject);
  if(fs.existsSync(file)) continue;
  const data=inputs(spec);
  const choices=[];
  for(const n of [1,2]){
    const rawPath=file.replace('.json','-attempt-'+n+'.raw.json');
    if(!fs.existsSync(rawPath)) continue;
    const {raw,validationError}=json(rawPath);
    if(!validationError) continue;
    try{
      const inv=JSON.parse(raw.slice(raw.indexOf('{'),raw.lastIndexOf('}')+1));
      const edits=[];
      const tidy = (entries,isRelation) => entries.filter(i=>{
        for(const key of ['source','synthesis','narrative','article']){
          if(key!=='source' && !i[key]) continue;
          if(typeof i[key]!=='string'||!i[key]||!data[key].includes(i[key])){
            edits.push([i.id,'excluded',key,'quote failed']);
            return false;
          }
        }
        if(['developed','mentioned','explicit'].includes(i.nStatus)){edits.push([i.id,'nStatus','developed','preserved']);i.nStatus='preserved';}
        if(['preserved','weakened','used'].includes(i.aStatus)){edits.push([i.id,'aStatus','preserved','mentioned (conservative unresolved depth)']);i.aStatus='mentioned';}
        if(!['preserved','weakened','distorted','absent'].includes(i.nStatus)||!['developed','mentioned','distorted','absent'].includes(i.aStatus)){edits.push([i.id,'excluded','unexpected status',i.nStatus,i.aStatus]);return false;}
        if(isRelation && (i.items?.length<2||!i.items?.every(id=>inv.items.some(item=>item.id===id)))){
          edits.push([i.id,'excluded','missing linked evidence']);
          return false;
        }
        return true;
      });
      inv.items=tidy(inv.items,false);
      inv.relationships=tidy(inv.relationships,true);
      validate('inventory',inv,data);
      choices.push({inv,n,edits,score:inv.items.length+2*inv.relationships.length});
    }catch{}
  }
  choices.sort((a,b)=>b.score-a.score||a.n-b.n);
  if(choices.length){
    const {inv,n,edits}=choices[0];
    save(file,inv);
    log[spec.subject]={attempt:n,edits};
  }
}
const ledger='reviews/inventory-normalization.json';
if(Object.keys(log).length) save(ledger,{...(fs.existsSync(ledger)?json(ledger):{}),...log});
console.log(Object.keys(log));
