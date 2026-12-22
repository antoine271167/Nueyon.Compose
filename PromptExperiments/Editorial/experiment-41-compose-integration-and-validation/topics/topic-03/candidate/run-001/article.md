# Een C#-bestand uitvoeren zonder eerst een `.csproj` te maken

**Wil je een klein stukje C# uitvoeren, maar voelt het aanmaken van een projectbestand als meer voorbereiding dan de taak zelf? Met file-based apps kun je een C#-bestand starten zonder zelf een traditioneel `.csproj`-bestand te maken. De .NET SDK regelt de projectconfiguratie en compileert je code tot een gewone C#-applicatie.**

Dat maakt file-based apps interessant voor licht gebruik: bijvoorbeeld als je hypothetisch een klein hulpprogramma wilt schrijven of een idee in C# wilt uitproberen. Je begint met het bestand waarin je code staat, in plaats van eerst handmatig een traditioneel projectbestand op te zetten. Voor wie dagelijks met .NET werkt, is dat een kleine verandering in de aanloop — maar soms is juist die aanloop waar je even geen zin in hebt.

## Minder projectbestand, geen nieuwe C#-interpreter

De naam kan het beeld oproepen van een script dat regel voor regel door een aparte interpreter wordt uitgevoerd. Dat is hier niet wat er gebeurt. De .NET SDK genereert de projectconfiguratie en compileert het bestand tot een gewone C#-applicatie.

Het verschil zit dus vooral in hoe je begint en hoeveel projectconfiguratie je zelf hoeft te maken. Onder de motorkap blijft de SDK aan het werk. ‘Script’ beschrijft het lichte gebruik, niet een nieuw uitvoermodel voor C#.

Dat onderscheid is nuttig om verwachtingen goed te zetten. File-based betekent niet dat er helemaal geen projectconfiguratie bestaat; het betekent dat je die niet zelf als traditioneel `.csproj`-bestand hoeft aan te maken. En omdat de code nog steeds wordt gecompileerd, is dit geen aparte, snellere route die de normale .NET-applicatie vervangt.

## Een handige optie, geen universele vervanger

Voor een kleine taak kan het prettig zijn om direct met C# te beginnen. In een bestaande codebase of bij werk dat om een traditioneel project vraagt, is file-based niet automatisch de betere keuze. Het is vooral een andere, lichtere manier om een C#-bestand te gebruiken.

Mijn take: dit idee is het onthouden waard, juist omdat het geen nieuw C#-wondermiddel belooft. Het haalt een stukje handmatig projectwerk weg, terwijl de SDK de bekende compilatiestap verzorgt. Als je volgende kleine .NET-taak begint met “ik wil alleen even…”, is file-based misschien een optie om verder te verkennen.