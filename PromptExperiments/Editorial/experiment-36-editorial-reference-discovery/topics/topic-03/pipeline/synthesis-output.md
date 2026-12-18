### Central insight
Bij file-based apps betekent ‘C# als script’ dat je een C#-bestand kunt bouwen en uitvoeren zonder zelf een traditioneel `.csproj`-bestand te maken; de .NET SDK genereert de projectconfiguratie en compileert het bestand tot een gewone C#-applicatie, geen interpreter.

### Evidence
1. Een ontwikkelaar kan een C#-bronbestand bouwen en uitvoeren zonder zelf een traditioneel `.csproj`-bestand te maken; de SDK genereert de benodigde projectconfiguratie en compileert de broncode tot een gewone C#-applicatie.
2. De bron gebruikt ‘C# als script’ als informele beschrijving van dit lichte gebruik en zegt dat file-based apps geen C#-interpreter introduceren.

### What the narrative should emphasize
Leg de betekenis van ‘minder projectwerk’ uit aan de hand van het ontbreken van een zelfgemaakt traditioneel `.csproj`-bestand, en maak duidelijk dat de SDK nog steeds configuratie genereert en de code compileert. Beschrijf de specifieke werking van file-based apps; maak er geen algemeen advies over C#-ontwikkeling van.

### What should be de-emphasized
De ondersteunde toepassingen (scripts, kleine hulpmiddelen en kleine applicaties) en de beschikbaarheid vanaf de .NET 10 SDK zijn context, geen noodzakelijke onderdelen van de centrale uitleg. Werk de overige SDK- of CLI-stappen niet uit tenzij dat nodig is om het onderscheid met een interpreter helder te maken.

### Gaps and uncertainty
De bron kwantificeert niet hoeveel tijd of projectwerk dit bespaart. Beschrijf dus het concrete verschil — geen traditioneel `.csproj`-bestand zelf hoeven maken — maar claim geen gemeten tijdwinst. De uitspraak over een interpreter geldt voor wat deze .NET-functie introduceert; generaliseer die niet naar C# of interpreters in het algemeen.