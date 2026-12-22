### Central insight
`IDecisionClient` is a typed .NET abstraction for asking models bounded questions with predefined answers; Microsoft distinguishes that task from open-ended work such as writing and summarization, which it directs to chat models.

### Evidence
1. `IDecisionClient` is an abstraction for calling a provider’s model, not itself a model. Its `GetDecisionAsync` method accepts questions and input and returns answers.
2. The API includes `DecisionDefinition<T>` and `DecisionResponse<T>`, allowing developers to define questions from a C# record and receive a typed result.
3. Microsoft describes decision questions as closed questions whose allowed answers are set in advance. Supported forms include binary choices, multiple-choice options, and ordered scales; responses include probabilities for possible answers.
4. Microsoft distinguishes these bounded decisions from open-ended writing, document summarization, and explanation generation, which it directs to chat models.

### What the narrative should emphasize
Keep the distinction between bounded, typed questions and open-ended chat tasks at the center. The typed definitions and responses make the .NET interface concrete; the supported question forms can be used as a brief illustration. Explain Microsoft’s stated direction for this API, not as a recommendation that readers adopt it or as a claim that it is superior to chat models.

### What should be de-emphasized
Provider adapters, middleware, dependency injection, repository examples, and broader provider details are not needed to explain the central distinction. Avoid presenting the shared interface as evidence that providers offer equivalent capabilities or results.

### Gaps and uncertainty
The API is experimental and may change, so do not imply its current shape is final. The research establishes no guaranteed accuracy or validation of returned probabilities for a particular application; do not present them as calibrated confidence or proof of correctness.