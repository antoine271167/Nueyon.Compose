$ErrorActionPreference='Stop'
$root=$PSScriptRoot
$repo=(Resolve-Path "$root/../../..").Path
$old=Join-Path $repo 'PromptExperiments/Editorial/experiment-38-research-for-editorial-substance'
$utf=[Text.UTF8Encoding]::new($false)
$checks=@()
foreach ($f in (Get-Content "$root/input-freeze.json" -Raw | ConvertFrom-Json)) {
 $base="$root/topics/$($f.topic)/input"
 $origin="$old/topics/$($f.topic)/candidate/$($f.run)/narrative-output.json"
 if ((Get-FileHash "$base/$($f.run).json").Hash -ne $f.jsonSha256 -or (Get-FileHash $origin).Hash -ne $f.jsonSha256 -or (Get-FileHash "$base/$($f.run).md").Hash -ne $f.contentSha256 -or (Get-FileHash "$base/source-bundle.md").Hash -ne $f.sourceSha256 -or (Get-FileHash "$old/topics/$($f.topic)/input/source-bundle.md").Hash -ne $f.sourceSha256) { throw 'Input or source mismatch' }
 $checks+= "Verified $($f.topic) $($f.run) against original"
}
foreach ($f in (Get-Content "$root/prompt-freeze.json" -Raw | ConvertFrom-Json)) {
 if ((Get-FileHash (Join-Path $root $f.path)).Hash -ne $f.sha256) { throw 'Prompt mismatch' }
}
foreach ($n in 'Compose.system.prompt.md','Compose.article.user.prompt.md') {
 if ((Get-FileHash "$root/prompts/baseline/$n").Hash -ne (Get-FileHash "$repo/src/Nueyon.Compose.Application/Prompts/Compose/$n").Hash) { throw 'Production prompt mismatch' }
}
if ((Get-FileHash "$root/prompts/candidate/writer-prompt.md").Hash -ne (Get-FileHash "$repo/PromptExperiments/Editorial/experiment-39-pipeline-value-analysis/writer-prompt.md").Hash) { throw 'Writer mismatch' }
$runs=@(Get-ChildItem "$root/topics" -Recurse -Filter metadata.json -File)
if ($runs.Count -ne 12) { throw 'Expected 12 runs' }
foreach ($file in $runs) {
 $m=Get-Content $file.FullName -Raw | ConvertFrom-Json
 $dir=$file.DirectoryName
 $response=Get-Content "$dir/response.json" -Raw | ConvertFrom-Json
 $article=[IO.File]::ReadAllText("$dir/article.md")
 $request=Get-Content "$dir/request.json" -Raw | ConvertFrom-Json
 $input=[IO.File]::ReadAllText("$root/topics/$($m.topic)/input/run-$('{0:d3}' -f $m.repetition).md")
 if ($m.returnedModel -ne 'gpt-6-luna' -or $m.finishReason -ne 'stop' -or (Get-FileHash "$dir/article.md").Hash -ne $m.articleSha256 -or (Get-FileHash "$dir/request.json").Hash -ne $m.requestSha256 -or ($response.choices[0].message.content | ConvertFrom-Json).content -cne $article -or -not $request.messages[1].content.Contains($input)) { throw 'Run validation failed' }
}
$checks+= 'Verified all 12 original responses, article hashes, model, finish metadata and input inclusion'
$checks+= 'Verified production and Writer prompts match their original files'
$result=[ordered]@{verifiedAt=[DateTimeOffset]::UtcNow.ToString('o');runs=12;upstreamRuns=0;checks=$checks}
[IO.File]::WriteAllText("$root/artifact-verification.json",($result | ConvertTo-Json -Depth 10),$utf)
Write-Output ($checks -join "`n")
