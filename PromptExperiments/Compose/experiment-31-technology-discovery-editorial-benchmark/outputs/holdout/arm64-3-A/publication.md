# Assessing .NET Projects for Windows Arm64 Migration

For .NET developers moving projects from Windows x64 or x86 to Windows Arm64, the GitHub Copilot upgrade agent provides a way to assess project settings and dependencies for migration blockers.

The agent identifies blockers, creates a migration plan, and helps update code, dependencies, and configuration. This gives developers a way to examine what may need attention and plan next steps.

Assessment does not establish runtime compatibility. As part of the broader workflow, migrated components can be built for Windows Arm64, and tests can help validate runtime behavior when matching hardware or CI runners are available.

[Source announcement](https://devblogs.microsoft.com/dotnet/modernize-dotnet-apps-for-windows-arm64/)
