# A Cosmos DB memory provider for Python agents

A Python preview package for Microsoft Agent Framework includes `CosmosMemoryContextProvider`, which connects an agent to Cosmos DB memory. It is described as remembering and distilling conversation turns, then recalling derived memories across threads and sessions—without requiring developers to write orchestration code for that memory flow.

For developers building agents that need to carry conversation information between sessions, the provider’s interactive chat walkthrough makes the setup concrete. It shows how to configure `DefaultAzureCredential` and point the provider at a Cosmos DB account, a Microsoft Foundry project, and named chat and embedding deployments.

The walkthrough is a practical place to explore how the preview provider is configured and how its cross-session memory is used.

[Source announcement](https://devblogs.microsoft.com/cosmosdb/native-agent-memory-for-microsoft-agent-framework-powered-by-azure-cosmos-db/)
