# Een C#-bestand, zonder eerst een project aan te maken

**Voor een klein hulpmiddel voelt een volledig project soms als meer voorbereiding dan de klus zelf. Met file-based apps kun je in .NET 10 en hoger vanuit één C#-bestand aan de slag, zonder zelf een traditioneel `.csproj`-bestand te maken. Handig voor scripts, kleine tools en kleine applicaties — en nog steeds gewoon C#.**

De workflow is eenvoudig: maak een `.cs`-bestand en laat de .NET SDK het werk doen. Die genereert de projectconfiguratie en compileert je broncode tot een gewone C#-applicatie. Je hoeft dus niet eerst zelf een projectbestand op te zetten om een kleine toepassing te bouwen en uit te voeren. Dat is de concrete verandering: starten vanuit een bestand in plaats van vanuit een zelfgemaakt project.

De CLI maakt die bestandsgerichte aanpak expliciet:

```bash
dotnet run --file file.cs
```

Met `--file` geef je aan welk bronbestand je wilt uitvoeren. Dat is relevant als je werkt in een map waar óók een project staat: zonder die optie kan `dotnet run` het project uitvoeren en de bestandsnaam behandelen als een argument voor dat project. Een klein vlaggetje, maar wel eentje dat bepaalt wat je opdracht doet.

## ‘Script’ betekent hier niet ‘zonder compilatie’

Het woord *script* kan doen denken aan code die door een interpreter wordt uitgevoerd. Dat is hier niet wat er gebeurt. De SDK regelt de projectconfiguratie en compilatie; het resultaat is een gewone C#-applicatie. Het lichte zit in de manier waarop je ermee begint, niet in een nieuwe manier waarop C# wordt uitgevoerd.

Dat maakt file-based apps interessant voor herkenbare klusjes: bijvoorbeeld een klein, eenmalig hulpmiddel of een beperkte toepassing waarvoor je niet zelf een traditioneel `.csproj`-bestand wilt aanmaken. De aanpak vervangt daarmee niet automatisch je bestaande projectworkflow; hij biedt een andere startvorm voor klein werk.

Gebruik je de .NET 10 SDK of later, dan is het een laagdrempelige optie om eens te proberen met een volgende kleine tool. De officiële documentatie legt de aanpak uit bij [file-based apps](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps) en [file-based programs in C#](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/file-based-programs).
