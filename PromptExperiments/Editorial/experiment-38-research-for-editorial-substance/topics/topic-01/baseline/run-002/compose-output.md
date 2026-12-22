## What `IDecisionClient` Is Designed to Do

`IDecisionClient` is an experimental .NET interface for applications to call a provider’s decision model. It is an abstraction, not a model or an autonomous decision-maker, and its API shape may change.

The interface is intended for bounded questions whose possible answers are defined in advance. Those answers might be binary choices, a set of options, or an ordered scale. A response includes probabilities for the possible answers; those probabilities do not, by themselves, establish which answer is correct in the real world.

The distinction is between predefined-answer decisions and open-ended language tasks. `IDecisionClient` is intended for the former. Writing, summarization, and explanation generation remain tasks for chat models.