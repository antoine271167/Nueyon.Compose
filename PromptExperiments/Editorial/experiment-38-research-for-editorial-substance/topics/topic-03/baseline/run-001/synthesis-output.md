### Central insight
Bij file-based apps betekent ‘C# als script’ dat je een C#-bestand kunt gebruiken zonder zelf een traditioneel `.csproj`-bestand te maken; de .NET SDK genereert de configuratie en compileert het bestand tot een gewone C#-applicatie, geen interpreter.

### Evidence
1. Een C#-bronbestand kan worden gebouwd en uitgevoerd zonder dat de ontwikkelaar zelf een traditioneel `.csproj`-bestand maakt. De SDK genereert de benodigde projectconfiguratie en compileert de bron tot een gewone C#-applicatie. De bron gebruikt ‘script’ voor dit lichte gebruik en beschrijft geen nieuwe C#-interpreter. [Research Fact 2]

### What the narrative should emphasize
Leg de betekenis van ‘script’ uit aan de hand van het onderscheid tussen minder handmatig projectwerk en hoe de code daadwerkelijk wordt uitgevoerd: de SDK genereert configuratie en compileert naar een gewone applicatie. Beschrijf deze productmogelijkheid; maak er geen algemeen advies voor .NET-ontwikkelaars van.

### What should be de-emphasized
De beschikbaarheid vanaf .NET 10 en de genoemde toepassingsgebieden (scripts, kleine hulpmiddelen en kleine applicaties) zijn context, maar niet nodig om dit onderscheid uit te leggen. Vermijd ook bredere claims over de voordelen van file-based apps.

### Gaps and uncertainty
Er is geen prestatievergelijking met projectgebaseerde workflows. Trek dus geen conclusies over snelheid of algemene kwaliteitsvoordelen.