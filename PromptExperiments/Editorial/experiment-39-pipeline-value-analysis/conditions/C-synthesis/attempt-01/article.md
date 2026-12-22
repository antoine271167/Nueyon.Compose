# C# als script: minder projectwerk, geen nieuwe interpreter

**Een C#-bestand uitvoeren zonder zelf een `.csproj` te maken: dat klinkt als scripting. Maar bij .NET file-based apps blijft de code gewoon een normale C#-applicatie. De SDK neemt vooral het projectwerk uit handen.**

Stel: je wilt een klein hulpmiddel maken voor een terugkerende taak. In een traditionele .NET-workflow begin je met een projectbestand en de bijbehorende structuur. Bij een *file-based app* kun je beginnen met een C#-bronbestand. Je voert dat bestand uit; de .NET SDK genereert de benodigde projectconfiguratie en compileert de code tot een gewone C#-applicatie.

Dat is de kern van ‘C# als script’: je kunt een bestand op een lichte manier gebruiken, zonder zelf eerst een traditioneel `.csproj`-bestand aan te maken. Het woord *script* slaat hier dus op de workflow, niet op een nieuwe manier waarop C# wordt uitgevoerd.

## Wel een andere start, geen andere C#

De SDK bouwt de ontbrekende projectconfiguratie op en compileert vervolgens de broncode. Er verschijnt daarmee geen C#-interpreter die je code regel voor regel uitvoert. De uitkomst is een gewone C#-applicatie.

Dat onderscheid is handig om scherp te houden. Wie ‘script’ hoort, kan denken aan een aparte runtime of een afwijkend uitvoermodel. Hier verandert vooral het startpunt: je begint bij een bestand in plaats van bij het handmatig opzetten van een project. De compiler blijft onderdeel van het verhaal.

Voor een ontwikkelaar die een klein idee wil uitwerken, kan dat een herkenbare vorm zijn: eerst de code in één bestand zetten, zonder meteen zelf de traditionele projectconfiguratie te maken. Of die aanpak past, hangt af van wat je bouwt en hoe je ermee wilt werken. De beschikbare informatie zegt niet hoeveel tijd of moeite dit bespaart ten opzichte van een traditioneel project, dus daar is geen algemene winst aan toe te schrijven.

File-based apps zijn daarmee geen aparte C#-variant, maar een andere manier om een C#-applicatie op gang te brengen. Wie de term *script* tegenkomt, hoeft dus geen nieuwe interpreter te verwachten: de SDK regelt de projectconfiguratie, en de code wordt gecompileerd tot een gewone app.