# Een C#-bestand zonder projectrompslomp

**Wil je een klein idee in C# uitproberen zonder eerst een traditioneel `.csproj`-bestand aan te maken? Met file-based apps kun je een C#-bestand uitvoeren en de projectconfiguratie aan de .NET SDK overlaten. De code wordt nog steeds gecompileerd: ‘script’ beschrijft hier vooral het lichte gebruik, niet een nieuwe C#-interpreter.**

In het dagelijks .NET-werk hoort een projectbestand vaak gewoon bij de start. Dat is logisch voor een applicatie met een blijvende structuur, maar voor een klein experiment voelt het soms alsof je eerst een bouwplaats moet inrichten voordat je één plank kunt zagen.

File-based apps bieden een andere ingang: begin met een C#-bestand, zonder zelf een traditioneel `.csproj`-bestand te maken. Denk bijvoorbeeld aan een ontwikkelaar die een klein idee wil verkennen of een beperkte taak in C# wil uitwerken. In plaats van eerst handmatig een project op te zetten, kan diegene het bestand uitvoeren als file-based app.

## Minder projectwerk, geen nieuwe taalmodus

De belangrijke nuance zit achter de schermen. De .NET SDK genereert de projectconfiguratie en compileert het bestand tot een gewone C#-applicatie. Je krijgt dus niet een aparte C#-interpreter die de code op een andere manier uitvoert. De SDK neemt projectwerk uit handen; de code blijft C# die wordt gecompileerd.

Dat maakt het onderscheid tussen ‘script’ en ‘applicatie’ minder mysterieus. In deze context zegt ‘script’ iets over hoe licht je begint en gebruikt, niet over een andere uitvoeringsmotor. Een bestand kan dus een handige, compacte ingang zijn zonder dat compilatie verdwijnt.

Voor .NET-ontwikkelaars is dat een bruikbaar mentaal model: je hoeft niet elk klein stukje C# meteen in een zelf aangemaakt project te plaatsen, maar je werkt ook niet ineens buiten het vertrouwde compilatiemodel. De techniek kan passen bij een korte verkenning of een kleine, afgebakende taak. Voor grotere of blijvende applicaties blijft de vraag naar passende projectstructuur gewoon bestaan; file-based betekent niet automatisch dat een projectbestand nooit nodig is.

De aantrekkingskracht zit wat mij betreft in die bescheidenheid: minder ceremonie om met een C#-bestand aan de slag te gaan, zonder te doen alsof compilatie of de .NET SDK verdwenen is. Als je bij een klein idee vaak eerst tegen projectinrichting opziet, is file-based apps een concept om verder te bekijken. Niet omdat het elk project vervangt, maar omdat soms één bestand een prettige plek is om te beginnen.