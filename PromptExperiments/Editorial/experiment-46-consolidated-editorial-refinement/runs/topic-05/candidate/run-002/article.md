# Test timers en delays in .NET zonder op de klok te wachten

**Een test die tien seconden moet wachten om een timer te controleren, maakt je feedbackloop onnodig traag. Met `TimeProvider` kan productiecode tijdsafhankelijke operaties gebruiken via een geïnjecteerde provider. In tests laat `FakeTimeProvider` die tijd vooruitgaan wanneer jij dat wilt.**

`TimeProvider` zit in .NET 8 en hoger. Voor eerdere ondersteunde frameworks is er `Microsoft.Bcl.TimeProvider`. De testpackage [`Microsoft.Extensions.TimeProvider.Testing`](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing) bevat `FakeTimeProvider`; de [TimeProvider-overview](https://learn.microsoft.com/en-us/dotnet/standard/datetime/timeprovider-overview) legt de basis uit.

De belangrijke stap zit in de productiecode: geef die een `TimeProvider` mee en gebruik die provider voor de timer of delay. In het voorbeeld van een periodieke teller maakt `PeriodicCounter` zijn timer aan met `timeProvider.CreateTimer`. De test kan vervolgens de gesimuleerde klok vooruitzetten:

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

Deze test controleert dus zowel de eerste timer-tick als twee extra intervallen, zonder die intervallen in real time af te wachten. In een echte test voeg je eventueel de cleanup toe die bij jouw teller hoort.

Hetzelfde patroon werkt voor vertraagd werk. Gebruik in de productiecode bijvoorbeeld `await Task.Delay(delay, timeProvider)`. De test start de operatie, controleert dat de task nog niet voltooid is, voert `Advance` uit en await daarna de task. De documentatie laat dit zien met een delay van vijf minuten, zonder vijf minuten echt te wachten. Dat is handig wanneer je bijvoorbeeld wilt controleren dat werk pas na een ingestelde vertraging verdergaat.

De grens is belangrijk: fake time bestuurt alleen de timers en delays die de geïnjecteerde `TimeProvider` gebruiken. Andere tijdsafhankelijke code wordt er niet automatisch door beïnvloed. Zoek in je code dus eerst op timer- en delay-aanroepen, maak de provider daar expliciet en test vervolgens met `FakeTimeProvider`. Zo kun je tijdsgebonden gedrag gericht controleren zonder je test op de wandklok te laten leunen.