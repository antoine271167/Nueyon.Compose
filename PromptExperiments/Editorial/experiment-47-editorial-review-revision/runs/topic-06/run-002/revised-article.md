# Laat je ASP.NET Core-configuratie al bij het opstarten controleren

**Met `ValidateOnStart()` kun je geregistreerde options-validatie uitvoeren zodra je ASP.NET Core-app start. De validatieregels zelf veranderen niet; je kiest alleen een eerder moment om ze uit te voeren. Dat is handig voor instellingen die je applicatie nodig heeft, zoals het aantal retries.**

Met het options-patroon bind je een configuratiesectie aan een getypeerde class die je via dependency injection beschikbaar maakt. Attributen uit DataAnnotations kunnen aangeven welke waarden geldig zijn. Daarvoor registreer je ook `.ValidateDataAnnotations()`. Zonder startup-validatie worden de checks normaal uitgevoerd wanneer een options-instantie wordt gemaakt of gebruikt. De [documentatie over options-validatie](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0) beschrijft zowel het binden als het registreren van die regels.

Neem een retry-instelling waarbij je maximaal tien retries wilt toestaan:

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

Het `Range`-attribuut maakt de regel concreet: `MaxRetries` moet tussen 0 en 10 liggen, inclusief de grenzen. Staat `Retry:MaxRetries` op `20`, dan voldoet die waarde niet aan de regel. De [options-documentatie](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0) noemt `OptionsValidationException` als validatiefout voor ongeldige options.

De registratie laat zien waar de verschillende stappen zitten. `.Bind(...)` koppelt de `Retry`-sectie aan `RetryOptions`. `.ValidateDataAnnotations()` registreert de validatie op basis van de attributen. Daarna zorgt `.ValidateOnStart()` ervoor dat die geregistreerde options-validatie tijdens het opstarten wordt uitgevoerd. De [documentatie van `ValidateOnStart`](https://learn.microsoft.com/dotnet/core/extensions/options) beschrijft die timing.

Voor deze retry-instelling betekent dat: als `MaxRetries` op `20` staat, komt de validatiefout bij het opstarten aan het licht, in plaats van wanneer de code de options voor het eerst nodig heeft.