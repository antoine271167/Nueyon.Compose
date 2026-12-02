For .NET MAUI apps targeting .NET 11, CoreCLR is now the default runtime on Android, iOS, and Mac Catalyst—in both Debug and Release builds. The change applies to those MAUI targets; Blazor WebAssembly continues to use Mono.

If you’re validating an existing mobile app, check the full app flow under the new runtime: navigation, data loading, and platform-specific integrations. Include those paths in your checks across the platforms you target.

[Source announcement](https://devblogs.microsoft.com/dotnet/dotnet-maui-moves-to-coreclr-in-dotnet-11/)
