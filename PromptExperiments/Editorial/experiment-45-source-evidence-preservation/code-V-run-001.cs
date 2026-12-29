var builder = WebApplication.CreateBuilder(args);
builder.Configuration["Retry:MaxRetries"] = "20";
builder.Services.AddOptions<RetryOptions>()
    .Bind(builder.Configuration.GetSection("Retry"))
    .ValidateDataAnnotations()
    .ValidateOnStart();


var app=builder.Build(); try { await app.StartAsync(); throw new Exception("expected validation failure"); } catch (Microsoft.Extensions.Options.OptionsValidationException e) { Console.WriteLine("PASS: " + e.Message); }
public class RetryOptions
{
    [System.ComponentModel.DataAnnotations.Range(0, 10)]
    public int MaxRetries { get; set; }
}

