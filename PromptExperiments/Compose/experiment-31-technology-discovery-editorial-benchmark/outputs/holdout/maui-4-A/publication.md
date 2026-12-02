## CoreCLR Is the Default Runtime for .NET 11 MAUI Apps

For .NET MAUI apps targeting .NET 11, CoreCLR is the default runtime on Android, iOS, and Mac Catalyst in both Debug and Release builds. Blazor WebAssembly is not affected; it continues to use Mono.

When validating an existing mobile app, check its full flow—not just whether it launches. Include navigation, data loading, and platform-specific integrations in your checks.

[Source announcement](https://devblogs.microsoft.com/dotnet/dotnet-maui-moves-to-coreclr-in-dotnet-11/)
