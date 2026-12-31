# Laat je ASP.NET Core-configuratie al bij startup aan de tand voelen

**Een ontbrekende of ongeldige setting ontdek je liever wanneer je applicatie start dan pas als een bepaalde feature die nodig heeft. Met `ValidateOnStart()` kun je geregistreerde options-validatie naar dat moment halen. De regels zelf? Die definieer je apart.**

In ASP.NET Core kun je een configuratiesectie binden aan een getypeerde options-class. Zo werk je in je code met properties in plaats van overal losse configuratiewaarden op te vragen. Je kunt daar ook validatieregels aan koppelen, bijvoorbeeld met DataAnnotations.

Normaal worden die controles uitgevoerd wanneer een options-instantie wordt aangemaakt of opgevraagd. Dat kan betekenen dat een ongeldige waarde pas aan het licht komt zodra een onderdeel van je applicatie de betreffende options nodig heeft. Voor instellingen die nodig zijn om requests of achtergrondwerk goed af te handelen, is het vaak prettiger om dat eerder te weten.

## Regels definiëren, moment kiezen

Neem instellingen voor retries. Je kunt vastleggen dat `MaxRetries` tussen 0 en 10 moet liggen en ASP.NET Core vragen die regel al tijdens startup uit te voeren:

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

`Bind` koppelt de sectie `Retry` aan `RetryOptions`. Met `ValidateDataAnnotations()` worden de DataAnnotations-regels voor die options gebruikt. De `Range`-regel accepteert waarden van 0 tot en met 10. Staat `Retry:MaxRetries` bijvoorbeeld op `20`, dan voldoet die waarde niet en treedt een validatiefout op (`OptionsValidationException`). In dit voorbeeld is dat een illustratie van de regel, geen gemeten uitvoering.

De belangrijke stap is `.ValidateOnStart()`: die zorgt ervoor dat de geregistreerde options-validatie bij het starten van de applicatie wordt uitgevoerd. De methode verzint geen regels en controleert ook niet elk mogelijk probleem in je applicatie. Zonder geregistreerde validatieregels heeft ze niets toe te passen.

Dat onderscheid maakt de API makkelijk te onthouden: eerst bepaal je **wat geldig is**, daarna kies je **wanneer je dat controleert**. Voor configuratie die essentieel is om je service te laten draaien, is startup een logisch controlemoment. Zo krijgt een configuratiefout aandacht op het moment dat de applicatie opkomt, in plaats van later op een plek waar je hem minder verwacht.

Meer voorbeelden en details vind je bij [Options-validatie in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0) en de documentatie over [options in .NET](https://learn.microsoft.com/dotnet/core/extensions/options).