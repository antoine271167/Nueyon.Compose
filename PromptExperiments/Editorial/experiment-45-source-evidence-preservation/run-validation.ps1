param([int]$Throttle=6)
$root=$PSScriptRoot;$repo=(Resolve-Path (Join-Path $root '../../..')).Path
$hostDll=Join-Path $repo 'src/Nueyon.Compose.Host.Console/bin/Debug/net10.0/Nueyon.Compose.Host.Console.dll'
$jobs=@(foreach($n in 1..6){foreach($rep in 1..2){[pscustomobject]@{topic=('topic-{0:d2}' -f $n);repetition=('run-{0:d3}' -f $rep)}}})
$jobs|ForEach-Object -ThrottleLimit $Throttle -Parallel {
 $root=$using:root;$repo=$using:repo;$dll=$using:hostDll;$j=$_
 Set-Location $repo
 $env:DOTNET_CLI_TELEMETRY_OPTOUT='1'
 $prompts=Join-Path $root 'prompts-selected'
 $out=Join-Path $root "validation/$($j.topic)/$($j.repetition)"
 New-Item -ItemType Directory -Force $out|Out-Null
 function J($path,$obj){$obj|ConvertTo-Json -Depth 40|Set-Content $path -Encoding utf8}
 function Stage($stage){
   $inputFile=Join-Path $out "$stage-input.json";$outputFile=Join-Path $out "$stage-output.json";$log=Join-Path $out "$stage-execution.log"
   $start=[DateTimeOffset]::UtcNow;$sw=[Diagnostics.Stopwatch]::StartNew()
   & dotnet $dll run $stage --input $inputFile --output $outputFile --prompts $prompts 2>&1|Out-File $log -Encoding utf8
   $ec=$LASTEXITCODE;$sw.Stop();$valid=$false;$obj=$null
   if($ec -eq 0 -and (Test-Path $outputFile)){try{$obj=Get-Content $outputFile -Raw|ConvertFrom-Json;$valid=![string]::IsNullOrWhiteSpace($obj.content)}catch{}}
   $agent=$stage.Substring(0,1).ToUpper()+$stage.Substring(1)
   J (Join-Path $out "$stage-metadata.json") ([ordered]@{phase='validation';topic=$j.topic;repetition=$j.repetition;stage=$stage;configuredModel='gpt-6-luna';runtime='production CLI/MAF standalone agent with production filter';providerReturnedModel=$null;tokenUsage=$null;startUtc=$start.ToString('o');elapsedMs=$sw.ElapsedMilliseconds;exitCode=$ec;valid=$valid;runnerRetries=0;inputSha256=(Get-FileHash $inputFile).Hash;outputSha256=if(Test-Path $outputFile){(Get-FileHash $outputFile).Hash}else{$null};prompts=@(Get-ChildItem (Join-Path $prompts $agent) -Filter '*.prompt.md'|ForEach-Object{@{name=$_.Name;sha256=(Get-FileHash $_.FullName).Hash}})})
   Write-Host "validation $($j.topic) $($j.repetition) $stage exit=$ec valid=$valid ms=$($sw.ElapsedMilliseconds)"
   if(!$valid){throw "$stage failed, $ec"}
   return $obj
 }
 try{
  Copy-Item (Join-Path $root "frozen/$($j.topic)/research-input.json") (Join-Path $out 'research-input.json')
  $idea=Get-Content (Join-Path $root "frozen/$($j.topic)/selected-idea.json") -Raw|ConvertFrom-Json
  $r=Stage research
  $asm=[Reflection.Assembly]::LoadFrom((Join-Path $repo 'src/Nueyon.Compose.Application/bin/Debug/net10.0/Nueyon.Compose.Application.dll'))
  $filter=$asm.GetType('Nueyon.Compose.Application.Agents.Synthesis.SynthesisResearchFilter').GetMethod('ExtractFactsAndUnknowns')
  $filtered=$filter.Invoke($null,@($r.content))
  J (Join-Path $out 'synthesis-input.json') @{research=@{content=$filtered};selectedIdea=$idea}
  $s=Stage synthesis
  J (Join-Path $out 'narrative-input.json') @{synthesis=$s;selectedIdea=$idea}
  $n=Stage narrative
  J (Join-Path $out 'compose-input.json') @{narrative=$n;composition=@{format='Article'}}
  $c=Stage compose
  Set-Content (Join-Path $out 'article.md') $c.content -Encoding utf8
 }catch{Set-Content (Join-Path $out 'failure.txt') $_.Exception.Message -Encoding utf8;Write-Host "FAILED $($j.topic) $($j.repetition) : $($_.Exception.Message)"}
}
