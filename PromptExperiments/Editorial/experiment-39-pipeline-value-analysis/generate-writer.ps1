param([ValidateSet('A-direct','B-research','C-synthesis','D-narrative')][string]$Condition='A-direct', [ValidateRange(1,3)][int]$Attempt=1)
$ErrorActionPreference='Stop'
$root=$PSScriptRoot
$config=Get-Content (Join-Path $root 'model-configuration.json') -Raw | ConvertFrom-Json
$freeze=Get-Content (Join-Path $root 'writer-freeze.json') -Raw | ConvertFrom-Json
foreach ($item in $freeze.files) {
    if ((Get-FileHash (Join-Path $root $item.path)).Hash -ne $item.sha256) { throw 'Frozen Writer input changed' }
}
if ($Condition -ne 'A-direct' -and -not (Test-Path (Join-Path $root 'baseline-approval.json'))) { throw 'Explicit participant baseline approval required' }
$run=Join-Path $root ('conditions/{0}/attempt-{1:d2}' -f $Condition,$Attempt)
New-Item -ItemType Directory -Force -Path $run | Out-Null
$requestPath=Join-Path $run 'request.json'
if (Test-Path $requestPath) { throw 'Request already exists; inspect partial execution before retry' }
$packetPath=Join-Path $run 'information-packet.md'
if (-not (Test-Path $packetPath)) { throw 'Exact information packet required' }
if ($Condition -eq 'A-direct' -and (Get-FileHash $packetPath).Hash -ne $config.sourceSha256) { throw 'Frozen source mismatch' }
$system=[IO.File]::ReadAllText((Join-Path $root 'writer-prompt.md'))
$task=[IO.File]::ReadAllText((Join-Path $root 'prompts/article-request.md'))
$packet=[IO.File]::ReadAllText($packetPath)
$user=$task+"`n`n--- BEGIN INFORMATION PACKET ---`n"+$packet+"`n--- END INFORMATION PACKET ---"
$request=[ordered]@{model=$config.model;messages=@(@{role='system';content=$system},@{role='user';content=$user})}
$json=$request | ConvertTo-Json -Depth 10
[IO.File]::WriteAllText($requestPath,$json,[Text.UTF8Encoding]::new($false))
$secretFile=Join-Path $env:APPDATA 'Microsoft/UserSecrets/01058711-e286-4f69-9558-dc678f32599d/secrets.json'
$secret=Get-Content -LiteralPath $secretFile -Raw | ConvertFrom-Json
$key=$secret.OpenAI.ApiKey
if ([string]::IsNullOrWhiteSpace($key)) { throw 'Configured credential absent' }
$started=[DateTimeOffset]::UtcNow
try {
    $response=Invoke-RestMethod -Uri $config.endpoint -Method Post -ContentType 'application/json; charset=utf-8' -Headers @{Authorization=('Bearer '+$key)} -Body ([Text.Encoding]::UTF8.GetBytes($json)) -TimeoutSec 180
    [IO.File]::WriteAllText((Join-Path $run 'response.json'),($response | ConvertTo-Json -Depth 50),[Text.UTF8Encoding]::new($false))
    if ($response.model -ne $config.model) { throw 'Returned model mismatch; raw response retained' }
    if ($response.choices[0].finish_reason -ne 'stop') { throw 'Generation incomplete; raw response retained' }
    $article=$response.choices[0].message.content
    if ([string]::IsNullOrWhiteSpace($article)) { throw 'Empty article' }
    [IO.File]::WriteAllText((Join-Path $run 'article.md'),$article,[Text.UTF8Encoding]::new($false))
    [ordered]@{condition=$Condition;attempt=$Attempt;startedAt=$started.ToString('o');endedAt=[DateTimeOffset]::UtcNow.ToString('o');durationMs=([DateTimeOffset]::UtcNow-$started).TotalMilliseconds;configuredModel=$config.model;returnedModel=$response.model;responseId=$response.id;finishReason=$response.choices[0].finish_reason;usage=$response.usage;requestSha256=(Get-FileHash $requestPath).Hash;packetSha256=(Get-FileHash $packetPath).Hash;articleSha256=(Get-FileHash (Join-Path $run 'article.md')).Hash;status='generated; factual and participant review pending'} | ConvertTo-Json -Depth 12 | Set-Content (Join-Path $run 'metadata.json') -Encoding utf8
    Add-Content (Join-Path $root 'experiment-39.log') ("{0} {1} attempt {2}: completed; original and raw response preserved; factual review pending." -f [DateTimeOffset]::UtcNow.ToString('o'),$Condition,$Attempt)
    Write-Output "$Condition attempt $Attempt original generation saved."
} catch {
    [ordered]@{condition=$Condition;attempt=$Attempt;startedAt=$started.ToString('o');failedAt=[DateTimeOffset]::UtcNow.ToString('o');category=$_.Exception.GetType().Name;status='incomplete; inspect before retry'} | ConvertTo-Json | Set-Content (Join-Path $run 'failure.json') -Encoding utf8
    throw 'Model request incomplete; sanitized failure metadata saved'
} finally { Remove-Variable key,secret -ErrorAction SilentlyContinue }
