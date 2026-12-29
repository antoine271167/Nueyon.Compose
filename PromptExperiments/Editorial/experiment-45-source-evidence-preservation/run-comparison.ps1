param([string]$Phase='research',[int]$Throttle=6)
$ErrorActionPreference='Stop'
$root=$PSScriptRoot
$repo=(Resolve-Path (Join-Path $root '../../..')).Path
$hostDll=Join-Path $repo 'src/Nueyon.Compose.Host.Console/bin/Debug/net10.0/Nueyon.Compose.Host.Console.dll'
$jobs=@(foreach($n in 1..6){foreach($v in 'baseline','candidate'){foreach($rep in 1..2){[pscustomobject]@{topic=('topic-{0:d2}' -f $n);variant=$v;repetition=('run-{0:d3}' -f $rep)}}}})
$jobs|ForEach-Object -ThrottleLimit $Throttle -Parallel {
  $j=$_; $root=$using:root; $repo=$using:repo; $dll=$using:hostDll; $phase=$using:Phase
  Set-Location $repo
  $env:DOTNET_CLI_TELEMETRY_OPTOUT='1'
  $out=Join-Path $root "runs/$phase/$($j.topic)/$($j.variant)/$($j.repetition)"
  New-Item -ItemType Directory -Force $out|Out-Null
  $prompts=Join-Path $root "prompts-$phase-$($j.variant)"
  $inputFile=Join-Path $out "$phase-input.json"
  $outputFile=Join-Path $out "$phase-output.json"
  $log=Join-Path $out "$phase-execution.log"
  if($phase -eq 'research'){Copy-Item (Join-Path $root "frozen/$($j.topic)/research-input.json") $inputFile -Force}
  else{Copy-Item (Join-Path $root "selected-research/$($j.topic)/synthesis-input.json") $inputFile -Force}
  $start=[DateTimeOffset]::UtcNow
  $sw=[Diagnostics.Stopwatch]::StartNew()
  & dotnet $dll run $phase --input $inputFile --output $outputFile --prompts $prompts 2>&1 | Out-File $log -Encoding utf8
  $ec=$LASTEXITCODE
  $sw.Stop()
  $valid=$false
  if($ec -eq 0 -and (Test-Path $outputFile)){try{$valid=![string]::IsNullOrWhiteSpace((Get-Content $outputFile -Raw|ConvertFrom-Json).content)}catch{}}
  $agent=$phase.Substring(0,1).ToUpper()+$phase.Substring(1)
  $meta=[ordered]@{phase=$phase;topic=$j.topic;variant=$j.variant;repetition=$j.repetition;configuredModel='gpt-6-luna';runtime='production CLI/MAF standalone agent';providerReturnedModel=$null;tokenUsage=$null;startUtc=$start.ToString('o');elapsedMs=$sw.ElapsedMilliseconds;exitCode=$ec;valid=$valid;runnerRetries=0;inputSha256=(Get-FileHash $inputFile).Hash;outputSha256=if(Test-Path $outputFile){(Get-FileHash $outputFile).Hash}else{$null};prompts=@(Get-ChildItem (Join-Path $prompts $agent) -Filter '*.prompt.md'|ForEach-Object{@{name=$_.Name;sha256=(Get-FileHash $_.FullName).Hash}})}
  $meta|ConvertTo-Json -Depth 15|Set-Content (Join-Path $out 'metadata.json') -Encoding utf8
  Write-Output "$phase $($j.topic) $($j.variant) $($j.repetition) exit=$ec valid=$valid ms=$($sw.ElapsedMilliseconds)"
}
