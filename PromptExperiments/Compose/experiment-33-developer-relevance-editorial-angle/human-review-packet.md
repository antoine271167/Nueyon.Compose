# Blinded developer preference exercise

For each pair, read both publications and answer independently. Choose Left, Right, Tie or Unsure. If you skip an item, leave it blank. Record your reasoning in your own words. Please finish before viewing the answer key or study results.

1. Which publication would you read in a developer-focused news feed?
2. Which makes you more curious?
3. Which makes the relevance clearer?
4. Which feels more credible?
5. For each publication, would you click through to the official source?

## 329f47e4a12c7ec54ee1

### Left

# Microsoft Announces Installable Agent Framework Skills for .NET and Python

Microsoft has announced installable builder skills for .NET and Python developers using Agent Framework. For coding agents that support the Agent Skills format, the Microsoft-maintained skills provide framework-specific guidance for building and modifying applications.

The guidance covers choosing patterns and setting up tools, sessions, workflows, and hosting. Developers can install the .NET skill with `gh skill install microsoft/agent-framework agent-framework-builder-dotnet@main`, or the Python skill with `gh skill install microsoft/agent-framework agent-framework-builder-python@main`. A tag or commit can be pinned for reproducible guidance.

The skills provide development-time guidance to the coding assistant; they are not loaded by the shipped application. Applications still require their own SDK packages and model credentials.

### Right

# Microsoft Offers Agent Framework Builder Skills for .NET and Python

Microsoft has announced installable builder skills for developers using coding agents that support the Agent Skills format. The .NET and Python skills provide Microsoft-maintained, framework-specific guidance for building and modifying Agent Framework applications.

Developers can install the skill for their language to give a coding agent guidance on choosing Agent Framework patterns and setting up applications, including wiring tools, sessions, workflows, and hosting. The GitHub CLI commands are:

```bash
gh skill install microsoft/agent-framework agent-framework-builder-dotnet@main
gh skill install microsoft/agent-framework agent-framework-builder-python@main
```

Developers can also pin a tag or commit for reproducible guidance. The skills are used by the coding assistant during development; they are not loaded by the shipped application. Applications still require their own SDK packages and model credentials.

## 6b3cee8e1d312bcb377d

### Left

# A Python Preview Connects Microsoft Agent Framework to Cosmos DB Memory

The Python preview package `agent-framework-azure-cosmos-memory` includes `CosmosMemoryContextProvider`, which connects an agent built with Microsoft Agent Framework to memory in Cosmos DB. The provider is described as remembering and distilling conversation turns, then recalling derived memories across threads and sessions without developers writing orchestration code for that work.

The package points to an interactive chat walkthrough in `interactive_chat.py` in its sample directory. The walkthrough shows how to configure the provider and its required services, including authentication with `DefaultAzureCredential` and setup for a Cosmos DB account, a Microsoft Foundry project, and named chat and embedding deployments.

### Right

# Trying Cosmos DB Memory in Python Agents

The Python preview package `agent-framework-azure-cosmos-memory` includes `CosmosMemoryContextProvider`, which connects an agent built with Microsoft Agent Framework to Cosmos DB memory. The provider is described as remembering and distilling conversation turns, then recalling derived memories across threads and sessions without orchestration code on the developer’s side.

The package points to an interactive chat walkthrough in `interactive_chat.py`. It shows how to configure the provider and its required services, including authentication with `DefaultAzureCredential` and setup for a Cosmos DB account, a Microsoft Foundry project, and named chat and embedding deployments.

## 6bcc551b25b6aa2ce0e6

### Left

## C# 15 Union Types and Exhaustive Switch Expressions

C# 15 is the default language version for projects targeting .NET 11. It includes union types, which let developers model a fixed set of possible values: a union value can be one of its declared case types, with conversions available from those types.

Switch expressions can also be checked for exhaustiveness when handling a union type. The feature’s scope here is specific: representing declared case types and checking how switch expressions handle them.

### Right

# C# 15 Union Types and Exhaustive Switch Expressions

C# 15 is the default language version for projects targeting .NET 11. One of its features, union types, lets developers model a fixed set of possible values.

A union value can be one of its declared case types, with conversions available from those types. Switch expressions that handle union values can also receive exhaustiveness checking, focused on whether the expression covers the union’s cases.

## 10ee1531ba049eb199e2

### Left

