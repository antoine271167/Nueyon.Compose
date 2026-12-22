### Central insight
File-based apps maken het mogelijk een C#-bestand te bouwen en uit te voeren zonder zelf een traditioneel `.csproj`-bestand te maken, maar de .NET SDK genereert wel de projectconfiguratie en compileert de code tot een gewone C#-applicatie; ‘script’ slaat hier op licht gebruik, niet op een interpreter.

### Evidence
1. Vanaf de .NET 10 SDK kunnen ontwikkelaars een C#-bronbestand bouwen en uitvoeren zonder zelf een traditioneel `.csproj`-bestand te maken. [F01]
2. De SDK genereert de benodigde projectconfiguratie en compileert de broncode tot een gewone C#-applicatie. De bron gebruikt ‘C# als script’ informeel voor licht gebruik en introduceert geen C#-interpreter. [F02]

### What the narrative should emphasize
Leg de tegenstelling uit tussen minder handmatig projectwerk en de feitelijke uitvoering: de SDK verzorgt de configuratie en compilatie; er is geen interpreter. Beschrijf dit als de werking en terminologie van file-based apps, niet als advies aan ontwikkelaars om een bepaalde aanpak te kiezen.

### What should be de-emphasized
De genoemde toepassingen—scripts, kleine hulpmiddelen en kleine applicaties—kunnen hooguit kort als context dienen. Een bredere uitleg van workflows of andere .NET-mogelijkheden is voor dit verhaal niet nodig.

### Gaps and uncertainty
De bronnen kwantificeren niet hoeveel projectwerk wordt bespaard. Beschrijf dus het concrete verschil—zelf geen traditioneel `.csproj`-bestand hoeven maken—zonder de tijdsbesparing te kwantificeren.