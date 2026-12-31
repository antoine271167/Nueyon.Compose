using Microsoft.Extensions.Time.Testing;
using Xunit;
// Exact article snippet topic-05-R1-original
{
var clock = new FakeTimeProvider();
var counter = new PeriodicCounter(clock);
counter.Start(TimeSpan.FromSeconds(10));

Assert.Equal(0, counter.Count);

clock.Advance(TimeSpan.FromSeconds(10));
Assert.Equal(1, counter.Count);

clock.Advance(TimeSpan.FromSeconds(20));
Assert.Equal(3, counter.Count);
counter.Stop(); // Harness-only cleanup
Console.WriteLine("PASS topic-05-R1-original");
}
// Exact article snippet topic-05-R1-revised
{
var clock = new FakeTimeProvider();
var counter = new PeriodicCounter(clock);
counter.Start(TimeSpan.FromSeconds(10));

Assert.Equal(0, counter.Count);

clock.Advance(TimeSpan.FromSeconds(10));
Assert.Equal(1, counter.Count);

clock.Advance(TimeSpan.FromSeconds(20));
Assert.Equal(3, counter.Count);
counter.Stop(); // Harness-only cleanup
Console.WriteLine("PASS topic-05-R1-revised");
}
// Exact article snippet topic-05-R2-original
{
var clock = new FakeTimeProvider();
var counter = new PeriodicCounter(clock);

counter.Start(TimeSpan.FromSeconds(10));
Assert.Equal(0, counter.Count);

clock.Advance(TimeSpan.FromSeconds(10));
Assert.Equal(1, counter.Count);

clock.Advance(TimeSpan.FromSeconds(20));
Assert.Equal(3, counter.Count);
counter.Stop(); // Harness-only cleanup
Console.WriteLine("PASS topic-05-R2-original");
}
// Exact article snippet topic-05-R2-revised
{
var clock = new FakeTimeProvider();
var counter = new PeriodicCounter(clock);

counter.Start(TimeSpan.FromSeconds(10));
Assert.Equal(0, counter.Count);

clock.Advance(TimeSpan.FromSeconds(10));
Assert.Equal(1, counter.Count);

clock.Advance(TimeSpan.FromSeconds(20));
Assert.Equal(3, counter.Count);
counter.Stop(); // Harness-only cleanup
Console.WriteLine("PASS topic-05-R2-revised");
}
public sealed class PeriodicCounter(TimeProvider provider)
{
  private ITimer? timer;
  public int Count { get; private set; }
  public void Start(TimeSpan interval) => timer = provider.CreateTimer(_ => Count++, null, interval, interval);
  public void Stop() => timer?.Dispose();
}
