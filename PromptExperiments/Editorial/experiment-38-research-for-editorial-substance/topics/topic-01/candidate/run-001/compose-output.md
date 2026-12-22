# `IDecisionClient`: A Focused Interface for Bounded Questions

`IDecisionClient` is an experimental .NET abstraction for asking a provider’s model questions with answers defined in advance. It is an interface an application uses to call a model—not a model itself or an autonomous decision-maker.

Developers can define questions and typed responses, including binary choices, multiple-choice options, and ordered scales. The possible answers have associated probabilities; these should not be treated as calibrated confidence or proof that an answer is correct.

The interface is intended for bounded questions with predefined answers. For open-ended tasks such as writing, summarization, or explanation, Microsoft directs developers to use chat models instead.