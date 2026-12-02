## Give a Python agent memory across sessions

The Python preview package for Microsoft Agent Framework includes `CosmosMemoryContextProvider`, a way to connect an agent to Cosmos DB memory. It is described as remembering and distilling conversation turns, then recalling derived memories across threads and sessions—without requiring developers to write orchestration code for that memory flow.

An interactive chat walkthrough shows how to configure the provider and its required services. It covers authentication with `DefaultAzureCredential` and setup for a Cosmos DB account, a Microsoft Foundry project, and named chat and embedding deployments. For developers exploring persistent memory in an agent, the walkthrough offers a concrete place to start.

[Source announcement](https://devblogs.microsoft.com/cosmosdb/native-agent-memory-for-microsoft-agent-framework-powered-by-azure-cosmos-db/)
