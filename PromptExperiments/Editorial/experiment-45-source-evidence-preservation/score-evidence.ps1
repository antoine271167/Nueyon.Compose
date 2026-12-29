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
$rows=@()
foreach($f in Get-ChildItem (Join-Path $root "runs/$Phase") -Recurse -Filter "$Phase-output.json"){
 $meta=Get-Content (Join-Path $f.DirectoryName 'metadata.json') -Raw|ConvertFrom-Json
 if(!$meta.valid){continue}
 $orig=(Get-Content $f.FullName -Raw|ConvertFrom-Json).content
 $c=if($Phase -eq 'research'){$filter.Invoke($null,@($orig))}else{$orig}
 if($Phase -eq 'research'){$idea=Get-Content (Join-Path $root "frozen/$($meta.topic)/selected-idea.json") -Raw|ConvertFrom-Json; @{research=@{content=$c};selectedIdea=$idea}|ConvertTo-Json -Depth 30|Set-Content (Join-Path $f.DirectoryName 'filtered-synthesis-input.json') -Encoding utf8}
 $src=Get-Content (Join-Path $root "frozen/$($meta.topic)/source-bundle.md") -Raw
 $urls=@([regex]::Matches($src,'https?://[^\s"\)\]\\]+')|ForEach-Object Value|Sort-Object -Unique)
 $ret=@($urls|Where-Object {$c.Contains($_)})
 $e=0;$u=0;$et=0;$ut=0
 $items=@(foreach($r in $rules[$meta.topic]) {
   $split=$r.Split('|',3);$id=$split[0];$class=$split[1];$patterns=$split[2].Split(';');$present=$true;foreach($p in $patterns){if($c -notmatch $p){$present=$false}}
   if($class -eq 'E'){$et++;if($present){$e++}}else{$ut++;if($present){$u++}}
   [pscustomobject]@{id=$id;class=$class;lexicalMatch=$present}
 })
 $items|Export-Csv (Join-Path $f.DirectoryName 'lexical-evidence-score.csv') -NoTypeInformation
 $rows+=[pscustomobject]@{topic=$meta.topic;variant=$meta.variant;repetition=$meta.repetition;essential=$e;essentialTotal=$et;useful=$u;usefulTotal=$ut;urls=$ret.Count;urlsTotal=$urls.Count;words=($c -split '\s+').Count;missing=(@($items|Where-Object {!$_.lexicalMatch}|ForEach-Object id) -join ',');path=$f.FullName.Substring($root.Length+1)}
}
$rows|Export-Csv (Join-Path $root "$Phase-lexical-scores.csv") -NoTypeInformation
$rows|Sort-Object topic,variant,repetition|Format-Table -AutoSize
$(foreach($g in ($rows|Group-Object variant)){$x=$g.Group;[pscustomobject]@{variant=$g.Name;runs=$x.Count;essential=($x|Measure-Object essential -Sum).Sum;essentialTotal=($x|Measure-Object essentialTotal -Sum).Sum;useful=($x|Measure-Object useful -Sum).Sum;usefulTotal=($x|Measure-Object usefulTotal -Sum).Sum;urls=($x|Measure-Object urls -Sum).Sum;urlsTotal=($x|Measure-Object urlsTotal -Sum).Sum;words=($x|Measure-Object words -Sum).Sum}})|Format-Table -AutoSize

