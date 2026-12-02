const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { write, subjects, packet, json, exists, git, csv, reviewInstructions } = require('./run.cjs');
const manifest = [['id','phase','category','source_title','publication_utc','event_or_release','source','audience','development','status','practical_benefit','caveats','exploration','sufficiency_1','sufficiency_2']];
const events = {
  maui: 'Preview 4 announced May 13; .NET 11 release November 10',
  'foundry-eval': 'Ignite 2026; recap published November 24; feature-specific day unspecified'
};
const provenance = ['# Source provenance', '',
  'Archived article body text comes from the official Microsoft page fetched during preparation. Metadata preserves UTC publication timestamps. Exact excerpts in each packet occur in the corresponding body or the documented supplemental release source. The rendered source reference is the announcement, including its walkthrough or outbound links when present.', '',
  'Earlier Compose studies contain format-compatible inputs and review code. Their science, history, and policy samples do not substitute for this announcement set. Experiment 29 supplies the content-sufficiency scheme and Experiment 28 supplies the legacy scoring. Experiments 23–24 established baseline limitations and weak Article-instruction gains, 25 tested evidence preservation, 26 evidence-to-story development, 27 editorial ceiling and draft/edit diagnostics, 28 reader questions, 29 brief sufficiency, and 30 relationship-explicit handoffs.', '',
  'Manual angle selection and evidence projection were uniform across all ten subjects. The production Narrative agent produced every common brief. The development and holdout comparison measures Compose conditional on these handoffs.', ''];
for (const s of subjects) {
  const dir = 'fixtures/' + s.id;
  const p = packet(s.id);
  const assessments = [1,2].map(n => {
    const file = dir + '/adequacy-' + n + '/result.json';
    return exists(file) ? json(file) : null;
  });
  if (!assessments.some(a => a?.faithful && a.centralPreserved)) throw Error('Requires source adjudication: ' + s.id);
  const content = json(dir + '/upstream/result.json').content;
  if (!content?.trim()) throw Error('Empty Narrative: ' + s.id);
  write(dir + '/compose.json', { narrative: {content}, composition: {format:'Article'} });
  const title = s.id === 'builder-skills' ? 'Give your coding agent a head start with Microsoft Agent Framework skills for .NET and Python' : p.sourceTitle.replace('&#039;', "'");
  manifest.push([s.id,s.phase,s.category,title,p.published,events[s.id] ?? 'No separate date established in selected evidence',s.url,
    p.audience,p.title,p.status,p.practical,p.limits,p.exploration,...assessments.map(a => a?.sufficiency ?? 'invalid')]);
  provenance.push('## ' + title, '', p.status + '. Reviewed the exact article excerpts against the handoff. ' +
    assessments.map((a,i) => a ? ('Reviewer ' + (i+1) + ' (' + a.sufficiency + ') reported ' + (a.limitations.join(' ') || 'no limitations.')) : 'One independent review could not be validated.').join(' '),
    '', '[Announcement](' + s.url + ')' + (p.supplementarySource ? ' · [Supplemental release evidence](' + p.supplementarySource + ')' : ''), '');
}
write('dataset-manifest.csv', csv(manifest));
write('source-provenance.md', provenance.join('\n') + '\n');
write('review-instructions.json', reviewInstructions);
write('source-commit.txt', git(['rev-parse','HEAD']) + '\n');
const cli = path.resolve('../../../src/Nueyon.Compose.Host.Console/bin/Debug/net10.0/Nueyon.Compose.Host.Console.dll');
const description = JSON.parse(execFileSync('dotnet', [cli,'agents','describe','compose','--format','json'], {encoding:'utf8'}));
write('article-schema.json', description);
write('model-configuration.json', {
  generation: {provider:'Production OpenAI ChatClient through .NET console CLI', alias:'gpt-6-luna',
    configuration:'Production defaults and configured credentials, credentials excluded', probe:'Production Compose CLI returned Article JSON'},
  review: {provider:'GitHub Copilot CLI', alias:'gpt-6-luna', freshPerRequest:true, toolsDisabled:true,
    version:execFileSync(process.execPath,[process.env.EXP31_COPILOT_LOADER || path.join(process.env.APPDATA,'npm/node_modules/@github/copilot/npm-loader.js'),'--version'],{encoding:'utf8'}).trim()},
  sdk:'10.0.404', initialBuild:'0 warnings, 0 errors', initialTests:'303 passed across application, infrastructure and host; domain discovered 0'
});
