# C# 15 union types model a fixed set of values

C# 15 is the default language version for projects targeting .NET 11, and it includes union types: a way to represent a value that can be one of a declared set of case types.

For developers modeling a value with a fixed set of possibilities, union types provide conversions from those case types. Switch expressions over a union can also receive exhaustiveness checking, helping identify when a case has not been handled.

Explore how union types could represent a fixed set in your code, and how switch expressions can check its cases.

[Source announcement](https://devblogs.microsoft.com/dotnet/announcing-dotnet-11/)
