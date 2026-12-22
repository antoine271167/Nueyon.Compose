### Selected Story
Explain `IDecisionClient` as an experimental .NET interface for asking a provider’s model bounded questions with predefined answers—not as a model or an autonomous decision-maker. Its typed definitions and responses represent choices such as binary options or ordered scales, with probabilities for the possible answers. The reader should understand the boundary Microsoft draws: bounded decisions belong to this interface, while open-ended writing and summarization remain chat-model tasks.

### Story Progression
- **Context:** Introduce `IDecisionClient` as an abstraction that lets .NET applications call a provider’s decision model; it is not itself a model.
- **Development:** Show what makes the questions bounded: answers are defined in advance, such as binary choices, options, or ordered scales, and the response includes probabilities for those possible answers.
- **Endpoint:** Clarify the intended distinction: `IDecisionClient` is for predefined-answer decisions, while open-ended writing, summarization, and explanation generation are chat-model tasks.

### Critical Constraints
- Do not present `IDecisionClient` as an autonomous decision-maker or claim that it executes application actions.
- Do not imply that model-provided probabilities establish real-world correctness.
- If describing its status, retain that the API is experimental and its shape may change.