const fs = require('node:fs');
process.chdir(__dirname);
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const optional = file => fs.existsSync(file) ? json(file) : null;
const blind = ['development', 'holdout'].flatMap(phase => json('reviews/' + phase + '-blind-map.json'));
const findings = [];
for (const { id, slot } of blind) {
  const file = 'reviews/factual/' + id + '/result.json';
  const reviewed = optional(file);
  if (!reviewed) continue;
  for (const finding of reviewed.findings ?? []) {
    if (['F2', 'U'].includes(finding.severity)) findings.push({ id, slot, ...finding });
  }
}
if (process.argv[2] !== 'record') {
  console.log(JSON.stringify(findings, null, 2));
} else {
  const checks = json('reviews/operator-factual-checks.json');
  const adjudications = {};
  for (const check of checks) {
    const slot = 'outputs/' + check.slot;
    const { id } = blind.find(item => item.slot === slot);
    const dir = 'reviews/factual/' + id;
    const { payload } = json(dir + '/request.json');
    const original = optional(dir + '/result.json');
    const result = check.replacement ?? original;
    if (!result) throw Error('Missing factual review for ' + slot);
    for (const finding of result.findings) {
      for (const [field, content] of [['articleQuote', payload.article], ['narrativeQuote', payload.narrative], ['sourceQuote', payload.source]]) {
        if (finding[field] !== null && (typeof finding[field] !== 'string' || !content.includes(finding[field]))) {
          throw Error('Unverified factual anchor: ' + slot + '/' + field);
        }
      }
    }
    adjudications[id] = { slot, reason: check.reason, replacement: result };
  }
  fs.writeFileSync('reviews/factual-adjudications.json', JSON.stringify(adjudications, null, 2) + '\n');
}
