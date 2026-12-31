# Test timers en delays in .NET zonder op de klok te wachten

**Een test die tien seconden moet wachten om een timer te controleren, maakt je feedbackloop onnodig traag. Laat productiecode timers en delays via een geïnjecteerde `TimeProvider` uitvoeren. In tests kun je met `FakeTimeProvider` de tijd vooruitzetten wanneer jij dat wilt.**

`TimeProvider` is onderdeel van .NET 8 en hoger. Voor eerdere ondersteunde frameworks kun je `Microsoft.Bcl.TimeProvider` gebruiken. Het testpakket [`Microsoft.Extensions.TimeProvider.Testing`](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing) bevat `FakeTimeProvider`; de [TimeProvider-overview](https://learn.microsoft.com/en-us/dotnet/standard/datetime/timeprovider-overview) legt de basis uit.

De belangrijke stap zit in je productiecode: geef die een `TimeProvider` mee en gebruik die voor de timer of delay. In het [voorbeeld met een periodieke teller](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing) maakt `PeriodicCounter` zijn timer aan met `timeProvider.CreateTimer`. De test zet vervolgens de gesimuleerde klok vooruit:

```csharp
var clock = new FakeTimeProvider();
var counter = new PeriodicCounter(clock);

counter.Start(TimeSpan.FromSeconds(10));
Assert.Equal(0, counter.Count);

clock.Advance(TimeSpan.FromSeconds(10));
Assert.Equal(1, counter.Count);

clock.Advance(TimeSpan.FromSeconds(20));
Assert.Equal(3, counter.Count);
```

De test controleert daarmee de eerste timer-tick en daarna nog twee intervallen, zonder die in real time af te wachten. Ruim de teller na afloop op met de cleanup van jouw implementatie.

Hetzelfde patroon werkt voor vertraagd werk. Gebruik in de productiecode bijvoorbeeld `await Task.Delay(delay, timeProvider)`. De test controleert eerst dat de task nog niet voltooid is, zet de gesimuleerde tijd vooruit en wacht daarna met `await` op de task. De [documentatie over FakeTimeProvider](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing) laat dit zien met een delay van vijf minuten, zonder vijf minuten echt te wachten. Handig als je wilt controleren dat werk pas na een ingestelde vertraging verdergaat.

`FakeTimeProvider` stuurt alleen timers en delays aan die de geïnjecteerde `TimeProvider` gebruiken. Andere tijdsafhankelijke code wordt er niet automatisch door beïnvloed. Begin dus bij de timer- of delay-aanroep die je wilt testen: loopt die via de geïnjecteerde provider, dan kun je in de test bepalen wanneer de volgende tick of voltooiing plaatsvindt.