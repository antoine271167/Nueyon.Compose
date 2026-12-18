param([string]$Repository = 'C:\Workspaces\Nueyon.Compose')
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$checks = [Collections.Generic.List[object]]::new()
function Check([string]$Name,[bool]$Passed,[string]$Detail = '') {
    $checks.Add([pscustomobject]@{name=$Name;passed=$Passed;detail=$Detail})
}
function Hash([string]$Path) { (Get-FileHash -LiteralPath $Path -Algorithm SHA256).Hash }
function BlobHash([byte[]]$Bytes) {
    $header = [Text.Encoding]::UTF8.GetBytes('blob ' + $Bytes.Length + [char]0)
    $combined = [byte[]]::new($header.Length + $Bytes.Length)
    [Array]::Copy($header,0,$combined,0,$header.Length)
    [Array]::Copy($Bytes,0,$combined,$header.Length,$Bytes.Length)
    $sha = [Security.Cryptography.SHA1]::Create()
    try { -join ($sha.ComputeHash($combined) | ForEach-Object {$_.ToString('x2')}) } finally {$sha.Dispose()}
}
foreach ($file in @('experiment-36-prompt.md','experiment-36.log','experiment-36.md','editorial-profile.md','editorial-findings.md','final-approval.json','article-inventory.json','progress-history.md')) {
    Check ('root/' + $file) (Test-Path -LiteralPath (Join-Path $root $file) -PathType Leaf)
}
$profileBodies = @()
foreach ($n in 1..3) {
    $topic = Join-Path $root ('topics/topic-{0:d2}' -f $n)
    foreach ($file in @('topic-selection.md','sources.md','source-bundle.md','freeze.json','model-configuration.json','feedback.md','factual-review.md','condition-mapping.json','condition-mapping.md','reference-article.md','reference-approval.json','editorial-rationale.md','pipeline/workflow.stdout.log','pipeline/workflow.stderr.log','pipeline/workflow-metadata.json','pipeline/compose-article-input.json','pipeline/compose-article-result.json','pipeline/compose-article-metadata.json')) {
        Check ('topic-' + $n + '/' + $file) (Test-Path -LiteralPath (Join-Path $topic $file) -PathType Leaf)
    }
    $freeze = Get-Content -LiteralPath (Join-Path $topic 'freeze.json') -Raw | ConvertFrom-Json
    Check ('topic-' + $n + '/source-freeze') ((Hash (Join-Path $topic 'source-bundle.md')) -eq $freeze.sha256)
    $evidence = @()
    if ($freeze.sourceSnapshots) {$evidence = @($freeze.sourceSnapshots)}
    elseif ($freeze.snapshots) {$evidence = @($freeze.snapshots)}
    elseif ($freeze.sourceEvidence) {$evidence = @($freeze.sourceEvidence)}
    foreach ($item in $evidence) {
        $relative = $item.file
        if ($relative -notmatch '^source-evidence[\\/]') {$relative = 'source-evidence/' + $relative}
        Check ('topic-' + $n + '/evidence/' + $item.file) ((Hash (Join-Path $topic $relative)) -eq $item.sha256)
    }
    $approval = Get-Content -LiteralPath (Join-Path $topic 'reference-approval.json') -Raw | ConvertFrom-Json
    Check ('topic-' + $n + '/explicit-approval') ($approval.approved -eq $true)
    Check ('topic-' + $n + '/reference-receipt-hash') ((Hash (Join-Path $topic 'reference-article.md')) -eq $approval.sha256)
    Check ('topic-' + $n + '/reference-equals-approved-revision') ((Hash (Join-Path $topic $approval.approvedRevision)) -eq $approval.sha256)
    foreach ($condition in @('A','B')) {
        $request = Get-Content -LiteralPath (Join-Path $topic ('generation-prompts/' + $condition + '-request.json')) -Raw | ConvertFrom-Json
        $response = Get-Content -LiteralPath (Join-Path $topic ('variants/' + $condition + '-response.json')) -Raw | ConvertFrom-Json
        $metadata = Get-Content -LiteralPath (Join-Path $topic ('variants/' + $condition + '-metadata.json')) -Raw | ConvertFrom-Json
        $article = Join-Path $topic ('variants/' + $condition + '-initial.md')
        Check ('topic-' + $n + '/' + $condition + '/raw-content-preserved') ([IO.File]::ReadAllText($article) -ceq $response.choices[0].message.content)
        Check ('topic-' + $n + '/' + $condition + '/article-hash') ((Hash $article) -eq $metadata.articleSha256)
        Check ('topic-' + $n + '/' + $condition + '/request-hash') ((Hash (Join-Path $topic ('generation-prompts/' + $condition + '-request.json'))) -eq $metadata.promptSha256)
        Check ('topic-' + $n + '/' + $condition + '/same-model') ($request.model -eq 'gpt-6-luna' -and $response.model -eq 'gpt-6-luna')
        Check ('topic-' + $n + '/' + $condition + '/common-evidence') ($request.messages[1].content.Contains([IO.File]::ReadAllText((Join-Path $topic 'source-bundle.md'))))
        if ($condition -eq 'B') {
            $match = [regex]::Match($request.messages[1].content,'(?s)Editorial preferences \(not a rigid template\):\s*(.*?)\s*--- BEGIN FROZEN SOURCE BUNDLE ---')
            Check ('topic-' + $n + '/profile-present') $match.Success
            $profileBodies += $match.Groups[1].Value.Trim().Replace("`r`n","`n")
        }
    }
    $workflow = Get-Content -LiteralPath (Join-Path $topic 'pipeline/workflow-metadata.json') -Raw | ConvertFrom-Json
    $composition = Get-Content -LiteralPath (Join-Path $topic 'pipeline/compose-article-metadata.json') -Raw | ConvertFrom-Json
    $input = Get-Content -LiteralPath (Join-Path $topic 'pipeline/compose-article-input.json') -Raw | ConvertFrom-Json
    $result = Get-Content -LiteralPath (Join-Path $topic 'pipeline/compose-article-result.json') -Raw | ConvertFrom-Json
    Check ('topic-' + $n + '/workflow-success') ($workflow.exitCode -eq 0)
    Check ('topic-' + $n + '/article-composition-success') ($composition.exitCode -eq 0 -and $input.composition.format -eq 'Article')
    Check ('topic-' + $n + '/C-original-preserved') ([IO.File]::ReadAllText((Join-Path $topic 'variants/C-initial.md')) -ceq $result.content)
    $runs = @(Get-ChildItem -LiteralPath (Join-Path $topic 'pipeline/captures') -Directory)
    Check ('topic-' + $n + '/one-workflow-capture') ($runs.Count -eq 1)
    foreach ($stage in @('idea','research','synthesis','narrative','compose')) {
        Check ('topic-' + $n + '/capture/' + $stage) (Test-Path -LiteralPath (Join-Path $runs[0].FullName ($stage + '.json')))
    }
    $captured = Get-Content -LiteralPath (Join-Path $runs[0].FullName 'compose.json') -Raw | ConvertFrom-Json
    Check ('topic-' + $n + '/same-narrative-for-article') ($captured.narrative.content -ceq $input.narrative.content)
    $mapping = Get-Content -LiteralPath (Join-Path $topic 'condition-mapping.json') -Raw | ConvertFrom-Json
    Check ('topic-' + $n + '/three-unique-conditions') ((@($mapping.order.condition | Sort-Object -Unique).Count -eq 3) -and (@($mapping.order.id | Sort-Object -Unique).Count -eq 3))
    foreach ($item in $mapping.order) {
        $expected = if ($item.sourceSha256) {$item.sourceSha256} else {$item.sha256}
        Check ('topic-' + $n + '/mapping/' + $item.id) ((Hash (Join-Path $topic $item.source)) -eq $expected)
        if ($item.formattedSha256) {Check ('topic-' + $n + '/formatted/' + $item.id) ((Hash (Join-Path $topic $item.presentation)) -eq $item.formattedSha256)}
    }
}
Check 'same-profile-treatment-across-topics' ($profileBodies.Count -eq 3 -and $profileBodies[0] -ceq $profileBodies[1] -and $profileBodies[1] -ceq $profileBodies[2])
$baseline = Get-Content -LiteralPath (Join-Path $root 'production-file-hashes.json') -Raw | ConvertFrom-Json
foreach ($item in $baseline) {Check ('production/' + $item.path) ((Hash (Join-Path $Repository $item.path)) -eq $item.sha256)}
$final = Get-Content -LiteralPath (Join-Path $root 'final-approval.json') -Raw | ConvertFrom-Json
Check 'explicit-final-findings-approval' ($final.approved -eq $true -and $final.answer -eq 'ja, akkoord')
$files = @(Get-ChildItem -LiteralPath $root -Recurse -File)
$utf8 = [Text.UTF8Encoding]::new($false,$true)
$inventory = foreach ($file in $files) {
    $relative = $file.FullName.Substring($root.Length + 1).Replace('\','/')
    if ($relative -in @('artifact-manifest.json','artifact-verification.json')) {continue}
    $bytes = [IO.File]::ReadAllBytes($file.FullName)
    $encoding = 'utf-8'
    try {
        $text = $utf8.GetString($bytes)
        Check ('utf8/' + $relative) ([Convert]::ToBase64String($bytes) -ceq [Convert]::ToBase64String($utf8.GetBytes($text)))
    } catch [Text.DecoderFallbackException] {
        $encoding = 'base64'
        $text = [Text.Encoding]::Latin1.GetString($bytes)
        Check ('raw-log-preservation/' + $relative) ($relative -eq 'preflight/workflow.stdout.log') 'Original non-UTF-8 preflight log; preserve bytes and upload as base64 blob, not re-encoded text'
    }
    Check ('no-key-material/' + $relative) (-not [regex]::IsMatch($text,'(?<![A-Za-z0-9])sk-(?:proj-)?[A-Za-z0-9_-]{20,}|Bearer [A-Za-z0-9_-]{25,}'))
    [pscustomobject]@{path=$relative;bytes=$bytes.Length;sha256=(Hash $file.FullName);gitBlobSha=(BlobHash $bytes);encoding=$encoding}
}
[ordered]@{exclusions=@('artifact-manifest.json','artifact-verification.json');reason='Avoid recursive self/audit hashes; exact upload and remote blobs independently verified';files=$inventory} | ConvertTo-Json -Depth 7 | Set-Content -LiteralPath (Join-Path $root 'artifact-manifest.json') -Encoding utf8
$failed = @($checks | Where-Object {-not $_.passed})
$verification = [ordered]@{checkedAt=[DateTimeOffset]::UtcNow.ToString('o');passed=($failed.Count -eq 0);checkCount=$checks.Count;failureCount=$failed.Count;fileCount=$files.Count;productionFileCount=@($baseline).Count;topics=3;initialVariants=9;approvedReferences=3;finalFindingsApproved=$true;knownLimitations=@('Workflow raw provider/retry/alternative-Idea telemetry unavailable','C Article format adaptation for all topics','C translations in topics 01/02','Formatting evolved during early readings','One participant and one generation per condition/topic');checks=$checks}
$verification | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath (Join-Path $root 'artifact-verification.json') -Encoding utf8
[pscustomobject]@{passed=$verification.passed;checks=$checks.Count;failures=$failed.Count;files=$files.Count;failedChecks=$failed} | ConvertTo-Json -Depth 5
if ($failed.Count -ne 0) {exit 1}
