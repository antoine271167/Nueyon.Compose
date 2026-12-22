### Selected Story
IDecisionClient is a typed .NET abstraction for asking a model bounded questions with defined answer options. Its types describe the question and receive a typed response, while implementations connect the shared interface to a provider. The central distinction is between these questions and open-ended writing or summarization, which Microsoft directs to chat models.

### Story Progression
- **Context:** Introduce IDecisionClient as a shared .NET interface for making calls to a provider’s model—not as a model itself.
- **Development:** Explain that it is designed for questions with predefined answer spaces, such as binary choices, multiple options, or ordered scales. Its typed definitions and responses represent the question and result.
- **Endpoint:** Clarify the boundary: bounded questions belong to the decision interface’s stated use, while open-ended generation is directed to chat models; an application can combine the two kinds of tasks.

### Critical Constraints
- Do not describe the interface as a standalone model or claim that applications using it are autonomous decision-makers.
- Do not present returned probabilities as calibrated, guaranteed, or reliably predictive.
- Do not claim that the decision interface is superior to chat models or offer developer recommendations.