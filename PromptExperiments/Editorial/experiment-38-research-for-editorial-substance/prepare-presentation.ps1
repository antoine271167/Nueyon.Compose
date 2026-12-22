$ErrorActionPreference='Stop'
$root=$PSScriptRoot
$translations=@{}
$translations['topic-01/baseline']=@'
# IDecisionClient: getypeerde vragen met vastgelegde antwoorden

IDecisionClient is een getypeerde .NET-abstractie om een model afgebakende vragen te stellen. Het is een gedeelde interface voor aanroepen naar het model van een provider, geen model op zichzelf. De typen beschrijven de vraag en ontvangen een getypeerd antwoord, terwijl implementaties de interface aan een provider koppelen.

De interface is ontworpen voor vragen met vooraf vastgelegde antwoordruimten, zoals binaire keuzes, meerdere opties of geordende schalen. In deze opzet vertegenwoordigen de getypeerde definities de vraag en vertegenwoordigt het getypeerde antwoord het resultaat.

Dat gebruik verschilt van vrij schrijven of samenvatten, waarvoor Microsoft naar chatmodellen verwijst. Een applicatie kan beide soorten taken combineren: afgebakende vragen via de decision-interface en open generatie via chatmodellen.
'@
$translations['topic-01/candidate']=@'
# `IDecisionClient`: een gerichte interface voor afgebakende vragen

`IDecisionClient` is een experimentele .NET-abstractie om het model van een provider vragen te stellen waarvan de antwoorden vooraf zijn vastgelegd. Het is een interface waarmee een applicatie een model aanroept, geen model op zichzelf of een autonome beslisser.

Ontwikkelaars kunnen vragen en getypeerde antwoorden definiëren, waaronder binaire keuzes, meerkeuzeopties en geordende schalen. Aan de mogelijke antwoorden zijn kansen verbonden; die moeten niet worden opgevat als gekalibreerde zekerheid of als bewijs dat een antwoord correct is.

De interface is bedoeld voor afgebakende vragen met vooraf vastgelegde antwoorden. Voor open taken zoals schrijven, samenvatten of uitleggen verwijst Microsoft ontwikkelaars naar chatmodellen.
'@
$translations['topic-02/baseline']=@'
# Deel een Aspire AppHost-resourcegraaf in een pull request

Aspire 17 kan de resourcegraaf van een draaiende AppHost als Mermaid-tekst exporteren met `aspire describe --format mermaid`. De geëxporteerde tekst kan worden gebruikt om een compact diagram in een GitHub-pull request op te nemen.

Om het daar weer te geven, plaats je de uitvoer van het commando in een fenced code block met het label `mermaid`. Het commando voegt die omsluiting niet toe; die moet je dus apart toevoegen.

Het diagram toont verbindingen op basis van resourceverwijzingen. Het geeft niet iedere runtime-interactie of netwerkaanroep weer.
'@
$translations['topic-02/candidate']=@'
# Deel een Aspire-resourcegraaf in een pull request

Het commando `aspire describe --format mermaid` van Aspire 17 exporteert de resourcegraaf van een draaiende AppHost als Mermaid-tekst. De graaf geeft relaties tussen de resources van de AppHost weer.

Voeg de geëxporteerde tekst aan een pull-requestbeschrijving toe in een fenced code block met het label `mermaid`, en GitHub geeft die als diagram weer. Het commando biedt een manier om de resourcerelaties van een applicatie in een pull request te delen.
'@
$receipts=@()
foreach($entry in (Get-Content (Join-Path $root 'presentation-mapping.json') -Raw | ConvertFrom-Json)) {
    $target=Join-Path $root "presentation/$($entry.topic)"
    New-Item -ItemType Directory -Path $target -Force | Out-Null
    foreach($number in 1..2) {
        $condition=$entry.('article{0:d2}' -f $number)
        $source=Join-Path $root "topics/$($entry.topic)/$condition/run-001/compose-output.md"
        $text=if($entry.topic -eq 'topic-03'){[IO.File]::ReadAllText($source)}else{$translations["$($entry.topic)/$condition"]}
        if([string]::IsNullOrWhiteSpace($text)){throw 'Missing presentation text'}
        $file=Join-Path $target ('Artikel-{0:d2}.md' -f $number)
        [IO.File]::WriteAllText($file,$text.Trim()+[Environment]::NewLine,[Text.UTF8Encoding]::new($false))
        $receipts += [ordered]@{topic=$entry.topic;identifier=('Artikel-{0:d2}' -f $number);source=$source.Substring($root.Length+1);sourceSha256=(Get-FileHash $source).Hash;presentation=$file.Substring($root.Length+1);presentationSha256=(Get-FileHash $file).Hash;language='Dutch';method=if($entry.topic -eq 'topic-03'){'original Dutch; terminal whitespace normalized'}else{'faithful assistant translation before participant evaluation; title heading normalized; no added claims, examples, references, or caveat removal'};review='checked against original paragraphs; original generation files unchanged'}
    }
}
$receipts | ConvertTo-Json -Depth 6 | Set-Content (Join-Path $root 'presentation-provenance.json') -Encoding utf8
Write-Output 'Six neutral Dutch presentation files prepared from preselected repetition 1.'
