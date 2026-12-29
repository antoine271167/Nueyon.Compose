using Microsoft.Extensions.Time.Testing;
using Xunit;
{
var clock = new FakeTimeProvider();
var counter = new PeriodicCounter(clock);
counter.Start(TimeSpan.FromSeconds(10));

Assert.Equal(0, counter.Count);

clock.Advance(TimeSpan.FromSeconds(10));
Assert.Equal(1, counter.Count);

clock.Advance(TimeSpan.FromSeconds(20));
Assert.Equal(3, counter.Count);

counter.Stop(); // harness cleanup, missing in original article
}
{
var clock = new FakeTimeProvider();
var counter = new PeriodicCounter(clock);

counter.Start(TimeSpan.FromSeconds(10));
Assert.Equal(0, counter.Count);

clock.Advance(TimeSpan.FromSeconds(10));
Assert.Equal(1, counter.Count);

clock.Advance(TimeSpan.FromSeconds(20));
Assert.Equal(3, counter.Count);

counter.Stop();

}
{
var clock = new FakeTimeProvider();
var delayTask = Task.Delay(TimeSpan.FromMinutes(5), clock);

Assert.False(delayTask.IsCompleted);
clock.Advance(TimeSpan.FromMinutes(5));
await delayTask;

}
Console.WriteLine("PASS");
public sealed class PeriodicCounter(TimeProvider provider)
{
    private ITimer? timer;
    public int Count { get; private set; }
    public void Start(TimeSpan interval)
    {
        timer = provider.CreateTimer(_ => Count++, null, interval, interval);
    }
    public void Stop() => timer?.Dispose();
}
