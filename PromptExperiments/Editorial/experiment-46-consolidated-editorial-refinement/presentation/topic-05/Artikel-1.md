# Laat je .NET-tests de klok vooruitspoelen

**Een timer die pas na tien seconden afgaat, is lastig te testen als je test die tien seconden echt moet uitzitten. Met `TimeProvider` en `FakeTimeProvider` kun je tijdgebonden gedrag aansturen vanuit je test — door de klok vooruit te zetten in plaats van te wachten.**

Denk aan een periodieke taak, een tijdelijke cache of werk dat pas na een vertraging mag starten. In al die gevallen wil je kunnen controleren wat je code doet op het relevante moment. De truc is niet om tijd overal te faken, maar om de klok en timers waar je code van afhankelijk is expliciet mee te geven.

## Geef je code een klok

`TimeProvider` is beschikbaar in .NET 8 en hoger. Op eerdere ondersteunde frameworks kun je daarvoor `Microsoft.Bcl.TimeProvider` gebruiken. Je productiecode ontvangt een `TimeProvider` en maakt daar bijvoorbeeld een timer mee aan via `timeProvider.CreateTimer`. In een test geef je die code een `FakeTimeProvider` uit het package [`Microsoft.Extensions.TimeProvider.Testing`](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing).

In het periodieke-countervoorbeeld krijgt de teller zo’n provider. De test start de teller met een interval van tien seconden en controleert vervolgens de waarde na elke stap:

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

De eerste stap laat één timerinterval verstrijken; de volgende twee intervalstappen brengen de teller op drie. De test stuurt de relevante tijd zelf aan, zonder tien of dertig seconden in echte tijd af te wachten. Dit is de kern van het voorbeeld, niet een complete testfixture of productieklare teller.

## Hetzelfde idee voor een delay

Ook vertraagd werk kun je op deze manier testen. Gebruik `Task.Delay(delay, timeProvider)` zodat de delay de provider gebruikt die je kunt vervangen. De test controleert eerst dat de taak nog niet klaar is, schuift de fake tijd vooruit en wacht daarna de taak af. De documentatie demonstreert dit met een delay van vijf minuten: de test hoeft die vijf minuten niet echt te wachten.

Dat laatste is ook de belangrijke grens: `FakeTimeProvider` bestuurt alleen de tijdsgevoelige bewerkingen die daadwerkelijk de geïnjecteerde provider gebruiken. Een andere timer of delay die buiten die provider om loopt, wordt niet vanzelf beïnvloed.

Voor .NET-teams is dit een prettig klein patroon om te kennen. Je hoeft geen hele applicatie rond een abstract testframework te bouwen: maak tijd een dependency op plekken waar timers of delays ertoe doen, en geef tests een fake klok. Als je volgende test anders een flinke pauze nodig heeft, is [`TimeProvider` en testen met `FakeTimeProvider`](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing) een goede plek om verder te kijken.