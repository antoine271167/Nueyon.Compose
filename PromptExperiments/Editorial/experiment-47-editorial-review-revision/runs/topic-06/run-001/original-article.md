# Ongeldige options liever bij de start ontdekken

**Met `ValidateOnStart()` kun je geregistreerde options-validatie al tijdens het opstarten van een ASP.NET Core-app uitvoeren. Dat verandert niet welke waarden geldig zijn, maar wel wanneer je ontdekt dat configuratie daar niet aan voldoet.**

In .NET kun je een configuratiesectie binden aan een getypeerde options-class en die via dependency injection gebruiken. Validatieregels, bijvoorbeeld met DataAnnotations, beschrijven vervolgens welke waarden toegestaan zijn. Zonder expliciete startup-validatie worden die regels normaal gecontroleerd wanneer een options-instantie wordt aangemaakt of opgevraagd. Dat kan betekenen dat een configuratieprobleem pas aan het licht komt zodra de betreffende options nodig zijn.

Met `.ValidateOnStart()` haal je de controle naar het moment waarop de app start. De opties-documentatie laat zien hoe je dat combineert met binden en DataAnnotations-validatie: [Options validation in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0) en de [algemene .NET-optionsdocumentatie](https://learn.microsoft.com/dotnet/core/extensions/options).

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

De attributeregel bepaalt de geldige range, inclusief 0 en 10. Staat `Retry:MaxRetries` bijvoorbeeld op `20`, dan voldoet die waarde niet aan de regel. Met `.ValidateOnStart()` wordt de geregistreerde options-validatie bij het opstarten uitgevoerd; een ongeldige options-configuratie leidt tot een validatiefout, waarvoor .NET `OptionsValidationException` beschrijft.

De nuttige scheiding is dus: eerst bepaal je met binding en validatieregels wat voor jouw options geldig is, daarna kies je wanneer die controles plaatsvinden. `.ValidateOnStart()` voegt geen regels toe en controleert ook niet op alle mogelijke problemen in je applicatie. Het zorgt ervoor dat de options-validatie die je al hebt geregistreerd vroeg wordt uitgevoerd.

Bij configuratie waarvan de app afhankelijk is, is dat een kleine, concrete keuze: zet `.ValidateOnStart()` erbij als je die geregistreerde controles liever tijdens startup laat lopen. Kijk voor de volledige options-validatiepatronen in de documentatie en pas ze toe op de configuratie die jouw app gebruikt.