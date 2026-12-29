# Tests met tijdmachine: timers testen met `FakeTimeProvider`

**Een test die vijf minuten moet wachten om een delay te controleren, is niet per se grondig — soms is hij vooral lang. Met `TimeProvider` en `FakeTimeProvider` kun je tijdgebonden .NET-code testen door de klok in je test vooruit te zetten.**

Timers en delays duiken op in allerlei herkenbare code: periodieke achtergrondtaken, time-outs of een stukje werk dat pas later verder mag. Zulke logica testen kan onhandig worden als je test echt op de klok wacht. De aanpak hier is eenvoudig: laat productiecode een `TimeProvider` gebruiken en geef de test een nepklok die je zelf vooruit kunt zetten.

`TimeProvider` zit in .NET 8 en nieuwer. Voor eerdere ondersteunde frameworks is er `Microsoft.Bcl.TimeProvider`. De testpackage `Microsoft.Extensions.TimeProvider.Testing` bevat `FakeTimeProvider`. Meer achtergrond vind je in het [overzicht van TimeProvider](https://learn.microsoft.com/en-us/dotnet/standard/datetime/timeprovider-overview) en de uitleg over [testen met FakeTimeProvider](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing).

## Een periodieke teller, zonder wachten

In het voorbeeld krijgt een `PeriodicCounter` een `TimeProvider` mee. De teller maakt zijn timer via `timeProvider.CreateTimer`; de test kan daardoor de fake klok gebruiken voor die timer.

De kern van de test ziet er zo uit:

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

De teller begint op nul. Na tien gesimuleerde seconden staat hij op één; na nog twintig seconden op drie. Je test dus het gedrag rond de timer zonder die intervallen echt af te wachten.

Hetzelfde idee werkt voor delayed work. Geef `timeProvider` mee aan `Task.Delay(delay, timeProvider)`. In de test controleer je eerst dat de task nog niet klaar is, zet je de fake tijd vooruit en await je daarna de task. Zo test het gedocumenteerde voorbeeld een delay van vijf minuten zonder vijf minuten van je test-run af te snoepen.

## De belangrijke voorwaarde

De fake klok bestuurt niet automatisch alle tijd in je applicatie. Alleen relevante timer- en delay-operaties die de geïnjecteerde `TimeProvider` gebruiken, reageren op `clock.Advance(...)`. Gebruikt een ander stuk code een andere klok of tijdsbron, dan valt dat buiten deze testbesturing.

Dat maakt dit vooral een handige manier om tijdgebonden gedrag expliciet te maken: welke klok gebruikt deze timer, en welke klok gebruikt deze delay? Voor .NET-ontwikkelaars die zulke logica testen, is `FakeTimeProvider` het proberen waard. Begin bijvoorbeeld met één periodieke taak of één delay en kijk of je test de tijd zelf kan laten lopen, in plaats van andersom.
