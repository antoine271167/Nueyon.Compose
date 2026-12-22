# C# zonder eerst een `.csproj` te maken

**Wil je een klein C#-programma proberen of een eenmalig klusje automatiseren, dan voelt een projectbestand soms als extra voorbereiding. Met file-based apps kun je beginnen met één C#-bestand. Dat klinkt als scripting, maar de code wordt nog steeds gewoon door de .NET SDK gecompileerd.**

Normaal begint een .NET-app vaak met een projectbestand, zoals `MijnApp.csproj`, naast de C#-code. Daarin staat de projectconfiguratie. Bij een file-based app hoef je dat traditionele bestand niet zelf aan te maken. Je schrijft de code in een C#-bestand en de .NET SDK genereert de benodigde projectconfiguratie.

Daarna compileert de SDK de code tot een gewone C#-applicatie. De onderdelen werken dus samen als volgt: jij levert het C#-bestand aan, de SDK verzorgt de projectconfiguratie op de achtergrond en de compiler maakt er een applicatie van. Er verschijnt geen nieuwe C#-interpreter die de regels één voor één als script uitvoert.

## Wanneer is dat handig?

Stel dat je een klein hulpmiddel wilt maken om een terugkerende taak uit te voeren, of gewoon een idee in C# wilt uitproberen. Dan kun je je aandacht meteen op de code richten, zonder eerst zelf een traditioneel `.csproj`-bestand te maken. Dat kan de instap voor zo’n kleine taak prettiger maken — niet omdat de app daardoor sneller is, maar omdat je minder projectstructuur hoeft op te zetten voordat je begint.

Dat lichte gebruik is ook precies wat het woord *script* hier kan suggereren. Zie het als een beschrijving van de manier waarop je de code gebruikt: compact en zonder zelf een traditioneel projectbestand te maken. Het beschrijft niet hoe de code wordt uitgevoerd. De SDK compileert die nog steeds tot een gewone C#-applicatie.

File-based apps zijn daarmee geen reden om elk bestaand .NET-project om te bouwen of om een `.csproj` voortaan te vermijden. Ze bieden vooral een andere start voor kleine of verkennende taken. Als je vooral dát projectbestand niet wilt optuigen, is één C#-bestand een laagdrempelige manier om te beginnen.