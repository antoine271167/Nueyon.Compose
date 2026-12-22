### Facts
1. Microsoft describes `IDecisionClient` as an experimental abstraction for decision models in Microsoft.Extensions.AI; the dotnet/extensions 11.1.0 release notes mark the API experimental under MEAI001 and warn its shape may change. [S1: introduction; S2: Experimental API Changes]
2. `IDecisionClient` is in Microsoft.Extensions.AI.Abstractions. `GetDecisionAsync` accepts questions and input and returns answers; implementations connect the shared interface to a provider. It is an abstraction for a model call, not a standalone model. [S1: Introducing IDecisionClient; S2: abstractions]
3. Microsoft.Extensions.AI includes typed APIs such as `DecisionDefinition<T>` and `DecisionResponse<T>`; a developer can define questions from a C# record and receive a populated result. [S2: typed decisions; S3: README]
4. Decision models address questions with predefined answers: binary, choice among options, or an ordered scale. The model provides probabilities for the possible answers; a scale can be used to calculate an expected score. [S1: What is a decision model?; S3: README]
5. Microsoft distinguishes these bounded decisions from free-answer writing, summarization, and generating an explanation, which it describes as chat-model tasks. An application can combine decision and chat models. [S1: When to use a decision model]
6. Microsoft says results can help an application distinguish automatic handling from referral to a person; the application determines the appropriate threshold. The source bundle reports no independently validated threshold, or evidence that a probability corresponds to real-world correctness on an application's own data. [S1: introduction and Why decisions?; source-bundle research limitation]
7. Providers and models differ: not all accept images or audio, option counts may be limited, and some models may refuse a question. Microsoft says applications must handle refusals and that changing provider does not guarantee equivalent answers, quality, or capabilities. [S1: Pick a protocol and a provider; When a model won't answer]

### Interpretations
The source presents `IDecisionClient` as a typed, provider-facing interface for bounded model questions, rather than as a general-purpose chatbot. [Facts 2–5]

### Unknowns
The source does not establish that `IDecisionClient` itself makes autonomous application decisions or executes actions. It establishes that the application chooses the threshold for using results to distinguish automatic handling from human referral (Fact 6), but does not validate any threshold or guarantee accuracy for a particular application's data.

### Development sequence
The release notes for dotnet/extensions 11.1.0 are dated 9 December 2026; Microsoft’s introduction article is dated 15 December 2026. These are documented publication dates, not evidence of when development or implementation occurred. [Fact 1; S2; S1]

### Editorial relevance
Facts 1–5 support the API’s experimental status, typed bounded-decision scope, provider abstraction, and distinction from chat tasks. Facts 6–7 preserve application-level and provider/model limitations; the Unknowns section marks the unsupported autonomy extension and lack of application-specific validation.