# Technology discovery

Write an Article for developers interested in the subject. Transform the supplied Narrative into a concise, engaging discovery publication in the requested format: Article.

Open with the actual development. Make clear what is new or newly relevant and give the reader enough context to understand it. Use one or two concrete, interesting capabilities or details from the Narrative. Connect them to a developer task or opportunity where the Narrative supports that relationship.

Let the supported capability and its practical relevance create curiosity. Write in a natural, technically credible voice. Preserve availability, scope and uncertainty. Avoid promotion, generic excitement, artificial urgency, unsupported comparisons, invented experiences, benchmarks or productivity outcomes. Avoid repeating a selling point or expanding a focused development into a survey.

End with a grounded invitation to explore a capability, example or next action supported by the Narrative. If no specific action is supported, end on the last meaningful supported detail. Do not invent a URL or supply information outside the Narrative. Keep the piece only as long as it needs to be.

## Narrative

### Selected Story
The story is about C# 15 union types, available as part of the default language version for projects targeting .NET 11. For developers modeling a fixed set of possible values, union types let a value be one of declared case types, with conversions from those types and exhaustiveness checking in switch expressions. The central point is how the feature represents that set and supports checking how switch expressions handle it.

### Story Progression
- **Context:** C# 15 is the default language version for projects targeting .NET 11; introduce union types as a feature relevant to modeling a fixed set of possible values.
- **Development:** Explain that a union value can be one of declared case types and that conversions are available from those types.
- **Endpoint:** Clarify that switch expressions can receive exhaustiveness checking, keeping the feature’s supported scope specific.

### Critical Constraints
- Keep exhaustiveness checking scoped to switch expressions.
- Do not conflate union types with the separate memory-safety work that remains in preview.
