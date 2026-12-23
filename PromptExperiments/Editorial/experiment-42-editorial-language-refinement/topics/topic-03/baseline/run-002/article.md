# C# zonder eerst een `.csproj` te maken

**Wil je iets kleins in C# uitproberen, dan hoeft het opzetten van een traditioneel project niet altijd de eerste stap te zijn. Vanaf de .NET 10 SDK kun je een C#-bestand gebruiken als file-based app: de SDK regelt de projectconfiguratie en compileert je code tot een gewone C#-applicatie.**

## Minder projectwerk, dezelfde C#-app

In een traditioneel project maak je zelf een `.csproj`-bestand aan als onderdeel van de projectstructuur. Bij een file-based app begin je met een C#-bestand. De .NET SDK genereert de benodigde projectconfiguratie en gebruikt die om de code te compileren.

Dat onderscheid is belangrijk: *file-based* betekent hier niet dat projectconfiguratie of compilatie verdwijnt. Het betekent dat jij die traditionele projectconfiguratie niet zelf hoeft aan te maken. De SDK neemt dat werk op zich.

En het woord *script* kan een verkeerd beeld oproepen. C# wordt hier niet ineens uitgevoerd door een nieuwe interpreter. Het resultaat is een gewone C#-applicatie. De verandering zit dus in de manier waarop je begint, niet in een andere uitvoeringsvorm van C#.

## Waar is dat handig voor?

Stel dat je als .NET-ontwikkelaar een kleine, eenmalige utility wilt maken naast je gewone werk: misschien om een idee te verkennen of een stukje code uit te proberen. Met file-based apps kun je dan starten vanuit één C#-bestand, zonder eerst zelf een traditioneel `.csproj`-bestand te maken.

Dat kan ook prettig zijn voor DevOps- en Azure-teams die regelmatig kleine stukjes C#-werk tegenkomen, maar niet voor elk idee meteen een volledige projectstructuur willen opzetten. Dat is geen belofte dat iedere taak eenvoudiger wordt; het is vooral een lichtere manier om aan zo’n app te beginnen. Voor werk waarbij je wél zelf de traditionele projectconfiguratie wilt maken, blijft het onderscheid relevant.

Mijn take: dit is geen nieuwe C#-taal of een andere runtime, maar een kleine verbetering in de startfrictie. Handig om te kennen als je af en toe iets kleins in C# wilt bouwen of verkennen. Vanaf de .NET 10 SDK kun je beginnen met een bestand — de SDK doet het projectwerk eromheen.