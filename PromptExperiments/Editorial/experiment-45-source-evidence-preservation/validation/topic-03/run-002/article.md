# C# beginnen zonder eerst een `.csproj` te maken

**Je hebt een klein klusje voor C#: een script, handig hulpmiddel of bescheiden applicatie. Moet je dan meteen een traditioneel project opzetten? Met file-based apps kun je vanaf de .NET 10 SDK beginnen bij een C#-bestand. De SDK regelt de projectconfiguratie achter de schermen; jij hoeft die niet zelf neer te zetten.**

Voor .NET- en Azure-ontwikkelaars is een projectstructuur meestal gewoon onderdeel van het werk. Maar soms wil je eerst iets kleins proberen of een eenvoudige tool maken. Dan kan het opzetten van een project voelen als meer ceremonie dan de taak zelf. File-based apps bieden voor dat soort gevallen een lichtere start.

Je geeft de SDK het bestand dat je wilt uitvoeren:

```bash
dotnet run --file file.cs
```

De optie `--file` selecteert het C#-bronbestand. Vervolgens genereert de .NET SDK de benodigde projectconfiguratie en compileert de code tot een gewone C#-applicatie. Je schrijft dus C# in een bestand, zonder zelf eerst een `.csproj` te hoeven maken.

Dat kan prettig zijn voor bijvoorbeeld een klein script, een hulpmiddel dat je naast je dagelijkse ontwikkelwerk nodig hebt, of een kleine applicatie waarvoor je niet meteen een traditioneel project wilt opzetten. Het bestand is daarbij niet iets wat de runtime regel voor regel als script interpreteert. ‘C# als script’ beschrijft vooral de manier waarop je begint: licht en direct. Onder de motorkap blijft de SDK de code compileren.

Die nuance is handig om scherp te houden. File-based betekent niet dat compilatie verdwijnt; de SDK neemt juist de projectconfiguratie voor zijn rekening die je anders zelf zou aanmaken. De winst zit hier dus in de instap, niet in een andere uitvoeringsmethode. Er is ook geen C#-interpreter geïntroduceerd.

Wil je het eens proberen, begin dan met een klein C#-bestand en de opdracht hierboven. De [documentatie voor file-based apps](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps) en de [C#-tutorial voor file-based programs](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/file-based-programs) leggen de aanpak verder uit. Voor een kleine taak is het een fijne optie om eerst code te schrijven en de projectconfiguratie aan de SDK over te laten.
