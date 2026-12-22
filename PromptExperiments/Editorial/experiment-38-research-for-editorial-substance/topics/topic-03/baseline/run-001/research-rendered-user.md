Research the selected Idea against this source.

SOURCE
--- BEGIN SOURCE: source-bundle.md ---

# C# als script gebruiken — bronnenmateriaal

## De mogelijkheid

F01. File-based apps zijn een mogelijkheid van de .NET 10 SDK en later. Je kunt een C#-bronbestand bouwen en uitvoeren zonder zelf een traditioneel .csproj-bestand aan te maken. Microsoft beschrijft scripts, kleine hulpmiddelen en kleine applicaties als geschikte toepassingen. Deze mogelijkheid hoeft niet als een zojuist verschenen release te worden gepresenteerd. [S1: introductie; S2: introductie en vereisten]

F02. De SDK genereert de benodigde projectconfiguratie en compileert de broncode. Het resultaat is een gewone C#-applicatie. De informele omschrijving C# als script past bij het lichte gebruik, maar er wordt geen C#-interpreter geïntroduceerd. De betrokken onderdelen zijn het bronbestand, de .NET CLI/SDK, de gegenereerde projectconfiguratie, de compiler en het uitvoerbare resultaat. [S1: introductie, Build applications; S2: Create a file-based app]

F03. De huidige CLI-reference geeft `dotnet run --file file.cs` als expliciete opdracht. `dotnet run file.cs` en `dotnet file.cs` zijn ook beschreven. Als er een project in de werkdirectory staat, kan de variant zonder --file het bestaande project starten en de bestandsnaam als argument doorgeven. Met --file geef je de bedoelde bronfile expliciet aan. [S1: Run applications]

F04. Argumenten voor de applicatie plaats je na `--`. Een voorbeeld is `dotnet run --file pretty.cs -- fixture.json`: de bestandsnaam fixture.json wordt invoer voor het programma. [S1: Pass arguments; lokale demonstratie S3]

## Een herkenbaar hulpmiddel

F05. Een ontwikkelaar kan bijvoorbeeld een klein hulpmiddel maken om een compact JSON-bestand leesbaar af te drukken. De volgende voorbeeldcode gebruikt System.Text.Json uit .NET en leest een opgegeven lokaal bestand. Dit is een illustratief ontwikkelvoorbeeld, geen uitgebreid hulpmiddel met alle foutafhandeling:

```csharp
using System.Text.Json;

using var document = JsonDocument.Parse(File.ReadAllText(args[0]));
Console.WriteLine(JsonSerializer.Serialize(
    document.RootElement,
    new JsonSerializerOptions { WriteIndented = true }));
```

De opdracht hierboven kiest het bronbestand; het argument wijst het te formatteren JSON-bestand aan. Het resultaat verschijnt op de standaarduitvoer. [S3: bewaarde broncode, fixture en uitvoer; werking volgt uit de voorbeeldcode]

## Dependencies en doorgroeien

F06. Met `#:`-directives bovenin het bestand kun je de gegenereerde configuratie beïnvloeden. `#:package` voegt een NuGet-package toe; een gedocumenteerd voorbeeld is `#:package Serilog@3.1.1`. Het voorbeeld noemt een expliciete versie; dit is geen aanbeveling dat dit de nieuwste versie is. Dependencies worden bij build/run normaal automatisch hersteld. Een package-source of netwerktoegang blijft nodig wanneer een benodigde dependency niet lokaal beschikbaar is. [S1: Supported directives, package, Restore dependencies]

F07. Met `#:project` kun je naar een bestaand project verwijzen. Met `#:property` kun je een MSBuild-eigenschap instellen. Het gedocumenteerde voorbeeld `#:property PublishAot=false` schakelt de standaard AOT-publicatie-instelling uit. Native AOT is een publicatieoptie; vermijd de claim dat iedere gewone run altijd als native executable wordt uitgevoerd. [S1: project, property, Publish applications]

