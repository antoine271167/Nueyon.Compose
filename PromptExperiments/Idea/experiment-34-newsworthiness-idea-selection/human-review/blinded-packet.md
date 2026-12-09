# Technology announcements and editorial Ideas

Complete the response sheet before opening the official links. Use the same criteria throughout.

## D01

Microsoft describes VSLive! courses, including .NET and AI topics, and discounts for eligible Visual Studio subscribers. Availability and savings vary.

**A · Finding a VSLive! training option for .NET and AI development**
Compare the article’s examples of virtual training—from full-stack .NET with Copilot to legacy modernization with AI coding agents—and explain how eligible Visual Studio subscribers can check for event discounts.

**B · Live training’s value is the reasoning behind technical choices**
The source distinguishes instructor-led workshops from documentation and tutorials: participants can explore how an experienced practitioner approaches a problem, ask questions, and discuss alternatives. The examples focus on context-dependent decisions, such as modernizing an existing .NET application or balancing Azure priorities.

[Official announcement](https://devblogs.microsoft.com/visualstudio/live-technical-training-wherever-you-are-a-vslive-benefit-for-visual-studio-subscribers/)

## D02

Visual Studio’s unified settings offers Fonts & Colors in the November update and a Keyboard Shortcuts experience in Insiders.

**A · Visual Studio’s unified settings experience is expanding into everyday customization**
Fonts & Colors is now available to everyone, while Keyboard Shortcuts is available to try in the latest Insiders release. Both bring customization into the newer unified settings experience, though the source does not establish how users will respond to the changes.

**B · Visual Studio Fonts & Colors settings connect the UI with settings.json**
Explore how the new Fonts & Colors experience lets developers search and browse settings, customize them in the grid, and manage the same customizations through settings.json.

**C · Keyboard Shortcuts enter Visual Studio’s unified settings experience in Insiders**
Cover the new place to apply a keyboard scheme, find commands and their current shortcuts, and manage key bindings—and how developers can try it and provide feedback.

[Official announcement](https://devblogs.microsoft.com/visualstudio/customize-visual-studio-with-our-latest-settings-updates/)

## D03

NuGet.org can hold uploaded packages in private staging groups until a publisher approves publication. Packages can be reviewed and validated before the public release.

**A · Separate release preparation from the decision to publish**
Staged publishing lets a pipeline upload packages for NuGet.org validation while keeping them unavailable to consumers until an authorized maintainer promotes them. The central shift is from upload-triggered publication to an explicit release checkpoint; the source does not claim that this guarantees a mistake-free release.

**B · Plan coordinated NuGet releases around independent package availability**
Explore what staging groups help coordinate—and why a group promotion is not a simultaneous release.

**C · Limit what a compromised publishing credential can do**
Show how staging-only credentials can let CI submit packages for review without granting it the normal push path to publish them directly.

[Official announcement](https://devblogs.microsoft.com/dotnet/nuget-staged-publishing/)

## D04

Azure SQL Database has a public-preview local container for development and testing. It can run without connecting to a deployed database. Some Azure capabilities differ or are absent locally.

**A · Use Azure SQL Database containers for local .NET development**
Explore how .NET developers can connect existing applications to a local Azure SQL Database container using familiar tools such as Microsoft.Data.SqlClient and EF Core.

**B · A local Azure SQL engine narrows the dev-to-Azure gap—but does not erase it**
The public-preview container brings the Azure SQL Database engine into local development, with the stated aim of helping developers build against the same engine and find compatibility issues earlier. The source also draws a firm boundary: the container is for development and testing, not production or a complete replica of the managed service.

**C · Run isolated Azure SQL integration tests in CI**
Show how a .NET team can use disposable Azure SQL Database containers to test application queries, transactions, constraints, and data integrity in CI.

[Official announcement](https://devblogs.microsoft.com/azure-sql/build-locally-with-azure-sql-database-container-now-in-public-preview/)

## D05

Azure Speech LLM 11-2026 covers 103 languages across 166 locales. It is offered through enhanced mode on the fast transcription API, which can auto-detect multiple languages when locales are omitted.

**A · What the automatic LLM Speech model update means for existing integrations**
Explain the scope of the service-managed 11-2026 rollout and what developers should verify when relying on Azure LLM Speech transcription in existing applications.

**B · Configure multilingual transcription requests for mixed-language audio**
An implementation-focused guide to choosing whether to include a locale hint when calling Azure LLM Speech from a .NET application, and combining transcription with options such as diarization, phrase lists, and profanity filtering.

**C · More than twice the language coverage, in the existing transcription workflow**
LLM Speech 11-2026 expands support from 50 languages to 103 across 166 locales, adding languages across several regions, including some new to Azure Speech. The source says these languages can be brought into the same transcription workflow customers already use.

[Official announcement](https://devblogs.microsoft.com/foundry/announcing-azure-ai-speech-llm-11-2026/)

## D06

Enterprise Live Migrations is generally available for moving repositories from Azure DevOps to GitHub. It carries repository data and selected metadata, with other services outside migration scope.

**A · Move repositories without moving every Azure DevOps service**
Explore how ELM supports moving repository history, LFS files, pull request metadata, and branch policies while teams can continue using Azure Pipelines and Azure Boards.

**B · Migrate repositories while development continues**
ELM’s central proposition is a staged migration: repository data is synchronized to GitHub Enterprise Cloud while the Azure DevOps repository remains available, followed by a team-initiated final synchronization and brief downtime window. The source presents this as a way to make migration more predictable and minimize disruption, not as a guarantee of zero downtime.

[Official announcement](https://devblogs.microsoft.com/devops/elm/)

## D07

Microsoft reports rebuilding a .NET MAUI app with platform UI using AI coding agents and compares implementation, maintenance considerations and runtime measurements for that app.

**A · How to read a .NET MAUI versus platform-UI benchmark**
Use the Barista Notes results to show how startup, package size, and navigation comparisons depend on build settings, routes, and measurement scope.

**B · AI makes a second UI cheaper to build, not effortless to own**
In this experiment, agents produced a full UIKit and Android Views rewrite with under four hours of the author’s time spent prompting and validating. But adding a feature to both implementations took about 1.4 times the worker model time of adding it to .NET MAUI, and the author says the second UI still brought platform-specific fixes and verification. The evidence suggests AI changes the build side of the cross-platform decision more than it removes the costs of maintaining multiple UIs; it does not establish how those tradeoffs generalize to other teams or apps.

**C · Platform-specific UI is still a C# option in the .NET stack**
Explain how teams can keep shared C# code while choosing .NET MAUI Controls for a shared UI or UIKit and Android Views for platform-specific interfaces, without framing the choice as leaving .NET.

[Official announcement](https://devblogs.microsoft.com/dotnet/ai-cross-platform-decision-matrix/)

## D08

Microsoft demonstrates coding harnesses on Foundry hosted agents, including headless and interactive test configurations. This is a technical walkthrough with reported demos.

**A · Move coding-harness demos from a laptop into per-session hosted sandboxes**
The post presents Foundry hosted agents as a way to run containerized coding harnesses for multiple users, addressing questions about where sessions run, whose identity they use, and whether users’ files stay separate. It says the approach needs no gateway or harness rewrite, though it does require an adapter and harness-specific configuration.

**B · Treat hosted-agent state and credentials as separate concerns**
The post’s operational guidance distinguishes persistent conversation state in $HOME from short-lived Entra tokens fetched before each turn, and flags risks when uploaded files can override harness configuration.

[Official announcement](https://devblogs.microsoft.com/foundry/coding-harnesses-hosted-agents/)

## D09

Visual Studio 2026 18.12 supports publishing multiple SDK-targeted VSIX payloads under a single Marketplace entry. Visual Studio selects the compatible payload.

**A · One VSIX project, multiple Visual Studio SDK targets**
How to declare multiple Visual Studio SDK targets in a project file and build a separate extension payload for each target.

**B · Let Visual Studio choose the compatible extension payload**
Explain how Visual Studio selects and updates an extension payload to match the customer’s installed version, and what that means for authors targeting newer APIs.

**C · New APIs without leaving older Visual Studio versions behind**
Visual Studio 2026 version 18.12 lets extension authors publish multiple SDK-targeted payloads under one Marketplace entry. The stated design is to let authors use newer APIs while keeping payloads available for compatible earlier installations; Visual Studio selects the matching payload.

[Official announcement](https://devblogs.microsoft.com/visualstudio/a-new-compatibility-model-for-visual-studio-extensions/)

## D10

Microsoft published Azure Repos guidance on repository size and clone costs. It discusses storage and compression, large files and how much history clients download.

**A · Git performance depends on both repository contents and what clients download**
The guidance points to several distinct sources of friction: binaries and inconsistently ordered generated text can increase stored data, while a default clone downloads data for all remote branches. The source presents a guide for checking repository health, identifying growth contributors, and reducing clone and fetch transfers; it does not report the guide’s results or how much any change improves performance.

**B · How remote branches affect Git clone and fetch data**
Cover the source’s example of a large file on an unmerged branch slowing clones for other developers, and introduce the guide’s advice on reducing transferred data.

**C · Keep binaries and generated content from inflating Git history**
Explain how committing binaries and inconsistently ordering generated text can make Azure Repos repositories grow faster, and point readers to the new optimization guide.

[Official announcement](https://devblogs.microsoft.com/devops/new-guidance-to-optimize-git-performance-in-azure-repos/)
