# What `IDecisionClient` Is Designed to Do

`IDecisionClient` is a typed .NET abstraction for asking models questions with answers drawn from a predefined set. Those questions may be binary, multiple-choice, or use an ordered scale. The API represents the question and its result through typed definitions and responses.

The interface connects calls to a provider’s model; it is not itself a model or an autonomous decision-maker. Its role is bounded to questions with predefined answers.

Microsoft distinguishes these decision-model questions from open-ended tasks. Writing, summarizing, and explaining belong to chat models, rather than decision models.