### Central insight
`IDecisionClient` is a typed .NET abstraction for asking a provider model bounded questions with predefined answers; Microsoft distinguishes that task from open-ended writing and summarization, which it directs to chat models.

### Evidence
1. `IDecisionClient` is an abstraction for a provider model call: `GetDecisionAsync` accepts questions and input and returns answers. It is not itself a model. (Research Fact 2)
2. The API includes `DecisionDefinition<T>` and `DecisionResponse<T>`, allowing developers to define questions from a C# record and receive a populated result. (Research Fact 3)
3. The documented decision questions have allowed answers specified in advance, including binary choices, multiple-choice options, and ordered scales; the model supplies probabilities for possible answers. (Research Fact 4)
4. Microsoft distinguishes these closed-answer tasks from open-ended writing and summarization, which it directs to chat models. (Research Fact 6)

### What the narrative should emphasize
Keep the story on the API’s boundary: typed questions and responses for predefined-answer decisions, rather than a general-purpose chat interface. Explain Microsoft’s distinction without turning it into advice for developers. Do not imply that returned probabilities establish correctness or that the API makes application decisions autonomously; the application determines any threshold for automatic handling or referral.

### What should be de-emphasized
The sample’s support-ticket fields, middleware, dependency injection, provider adapter, and provider-specific limitations are not needed to establish this distinction. Avoid expanding the story into a product or implementation overview.

### Gaps and uncertainty
The API is experimental and its shape may change. The sources do not establish that probabilities are calibrated or demonstrate general accuracy, so do not present them as verified confidence in correctness. The sources also do not establish that the API is an autonomous decision-maker; describe only the documented model-call role and the application’s role in setting thresholds.