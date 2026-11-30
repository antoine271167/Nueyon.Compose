const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
process.chdir(__dirname);
const read = file => fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
const json = file => JSON.parse(read(file));
const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
function requireCheck(ok, message) {
  if (!ok) throw Error(message);
}
const git = args => execFileSync('git', args, { encoding: 'utf8', cwd: '../../..' }).trim();
const lock = json('holdout-lock.json');
const frozen = json('freeze.json');
const dataset = json('dataset.json');
for (const [file, digest] of Object.entries({ ...lock, ...frozen.hashes })) {
  requireCheck(hash(file) === digest, 'Frozen file changed: ' + file);
}
requireCheck(git(['branch','--show-current']) === 'main', 'Unexpected branch');
requireCheck(new Set(dataset.map(row => row.id)).size === 12, 'Duplicate subjects');
for (const [phase, count] of [['development',4],['holdout',8]]) {
  const subset = dataset.filter(row => row.phase === phase);
  requireCheck(subset.length === count, 'Wrong subject count for ' + phase);
  for (const { id, narrative, baseline } of subset) {
    const archived = json(narrative);
    const a = json('handoffs/A/' + id + '.json');
    const b = json('handoffs/B/' + id + '.json');
    if (baseline === 'archived production Narrative') requireCheck(a.narrative.content === (archived.narrative?.content ?? archived.content), id + ' differs from archive');
    for (const arm of ['A','B']) {
      for (let rep = 1; rep <= frozen.reps[phase]; rep++) {
        const input = 'handoffs/' + arm + '/' + id + '.json';
        const { valid, model, inputSha256, stderr } = json(`outputs/${phase}/${id}-${rep}-${arm}/attempt.json`);
        requireCheck(typeof valid === 'boolean' && model === frozen.model && inputSha256 === hash(input), 'Mismatched call metadata for ' + input);
        requireCheck(stderr.includes('Prompts: disk') && stderr.includes('Nueyon.Compose.Application'), 'Unverified production prompt path');
      }
    }
    requireCheck(JSON.stringify(a.composition) === JSON.stringify(b.composition) && a.composition.format === 'Article', 'Changed composition spec for ' + id);
    const facts = json('inventories/facts/' + id + '.json');
    const relations = json('inventories/relationships/' + id + '.json').relationships;
    requireCheck(new Set(facts.map(row => row.id)).size === facts.length, 'Duplicate facts for ' + id);
    requireCheck(new Set(relations.map(row => row.id)).size === relations.length, 'Duplicate relationships for ' + id);
    for (const row of relations) {
      requireCheck(row.factIds.length && row.factIds.every(ref => facts.some(fact => fact.id === ref)), 'Unknown relation fact ID in ' + id + '/' + row.id);
    }
  }
}
const tests = git(['diff', '--name-only', frozen.commit, '--', 'src']);
requireCheck(!tests, 'Production path changed: ' + tests);
const files = fs.readdirSync('.', { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile()).map(entry => path.join(entry.parentPath, entry.name));
const patterns = [/\bsk-(?:proj-)?[A-Za-z0-9_-]{20,}/, /\bgh[pousr]_[A-Za-z0-9_]{25,}/,
  /\bgithub_pat_[A-Za-z0-9_]{25,}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/];
for (const file of files) {
  if (file === 'verify.cjs' || file.endsWith('verify.cjs')) continue;
  for (const pattern of patterns) requireCheck(!pattern.test(read(file)), 'Potential secret in ' + file);
}
console.log('Verified freeze hashes, 12 disjoint subjects, 80 input digests, production path, relation IDs and secret-pattern scan.');
