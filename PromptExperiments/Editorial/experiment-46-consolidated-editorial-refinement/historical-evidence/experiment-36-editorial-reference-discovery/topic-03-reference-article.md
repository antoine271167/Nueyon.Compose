# C# als script, zonder eerst een C#-project te maken

**Een JSON-bestand leesbaar maken, een export even controleren of een eenmalige tool schrijven: het zijn bekende klusjes voor .NET- en DevOps-teams. Soms is de code klein, maar voelt de aanloop groot. Met [file-based apps](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps) kun je vanaf de .NET 10 SDK een C#-bestand uitvoeren zonder eerst zelf een C#-project aan te maken.**

De .NET SDK regelt de projectconfiguratie en compileert de broncode tot een gewone C#-applicatie. Je schrijft vertrouwde C#-code; de SDK verzorgt het bouwen en starten. De samenwerking is daarmee eenvoudig: jouw bronbestand bevat de code en eventuele instellingen, de CLI geeft die door aan de SDK en het gebouwde programma voert je taak uit.

## Van bestand naar uitvoer

Stel dat je een compacte JSON-export wilt bekijken. Met [System.Text.Json](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/overview) kun je die met een paar regels leesbaar afdrukken:

```csharp
using System.Text.Json;

using var document = JsonDocument.Parse(File.ReadAllText(args[0]));
Console.WriteLine(JsonSerializer.Serialize(
    document.RootElement,
    new JsonSerializerOptions { WriteIndented = true }));
```

Sla de code op als `pretty.cs` en voer de tool uit:

```bash
dotnet run --file pretty.cs -- fixture.json
```

De tool leest `fixture.json` en schrijft de inhoud met inspringing naar de terminal. Zo heb je een kleine C#-tool die je kunt bewaren bij je andere scripts en aanpassen aan een volgende klus.

Wat ik daar handig aan vind, is dat je bij de taak zelf kunt beginnen. Een bestand uitlezen, gegevens controleren of een export bewerken: je kunt er direct C# voor gebruiken. De [tutorial voor file-based apps](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/file-based-programs) laat ook zien hoe je commandlinetools op deze manier opbouwt.

## Packages toevoegen en doorgroeien

Ook NuGet-packages passen in hetzelfde bestand. Met een `#:package`-regel bovenin voeg je een dependency toe, bijvoorbeeld:

```csharp
#:package Serilog@3.1.1
```

De SDK herstelt de benodigde packages tijdens het bouwen of uitvoeren. De [uitleg over package-directives](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps#package) beschrijft de notatie.

Groeit de tool uit tot iets groters, dan kun je met `dotnet project convert pretty.cs` een C#-project laten aanmaken met de bijbehorende instellingen en referenties. Je oorspronkelijke bestand blijft behouden.

Voor mij is dit vooral een handige optie voor die kleine ontwikkelklus die vandaag even moet gebeuren. Je begint met één bestand en kunt later doorgroeien naar een project. Een aanpak die ik bij een volgende kleine tool graag zou proberen.
