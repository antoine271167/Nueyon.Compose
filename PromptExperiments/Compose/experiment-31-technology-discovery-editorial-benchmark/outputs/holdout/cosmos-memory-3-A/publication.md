## Connecting Microsoft Agent Framework Agents to Cosmos DB Memory

For Python developers building agents with Microsoft Agent Framework, the preview `CosmosMemoryContextProvider` connects an agent to memory in Cosmos DB. It is described as remembering and distilling conversation turns, then recalling derived memories across threads and sessions—without requiring orchestration code on the developer’s side.

An interactive chat walkthrough shows how to configure the provider and its required services. The setup covers authentication with `DefaultAzureCredential` and points to a Cosmos DB account, a Microsoft Foundry project, and named chat and embedding deployments.

[Source announcement](https://devblogs.microsoft.com/cosmosdb/native-agent-memory-for-microsoft-agent-framework-powered-by-azure-cosmos-db/)
