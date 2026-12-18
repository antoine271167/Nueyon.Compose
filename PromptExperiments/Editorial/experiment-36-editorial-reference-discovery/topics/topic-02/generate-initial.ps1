param([string]$Repository = 'C:\Workspaces\Nueyon.Compose')
$ErrorActionPreference = 'Stop'
$topic = $PSScriptRoot
$experiment = Split-Path (Split-Path $topic -Parent) -Parent
$bundlePath = Join-Path $topic 'source-bundle.md'
$freeze = Get-Content -LiteralPath (Join-Path $topic 'freeze.json') -Raw | ConvertFrom-Json
if ((Get-FileHash -LiteralPath $bundlePath -Algorithm SHA256).Hash -ne $freeze.sha256) { throw 'Frozen source mismatch' }
$bundle = [IO.File]::ReadAllText($bundlePath)
$system = 'You are a professional technology article writer. Use only the supplied evidence for factual claims. Preserve uncertainty and experimental status. Do not invent personal tests, experiences, results, metrics or quotations. Distinguish an illustrative scenario or opinion from a demonstrated result. Return only the finished article in Markdown, with source links as appropriate.'
$task = @'
Schrijf een publiceerbaar Nederlandstalig technologieartikel over het exporteren van een Aspire-resourcegraaf naar Mermaid.
Doelgroep: .NET-, C#- en Azure-ontwikkelaars en DevOps-engineers vanaf mediorniveau, met of zonder AI-ervaring.
Doel: introduceer deze technologische ontwikkeling en maak de betekenis ervan voor deze lezers begrijpelijk.
Gebruik onderstaande vastgezette bronnenbundel als feitelijke basis.
'@
$profile = [IO.File]::ReadAllText((Join-Path $experiment 'editorial-profile.md'))
$profile = ($profile -split '## Profile for Condition B')[1] -split '## Experimental use' | Select-Object -First 1
$config = [ordered]@{model='gpt-6-luna'; endpoint='https://api.openai.com/v1/chat/completions'; temperature='omitted: service default'; top_p='omitted: service default'; seed='omitted'; reasoning_effort='omitted: service default'; response_format='omitted: Markdown text'; independentRequests=$true; sourceSha256=$freeze.sha256; language='Dutch'; pipelineConfiguration='current production appsettings and user-secrets; structured response schemas'}
$config | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath (Join-Path $topic 'model-configuration.json') -Encoding utf8
$secretFile = Join-Path $env:APPDATA 'Microsoft\UserSecrets\01058711-e286-4f69-9558-dc678f32599d\secrets.json'
$secret = Get-Content -LiteralPath $secretFile -Raw | ConvertFrom-Json
$key = $secret.OpenAI.ApiKey
if ([string]::IsNullOrWhiteSpace($key)) { throw 'Configured credential absent' }
foreach ($condition in @('A','B')) {
    $out = Join-Path $topic ('variants/' + $condition + '-initial.md')
    if (Test-Path -LiteralPath $out) { throw 'Initial output already exists; no overwrite allowed' }
    $user = $task
    if ($condition -eq 'B') { $user += "`n`nEditorial preferences (not a rigid template):`n" + $profile }
    $user += "`n`n--- BEGIN FROZEN SOURCE BUNDLE ---`n" + $bundle + "`n--- END FROZEN SOURCE BUNDLE ---"
    $request = [ordered]@{model=$config.model;messages=@(@{role='system';content=$system},@{role='user';content=$user})}
    $json = $request | ConvertTo-Json -Depth 8
    $requestPath = Join-Path $topic ('generation-prompts/' + $condition + '-request.json')
    if (Test-Path -LiteralPath $requestPath) { throw 'Request already exists; inspect partial execution before resuming' }
    [IO.File]::WriteAllText($requestPath,$json,[Text.UTF8Encoding]::new($false))
    $started = [DateTimeOffset]::UtcNow
    try {
        $response = Invoke-RestMethod -Uri $config.endpoint -Method Post -ContentType 'application/json; charset=utf-8' -Headers @{Authorization=('Bearer ' + $key)} -Body ([Text.Encoding]::UTF8.GetBytes($json)) -TimeoutSec 180
        $response | ConvertTo-Json -Depth 30 | Set-Content -LiteralPath (Join-Path $topic ('variants/' + $condition + '-response.json')) -Encoding utf8
        if ($response.choices[0].finish_reason -ne 'stop') { throw 'Generation not complete; raw response retained' }
        $article = $response.choices[0].message.content
        if ([string]::IsNullOrWhiteSpace($article)) { throw 'Empty article' }
        [IO.File]::WriteAllText($out,$article,[Text.UTF8Encoding]::new($false))
        [ordered]@{condition=$condition;startedAt=$started.ToString('o');endedAt=[DateTimeOffset]::UtcNow.ToString('o');responseModel=$response.model;responseId=$response.id;usage=$response.usage;sourceSha256=$freeze.sha256;promptSha256=(Get-FileHash -LiteralPath $requestPath -Algorithm SHA256).Hash;articleSha256=(Get-FileHash -LiteralPath $out -Algorithm SHA256).Hash;status='generated; factual review pending'} | ConvertTo-Json -Depth 10 | Set-Content -LiteralPath (Join-Path $topic ('variants/' + $condition + '-metadata.json')) -Encoding utf8
        Write-Output ($condition + ': original generation saved')
    } catch {
        [ordered]@{condition=$condition;startedAt=$started.ToString('o');failedAt=[DateTimeOffset]::UtcNow.ToString('o');category=$_.Exception.GetType().Name;status='incomplete; inspect before retry'} | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $topic ('variants/' + $condition + '-failure.json')) -Encoding utf8
        throw 'Model request incomplete; non-secret failure metadata saved'
    }
}
Remove-Variable key,secret
$pipeline = Join-Path $topic 'pipeline'
$input = Join-Path $pipeline 'input'
New-Item -ItemType Directory -Path $input -Force | Out-Null
Copy-Item -LiteralPath $bundlePath -Destination (Join-Path $input 'source-bundle.md') -ErrorAction Stop
$dll = Join-Path $Repository 'src/Nueyon.Compose.Host.Console/bin/Debug/net10.0/Nueyon.Compose.Host.Console.dll'
Set-Location -LiteralPath $Repository
$started = [DateTimeOffset]::UtcNow
& dotnet $dll run workflow --input-directory $input --capture-inputs (Join-Path $pipeline 'captures') 1> (Join-Path $pipeline 'workflow.stdout.log') 2> (Join-Path $pipeline 'workflow.stderr.log')
$workflowExit = $LASTEXITCODE
[ordered]@{startedAt=$started.ToString('o');endedAt=[DateTimeOffset]::UtcNow.ToString('o');exitCode=$workflowExit;sourceSha256=$freeze.sha256;articleAdaptation='Same captured Narrative, additional production Compose Article call; original LinkedIn output retained'} | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $pipeline 'workflow-metadata.json') -Encoding utf8
if ($workflowExit -ne 0) { Write-Output 'C workflow incomplete; A/B preserved'; exit 0 }
$capture = @(Get-ChildItem -LiteralPath (Join-Path $pipeline 'captures') -Directory)
if ($capture.Count -ne 1) { throw 'Ambiguous pipeline capture' }
$compose = Get-Content -LiteralPath (Join-Path $capture[0].FullName 'compose.json') -Raw | ConvertFrom-Json
$compose.composition.format = 'Article'
$composePath = Join-Path $pipeline 'compose-article-input.json'
$compose | ConvertTo-Json -Depth 10 | Set-Content -LiteralPath $composePath -Encoding utf8
$articleResult = Join-Path $pipeline 'compose-article-result.json'
& dotnet $dll run compose --input $composePath --output $articleResult 1> (Join-Path $pipeline 'compose-article.stdout.log') 2> (Join-Path $pipeline 'compose-article.stderr.log')
$composeExit = $LASTEXITCODE
[ordered]@{exitCode=$composeExit;finishedAt=[DateTimeOffset]::UtcNow.ToString('o');inputSha256=(Get-FileHash -LiteralPath $composePath -Algorithm SHA256).Hash;format='Article';adaptation='Only composition.format differs from the captured production Compose input'} | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $pipeline 'compose-article-metadata.json') -Encoding utf8
if ($composeExit -eq 0) {
    $result = Get-Content -LiteralPath $articleResult -Raw | ConvertFrom-Json
    [IO.File]::WriteAllText((Join-Path $topic 'variants/C-initial.md'),$result.content,[Text.UTF8Encoding]::new($false))
    Write-Output 'C: production output and article-format adaptation saved; factual/language review pending'
} else { Write-Output 'C article adaptation incomplete; A/B preserved' }
