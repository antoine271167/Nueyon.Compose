The GitHub Copilot upgrade agent can assess .NET projects moving from Windows x64 or x86 to Windows Arm64, identifying settings and dependency blockers before migration work begins.

The agent then creates a migration plan and can help update code, dependencies, and configuration. For developers planning an Arm64 move, that provides a way to examine what may need attention and map out next steps—without treating the assessment itself as proof that the project will run on Arm64.

As part of the broader workflow, migrated components can be built for Windows Arm64. Tests can help validate runtime behavior when matching hardware or CI runners are available. Start with the project assessment to see which blockers the migration may involve.

[Source announcement](https://devblogs.microsoft.com/dotnet/modernize-dotnet-apps-for-windows-arm64/)
