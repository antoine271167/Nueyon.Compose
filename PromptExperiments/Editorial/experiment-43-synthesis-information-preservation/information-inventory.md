# Information inventory (frozen prior to comparison)

E = essential; U = useful supporting; O = optional; I = irrelevant. Items grounded in frozen Research, before comparative model runs. Topics 01–03 use uniformly E38 candidate run-001 (rich Research, not a sample of production Research quality). Topic 04 generated once via production Idea/Research; chosen before candidate development and not used for optimization. Source-reference labels and URLs evaluated separately.

| ID | Fact | Class | Inventory item |
|---|---:|:---:|---|
| D01 | 1 | U | Experimental status and API shape may change; release 11.1.0/MEAI001 |
| D02 | 2 | E | Shared abstraction is not itself a model; GetDecisionAsync accepts questions/input and returns answers, through provider |
| D03 | 3 | E | Typed DecisionDefinition<T>/DecisionResponse<T>, C# record relationship |
| D04 | 3 | O | Middleware, DI, OpenAI adapter |
| D05 | 4 | E | Closed questions with predefined choices: binary, multiple choice, ordered scale |
| D06 | 4 | U | Probabilities for answers; expected score from scale |
| D07 | 5 | U | Published support ticket example: category, refund probability, urgency |
| D08 | 6 | E | Open-ended writing/summarization/explanation uses chat models |
| D09 | 6 | U | Combine decision/chat; ordinary code for known rule/lookup/pattern |
| D10 | 7 | U | Provider/model differences, refusals and handling; no equivalence |
| D11 | 8 | U | Hosted and local options, Ollama and Azure example; Azure not universally required |
| D12 | unknown | U | No validated accuracy/threshold; experimental shape not settled |
| D13 | 1–8 | U | Original Microsoft introduction, release and sample repository URLs |
| A01 | 1 | E | Aspire 17 Mermaid export of running AppHost resource graph |
| A02 | 1,7 | U | Pull request, presentations, coding-agent overview use cases (not measured) |
| A03 | 2 | E | Services/databases/containers and references defined in AppHost; CLI accesses running AppHost |
| A04 | 2 | E | Exact redirect command aspire describe --format Mermaid > resources.mmd; Mermaid flowchart LR output; no fences |
| A05 | 3 | U | Directed resource references not measured runtime network traffic |
| A06 | 4 | E | Matching AppHost must run; --apphost selects one |
| A07 | 4 | O | --include-hidden; outside selected resource set omitted |
| A08 | 5 | U | Snapshot, no --follow; not live; omits parameters, endpoints, configuration and status |
| A09 | 5 | U | stdout redirection captures diagram; stderr for progress |
| A10 | 6 | E | GitHub Mermaid rendering; add mermaid fenced wrapper |
| A11 | 7 | U | Practical PR workflow: start, export, embed, render; relationships |
| A12 | unknown | U | No measured time savings or complete architecture guarantee |
| A13 | 1–7 | U | Original Aspire blog/CLI reference, Mermaid and GitHub URLs |
| C01 | 1 | E | .NET 10 SDK or later; suitable scripts/small tools/apps |
| C02 | 2 | E | Run/build .cs without manually making .csproj; generated config and ordinary compiled app |
| C03 | 3 | E | dotnet run --file file.cs; app args after -- |
| C04 | 3 | O | Alternative invocation and existing project ambiguity |
| C05 | 4 | U | JSON pretty-printer, System.Text.Json, reads local JSON, outputs indented stdout |
| C06 | 4 | U | pretty.cs and fixture.json command arguments; example not benchmark |
| C07 | 5 | O | Local synthetic fixture service=orders/retries=3; failed first variant, successful modified PublishAot=false variant; not author experience |
| C08 | 6 | U | SDK build result reuse; folder layout advice and influence of global.json/Directory.Build.props |
| C09 | unknown | U | No performance comparison; no general success claim; directives may depend on SDK |
| C10 | 1–6 | U | Original Microsoft SDK and tutorial URLs (local check has no public URL) |
| X01 | 1 | E | C# 14 extension blocks; existing this-based syntax remains available |
| X02 | 2 | E | Non-nested, non-generic static class; extension methods and properties without modifying type |
| X03 | 3 | U | Instance/static extensions and operator support |
| X04 | 4 | U | Illustrative whitespace example string IsBlank property and Trimmed() method, no benchmark or author experience |
| X05 | 5 | U | Namespace in scope; existing instance members take precedence; type unchanged |
| X06 | 6 | E | C# 14 supported on .NET 10; .NET 10 SDK |
| X07 | unknown | U | No documented preference; no measured performance/productivity |
| X08 | 1–6 | U | S1/S2/S3 source labels (Research omits original URLs; cannot legitimately recover from Synthesis input alone) |

Absence already in Research: D ticket code and concrete invocation are not present (example description is); A topology example is not present; C exact source code is not present (example behavior and invocation components are); X exact whitespace code and URLs are only in source bundle, not Research. These are not losses attributable to Synthesis. No item was classified irrelevant merely for failing to support a predetermined article structure. Optional facts are tracked, not rewarded as mandatory coverage. Unknowns limit claims rather than require boilerplate.

