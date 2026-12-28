# Een C#-bestand, zonder eerst een project aan te maken

**Wil je een klein C#-hulpmiddel maken, maar heb je geen zin om daarvoor eerst een traditioneel `.csproj`-bestand op te zetten? Met file-based apps in de .NET 10 SDK kun je beginnen met een C#-bestand. De SDK regelt de projectconfiguratie en compileert de code tot een gewone applicatie.**

Dat is een bescheiden verandering, maar wel een herkenbare: soms wil je gewoon een klein stukje C# schrijven en kijken of het je verder helpt. Denk aan een script voor een eenmalig klusje of een klein hulpprogramma dat je naast je dagelijkse .NET-werk gebruikt. Voor zulke toepassingen zijn file-based apps bedoeld.

## Eén bestand als startpunt

Bij een traditioneel .NET-project maak je een `.csproj`-bestand aan als onderdeel van de projectopzet. Bij een file-based app begin je met een C#-bestand, zonder dat je zelf zo’n traditioneel projectbestand hoeft te maken. De .NET 10 SDK genereert de projectconfiguratie en compileert je code vervolgens tot een gewone C#-applicatie.

De rolverdeling is dus vrij eenvoudig: jij schrijft C#, de SDK verzorgt de projectconfiguratie en de compilatie. Dat kan prettig zijn als het project klein genoeg is om overzichtelijk in één bestand te blijven. Je hoeft voor zo’n start niet eerst een `.csproj` klaar te zetten.

## ‘Script’ betekent hier niet ‘interpreter’

De term *script* kan de indruk wekken dat C# op een heel andere manier wordt uitgevoerd. Dat is hier niet het geval. File-based apps veranderen de uitvoeringsmethode niet: de code wordt gecompileerd tot een gewone applicatie. ‘C# als script’ beschrijft vooral het lichte gebruik en het ontbreken van handmatig projectwerk.

Dat onderscheid is handig om scherp te houden. Het gaat niet om een C#-interpreter, maar om een eenvoudiger beginpunt voor kleine toepassingen. Voor een .NET- of Azure-developer kan dat een optie zijn wanneer een klein script of hulpmiddel genoeg is en je geen traditioneel `.csproj` wilt aanmaken.

De interessante vraag is daarom niet of file-based apps C# ineens iets anders laten doen. Dat doen ze niet. De winst zit in een kleinere stap tussen “ik wil dit even in C# uitproberen” en een bestand dat de SDK voor je kan configureren en compileren. Heb je de .NET 10 SDK al in beeld, dan is dit een manier om kleine C#-ideeën te verkennen zonder eerst een traditioneel projectbestand te maken.