### Selected Story
`IDecisionClient` is a .NET abstraction for asking a provider’s model questions with answers defined in advance—not a model or an autonomous decision-maker. Its typed definitions and responses make that bounded-question use concrete, while the distinction from open-ended tasks such as writing and summarization clarifies where Microsoft directs developers to use chat models instead. The reader should understand this as a focused interface for bounded decisions, not a general-purpose chatbot.

### Story Progression
- **Context:** Establish `IDecisionClient` as an interface through which a .NET application calls a provider’s model, rather than as a model itself.
- **Development:** Explain that developers can define questions and typed responses, with examples such as binary choices, multiple-choice options, and ordered scales; possible answers have associated probabilities.
- **Endpoint:** Clarify the boundary of the interface’s intended use: bounded questions with predefined answers, distinct from open-ended writing, summarization, or explanation tasks directed to chat models.

### Critical Constraints
- Describe the API as experimental; do not imply its current shape is final.
- Do not present returned probabilities as calibrated confidence or proof that an answer is correct.
- Do not imply the interface is superior to chat models or that providers deliver equivalent capabilities or results.