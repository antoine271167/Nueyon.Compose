For .NET MAUI apps targeting .NET 11, CoreCLR is now the default runtime on Android, iOS, and Mac Catalyst in both Debug and Release builds. Blazor WebAssembly is not part of this change; it continues to use Mono.

If you’re validating an existing MAUI app, check its full flow under the new default—not just whether it launches. Include navigation, data loading, and platform-specific integrations in your checks.

[Source announcement](https://devblogs.microsoft.com/dotnet/dotnet-maui-moves-to-coreclr-in-dotnet-11/)
