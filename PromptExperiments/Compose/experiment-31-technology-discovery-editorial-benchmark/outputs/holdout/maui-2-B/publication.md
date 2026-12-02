## CoreCLR is the default for .NET 11 MAUI apps on mobile platforms

For .NET MAUI apps targeting .NET 11, CoreCLR is now the default runtime on Android, iOS, and Mac Catalyst in both Debug and Release builds. Blazor WebAssembly is not part of this change; it continues to use Mono.

When validating an existing MAUI app, check the full app flow—not just startup. Exercise navigation, data loading, and platform-specific integrations on the platforms you target.

[Source announcement](https://devblogs.microsoft.com/dotnet/dotnet-maui-moves-to-coreclr-in-dotnet-11/)
