$ErrorActionPreference='Stop'
$root=$PSScriptRoot
$utf=[Text.UTF8Encoding]::new($false)
function Write-Text($path,$value) { [IO.File]::WriteAllText($path,$value,$utf) }
function Write-Json($path,$value) { Write-Text $path ($value | ConvertTo-Json -Depth 40) }
foreach ($f in (Get-Content "$root/prompt-freeze.json" -Raw | ConvertFrom-Json)) {
 if ((Get-FileHash (Join-Path $root $f.path)).Hash -ne $f.sha256) { throw 'Prompt freeze mismatch' }
}
foreach ($f in (Get-Content "$root/input-freeze.json" -Raw | ConvertFrom-Json)) {
 if ((Get-FileHash "$root/topics/$($f.topic)/input/$($f.run).json").Hash -ne $f.jsonSha256 -or (Get-FileHash "$root/topics/$($f.topic)/input/$($f.run).md").Hash -ne $f.contentSha256) { throw 'Input freeze mismatch' }
}
$config=Get-Content "$root/model-configuration.json" -Raw | ConvertFrom-Json
$secretFile=Join-Path $env:APPDATA 'Microsoft/UserSecrets/01058711-e286-4f69-9558-dc678f32599d/secrets.json'
$secret=Get-Content -LiteralPath $secretFile -Raw | ConvertFrom-Json
$key=$secret.OpenAI.ApiKey
if ([string]::IsNullOrWhiteSpace($key)) { throw 'Credential absent' }
$baseline=[IO.File]::ReadAllText("$root/prompts/baseline/Compose.system.prompt.md")
$baselineUser=[IO.File]::ReadAllText("$root/prompts/baseline/Compose.article.user.prompt.md")
$candidate=[IO.File]::ReadAllText("$root/prompts/candidate/writer-prompt.md")
$schema=@{type='json_schema';json_schema=@{name='ComposeResult';strict=$true;schema=@{type='object';properties=@{content=@{type='string'}};required=@('content');additionalProperties=$false}}}
try {
 foreach ($rep in 1..2) {
  foreach ($n in 1..3) {
   $topic='topic-{0:d2}' -f $n
   $run='run-{0:d3}' -f $rep
   $narrative=[IO.File]::ReadAllText("$root/topics/$topic/input/$run.md")
   $order=if (($n+$rep)%2 -eq 0) { @('baseline','candidate') } else { @('candidate','baseline') }
   foreach ($condition in $order) {
    $dir="$root/topics/$topic/$condition/$run"
    if (Test-Path "$dir/metadata.json") { Write-Output "Already complete $topic $condition $run"; continue }
    if (Test-Path "$dir/request.json") { throw 'Incomplete prior request; inspect before retry' }
    New-Item -ItemType Directory -Force $dir | Out-Null
    $system=if ($condition -eq 'baseline') { $baseline } else { $candidate }
    $user=if ($condition -eq 'baseline') { $baselineUser.Replace('{{Format}}','Article').Replace('{{NarrativeContent}}',$narrative) } else { "Narrative input:`r`n`r`n--- BEGIN NARRATIVE ---`r`n$narrative`r`n--- END NARRATIVE ---" }
    $request=[ordered]@{model=$config.model;messages=@(@{role='system';content=$system},@{role='user';content=$user});response_format=$schema}
    $json=$request | ConvertTo-Json -Depth 40
    Write-Text "$dir/request.json" $json
    $start=[DateTimeOffset]::UtcNow
    try {
     $raw=Invoke-WebRequest -Uri $config.endpoint -Method Post -ContentType 'application/json; charset=utf-8' -Headers @{Authorization=('Bearer '+$key)} -Body ([Text.Encoding]::UTF8.GetBytes($json)) -TimeoutSec 180
     Write-Text "$dir/response.json" $raw.Content
     $response=$raw.Content | ConvertFrom-Json
     if ($response.model -ne $config.model -or $response.choices[0].finish_reason -ne 'stop') { throw 'Unexpected model or finish reason' }
     $article=($response.choices[0].message.content | ConvertFrom-Json).content
     if ([string]::IsNullOrWhiteSpace($article)) { throw 'Empty article' }
     Write-Text "$dir/article.md" $article
     Write-Json "$dir/metadata.json" ([ordered]@{topic=$topic;condition=$condition;repetition=$rep;startedAt=$start.ToString('o');endedAt=[DateTimeOffset]::UtcNow.ToString('o');durationMs=([DateTimeOffset]::UtcNow-$start).TotalMilliseconds;configuredModel=$config.model;returnedModel=$response.model;responseId=$response.id;finishReason=$response.choices[0].finish_reason;usage=$response.usage;requestSha256=(Get-FileHash "$dir/request.json").Hash;articleSha256=(Get-FileHash "$dir/article.md").Hash;retries=0})
     Add-Content "$root/experiment-40.log" "$([DateTimeOffset]::UtcNow.ToString('o')) $topic $condition $run completed."
     Write-Output "$topic $condition $run completed"
    } catch {
     Write-Json "$dir/failure.json" @{startedAt=$start.ToString('o');failedAt=[DateTimeOffset]::UtcNow.ToString('o');category=$_.Exception.GetType().Name;status='incomplete'}
     throw 'Generation failed; sanitized metadata saved'
    }
   }
  }
 }
} finally { Remove-Variable key,secret -ErrorAction SilentlyContinue }
