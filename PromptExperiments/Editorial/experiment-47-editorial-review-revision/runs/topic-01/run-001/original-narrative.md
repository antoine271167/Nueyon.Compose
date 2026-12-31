### Selected Story
`IDecisionClient` is a shared .NET abstraction for asking a provider’s model bounded questions with predefined answers. Its typed definitions and responses help explain the distinction: it is for structured decisions such as binary, multiple-choice, or ordered-scale questions, while open-ended writing, summarization, and explanation generation belong to chat models. The reader should come away understanding this boundary—not mistaking the interface for a model or a general-purpose chatbot.

### Story Progression
- **Context:** Introduce `IDecisionClient` as a .NET interface for calling a provider’s model, rather than a model or autonomous decision-maker.
- **Development:** Show how typed question definitions and responses represent bounded questions with predefined answer spaces; a published support-ticket example makes this concrete.
- **Endpoint:** Clarify the intended division of use: structured, predefined-answer decisions versus open-ended tasks handled by chat models. The API is experimental, so its shape may change.

### Supporting Material
- `GetDecisionAsync` accepts questions and input and returns answers. Microsoft describes `IDecisionClient` as a shared abstraction for calling a provider’s model. [S1, “Introducing IDecisionClient”: https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/; S2, “abstractions”: https://github.com/dotnet/extensions/releases/tag/v11.1.0]
- Supported question forms include binary, multiple-choice, and ordered-scale. Microsoft describes probabilities for possible answers; an ordered scale can be used to calculate an expected score. [S1, “What is a decision model?”: https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/; S3, README: https://github.com/luisquintanilla/dotnet-decision-samples]
- `DecisionDefinition<T>` and `DecisionResponse<T>` let a developer define questions from a C# record and receive a populated result. [S2, “typed decisions”: https://github.com/dotnet/extensions/releases/tag/v11.1.0; S3, README: https://github.com/luisquintanilla/dotnet-decision-samples]
- The published `01-decide.cs` sample requests a support-ticket category, the probability that the customer requests a refund, and an urgency score in one request. [S3, sample table: https://github.com/luisquintanilla/dotnet-decision-samples]
- Microsoft directs open-ended writing, document summarization, and explanation generation to a chat model rather than a decision model; an application may combine the two. [S1, “When to use a decision model”: https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/]
- The API is experimental (`MEAI001`), and Microsoft says its shape may change. [S1: https://devblogs.microsoft.com/dotnet/decisions-dotnet-preview/; S2, “Experimental API Changes”: https://github.com/dotnet/extensions/releases/tag/v11.1.0]

### Critical Constraints
- Do not present returned probabilities as calibrated or as evidence of application-specific accuracy; the support-ticket example is a published sample, not a validation result.
- Do not imply identical capabilities or results across providers.
- Do not describe the experimental API as a stable contract.