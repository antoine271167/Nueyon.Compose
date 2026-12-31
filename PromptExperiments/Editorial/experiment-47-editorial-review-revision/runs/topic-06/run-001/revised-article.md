# Ongeldige options liever bij de start ontdekken

**Met `ValidateOnStart()` kun je geregistreerde options-validatie al tijdens het opstarten van een ASP.NET Core-app uitvoeren. De regels blijven hetzelfde; je ontdekt alleen eerder dat de configuratie er niet aan voldoet.**

In .NET kun je een configuratiesectie binden aan een getypeerde options-class en die via dependency injection gebruiken. Validatieregels, bijvoorbeeld met DataAnnotations, beschrijven welke waarden zijn toegestaan. Zonder startup-validatie worden die regels normaal gecontroleerd wanneer een options-instantie wordt aangemaakt of opgevraagd. Een configuratieprobleem kan daardoor pas opduiken wanneer de betreffende options nodig zijn. De documentatie beschrijft [options-validatie in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0) en de [algemene .NET-options](https://learn.microsoft.com/dotnet/core/extensions/options).

Neem instellingen voor retries. Als `MaxRetries` tussen 0 en 10 moet liggen, kun je dat zo vastleggen:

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

De `Range`-regel laat waarden van 0 tot en met 10 toe. Staat `Retry:MaxRetries` bijvoorbeeld op `20`, dan voldoet die waarde er niet aan. `.ValidateOnStart()` voert de geregistreerde options-validatie uit tijdens het opstarten. Bij ongeldige options-configuratie volgt een validatiefout, beschreven als `OptionsValidationException`.

De regel bepaalt dus welke waarden geldig zijn; `.ValidateOnStart()` bepaalt wanneer die regel wordt gecontroleerd. Voor je retry-instellingen kun je het erbij zetten als je de validatie liever tijdens startup uitvoert.