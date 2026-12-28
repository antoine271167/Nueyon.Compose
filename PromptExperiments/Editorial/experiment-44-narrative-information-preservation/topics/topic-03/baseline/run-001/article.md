# Een C#-bestand draaien zonder eerst een `.csproj` te maken

**Even een klein C#-hulpmiddel maken? Met file-based apps in de .NET 10 SDK kun je beginnen bij je bronbestand, zonder zelf eerst een traditioneel `.csproj`-bestand op te zetten. De SDK regelt de projectconfiguratie en compilatie. Minder projectwerk dus — niet een nieuwe manier waarop C# wordt uitgevoerd.**

Voor wie dagelijks in .NET werkt, is een projectbestand vertrouwd terrein. Maar soms voelt het wat zwaar om een project te beginnen voor één klein scriptje of hulpmiddel. Misschien wil je een terugkerende taak vereenvoudigen, of gewoon een klein idee in C# uitproberen. Dan is het fijn als je startpunt ook echt klein kan zijn: één `.cs`-bestand.

File-based apps zijn beschikbaar vanaf de .NET 10 SDK en zijn bedoeld voor onder meer scripts, kleine hulpmiddelen en kleine applicaties. Je kunt zo’n bestand direct uitvoeren met de CLI:

```bash
dotnet run --file file.cs
```

Hier geef je `dotnet run` het C#-bestand mee. De .NET SDK verzorgt de projectconfiguratie die nodig is en compileert de code tot een gewone C#-applicatie. Je hoeft daarvoor niet zelf eerst een traditioneel `.csproj`-bestand te maken.

Dat laatste is de praktische verandering. De `.cs`-code blijft C#-code, en de SDK compileert die nog steeds. “Script” beschrijft hier vooral het lichte gebruik: een bestand pakken en aan de slag, in plaats van eerst een projectstructuur opzetten. Het is dus geen C#-interpreter en geen aparte uitvoeringsmethode.

Voor .NET- en C#-ontwikkelaars verlaagt dat de drempel om een kleine taak in C# te houden. Ook als je vooral met Azure of DevOps bezig bent, kan een klein hulpmiddel soms precies genoeg zijn — zonder dat je er meteen een volledig project van hoeft te maken. Dat is geen reden om projectbestanden overal overboord te gooien; voor grotere toepassingen blijft de relevante winst hier simpelweg dat je ze voor dit lichte gebruik niet zelf hoeft aan te maken.

Heb je de .NET 10 SDK al, dan is `dotnet run --file file.cs` een eenvoudige manier om het idee te verkennen. Eén bestand, één opdracht, en de SDK neemt het projectwerk uit handen.