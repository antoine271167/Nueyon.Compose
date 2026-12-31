# TimeProvider and FakeTimeProvider
Source snapshot paraphrased from official documentation, accessed 2026-12-29.
S1 https://learn.microsoft.com/en-us/dotnet/standard/datetime/timeprovider-overview (availability, abstraction, fake implementation)
S2 https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing (Testing with FakeTimeProvider, Test periodic operations, Test with delays).
- System.TimeProvider abstracts time. Included in .NET 8+; earlier supported frameworks can use Microsoft.Bcl.TimeProvider. TimeProvider.System is the default real-time implementation; GetUtcNow provides the current UTC.
- Microsoft.Extensions.TimeProvider.Testing package supplies FakeTimeProvider; test code explicitly controls simulated time with Advance rather than waiting for elapsed real time. Time-dependent production code must use the injected TimeProvider for relevant clock/timer operations.
- S2 demonstrates PeriodicCounter(TimeProvider timeProvider), whose timer comes from timeProvider.CreateTimer. It increments Count every ten seconds. Test starts at zero, advances fake time ten seconds and asserts one, then advances twenty seconds more and asserts three. Dispose the timer at end. Relevant test fragment (adapted from documented example, assumes the described counter and xUnit):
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
- The documented delayed operation uses await Task.Delay(delay, timeProvider); the test checks task incompletion, advances simulated time, and awaits the task. This demonstrates deterministically exercising clock-dependent operations without waiting for a real five-minute delay. No comparative benchmark or guarantee about unrelated code is supplied.
