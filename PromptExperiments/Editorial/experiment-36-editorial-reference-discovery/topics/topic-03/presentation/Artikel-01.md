# C# als script: een klein hulpmiddel zonder eerst een project op te tuigen

Een JSON-bestand leesbaar maken, een export even controleren of een eenmalig hulpprogramma schrijven: het zijn bekende klusjes voor .NET- en DevOps-teams. Soms is de code klein, maar voelt de aanloop groot. Met **file-based apps** kun je in de .NET 10 SDK en later een C#-bestand uitvoeren zonder zelf een traditioneel `.csproj`-bestand aan te maken.

Dat klinkt als C#-scripting, en als informele omschrijving werkt dat prima. Maar verwacht geen nieuwe C#-interpreter: de .NET SDK genereert de benodigde projectconfiguratie, compileert de code en levert een gewone C#-applicatie op. Microsoft noemt scripts, kleine hulpmiddelen en kleine applicaties als passende toepassingen. [Microsoft Learn: File-based apps](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps)

## Van bestand naar uitvoer

Stel dat je een compact JSON-bestand wilt formatteren. Dit voorbeeld leest een opgegeven bestand en schrijft de inhoud met inspringing naar de standaarduitvoer:

```csharp
using System.Text.Json;

using var document = JsonDocument.Parse(File.ReadAllText(args[0]));
Console.WriteLine(JsonSerializer.Serialize(
    document.RootElement,
    new JsonSerializerOptions { WriteIndented = true }));
```

Sla de code bijvoorbeeld op als `pretty.cs`. Dan kun je het hulpmiddel zo aanroepen:

```bash
dotnet run --file pretty.cs -- fixture.json
```

`--file` maakt expliciet welk C#-bestand moet worden uitgevoerd; `fixture.json` wordt na `--` als argument aan de applicatie doorgegeven. Dat expliciete bestandspad is handig als je vanuit een map werkt waar al een project staat: zonder `--file` kan `dotnet run` namelijk dat project starten en de bestandsnaam als argument behandelen. De CLI documenteert ook `dotnet run file.cs` en `dotnet file.cs`. [Microsoft Learn: File-based apps — Run applications en Pass arguments](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps)

De winst zit niet in een nieuwe manier om C# te schrijven, maar in minder projectceremonie voor code die daar niet per se om vraagt. Denk aan een klein lokaal hulpmiddel tijdens incidentanalyse of een eenmalige bewerking van een bestand. Voor een formatter met volledige foutafhandeling, tests en teamgebruik is dit voorbeeld natuurlijk nog niet klaar.

## Lichtgewicht, maar niet los van de SDK

Ook dependencies zijn mogelijk. Met een `#:`-directive bovenin het bestand kun je bijvoorbeeld een NuGet-package toevoegen:

```csharp
#:package Serilog@3.1.1
```

De SDK herstelt dependencies doorgaans automatisch tijdens build of run. Daarvoor moet een benodigde package wel lokaal beschikbaar zijn, of er moet toegang zijn tot een packagebron en netwerk. Bovendien verschilt de beschikbaarheid van directives per SDK-versie; controleer dus de documentatie voor de SDK die je gebruikt.

Groeit het hulpmiddel uit zijn jas, dan hoef je niet opnieuw te beginnen. `dotnet project convert file.cs` kan het bestand en de equivalente instellingen omzetten naar een project met een `.csproj`. De SDK kan buildresultaten voor volgende aanroepen hergebruiken, maar dat is geen garantie op een bepaalde snelheid. Microsoft adviseert file-based apps bovendien buiten de mappenstructuur van een bestaand project te plaatsen, zodat omgevingsbestanden zoals `global.json` en `Directory.Build.props` geen verrassingen opleveren.

Voor een blijvende applicatie met een duidelijke projectstructuur is een normaal project vaak de betere keuze. Maar voor het kleine stukje C# dat anders tussen een shellscript en een groter project blijft zweven, is dit een aantrekkelijke tussenweg: C# gebruiken met de vertrouwde .NET-tooling, zonder eerst een projectmap te organiseren.