## CoreCLR Is the Default Runtime for .NET 11 .NET MAUI Apps

For .NET MAUI apps targeting .NET 11, CoreCLR is the default runtime on Android, iOS, and Mac Catalyst in both Debug and Release builds. Blazor WebAssembly is not part of this change and continues to use Mono.

When validating an existing mobile app, check its full flow—not just whether it launches. Include navigation, data loading, and platform-specific integrations. The announcement also describes using `dotnet-trace` and `dotnet-counters` on an Android device and in the iOS and Mac Catalyst workflow.

### Right

## Validating .NET MAUI Apps Under the .NET 11 CoreCLR Default

For .NET MAUI apps targeting .NET 11, CoreCLR is the default runtime on Android, iOS, and Mac Catalyst in both Debug and Release builds. The change applies across those three platforms and both build configurations.

When validating an existing app, checks should cover the full app flow—not just whether it launches. Include navigation, data loading, and platform-specific integrations.

The announcement also describes using `dotnet-trace` and `dotnet-counters` on an Android device and in the iOS and Mac Catalyst workflow. Blazor WebAssembly is not affected by this runtime change; it continues to use Mono.

## eaba7a2ab48417366f69

### Left

# Assessing .NET Projects for Windows Arm64 Migration

Moving a .NET project from Windows x64 or x86 to Windows Arm64 starts with assessing its settings and dependencies for blockers. One issue to check is a native dependency that has no Arm64 binary.

In GitHub Copilot, select the upgrade agent from the agent picker and ask it to migrate the application to Windows Arm64. When prompted, choose the .NET Arm64 migration scenario. The agent assesses the project, identifies blockers, and creates a migration plan, then helps update code, dependencies, and configuration. The scenario focuses on portability and correctness; Arm64-specific performance tuning is outside its scope.

As part of the broader workflow, migrated components can be built for Windows Arm64. Tests can help validate runtime behavior when matching hardware or CI runners are available. The assessment and agent assistance do not, by themselves, establish runtime compatibility.

### Right

## Assessing .NET Projects for Windows Arm64 Migration

Moving a .NET project from Windows x64 or x86 to Windows Arm64 can involve checking whether its settings and dependencies present blockers. GitHub Copilot’s upgrade agent provides a workflow for assessing a project and planning the migration.

To start, select the upgrade agent in the agent picker and ask it to migrate the application to Windows Arm64. When prompted, choose the .NET Arm64 migration scenario. The agent assesses the project, looks for blockers—such as a native dependency without an Arm64 binary—and creates a migration plan. It can also help update code, dependencies, and configuration.

The scenario focuses on portability and correctness, not Arm64-specific performance tuning. As part of the broader workflow, migrated components can be built for Windows Arm64. Tests can help validate runtime behavior when matching hardware or CI runners are available; the assessment and agent assistance alone do not establish runtime compatibility.

## dad85f48711e9db72925

### Left

# Microsoft Foundry’s Multi-Turn Evaluation Is Generally Available

Conversational-agent behavior can unfold across a series of exchanges. Microsoft Foundry’s generally available multi-turn evaluation scores whole conversations rather than individual responses, giving Foundry developers a way to assess behavior across multiple turns.

### Right

## Evaluating a Conversation as a Whole

A conversational agent’s behavior can unfold across a series of exchanges. Microsoft Foundry’s multi-turn evaluation assesses that behavior at the conversation level, scoring whole conversations rather than individual responses.

The feature is generally available to Foundry developers.

## 99e6291df2f1758d53fb

### Left

## Start an Agent Session Against Azure Repos in the GitHub Copilot App

The GitHub Copilot app can connect to Azure Repos through the Azure DevOps extension, which is currently in preview. Enabling the extension lets developers start an agent session against an Azure Repos repository from the app.

Access depends on licensing. Organizations without GitHub Enterprise Cloud can purchase a standalone GitHub Copilot license for use on supported surfaces, including this integration.

### Right

# Starting an Agent Session with Azure Repos in GitHub Copilot

The GitHub Copilot app can connect to Azure Repos through the Azure DevOps extension, which is currently in preview. Enabling the extension allows an agent session to be started against an Azure Repos repository from the Copilot app.

Access depends on licensing. Organizations without GitHub Enterprise Cloud can purchase a standalone GitHub Copilot license for use on supported surfaces, including this integration.
