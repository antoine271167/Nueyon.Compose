# Test timers zonder op de klok te staren

**Een timer testen is vaak vooral wachten. Met `FakeTimeProvider` kun je gesimuleerde tijd vooruitzetten en controleren wat je code doet — mits die code de geïnjecteerde `TimeProvider` gebruikt. Dat maakt timer- en delaygedrag een stuk makkelijker te testen zonder de echte tijd te laten verstrijken.**

Denk aan een periodieke taak: elke tien seconden een teller ophogen. Als de code zelf de systeemklok of een timer buiten je `TimeProvider` om gebruikt, heeft een fake klok daar geen invloed op. De timer moet worden aangemaakt via de provider die je aan de code meegeeft. `FakeTimeProvider` bestuurt alleen de tijdsoperaties die via die provider lopen; het is geen algemene pauzeknop voor je hele applicatie.

`TimeProvider` is beschikbaar in .NET 8 en later. Voor eerdere ondersteunde frameworks is er `Microsoft.Bcl.TimeProvider`. De testimplementatie zit in het package [`Microsoft.Extensions.TimeProvider.Testing`](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing). De [TimeProvider-overview](https://learn.microsoft.com/en-us/dotnet/standard/datetime/timeprovider-overview) licht het providerconcept verder toe.

## Een periodieke teller vooruitzetten

Stel dat `PeriodicCounter` een `TimeProvider` ontvangt en met `timeProvider.CreateTimer` elke tien seconden de teller ophoogt. Dan kan een test de klok in stappen verzetten:

```csharp
var clock = new FakeTimeProvider();
var counter = new PeriodicCounter(clock);

counter.Start(TimeSpan.FromSeconds(10));
Assert.Equal(0, counter.Count);

clock.Advance(TimeSpan.FromSeconds(10));
Assert.Equal(1, counter.Count);

clock.Advance(TimeSpan.FromSeconds(20));
Assert.Equal(3, counter.Count);

counter.Stop();
```

Na tien gesimuleerde seconden verwacht de test één increment; twintig seconden erbij levert er nog twee op. Je kunt dus in een paar stappen controleren hoe de periodieke timer reageert, zonder tien of dertig seconden op de echte klok te wachten. Dit is een aangepast fragment van het voorbeeld in de documentatie, geen complete implementatie van `PeriodicCounter`.

## Hetzelfde idee voor een delay

Ook `Task.Delay` kan de provider gebruiken. In een test kun je controleren dat de taak nog niet klaar is, de fake klok vooruitzetten en daarna de taak afwachten:

```csharp
var clock = new FakeTimeProvider();
var delayTask = Task.Delay(TimeSpan.FromMinutes(5), clock);

Assert.False(delayTask.IsCompleted);
clock.Advance(TimeSpan.FromMinutes(5));
await delayTask;
```

De vijf minuten zijn hier gesimuleerd: de test hoeft niet werkelijk vijf minuten stil te zitten. Dat werkt omdat de delay de meegegeven provider gebruikt. Een gewone systeemklokaanroep elders in dezelfde code wordt niet automatisch door `clock.Advance` bestuurd.

Dat is de kern: geef timer- en delaygedrag een `TimeProvider`, en je tests kunnen de tijd die dát gedrag gebruikt zelf vooruitzetten. Een kleine aanpassing aan de manier waarop je tijd aanbiedt, maakt wachten in tests vaak overbodig — en laat je de interessante checks doen in plaats van naar een klok te kijken.
