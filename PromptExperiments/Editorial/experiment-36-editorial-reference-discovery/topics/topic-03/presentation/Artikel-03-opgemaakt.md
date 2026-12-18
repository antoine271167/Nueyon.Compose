# C# als script: kleine .NET-hulpmiddelen zonder zelf een `.csproj` te maken

**Een JSON-bestand leesbaar afdrukken, een eenmalige controle uitvoeren of een klein ontwikkelhulpmiddel bouwen: voor zulke taken voelt een volledig .NET-project soms als meer structuur dan nodig. Met file-based apps kunnen ontwikkelaars een C#-bestand rechtstreeks via de .NET CLI bouwen en uitvoeren, zonder vooraf zelf een `.csproj`-bestand aan te maken.**

De mogelijkheid is beschikbaar in de .NET 10 SDK en latere versies. Microsoft noemt scripts, kleine hulpmiddelen en kleine applicaties als geschikte toepassingen. Dat maakt de term *C# als script* begrijpelijk, maar betekent niet dat .NET een C#-interpreter introduceert. De SDK genereert projectconfiguratie, compileert de code en levert een gewone C#-applicatie op. [Microsoft Learn: File-based apps](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps) · [Tutorial: Build file-based C# programs](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/file-based-programs)

## Een bestand uitvoeren

De expliciete CLI-opdracht is:

```bash
dotnet run --file pretty.cs
```

Ook `dotnet run pretty.cs` en `dotnet pretty.cs` worden beschreven. Toch is `--file` handig wanneer je ondubbelzinnig wilt aangeven welk C#-bestand moet worden uitgevoerd. Staat er namelijk ook een project in de werkdirectory, dan kan de variant zonder `--file` dat bestaande project starten en de bestandsnaam als argument aan het project doorgeven. [Microsoft Learn: Run applications](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps#run-applications)

Argumenten voor het programma volgen na `--`. Stel dat `pretty.cs` een JSON-bestand moet formatteren:

```bash
dotnet run --file pretty.cs -- fixture.json
```

Hier is `pretty.cs` het bronbestand en `fixture.json` het argument dat het programma ontvangt. [Microsoft Learn: Pass arguments](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps#pass-arguments)

## Een klein, herkenbaar voorbeeld

Een compact hulpmiddel om een lokaal JSON-bestand ingesprongen naar de standaarduitvoer te schrijven, kan er zo uitzien:

```csharp
using System.Text.Json;

using var document = JsonDocument.Parse(File.ReadAllText(args[0]));
Console.WriteLine(JsonSerializer.Serialize(
    document.RootElement,
    new JsonSerializerOptions { WriteIndented = true }));
```

De code gebruikt `System.Text.Json`, dat bij .NET hoort. Ze leest het pad uit `args[0]`, parseert het bestand en schrijft de JSON opnieuw met inspringing. Dit is een illustratief voorbeeld, geen compleet hulpmiddel: onder meer foutafhandeling voor ontbrekende argumenten of ongeldige JSON ontbreekt.

Voor een ontwikkelaar is de praktische verandering vooral de kortere route van broncode naar uitvoering. Je kunt een klein hulpmiddel in één bestand houden, zonder eerst handmatig een projectbestand en de bijbehorende structuur op te zetten. De onderliggende build- en compileerstappen verdwijnen daarmee niet; de SDK neemt een deel van de projectconfiguratie voor zijn rekening.

## Dependencies en projectinstellingen

Een file-based app kan via directives bovenin het bestand extra configuratie krijgen. Met `#:package` voeg je bijvoorbeeld een NuGet-package toe:

```csharp
#:package Serilog@3.1.1
```

Dit is een gedocumenteerd voorbeeld met een expliciete versie, geen aanbeveling voor de nieuwste versie. Benodigde dependencies worden tijdens build of run normaal automatisch hersteld. Als een package niet lokaal beschikbaar is, is daarvoor wel toegang tot een packagebron of netwerk nodig. [Microsoft Learn: Supported directives](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps#supported-directives) · [Restore dependencies](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps#restore-dependencies)

Andere directives kunnen de configuratie verder beïnvloeden. `#:project` verwijst naar een bestaand project; `#:property` stelt een MSBuild-eigenschap in. Zo noemt de documentatie `#:property PublishAot=false` als manier om de standaard AOT-publicatie-instelling uit te schakelen. Native AOT is een publicatieoptie: dat betekent niet dat iedere gewone run automatisch als native executable wordt uitgevoerd. De beschikbare directives verschillen bovendien per SDK-versie; ga er dus niet van uit dat elke directive in iedere .NET 10 SDK aanwezig is. [Microsoft Learn: Project references and properties](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps#project-references) · [Publish applications](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps#publish-applications)

## Van één bestand naar een project

Een hulpmiddel hoeft niet altijd klein te blijven. Als het groeit, biedt de CLI de opdracht:

```bash
dotnet project convert pretty.cs
```

Die opdracht maakt in een nieuwe map een `.csproj` met equivalente instellingen en referenties die uit de directives zijn afgeleid. De broncode wordt gekopieerd; het oorspronkelijke bestand blijft behouden. Zo kan een eenbestandsbeginpunt doorgroeien naar een traditioneler project, zonder dat je het bronbestand als enige representatie hoeft te blijven gebruiken. [Microsoft Learn: Convert to project](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps#convert-to-project)

De SDK bewaart buildresultaten voor volgende aanroepen en kan een passend bestaand resultaat hergebruiken. Dat is een gedocumenteerd mechanisme, geen garantie op een bepaalde tijdwinst: de documentatie biedt hier geen snelheidsbenchmark. Ook omgevingsbestanden zoals `global.json` en `Directory.Build.props` spelen mee. Microsoft adviseert file-based apps daarom op een aparte locatie buiten de mappenstructuur van een bestaand `.csproj`-project te zetten. [Microsoft Learn: Build caching and folder layout](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps#build-caching)

## Wat dit betekent voor ontwikkel- en DevOps-teams

Voor .NET- en DevOps-engineers maakt deze aanpak het aantrekkelijker om kleine, tijdelijke hulpmiddelen in C# te schrijven: bijvoorbeeld een bestandstransformatie of een lokale controle. Dat is een praktische mogelijkheid, geen belofte dat elk script voortaan beter in C# past. De keuze hangt nog steeds af van de taak, de omgeving en de dependencies die het hulpmiddel nodig heeft.

Ook in een AI-ondersteunde workflow kan een bestand-gebaseerde aanpak een bruikbaar vertrekpunt zijn: een gegenereerd klein hulpmiddel hoeft niet meteen onderdeel van een volledige projectstructuur te zijn. Dat is een mogelijke toepassing, geen aangetoond resultaat van de feature. De code blijft compileren via de .NET SDK en moet, net als andere code, worden gecontroleerd op correctheid en passend gebruik.

De kern is daarmee niet dat C# plotseling een geïnterpreteerde scripttaal is geworden. Het is dat de .NET SDK een lichtere ingang biedt voor C#-programma’s: begin met een bestand, voeg configuratie of dependencies toe wanneer dat nodig is, en converteer naar een project als de omvang daarom vraagt.

### Bronnen

- [Microsoft Learn — File-based apps](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps)
- [Microsoft Learn — Tutorial: Build file-based C# programs](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/file-based-programs)