# Laat je .NET-tests de klok vooruitzetten

**Een timer die pas over tien seconden afgaat? In je test hoef je daar niet tien seconden op te wachten. Met `TimeProvider` en `FakeTimeProvider` kun je de tijd vooruitzetten en controleren wat je code dan doet — zolang die code de geïnjecteerde tijdprovider gebruikt.**

Timers en delays zijn heel gewone onderdelen van applicaties: denk aan periodieke taken, een retry na een pauze of werk dat pas na een bepaalde wachttijd verdergaat. Maar zulke code testen kan onhandig worden als je test werkelijk op de klok moet wachten. In .NET is er een praktische manier om dat te vermijden: laat je productiecode tijd gebruiken via een geïnjecteerde `TimeProvider`, en gebruik in je test een `FakeTimeProvider`.

`TimeProvider` is beschikbaar in .NET 8 en hoger. Voor eerdere ondersteunde frameworks is er `Microsoft.Bcl.TimeProvider`. De testpackage [`Microsoft.Extensions.TimeProvider.Testing`](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing) bevat `FakeTimeProvider`.

## Een periodieke teller, zonder wachten

Stel dat een `PeriodicCounter` op vaste intervallen zijn teller verhoogt. De teller krijgt een `TimeProvider` binnen en maakt daarmee zijn timer aan via `timeProvider.CreateTimer`. In de test geef je hem een fake klok. Vervolgens bepaal je zelf wanneer de timer afgaat:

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

Na de eerste stap vooruit is één interval verstreken en staat de teller op één. Na nog eens twintig seconden zijn er twee intervallen bij gekomen: de teller staat op drie. De test controleert dus concreet wat er na verstreken tijd gebeurt, zonder die tijd echt af te wachten. Dit voorbeeld is gebaseerd op de [uitleg over testen met `FakeTimeProvider`](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing).

Het belangrijke detail zit in de constructor: de teller moet de provider krijgen en die gebruiken voor zijn timer. Een fake klok neemt niet automatisch alle tijdsafhankelijke code in je applicatie over.

## Ook handig voor delays

Hetzelfde idee werkt voor vertraagd werk. Als je code `Task.Delay` aanroept met de provider, kan de test nagaan dat de taak nog niet klaar is, de gesimuleerde tijd vooruitzetten en daarna de taak awaiten. De documentatie laat dat zien met een delay van vijf minuten: de test hoeft geen vijf echte minuten stil te zitten.

```csharp
var clock = new FakeTimeProvider();
var task = Task.Delay(TimeSpan.FromMinutes(5), clock);

Assert.False(task.IsCompleted);
clock.Advance(TimeSpan.FromMinutes(5));
await task;
```

In echte code geef je de provider doorgaans door aan de component die de delay uitvoert; in de test injecteer je de fake. Daarmee houd je het mechanisme hetzelfde en verander je alleen de klok die de test bestuurt.

`FakeTimeProvider` maakt dus niet ieder stukje tijdsafhankelijke code vanzelf voorspelbaar. Alleen timers, delays en andere relevante operaties die de geïnjecteerde provider gebruiken, reageren op de tijd die je vooruitzet. Maar voor precies die onderdelen is het een prettig testidee: in plaats van wachten, stuur je de klok. Als je periodieke taken of vertragingen test, is dit een kleine aanpak die het uitproberen waard is.