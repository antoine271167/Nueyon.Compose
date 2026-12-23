# C# zonder eerst een `.csproj` op te tuigen

**Even een klein C#-hulpmiddel maken, maar geen zin om daarvoor eerst een traditioneel projectbestand aan te maken? Vanaf de .NET 10 SDK zijn er file-based apps: je begint met een C#-bestand, terwijl de SDK de projectconfiguratie voor zijn rekening neemt.**

Voor een medior .NET-ontwikkelaar is de `.csproj` meestal vertrouwd terrein. Maar niet elk stukje code begint als een applicatie die je uitgebreid wilt inrichten. Soms wil je een script proberen, een kleine taak oplossen of een compact hulpmiddel maken. Dan kan het projectwerk voelen als meer voorbereiding dan het idee zelf.

Met een file-based app kun je een C#-bestand bouwen en uitvoeren zonder zelf een traditioneel `.csproj`-bestand te maken. Dat betekent niet dat er geen projectconfiguratie nodig is: de SDK genereert wat nodig is en compileert de code tot een gewone C#-applicatie. Het bestand is dus een lichtere manier om te beginnen, niet een andere soort programma.

## ‘C# als script’ betekent hier iets specifieks

De term *script* kan de indruk wekken dat C# ineens door een interpreter wordt uitgevoerd. Dat is hier niet het geval. De SDK compileert de code; het resultaat is een gewone applicatie. Het verschil zit in hoeveel projectwerk je zelf hoeft te doen, niet in een nieuwe manier waarop C# draait.

Dat maakt het idee herkenbaar voor allerlei kleine ontwikkeltaken. Stel dat je een klein hulpmiddel wilt maken voor een terugkerende klus, of een compact stukje C# wilt uitwerken voordat je er een groter project van maakt. Een file-based app biedt dan een manier om direct vanuit een bestand te werken, terwijl de SDK de benodigde configuratie afhandelt. Dat is geen belofte dat elke taak hiermee beter past; het is vooral een optie wanneer je licht wilt beginnen.

Voor wie vooral gewend is aan oplossingen met een `.csproj`, is dat een nuttig onderscheid: projectconfiguratie verdwijnt niet magisch, maar je hoeft die niet zelf als eerste stap op te zetten. En voor lezers zonder AI-ervaring is er ook geen verborgen AI-verhaal nodig — dit gaat gewoon over een andere, lichtere start voor C#-code.

File-based apps zijn beschikbaar vanaf de .NET 10 SDK. De moeite waard om te onthouden voor die keer dat je denkt: “Dit kan vast in C# — maar moet ik daar nu echt een heel project voor maken?”