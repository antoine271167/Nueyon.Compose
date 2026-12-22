# C# zonder `.csproj`: minder projectwerk, geen nieuwe interpreter

**Een klein C#-idee uitproberen kan soms beginnen met een groter projectritueel dan je nodig hebt. Met file-based apps kun je vanaf de .NET 10 SDK een C#-bestand gebruiken zonder zelf eerst een traditioneel `.csproj`-bestand aan te maken. De winst zit in een lichtere start — niet in een andere manier waarop C# wordt uitgevoerd.**

Normaal hoort bij een C#-applicatie ook een projectbestand. Daarin staat projectconfiguratie die de SDK nodig heeft om de app te bouwen. Bij een file-based app begin je met een C#-bestand; de SDK regelt de benodigde projectconfiguratie en compileert de code tot een gewone C#-applicatie.

Dat maakt het idee aantrekkelijk voor werk dat klein begint: bijvoorbeeld een experiment, een eenvoudige utility of een stukje code dat je wilt uitproberen zonder eerst zelf een `.csproj` op te zetten. De drempel om van idee naar uitvoerbare app te gaan, wordt daarmee lager. Dat is vooral een verschil in workflow: de projectconfiguratie verdwijnt niet uit het bouwproces, maar je hoeft haar niet zelf als traditioneel projectbestand aan te maken.

## ‘Script’ is hier geen interpreter

De term *script* kan de indruk wekken dat C# voortaan rechtstreeks wordt geïnterpreteerd. Dat is niet wat hier wordt bedoeld. De SDK compileert het bestand tot een gewone C#-applicatie. Het bestandsgerichte zit in de manier waarop je begint en hoeveel projectwerk je zelf doet; niet in een nieuwe runtime of een andere uitvoeringsvorm.

Dat onderscheid is handig om scherp te houden. File-based apps betekenen niet dat C# ineens sneller of trager wordt dan bij een conventioneel project. Het verhaal gaat over eenvoudiger starten, niet over prestaties.

Voor .NET- en C#-ontwikkelaars is dit dus vooral een extra manier om code aan te pakken wanneer een volledige projectopzet onnodig voelt. Begin met een bestand, laat de .NET 10 SDK de benodigde configuratie regelen en houd in gedachten wat er onder de motorkap gebeurt: het blijft een gecompileerde C#-app. Dat maakt file-based apps een interessante optie om eens te proberen — zonder dat je eerst een nieuwe betekenis van ‘C#-script’ hoeft te leren.