# Een klein C#-hulpmiddel, zonder eerst een project op te tuigen

**Even een JSON-bestand leesbaar maken, een terugkerend klusje automatiseren of een klein hulpmiddel voor je team schrijven: vaak is de code niet het lastige deel. Het is het project eromheen. Met file-based apps in de .NET 10 SDK en later kun je een C#-bestand uitvoeren zonder zelf eerst een `.csproj` aan te maken.**

Dat maakt C# bruikbaar voor kleine, eenmalige programma’s én voor hulpmiddelen die best wat langer mogen meegaan. De term *C# als script* past bij dat lichte gebruik, maar verwacht geen interpreter: de .NET SDK genereert de benodigde projectconfiguratie en compileert je code tot een gewone C#-applicatie. [Microsoft beschrijft de mogelijkheid hier](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps).

## Eén bestand en een herkenbare opdracht

Stel: je krijgt geregeld compacte JSON-bestanden die je liever ingesprongen bekijkt. Sla dit op als `pretty.cs`:

```csharp
using System.Text.Json;

using var document = JsonDocument.Parse(File.ReadAllText(args[0]));
Console.WriteLine(JsonSerializer.Serialize(
    document.RootElement,
    new JsonSerializerOptions { WriteIndented = true }));
```

Voer het uit met:

```bash
dotnet run --file pretty.cs -- fixture.json
```

`--file` vertelt de CLI welk C#-bestand je bedoelt; alles na `--` is een argument voor je programma. In dit geval leest `args[0]` dus `fixture.json`, en verschijnt de geformatteerde JSON op de standaarduitvoer. De expliciete `--file` is handig als er in dezelfde map ook een traditioneel project staat: zonder die optie kan `dotnet run` dat project starten in plaats van je losse bestand.

## Klein beginnen, later uitbreiden

Een `.csproj` ontbreekt, maar je staat niet buiten het .NET-ecosysteem. Met directives bovenaan het bestand kun je de configuratie beïnvloeden. Zo voegt `#:package` een NuGet-package toe; dependencies worden bij build of run normaal automatisch hersteld. Is een benodigde package niet lokaal beschikbaar, dan heb je wel een package source of netwerktoegang nodig. Een voorbeeld uit de documentatie is `#:package Serilog@3.1.1` — een illustratie, geen aanbeveling voor een actuele versie.

Ook kun je met `#:project` naar een bestaand project verwijzen en met `#:property` een MSBuild-eigenschap instellen. Wil het hulpmiddel uiteindelijk een volwaardig project worden? Dan kan `dotnet project convert pretty.cs` de broncode en instellingen naar een nieuwe map met een `.csproj` kopiëren; het oorspronkelijke bestand blijft behouden.

Een praktische kanttekening: de SDK kan bestandsbased apps beïnvloeden met omgevingsbestanden zoals `global.json` en `Directory.Build.props`. De documentatie raadt daarom aan ze buiten de mappenstructuur van een bestaand project te zetten. En als er al een project in je werkmap staat, blijft `--file` de duidelijkste keuze.

In een lokale controle met een synthetisch JSON-bestand werkte het voorbeeld na een omgevingsfout bij het schrijven naar een lokale compiler-cache met `#:property PublishAot=false`. Dat is geen algemene vereiste of universele oplossing, maar wel een herinnering dat de omgeving meespeelt.

Voor een klein hulpmiddel is het aantrekkelijk om meteen met een bestand te beginnen, zonder te doen alsof dat een eindstation is. Probeer het eens voor een taakje dat nu een handvol shellcommando’s of een projectmap vraagt. [De tutorial van Microsoft](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/file-based-programs) laat de basis verder zien.