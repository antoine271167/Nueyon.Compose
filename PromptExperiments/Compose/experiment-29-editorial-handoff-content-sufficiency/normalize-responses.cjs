const fs=require('node:fs');
const {verify,inputs,reviewFile,json,save,validate}=require('./study.cjs');
const log={};
const category = v => typeof v==='object'&&v ? v.synthesis : typeof v==='string' ? v.match(/synthesis\s*[:=]?\s*(S[1-4U])/i)?.[1]?.toUpperCase() ?? v : v;
for(const s of verify().specs) for(const type of ['sufficiency','editorial','audit']){
  const file=reviewFile(type,s.subject);
  const last=file.replace('.json','-attempt-2.raw.json');
  if(fs.existsSync(file)||!fs.existsSync(last)) continue;
  const data=inputs(s);
  for(const n of [2,1]){
    const rawPath=file.replace('.json','-attempt-'+n+'.raw.json');
    if(!fs.existsSync(rawPath)) continue;
    const {raw,validationError}=json(rawPath);
    if(!validationError) continue;
    try{
      const r=JSON.parse(raw.slice(raw.indexOf('{'),raw.lastIndexOf('}')+1));
      const edits=[];
      const quote=(stage,q)=>{
        if(typeof q!=='string'||!q||!data[stage]) return null;
        if(data[stage].includes(q)) return q;
        const norm=v=>v.replace(/\s+/g,' ').toLowerCase();
        if(!norm(data[stage]).includes(norm(q))) return null;
        const expression=q.trim().split(/\s+/).map(v=>v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('\\s+');
        const exact=data[stage].match(new RegExp(expression,'iu'))?.[0]??null;
        if(exact) edits.push(['quote exact casing or whitespace restored',stage,q,exact]);
        return exact;
      };
      if(type==='sufficiency'){
        const c=category(r.category);
        if(c!==r.category){edits.push(['Synthesis category selected',r.category,c]);r.category=c;}
      }
      if(type==='editorial') r.excerpt=quote('article',r.excerpt);
      if(type==='audit'){
        if(!r.sufficiency || !Array.isArray(r.findings) || !Array.isArray(r.causes)) continue;
        const c=category(r.sufficiency.category);
        if(c!==r.sufficiency.category){edits.push(['Synthesis category selected',r.sufficiency.category,c]);r.sufficiency.category=c;}
        r.findings=r.findings.filter(f=>{
          const claim=quote(f.stage,f.claim),source=quote('source',f.source);
          if(!claim||!source){edits.push(['finding excluded: unverifiable quote',f]);return false;}
          f.claim=claim;f.source=source;return true;
        });
        r.causes=r.causes.filter(f=>{
          const exact=quote(f.stage,f.excerpt);
          if(!exact){edits.push(['cause excluded: unverifiable quote',f]);return false;}
          f.excerpt=exact;return true;
        });
      }
      validate(type,r,data);
      save(file,r);
      log[s.subject+'/'+type]={attempt:n,edits};
      break;
    } catch {}
  }
}
const ledger='reviews/response-normalization.json';
if(Object.keys(log).length) save(ledger,{...(fs.existsSync(ledger)?json(ledger):{}),...log});
console.log(Object.keys(log));
