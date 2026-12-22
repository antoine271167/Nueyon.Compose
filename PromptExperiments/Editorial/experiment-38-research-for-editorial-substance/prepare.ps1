$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$repo = (Get-Item (Join-Path $root '../../..')).FullName
$previous = Join-Path (Split-Path $root) 'experiment-36-editorial-reference-discovery'
foreach ($condition in @('baseline','candidate')) {
    $target = Join-Path $root "prompts/$condition"
    New-Item -ItemType Directory -Path $target -Force | Out-Null
    Copy-Item (Join-Path $repo 'src/Nueyon.Compose.Application/Prompts/*') $target -Recurse -Force
}
$path = Join-Path $root 'prompts/candidate/Research/Research.system.prompt.md'
$prompt = [IO.File]::ReadAllText($path)
$prompt = $prompt.Replace('Build a concise, source-grounded evidence base for the selected Idea. Verify the Idea using the original source; preserve relevant support, counterexamples, confounders and limitations.', 'Build a concise, source-grounded evidence base sufficient to substantiate and explain the selected Idea. Select relevant context, capabilities, relationships and practical application, including an appropriate source-supported example when it helps understanding. Preserve material support, counterexamples, confounders and limitations; do not collect an exhaustive inventory.')
$prompt = $prompt.Replace('Number concise propositions explicitly established by source, with short source anchors (section or verbatim phrase). Attribute reported evaluations and stated conclusions.', 'Number concise source-grounded propositions with source anchors and available original URLs. Keep the explanatory context and any relevant example here so they reach Synthesis. Label documented facts, source-supported illustrative scenarios and measured or demonstrated outcomes accurately; never invent examples, outcomes or personal experience. Attribute reported evaluations and stated conclusions.')
[IO.File]::WriteAllText($path,$prompt,[Text.UTF8Encoding]::new($false))
$checks = @()
foreach ($number in 1..3) {
    $topic = 'topic-{0:d2}' -f $number
    $old = Join-Path $previous "topics/$topic"
    $target = Join-Path $root "topics/$topic/input"
    New-Item -ItemType Directory -Path $target -Force | Out-Null
    $freeze = Get-Content (Join-Path $old 'freeze.json') -Raw | ConvertFrom-Json
    $hash = (Get-FileHash (Join-Path $old 'source-bundle.md')).Hash
    if ($hash -ne $freeze.sha256) { throw "Frozen source mismatch: $topic" }
    Copy-Item (Join-Path $old 'source-bundle.md') $target
    $capture = @(Get-ChildItem (Join-Path $old 'pipeline/captures') -Directory)
    if ($capture.Count -ne 1) { throw 'Ambiguous original input' }
    Copy-Item (Join-Path $capture[0].FullName 'research.json') (Join-Path $target 'research-input.json')
    $checks += [ordered]@{topic=$topic;sourceSha256=$hash;matchesOriginal=$true;researchInputSha256=(Get-FileHash (Join-Path $target 'research-input.json')).Hash}
}
$checks | ConvertTo-Json -Depth 6 | Set-Content (Join-Path $root 'source-verification.json') -Encoding utf8
$hashes = @(Get-ChildItem (Join-Path $root 'prompts') -Recurse -File | ForEach-Object { [ordered]@{path=$_.FullName.Substring($root.Length+1);sha256=(Get-FileHash $_.FullName).Hash} })
$hashes | ConvertTo-Json -Depth 5 | Set-Content (Join-Path $root 'prompt-freeze.json') -Encoding utf8
$protected = @(Get-ChildItem (Join-Path $repo 'src') -Recurse -File | Where-Object { $_.FullName -notmatch '\\(bin|obj)\\' } | ForEach-Object { [ordered]@{path=$_.FullName.Substring($repo.Length+1);sha256=(Get-FileHash $_.FullName).Hash} })
$protected | ConvertTo-Json -Depth 5 | Set-Content (Join-Path $root 'protected-file-hashes.json') -Encoding utf8
Write-Output 'Frozen three original source bundles, exact Research inputs, complete prompt sets and protected production hashes.'
