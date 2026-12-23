# Eén `.cs`-bestand, minder projectritueel: file-based apps in .NET 10

**Wil je een klein C#-tooltje maken, maar voelt een heel project daarvoor wat omslachtig? Met file-based apps kun je een C#-bronbestand uitvoeren zonder zelf eerst een traditionele `.csproj` aan te maken. De .NET SDK regelt de projectconfiguratie en compileert je code ondertussen gewoon tot een normale C#-applicatie.**

Die mogelijkheid zit in de .NET 10 SDK en later. Ze is bedoeld voor scripts, kleine tools en kleine applicaties: precies het soort werk waarbij je de waarde vooral in de code wilt steken, niet in het handmatig opzetten van een project.

## Een bestand als startpunt

In een gewone projectworkflow maak je een project aan en werk je binnen de projectstructuur. Bij een file-based app kun je beginnen met een C#-bestand. Een gedocumenteerde manier om dat bestand expliciet te selecteren is:

```bash
dotnet run --file file.cs
```

Je geeft dus het bronbestand mee aan `dotnet run`. De SDK verzorgt de projectconfiguratie die nodig is om de code te bouwen en uit te voeren. Je hoeft daarvoor niet zelf een traditionele `.csproj` te maken.

Dat is handig om in gedachten te houden voor bijvoorbeeld een kleine helper of een afgebakend tooltje. Je kunt je aandacht richten op het C#-bestand, zonder vooraf de gebruikelijke projectconfiguratie op te zetten. Het is geen belofte dat elk soort applicatie ineens uit één bestand bestaat; het gaat om een lichtere manier om C# te gebruiken voor scripts en kleine toepassingen.

## ‘Script’ beschrijft de workflow, niet de uitvoering

Het woord *script* kan de indruk wekken dat C# hier op een nieuwe manier wordt geïnterpreteerd. Dat is niet wat er gebeurt. De SDK genereert de projectconfiguratie en compileert de code tot een gewone C#-applicatie.

De vernieuwing zit dus vooral in de instap: minder handmatige projectsetup, niet een nieuwe C#-interpreter. Voor .NET- en C#-ontwikkelaars is dat een prettig onderscheid. Je gebruikt nog steeds C#, terwijl het starten van een klein stuk werk minder projectritueel vraagt.

Als je de .NET 10 SDK of later gebruikt en een kleine tool wilt maken, is file-based apps daarom een handige werkwijze om te kennen. Eén bronbestand als beginpunt, met de SDK die de projectconfiguratie op zich neemt: soms is dat precies genoeg structuur.