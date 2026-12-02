# Assessing .NET Projects for Windows Arm64 Migration

Moving a .NET project from Windows x64 or x86 to Windows Arm64 can involve reviewing project settings and dependencies for blockers. GitHub Copilot’s upgrade agent assesses those areas, identifies blockers, and creates a migration plan.

The agent also helps developers update code, dependencies, and configuration as part of the migration. Migrated components can then be built for Windows Arm64. When matching hardware or CI runners are available, tests can help validate runtime behavior; assessment and agent assistance alone do not establish runtime compatibility.

[Source announcement](https://devblogs.microsoft.com/dotnet/modernize-dotnet-apps-for-windows-arm64/)
