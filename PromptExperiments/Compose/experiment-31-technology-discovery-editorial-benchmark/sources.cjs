const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
process.chdir(__dirname);
const subjects = [
  ['document', 'development', '.NET', 'dotnet/document-extraction-dotnet-preview'],
  ['visual-studio', 'development', 'developer productivity', 'visualstudio/visual-studio-november-update-faster-workflows-better-reviews'],
  ['nuget', 'development', 'package release engineering', 'dotnet/nuget-staged-publishing'],
  ['builder-skills', 'holdout', 'AI agents', 'agent-framework/give-your-coding-agent-a-head-start-with-microsoft-agent-framework-skills-for-net-and-python'],
  ['cosmos-memory', 'holdout', 'AI agents', 'cosmosdb/native-agent-memory-for-microsoft-agent-framework-powered-by-azure-cosmos-db'],
  ['union', 'holdout', 'C#', 'dotnet/announcing-dotnet-11'],
  ['maui', 'holdout', '.NET', 'dotnet/dotnet-maui-moves-to-coreclr-in-dotnet-11'],
  ['arm64', 'holdout', 'developer productivity', 'dotnet/modernize-dotnet-apps-for-windows-arm64'],
  ['foundry-eval', 'holdout', 'Azure AI', 'foundry/whats-new-in-microsoft-foundry-ignite-2026'],
  ['devops', 'holdout', 'developer workflow integration', 'devops/azure-devops-and-github-start-your-agentic-journey-where-you-are'],
].map(([id, phase, category, suffix]) => ({ id, phase, category, url: 'https://devblogs.microsoft.com/' + suffix + '/' }));
module.exports = subjects;
if (require.main === module) {
  for (const { id, url } of subjects) {
    const dir = 'fixtures/' + id;
    fs.mkdirSync(dir, { recursive: true });
    const html = execFileSync('curl.exe', ['-fLsS', '--max-time', '30', url], { encoding: 'utf8' });
    const meta = Object.fromEntries([...html.matchAll(/<meta\s+property="(og:title|article:published_time)"\s+content="([^"]+)"/g)].map(match => [match[1], match[2]]));
    if (!meta['article:published_time'] || !meta['og:title']) throw Error('Publication metadata missing: ' + id);
    if (!fs.existsSync(dir + '/metadata.json')) fs.writeFileSync(dir + '/metadata.json', JSON.stringify({ url, ...meta }, null, 2) + '\n');
    const article = html.match(/<article\b[^>]*>[\s\S]*?<\/article>/i)?.[0];
    if (!article) throw Error('Article missing: ' + id);
    const readable = article.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
      .replace(/<\/(h[1-6]|p|div|li|pre|time|tr|section)>/gi, '\n')
      .replace(/<[^>]*>/g, '').replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (whole, entity) => {
        if (entity.startsWith('#')) return String.fromCodePoint(entity[1] === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1)));
        return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }[entity] ?? whole;
      }).split(/\r?\n/).map(line => line.trim()).filter(Boolean).join('\n');
    if (fs.existsSync(dir + '/source.txt') && fs.readFileSync(dir + '/source.txt', 'utf8') !== readable + '\n') throw Error('Source changed: ' + id);
    if (!fs.existsSync(dir + '/source.txt')) fs.writeFileSync(dir + '/source.txt', readable + '\n', { flag: 'wx' });
    console.log(id, readable.length, readable.slice(0, 130));
  }
}
