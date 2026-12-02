C# 15 includes union types in the default language version for projects targeting .NET 11. They give developers a way to model a value that can be one of a fixed set of declared case types.

Conversions are available from those case types to the union, and switch expressions over a union can receive exhaustiveness checking. That makes the feature relevant when modeling a known set of possibilities and handling them in a switch expression: the set is represented in the type, and the switch can be checked for coverage.

[Source announcement](https://devblogs.microsoft.com/dotnet/announcing-dotnet-11/)
