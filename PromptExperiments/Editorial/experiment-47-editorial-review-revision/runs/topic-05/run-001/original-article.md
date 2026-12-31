# Test timers in .NET zonder op de klok te wachten

**Een timer of lange delay testen hoeft geen echte tijd te kosten. Met `TimeProvider` in je productiecode en `FakeTimeProvider` in je tests kun je de klok vooruitzetten en controleren wat er dan gebeurt.**

Een test die afhankelijk is van tijd kan anders betekenen dat je daadwerkelijk op een timer wacht. De aanpak is om de klok niet rechtstreeks vanuit je code te gebruiken, maar een `TimeProvider` te injecteren. `TimeProvider` zit in .NET 8 en later; voor eerdere ondersteunde frameworks is er `Microsoft.Bcl.TimeProvider`. Voor tests biedt `Microsoft.Extensions.TimeProvider.Testing` de `FakeTimeProvider`. De [TimeProvider-documentatie](https://learn.microsoft.com/en-us/dotnet/standard/datetime/timeprovider-overview) en de uitleg over [testen met FakeTimeProvider](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing) beschrijven deze onderdelen.

De belangrijke voorwaarde: de timer of delay die je wilt sturen, moet de geïnjecteerde provider gebruiken. In het periodieke-countervoorbeeld krijgt de counter een `TimeProvider` en maakt die zijn timer aan met `timeProvider.CreateTimer`. Zo kan de test de tijd van die timer simuleren:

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

De test controleert dus concreet dat de counter na tien gesimuleerde seconden één keer is bijgewerkt en na nog eens twintig seconden drie keer in totaal. Je hoeft daarvoor niet dertig seconden in realtime te wachten. Ruim de timer na afloop op volgens de cleanup van je eigen `PeriodicCounter`-implementatie.

Hetzelfde idee werkt voor vertraagd werk. Gebruik bijvoorbeeld `await Task.Delay(delay, timeProvider)` en controleer eerst dat de taak nog niet klaar is. Daarna zet je de fake klok vooruit en await je de taak. In het gedocumenteerde voorbeeld wordt zo een delay van vijf minuten getest zonder vijf minuten echt af te wachten. Zie de [delay-test in de documentatie](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing) voor de volledige opzet.

Dit is vooral handig wanneer je gedrag rond periodieke timers of uitgestelde acties wilt testen zonder de test aan echte wachttijd te binden. Het maakt niet automatisch alle tijdsafhankelijke code stuurbaar: alleen bewerkingen die de geïnjecteerde `TimeProvider` gebruiken, reageren op de fake klok. Loop bij een timer- of delaytest dus eerst na welke provider de productiecode daadwerkelijk gebruikt.