### Selected Story

Show how .NET tests can exercise provider-controlled timers and delays without waiting for real time: production code uses an injected `TimeProvider`, and tests advance a `FakeTimeProvider` to trigger the relevant behavior. The periodic-counter example makes the mechanism concrete; the reader should understand that fake time controls only operations using the injected provider.

### Story Progression

- **Context:** Time-based tests can involve timers or delays, and the documented technique uses an injected `TimeProvider` so those operations can be controlled through a fake provider.
- **Development:** In the periodic-counter example, advancing fake time by ten seconds changes the count from zero to one; advancing another twenty seconds changes it to three. A delay test uses the same idea: verify the task is incomplete, advance simulated time, then await it.
- **Endpoint:** The central point is that tests can trigger relevant timer and delay behavior by advancing fake time rather than waiting in real time, when those operations use the injected provider.

### Supporting Material

- `TimeProvider` is included in .NET 8 and later; earlier supported frameworks can use `Microsoft.Bcl.TimeProvider`. The testing package `Microsoft.Extensions.TimeProvider.Testing` provides `FakeTimeProvider`. Relevant production clock or timer operations must use the injected provider for fake time to control them. Sources: [TimeProvider overview](https://learn.microsoft.com/en-us/dotnet/standard/datetime/timeprovider-overview); [Testing with FakeTimeProvider](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing).
- In the documented periodic-counter example, the counter receives a `TimeProvider` and creates its timer through `timeProvider.CreateTimer`. Advancing fake time by ten seconds changes the count from zero to one; advancing another twenty seconds changes it to three. Source: [Testing with FakeTimeProvider](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing).

  Illustrative fragment adapted from that example, assuming its described `PeriodicCounter` and xUnit. `Stop()` is an adapted cleanup call, not a documented API name:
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
- For delayed work, the documentation uses `await Task.Delay(delay, timeProvider)`. Its test verifies that the task is incomplete, advances simulated time, and then awaits it; the example tests a five-minute delay without waiting five real minutes. Source: [Testing with FakeTimeProvider](https://learn.microsoft.com/en-us/dotnet/core/extensions/timeprovider-testing).

### Critical Constraints

- Limit the claim to relevant operations that use the injected `TimeProvider`; do not imply that all time-dependent code becomes deterministic.
- Do not claim comparative performance benefits or broader outcomes.