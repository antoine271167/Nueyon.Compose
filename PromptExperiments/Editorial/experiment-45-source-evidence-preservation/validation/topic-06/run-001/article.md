# Laat je ASP.NET Core-configuratie al bij de start controleren

**Een verkeerde configuratiewaarde ontdekken zodra een onderdeel van je app die nodig heeft, is rijkelijk laat. Met `.ValidateOnStart()` kun je geregistreerde options-validatie naar het opstartmoment halen. De regels veranderen niet; alleen het moment waarop ze worden uitgevoerd.**

In een ASP.NET Core-app zet je configuratie vaak om naar een getypeerde class. Zo kun je bijvoorbeeld retry-instellingen als `RetryOptions` injecteren in de onderdelen die ze nodig hebben. Met DataAnnotations kun je regels vastleggen voor toegestane waarden. Denk aan een maximum voor het aantal retries.

Die twee stappen — configuratie binden en validatieregels registreren — bepalen wat er gecontroleerd wordt. Zonder `.ValidateOnStart()` vindt die validatie normaal gesproken plaats wanneer een options-instantie wordt aangemaakt of gebruikt. Dat kan betekenen dat een ongeldige waarde pas later aan het licht komt.

## De regels eerder uitvoeren

`.ValidateOnStart()` laat ASP.NET Core de geregistreerde options-validatie uitvoeren tijdens het opstarten van de app. Een compact voorbeeld:

```csharp
builder.Services.AddOptions<RetryOptions>()
    .Bind(builder.Configuration.GetSection("Retry"))
    .ValidateDataAnnotations()
    .ValidateOnStart();

public class RetryOptions
{
    [System.ComponentModel.DataAnnotations.Range(0, 10)]
    public int MaxRetries { get; set; }
}
```

Hier wordt de `Retry`-configuratiesectie gebonden aan `RetryOptions`. `.ValidateDataAnnotations()` zorgt ervoor dat de DataAnnotations-regels worden toegepast. De `[Range(0, 10)]`-regel staat waarden van 0 tot en met 10 toe. Als `Retry:MaxRetries` bijvoorbeeld op `20` staat, voldoet die waarde dus niet aan de regel. De validatie leidt dan tot een fout; voor ongeldige options is `OptionsValidationException` het relevante exceptiontype.

De volgorde maakt de bedoeling goed leesbaar: eerst binden, dan regels registreren en vervolgens aangeven wanneer die regels moeten draaien. `.ValidateOnStart()` bedenkt zelf geen regels. Zonder een geregistreerde validatie heeft de methode geen extra voorwaarden om af te dwingen.

## Een kleine keuze met een duidelijk effect

Voor configuration-gedreven onderdelen zoals retries is het nuttig om te weten of de ingestelde waarden aan de regels voldoen voordat de app verdergaat met normaal gebruik. Tegelijk is dit geen algemene controle van alle mogelijke fouten in je applicatie: het gaat specifiek om de geregistreerde options-validatie.

De kern is dus eenvoudig: definieer eerst wat geldige configuratie betekent, en kies daarna wanneer je dat wilt controleren. Wil je die check al bij het opstarten, dan is `.ValidateOnStart()` een kleine toevoeging met een heel concrete rol. Zie ook [Options validation voor ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0) en de [.NET-documentatie over options](https://learn.microsoft.com/dotnet/core/extensions/options).
