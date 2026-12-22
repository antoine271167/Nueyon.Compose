## File-based apps: een C#-bestand uitvoeren zonder zelf een `.csproj` te maken

Met file-based apps kunnen .NET-ontwikkelaars een C#-bestand uitvoeren zonder zelf een traditioneel `.csproj`-bestand aan te maken. De .NET SDK genereert de projectconfiguratie en compileert het bestand tot een gewone C#-applicatie.

In deze context verwijst ‘script’ naar licht gebruik. Het betekent niet dat de code door een nieuwe C#-interpreter wordt uitgevoerd: de uitvoering verloopt via compilatie door de SDK.