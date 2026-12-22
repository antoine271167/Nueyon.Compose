$ErrorActionPreference='Stop'
$repo='C:\workspace\nc40'
$root=Join-Path $repo 'PromptExperiments/Editorial/experiment-40-writer-validation'
$old=Join-Path $repo 'PromptExperiments/Editorial/experiment-38-research-for-editorial-substance'
$writer=Join-Path $repo 'PromptExperiments/Editorial/experiment-39-pipeline-value-analysis/writer-prompt.md'
$prod=Join-Path $repo 'src/Nueyon.Compose.Application/Prompts/Compose'
$utf=[Text.UTF8Encoding]::new($false)
function Write-Text($path,$value) { [IO.File]::WriteAllText($path,$value,$utf) }
function Write-Json($path,$value) { Write-Text $path ($value | ConvertTo-Json -Depth 30) }
New-Item -ItemType Directory -Force -Path "$root/prompts/baseline","$root/prompts/candidate","$root/topics","$root/presentation" | Out-Null
Copy-Item "$prod/Compose.system.prompt.md","$prod/Compose.article.user.prompt.md" "$root/prompts/baseline"
Copy-Item $writer "$root/prompts/candidate/writer-prompt.md"
$manifest=@()
$mapping=@()
foreach ($n in 1..3) {
  $topic='topic-{0:d2}' -f $n
  $dest=Join-Path $root "topics/$topic"
  New-Item -ItemType Directory -Force -Path "$dest/input","$dest/baseline","$dest/candidate" | Out-Null
  Copy-Item "$old/topics/$topic/input/source-bundle.md" "$dest/input/source-bundle.md"
  foreach ($rep in 1..2) {
    $run='run-{0:d3}' -f $rep
    $src="$old/topics/$topic/candidate/$run/narrative-output.json"
    Copy-Item $src "$dest/input/$run.json"
    $obj=[IO.File]::ReadAllText($src) | ConvertFrom-Json
    if ([string]::IsNullOrWhiteSpace($obj.content)) { throw 'Empty narrative' }
    Write-Text "$dest/input/$run.md" $obj.content
    $manifest+= [ordered]@{topic=$topic;run=$run;origin="experiment-38/topics/$topic/candidate/$run/narrative-output.json";jsonSha256=(Get-FileHash "$dest/input/$run.json").Hash;contentSha256=(Get-FileHash "$dest/input/$run.md").Hash;sourceSha256=(Get-FileHash "$dest/input/source-bundle.md").Hash}
  }
  $order=@('baseline','candidate') | Sort-Object { Get-Random }
  $mapping+= [ordered]@{topic=$topic;article01=$order[0];article02=$order[1]}
}
Write-Json "$root/input-freeze.json" $manifest
Write-Json "$root/presentation-mapping.json" $mapping
$files=@(Get-ChildItem "$root/prompts" -Recurse -File | ForEach-Object { [ordered]@{path=$_.FullName.Substring($root.Length+1);sha256=(Get-FileHash $_.FullName).Hash} })
Write-Json "$root/prompt-freeze.json" $files
Write-Json "$root/model-configuration.json" ([ordered]@{model='gpt-6-luna';endpoint='https://api.openai.com/v1/chat/completions';temperature='service default';top_p='service default';reasoning_effort='service default';session='independent requests';response='shared strict JSON schema with content string';tools='none';language='Dutch requested by Writer; production relies on narrative and existing instructions';upstreamExecutions=0})
Write-Json "$root/preflight.json" ([ordered]@{baseCommit='098c45a01236cb362de2c4df147b4f99c80ea7c5';sdkInstalled='11.0.101';targetFramework='net10.0';modelLookup='gpt-6-luna successful';credentialPresent=$true;execution='direct Chat Completions, equivalent system/user messages and shared JSON content contract; MAF runtime not used';localOriginalGit='read-only and behind remote; separate clean clone used';productionBuild='not required for unchanged code; net10 SDK unavailable'})
Add-Content "$root/experiment-40.log" 'Preparation complete. Historical inputs and prompts frozen. Six inputs, fixed primary repetition 1 and randomized article order. No upstream calls.'
Write-Output 'Frozen six inputs and both prompt sets.'
