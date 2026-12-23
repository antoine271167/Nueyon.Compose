# C# zonder eerst een `.csproj` te bouwen

**Soms wil je gewoon een klein C#-bestand maken en uitvoeren, zonder eerst een traditioneel projectbestand op te zetten. Met file-based apps kan dat: de .NET SDK regelt de projectconfiguratie en compileert je bestand tot een gewone C#-applicatie.**

Voor veel .NET-werk is een project met een `.csproj` precies wat je wilt. Maar voor een kleine, afgebakende klus kan die extra structuur voelen als een omweg: je wilt bijvoorbeeld een bestand omzetten of een stukje data controleren, niet meteen een complete projectopzet beheren.

File-based apps bieden daarvoor een lichtere manier om met C# te werken. Je begint met een C#-bestand, zonder zelf een traditioneel `.csproj`-bestand aan te maken. De .NET SDK genereert de benodigde projectconfiguratie en compileert de code. Je krijgt dus geen nieuw soort C#-runtime; het resultaat is een gewone C#-applicatie.

Dat onderscheid is belangrijk. De term *script* kan doen denken aan code die door een interpreter direct als tekst wordt uitgevoerd. Hier beschrijft het vooral het gebruik: je werkt licht en direct vanuit een bestand. Onder de motorkap compileert de SDK de code.

## Minder projectwerk, niet minder C#

Stel dat je voor een eenmalige analyse een klein programma wilt schrijven. Bij een traditionele aanpak maak je eerst een projectbestand aan en werk je vanuit die projectstructuur. Met een file-based app kun je je aandacht eerder op de C#-code richten; de SDK neemt de projectconfiguratie voor zijn rekening.

Dat betekent niet dat projectbestanden overbodig worden. Voor werk waarbij je bewust projectconfiguratie wilt beheren, blijft een traditioneel project een logische keuze. File-based apps zijn interessant wanneer je juist weinig projectomkadering nodig hebt. Het gaat om een andere manier van starten, niet om een algemene upgrade voor iedere .NET-oplossing.

Ik vind vooral de mentale drempel interessant: C# kan hiermee ook passen bij een kleine taak waarvoor je anders misschien geen project zou opzetten. Je schrijft nog steeds C#, en de SDK compileert het nog steeds; alleen hoef je niet zelf met een `.csproj` te beginnen.

Dus als je een compacte utility wilt maken, is file-based C# het ontdekken waard. Onthoud alleen wat *script* hier betekent: licht in gebruik, maar gewoon gecompileerd door de .NET SDK.