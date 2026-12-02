# CoreCLR Is the Default Runtime for .NET 11 MAUI Apps on Mobile Platforms

For .NET MAUI apps targeting .NET 11, CoreCLR is the default runtime on Android, iOS, and Mac Catalyst in both Debug and Release builds. Blazor WebAssembly is not affected and continues to use Mono.

When validating an existing app, developers should check its full flow, including navigation, data loading, and platform-specific integrations.

[Source announcement](https://devblogs.microsoft.com/dotnet/dotnet-maui-moves-to-coreclr-in-dotnet-11/)
