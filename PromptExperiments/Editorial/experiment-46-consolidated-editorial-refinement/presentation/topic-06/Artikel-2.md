# Laat je ASP.NET Core-configuratie al bij het opstarten controleren

**Een configuratiefout die pas opduikt zodra een bepaald onderdeel voor het eerst instellingen nodig heeft, is een vervelende verrassing. Met `ValidateOnStart()` kun je geregistreerde options-validatie naar het opstartmoment halen. De belangrijke nuance: je stelt hiermee in wanneer de regels draaien, niet welke regels gelden.**

In ASP.NET Core kun je configuratie binden aan een getypeerde options-class. Zo werk je in je code met bijvoorbeeld `RetryOptions` in plaats van losse configuratiewaarden. Je kunt ook regels registreren voor waarden die wel of niet zijn toegestaan. Met `.ValidateDataAnnotations()` laat je DataAnnotations-regels op die class controleren.

Zonder startup-validatie worden de geregistreerde controles normaal uitgevoerd wanneer een options-instance wordt aangemaakt of gebruikt. Dat kan betekenen dat een ongeldige waarde pas aan het licht komt wanneer een onderdeel die instellingen nodig heeft. Voor ontwikkelaars is het nuttig om te weten dat je dit moment kunt vervroegen.

Neem instellingen voor retries. Stel dat `MaxRetries` tussen 0 en 10 moet liggen:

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

De attributeregel bepaalt het toegestane bereik. Staat `Retry:MaxRetries` op `20`, dan voldoet die waarde er niet aan. `.ValidateOnStart()` zorgt er vervolgens voor dat de geregistreerde options-validatie tijdens het opstarten wordt uitgevoerd. Een ongeldige options-configuratie leidt tot een validatiefout, zoals een `OptionsValidationException`.

Die volgorde maakt de rollen helder: `.Bind(...)` koppelt de configuratiesectie aan het type, `.ValidateDataAnnotations()` registreert de DataAnnotations-controle en `.ValidateOnStart()` kiest het moment waarop de geregistreerde validatie plaatsvindt. Die laatste methode maakt dus niet zelf regels aan en controleert ook niet op elke denkbare fout in je applicatie.

Voor instellingen die belangrijk zijn om een applicatie goed te laten draaien, is vroeg valideren een praktische keuze: je laat de bijbehorende configuratiefouten al bij de start naar voren komen, in plaats van te wachten tot de options worden gebruikt. Wil je de opties-validatie verder bekijken, dan vind je de details in de documentatie over [ASP.NET Core options](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0) en [.NET options](https://learn.microsoft.com/dotnet/core/extensions/options).