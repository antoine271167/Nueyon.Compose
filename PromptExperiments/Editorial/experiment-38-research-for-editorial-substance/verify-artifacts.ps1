$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$repo = (Get-Item (Join-Path $root '../../..')).FullName
$problems = [Collections.Generic.List[string]]::new()
$completed = 0
$stages = 0
foreach ($number in 1..3) {
    $topic = 'topic-{0:d2}' -f $number
    foreach ($condition in @('baseline','candidate')) {
        foreach ($repetition in 1..2) {
            $run = Join-Path $root ('topics/{0}/{1}/run-{2:d3}' -f $topic,$condition,$repetition)
            if (Test-Path (Join-Path $run 'complete.json')) { $completed++ } else { $problems.Add("Incomplete run: $run") }
            foreach ($stage in @('research','synthesis','narrative','compose')) {
                foreach ($suffix in @('input.json','output.json','output.md','metadata.json','rendered-user.md','stdout.log','stderr.log')) {
                    if (-not (Test-Path (Join-Path $run "$stage-$suffix"))) {
                        if ($suffix -in @('stdout.log','stderr.log') -and (Test-Path (Join-Path $run "$stage.$suffix"))) { continue }
                        $problems.Add("Missing: $run/$stage-$suffix")
                    }
                }
                $output = Get-Content (Join-Path $run "$stage-output.json") -Raw | ConvertFrom-Json
                if ([string]::IsNullOrWhiteSpace($output.content)) { $problems.Add("Empty: $run/$stage") }
                $metadata = Get-Content (Join-Path $run "$stage-metadata.json") -Raw | ConvertFrom-Json
                if ($metadata.exitCode -ne 0) { $problems.Add("Exit: $run/$stage") }
                if ($stage -eq 'research') {
                    $headings = @($output.content.Replace("`r`n","`n").Split("`n") | Where-Object { $_.StartsWith('###') })
                    if (($headings -join '|') -ne '### Facts|### Interpretations|### Unknowns|### Development sequence|### Editorial relevance') { $problems.Add("Research headings: $run") }
                }
                if ($stage -eq 'compose') {
                    $packet = Get-Content (Join-Path $run 'compose-input.json') -Raw | ConvertFrom-Json
                    if ($packet.composition.format -ne 'Article') { $problems.Add("Format: $run") }
                }
                $stages++
            }
        }
    }
}
foreach ($item in (Get-Content (Join-Path $root 'protected-file-hashes.json') -Raw | ConvertFrom-Json)) {
    if ((Get-FileHash (Join-Path $repo $item.path)).Hash -ne $item.sha256) { $problems.Add("Production changed: $($item.path)") }
}
foreach ($item in (Get-Content (Join-Path $root 'prompt-freeze.json') -Raw | ConvertFrom-Json)) {
    if ((Get-FileHash (Join-Path $root $item.path)).Hash -ne $item.sha256) { $problems.Add("Frozen prompt changed: $($item.path)") }
}
foreach ($item in (Get-Content (Join-Path $root 'source-verification.json') -Raw | ConvertFrom-Json)) {
    if ((Get-FileHash (Join-Path $root "topics/$($item.topic)/input/source-bundle.md")).Hash -ne $item.sourceSha256) { $problems.Add("Source changed: $($item.topic)") }
}
foreach ($file in Get-ChildItem $root -Recurse -File) {
    if ($file.Extension -eq '.json') { try { $null=Get-Content $file.FullName -Raw | ConvertFrom-Json } catch { $problems.Add("Invalid JSON: $($file.FullName)") } }
    $text = [IO.File]::ReadAllText($file.FullName)
    if ($text -match '(?i)sk-(?:proj-)?[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|Bearer\s+[A-Za-z0-9_-]{20,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----') { $problems.Add("Potential credential: $($file.FullName)") }
}
$manifest = @(Get-ChildItem $root -Recurse -File | Where-Object Name -NotIn @('artifact-manifest.json','artifact-verification.json') | ForEach-Object { [ordered]@{path=$_.FullName.Substring($root.Length+1);bytes=$_.Length;sha256=(Get-FileHash $_.FullName).Hash} })
$manifest | ConvertTo-Json -Depth 4 | Set-Content (Join-Path $root 'artifact-manifest.json') -Encoding utf8
$receipt = [ordered]@{verifiedAt=[DateTimeOffset]::UtcNow.ToString('o');completedRuns=$completed;stageOutputs=$stages;files=$manifest.Count;problems=@($problems);passed=($problems.Count -eq 0);scope='structural, integrity and credential-pattern checks; factual/editorial judgments are separate manual reports'}
$receipt | ConvertTo-Json -Depth 5 | Set-Content (Join-Path $root 'artifact-verification.json') -Encoding utf8
$receipt | ConvertTo-Json -Depth 5
if ($problems.Count -gt 0) { exit 1 }
