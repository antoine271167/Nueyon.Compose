$ErrorActionPreference='Stop'
$root=$PSScriptRoot
$repo=(Resolve-Path (Join-Path $root '../../..')).Path
Set-Location $repo
if (-not (Test-Path "$root/baseline-approval.json")) { throw 'Baseline approval required' }
$env:DOTNET_CLI_TELEMETRY_OPTOUT='1'
$env:DOTNET_CLI_HOME=Join-Path $env:TEMP 'compose-e39-dotnet-home'
$dll='src/Nueyon.Compose.Host.Console/bin/Debug/net10.0/Nueyon.Compose.Host.Console.dll'
$previous='PromptExperiments/Editorial/experiment-38-research-for-editorial-substance'
$promptDir=(Resolve-Path "$previous/prompts/candidate").Path
foreach ($item in (Get-Content "$previous/prompt-freeze.json" -Raw | ConvertFrom-Json | Where-Object path -Like 'prompts*')) {
    if ((Get-FileHash (Join-Path (Resolve-Path $previous).Path $item.path)).Hash -ne $item.sha256) { throw 'E38 frozen prompt mismatch' }
}
function Save-ExperimentJson($path,$value) { [IO.File]::WriteAllText($path,($value | ConvertTo-Json -Depth 30),[Text.UTF8Encoding]::new($false)) }
$original=Get-Content "$previous/topics/topic-03/input/research-input.json" -Raw | ConvertFrom-Json
$inputValue=$original
foreach ($stage in @('research','synthesis','narrative')) {
    $dir=Join-Path $root "inputs/$stage"
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    $inputPath=Join-Path $dir 'input.json'
    $outputPath=Join-Path $dir 'output.json'
    if (Test-Path $inputPath) { throw 'Partial execution exists; inspect before resuming' }
    Save-ExperimentJson $inputPath $inputValue
    $templatePath=switch ($stage) {
        'research' { "$promptDir/Research/Research.user.prompt.md" }
        'synthesis' { "$promptDir/Synthesis/Synthesis.user.prompt.md" }
        'narrative' { "$promptDir/Narrative/Narrative.user.prompt.md" }
    }
    $values=@{}
    foreach ($field in @('Title','Description','Audience','Rationale','Evidence')) { $values["Idea$field"]=$original.selectedIdea.idea.$field }
    if ($stage -eq 'research') { $values.SourceContent=$inputValue.input.content }
    if ($stage -eq 'synthesis') { $values.ResearchContent=$inputValue.research.content }
    if ($stage -eq 'narrative') { $values.SynthesisContent=$inputValue.synthesis.content }
    $rendered=[regex]::Replace([IO.File]::ReadAllText($templatePath),'\{\{([A-Za-z][A-Za-z0-9]*)\}\}',[Text.RegularExpressions.MatchEvaluator]{param($match) $name=$match.Groups[1].Value; if (-not $values.ContainsKey($name)) { throw "Missing token $name" }; [string]$values[$name]})
    [IO.File]::WriteAllText((Join-Path $dir 'rendered-user.md'),$rendered,[Text.UTF8Encoding]::new($false))
    $started=[DateTimeOffset]::UtcNow
    & dotnet $dll run $stage --input $inputPath --output $outputPath --prompts $promptDir 1> "$dir/stdout.log" 2> "$dir/stderr.log"
    $code=$LASTEXITCODE
    Save-ExperimentJson "$dir/metadata.json" @{stage=$stage;startedAt=$started.ToString('o');endedAt=[DateTimeOffset]::UtcNow.ToString('o');durationMs=([DateTimeOffset]::UtcNow-$started).TotalMilliseconds;exitCode=$code;configuredModel='gpt-6-luna';returnedModel=$null;usage=$null;telemetry='Unavailable through production CLI';inputSha256=(Get-FileHash $inputPath).Hash}
    if ($code -ne 0) { throw "Stage $stage failed; inspect saved logs" }
    $result=Get-Content $outputPath -Raw | ConvertFrom-Json
    if ([string]::IsNullOrWhiteSpace($result.content)) { throw 'Empty stage output' }
    [IO.File]::WriteAllText((Join-Path $dir 'output.md'),$result.content,[Text.UTF8Encoding]::new($false))
    switch ($stage) {
        'research' {
            $sections=@()
            foreach ($heading in @('### Facts','### Unknowns')) {
                $start=$result.content.IndexOf($heading,[StringComparison]::Ordinal)
                if ($start -lt 0) { throw 'Research section missing' }
                $start += $heading.Length
                $end=$result.content.Length
                foreach ($other in @('### Facts','### Interpretations','### Unknowns','### Development sequence','### Editorial relevance')) {
                    if ($other -eq $heading) { continue }
                    $index=$result.content.IndexOf($other,$start,[StringComparison]::Ordinal)
                    if ($index -ge 0 -and $index -lt $end) { $end=$index }
                }
                $sections += $heading+[Environment]::NewLine+[Environment]::NewLine+$result.content.Substring($start,$end-$start).Trim()
            }
            $packet=$sections -join ([Environment]::NewLine+[Environment]::NewLine)
            $inputValue=@{selectedIdea=$original.selectedIdea.idea;research=@{content=$packet}}
            $condition='B-research'
        }
        'synthesis' { $packet=$result.content; $inputValue=@{selectedIdea=$original.selectedIdea.idea;synthesis=@{content=$packet}}; $condition='C-synthesis' }
        'narrative' { $packet=$result.content; $condition='D-narrative' }
    }
    $destination=Join-Path $root "conditions/$condition/attempt-01"
    New-Item -ItemType Directory -Force -Path $destination | Out-Null
    [IO.File]::WriteAllText("$destination/information-packet.md",$packet,[Text.UTF8Encoding]::new($false))
    Add-Content "$root/experiment-39.log" ("{0} {1} completed; output preserved." -f [DateTimeOffset]::UtcNow.ToString('o'),$stage)
    Write-Output "$stage completed"
}
