### Facts
1. Microsoft introduced `IDecisionClient` on December 15, 2026, as an experimental abstraction for decision models in Microsoft.Extensions.AI; the .NET 11.1.0 release notes also mark the APIs experimental (MEAI001) and say their shape may change. [S1: introduction; S2: Experimental API Changes]
2. `IDecisionClient` is in Microsoft.Extensions.AI.Abstractions. `GetDecisionAsync` accepts questions and input and returns answers; implementations connect the shared interface to a provider. The source describes it as an abstraction for a model call, not a standalone model. [S1: “Introducing IDecisionClient”; S2: abstractions]
3. Microsoft.Extensions.AI includes typed APIs such as `DecisionDefinition<T>` and `DecisionResponse<T>`, allowing developers to describe questions from a C# record and receive a populated result. The release also includes middleware, dependency injection, and an OpenAI adapter. [S2: typed decisions, client pipeline, adapter; S3: README]
4. Microsoft describes decision models as answering closed questions about input, with possible answer spaces that include binary choices, options, and ordered scales. The model returns probabilities for possible answers; a scale can be used to calculate an expected score. [S1: “What is a decision model?”; S3: README]
5. Microsoft distinguishes decision tasks from open-ended writing, summarization, and explanation generation, and directs those tasks to a chat model; an application can combine both. [S1: “When to use a decision model”]
6. Providers and models differ: not all accept images or audio, option counts may be limited, and some models may refuse to answer. The application must handle such refusals; changing providers does not guarantee the same answers, quality, or capabilities. [S1: “Pick a protocol and a provider”; “When a model won’t answer”]
7. The source bundle reports no independent validation that a given probability corresponds to actual correctness on an organization’s data, and provides no validated threshold or guaranteed accuracy. [S1: introduction and “Why decisions?”; research boundary in F06]

### Interpretations
- The API’s stated purpose is bounded, typed model calls through a shared provider-facing interface, rather than general-purpose open-ended generation (Facts 2–5).

### Unknowns
- The sources establish that `IDecisionClient` is an abstraction for a model call, not a standalone model; they do not specifically evaluate whether applications using it should be described as autonomous decision-makers. (Fact 2)
- The sources describe probabilities for answer options but do not establish that those probabilities are calibrated or reliably predictive on a particular application’s data. (Facts 4, 7)

### Development sequence
- The dotnet/extensions v11.1.0 release notes are dated December 9, 2026, and identify the APIs as experimental; Microsoft’s .NET Blog introduction is dated December 15, 2026. These dates establish publication order, not a causal development sequence. (Fact 1)

### Editorial relevance
- Core distinction and API mechanics: Facts 2–5; experimental status: Fact 1; provider caveats: Fact 6; probability limitations: Fact 7; unsupported extension: Unknowns.