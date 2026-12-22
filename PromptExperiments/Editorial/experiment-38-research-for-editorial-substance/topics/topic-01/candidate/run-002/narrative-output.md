### Selected Story
`IDecisionClient` gives .NET applications a typed interface for asking a provider model bounded questions with answers defined in advance. Its question and response types make that role concrete, while Microsoft distinguishes these decisions from open-ended writing and summarization, which belong to chat models. The reader should understand the boundary: this is an abstraction for a model call, not a general-purpose chat interface or an autonomous decision-maker.

### Story Progression
- **Context:** Introduce `IDecisionClient` as a .NET abstraction for calling a provider model, rather than a model in its own right.
- **Development:** Explain that developers can define questions and receive typed responses, with allowed answers set in advance—for example, binary choices, multiple-choice options, or ordered scales. The model can return probabilities for possible answers.
- **Endpoint:** Clarify the distinction between bounded-answer decisions and open-ended writing or summarization, which Microsoft directs to chat models.

### Critical Constraints
- Do not present probabilities as calibrated confidence or proof of correctness.
- Do not imply that `IDecisionClient` makes application decisions autonomously; the application sets any thresholds for automatic handling or referral.
- Do not present the API as stable: it is experimental and its shape may change.