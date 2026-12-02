## Assessing .NET projects for Windows Arm64 migration

The GitHub Copilot upgrade agent can assess .NET projects moving from Windows x64 or x86 to Windows Arm64, identifying potential blockers in project settings and dependencies. For developers planning a migration, that assessment provides a starting point for understanding what needs attention.

The agent can then create a migration plan and help update code, dependencies, and configuration. Migrated components can be built for Windows Arm64; tests can help validate runtime behavior when matching hardware or CI runners are available. Assessment and code changes alone do not establish runtime compatibility.

Start by exploring the agent’s project assessment to see which blockers it identifies and what migration steps it proposes.

[Source announcement](https://devblogs.microsoft.com/dotnet/modernize-dotnet-apps-for-windows-arm64/)
