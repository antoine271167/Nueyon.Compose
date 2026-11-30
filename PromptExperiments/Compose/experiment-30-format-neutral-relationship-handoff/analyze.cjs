const fs = require('node:fs');
process.chdir(__dirname);
const read = file => fs.readFileSync(file, 'utf8');
const json = file => JSON.parse(read(file));
const exists = file => fs.existsSync(file);
const optional = file => exists(file) ? json(file) : null;
const write = (file, value) => fs.writeFileSync(file, typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n');
const frozen = json('freeze.json');
const subjects = json('dataset.json');
const adjudications = optional('reviews/factual-adjudications.json') ?? {};
const types = { relationships: ['U0','U1','U2','U3'], paragraph: ['D0','D1','D2','D3'] };
const issue = (condition, reason) => { if (!condition) throw Error(reason); };
const exact = (quote, content) => typeof quote === 'string' && !!quote.trim() && content.includes(quote);
function exactSpans(quote, content) {
  if (exact(quote, content)) return [quote];
  if (typeof quote !== 'string') return [];
  const excerpts = quote.split(/\s*(?:\.{3}|…|(?<=\.)\s+(?=[A-Z]))\s*/)
    .map(span => span.trim()).filter(Boolean);
  return excerpts.length > 1 && excerpts.every(span => exact(span, content)) ? excerpts : [];
}
const count = n => Number.isInteger(n) && n >= 0;
const avg = values => values.length ? values.reduce((x, y) => x + y, 0) / values.length : null;
const words = text => text.trim().split(/\s+/).length;
const sd = values => values.length > 1 ? Math.sqrt(avg(values.map(x => (x - avg(values)) ** 2))) : null;
const dimension = Object.keys(frozen.weights);
const reviewTypes = ['editorial', 'relationships', 'paragraph', 'factual'];
const invalidReviews = [];
const ledger = Object.fromEntries(reviewTypes.map(kind => [kind, []]));
const acceptedF2 = [];
const csv = (file, rows) => {
  if (!rows.length) return;
  const keys = [...new Set(rows.flatMap(row => Object.keys(row)))];
  const escape = value => '"' + String(value ?? '').replaceAll('"', '""') + '"';
  write(file, keys.join(',') + '\n' + rows.map(row => keys.map(key => escape(row[key])).join(',')).join('\n') + '\n');
};
function validate(kind, result, payload) {
  if (kind === 'editorial') {
    issue(dimension.every(key => Number.isInteger(result[key]) && result[key] >= 1 && result[key] <= 5), 'Bad rubric scores');
    issue(typeof result.genericOpening === 'boolean' && typeof result.genericEnding === 'boolean' && count(result.repetition), 'Bad editorial flags');
  }
  if (kind === 'relationships' || kind === 'paragraph') {
    const key = kind === 'relationships' ? 'id' : 'index';
    issue(Array.isArray(result.items) && result.items.length === payload[kind === 'relationships' ? 'relationships' : 'paragraphs'].length, 'Unmatched inventory size');
    const expected = payload[kind === 'relationships' ? 'relationships' : 'paragraphs'].map(item => item[key]);
    issue(expected.every(entry => result.items.filter(item => item[key] === entry).length === 1), 'Unmatched inventory identifiers');
    for (const item of result.items) {
      issue(types[kind].includes(item.classification), 'Invalid classification');
      issue(typeof item.reason === 'string' && !!item.reason.trim(), 'Missing rationale');
      if (item.classification !== 'U0') {
        const content = kind === 'relationships' ? payload.article : payload.paragraphs[item.index].text;
        const spans = exactSpans(item.excerpt, content);
        issue(spans.length, 'Unverified excerpt for ' + item[key]);
        item.verifiedSpans = spans;
      }
    }
    if (kind === 'paragraph') issue(count(result.distinctSupportedPropositions) && count(result.redundantParagraphs), 'Bad paragraph counts');
  }
  if (kind === 'factual') {
    const levels = ['F0','F1','F2','U'];
    issue(levels.includes(result.verdict) && Array.isArray(result.findings), 'Bad factual result');
    issue(result.verdict === 'F0' ? !result.findings.length : result.findings.some(item => item.severity === result.verdict), 'Verdict not represented in findings');
    for (const item of result.findings) {
      issue(levels.includes(item.severity) && ['compose','narrative','amplified','unresolved'].includes(item.origin), 'Bad factual classification');
      issue(exact(item.articleQuote, payload.article), 'Unverified article excerpt');
      issue(item.narrativeQuote === null || exact(item.narrativeQuote, payload.narrative), 'Unverified Narrative excerpt');
      issue(item.sourceQuote === null || exact(item.sourceQuote, payload.source), 'Unverified source excerpt');
    }
  }
}
function evaluate(row, rep, arm, blind) {
  const { phase, id: subject } = row;
  const slot = `outputs/${phase}/${subject}-${rep}-${arm}`;
  const attempt = optional(slot + '/attempt.json');
  const item = { phase, subject, rep, arm, attempted: !!attempt, valid: attempt?.valid ?? false, elapsedMs: attempt?.elapsedMs };
  if (!item.valid) return item;
  item.words = words(json(slot + '/result.json').content);
  const id = blind[slot];
  for (const kind of reviewTypes) {
    if (!id) continue;
    const dir = 'reviews/' + kind + '/' + id;
    const raw = optional(dir + '/result.json');
    if (!raw) continue;
    const payload = json(dir + '/request.json').payload;
    const result = adjudications[id]?.replacement ?? raw;
    const reviewed = kind === 'factual' ? result : raw;
    try { validate(kind, reviewed, payload); }
    catch (error) {
      invalidReviews.push({ phase, subject, rep, arm, kind, id, reason: error.message });
      continue;
    }
    const base = { phase, subject, rep, arm, reviewId: id };
    if (kind === 'editorial') {
      const score = dimension.reduce((sum, key) => sum + reviewed[key] * frozen.weights[key], 0);
      Object.assign(item, reviewed, { score, accepted: score >= 3.75 - 1e-10 && dimension.every(key => reviewed[key] >= 3) });
      ledger.editorial.push({ ...base, ...reviewed, score, accepted: item.accepted, words: item.words });
    } else if (kind === 'factual') {
      item.factual = reviewed.verdict;
      item.f2 = reviewed.findings.filter(finding => finding.severity === 'F2');
      item.reviewConfirmed = !!adjudications[id]?.reason;
      if (item.reviewConfirmed) acceptedF2.push(...item.f2.map(finding => ({ ...base, ...finding })));
      ledger.factual.push(...(reviewed.findings.length ? reviewed.findings : [{ severity: 'F0' }])
        .map(finding => ({ ...base, ...finding, adjudicated: item.reviewConfirmed })));
    } else {
      const denom = reviewed.items.length;
      const classes = Object.fromEntries(types[kind].map(label => [label, reviewed.items.filter(entry => entry.classification === label).length]));
      Object.assign(item, classes);
      if (kind === 'relationships') item.utilization = denom ? classes.U2 / denom : null;
      else {
        item.d2share = denom ? classes.D2 / denom : null;
        item.distinctSupportedPropositions = reviewed.distinctSupportedPropositions;
        item.redundantParagraphs = reviewed.redundantParagraphs;
      }
      const inventory = kind === 'relationships' ? json('inventories/relationships/' + subject + '.json').relationships : [];
      ledger[kind].push(...reviewed.items.map(entry => {
        const relation = inventory.find(value => value.id === entry.id);
        return { ...base, ...entry, verifiedSpans: JSON.stringify(entry.verifiedSpans ?? []), ...(relation ? { type: relation.type,
          narrativeSupport: JSON.stringify(relation.narrativeQuote), factualReviewId: id } : {}) };
      }));
    }
  }
  return item;
}
const metricsKeys = ['accepted','score',...dimension,'words','utilization','d2share','distinctSupportedPropositions',
  'redundantParagraphs','genericOpening','genericEnding','repetition',...types.relationships,...types.paragraph,'elapsedMs'];
const vals = (items, key) => items.map(item => item[key]).filter(value => typeof value === 'number' || typeof value === 'boolean').map(Number);
function group(items) {
  return {
    planned: items.length, attempted: items.filter(item => item.attempted).length, valid: items.filter(item => item.valid).length,
    reviewed: Object.fromEntries(Object.entries({ editorial: 'score', relationships: 'utilization', paragraph: 'D2', factual: 'factual' })
      .map(([kind,key]) => [kind, items.filter(item => item[key] !== undefined).length])),
    average: Object.fromEntries(metricsKeys.map(key => [key, avg(vals(items, key))])),
    withinRepetitionSd: Object.fromEntries(metricsKeys.map(key => [key, sd(vals(items, key))])),
    reviewFlaggedF2: items.filter(item => item.f2?.length).length,
    confirmedF2: items.filter(item => item.f2?.length && item.reviewConfirmed).length,
    unresolved: items.filter(item => item.factual === 'U' || (item.f2?.length && !item.reviewConfirmed)).length
  };
}
let random = 401013;
function bootstrap(values) {
  if (values.length < 2) return null;
  const draws = [];
  for (let i = 0; i < 10000; i++) {
    const sample = values.map(() => {
      random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
      return values[Math.floor(random / 2 ** 32 * values.length)];
    });
    draws.push(avg(sample));
  }
  draws.sort((a,b) => a-b);
  return [draws[249], draws[9749]];
}
function phaseReport(phase) {
  const blind = Object.fromEntries((optional('reviews/' + phase + '-blind-map.json') ?? []).map(row => [row.slot,row.id]));
  const rows = subjects.filter(row => row.phase === phase);
  const items = rows.flatMap(row => Array.from({ length: frozen.reps[phase] }, (_, index) =>
    ['A','B'].map(arm => evaluate(row, index + 1, arm, blind))).flat());
  const perSubject = rows.map(row => {
    const arms = Object.fromEntries(['A','B'].map(arm => [arm, group(items.filter(item => item.subject === row.id && item.arm === arm))]));
    const differences = Object.fromEntries(metricsKeys.map(key => {
      const a = arms.A.average[key], b = arms.B.average[key];
      return [key,a === null || b === null ? null : b - a];
    }));
    return { subject: row.id, richness: row.richness, stress: row.stress, ...arms, differences };
  });
  const summarize = selected => Object.fromEntries(metricsKeys.map(key => {
    const values = selected.map(row => row.differences[key]).filter(x => x !== null);
    return [key, { difference: avg(values), subjects: values.length, confidence95: bootstrap(values) }];
  }));
  return {
    A: group(items.filter(item => item.arm === 'A')), B: group(items.filter(item => item.arm === 'B')),
    paired: summarize(perSubject), perSubject,
    subsets: {
      constrained: summarize(perSubject.filter(row => row.richness === 'constrained')),
      rich: summarize(perSubject.filter(row => row.richness === 'rich')),
      stress: summarize(perSubject.filter(row => row.stress))
    }
  };
}
const development = phaseReport('development');
const holdout = phaseReport('holdout');
if (process.argv[2] === 'development') {
  console.log(JSON.stringify({ development, invalidReviews }, null, 2));
} else {
  write('metrics.json', { development, holdout, invalidReviews, confirmedF2: acceptedF2 });
  csv('editorial-scores.csv', ledger.editorial);
  csv('relationship-utilization.csv', ledger.relationships);
  csv('paragraph-scores.csv', ledger.paragraph);
  csv('factual-findings.csv', ledger.factual);
}
