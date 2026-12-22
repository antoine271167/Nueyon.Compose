# What `IDecisionClient` Is Designed to Do

`IDecisionClient` is an experimental .NET interface for asking a provider’s model questions with answers defined in advance. It is neither a model itself nor an autonomous decision-maker; a .NET application uses it to call a provider’s model.

Developers can define questions and typed responses, including binary choices, multiple-choice options, and ordered scales. Possible answers have associated probabilities, which should not be treated as calibrated confidence or proof that an answer is correct.

The interface is intended for bounded questions with predefined answers. For open-ended tasks such as writing, summarization, or explanation, Microsoft directs developers to use chat models instead. `IDecisionClient` is a focused interface for bounded decisions, not a general-purpose chatbot.