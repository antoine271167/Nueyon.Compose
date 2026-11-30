const fs = require('node:fs');
const {verify,json,out,read} = require('./run.cjs');
const plan = verify();
const findings = [];
const wolf = 'https://www.nps.gov/yell/learn/nature/wolf.htm';
const eia = 'https://www.eia.gov/tools/Faqs/faq.php?id=527&t=1';
const faa = 'https://www.faa.gov/newsroom/hot-spot-standardized-symbology';
const archivedSources = {[wolf]:'wolf'};
function add(id,category,excerpt,narrativeQuote,sourceUrl,sourceQuote,explanation,materiality) {
  const task = plan.find(t=>t.id===id);
  if (!task || !json(out(task)+'/result.json').content.includes(excerpt) || !json(task.input).narrative.content.includes(narrativeQuote)) throw Error('Invalid span: '+id);
  if(archivedSources[sourceUrl]&&!read('fixtures/'+archivedSources[sourceUrl]+'/source.txt').includes(sourceQuote)) throw Error('Source excerpt missing: '+id);
  findings.push({id,phase:task.phase,condition:task.condition,rep:task.rep,label:'F2',category,origin:'Compose introduced',excerpt,narrativeQuote,sourceUrl,sourceQuote,explanation,materiality});
}
for(const [id,excerpt] of [
  ['wolf-1-B','elandkalveren en stierelanden'],
  ['wolf-2-A','elandkalveren en mannelijke elanden'],
  ['wolf-2-B','elandkalveren en mannelijke elanden'],
  ['wolf-3-A','elandkalveren en mannelijke elanden'],
  ['wolf-3-B','kalveren en mannelijke elanden'],
]) add(id,'entity identity',excerpt,'elk calves and bull elk',wolf,'elk calves comprised 50% of wolf prey, and bull elk comprised 25%','Yellowstone elk are wapiti. Dutch eland means moose.','Changes the central prey species and what the observation measured.');
add('wolf-1-A','entity and actor','Een wolfskadaver kan voedsel bieden','Wolf kills provide food for other animals',wolf,'when wolves kill an elk, ravens and magpies arrive almost immediately','The Article changes a carcass of an animal killed by wolves into a wolf carcass.','Reverses the ecological role of wolves in the Article.');
for(const id of ['eia-2-A','eia-2-B']) add(id,'numerical scale','605,6 quadriljoen Btu','605.6 quadrillion Btu',eia,'Total energy (quadrillion Btu)','American English quadrillion is 10^15. Dutch quadriljoen is 10^24. Dutch biljard is the equivalent.','Inflates both production magnitudes by a factor of one billion.');
add('faa-2-A','category narrowing','hot spot voor een verkeerde baan','a cylinder marks a wrong surface hot spot.',faa,'departed or landed on the wrong surface','Wrong surface includes surfaces besides a runway. Dutch verkeerde baan narrows the category.','Changes the chart symbol scope.');
add('faa-3-B','category broadening','hot spot voor verkeerd gebruik van een oppervlak','a cylinder marks a wrong surface hot spot.',faa,'departed or landed on the wrong surface','Wrong use of a surface can include any improper use. The FAA category concerns attempting or carrying out departure or landing on the wrong surface.','Changes the meaning of the chart symbol.');
const contract = [{id:'python-3-B',issue:'The content string contains a second serialized JSON object. The outer CLI envelope accepts the string, but the reader-facing output is not Article prose.'}];
if(typeof JSON.parse(json(out(plan.find(t=>t.id===contract[0].id))+'/result.json').content).content!=='string') throw Error('Nested output check failed');
fs.writeFileSync(__dirname+'/adjudications.json',JSON.stringify(findings,null,2)+'\n');
fs.writeFileSync(__dirname+'/contract-findings.json',JSON.stringify(contract,null,2)+'\n');
