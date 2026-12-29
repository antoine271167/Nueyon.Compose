# Frozen evidence inventory
All items available in corresponding frozen source-bundle unless indicated; IDs are stable. E=essential for factual/practical understanding; U=useful support; O=optional. The source identifiers refer to exact URLs and positions in the corresponding bundle (local S3 for C# JSON has no public URL). Essential items are required for accurate understanding; useful items enrich practical application; optional items not scored. No claim that every URL is essential.
| ID | Class | Claim/item | Location |
|---|---|---|---|
| D1 | E | IDecisionClient abstraction, GetDecisionAsync, model/provider distinction | topic-01 S1/S2 |
| D2 | E | Closed questions with predefined answers, probabilities | topic-01 S1/S3 |
| D3 | E | Experimental API status, MEAI001 | topic-01 S1/S2 |
| D4 | U | Typed DecisionDefinition<T>/DecisionResponse<T> | topic-01 S2/S3 |
| D5 | U | Support ticket category, refund probability, urgency example | topic-01 S3 sample |
| D6 | U | Provider differences/refusals | topic-01 S1 |
| D7 | U | Chat vs decision and ordinary rules | topic-01 S1 |
| D8 | U | Hosted and local Ollama example | topic-01 S3 |
| D9 | O | NuGet package link | topic-01 S4 |
| A1 | E | Running AppHost resource graph export as Mermaid | topic-02 S1/S2 |
| A2 | E | Exact command aspire describe --format mermaid | topic-02 S1/S2 |
| A3 | E | GitHub mermaid fence for PR rendering | topic-02 S4 |
| A4 | U | Exact redirect > resources.mmd | topic-02 S2 |
| A5 | U | Scope of resource references vs traffic | topic-02 S2 |
| A6 | U | Snapshot, not --follow | topic-02 S2 |
| A7 | U | Practical PR workflow, running AppHost | topic-02 S1/S2/S4 |
| A8 | U | Selection/hidden resources | topic-02 S2 |
| A9 | O | General Mermaid intro | topic-02 S3 |
| C1 | E | .NET 10 SDK prerequisite | topic-03 S1/S2 |
| C2 | E | No manually authored csproj; generates and compiles | topic-03 S1/S2 |
| C3 | E | dotnet run --file file.cs | topic-03 S1 |
| C4 | U | JSON pretty printer reads file, writes indented JSON | topic-03 S3/S1 |
| C5 | U | Exact invocation with pretty.cs and fixture.json | topic-03 S3/S1 |
| C6 | U | Source fragment when supplied; not present as literal code in older Research | topic-03 S3 |
| C7 | U | No performance comparison, caching distinction | topic-03 S1/S3 |
| C8 | U | Working directory/project interaction | topic-03 S1 |
| X1 | E | C# 14 extension blocks coexist with conventional extension methods | topic-04 S1/S2 |
| X2 | E | .NET 10 SDK/C# 14 | topic-04 S1 |
| X3 | E | Static non-nested non-generic class and methods/properties | topic-04 S2/S3 |
| X4 | U | IsBlank and Trimmed example declaration | topic-04 S2/S3 illustration |
| X5 | U | Usage examples .IsBlank and .Trimmed() | topic-04 S2/S3 illustration |
| X6 | U | Namespace in scope/member precedence | topic-04 S2 |
| X7 | U | Instance/static and operators | topic-04 S1/S2/S3 |
| X8 | U | No measured productivity/performance claim | topic-04 source boundary |
| T1 | E | TimeProvider inserted into clock/timer-dependent code | topic-05 S1/S2 |
| T2 | E | FakeTimeProvider in Microsoft.Extensions.TimeProvider.Testing | topic-05 S2 |
| T3 | E | .NET 8+ TimeProvider built-in | topic-05 S1 |
| T4 | U | Advance controls simulated time | topic-05 S2 |
| T5 | U | Periodic counter CreateTimer, ten/twenty sec, 1/3 assertions | topic-05 S2 |
| T6 | U | Stop/dispose timer | topic-05 S2 |
| T7 | U | Task.Delay(delay,timeProvider) | topic-05 S2 |
| T8 | U | No general performance benchmark | topic-05 source boundary |
| V1 | E | Typed options bind configuration; register validation rules | topic-06 S1/S2 |
| V2 | E | ValidateOnStart validates at startup vs first access | topic-06 S1/S2 |
| V3 | E | ValidateDataAnnotations enables annotation rules | topic-06 S1/S2 |
| V4 | U | RetryOptions range(0,10) and config 20 violation | topic-06 source adaptation |
| V5 | U | Exact fluent registration chain | topic-06 S1/S2 adaptation |
| V6 | U | OptionsValidationException | topic-06 S1/S2 |
| V7 | U | Reload validation when supported | topic-06 S1 |
| V8 | U | Does not establish external connectivity or benchmark | topic-06 source boundary |

Reference identifiers are scored separately: available authoritative URL identities per topic D=4 (3 relevant), A=4 (3 core), C=2, X=3, T=2, V=2. Source-specific associations must survive; labels alone do not count as links. Frozen snapshots contain evidence locations and example excerpts. No held-out outcomes used for tuning.
