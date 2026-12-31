# ASP.NET Core options startup validation
Source snapshot paraphrased from official documentation, accessed 2026-12-29.
S1 https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0 (Options validation; Run options validation when the app starts with ValidateOnStart)
S2 https://learn.microsoft.com/dotnet/core/extensions/options (Options validation; ValidateOnStart)
- Options bind configuration to a typed class and can be registered with dependency injection. Data annotations give validation rules; ValidateDataAnnotations enables them. Without explicit startup validation, validation ordinarily occurs on creation/access of an options instance, e.g. IOptionsSnapshot<T>.Value or IOptionsMonitor<T>.Get.
- ValidateOnStart moves the registered validation check to application startup. It does not create validation rules; the app must register the rules. The Microsoft example adds options, binds a named config section, enables DataAnnotations, then ValidateOnStart.
- Source-supported adaptation for an app configuring retries: define a class with a range constraint and register it in Program.cs:
```csharp
builder.Services.AddOptions<RetryOptions>()
    .Bind(builder.Configuration.GetSection("Retry"))
    .ValidateDataAnnotations()
    .ValidateOnStart();

public class RetryOptions
{
    [System.ComponentModel.DataAnnotations.Range(0, 10)]
    public int MaxRetries { get; set; }
}
```
This illustrates the documented pattern in an ASP.NET Core application with options and data annotation validation support. Set Retry:MaxRetries to 20 to violate the range; validation fails at startup rather than waiting for ordinary options access. The docs describe OptionsValidationException and failures when options violate registered constraints. This adaptation was not executed yet.
- Options validation is re-run when options reload, where the configuration provider and options interface support reloading. The technique does not verify connectivity to external services or every possible runtime failure. No performance benchmark is supplied.
