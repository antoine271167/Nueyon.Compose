const fs = require('node:fs');
process.chdir(__dirname);
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const metrics = json('metrics.json');
const adjudications = [];
const bySubject = new Map();
const counts = { A: { U0: 0, U1: 0, U2: 0, U3: 0 }, B: { U0: 0, U1: 0, U2: 0, U3: 0 } };
const omissionChecks = {
  'development/grace-2-A/R06': 'The excerpt scopes the water-addition contribution without asserting anything about thermal expansion.',
  'development/grace-2-B/R06': 'The excerpt scopes the water-addition contribution without asserting anything about thermal expansion.',
  'holdout/eia-2-A/R04': 'The required scope is conveyed. Omission of the editorial directive does not distort the metric comparison.',
  'holdout/eia-2-B/R04': 'The required scope is conveyed. Omission of the editorial directive does not distort the metric comparison.',
  'holdout/eia-3-B/R04': 'The required scope is conveyed. Omission of the editorial directive does not distort the metric comparison.',
  'holdout/faa-3-A/R04': 'The text correctly attributes the stated purpose to standardization. The missing emphasis on form is an omission.',
  'holdout/stonewall-park-1-A/R04': 'The text recaps the relevant locations. Lack of a reader-facing directive does not distort the geography.'
};
const wrongHeadline = new Set(['holdout/faa-1-B/R03', 'holdout/faa-3-B/R03']);
const avg = values => values.reduce((sum, value) => sum + value, 0) / values.length;
const auditedRows = [];
for (const phase of ['development','holdout']) {
  const blind = json('reviews/' + phase + '-blind-map.json');
  for (const { slot, id } of blind) {
    if (!json(slot + '/attempt.json').valid ||
        metrics.invalidReviews.some(x => x.id === id && x.kind === 'relationships')) continue;
    const [, subject, repeat, arm] = slot.match(/\/([^/]+)-(\d+)-([AB])$/);
    const inventory = json('inventories/relationships/' + subject + '.json').relationships;
    const article = json(slot + '/result.json').content;
    const { items } = json('reviews/relationships/' + id + '/result.json');
    let distinct = 0;
    let targeted = 0;
    for (const item of items) {
      const key = slot.replace(/^outputs\//,'') + '/' + item.id;
      const original = item.classification;
      let label = original;
      let excerpt = item.excerpt;
      let reason = item.reason;
      if (omissionChecks[key]) {
        if (original !== 'U3') throw Error('Expected raw U3 at ' + key);
        label = 'U1';
        reason = omissionChecks[key];
      }
      if (wrongHeadline.has(key)) {
        if (original !== 'U2') throw Error('Expected raw U2 at ' + key);
        excerpt = 'Twee vormen voor hot spots op luchthavenkaarten';
        if (!article.includes(excerpt)) throw Error('Missing FAA excerpt at ' + key);
        label = 'U3';
        reason = 'The headline misstates the shape count. The correct mapping in the body cannot make the full Article’s explanation faithful.';
      }
      if (label !== original) adjudications.push({ phase, subject, repeat, arm, id: item.id, reviewId: id,
        original, revised: label, excerpt, reason, factualReviewId: id });
      const relation = inventory.find(entry => entry.id === item.id);
      auditedRows.push({ phase, subject, repeat, arm, relationship: item.id, type: relation.type,
        targeted: relation.moreExplicit, original, classification: label, excerpt, reason,
        narrativeSupport: JSON.stringify(relation.narrativeQuote), factualReviewId: id });
      if (phase === 'holdout') counts[arm][label]++;
      if (label === 'U2') {
        distinct++;
        if (relation.moreExplicit) targeted++;
      }
    }
    if (phase !== 'holdout') continue;
    if (!bySubject.has(subject)) bySubject.set(subject, { A: [], B: [] });
    bySubject.get(subject)[arm].push({ utilization: distinct / items.length,
      targeted: targeted / inventory.filter(entry => entry.moreExplicit).length });
  }
}
let seed = 26115;
function compare(key) {
  const rows = [...bySubject].map(([subject, arms]) => {
    const a = avg(arms.A.map(x => x[key])), b = avg(arms.B.map(x => x[key]));
    return { subject, A: a, B: b, difference: b - a };
  });
  const draws = [];
  for (let iteration = 0; iteration < 10000; iteration++) {
    draws.push(avg(rows.map(() => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return rows[Math.floor(seed / 2 ** 32 * rows.length)].difference;
    })));
  }
  draws.sort((a,b) => a-b);
  return { subjects: rows, subjectMeanA: avg(rows.map(r => r.A)), subjectMeanB: avg(rows.map(r => r.B)),
    difference: avg(rows.map(r => r.difference)), confidence95: [draws[249],draws[9749]] };
}
const result = { utilization: compare('utilization'), targeted: compare('targeted'), holdoutCounts: counts, adjudications };
fs.writeFileSync('relationship-adjudications.json', JSON.stringify(result, null, 2) + '\n');
const columns = Object.keys(auditedRows[0]);
const csv = auditedRows.map(row => columns.map(key => '"' + String(row[key] ?? '').replaceAll('"','""') + '"').join(','));
fs.writeFileSync('relationship-utilization-adjudicated.csv', columns.join(',') + '\n' + csv.join('\n') + '\n');
