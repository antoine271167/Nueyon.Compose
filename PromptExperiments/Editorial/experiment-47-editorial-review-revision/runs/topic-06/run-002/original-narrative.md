### Selected Story
For ASP.NET Core developers, the key distinction is when typed configuration rules run. Binding configuration to a typed options class and registering validation rules defines what is checked; `.ValidateOnStart()` runs those registered checks during application startup rather than waiting until an options instance is created or accessed. The reader should come away understanding that `ValidateOnStart()` changes the timing of validation, not the rules themselves.

### Story Progression
- **Context:** ASP.NET Core options can bind configuration to a typed class, with registered rules such as DataAnnotations defining what values are valid. Without startup validation, checks ordinarily run when an options instance is created or accessed.
- **Development:** `.ValidateOnStart()` moves the registered options validation check to application startup. A retry-settings example can show the pattern and make the timing concrete.
- **Endpoint:** The central point is the separation between defining the validation rules and choosing when they run: `ValidateOnStart()` brings those checks forward to application startup.

### Supporting Material
- Options can bind a configuration section to a typed class registered with dependency injection. DataAnnotations rules are enabled with `.ValidateDataAnnotations()`. [“Options validation”; S1: https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0; S2: https://learn.microsoft.com/dotnet/core/extensions/options]
- The documented pattern calls `.ValidateOnStart()` after binding and registering validation. It runs the registered validation at application startup; it does not create the rules. [“Run options validation when the app starts with ValidateOnStart”; S1: https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0; “ValidateOnStart”; S2: https://learn.microsoft.com/dotnet/core/extensions/options]
- Illustrative ASP.NET Core adaptation for retry settings:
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
  The rule requires `MaxRetries` to be between 0 and 10 inclusive, so `Retry:MaxRetries` set to `20` violates it. The example was not executed; the sources describe invalid options as causing validation failure and identify `OptionsValidationException`. [“Options validation”; S1: https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-10.0; S2: https://learn.microsoft.com/dotnet/core/extensions/options]

### Critical Constraints
- Do not suggest that `ValidateOnStart()` creates validation rules or validates every possible application failure; describe its scope as running registered options validation at startup.
- Do not present the retry example or its `20` failure as an observed execution.