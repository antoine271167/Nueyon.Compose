# Test timers in .NET zonder op de klok te wachten

**Een timer of lange delay testen hoeft geen echte wachttijd op te leveren. Met `TimeProvider` in je productiecode en `FakeTimeProvider` in je tests zet je de klok vooruit en controleer je wat er dan gebeurt.**

Bij een test voor een timer of delay moet je anders wachten tot die afloopt. In plaats daarvan injecteer je een `TimeProvider` in je code. `TimeProvider` zit in .NET 8 en later; voor eerdere ondersteunde frameworks is er `Microsoft.Bcl.TimeProvider`. Voor tests biedt `Microsoft.Extensions.TimeProvider.Testing` de `FakeTimeProvider`. De [TimeProvider-documentatie](https://learn.microsoft.com/en-us/dotnet/standard/datetime/timeprovider-overview) en de uitleg over [testen met FakeTimeProvider](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing) beschrijven deze onderdelen.

De timer of delay die je wilt testen, moet wel de geïnjecteerde provider gebruiken. In het voorbeeld met een periodieke teller krijgt de teller een `TimeProvider` en maakt hij zijn timer aan via `timeProvider.CreateTimer`. Zo kan de test de tijd van die timer simuleren:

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

Na tien gesimuleerde seconden is de teller één keer bijgewerkt; na nog eens twintig seconden staat hij op drie. Je hoeft daarvoor niet dertig seconden in realtime te wachten. Ruim de timer na afloop op volgens de cleanup van je eigen `PeriodicCounter`-implementatie.

Hetzelfde idee werkt voor vertraagd werk. Gebruik bijvoorbeeld `await Task.Delay(delay, timeProvider)` en controleer eerst dat de taak nog niet klaar is. Zet daarna de fake klok vooruit en await de taak. In het gedocumenteerde voorbeeld wordt zo een delay van vijf minuten getest zonder vijf minuten echt af te wachten. Zie de [delay-test in de documentatie](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing) voor de volledige opzet.