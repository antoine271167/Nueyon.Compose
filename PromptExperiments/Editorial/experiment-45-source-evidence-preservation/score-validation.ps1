param([string]$Phase='research')
$root=$PSScriptRoot
$repo=(Resolve-Path (Join-Path $root '../../..')).Path
$asm=[Reflection.Assembly]::LoadFrom((Join-Path $repo 'src/Nueyon.Compose.Application/bin/Debug/net10.0/Nueyon.Compose.Application.dll'))
$filter=$asm.GetType('Nueyon.Compose.Application.Agents.Synthesis.SynthesisResearchFilter').GetMethod('ExtractFactsAndUnknowns')
$rules=@{
 'topic-01'=@(
 'D1|E|IDecisionClient;GetDecisionAsync;provider','D2|E|closed|bounded|gesloten|predefined;probabil|kans','D3|E|experiment|MEAI001','D4|U|DecisionDefinition;DecisionResponse','D5|U|ticket;refund|terugbetal;urgenc|urgentie','D6|U|provider;refus|weiger','D7|U|chat;rule|regel|lookup','D8|U|Ollama;local|lokaal')
 'topic-02'=@(
 'A1|E|AppHost;running|draaiend|actief;Mermaid','A2|E|aspire describe --format mermaid','A3|E|GitHub;fenc|codeblock|codeblok','A4|U|>\s*resources\.mmd','A5|U|reference|referentie;traffic|verkeer|runtime','A6|U|snapshot|momentopname;--follow','A7|U|pull.request|PR;AppHost','A8|U|--include-hidden')
 'topic-03'=@(
 'C1|E|\.NET 10;SDK','C2|E|csproj;generat|genereer;compil','C3|E|dotnet run --file','C4|U|JSON;indent|ingesprongen|format|pretty','C5|U|dotnet run --file pretty\.cs -- fixture\.json','C6|U|JsonDocument\.Parse;File\.ReadAllText;JsonSerializer\.Serialize;WriteIndented','C7|U|benchmark|prestatie|performance','C8|U|working directory|werkdirectory|work directory|current directory|huidige map|werkmap')
 'topic-04'=@(
 'X1|E|C# 14;extension block|extensionblok;this','X2|E|\.NET 10;SDK','X3|E|static;non.nested|niet.genest|niet.geneste;non.generic|niet.generiek|niet.generieke;propert|eigenschap;method','X4|U|extension\s*\(string;IsBlank;Trimmed','X5|U|\.IsBlank;\.Trimmed\(','X6|U|namespace;precedence|voorrang|prioriteit','X7|U|instance;static;operator','X8|U|performance|prestatie|productiv')
 'topic-05'=@(
 'T1|E|TimeProvider;inject|constructor|pass|doorgeef;timer|clock|klok|time','T2|E|FakeTimeProvider;Microsoft\.Extensions\.TimeProvider\.Testing','T3|E|\.NET 8','T4|U|Advance;simulat|fake|gesimuleer','T5|U|CreateTimer;10|ten|tien;20|twenty|twintig;Count','T6|U|Dispose|Stop\(','T7|U|Task\.Delay','T8|U|benchmark|performance|prestatie')
 'topic-06'=@(
 'V1|E|Bind;validat','V2|E|ValidateOnStart;startup|start|opstart;first|eerste|runtime','V3|E|ValidateDataAnnotations;annotation','V4|U|RetryOptions;MaxRetries;20;10','V5|U|AddOptions;\.Bind;\.ValidateDataAnnotations;\.ValidateOnStart','V6|U|OptionsValidationException','V7|U|reload|herlaad|opnieuw','V8|U|connect|verbinding|connectiviteit|external|externe;benchmark|performance|prestatie')
}
$rows=@();$traces=@();$inventory=@();$unknown=@()
foreach($dir in Get-ChildItem (Join-Path $root 'validation') -Recurse -Directory|Where-Object Name -like 'run-*'){
 $topic=$dir.Parent.Name;$run=$dir.Name
 $source=Get-Content (Join-Path $root "frozen/$topic/source-bundle.md") -Raw
 $urls=@([regex]::Matches($source,'https?://[^\s"\)\]\\]+')|ForEach-Object Value|Sort-Object -Unique)
 foreach($stage in 'research','synthesis-input','synthesis','narrative','compose-input','article'){
  $path=switch($stage){'synthesis-input'{Join-Path $dir.FullName 'synthesis-input.json'} 'compose-input'{Join-Path $dir.FullName 'compose-input.json'} 'article'{Join-Path $dir.FullName 'article.md'} default{Join-Path $dir.FullName "$stage-output.json"}}
  if(!(Test-Path $path)){continue}
  $raw=Get-Content $path -Raw
  $c=switch($stage){'synthesis-input'{($raw|ConvertFrom-Json).research.content} 'compose-input'{($raw|ConvertFrom-Json).narrative.content} 'article'{$raw} default{($raw|ConvertFrom-Json).content}}
  $present=@($urls|Where-Object {$c.Contains($_)})
  foreach($u in $urls){$traces+=[pscustomobject]@{topic=$topic;run=$run;stage=$stage;url=$u;retained=$c.Contains($u)}}
  $actual=@([regex]::Matches($c,'https?://[^\s"\)\]\\;>,]+')|ForEach-Object {$_.Value.TrimEnd('.',':')}|Sort-Object -Unique)
  foreach($u in $actual){if($urls -notcontains $u){$unknown+=[pscustomobject]@{topic=$topic;run=$run;stage=$stage;url=$u}}}
  $e=0;$u=0;$et=0;$ut=0
  foreach($r in $rules[$topic]){
   $split=$r.Split('|',3);$id=$split[0];$class=$split[1];$patterns=$split[2].Split(';');$match=$true;foreach($p in $patterns){if($c -notmatch $p){$match=$false}}
   if($class -eq 'E'){$et++;if($match){$e++}}else{$ut++;if($match){$u++}}
   $inventory+=[pscustomobject]@{topic=$topic;run=$run;stage=$stage;id=$id;class=$class;lexicalMatch=$match}
  }
  $rows+=[pscustomobject]@{topic=$topic;run=$run;stage=$stage;essential=$e;essentialTotal=$et;useful=$u;usefulTotal=$ut;urls=$present.Count;urlsTotal=$urls.Count;words=($c -split '\s+').Count;codeBlockCount=([regex]::Matches($c,'(?m)^\s*```(csharp|cs|bash|sh|powershell|mermaid)\s*$')).Count}
 }
}
$rows|Export-Csv (Join-Path $root 'validation-coverage.csv') -NoTypeInformation
$inventory|Export-Csv (Join-Path $root 'validation-item-lexical-trace.csv') -NoTypeInformation
$traces|Export-Csv (Join-Path $root 'source-reference-trace.csv') -NoTypeInformation
$unknown|Export-Csv (Join-Path $root 'unexpected-url-review.csv') -NoTypeInformation
$(foreach($g in ($rows|Group-Object stage)){$x=$g.Group;[pscustomobject]@{stage=$g.Name;runs=$x.Count;essential=($x|Measure-Object essential -Sum).Sum;essentialTotal=($x|Measure-Object essentialTotal -Sum).Sum;useful=($x|Measure-Object useful -Sum).Sum;usefulTotal=($x|Measure-Object usefulTotal -Sum).Sum;urls=($x|Measure-Object urls -Sum).Sum;urlsTotal=($x|Measure-Object urlsTotal -Sum).Sum;codeBlocks=($x|Measure-Object codeBlockCount -Sum).Sum}})|Tee-Object -Variable totals|Format-Table -AutoSize
$totals|Export-Csv (Join-Path $root 'validation-aggregate.csv') -NoTypeInformation
