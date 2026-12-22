# Eén C#-bestand, geen projectgedoe: maak kennis met .NET file-based apps

**Even snel een JSON-bestand leesbaar maken, of een klein hulpmiddel schrijven voor een eenmalige klus? Met file-based apps kun je vanaf de .NET 10 SDK een C#-bestand bouwen en uitvoeren zonder zelf eerst een `.csproj` aan te maken. Dat scheelt ceremonie — maar C# wordt er geen geïnterpreteerde scripttaal van.**

Voor veel .NET-werk hoort een projectbestand er gewoon bij. Maar als je alleen een klein lokaal tooltje wilt maken, kan het opzetten van een project voelen als een jas aantrekken om de brievenbus te legen. File-based apps bieden daarvoor een lichtere route: geef de .NET SDK een C#-bronbestand, en de SDK maakt de benodigde projectconfiguratie aan en compileert de code tot een gewone C#-applicatie.

“Script” beschrijft hier dus vooral hoe je de code gebruikt: klein en direct uitvoerbaar. De functie introduceert geen C#-interpreter. Microsoft noemt scripts, kleine tools en kleine applicaties als geschikte toepassingen. Meer uitleg vind je in de documentatie over [file-based apps](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps) en [file-based programma’s in C#](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/file-based-programs).

## Een praktisch voorbeeld: JSON netjes afdrukken

Stel: je wilt lokaal snel de inhoud van een JSON-bestand bekijken zonder een project te starten. Een klein programma kan het bestand met `System.Text.Json` lezen en de inhoud ingesprongen afdrukken:

```csharp
using System.IO;
using System.Text.Json;

using var document = JsonDocument.Parse(File.ReadAllText(args[0]));

Console.WriteLine(JsonSerializer.Serialize(
    document.RootElement,
    new JsonSerializerOptions { WriteIndented = true }));
```

Bewaar dit bijvoorbeeld als `pretty.cs` en voer het uit met een JSON-bestand als argument:

```bash
dotnet run --file pretty.cs -- fixture.json
```

Hier is `pretty.cs` het programma en `fixture.json` het bestand dat het programma leest. Het voorbeeld laat zien hoe je een klein hulpmiddel kunt maken; het is geen complete utility met uitgebreide foutafhandeling.

Let op de expliciete optie `--file`. Staat er al een project in de huidige map, dan kan `dotnet run` zonder die optie dat project uitvoeren en de bestandsnaam als argument doorgeven. Met `--file` wijs je de SDK duidelijk naar het C#-bestand dat je wilt starten.

## Lichtgewicht gebruik, gewone C#

Dat maakt file-based apps interessant voor kleine taken naast je dagelijkse projectwerk: denk aan een lokaal bestand omzetten of een eenmalige controle uitvoeren. Zulke voorbeelden zijn vooral nuttig als je snel iets in C# wilt proberen zonder eerst projectstructuur aan te maken. De code wordt nog steeds gecompileerd tot een gewone applicatie; over prestaties of tijdwinst ten opzichte van een traditioneel project zegt deze aanpak op zichzelf niets.

Er is wel een praktische kanttekening. In één vastgelegde lokale sessie met SDK 10.0.404 liep de eerste uitvoering van het voorbeeld vast doordat schrijven naar een lokale `ilcompiler`-packagecache werd geweigerd. Een aparte versie met `#:property PublishAot=false` voerde het voorbeeld daarna wel uit en printte de test-JSON ingesprongen. Dat is één geslaagde controle onder specifieke omstandigheden, geen garantie voor iedere omgeving of algemene aanbeveling om die instelling te gebruiken.

Heb je de .NET 10 SDK of later al geïnstalleerd? Dan is `dotnet run --file` een laagdrempelige manier om een klein C#-idee uit te proberen. Niet omdat je projectbestanden voortaan kunt vergeten, maar omdat niet elk klusje er meteen één nodig heeft.