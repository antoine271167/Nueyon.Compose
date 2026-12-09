const fs=require('node:fs');
const {plan,article,leftArm,blind}=require('./study.cjs');
const cases=[];
for(const t of plan.filter(t=>t.phase==='holdout'&&t.rep===1)) {
  const contrast='BC';
  const l=leftArm(t,contrast),r=contrast.replace(l,'');
  if (!article(t,l)||!article(t,r)) continue;
  cases.push({id:blind(t.id,t.rep,contrast,'human'),left:article(t,l),right:article(t,r),subject:t.id,leftArm:l,rightArm:r});
}
const header='# Blinded developer preference exercise\n\nFor each pair, read both publications and answer independently. Choose Left, Right, Tie or Unsure. If you skip an item, leave it blank. Record your reasoning in your own words. Please finish before viewing the answer key or study results.\n\n1. Which publication would you read in a developer-focused news feed?\n2. Which makes you more curious?\n3. Which makes the relevance clearer?\n4. Which feels more credible?\n5. For each publication, would you click through to the official source?\n';
const body=cases.map(c=>'\n## '+c.id+'\n\n### Left\n\n'+c.left+'\n\n### Right\n\n'+c.right+'\n').join('');
fs.writeFileSync('human-review-packet.md',header+body);
fs.writeFileSync('human-review-key.json',JSON.stringify(cases.map(({left,right,...rest})=>rest),null,2)+'\n');
