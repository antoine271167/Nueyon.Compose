### Central insight
Bij .NET file-based apps betekent ‘C# als script’ minder handmatig projectwerk: je hoeft geen traditioneel `.csproj`-bestand zelf te maken, maar de .NET SDK genereert projectconfiguratie en compileert het bestand tot een gewone C#-applicatie. Het is dus geen nieuwe C#-interpreter.

### Evidence
1. File-based apps zijn beschikbaar vanaf de .NET 10 SDK; een traditioneel `.csproj`-bestand hoeft niet handmatig te worden aangemaakt.
2. De SDK genereert de benodigde projectconfiguratie en compileert de broncode tot een gewone C#-applicatie. ‘Script’ duidt hier op licht gebruik, niet op een nieuw geïntroduceerde interpreter.

### What the narrative should emphasize
Leg de praktische verschuiving uit: minder handmatige projectconfiguratie, terwijl de SDK het bestand nog steeds compileert tot een gewone applicatie. Beschrijf wat deze mogelijkheid doet; maak er geen algemeen advies of claim over een betere aanpak voor .NET-ontwikkelaars van.

### What should be de-emphasized
De afzonderlijke CLI-aanroepvormen, het JSON-formattervoorbeeld en de lokale test zijn niet nodig om dit onderscheid duidelijk te maken. Ook de bredere workflow en implementatiedetails horen niet bij deze kern.

### Gaps and uncertainty
De Research bevat geen prestatievergelijking met een conventioneel project. Impliceer daarom niet dat file-based apps sneller of trager zijn.