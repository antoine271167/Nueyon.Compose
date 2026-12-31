param([switch]$Probe,[int]$Throttle=4)
$root=$PSScriptRoot;$repo=(Resolve-Path (Join-Path $root '../../..')).Path
$dll=Join-Path $repo 'src/Nueyon.Compose.Host.Console/bin/Debug/net10.0/Nueyon.Compose.Host.Console.dll'
$jobs=@(foreach($topic in 'topic-01','topic-02','topic-05','topic-06'){foreach($variant in 'baseline','candidate'){foreach($rep in 1..2){[pscustomobject]@{topic=$topic;variant=$variant;rep=$rep}}}})
if($Probe){$jobs=@($jobs[0])}else{$jobs=@($jobs|Where-Object{!($_.topic -eq 'topic-01' -and $_.variant -eq 'baseline' -and $_.rep -eq 1)})}
$jobs|ForEach-Object -ThrottleLimit $Throttle -Parallel {
 $root=$using:root;$repo=$using:repo;$dll=$using:dll;$j=$_
 Set-Location $repo
 $env:DOTNET_CLI_HOME='C:\workspace\nc46-dotnet';$env:DOTNET_CLI_TELEMETRY_OPTOUT='1'
 $p=Join-Path $root "prompts/$($j.variant)"
 $out=Join-Path $root "runs/$($j.topic)/$($j.variant)/run-$('{0:d3}' -f $j.rep)"
 New-Item -ItemType Directory -Force $out|Out-Null
 $inputFile=Join-Path $out 'compose-input.json';$outputFile=Join-Path $out 'compose-output.json';$log=Join-Path $out 'execution.log'
 Copy-Item (Join-Path $root "frozen/$($j.topic)/compose-input.json") $inputFile
 $start=[DateTimeOffset]::UtcNow;$sw=[Diagnostics.Stopwatch]::StartNew()
 & dotnet $dll run compose --input $inputFile --output $outputFile --prompts $p 2>&1 | Out-File $log -Encoding utf8
 $ec=$LASTEXITCODE;$sw.Stop();$valid=$false
 if($ec -eq 0 -and (Test-Path $outputFile)){try{$obj=Get-Content $outputFile -Raw|ConvertFrom-Json;$valid=![string]::IsNullOrWhiteSpace($obj.content);if($valid){[IO.File]::WriteAllText((Join-Path $out 'article.md'),$obj.content,[Text.UTF8Encoding]::new($false))}}catch{}}
 [ordered]@{topic=$j.topic;condition=$j.variant;repetition=$j.rep;configuredModel='gpt-6-luna';runtime='production CLI/MAF';providerReturnedModel=$null;tokenUsage=$null;startUtc=$start.ToString('o');elapsedMs=$sw.ElapsedMilliseconds;exitCode=$ec;valid=$valid;runnerRetries=0;inputSha256=(Get-FileHash $inputFile).Hash;outputSha256=if(Test-Path $outputFile){(Get-FileHash $outputFile).Hash}else{$null};prompts=@(Get-ChildItem (Join-Path $p 'Compose') -Filter '*.prompt.md'|ForEach-Object{@{name=$_.Name;sha256=(Get-FileHash $_.FullName).Hash}})}|ConvertTo-Json -Depth 10|Set-Content (Join-Path $out 'metadata.json') -Encoding utf8
 Write-Output "Compose run completed: exit=$ec valid=$valid elapsedMs=$($sw.ElapsedMilliseconds)"
}
