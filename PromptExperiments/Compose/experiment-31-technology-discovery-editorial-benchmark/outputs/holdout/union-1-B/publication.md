# C# 15 union types model a fixed set of values

For projects targeting .NET 11, C# 15 is the default language version. It includes union types, a way to represent a value as one of a declared set of case types, with conversions available from those types.

That makes the feature relevant when modeling values with a fixed set of possible forms. In switch expressions, C# can also check whether the cases are exhaustive—so developers can see whether the expression handles the declared alternatives.

[Source announcement](https://devblogs.microsoft.com/dotnet/announcing-dotnet-11/)
