# C# zonder zelf een `.csproj` te maken: scriptsgevoel, gewone .NET-app

**Een klein C#-idee uitproberen begint vaak met een praktische vraag: moet ik hiervoor meteen een volledig project aanmaken? Met .NET file-based apps kun je starten vanuit een C#-bestand, terwijl de SDK de projectconfiguratie regelt. Dat voelt licht en direct — maar onder de motorkap blijft het gewoon een gecompileerde C#-app.**

Stel: je wilt een klein hulpmiddel maken of een idee verkennen. Je wilt je aandacht bij de code houden, niet eerst bij het handmatig opzetten van een traditioneel `.csproj`-bestand. File-based apps bieden daarvoor een andere instap: je begint met een C#-bronbestand en laat de .NET SDK de benodigde projectconfiguratie genereren.

Daarna compileert de SDK de code tot een gewone C#-applicatie. Schematisch:

```text
C#-bestand → projectconfiguratie door de SDK → compilatie → C#-applicatie
```

De winst zit dus in de manier waarop je begint: je hoeft zelf niet eerst het traditionele projectbestand aan te maken. Dat betekent niet dat projectconfiguratie helemaal verdwijnt; de SDK maakt die juist voor je. En het verandert ook niet hoe C# wordt uitgevoerd.

## ‘Script’ slaat op de workflow

De term *script* kan doen denken aan code die rechtstreeks door een interpreter wordt uitgevoerd. Dat is hier niet wat er gebeurt. File-based apps introduceren geen nieuwe C#-interpreter: de SDK compileert je bestand tot een gewone applicatie.

Het scriptachtige zit vooral in de lichte werkwijze. Je kunt vanuit één bestand beginnen, zonder eerst zelf de gebruikelijke projectstructuur op te zetten. Dat maakt deze aanpak interessant voor een kleine verkenning of een eenvoudig hulpmiddel waarbij je direct bij de C#-code wilt uitkomen. Of het bij jouw situatie past, hangt af van hoeveel projectinrichting je zelf wilt beheren.

## Minder projectwerk, niet een andere C#

De belangrijke nuance is daarmee ook de nuttigste: file-based apps veranderen de aanloop naar een C#-app, niet de uitvoeringsmethode. Verwacht dus geen andere runtime of een prestatieverschil op basis van het woord *script*. Het gaat om een andere manier om de SDK het projectwerk te laten afhandelen.

Werk je graag vanuit een klein bestand en wil je zien hoe dat bevalt, dan is dit een aanpak om te proberen. Denk er alleen aan als een lichtere start met C# — niet als C# dat ineens wordt geïnterpreteerd.