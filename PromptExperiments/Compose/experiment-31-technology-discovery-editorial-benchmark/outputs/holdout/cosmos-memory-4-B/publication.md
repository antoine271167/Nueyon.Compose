## A preview Python provider connects agents to Cosmos DB memory

The preview Python package for Microsoft Agent Framework includes `CosmosMemoryContextProvider`, which connects an agent to Cosmos DB memory. It is designed to retain and distill conversation turns, then recall derived memories across threads and sessions without requiring developers to write orchestration code for that flow.

An interactive chat walkthrough shows how to configure the provider and the services it requires. It covers authentication with `DefaultAzureCredential` and setup with a Cosmos DB account, a Microsoft Foundry project, and named chat and embedding deployments.

For developers exploring cross-session memory in an agent, the walkthrough offers a concrete place to examine the provider’s configuration.

[Source announcement](https://devblogs.microsoft.com/cosmosdb/native-agent-memory-for-microsoft-agent-framework-powered-by-azure-cosmos-db/)
