## Assessing .NET projects for Windows Arm64 with GitHub Copilot

The GitHub Copilot upgrade agent can assess .NET projects moving from Windows x64 or x86 to Windows Arm64, checking project settings and dependencies for migration blockers.

The assessment leads to a migration plan. The agent can also help update code, dependencies, and configuration, giving developers a way to investigate what needs attention and map out next steps. That can be a useful place to begin when preparing an existing project for Arm64—but an assessment alone does not establish runtime compatibility.

As part of the broader workflow, migrated components can be built for Windows Arm64. Tests can help validate runtime behavior when matching hardware or CI runners are available. Start by exploring the project assessment to see which blockers and migration steps it identifies.

[Source announcement](https://devblogs.microsoft.com/dotnet/modernize-dotnet-apps-for-windows-arm64/)
