# Laat je ASP.NET Core-configuratie al bij de start aan de bel trekken

**Een configuratiefout ontdekken zodra een gebruiker precies het betreffende pad raakt, is zelden het moment waarop je denkt: lekker geregeld. Met `ValidateOnStart()` kun je geregistreerde options-validatie al tijdens het opstarten laten uitvoeren. De regels zelf? Die definieer je ergens anders.**

In ASP.NET Core bind je configuratie vaak aan een getypeerde options-klasse. Dat geeft je applicatie een nette C#-representatie van waarden uit bijvoorbeeld een configuratiesectie. Je kunt daar ook validatieregels voor registreren. Zonder extra stap worden die regels normaal gesproken gecontroleerd wanneer een options-instantie wordt aangemaakt of opgevraagd. Denk aan `IOptionsSnapshot<T>.Value` of `IOptionsMonitor<T>.Get`.

Dat kan prima werken, maar het betekent wel dat de controle pas plaatsvindt wanneer de options nodig zijn. Wil je die check liever bij het starten van de applicatie, dan komt `ValidateOnStart()` van pas:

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

Hier bind je de `Retry`-sectie aan `RetryOptions`. `ValidateDataAnnotations()` registreert de controle op de Data Annotation-regels; in dit geval moet `MaxRetries` tussen 0 en 10 liggen. `ValidateOnStart()` vraagt vervolgens om die geregistreerde controle tijdens het opstarten uit te voeren.

Staat `Retry:MaxRetries` op `20`, dan valt de waarde buiten de opgegeven range. Volgens het beschreven patroon wordt de validatie daarmee bij startup verwacht te falen, in plaats van pas wanneer de options later worden opgevraagd. Dat is een gevolg van de combinatie van de regel en het moment van controleren—`ValidateOnStart()` verzint de grens van 10 niet zelf.

Die scheiding is handig om in je hoofd te houden: de options-klasse en geregistreerde validators bepalen wat geldig is; `ValidateOnStart()` bepaalt wanneer die checks worden aangevraagd. Zo kan een ongeldige configuratiewaarde eerder zichtbaar worden. Het is geen controle of een externe service bereikbaar is, en ook geen vangnet voor elke mogelijke runtime-fout. Wel een kleine, gerichte keuze over timing.

De voorbeelden staan bij Microsoft in de documentatie over [options-validatie in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0) en [options in .NET](https://learn.microsoft.com/dotnet/core/extensions/options). Als je options al valideert, is `ValidateOnStart()` een eenvoudige vraag om jezelf te stellen: wil ik deze check pas bij gebruik, of liever zodra de app opkomt?
