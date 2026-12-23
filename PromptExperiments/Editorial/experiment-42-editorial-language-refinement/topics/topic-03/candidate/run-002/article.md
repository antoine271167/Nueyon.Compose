# C# zonder eerst een projectbestand op te tuigen

**Een klein C#-idee hoeft niet meteen te beginnen met het aanmaken van een `.csproj`. Vanaf de .NET 10 SDK kun je een file-based app maken vanuit één C#-bestand. De SDK regelt de projectconfiguratie en compileert je code tot een gewone C#-applicatie.**

Dat is het handige om te onthouden: *file-based* betekent minder projectwerk dat je zelf hoeft te doen, niet een nieuwe manier waarop C# wordt uitgevoerd.

## Eén bestand, wel een gewone applicatie

Bij een traditionele .NET-app maak je doorgaans een projectbestand aan naast je C#-code. In een file-based app begin je met een C#-bestand. De SDK genereert de benodigde projectconfiguratie en compileert de code vervolgens tot een gewone app.

Je kunt het dus zien als een lichtere ingang tot hetzelfde soort C#-applicatie: **bestand → SDK-configuratie → compilatie**. De projectconfiguratie is niet ineens overbodig; je hoeft die alleen niet zelf als traditioneel `.csproj`-bestand aan te maken.

Dat onderscheid is nuttig, want het woord *script* kan een ander beeld oproepen: code die door een nieuwe interpreter wordt uitgevoerd. Dat is hier niet wat er gebeurt. “C# als script” beschrijft vooral hoe eenvoudig je met één bestand kunt beginnen; de SDK compileert de code nog steeds tot een gewone C#-applicatie.

## Wanneer is dat interessant?

Denk aan een klein hulpprogramma dat je voor een eenmalige taak wilt schrijven, of aan een idee dat je eerst in C# wilt uitwerken voordat je besluit hoe het verder moet. In zo’n situatie kan het prettig zijn om niet meteen ook een projectbestand te hoeven opzetten. De file-based aanpak richt zich precies op dat stukje frictie.

Voor groter werk blijft de kern van het verhaal hetzelfde: dit gaat over hoe je begint, niet over een andere runtime of een belofte over snelheid. Er is hier geen reden om een prestatieverschil met conventionele projecten te veronderstellen.

Werk je met .NET 10 of kijk je ernaar? Dan is file-based apps een interessante optie om te verkennen wanneer je C#-code klein en zelfstandig mag beginnen. Minder ceremonie rond het bestand; gewoon C# dat door de SDK wordt gecompileerd.