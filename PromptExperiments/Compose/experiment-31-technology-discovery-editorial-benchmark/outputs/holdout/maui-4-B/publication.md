## CoreCLR becomes the default for .NET MAUI apps targeting .NET 11

For .NET MAUI apps targeting .NET 11, CoreCLR is the default runtime on Android, iOS, and Mac Catalyst in both Debug and Release builds. The change applies across those three platforms and build configurations; Blazor WebAssembly continues to use Mono.

For developers validating an existing mobile app, checks should cover the full app flow—not just startup. Include navigation, data loading, and platform-specific integrations, then verify those paths on the platforms and in the build configurations you target.

[Source announcement](https://devblogs.microsoft.com/dotnet/dotnet-maui-moves-to-coreclr-in-dotnet-11/)
