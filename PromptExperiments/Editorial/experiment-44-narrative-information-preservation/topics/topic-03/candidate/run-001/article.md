# Een C#-bestand draaien zonder eerst een project op te tuigen

**Voor een klein scriptje of hulpmiddel voelt een `.csproj` soms als meer ceremonie dan werk. Met file-based apps kun je vanaf de .NET 10 SDK een C#-bestand bouwen en uitvoeren zonder zelf zo’n traditioneel projectbestand te maken. De SDK regelt de projectconfiguratie en compileert je code tot een gewone C#-applicatie. Minder handwerk dus — geen nieuwe C#-magie achter de schermen.**

## Van idee naar bestand

Stel: je wilt een klein hulpmiddel maken voor een terugkerend klusje, of een idee uitproberen voordat je er een groter project van maakt. Dan is een enkel C#-bestand een natuurlijke plek om te beginnen. File-based apps zijn bedoeld voor precies dat soort gebruik: scripts, kleine hulpmiddelen en kleine applicaties.

Je kunt de CLI expliciet vertellen welk bestand je wilt uitvoeren:

```bash
dotnet run --file ./Tool.cs
```

De `--file`-optie selecteert hier het C#-bestand. Je hoeft niet eerst zelf een traditioneel `.csproj`-bestand aan te maken. De .NET SDK genereert de benodigde projectconfiguratie en compileert de code vervolgens tot een gewone C#-applicatie.

Dat samenspel is de kern: jij werkt met een C#-bronbestand en de SDK neemt het projectwerk op zich dat anders bij jou zou liggen. Je blijft dus met C# en de .NET SDK werken; het verschil zit in hoe weinig projectstructuur je vooraf zelf hoeft neer te zetten.

## ‘Script’ betekent hier: lichtgewicht, niet geïnterpreteerd

Het woord *script* kan de indruk wekken dat C# ineens op een andere manier wordt uitgevoerd. Dat is hier niet wat er gebeurt. Een file-based app is geen nieuwe C#-interpreter: de SDK compileert de code tot een gewone C#-applicatie.

Dat onderscheid is handig om scherp te houden. De bestandsvorm maakt het laagdrempeliger om iets kleins te schrijven en te starten, maar verandert niet in een andere uitvoeringsmethode. Denk aan een compactere start van je werk, niet aan een andere variant van C#.

Voor .NET- en Azure-ontwikkelaars en DevOps-engineers kan dat bijvoorbeeld passen bij een klein hulpmiddel naast bestaand werk: iets dat je als C#-bestand wilt uitproberen of gebruiken zonder meteen zelf een traditioneel projectbestand te maken. Dat is een illustratie van het beoogde gebruik, geen reden om elk groter project in één bestand te proppen. De aantrekkingskracht zit juist in de kleine klus waarvoor je anders eerst wat projectwerk moet doen.

Werk je al met de .NET 10 SDK, dan is `dotnet run --file ...` een concrete ingang om file-based apps te verkennen. Het is een bescheiden ontdekking, maar een bruikbare: soms wil je gewoon C# schrijven en aan de slag, zonder eerst de projectadministratie uit te nodigen.