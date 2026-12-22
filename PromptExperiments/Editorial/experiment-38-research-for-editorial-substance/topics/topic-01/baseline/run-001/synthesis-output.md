### Central insight
`IDecisionClient` is a typed .NET abstraction for asking a model bounded questions with defined answer options; Microsoft distinguishes those tasks from open-ended generation, which it directs to chat models.

### Evidence
1. Microsoft describes decision models as answering closed questions with answer spaces such as binary choices, options, and ordered scales, and returning probabilities for possible answers.
2. Microsoft provides types including `DecisionDefinition<T>` and `DecisionResponse<T>` for describing questions and receiving typed results. Implementations connect the shared interface to a provider; the interface is an abstraction for a model call, not a standalone model.
3. Microsoft directs open-ended writing, summarization, and explanation generation to chat models, while noting an application can combine decision and chat tasks.

### What the narrative should emphasize
Center the story on the distinction between bounded questions with defined answers and open-ended generation, using the typed API and provider abstraction to explain what `IDecisionClient` is. Describe Microsoft’s direction for this API; do not turn it into advice for developers or claim it is superior to chat models. Probabilities are returned values, not evidence of calibrated or guaranteed accuracy.

### What should be de-emphasized
The experimental status and possible API changes are a relevant caveat, not part of the central distinction. Omit other implementation details such as middleware, dependency injection, and the OpenAI adapter unless needed for a brief explanation.

### Gaps and uncertainty
The API is experimental and its shape may change. The sources do not establish that returned probabilities are calibrated or reliably predictive for a particular application. Describe the interface as a model-call abstraction; the sources do not specifically establish claims about whether applications using it are autonomous decision-makers.