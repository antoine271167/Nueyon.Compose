## A Bounded-Answer Interface for .NET

`IDecisionClient` is a .NET abstraction for asking a provider model questions with answers defined in advance. It is an interface for making a model call, not a model itself, a general-purpose chat interface, or an autonomous decision-maker.

Developers define the question and its permitted answers, then receive a typed response. Those answers can be binary choices, multiple-choice options, or values on an ordered scale. The model can also return probabilities for the possible answers; these should not be treated as calibrated confidence or proof that an answer is correct. If an application automatically handles a response or refers it elsewhere, the application sets the thresholds for doing so.

Microsoft distinguishes this bounded-answer use from open-ended writing and summarization, which it directs to chat models. `IDecisionClient` is experimental, and its API shape may change.