# Frozen Narrative input inventory

Original E43 identifiers, classes, evidence indices, and item descriptions. A=accurate, P=partial, G=generalized, O=omitted. Prior trace codes reused for frozen selected run; compound details are not reconstructed.

| ID | Research fact | Class | Inventory item | Input status |
|---|---|---|---|---|
| D01 | 1 | U | Experimental status and API shape may change; release 11.1.0/MEAI001 | P |
| D02 | 2 | E | Shared abstraction is not itself a model; GetDecisionAsync accepts questions/input and returns answers, through provider | A |
| D03 | 3 | E | Typed DecisionDefinition<T>/DecisionResponse<T>, C# record relationship | A |
| D04 | 3 | O | Middleware, DI, OpenAI adapter | P |
| D05 | 4 | E | Closed questions with predefined choices: binary, multiple choice, ordered scale | A |
| D06 | 4 | U | Probabilities for answers; expected score from scale | P |
| D07 | 5 | U | Published support ticket example: category, refund probability, urgency | A |
| D08 | 6 | E | Open-ended writing/summarization/explanation uses chat models | A |
| D09 | 6 | U | Combine decision/chat; ordinary code for known rule/lookup/pattern | A |
| D10 | 7 | U | Provider/model differences, refusals and handling; no equivalence | O |
| D11 | 8 | U | Hosted and local options, Ollama and Azure example; Azure not universally required | O |
| D12 | unknown | U | No validated accuracy/threshold; experimental shape not settled | P |
| D13 | 1–8 | U | Original Microsoft introduction, release and sample repository URLs | A |
| A01 | 1 | E | Aspire 17 Mermaid export of running AppHost resource graph | A |
| A02 | 1,7 | U | Pull request, presentations, coding-agent overview use cases (not measured) | A |
| A03 | 2 | E | Services/databases/containers and references defined in AppHost; CLI accesses running AppHost | P |
| A04 | 2 | E | Exact redirect command aspire describe --format Mermaid > resources.mmd; Mermaid flowchart LR output; no fences | P |
| A05 | 3 | U | Directed resource references not measured runtime network traffic | A |
| A06 | 4 | E | Matching AppHost must run; --apphost selects one | P |
| A07 | 4 | O | --include-hidden; outside selected resource set omitted | O |
| A08 | 5 | U | Snapshot, no --follow; not live; omits parameters, endpoints, configuration and status | O |
| A09 | 5 | U | stdout redirection captures diagram; stderr for progress | P |
| A10 | 6 | E | GitHub Mermaid rendering; add mermaid fenced wrapper | A |
| A11 | 7 | U | Practical PR workflow: start, export, embed, render; relationships | A |
| A12 | unknown | U | No measured time savings or complete architecture guarantee | A |
| A13 | 1–7 | U | Original Aspire blog/CLI reference, Mermaid and GitHub URLs | P |
| C01 | 1 | E | .NET 10 SDK or later; suitable scripts/small tools/apps | A |
| C02 | 2 | E | Run/build .cs without manually making .csproj; generated config and ordinary compiled app | A |
| C03 | 3 | E | dotnet run --file file.cs; app args after -- | P |
| C04 | 3 | O | Alternative invocation and existing project ambiguity | O |
| C05 | 4 | U | JSON pretty-printer, System.Text.Json, reads local JSON, outputs indented stdout | O |
| C06 | 4 | U | pretty.cs and fixture.json command arguments; example not benchmark | O |
| C07 | 5 | O | Local synthetic fixture service=orders/retries=3; failed first variant, successful modified PublishAot=false variant; not author experience | O |
| C08 | 6 | U | SDK build result reuse; folder layout advice and influence of global.json/Directory.Build.props | O |
| C09 | unknown | U | No performance comparison; no general success claim; directives may depend on SDK | P |
| C10 | 1–6 | U | Original Microsoft SDK and tutorial URLs (local check has no public URL) | P |
| X01 | 1 | E | C# 14 extension blocks; existing this-based syntax remains available | A |
| X02 | 2 | E | Non-nested, non-generic static class; extension methods and properties without modifying type | P |
| X03 | 3 | U | Instance/static extensions and operator support | P |
| X04 | 4 | U | Illustrative whitespace example string IsBlank property and Trimmed() method, no benchmark or author experience | A |
| X05 | 5 | U | Namespace in scope; existing instance members take precedence; type unchanged | O |
| X06 | 6 | E | C# 14 supported on .NET 10; .NET 10 SDK | O |
| X07 | unknown | U | No documented preference; no measured performance/productivity | A |
| X08 | 1–6 | U | S1/S2/S3 source labels (Research omits original URLs; cannot legitimately recover from Synthesis input alone) | A |

Upstream deficiencies: D exact ticket code missing; A sample topology missing; C JSON sample behavior, exact code and URLs missing (plain invocation available); X exact whitespace code, SDK prerequisite and original URLs missing. Source labels and original URLs present only as evidenced by frozen payloads.
