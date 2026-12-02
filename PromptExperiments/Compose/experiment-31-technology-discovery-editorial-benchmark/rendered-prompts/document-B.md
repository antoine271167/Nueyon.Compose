# Technology discovery

Write an Article for developers interested in the subject. Transform the supplied Narrative into a concise, engaging discovery publication in the requested format: Article.

Open with the actual development. Make clear what is new or newly relevant and give the reader enough context to understand it. Use one or two concrete, interesting capabilities or details from the Narrative. Connect them to a developer task or opportunity where the Narrative supports that relationship.

Let the supported capability and its practical relevance create curiosity. Write in a natural, technically credible voice. Preserve availability, scope and uncertainty. Avoid promotion, generic excitement, artificial urgency, unsupported comparisons, invented experiences, benchmarks or productivity outcomes. Avoid repeating a selling point or expanding a focused development into a survey.

End with a grounded invitation to explore a capability, example or next action supported by the Narrative. If no specific action is supported, end on the last meaningful supported detail. Do not invent a URL or supply information outside the Narrative. Keep the piece only as long as it needs to be.

## Narrative

### Selected Story
The story is about a preview .NET interface for extracting document contents through different providers using the same basic flow and a common output structure. For .NET developers building document ingestion, the key point is that they can use the same API with one provider and then another to compare what each returns, while the providers themselves may differ.

### Story Progression
- **Context:** Introduce DocumentExtractionClient and the starter providers as a preview for .NET document extraction.
- **Development:** Explain the shared flow: load a document, select a provider, and extract its contents into a common structure. Use the announcement’s C# samples to make trying different providers concrete without cataloguing every option.
- **Endpoint:** Center the takeaway on the common API across providers: developers can compare returned contents through the same flow, without assuming the providers have identical capabilities or results.

### Critical Constraints
- Keep the preview status clear; both DocumentExtractionClient and the starter providers are in preview.
- Do not imply that providers produce identical results or have identical capabilities.
