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

Het `Range`-attribuut maakt de regel concreet: `MaxRetries` moet tussen 0 en 10 liggen, inclusief de grenzen. Als `Retry:MaxRetries` in de configuratie op `20` staat, schendt die waarde de regel. De options-documentatie noemt `OptionsValidationException` als validatiefout voor ongeldige options.

De volgorde in de registratie helpt de verschillende stappen uit elkaar te houden. `.Bind(...)` koppelt de `Retry`-sectie aan `RetryOptions`. `.ValidateDataAnnotations()` registreert de validatie op basis van de attributen. `.ValidateOnStart()` zorgt vervolgens dat de geregistreerde options-validatie tijdens het opstarten wordt uitgevoerd. De [beschrijving van `ValidateOnStart`](https://learn.microsoft.com/dotnet/core/extensions/options) legt die timing uit.

Dat onderscheid is praktisch bij configuratie die belangrijk is voor het gedrag van je app. Een ongeldige waarde kan zo tijdens het opstarten een validatiefout opleveren, in plaats van pas wanneer de options-instantie voor het eerst wordt gemaakt of gebruikt. Het maakt `ValidateOnStart()` niet tot een algemene controle op alle mogelijke applicatiefouten. Het voert de options-validatie uit die je al hebt geregistreerd.

Kortom: definieer eerst welke configuratiewaarden geldig zijn, en kies daarna wanneer je die regels wilt laten controleren. Voor instellingen die vanaf de start moeten kloppen, is `.ValidateOnStart()` een kleine toevoeging die dat moment expliciet maakt.