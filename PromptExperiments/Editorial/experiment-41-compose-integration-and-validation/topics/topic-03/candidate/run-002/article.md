# C# zonder eerst een projectmap te bouwen

**Soms wil je in C# gewoon één klein klusje klaren—niet eerst een projectstructuur optuigen. Met file-based apps in de .NET 10 SDK kan een C#-bestand daarvoor het startpunt zijn, zonder dat je zelf een traditioneel `.csproj`-bestand hoeft aan te maken.**

Dat kan handig zijn voor .NET- en DevOps-teams. Denk bijvoorbeeld aan een klein hulpprogramma voor een terugkerende ontwikkeltaak: je wilt de logica in C# schrijven, maar voor zo’n beperkte klus voelt een volledig project misschien als meer voorbereiding dan werk.

## Eén bestand, mét de SDK erachter

De essentie is niet dat C# ineens van karakter verandert. Je begint met een C#-bestand; de .NET SDK genereert de benodigde projectconfiguratie en compileert de code tot een gewone C#-applicatie.

Dat onderscheid is belangrijk. Je hoeft de projectconfiguratie niet zelf als `.csproj` te beheren, maar de SDK neemt dat werk niet weg door C# op een nieuwe manier te interpreteren. De code wordt nog steeds gecompileerd. ‘Script’ beschrijft hier vooral de lichte manier waarop je het bestand gebruikt, niet een nieuwe uitvoeringsmotor.

Een herkenbare toepassing zou een klein teamhulpmiddel kunnen zijn dat een beperkte taak uitvoert, zonder dat je daarvoor eerst handmatig een traditioneel projectbestand aanmaakt. Dat is een illustratie, geen speciale garantie over wat elk bestand kan of hoe je het in een pipeline moet inzetten: de kern is dat de SDK de projectconfiguratie genereert en de C#-code compileert.

## Minder projectwerk, geen andere C#

Voor medior developers is de waarde dus vooral een andere startvorm. Bij een groter of langer levend onderdeel hoort projectconfiguratie vaak bij het werk. Maar voor een kleine, afgebakende taak kan het prettig zijn om met het bestand zelf te beginnen. Ook als je nog geen AI-ervaring hebt: dit gaat niet over AI, maar over een kleine verandering in hoe je een C#-app kunt starten.

Een file-based app is daarom het verkennen waard wanneer je een kleine C#-taak hebt en benieuwd bent hoeveel projectwerk je kunt overslaan. De nuttige ontdekking zit niet in een nieuwe C#, maar in een lichtere ingang tot de C# die je al kent.