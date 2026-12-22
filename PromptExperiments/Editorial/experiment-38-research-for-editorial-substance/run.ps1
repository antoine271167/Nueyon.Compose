param([int]$MaximumExecutions = 12)
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$repo = (Get-Item (Join-Path $root '../../..')).FullName
$dll = Join-Path $repo 'src/Nueyon.Compose.Host.Console/bin/Debug/net10.0/Nueyon.Compose.Host.Console.dll'
function Save-Json($path,$value) { [IO.File]::WriteAllText($path,($value | ConvertTo-Json -Depth 30),[Text.UTF8Encoding]::new($false)) }
function Filter-Research([string]$content) {
    $sections = @()
    foreach ($heading in @('### Facts','### Unknowns')) {
        $start = $content.IndexOf($heading,[StringComparison]::Ordinal)
        if ($start -lt 0) { continue }
        $start += $heading.Length
        $end = $content.Length
        foreach ($other in @('### Facts','### Interpretations','### Unknowns','### Development sequence','### Editorial relevance')) {
            if ($other -eq $heading) { continue }
            $index = $content.IndexOf($other,$start,[StringComparison]::Ordinal)
            if ($index -ge 0 -and $index -lt $end) { $end = $index }
        }
        $section = $content.Substring($start,$end-$start).Trim([char[]]"`r`n").TrimEnd()
        $sections += $heading + [Environment]::NewLine + [Environment]::NewLine + $section
    }
    return $sections -join ([Environment]::NewLine+[Environment]::NewLine)
}
function Render-Prompt($template,$values) {
    [regex]::Replace($template,'\{\{([A-Za-z][A-Za-z0-9]*)\}\}',[System.Text.RegularExpressions.MatchEvaluator]{param($match) $name=$match.Groups[1].Value; if (-not $values.ContainsKey($name)) { throw "Missing token: $name" }; [string]$values[$name]})
}
$count = 0
foreach ($repetition in 1..2) {
    foreach ($number in 1..3) {
        $topic = 'topic-{0:d2}' -f $number
        $order = if (($repetition+$number)%2 -eq 0) { @('baseline','candidate') } else { @('candidate','baseline') }
        foreach ($condition in $order) {
            $run = Join-Path $root ('topics/{0}/{1}/run-{2:d3}' -f $topic,$condition,$repetition)
            if (Test-Path (Join-Path $run 'complete.json')) { continue }
            if ($count -ge $MaximumExecutions) { return }
            foreach ($item in (Get-Content (Join-Path $root 'prompt-freeze.json') -Raw | ConvertFrom-Json)) {
                if ((Get-FileHash (Join-Path $root $item.path)).Hash -ne $item.sha256) { throw 'Frozen prompt changed' }
            }
            New-Item -ItemType Directory -Path $run -Force | Out-Null
            $promptDir = Join-Path $root "prompts/$condition"
            $original = Get-Content (Join-Path $root "topics/$topic/input/research-input.json") -Raw | ConvertFrom-Json
            $idea = $original.selectedIdea.idea
            $inputValue = $original
            foreach ($stage in @('research','synthesis','narrative','compose')) {
                $inputPath = Join-Path $run "$stage-input.json"
                $outputPath = Join-Path $run "$stage-output.json"
                if (Test-Path $outputPath) { throw 'Partial execution exists; inspect before resume' }
                Save-Json $inputPath $inputValue
                $values = @{}
                if ($stage -ne 'compose') {
                    foreach ($field in @('Title','Description','Audience','Rationale','Evidence')) { $values["Idea$field"] = $idea.$field }
                }
                switch ($stage) {
                    'research' { $area='Research';$file='Research.user.prompt.md';$values.SourceContent=$inputValue.input.content }
                    'synthesis' { $area='Synthesis';$file='Synthesis.user.prompt.md';$values.ResearchContent=$inputValue.research.content }
                    'narrative' { $area='Narrative';$file='Narrative.user.prompt.md';$values.SynthesisContent=$inputValue.synthesis.content }
                    'compose' { $area='Compose';$file='Compose.article.user.prompt.md';$values.Format='Article';$values.NarrativeContent=$inputValue.narrative.content }
                }
                $rendered = Render-Prompt ([IO.File]::ReadAllText((Join-Path $promptDir "$area/$file"))) $values
                [IO.File]::WriteAllText((Join-Path $run "$stage-rendered-user.md"),$rendered,[Text.UTF8Encoding]::new($false))
                $started = [DateTimeOffset]::UtcNow
                & dotnet $dll run $stage --input $inputPath --output $outputPath --prompts $promptDir 1> (Join-Path $run "$stage.stdout.log") 2> (Join-Path $run "$stage.stderr.log")
                $code = $LASTEXITCODE
                Save-Json (Join-Path $run "$stage-metadata.json") ([ordered]@{stage=$stage;startedAt=$started.ToString('o');endedAt=[DateTimeOffset]::UtcNow.ToString('o');durationMs=([DateTimeOffset]::UtcNow-$started).TotalMilliseconds;exitCode=$code;provider='OpenAI';configuredModel='gpt-6-luna';format=if($stage -eq 'compose'){'Article'}else{$null};inputSha256=(Get-FileHash $inputPath).Hash;rawProviderResponse='unavailable through production CLI';usage=$null;finishReason=$null;responseModel=$null;validation='production parser; Research semantic judge disabled by production default';renderedPrompt='deterministically rendered from saved input and frozen template before invocation'})
                if ($code -ne 0) { throw "Stage failed: $topic/$condition/$repetition/$stage; inspect saved stderr" }
                $result = Get-Content $outputPath -Raw | ConvertFrom-Json
                if ([string]::IsNullOrWhiteSpace($result.content)) { throw 'Empty output' }
                [IO.File]::WriteAllText((Join-Path $run "$stage-output.md"),$result.content,[Text.UTF8Encoding]::new($false))
                switch ($stage) {
                    'research' { $inputValue=@{selectedIdea=$idea;research=@{content=(Filter-Research $result.content)}} }
                    'synthesis' { $inputValue=@{selectedIdea=$idea;synthesis=@{content=$result.content}} }
                    'narrative' { $inputValue=@{narrative=@{content=$result.content};composition=@{format='Article'}} }
                }
                Write-Output "$topic/$condition/run-$repetition $stage completed"
            }
            Save-Json (Join-Path $run 'complete.json') @{status='all four production agents completed';completedAt=[DateTimeOffset]::UtcNow.ToString('o')}
            Add-Content (Join-Path $root 'experiment-38.log') ("{0} Completed {1}/{2}/run-{3:d3}." -f [DateTimeOffset]::UtcNow.ToString('o'),$topic,$condition,$repetition)
            $count++
        }
    }
}
