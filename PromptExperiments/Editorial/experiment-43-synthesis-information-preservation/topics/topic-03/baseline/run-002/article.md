# Een C#-bestand, zonder eerst een project op te tuigen

**Soms wil je gewoon iets kleins in C# bouwen en uitvoeren, zonder eerst handmatig een traditionele `.csproj` aan te maken. File-based apps maken dat mogelijk: je begint bij een C#-bronbestand, terwijl de .NET SDK het projectwerk achter de schermen regelt.**

Dat is vooral interessant voor momenten waarop een complete projectstructuur voelt als meer voorbereiding dan de taak zelf. Denk aan een klein hulpmiddel voor een klusje in je dagelijkse developmentwerk, of een stukje C# dat je wilt uitproberen. Je kunt beginnen met de code in een bestand, in plaats van eerst zelf een projectbestand klaar te zetten.

## Minder handwerk, niet een andere C#

De belangrijke nuance zit in wat er achter die eenvoudige start gebeurt. De .NET SDK genereert de projectconfiguratie en compileert de broncode tot een reguliere C#-applicatie. Je krijgt dus niet een nieuwe manier waarop C#-regels als script door een interpreter worden uitgevoerd. “Script” beschrijft hier vooral de lichtere manier van werken: minder handmatig projectwerk voordat je aan de slag kunt.

Dat onderscheid is handig om scherp te houden. De ingang is een los bronbestand, maar de SDK doet nog steeds het werk om er een applicatie van te maken. File-based apps zijn daarmee geen alternatief voor compileren; ze halen een deel van de projectopzet uit jouw handen.

## Wanneer is dat prettig?

Als je als .NET-ontwikkelaar vaak met bestaande projecten werkt, is een `.csproj` natuurlijk vertrouwd. Maar niet elke kleine taak hoeft meteen dezelfde projectceremonie mee te krijgen. Voor een korte verkenning of een bescheiden tool kan het aantrekkelijk zijn om direct met een C#-bestand te starten. Je blijft in C#, terwijl de SDK de projectconfiguratie verzorgt.

De winst zit hier dus in de workflow, niet in een belofte dat de app sneller draait of anders presteert. En als een taak uitgroeit tot iets waarvoor je bewust een traditioneel project wilt beheren, blijft dat een aparte keuze; file-based apps veranderen niet wat compileren betekent.

Voor wie C# graag inzet buiten een al bestaand project, is dit een praktische ontwikkeling om eens te bekijken. Het idee is eenvoudig: begin bij de code, laat de SDK de benodigde projectconfiguratie genereren, en houd “script” vooral niet voor een interpreter.