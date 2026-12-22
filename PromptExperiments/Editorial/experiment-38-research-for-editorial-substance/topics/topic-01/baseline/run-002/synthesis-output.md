### Central insight
`IDecisionClient` is an experimental, typed .NET abstraction for asking models bounded questions with predefined answers; Microsoft distinguishes this use from open-ended tasks it assigns to chat models.

### Evidence
1. Microsoft describes `IDecisionClient` as an abstraction for calling a provider’s decision model, not as a standalone model. Its typed APIs include `DecisionDefinition<T>` and `DecisionResponse<T>`. [Facts 2–3]
2. Decision questions use predefined answers—such as binary choices, options, or ordered scales—and the model provides probabilities for the possible answers. [Fact 4]
3. Microsoft describes open-ended writing, summarization, and explanation generation as chat-model tasks, distinct from bounded decisions. [Fact 5]

### What the narrative should emphasize
Center the explanation on the boundary between typed, predefined-answer decisions and open-ended chat tasks. Preserve that `IDecisionClient` is an interface for calling a provider’s model, not itself a model or an autonomous decision-maker. Explain Microsoft’s intended distinction rather than turning it into a universal recommendation for .NET developers. The experimental status may be noted briefly if useful, but need not drive the story.

### What should be de-emphasized
Provider-specific capability differences, input-format support, option limits, refusal handling, thresholds for referring results to a person, and combining decision and chat models are not needed to establish this distinction. The API’s experimental status is useful caveat context, not a separate story.

### Gaps and uncertainty
The source does not establish that `IDecisionClient` autonomously makes application decisions or executes actions. It also does not validate that model-provided probabilities correspond to real-world correctness for a particular application. The API is marked experimental, and its shape may change.