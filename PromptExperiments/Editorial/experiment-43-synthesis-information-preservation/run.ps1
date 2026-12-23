param([int]$ThrottleLimit=4)
$ErrorActionPreference='Stop'
$root=$PSScriptRoot
$repo=(Resolve-Path (Join-Path $root '../../..')).Path
Set-Location $repo
$env:DOTNET_CLI_TELEMETRY_OPTOUT='1'
$env:DOTNET_CLI_HOME=Join-Path $repo '.cli-home'
$hostDll=Join-Path $repo 'src/Nueyon.Compose.Host.Console/bin/Debug/net10.0/Nueyon.Compose.Host.Console.dll'
foreach($manifest in 'prompt-freeze.json','input-freeze.json'){
  foreach($entry in (Get-Content (Join-Path $root $manifest) -Raw | ConvertFrom-Json)){
    if((Get-FileHash (Join-Path $root $entry.path)).Hash -ne $entry.sha256){throw "Freeze mismatch: $($entry.path)"}
  }
}
$jobs=@(foreach($rep in 1,2){foreach($n in 1..4){foreach($variant in 'baseline','candidate'){[pscustomobject]@{topic=('topic-{0:d2}' -f $n);variant=$variant;run=('run-{0:d3}' -f $rep)}}}})
$jobs|ForEach-Object -ThrottleLimit $ThrottleLimit -Parallel {
  $ErrorActionPreference='Stop'
  $j=$_
  $root=$using:root
  $repo=$using:repo
  $hostDll=$using:hostDll
  Set-Location $repo
  $d=Join-Path $root "topics/$($j.topic)/$($j.variant)/$($j.run)"
  $prompts=Join-Path $root "prompts/$($j.variant)"
  New-Item -ItemType Directory -Force $d|Out-Null
  $id="$($j.topic) $($j.variant) $($j.run)"
  $utf8=[Text.UTF8Encoding]::new($false)
  function Write-Json($path,$value){[IO.File]::WriteAllText($path,($value|ConvertTo-Json -Depth 30)+"`n",$utf8)}
  function Call-Stage($stage){
    $inputFile=Join-Path $d "$stage-input.json"
    $outputFile=Join-Path $d "$stage-output.json"
    $metaFile=Join-Path $d "$stage-metadata.json"
    if(Test-Path $outputFile){if(!(Test-Path $metaFile)){throw "Existing output without metadata: $id $stage"};return (Get-Content $outputFile -Raw|ConvertFrom-Json)}
    $start=[DateTimeOffset]::UtcNow
    $sw=[Diagnostics.Stopwatch]::StartNew()
    $log=Join-Path $d "$stage-execution.log"
    & dotnet $hostDll run $stage --input $inputFile --output $outputFile --prompts $prompts 2>&1 | Out-File $log -Encoding utf8
    $ec=$LASTEXITCODE
    $sw.Stop()
    $agent=$stage.Substring(0,1).ToUpper()+$stage.Substring(1)
    $hashes=@(Get-ChildItem (Join-Path $prompts $agent) -Filter '*.prompt.md' | ForEach-Object{[pscustomobject]@{name=$_.Name;sha256=(Get-FileHash $_.FullName).Hash}})
    $valid=$false
    $parsed=$null
    if($ec -eq 0 -and (Test-Path $outputFile)){
      try{$parsed=Get-Content $outputFile -Raw|ConvertFrom-Json; $valid=($parsed.content -is [string] -and ![string]::IsNullOrWhiteSpace($parsed.content))}catch{}
    }
    $outputHash=if(Test-Path $outputFile){(Get-FileHash $outputFile).Hash}else{$null}
    Write-Json $metaFile ([ordered]@{topic=$j.topic;variant=$j.variant;repetition=$j.run;stage=$stage;runtime='production CLI/MAF';configuredModel='gpt-6-luna';providerReturnedModel=$null;tokenUsage=$null;startUtc=$start.ToString('o');elapsedMs=$sw.ElapsedMilliseconds;exitCode=$ec;valid=$valid;runnerRetries=0;inputSha256=(Get-FileHash $inputFile).Hash;outputSha256=$outputHash;prompts=$hashes})
    if(!$valid){throw "$id $stage failed, exit=$ec; inspect $log"}
    Write-Host "$id $stage completed in $($sw.ElapsedMilliseconds) ms"
    return $parsed
  }
  try{
    $sIn=Join-Path $d 'synthesis-input.json'
    if(!(Test-Path $sIn)){Copy-Item (Join-Path $root "frozen/$($j.topic)/synthesis-input.json") $sIn}
    $f=Get-Content $sIn -Raw|ConvertFrom-Json
    $s=Call-Stage 'synthesis'
    $nIn=Join-Path $d 'narrative-input.json'
    if(!(Test-Path $nIn)){Write-Json $nIn @{selectedIdea=$f.selectedIdea;synthesis=$s}}
    $n=Call-Stage 'narrative'
    $cIn=Join-Path $d 'compose-input.json'
    if(!(Test-Path $cIn)){Write-Json $cIn @{narrative=$n;composition=@{format='Article'}}}
    $c=Call-Stage 'compose'
    [IO.File]::WriteAllText((Join-Path $d 'article.md'),$c.content,$utf8)
    Write-Host "COMPLETE $id"
  }catch{Write-Host "FAILED $id : $($_.Exception.Message)"; $_.Exception.Message|Set-Content (Join-Path $d 'failure.txt') -Encoding utf8}
}
$meta=@(Get-ChildItem (Join-Path $root 'topics') -Recurse -Filter '*-metadata.json' | ForEach-Object{Get-Content $_.FullName -Raw|ConvertFrom-Json})
$meta|ConvertTo-Json -Depth 30|Set-Content (Join-Path $root 'execution-manifest.json') -Encoding utf8
$articles=@(Get-ChildItem (Join-Path $root 'topics') -Recurse -Filter 'article.md')
Write-Host "Stage metadata: $($meta.Count); valid: $(@($meta|Where-Object valid).Count); articles: $($articles.Count)"
if($articles.Count -ne 16 -or @($meta|Where-Object valid).Count -ne 48){exit 1}

