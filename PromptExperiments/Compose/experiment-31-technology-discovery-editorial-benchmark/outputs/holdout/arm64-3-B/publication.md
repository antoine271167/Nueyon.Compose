### Assessing a .NET move to Windows Arm64 with GitHub Copilot’s upgrade agent

Moving a .NET project from Windows x64 or x86 to Windows Arm64 starts with understanding what might block the migration. GitHub Copilot’s upgrade agent assesses project settings and dependencies, identifies blockers, and creates a migration plan.

The agent can then help update code, dependencies, and configuration. In the broader workflow, migrated components can be built for Windows Arm64, with tests helping validate runtime behavior when matching hardware or CI runners are available. The assessment itself does not establish runtime compatibility.

For a project you’re considering migrating, start by having the agent assess its settings and dependencies to see what the migration may involve.

[Source announcement](https://devblogs.microsoft.com/dotnet/modernize-dotnet-apps-for-windows-arm64/)
