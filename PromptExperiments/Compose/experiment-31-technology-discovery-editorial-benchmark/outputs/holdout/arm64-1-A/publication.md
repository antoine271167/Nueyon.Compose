# Assessing .NET Projects for Windows Arm64 Migration

For .NET developers moving projects from Windows x64 or x86 to Windows Arm64, the GitHub Copilot upgrade agent assesses project settings and dependencies for migration blockers. It then creates a migration plan and helps update code, dependencies, and configuration.

The assessment and plan provide a way to examine blockers and consider next steps; they do not establish runtime compatibility. As part of the broader workflow, migrated components can be built for Windows Arm64. Tests can help validate runtime behavior when matching hardware or CI runners are available.

[Source announcement](https://devblogs.microsoft.com/dotnet/modernize-dotnet-apps-for-windows-arm64/)
