# IDecisionClient: Typed Questions with Defined Answers

IDecisionClient is a typed .NET abstraction for asking a model bounded questions. It is a shared interface for calls to a provider’s model, not a model itself. Its types describe the question and receive a typed response, while implementations connect the interface to a provider.

The interface is designed for questions with predefined answer spaces, such as binary choices, multiple options, or ordered scales. In this setup, the typed definitions represent the question and the typed response represents the result.

That use is distinct from open-ended writing or summarization, which Microsoft directs to chat models. An application can combine the two kinds of tasks: bounded questions through the decision interface and open-ended generation through chat models.