F08. Wanneer een hulpmiddel groeit, is `dotnet project convert file.cs` beschikbaar. De opdracht kopieert de broncode en maakt een .csproj met equivalente instellingen en referenties uit de directives in een nieuwe map. Het oorspronkelijke bronbestand blijft behouden. [S1: Convert to project]

F09. De SDK bewaart buildresultaten voor volgende aanroepen en kan een bestaand passend resultaat hergebruiken. Dit is een gedocumenteerd mechanisme; deze bundel bevat geen snelheidsbenchmark. File-based apps houden rekening met omgevingsbestanden zoals global.json en Directory.Build.props. De documentatie adviseert een aparte locatie buiten de mappenstructuur van een bestaand .csproj-project. [S1: Build caching, Folder layout recommendations]

F10. De huidige documentatie beschrijft uitbreidingen waarvan beschikbaarheid verschilt per SDK-versie. De kern van dit onderwerp is het expliciet uitvoeren van een C#-bestand en het gebruiken van dependencies. Vermijd de claim dat iedere actuele directive al in iedere .NET 10 SDK bestaat. Dit artikelonderwerp vereist geen inventarisatie van alle uitbreidingen. [S1: versienotities bij directives]

## Lokale controle en grenzen

F11. Het voorbeeld is binnen dit experiment gecontroleerd met SDK 10.0.404 en een synthetische fixture met service=orders en retries=3. De eerste run van pretty.cs stopte doordat schrijven naar een lokale ilcompiler-packagecache was geweigerd. Die omgevingsfout zegt niet dat de algemene feature onbruikbaar is. Een apart bewaarde variant pretty-no-aot.cs met de gedocumenteerde directive `#:property PublishAot=false` is daarna succesvol uitgevoerd en drukte de fixture ingesprongen af. Broncode, opdrachten, exitcodes en beide uitvoerlogs zijn bewaard. Er is geen externe package geïnstalleerd of prestatie gemeten. Dit is een sessiecontrole, geen door Antoine zelf uitgevoerde test; verzin geen persoonlijke ervaring van de auteur. [S3]

## Bronnen

S1. Microsoft Learn, File-based apps; publicatiedatum niet vastgesteld, geraadpleegd 18 december 2026: https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps
S2. Microsoft Learn, Tutorial: Build file-based C# programs; publicatiedatum niet vastgesteld, geraadpleegd 18 december 2026: https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/file-based-programs
S3. Lokale experimentcontrole in source-evidence/example/: pretty.cs, pretty-no-aot.cs, fixture.json, run-metadata.json, run-no-aot-metadata.json en bijbehorende stdout/stderr. Eén synthetisch voorbeeld; geen algemene kwaliteits- of prestatievalidatie.

--- END SOURCE: source-bundle.md ---



SELECTED IDEA
Title: ‘C# als script’ betekent minder projectwerk, niet een interpreter
Description: Met file-based apps kun je een C#-bestand uitvoeren zonder zelf een traditioneel .csproj-bestand te maken. De .NET SDK genereert de projectconfiguratie en compileert het bestand tot een gewone C#-applicatie; ‘script’ beschrijft hier het lichte gebruik, niet een nieuwe interpreter.
Audience: .NET-ontwikkelaars die C#-bestanden willen gebruiken voor scripts, kleine hulpmiddelen of kleine applicaties.
Rationale: Dit maakt duidelijk wat de mogelijkheid praktisch verandert én voorkomt een misleidend beeld van hoe de code wordt uitgevoerd.
Evidence to verify: De bron stelt dat file-based apps beschikbaar zijn vanaf de .NET 10 SDK en dat de SDK de configuratie genereert en compileert tot een gewone applicatie. De interpretatie van ‘minder projectwerk’ volgt uit het ontbreken van een zelfgemaakt traditioneel .csproj-bestand. De bron beschrijft geen C#-interpreter en bevat geen prestatievergelijking.

EVIDENCE VERIFICATION
Verify every relevant claim against the source. Classify explicit support as FACT, meaning-preserving compression as INTERPRETATION, and precise missing support as UNKNOWN. Include relevant counterexamples and confounders, and retain essential evidence and uncertainty in the sections that reach Synthesis. Return only ResearchResult JSON.
