### Central insight
Bij file-based apps betekent ‘C# als script’ dat je een C#-bestand kunt uitvoeren zonder zelf een traditioneel `.csproj`-bestand te maken; de .NET SDK genereert de projectconfiguratie en compileert het bestand tot een gewone C#-applicatie, zonder een nieuwe C#-interpreter te introduceren.

### Evidence
1. Je kunt een C#-bronbestand bouwen en uitvoeren zonder zelf een traditioneel `.csproj`-bestand te maken. De SDK genereert de benodigde projectconfiguratie en compileert de broncode tot een gewone C#-applicatie. ‘Script’ beschrijft hier het lichte gebruik; de functie introduceert geen C#-interpreter. [F01–F02]

### What the narrative should emphasize
Leg uit wat ‘script’ hier wel en niet betekent: minder handmatig projectwerk, maar geen nieuwe interpreter. Beschrijf de gedocumenteerde werking van file-based apps; maak er geen aanbeveling voor ontwikkelaars van en claim niet dat deze aanpak sneller of beter is.

### What should be de-emphasized
De beschikbaarheid vanaf de .NET 10 SDK en de exacte CLI-syntaxis kunnen eventueel als praktische context dienen, maar zijn niet nodig voor dit verhaal. Laat het JSON-voorbeeld en de lokale test buiten beschouwing; die ondersteunen een ander verhaal over gebruik of validatie.

### Gaps and uncertainty
De Research meet niet hoeveel tijd of moeite file-based apps besparen ten opzichte van een traditioneel project. Kwantificeer de besparing daarom niet en maak geen prestatievergelijking.