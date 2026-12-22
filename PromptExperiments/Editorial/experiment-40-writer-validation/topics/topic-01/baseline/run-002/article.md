## What `IDecisionClient` Does in .NET

`IDecisionClient` is a .NET abstraction for asking a provider model bounded questions. It is an interface for making a model call, not a model itself or a general-purpose chat interface.

Developers define questions and the answers that are allowed in advance. Those answers might be binary choices, multiple-choice options, or values on an ordered scale. The response is typed, and the model can return probabilities for the possible answers. These probabilities should not be treated as calibrated confidence or proof that an answer is correct.

`IDecisionClient` does not make application decisions autonomously. The application sets any thresholds for automatic handling or referring a response for further attention. For open-ended writing and summarization, Microsoft directs developers to chat models instead.

The API is experimental, and its shape may change.