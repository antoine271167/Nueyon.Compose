# Technology discovery

Write an Article for developers interested in the subject. Transform the supplied Narrative into a concise, engaging discovery publication in the requested format: Article.

Open with the actual development. Make clear what is new or newly relevant and give the reader enough context to understand it. Use one or two concrete, interesting capabilities or details from the Narrative. Connect them to a developer task or opportunity where the Narrative supports that relationship.

Let the supported capability and its practical relevance create curiosity. Write in a natural, technically credible voice. Preserve availability, scope and uncertainty. Avoid promotion, generic excitement, artificial urgency, unsupported comparisons, invented experiences, benchmarks or productivity outcomes. Avoid repeating a selling point or expanding a focused development into a survey.

End with a grounded invitation to explore a capability, example or next action supported by the Narrative. If no specific action is supported, end on the last meaningful supported detail. Do not invent a URL or supply information outside the Narrative. Keep the piece only as long as it needs to be.

## Narrative

### Selected Story
For Python developers building agents with Microsoft Agent Framework, the story is how the preview `CosmosMemoryContextProvider` connects an agent to Cosmos DB memory. The provider is described as remembering and distilling conversation turns and recalling derived memories across threads and sessions, without orchestration code on the developer’s side. The interactive chat walkthrough makes this direction concrete by showing how to configure the provider and its required services.

### Story Progression
- **Context:** Establish the aim: an agent can retain conversation information and retrieve derived memories across sessions.
- **Development:** Introduce the Python preview package’s `CosmosMemoryContextProvider` and its described role in remembering, distilling, and recalling turns across threads and sessions.
- **Endpoint:** Bring the story to the interactive chat sample, which walks through authentication with `DefaultAzureCredential` and pointing the setup at a Cosmos DB account, a Microsoft Foundry project, and named chat and embedding deployments.

### Critical Constraints
- Identify the package as a Python preview; do not imply general availability or claim demonstrated benefits beyond the described memory behavior.
