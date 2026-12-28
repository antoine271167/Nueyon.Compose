# Een C#-bestand draaien zonder eerst een project op te tuigen

**Even een klein C#-hulpmiddel maken? Vanaf de .NET 10 SDK kun je daarvoor een file-based app gebruiken: je werkt vanuit een `.cs`-bestand, terwijl de SDK de projectconfiguratie regelt en je code compileert tot een gewone C#-applicatie. Minder handmatig projectwerk dus — geen nieuwe manier waarop C# wordt uitgevoerd.**

## Van idee naar bestand

In dagelijks ontwikkelwerk zijn er genoeg klusjes die te klein voelen voor een traditioneel project: een script, een kleine utility of een eenvoudige applicatie. Toch hoort daar normaal projectwerk bij. File-based apps bieden een alternatief: je hoeft zelf geen traditioneel `.csproj`-bestand aan te maken. De .NET SDK genereert de benodigde configuratie en compileert de code.

Een bestand expliciet uitvoeren kan bijvoorbeeld zo:

```bash
dotnet run --file file.cs
```

Met `--file` geef je aan welk C#-bestand je wilt gebruiken. Dat maakt de instap overzichtelijk: je begint bij het bestand met je code, in plaats van eerst zelf een projectbestand op te zetten. Voor een kleine helper rond je dagelijkse .NET- of DevOps-werk is dat een prettigere manier om het idee uit te proberen.

## “Script” betekent hier niet “interpreter”

Het woord *script* kan de indruk wekken dat C# hier op een andere manier wordt uitgevoerd. Dat is niet zo. De SDK compileert de code tot een gewone C#-applicatie. Het verschil zit in het gebruik en de hoeveelheid projectwerk die je zelf doet, niet in een nieuwe C#-interpreter.

Dat onderscheid is handig om scherp te houden: file-based apps zijn bedoeld voor scripts, kleine hulpmiddelen en kleine applicaties. Het is een andere startvorm voor dat soort werk, geen reden om aan te nemen dat een bestaande projectgebaseerde app daardoor anders werkt of beter presteert.

Voor wie vooral met grotere oplossingen werkt, klinkt één los `.cs`-bestand misschien bescheiden. Maar juist bij een klein idee is het fijn als de projectadministratie niet de eerste stap is. Probeer het eens met een kleine, afgebakende taak en kijk of die bestandsgerichte aanpak bij je workflow past.

*Bronnen: [S1] .NET CLI-documentatie; [S2] documentatie over file-based apps.*